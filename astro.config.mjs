import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://lingy12.github.io',
  base: '/lgy-web/',
  integrations: [tailwind()],
  output: 'static',
});
