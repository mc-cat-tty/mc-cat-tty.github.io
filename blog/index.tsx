import React from 'react';
import ReactDOM from 'react-dom/client';
import Blog from './Blog.tsx';
import '@/index.css';
import { BLOG_HOME, BLOG_PATHS } from '@/routes';
import { redirectLegacyHash } from '@/redirectLegacyHash';

redirectLegacyHash(BLOG_HOME, Object.values(BLOG_PATHS));

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <Blog />
  </React.StrictMode>
);