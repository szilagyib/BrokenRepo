/**
 * Console easter eggs. He is a software engineer; devtools will be open.
 *
 * Nothing here spoils the finale outright — `us()` hands back a base64 payload
 * so that finding the secret early still costs a little effort.
 */

const STYLE = {
  banner:
    'font: 600 13px ui-monospace, monospace; color:#ff6b9d; background:#0d1220;' +
    'padding:10px 16px; border-radius:8px; line-height:1.9;',
  dim: 'font: 12px ui-monospace, monospace; color:#5d6885;',
  hint: 'font: 12px ui-monospace, monospace; color:#ffb86b;',
  letter:
    'font: 400 13px ui-monospace, monospace; color:#ffa8c5; line-height:2; padding:4px 0;',
};

/** btoa() is Latin-1 only, and this message has accents — so encode UTF-8 first. */
const toBase64 = (text) =>
  btoa(Array.from(new TextEncoder().encode(text), (byte) => String.fromCharCode(byte)).join(''));

const SEALED = toBase64(
  'Nem véletlenül találtad meg ezt. Sosem volt itt hiba. ' +
    'Csak azt szerettem volna, hogy egy kicsit olyasmivel tölts időt, amit neked csináltam. ' +
    'Menj vissza és fejezd be a buildet — a vége sokkal jobb, mint ez a sor. — b.'
);

/** Symmetric to toBase64: paste-ready, and it survives the accents. */
const DECODER = (payload) =>
  `new TextDecoder().decode(Uint8Array.from(atob("${payload}"), c => c.charCodeAt(0)))`;

const FULL_LETTER = [
  '',
  '  ┌─────────────────────────────────────────────┐',
  '  │  git log --author="borbála" --since="mindig" │',
  '  └─────────────────────────────────────────────┘',
  '',
  '  commit ffffffffffffffffffffffffffffffffffffffff',
  '  Author: Borbála',
  '  Date:   minden egyes nap',
  '',
  '      feat: te',
  '',
  '      Boldog névnapot, Dániel.',
  '      Nincs benne technikai adósság. Nem is akarom refaktorálni.',
  '      Szeretlek.',
  '',
];

export function installEasterEggs() {
  console.log('%cundisclosed@1.0.0\n4 errors — build failed', STYLE.banner);
  console.log('%cThere is more in this bundle than the UI shows.', STYLE.dim);
  console.log('%cTry: us()', STYLE.hint);

  let unlocked = false;

  function us() {
    if (unlocked) {
      console.log(`%c${FULL_LETTER.join('\n')}`, STYLE.letter);
    } else {
      console.log('%cSealed until the build passes. But you could open it early:', STYLE.dim);
      console.log(`%c${DECODER(SEALED)}`, STYLE.hint);
    }
  }

  // Nicer than "ƒ us()" when he types `us` without calling it.
  us.toString = () => 'us() — call it.';
  window.us = us;

  return {
    unlock() {
      unlocked = true;
      console.log('%cus() unlocked. Call it again.', STYLE.hint);
    },
  };
}
