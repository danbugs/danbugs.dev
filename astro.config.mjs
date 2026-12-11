import { defineConfig } from 'astro/config';
import { remarkMermaid } from './src/lib/mermaid.mjs';

export default defineConfig({
  site: 'https://danbugs.dev',
  // One form of every address, so a page is never reachable (and indexed) under two.
  trailingSlash: 'always',
  markdown: { remarkPlugins: [remarkMermaid], shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
});
