import { describe, it, expect } from 'vitest';

import { LANGUAGES, DEFAULT_LANGUAGE, STRINGS, createTranslator } from '../src/i18n.js';

const keysOf = (language) => Object.keys(STRINGS[language]).sort();

describe('i18n', () => {
  it('ships every declared language', () => {
    for (const language of LANGUAGES) {
      expect(STRINGS[language]).toBeDefined();
    }
    expect(LANGUAGES).toContain(DEFAULT_LANGUAGE);
  });

  it('has identical key sets across languages', () => {
    const [reference, ...rest] = LANGUAGES;
    for (const language of rest) {
      expect(keysOf(language)).toEqual(keysOf(reference));
    }
  });

  it('has no empty strings', () => {
    for (const language of LANGUAGES) {
      for (const [key, value] of Object.entries(STRINGS[language])) {
        expect(value.trim(), `${language}.${key}`).not.toBe('');
      }
    }
  });

  it('translates a known key', () => {
    expect(createTranslator('en')('title.start')).toBe('Run the pipeline');
    expect(createTranslator('hu')('title.start')).toBe('Pipeline indítása');
  });

  it('keeps the name day out of every pre-finale string', () => {
    // Branch names in stage 4 are the deliberate late hint, right before the reveal.
    const revealKeys = [
      'meta.title.revealed',
      'brand.repo.revealed',
      'stage.4.ours',
      'stage.4.theirs',
    ];
    const isReveal = (key) => key.startsWith('finale.') || revealKeys.includes(key);

    for (const language of LANGUAGES) {
      for (const [key, value] of Object.entries(STRINGS[language])) {
        if (isReveal(key)) continue;
        expect(value.toLowerCase(), `${language}.${key} leaks the surprise`).not.toMatch(
          /névnap|name day|dániel|daniel/i
        );
      }
    }
  });

  it('keeps the first impression purely technical', () => {
    // Before he clicks start, nothing should hint that this is a love letter.
    const romance = /szerelem|szeret|szív|love|heart|❤|♥/i;

    for (const language of LANGUAGES) {
      for (const [key, value] of Object.entries(STRINGS[language])) {
        if (!key.startsWith('title.') && !key.startsWith('boot.') && !key.startsWith('brand.repo')) {
          continue;
        }
        if (key.endsWith('.revealed')) continue;
        expect(value, `${language}.${key} gives it away too early`).not.toMatch(romance);
      }
    }
  });

  it('throws loudly on a missing key rather than rendering blank', () => {
    expect(() => createTranslator('hu')('nope.not.here')).toThrow(/Missing translation/);
  });

  it('falls back to the default language for an unknown locale', () => {
    expect(createTranslator('de')('title.start')).toBe('Pipeline indítása');
  });

  it('keeps the language toggle label pointing at the other language', () => {
    expect(createTranslator('hu')('ui.lang')).toBe('EN');
    expect(createTranslator('en')('ui.lang')).toBe('HU');
  });
});
