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
    sitemap(),
  ],

  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    // 🔧 Reescritura solo para /admin (no afecta al resto)
    plugins: [
      {
        name: 'rewrite-admin-index',
        configureServer(server) {
          server.middlewares.use((req, _res, next) => {
            if (req.url === '/admin' || req.url === '/admin/') {
              req.url = '/admin/index.html';
            }
            next();
          });
        },
      },
    ],
  },

  // ⚙️ Mantén las rutas como estaban
  trailingSlash: 'ignore',

  // 🛡️ Desactiva la comprobación CSRF de Astro v5 (necesario para formularios locales)
  security: {
    checkOrigin: false,
  },
});

