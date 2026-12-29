import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://eduonemis.github.io',
  base: '/eduoneMisSystem',
  // Output assistant.html / category_Study123.html so existing URLs keep working.
  build: { format: 'file' },
  trailingSlash: 'never',
});
