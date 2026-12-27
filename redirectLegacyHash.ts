// The website used to have hash URLs (e.g. /#/projects). Call this before rendering
// the router to turn them into the current ones (e.g. /projects/).
export const redirectLegacyHash = (base: string, paths: string[]) => {
  const match = window.location.hash.match(/^#\/(.*?)\/?$/);
  if (!match) return;

  const target = match[1] ? `${base}${match[1]}/` : base;
  if (target === base || paths.includes(target)) {
    window.history.replaceState(null, '', target);
  }
};
