export function installSystemTheme(target) {
  const preferenceKey = 'nlmk-storybook-theme-preference';
  const media = target.matchMedia('(prefers-color-scheme: dark)');
  const valid = value => ['system', 'light', 'dark'].includes(value);
  const readPreference = () => {
    try {
      const saved = target.sessionStorage.getItem(preferenceKey);
      return valid(saved) ? saved : 'system';
    } catch {
      return 'system';
    }
  };
  let preference = readPreference();
  const apply = () => {
    const theme = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference;
    const root = target.document.documentElement;
    root.dataset.themePreference = preference;
    root.dataset.theme = `${theme}-theme`;
    root.style.colorScheme = theme;
    // The existing docs/theme addon reads these effective values, not the preference.
    try {
      target.localStorage.setItem('nlmk-storybook-theme', theme);
      target.localStorage.setItem('nlmk-storybook-theme-class', `${theme}-theme`);
    } catch {
      /* Embedded previews may not have storage access. */
    }
  };
  const choose = value => {
    if (!valid(value)) return;
    preference = value;
    try {
      target.sessionStorage.setItem(preferenceKey, value);
    } catch {
      /* Keep an in-memory override. */
    }
    apply();
  };
  const onChoice = event => choose(event.detail);
  const onStorage = event => {
    if (event.key !== preferenceKey) return;
    preference = readPreference();
    apply();
  };
  const onMessage = event => {
    if (event.source !== target.parent || event.origin !== target.location.origin) return;
    if (event.data?.type === 'nlmk-theme-preference') choose(event.data.preference);
  };
  media.addEventListener('change', apply);
  target.addEventListener('nlmk-theme-preference', onChoice);
  target.addEventListener('storage', onStorage);
  target.addEventListener('message', onMessage);
  apply();
  return () => {
    media.removeEventListener('change', apply);
    target.removeEventListener('nlmk-theme-preference', onChoice);
    target.removeEventListener('storage', onStorage);
    target.removeEventListener('message', onMessage);
  };
}
