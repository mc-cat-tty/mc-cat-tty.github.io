import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Starts an app in the browser. Built pages already contain their html, so React only has
// to attach to it; in dev mode the page is empty and React renders it from scratch.
export const mountApp = (app: React.ReactNode) => {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error("Could not find root element to mount to");
  }

  const tree = (
    <React.StrictMode>
      <BrowserRouter>{app}</BrowserRouter>
    </React.StrictMode>
  );

  if (rootElement.hasChildNodes()) {
    hydrateRoot(rootElement, tree);
  } else {
    createRoot(rootElement).render(tree);
  }
};
