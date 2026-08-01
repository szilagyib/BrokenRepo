import { test, expect } from '@playwright/test';

const START = /Pipeline indítása|Run the pipeline/;
const NEXT = /Következő stage|Next stage/;

/** The stage kicker reads "stage N / 4" in both languages. */
async function waitForStage(page, number) {
  await expect(page.locator('.stage__head .kicker')).toHaveText(`stage ${number} / 4`);
}

/** Advances to the next stage and waits for the transition to settle. */
async function goNext(page, nextStage) {
  await page.getByRole('button', { name: NEXT }).click();
  if (nextStage) await waitForStage(page, nextStage);
}

/** Solves each stage in turn, leaving the page on the next screen. */
async function solveStage1(page) {
  await page.getByRole('listitem').filter({ hasText: 'beats > 1000' }).click();
}

async function solveStage2(page) {
  // out = XOR(clk, en) AND clk_us AND now — needs clk on, en off, us on, now on.
  for (const label of ['clk', 'mi', 'us', 'most', 'now']) {
    const input = page.getByRole('switch', { name: label, exact: true });
    if (await input.count()) await input.first().click();
  }
}

async function solveStage3(page, word) {
  await page.locator('.field__input').fill(word);
  await page.locator('.field__input').press('Enter');
}

async function solveStage4(page) {
  for (const hunk of await page.locator('.hunk').all()) {
    await hunk.locator('.chip--both').click();
  }
  await page.getByRole('button', { name: /^Merge$/ }).click();
}

async function playThrough(page, { word }) {
  await page.getByRole('button', { name: START }).click();
  await waitForStage(page, 1);

  await solveStage1(page);
  await goNext(page, 2);

  await solveStage2(page);
  await goNext(page, 3);

  await solveStage3(page, word);
  await goNext(page, 4);

  await solveStage4(page);
  await goNext(page);

  await expect(page.locator('.finale__title')).toBeVisible({ timeout: 30_000 });
}

test.describe('the surprise', () => {
  test('nothing gives away the ending before the finale', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/build failed/);
    const bodyText = await page.locator('body').innerText();
    expect(bodyText.toLowerCase()).not.toMatch(/névnap|name day|dániel/);
  });

  test('plays through to the reveal in Hungarian', async ({ page }) => {
    await page.goto('/');
    await playThrough(page, { word: 'LOVE' });

    await expect(page.locator('.finale__title')).toContainText('Boldog névnapot, Baba');
    await expect(page).toHaveTitle(/Boldog névnapot/);
    await expect(page.locator('.scene')).toBeVisible();
  });

  test('plays through to the reveal in English', async ({ page }) => {
    await page.goto('/');
    await page.locator('.lang-toggle').click();
    await playThrough(page, { word: 'LOVE' });

    await expect(page.locator('.finale__title')).toContainText('Happy name day, Baby');
  });
});

test.describe('stages reject wrong answers', () => {
  test('stage 1 rejects an innocent line', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: START }).click();
    await waitForStage(page, 1);

    await page.getByRole('listitem').filter({ hasText: 'let beats = 0' }).click();
    await expect(page.locator('.status')).toHaveAttribute('data-tone', 'error');
    await expect(page.getByRole('button', { name: NEXT })).toBeHidden();
  });

  test('stage 2 is not solved by a single input', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: START }).click();
    await waitForStage(page, 1);
    await solveStage1(page);
    await goNext(page, 2);

    await page.getByRole('switch', { name: 'clk', exact: true }).click();
    await expect(page.getByRole('button', { name: NEXT })).toBeHidden();
  });

  test('stage 4 refuses a one-sided resolution', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: START }).click();
    await waitForStage(page, 1);
    await solveStage1(page);
    await goNext(page, 2);
    await solveStage2(page);
    await goNext(page, 3);
    await solveStage3(page, 'LOVE');
    await goNext(page, 4);

    for (const hunk of await page.locator('.hunk').all()) {
      await hunk.locator('.chip--ours').click();
    }
    await page.getByRole('button', { name: /^Merge$/ }).click();
    await expect(page.locator('.status')).toHaveAttribute('data-tone', 'error');
  });
});

test.describe('navigation', () => {
  const BACK = /Vissza|Back/;

  test('back button and rail stepper move between stages and keep solved state', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: START }).click();
    await waitForStage(page, 1);
    await solveStage1(page);
    await goNext(page, 2);

    // back to the (already solved) stage 1
    await page.getByRole('button', { name: BACK }).click();
    await waitForStage(page, 1);
    // solved before -> you can move on without redoing it
    await expect(page.getByRole('button', { name: NEXT })).toBeVisible();

    // the rail step jumps forward again
    await page.getByRole('button', { name: 'circuit', exact: true }).click();
    await waitForStage(page, 2);

    // back all the way to the intro
    await page.getByRole('button', { name: BACK }).click();
    await waitForStage(page, 1);
    await page.getByRole('button', { name: BACK }).click();
    await expect(page.getByRole('button', { name: START })).toBeVisible();
  });

  test('a not-yet-solved stage still gates the continue button', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: START }).click();
    await waitForStage(page, 1);
    await solveStage1(page);
    await goNext(page, 2);
    // stage 2 was reached but never solved -> no continue yet
    await expect(page.getByRole('button', { name: NEXT })).toBeHidden();
  });
});

test.describe('preferences', () => {
  test('theme toggle switches and persists', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');

    const before = await html.getAttribute('data-theme');
    const after = before === 'dark' ? 'light' : 'dark';

    await page.locator('.theme-toggle').click();
    await expect(html).toHaveAttribute('data-theme', after);

    await page.reload();
    await expect(html).toHaveAttribute('data-theme', after);
  });

  test('language toggle switches and persists', async ({ page }) => {
    await page.goto('/');

    await page.locator('.lang-toggle').click();
    await expect(page.locator('.lede')).toContainText('There are four bugs');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

test.describe('easter eggs', () => {
  test('us() is exposed and stays sealed before the finale', async ({ page }) => {
    await page.goto('/');

    const messages = [];
    page.on('console', (message) => messages.push(message.text()));

    const sealed = await page.evaluate(() => {
      window.us();
      return true;
    });

    expect(sealed).toBe(true);
    expect(messages.join('\n')).toMatch(/atob\(/);
    expect(messages.join('\n')).not.toMatch(/névnap/i);
  });

  test('the source comment carries a note', async ({ page }) => {
    const response = await page.goto('/');
    const html = await response.text();
    expect(html).toMatch(/You opened the source/);
  });
});
