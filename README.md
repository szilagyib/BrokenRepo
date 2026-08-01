# broken-repo

A name day surprise disguised as a broken repository. It opens as an anonymous
project with a failing build; you fix four small engineering puzzles, "deploy" it,
and the deploy turns out to be the card.

The reveal is held to the very end — nothing before the finale gives it away.

## Stack

Vanilla JS, no framework, zero runtime dependencies. Vite for the build, Vitest +
Playwright for tests.

```bash
npm install
npm run dev        # local dev server
npm test           # unit tests
npm run test:e2e   # playthrough (desktop + mobile)
npm run build      # -> dist/
```

## Deploy (Cloudflare Pages)

Static site. Connect the repo, then:

- Build command: `npm run build`
- Output directory: `dist`
- Env var: `NODE_VERSION = 22`

No committed lock file (a Windows-generated one breaks `npm ci` on Cloudflare's
Linux builder), so the build runs `npm install`.
