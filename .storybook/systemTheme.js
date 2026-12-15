export function installSystemTheme(target) {
  const preferenceKey = 'nlmk-storybook-theme-preference';
  const media = target.matchMedia('(prefers-color-scheme: dark)');
  const valid = value => ['system', 'light', 'dark'].includes(value);
  const readPreference = () => {
    try {
      const storage = target.localStorage;
      const saved = storage.getItem(preferenceKey);
      if (valid(saved)) return saved;
      // Учитываем выбор, сохранённый прежним переключателем Storybook.
      const legacy = storage.getItem('nlmk-storybook-theme');
      if (legacy === 'dark' || legacy === 'light') return legacy;
      const legacyClass = storage.getItem('nlmk-storybook-theme-class');
      if (legacyClass === 'dark-theme') return 'dark';
      if (legacyClass === 'light-theme') return 'light';
      return 'system';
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
    // Храним режим отдельно от текущего цвета, чтобы системная тема не стала ручной.
    try {
      target.localStorage.setItem(preferenceKey, preference);
      target.localStorage.setItem('nlmk-storybook-theme', theme);
      target.localStorage.setItem('nlmk-storybook-theme-class', `${theme}-theme`);
    } catch {
      /* При запрете доступа к хранилищу тема сохраняется в памяти. */
    }
  };
  const choose = value => {
    if (!valid(value)) return;
    preference = value;
    apply();
  };
  const onChoice = event => choose(event.detail);
  const onStorage = event => {
    if (event.key !== preferenceKey && event.key !== null) return;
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
