import { contrastRatio } from '../src/components/_storybook/ColorPalette/contrast';
import { dependentColor, installPaletteDependencies } from './paletteDependencies';

describe('Storybook palette dependencies', () => {
  it.each([
    ['#FFFFFF', '#99B5E2'],
    ['#B6EAC4', '#4ACB69'],
    ['#001729', '#174A9E'],
    ['#FFFFFF', '#FFFFFF'],
    ['#000000', '#000000'],
    ['#777777', '#777777'],
    ['#FFFFFF80', '#C3A8E6']
  ])('pairs %s with its actual %s fill', (source, background) => {
    expect(contrastRatio(dependentColor(source, background), background)).toBeGreaterThanOrEqual(4.5);
  });

  it('preserves a passing foreground', () => {
    expect(dependentColor('#FFFFFF', '#174A9E')).toBe('#FFFFFF');
  });

  it('checks icon/border pairs at 3:1', () => {
    expect(contrastRatio(dependentColor('#99B5E2', '#A7BFE5', 3), '#A7BFE5')).toBeGreaterThanOrEqual(3);
  });

  it('keeps meaningful table headings readable and restores all overrides on exit', () => {
    const scope = document.createElement('div');
    scope.innerHTML =
      '<table><thead><tr><th><div id="heading" style="opacity:0.5;color:#001729;background-color:#fff">Статус</div><button disabled style="opacity:0.5">Недоступно</button></th></tr></thead></table>';
    document.body.append(scope);
    [scope, ...Array.from(scope.querySelectorAll('*'))].forEach(element => {
      element.getClientRects = () => [{ width: 100, height: 20 }] as unknown as DOMRectList;
    });
    const originalRequest = global.requestAnimationFrame;
    const originalCancel = global.cancelAnimationFrame;
    let callback: FrameRequestCallback | undefined;
    global.requestAnimationFrame = fn => {
      callback = fn;
      return 1;
    };
    global.cancelAnimationFrame = () => undefined;
    let stop: (() => void) | undefined;
    try {
      stop = installPaletteDependencies(scope, '#FFFFFF');
      callback?.(0);
      expect(scope.querySelector<HTMLElement>('#heading')?.style.opacity).toBe('1');
      expect(scope.querySelector('button')?.style.opacity).toBe('0.5');
      stop();
      expect(scope.querySelector<HTMLElement>('#heading')?.style.opacity).toBe('0.5');
    } finally {
      stop?.();
      global.requestAnimationFrame = originalRequest;
      global.cancelAnimationFrame = originalCancel;
      scope.remove();
    }
  });
});
