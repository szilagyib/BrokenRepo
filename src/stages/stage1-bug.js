import { el } from '../ui.js';
import { SNIPPET, checkLine, isSelectable } from '../logic/bug.js';

/**
 * Minimal JS highlighter — just enough to make the snippet look like an editor.
 *
 * One pass, one alternation: sequential .replace() calls would re-match the markup
 * they just emitted (the string rule would happily highlight class="tok-comment").
 */
const TOKEN_PATTERN =
  /(\/\/[^\n]*)|("[^"]*")|\b(const|let|function|while|if|return|true|false)\b|\b(\d+)\b/g;

const TOKEN_CLASSES = ['tok-comment', 'tok-string', 'tok-keyword', 'tok-number'];

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function highlight(line) {
  return escapeHtml(line).replace(TOKEN_PATTERN, (match, ...rest) => {
    const index = rest.slice(0, TOKEN_CLASSES.length).findIndex((group) => group !== undefined);
    return `<span class="${TOKEN_CLASSES[index]}">${match}</span>`;
  });
}

export function createStage({ t, solve, feedback }) {
  let done = false;

  const code = el('div', { class: 'code', role: 'list' });

  SNIPPET.lines.forEach((line, index) => {
    const lineNumber = index + 1;
    const selectable = isSelectable(line);

    const content = el('code', { class: 'code__text', html: highlight(line) || '&nbsp;' });
    const row = el(
      selectable ? 'button' : 'div',
      {
        class: `code__line${selectable ? ' code__line--selectable' : ''}`,
        role: 'listitem',
        type: selectable ? 'button' : null,
        ariaLabel: selectable ? `${t('nav.stage')} 1 — line ${lineNumber}` : null,
      },
      [el('span', { class: 'code__gutter', text: String(lineNumber) }), content]
    );

    if (selectable) {
      row.addEventListener('click', () => onPick(lineNumber, row, content));
    }

    code.append(row);
  });

  function onPick(lineNumber, row, content) {
    if (done) return;

    if (!checkLine(lineNumber)) {
      row.classList.remove('is-wrong');
      // Restart the shake even on a repeated click.
      void row.offsetWidth;
      row.classList.add('is-wrong');
      feedback(t('stage.1.wrong'), 'error');
      return;
    }

    done = true;
    row.classList.add('is-fixed');
    content.innerHTML = highlight(SNIPPET.fixedLine);
    code.querySelectorAll('.code__line--selectable').forEach((node) => {
      node.classList.remove('is-wrong');
      node.disabled = true;
    });
    feedback(t('stage.1.success'), 'success');
    solve();
  }

  return el('div', { class: 'stack' }, [
    el('div', { class: 'alert alert--error' }, [
      el('span', { class: 'alert__badge', text: 'FAIL' }),
      el('span', { text: t('stage.1.error') }),
    ]),
    el('div', { class: 'card code-card' }, [
      el('div', { class: 'code-card__head' }, [
        el('span', { class: 'code-card__file', text: 'src/core.js' }),
        el('span', { class: 'fine', text: 'javascript' }),
      ]),
      code,
    ]),
  ]);
}
