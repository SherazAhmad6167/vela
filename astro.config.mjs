// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // The folder the site is hosted in. "/" for velaie.web.app; scripts/build-demo.mjs sets it for
  // copies hosted inside another site, such as technoverse.ie/demo/vela/v1/.
  base: process.env.VELA_BASE || '/',
  vite: {
    plugins: [tailwindcss()]
  }
});