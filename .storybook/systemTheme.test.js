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
  target.sessionStorage = storage();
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

  it('keeps a manual session override until reset to system', () => {
    const env = environment(true);
    const stop = installSystemTheme(env.target);
    env.choose('light');
    env.system(true);
    expect(env.root.dataset.theme).toBe('light-theme');
    expect(env.target.sessionStorage.getItem('nlmk-storybook-theme-preference')).toBe('light');
    env.choose('system');
    expect(env.root.dataset.theme).toBe('dark-theme');
    env.system(false);
    expect(env.root.dataset.theme).toBe('light-theme');
    stop();
  });

  it('restores only a session preference, not an old effective localStorage theme', () => {
    const env = environment(false);
    env.target.localStorage.setItem('nlmk-storybook-theme', 'dark');
    let stop = installSystemTheme(env.target);
    expect(env.root.dataset.theme).toBe('light-theme');
    env.choose('dark');
    stop();
    stop = installSystemTheme(env.target);
    expect(env.root.dataset.theme).toBe('dark-theme');
    stop();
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
