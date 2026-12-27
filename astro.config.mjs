import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://meloervy.github.io',
  base: '/meloervy',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
