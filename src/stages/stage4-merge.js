import { el } from '../ui.js';
import { HUNKS, CHOICES, isResolved, unresolvedCount } from '../logic/merge.js';

export function createStage({ t, solve, feedback }) {
  const selection = {};
  let done = false;

  const label = { ours: t('stage.4.ours'), theirs: t('stage.4.theirs'), both: t('stage.4.both') };

  const resolveButton = el('button', {
    class: 'btn btn--primary',
    type: 'button',
    text: t('stage.4.resolve'),
    disabled: true,
    onClick: onResolve,
  });

  const hunkNodes = HUNKS.map((hunk) => {
    const preview = el('code', { class: 'hunk__preview', text: '' });

    const buttons = CHOICES.map((choice) =>
      el('button', {
        class: `chip chip--${choice}`,
        type: 'button',
        dataChoice: choice,
        text: label[choice],
        onClick: () => pick(hunk, choice),
      })
    );

    const node = el('div', { class: 'hunk' }, [
      el('div', { class: 'hunk__conflict' }, [
        el('div', { class: 'hunk__line hunk__line--ours' }, [
          el('span', { class: 'hunk__marker', text: `<<<<<<< ${t('stage.4.ours')}` }),
          el('code', { text: hunk.ours }),
        ]),
        el('div', { class: 'hunk__sep', text: '=======' }),
        el('div', { class: 'hunk__line hunk__line--theirs' }, [
          el('code', { text: hunk.theirs }),
          el('span', { class: 'hunk__marker', text: `>>>>>>> ${t('stage.4.theirs')}` }),
        ]),
      ]),
      el('div', { class: 'hunk__choices' }, buttons),
      preview,
    ]);

    return { hunk, node, buttons, preview };
  });

  function pick(hunk, choice) {
    if (done) return;
    selection[hunk.id] = choice;

    const entry = hunkNodes.find((item) => item.hunk.id === hunk.id);
    entry.buttons.forEach((button) => {
      button.classList.toggle('is-active', button.dataset.choice === choice);
    });
    entry.node.dataset.choice = choice;
    entry.preview.textContent = hunk[choice];

    resolveButton.disabled = Object.keys(selection).length < HUNKS.length;
    feedback('', 'idle');
  }

  function onResolve() {
    if (done) return;

    if (!isResolved(selection)) {
      const remaining = unresolvedCount(selection);
      hunkNodes.forEach((entry) => {
        const bad = selection[entry.hunk.id] !== 'both';
        entry.node.classList.toggle('is-wrong', bad);
      });
      feedback(`${t('stage.4.wrong')} (${remaining})`, 'error');
      return;
    }

    done = true;
    hunkNodes.forEach((entry) => {
      entry.node.classList.remove('is-wrong');
      entry.node.classList.add('is-merged');
      entry.buttons.forEach((button) => (button.disabled = true));
    });
    resolveButton.disabled = true;
    feedback(t('stage.4.success'), 'success');
    solve();
  }

  return el('div', { class: 'stack' }, [
    el('div', { class: 'card merge-card' }, [
      el('div', { class: 'merge__head' }, [
        el('span', { class: 'branch branch--ours', text: t('stage.4.ours') }),
        el('span', { class: 'merge__arrow', text: '⇢' }),
        el('span', { class: 'branch branch--theirs', text: t('stage.4.theirs') }),
        el('span', { class: 'fine merge__file', text: 'src/us.js' }),
      ]),
      el('div', { class: 'merge__body' }, hunkNodes.map((entry) => entry.node)),
    ]),
    el('div', { class: 'row' }, [resolveButton]),
  ]);
}
