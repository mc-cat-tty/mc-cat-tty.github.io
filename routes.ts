// Every page of the website. The build creates an index.html for each of these
// paths, so that they can be opened (and crawled) directly.
// Keep the trailing slash: it is the URL that GitHub Pages serves.

export const SITE_PATHS = {
  home: '/',
  projects: '/projects/',
  notes: '/notes/',
} as const;

export const BLOG_HOME = '/blog/';

export const BLOG_PATHS = {
  adAssignments: '/blog/ad-assignments/',
  llvmBackendAssignments: '/blog/llvm-backend-assignments/',
} as const;
