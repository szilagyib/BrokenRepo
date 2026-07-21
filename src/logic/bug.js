/**
 * Stage 1 — find the line that limits love.
 * The snippet stays in English (it is code); only the prose around it is translated.
 */

export const SNIPPET = {
  language: 'javascript',
  lines: [
    '// src/core.js',
    '',
    'function pulse(state) {',
    '  let beats = 0;',
    '',
    '  while (state.isBeating) {',
    '    beats += 1;',
    '    if (beats > 1000) state.isBeating = false;',
    '  }',
    '',
    '  return beats;',
    '}',
  ],
  /** 1-indexed, matching the gutter the player sees. */
  buggyLine: 8,
  fixedLine: '    // there is no upper bound here. there never was.',
};

export function checkLine(lineNumber, snippet = SNIPPET) {
  return lineNumber === snippet.buggyLine;
}

/** Lines that are blank or pure punctuation are not selectable targets. */
export function isSelectable(line) {
  return line.trim().length > 1;
}
