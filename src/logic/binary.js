/**
 * Stage 3 — decode an 8-bit ASCII transmission.
 */

export const SECRET = { hu: 'LOVE', en: 'LOVE' };

const COMBINING_MARKS = /[̀-ͯ]/g;
const NON_ALPHANUMERIC = /[^a-z0-9]/gi;

export function textToBinary(text) {
  return [...text]
    .map((char) => char.charCodeAt(0).toString(2).padStart(8, '0'))
    .join(' ');
}

/** The inverse of textToBinary — proves the transmission really is decodable ASCII. */
export function binaryToText(binary) {
  return binary
    .trim()
    .split(/\s+/)
    .map((byte) => {
      if (!/^[01]{8}$/.test(byte)) {
        throw new Error(`Not an 8-bit byte: "${byte}"`);
      }
      return String.fromCharCode(parseInt(byte, 2));
    })
    .join('');
}

/** Strips accents, spaces and case so a near-miss answer still counts. */
export function normalizeAnswer(value) {
  return value
    .normalize('NFD')
    .replace(COMBINING_MARKS, '')
    .replace(NON_ALPHANUMERIC, '')
    .toUpperCase();
}

export function checkAnswer(guess, expected) {
  const normalized = normalizeAnswer(guess);
  return normalized.length > 0 && normalized === normalizeAnswer(expected);
}
