import type { Plugin } from 'vite';

// Maps an html entry (e.g. 'blog/index.html') to the paths handled by its React router
type RoutePages = Record<string, string[]>;

const withTrailingSlash = (path: string) => path.endsWith('/') ? path : `${path}/`;

// Serves the right html entry for each route, both in dev mode and in the final build
const routePages = (pages: RoutePages): Plugin => ({
  name: 'route-pages',

  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const [path, query] = (req.url ?? '').split('?');
      const entry = Object.keys(pages).find(html => pages[html].includes(withTrailingSlash(path)));
      if (entry) req.url = `/${entry}${query ? `?${query}` : ''}`;
      next();
    });
  },

  generateBundle: {
    order: 'post',
    handler(_options, bundle) {
      for (const [entry, paths] of Object.entries(pages)) {
        const html = bundle[entry];
        if (html?.type !== 'asset') this.error(`${entry} is missing from the build`);
        for (const path of paths) {
          const fileName = `${path.slice(1)}index.html`;
          if (fileName !== entry) this.emitFile({ type: 'asset', fileName, source: html.source });
        }
      }
    },
  },
});

export default routePages;
