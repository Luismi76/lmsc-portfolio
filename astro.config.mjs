import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel/serverless';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  site: 'https://lmsc.es', // cámbialo si usas otro dominio
  adapter: vercel(),
  integrations: [
    tailwind({ applyBaseStyles: true }),
    sitemap()
  ],
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    }
  },

  // 👇 Añade este bloque
  security: {
    checkOrigin: false, // Desactiva la verificación CSRF de Astro v5
  },
});
