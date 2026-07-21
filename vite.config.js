import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'es2022',
  },
  test: {
    // tests/e2e belongs to Playwright — vitest would try to run the specs itself.
    include: ['tests/**/*.test.js'],
  },
});
