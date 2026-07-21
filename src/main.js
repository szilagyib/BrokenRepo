import { el, clear, wait, prefersReducedMotion } from './ui.js';
import { LANGUAGES, DEFAULT_LANGUAGE, createTranslator } from './i18n.js';
import { burstConfetti, typeLines, floatHearts } from './effects.js';
import { installEasterEggs } from './easter-eggs.js';
import { sceneMarkup } from './scene.js';

import { createStage as createBugStage } from './stages/stage1-bug.js';
import { createStage as createCircuitStage } from './stages/stage2-circuit.js';
import { createStage as createDecodeStage } from './stages/stage3-decode.js';
import { createStage as createMergeStage } from './stages/stage4-merge.js';

const STAGES = [createBugStage, createCircuitStage, createDecodeStage, createMergeStage];
const STORAGE = { language: 'pd:lang', theme: 'pd:theme' };
const THEME_COLOR = { dark: '#080b14', light: '#fbf6f3' };

const app = document.getElementById('app');
const canvas = document.getElementById('confetti');
const eggs = installEasterEggs();

const state = {
  language: readStoredLanguage(),
  theme: readStoredTheme(),
  revealed: false,
};

let t = createTranslator(state.language);

/* ── preferences ─────────────────────────────────────────────────────── */

function readStored(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // private mode / storage disabled — fall back to defaults
  }
}

function writeStored(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* not worth interrupting a gift over */
  }
}

function readStoredLanguage() {
  const stored = readStored(STORAGE.language);
  if (LANGUAGES.includes(stored)) return stored;
  return navigator.language?.toLowerCase().startsWith('hu') ? 'hu' : DEFAULT_LANGUAGE;
}

function readStoredTheme() {
  const stored = readStored(STORAGE.theme);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[state.theme]);
}

function setTheme(theme) {
  state.theme = theme;
  writeStored(STORAGE.theme, theme);
  applyTheme();
}

function setLanguage(language) {
  state.language = language;
  t = createTranslator(language);
  writeStored(STORAGE.language, language);
  document.documentElement.lang = language;
  applyDocumentTitle();
  rerender();
}

function applyDocumentTitle() {
  document.title = t(state.revealed ? 'meta.title.revealed' : 'meta.title');
}

/* ── shell ───────────────────────────────────────────────────────────── */

function topbar() {
  const langButton = el('button', {
    class: 'lang-toggle',
    type: 'button',
    text: t('ui.lang'),
    ariaLabel: `Language: ${state.language.toUpperCase()}`,
    onClick: () => setLanguage(state.language === 'hu' ? 'en' : 'hu'),
  });

  const themeButton = el('button', {
    class: 'theme-toggle',
    type: 'button',
    ariaLabel: `Theme: ${state.theme}`,
    html: `
      <svg class="theme-toggle__sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
      </svg>
      <svg class="theme-toggle__moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
      </svg>`,
    onClick: () => setTheme(state.theme === 'dark' ? 'light' : 'dark'),
  });

  return el('header', { class: 'topbar' }, [
    el('div', { class: 'brand' }, [
      el('span', { text: t(state.revealed ? 'brand.repo.revealed' : 'brand.repo') }),
      el('b', { text: state.revealed ? ' ♥' : ' ●' }),
    ]),
    el('div', { class: 'controls' }, [themeButton, langButton]),
  ]);
}

function rail(activeIndex) {
  return el(
    'nav',
    { class: 'rail', ariaLabel: 'progress' },
    STAGES.map((_, index) => {
      const stateName = index === activeIndex ? 'active' : index < activeIndex ? 'done' : 'todo';
      // Any stage you have already reached is clickable — jump back or forward like a stepper.
      const reachable = index <= maxReached && index !== activeIndex;
      return el(
        reachable ? 'button' : 'div',
        {
          class: `rail__step${reachable ? ' rail__step--link' : ''}`,
          dataState: stateName,
          type: reachable ? 'button' : null,
          onClick: reachable ? () => renderStage(index) : null,
        },
        [
          el('span', { class: 'rail__bullet' }),
          el('span', { text: t(`stage.${index + 1}.name`) }),
        ]
      );
    })
  );
}

let transitioning = false;

/**
 * Swaps the screen with a short exit animation.
 * Overlapping calls are dropped so a double-click cannot render two screens.
 */
async function show(node) {
  if (transitioning) return false;
  transitioning = true;

  const previous = app.querySelector('.screen');
  if (previous && !prefersReducedMotion()) {
    previous.classList.add('screen--leaving');
    await wait(280);
  }
  clear(app);
  app.append(topbar(), node);
  window.scrollTo({ top: 0, behavior: 'instant' });

  transitioning = false;
  return true;
}

/* ── screens ─────────────────────────────────────────────────────────── */

let rerender = renderIntro;
let maxReached = 0;
const solved = new Set();

async function renderIntro() {
  rerender = renderIntro;
  // Back to the very start is a fresh run.
  maxReached = 0;
  solved.clear();

  const log = el('div', { class: 'terminal' });
  const terminal = el('div', { class: 'card intro__terminal' }, [
    el(
      'div',
      { class: 'terminal__bar' },
      [1, 2, 3].map(() => el('span', { class: 'terminal__dot' }))
    ),
    log,
  ]);

  const startButton = el('button', {
    class: 'btn btn--primary',
    type: 'button',
    text: t('title.start'),
    onClick: () => renderStage(0),
  });

  const body = el('div', { class: 'intro__body stack' }, [
    el('p', { class: 'kicker', text: t('title.kicker') }),
    el('h1', { class: 'display' }, [
      el('span', { text: t('title.main') }),
      el('b', { text: t('title.name') }),
    ]),
    el('p', { class: 'lede', text: t('title.lede') }),
    el('div', { class: 'row' }, [startButton, el('span', { class: 'fine', text: t('title.hint') })]),
  ]);

  await show(el('section', { class: 'screen intro' }, [terminal, body]));

  const lines = [1, 2, 3, 4, 5, 6, 7].map((n) => t(`boot.line.${n}`));
  await typeLines(log, lines);
  log.append(el('div', { class: 'terminal__line caret' }));
}

