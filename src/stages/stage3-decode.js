import { el } from '../ui.js';
import { SECRET, textToBinary, checkAnswer } from '../logic/binary.js';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function createStage({ t, language, solve, feedback }) {
  const secret = SECRET[language] ?? SECRET.hu;
  const bytes = textToBinary(secret).split(' ');
  let done = false;

  const transmission = el(
    'div',
    { class: 'transmission' },
    bytes.map((byte, index) =>
      el('span', {
        class: 'transmission__byte',
        text: byte,
        style: `animation-delay:${index * 0.12}s`,
      })
    )
  );

  const input = el('input', {
    class: 'field__input',
    type: 'text',
    autocomplete: 'off',
    autocapitalize: 'characters',
    spellcheck: 'false',
    maxlength: '24',
    placeholder: t('stage.3.placeholder'),
    ariaLabel: t('stage.3.placeholder'),
  });

  const submit = el('button', {
    class: 'btn btn--primary btn--compact',
    type: 'submit',
    text: t('stage.3.submit'),
  });

  const form = el(
    'form',
    {
      class: 'field',
      onSubmit: (event) => {
        event.preventDefault();
        onSubmit();
      },
    },
    [input, submit]
  );

  function onSubmit() {
    if (done) return;

    if (!checkAnswer(input.value, secret)) {
      form.classList.remove('is-wrong');
      void form.offsetWidth;
      form.classList.add('is-wrong');
      feedback(t('stage.3.wrong'), 'error');
      input.select();
      return;
    }

    done = true;
    input.value = secret;
    input.disabled = true;
    submit.disabled = true;
    form.classList.add('is-right');
    transmission.classList.add('is-decoded');
    transmission.querySelectorAll('.transmission__byte').forEach((node, index) => {
      node.textContent = secret[index];
      node.classList.add('transmission__byte--letter');
    });
    feedback(t('stage.3.success'), 'success');
    solve();
  }

  const table = el('details', { class: 'helper' }, [
    el('summary', { class: 'helper__summary', text: t('stage.3.table') }),
    el('div', { class: 'helper__body' }, [
      el('p', { class: 'fine', text: t('stage.3.hint') }),
      el(
        'div',
        { class: 'helper__grid' },
        [...ALPHABET].map((letter) =>
          el('span', { class: 'helper__cell' }, [
            el('b', { text: letter }),
            el('i', { text: String(letter.charCodeAt(0)) }),
          ])
        )
      ),
    ]),
  ]);

  queueMicrotask(() => input.focus());

  return el('div', { class: 'stack' }, [
    el('div', { class: 'card transmission-card' }, [
      el('div', { class: 'transmission__meta fine' }, [
        el('span', { class: 'dot-live' }),
        el('span', { text: 'rx · 8-bit · ascii' }),
      ]),
      transmission,
    ]),
    form,
    table,
  ]);
}
