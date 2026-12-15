import { installSystemTheme } from './systemTheme';

const environment = (dark = false, blocked = false) => {
  const media = new EventTarget();
  media.matches = dark;
  const storage = () => {
    const values = new Map();
    return {
      getItem: key => {
        if (blocked) throw new Error('blocked');
        return values.get(key) ?? null;
      },
      setItem: (key, value) => {
        if (blocked) throw new Error('blocked');
        values.set(key, value);
      }
    };
  };
  const target = new EventTarget();
  target.document = document.implementation.createHTMLDocument();
  target.localStorage = storage();
  target.matchMedia = () => media;
  target.location = { origin: 'http://localhost' };
  target.parent = target;
  const choose = preference => target.dispatchEvent(new CustomEvent('nlmk-theme-preference', { detail: preference }));
  const system = value => {
    media.matches = value;
    media.dispatchEvent(new Event('change'));
  };
  return { target, choose, system, root: target.document.documentElement };
};

describe('automatic Storybook theme', () => {
  it('follows the system initially and on subsequent changes', () => {
    const env = environment();
    const stop = installSystemTheme(env.target);
    expect(env.root.dataset.theme).toBe('light-theme');
    env.system(true);
    expect(env.root.dataset.theme).toBe('dark-theme');
    expect(env.root.dataset.themePreference).toBe('system');
    stop();
  });

  it('keeps a manual choice until reset to system', () => {
    const env = environment(true);
    const stop = installSystemTheme(env.target);
    env.choose('light');
    env.system(true);
    expect(env.root.dataset.theme).toBe('light-theme');
    expect(env.target.localStorage.getItem('nlmk-storybook-theme-preference')).toBe('light');
    env.choose('system');
    expect(env.root.dataset.theme).toBe('dark-theme');
    env.system(false);
    expect(env.root.dataset.theme).toBe('light-theme');
    stop();
  });

  it.each([
    ['nlmk-storybook-theme', 'dark'],
    ['nlmk-storybook-theme-class', 'dark-theme']
  ])('восстанавливает тему из прежнего ключа %s', (key, value) => {
    const env = environment(false);
    env.target.localStorage.setItem(key, value);
    const stop = installSystemTheme(env.target);
    expect(env.root.dataset.theme).toBe('dark-theme');
    expect(env.root.dataset.themePreference).toBe('dark');
    stop();
  });

  it('в новой вкладке сохраняет ручной выбор и после сброса снова следует за системой', () => {
    const first = environment();
    const stop = installSystemTheme(first.target);
    first.choose('dark');
    stop();
    const next = environment();
    next.target.localStorage = first.target.localStorage;
    const close = installSystemTheme(next.target);
    expect(next.root.dataset.theme).toBe('dark-theme');
    next.choose('system');
    expect(next.root.dataset.theme).toBe('light-theme');
    close();
    const last = environment(true);
    last.target.localStorage = first.target.localStorage;
    const dispose = installSystemTheme(last.target);
    expect(last.root.dataset.themePreference).toBe('system');
    expect(last.root.dataset.theme).toBe('dark-theme');
    dispose();
  });

  it('works without storage access and retains an in-memory manual choice', () => {
    const env = environment(false, true);
    const stop = installSystemTheme(env.target);
    env.choose('dark');
    env.system(false);
    expect(env.root.dataset.theme).toBe('dark-theme');
    env.choose('system');
    expect(env.root.dataset.theme).toBe('light-theme');
    stop();
  });

  it('removes listeners on cleanup and ignores invalid preferences', () => {
    const env = environment();
    const stop = installSystemTheme(env.target);
    env.choose('invalid');
    expect(env.root.dataset.themePreference).toBe('system');
    stop();
    env.system(true);
    expect(env.root.dataset.theme).toBe('light-theme');
  });
});
