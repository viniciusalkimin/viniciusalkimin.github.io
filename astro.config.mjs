// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project/user site:
// https://viniciusalkimin.github.io/ (custom user site, served from root)
export default defineConfig({
  site: 'https://viniciusalkimin.github.io',
  output: 'static',
  build: {
    assets: '_assets',
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    plugins: [
      {
        name: 'legacy-directory-index',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const url = String(/** @type {{ url?: string }} */ (req).url ?? '');
            if (url === '/legacy' || url === '/legacy/') {
              res.statusCode = 302;
              res.setHeader('Location', '/legacy/index.html');
              res.end();
              return;
            }
            next();
          });
        },
      },
    ],
  },
});
