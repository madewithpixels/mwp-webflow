import { defineConfig } from 'astro/config';

export default defineConfig({
  // no Astro toolbar: the page should run no script even while you work on it (the dev server still adds its own reload script)
  devToolbar: { enabled: false },
  // keep the line breaks between elements: they are the spaces in the heading when it runs on one line
  compressHTML: false,
  // The CSS minifier rewrites scroll animations into a form browsers reject, so the CSS is published as written.
  vite: { build: { cssMinify: false } },
  // one real stylesheet, not inlined, so it is easy to read in the browser
  build: { inlineStylesheets: 'never' },
});
