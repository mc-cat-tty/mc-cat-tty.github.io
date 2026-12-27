// The website used to have hash URLs (e.g. /#/projects). Call this before mounting
// the app to send them to the current ones (e.g. /projects/).
export const redirectLegacyHash = (base: string, paths: string[]) => {
  const match = window.location.hash.match(/^#\/(.*?)\/?$/);
  if (!match) return;

  const target = match[1] ? `${base}${match[1]}/` : base;
  if (target === window.location.pathname) {
    window.history.replaceState(null, '', target);
  } else if (paths.includes(target)) {
    window.location.replace(target);  // Each page has its own html, so load it
  }
};
