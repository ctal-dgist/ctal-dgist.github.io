import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ctal-dgist.github.io',
  output: 'static',
  build: { format: 'file' },
  trailingSlash: 'never',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
