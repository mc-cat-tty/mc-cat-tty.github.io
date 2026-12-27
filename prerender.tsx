import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import Blog from './blog/Blog';
import { BLOG_HOME } from './routes';

// Tags rendered by PageMeta.tsx, which React puts before the content of the page
const META_TAGS = /^((?:<link[^>]*>)*)((?:<title>[^<]*<\/title>|<meta[^>]*>)+)/;

// Used at build time only (see build-plugins/routePages.ts): returns the html of a page.
// The tree must match the one in mountApp.tsx.
export const renderPage = (path: string) => {
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={path}>
        {path.startsWith(BLOG_HOME) ? <Blog /> : <App />}
      </StaticRouter>
    </React.StrictMode>
  );

  return {
    head: html.match(META_TAGS)?.[2] ?? '',
    body: html.replace(META_TAGS, '$1'),
  };
};
