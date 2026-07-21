# project: dániel

A name day surprise disguised as a broken repository. He opens what looks like an
anonymous project with a failing build, fixes four "bugs", deploys it — and the
deploy is the birthday card.

## The arc

The reveal is held to the very end. Nothing before the finale mentions a name day:
not the copy, not the page title, not the favicon. Hints escalate stage by stage.

| Stage | Puzzle | What it hints at |
|-------|--------|------------------|
| intro | — | nothing. An unknown repo with 4 errors. |
| 1 · build | find the line that caps a loop | `state.isBeating` |
| 2 · circuit | flip inputs until the output lights | the output is a heart; inputs are `us` / `now` |
| 3 · decode | decode 4 bytes of 8-bit ASCII | the word is `IGEN` / `LOVE` |
| 4 · merge | resolve a conflict | the branches are `borbala` and `daniel` |
| deploy | — | the pipeline runs |
| finale | — | the reveal, the letter, the illustration |

Stage 2's circuit is `XOR(A,B) AND (AND(C,D) OR NOT(XOR(A,B)))`. The `NOT` branch is
a deliberate decoy — it lights up immediately and contributes nothing once XOR is
true, so the circuit reduces to `XOR(A,B) AND C AND D`. Tests pin this down: no
single input can solve it, and every solution needs at least three inputs on.

## Easter eggs

For when he opens devtools, which he will:

- an ASCII comment block in `index.html`
- a styled console banner on load
- `us()` in the console — sealed before the finale, and it hands back a base64
  payload with a decode one-liner rather than the plaintext
- `public/robots.txt`

## Stack

Vanilla JS, no framework, no runtime dependencies. Vite for the build, Vitest for
logic, Playwright for the playthrough.

```bash
npm install
npm run dev        # local dev server
npm test           # unit tests (logic, i18n, highlighter)
npm run test:e2e   # playthrough, desktop + mobile
npm run test:all
npm run build      # -> dist/
```

## Deploying to Cloudflare Pages

It is a static site, so nothing special is needed.

**Via dashboard:** Workers & Pages → Create → Pages → connect the repo, then set

- build command: `npm run build`
- output directory: `dist`

**Via CLI:**

```bash
npm run build
npx wrangler pages deploy dist
```

`public/_headers` sets the security and caching headers; Pages picks it up
automatically.

## Language and theme

Hungarian by default (falls back to English for non-`hu` browsers), toggled in the
header. Dark by default, with a light theme; both are resolved before first paint
so there is no flash. Both preferences persist in `localStorage`.

`tests/i18n.test.js` enforces that the two dictionaries never drift apart and that
no pre-finale string leaks the surprise.