async function renderStage(index) {
  rerender = () => renderStage(index);
  maxReached = Math.max(maxReached, index);

  const number = index + 1;
  const status = el('p', { class: 'status', role: 'status', ariaLive: 'polite' });

  const continueButton = el('button', {
    class: 'btn btn--primary',
    type: 'button',
    text: t('ui.continue'),
    hidden: true,
    onClick: () => (number < STAGES.length ? renderStage(number) : renderDeploy()),
  });

  const hintButton = el('button', {
    class: 'btn btn--ghost',
    type: 'button',
    text: t('ui.hint'),
    onClick: () => {
      setStatus(t(`stage.${number}.hint`), 'hint');
      hintButton.disabled = true;
    },
  });

  const backButton = el('button', {
    class: 'btn--back',
    type: 'button',
    text: `← ${t('nav.back')}`,
    onClick: () => (index === 0 ? renderIntro() : renderStage(index - 1)),
  });

  function setStatus(message, tone) {
    status.textContent = message;
    status.dataset.tone = tone;
  }

  const content = STAGES[index]({
    t,
    language: state.language,
    solve: () => {
      solved.add(index);
      continueButton.hidden = false;
      hintButton.disabled = true;
      continueButton.focus({ preventScroll: true });
    },
    feedback: setStatus,
  });

  // Coming back to a stage you already solved: let it move on without redoing it.
  if (solved.has(index)) {
    continueButton.hidden = false;
    hintButton.disabled = true;
  }

  const screen = el('section', { class: 'screen screen--wide stack' }, [
    el('div', { class: 'stage__topnav' }, [backButton, rail(index)]),
    el('div', { class: 'stage__head' }, [
      el('p', { class: 'kicker', text: `${t('nav.stage')} ${number} ${t('nav.of')} ${STAGES.length}` }),
      el('h2', { class: 'stage__title', text: t(`stage.${number}.title`) }),
      el('p', { class: 'lede', text: t(`stage.${number}.brief`) }),
    ]),
    content,
    status,
    el('div', { class: 'row stage__actions' }, [continueButton, hintButton]),
  ]);

  await show(screen);
}

async function renderDeploy() {
  rerender = renderDeploy;

  const log = el('div', { class: 'terminal' });
  const screen = el('section', { class: 'screen stack' }, [
    el('p', { class: 'kicker', text: t('deploy.title') }),
    el('div', { class: 'card' }, [
      el(
        'div',
        { class: 'terminal__bar' },
        [1, 2, 3].map(() => el('span', { class: 'terminal__dot' }))
      ),
      log,
    ]),
  ]);

  await show(screen);

  const lines = [1, 2, 3, 4, 5, 6, 7].map((n) => t(`deploy.line.${n}`));
  await typeLines(log, lines, { speed: 12, linePause: 210 });
  await wait(600);
  renderFinale();
}

async function renderFinale() {
  rerender = renderFinale;
  state.revealed = true;
  applyDocumentTitle();
  eggs.unlock();
  revealFavicon();

  const stats = [
    ['finale.stat.commits', 'finale.stat.commits.value'],
    ['finale.stat.bugs', 'finale.stat.bugs.value'],
    ['finale.stat.uptime', 'finale.stat.uptime.value'],
  ].map(([labelKey, valueKey]) =>
    el('div', { class: 'stat' }, [
      el('b', { class: 'stat__value', text: t(valueKey) }),
      el('span', { class: 'stat__label', text: t(labelKey) }),
    ])
  );

  const hearts = el('div', { class: 'finale__hearts', ariaHidden: 'true' });

  const screen = el('section', { class: 'screen screen--wide finale' }, [
    hearts,
    el('div', { class: 'finale__scene', html: sceneMarkup() }),
    el('div', { class: 'finale__copy stack' }, [
      el('p', { class: 'kicker finale__kicker' }, [
        el('span', { class: 'dot-live dot-live--ok' }),
        el('span', { text: t('finale.kicker') }),
      ]),
      el('h1', { class: 'finale__title', text: t('finale.title') }),
      el('div', { class: 'letter' }, [
        el('p', { text: t('finale.p1') }),
        el('p', { text: t('finale.p2') }),
        el('p', { class: 'letter__sign', text: t('finale.signature') }),
      ]),
      el('div', { class: 'stats' }, stats),
      el('div', { class: 'row' }, [
        el('button', {
          class: 'btn btn--ghost',
          type: 'button',
          text: t('finale.replay'),
          onClick: () => renderIntro(),
        }),
        el('span', { class: 'fine', text: t('finale.footer') }),
      ]),
    ]),
  ]);

  await show(screen);

  floatHearts(hearts);
  burstConfetti(canvas);
}

function revealFavicon() {
  document.querySelector('link[rel="icon"]')?.setAttribute(
    'href',
    "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><text y='26' font-size='26'>%F0%9F%92%96</text></svg>"
  );
}

/* ── boot ────────────────────────────────────────────────────────────── */

applyTheme();
document.documentElement.lang = state.language;
applyDocumentTitle();
renderIntro();
