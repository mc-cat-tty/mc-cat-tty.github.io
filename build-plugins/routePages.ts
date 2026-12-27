import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import type { Plugin, ResolvedConfig, Rollup } from 'vite';

interface RoutePagesOptions {
  // Maps an html entry (e.g. 'blog/index.html') to the paths handled by its React router
  pages: Record<string, string[]>;
  // Module exporting renderPage(path), which returns the content of a page and its <head> tags
  renderer: string;
}

type RenderPage = (path: string) => { head: string; body: string };

const EMPTY_ROOT = '<div id="root"></div>';
const DEFAULT_TITLE = /<title>.*?<\/title>/;

const withTrailingSlash = (url: string) => url.endsWith('/') ? url : `${url}/`;

// Bundles the renderer for Node and loads it
const loadRenderer = async (renderer: string, config: ResolvedConfig): Promise<RenderPage> => {
  const { output } = await build({
    configFile: false,
    root: config.root,
    base: config.base,
    mode: config.mode,
    logLevel: 'warn',
    publicDir: false,
    resolve: { alias: config.resolve.alias },
    ssr: { noExternal: true },
    build: {
      ssr: renderer,
      write: false,
      assetsDir: config.build.assetsDir,
      rollupOptions: { output: { inlineDynamicImports: true } },
    },
  }) as Rollup.RollupOutput;

  const dir = await mkdtemp(path.join(tmpdir(), 'prerender-'));
  try {
    const file = path.join(dir, 'renderer.mjs');
    await writeFile(file, output[0].code);
    return (await import(pathToFileURL(file).href)).renderPage;
  } finally {
    await rm(dir, { recursive: true });
  }
};

// Serves the right html entry for each route in dev mode, and
// writes an index.html with the prerendered content of each route in the final build
const routePages = ({ pages, renderer }: RoutePagesOptions): Plugin => {
  let config: ResolvedConfig;

  return {
    name: 'route-pages',

    configResolved(resolvedConfig) {
      config = resolvedConfig;
    },

    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const [url, query] = (req.url ?? '').split('?');
        const entry = Object.keys(pages).find(html => pages[html].includes(withTrailingSlash(url)));
        if (entry) req.url = `/${entry}${query ? `?${query}` : ''}`;
        next();
      });
    },

    generateBundle: {
      order: 'post',
      async handler(_options, bundle) {
        const renderPage = await loadRenderer(renderer, config);

        for (const [entry, paths] of Object.entries(pages)) {
          const html = bundle[entry];
          if (html?.type !== 'asset') this.error(`${entry} is missing from the build`);

          const template = html.source.toString();
          if (!template.includes(EMPTY_ROOT)) this.error(`${entry} has no ${EMPTY_ROOT}`);
          if (!DEFAULT_TITLE.test(template)) this.error(`${entry} has no <title>`);

          for (const url of paths) {
            const fileName = `${url.slice(1)}index.html`;
            const { head, body } = renderPage(url);
            const source = template
              .replace(DEFAULT_TITLE, defaultTitle => head || defaultTitle)
              .replace(EMPTY_ROOT, () => `<div id="root">${body}</div>`);
            if (fileName === entry) html.source = source;
            else this.emitFile({ type: 'asset', fileName, source });
          }
        }
      },
    },
  };
};

export default routePages;
