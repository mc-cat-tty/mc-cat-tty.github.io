import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { SITE_PATHS } from './routes';
import { redirectLegacyHash } from './redirectLegacyHash';

redirectLegacyHash(SITE_PATHS.home, Object.values(SITE_PATHS));

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);