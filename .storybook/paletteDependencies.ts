import { brandColors } from '../src/components/_storybook/ColorPalette/brandColors';
import { composite, contrastRatio } from '../src/components/_storybook/ColorPalette/contrast';

const hex = (value: number) => Math.round(value).toString(16).padStart(2, '0');
const parseColor = (value: string): string | undefined => {
  if (value === 'transparent') return '#00000000';
  const channels = value
    .match(/^rgba?\(([^)]+)\)$/)?.[1]
    .split(/[\s,/]+/)
    .map(Number);
  if (!channels || channels.length < 3 || channels.some(Number.isNaN)) return;
  return `#${channels.slice(0, 3).map(hex).join('')}${hex((channels[3] ?? 1) * 255)}`;
};

/** Select the foreground against its actual fill, not against the page theme. */
export const dependentColor = (source: string, background: string, minimum = 4.5): string => {
  if (contrastRatio(source, background) >= minimum) return source;
  const candidates = [
    brandColors.royalBlue.hex,
    brandColors.sapphireBlue.hex,
    brandColors.black.hex,
    brandColors.white.hex
  ];
  const enhanced = candidates.find(color => contrastRatio(color, background) >= 7);
  // Mid-tone fills may not support AAA. Pick the strongest exact brand anchor, not a generated hue.
  return (
    enhanced ??
    candidates.reduce((best, color) =>
      contrastRatio(color, background) > contrastRatio(best, background) ? color : best
    )
  );
};

type Override = {
  element: HTMLElement | SVGElement;
  property: string;
  before: string;
  priority: string;
  applied: string;
};

/** Storybook-only role pairing. Never mutates DS tokens or published component APIs. */
export const installPaletteDependencies = (scope: HTMLElement, fallback: string) => {
  let overrides: Override[] = [];
  let frame = 0;
  let stopped = false;
  const restore = () => {
    overrides.forEach(({ element, property, before, priority, applied }) => {
      // A story may have updated its own inline styles since our last pass.
      if (element.style.getPropertyValue(property) !== applied) return;
      if (before) element.style.setProperty(property, before, priority);
      else element.style.removeProperty(property);
    });
    overrides = [];
  };
  const override = (element: HTMLElement | SVGElement, property: string, value: string) => {
    const before = element.style.getPropertyValue(property);
    const priority = element.style.getPropertyPriority(property);
    element.style.setProperty(property, value, 'important');
    overrides.push({ element, property, before, priority, applied: element.style.getPropertyValue(property) });
  };
  const apply = (
    element: HTMLElement | SVGElement,
    property: string,
    value: string,
    background: string,
    minimum = 4.5
  ) => {
    const source = parseColor(value);
    if (!source || source.endsWith('00')) return;
    const next = dependentColor(source, background, minimum);
    if (next === source) return;
    override(element, property, next);
  };
  const backgroundOf = (element: Element): string | undefined => {
    const ancestors: Element[] = [];
    for (let current: Element | null = element; current; current = current.parentElement) ancestors.push(current);
    let result = fallback;
    for (const ancestor of ancestors.reverse()) {
      const style = getComputedStyle(ancestor);
      // Images/gradients need a separate visual check; do not guess their luminance.
      if (style.backgroundImage !== 'none') return;
      const color = parseColor(style.backgroundColor);
      if (color) result = composite(color, result);
    }
    return result;
  };
  const observe = () =>
    observer.observe(scope, { subtree: true, childList: true, attributes: true, characterData: true });
  const update = () => {
    frame = 0;
    if (stopped) return;
    observer.disconnect();
    restore();
    const elements = [scope, ...Array.from(scope.querySelectorAll<HTMLElement | SVGElement>('*'))];
    // A transitioning fill and an already-updated foreground are not a valid pair.
    // Keep geometry/opacity motion, but switch palette colors atomically in this preview.
    elements.forEach(element => {
      if (!(element instanceof HTMLElement || element instanceof SVGElement) || !element.getClientRects().length)
        return;
      if (element.closest('[disabled], [aria-disabled="true"]')) return;
      // An unavailable sort action does not make the column heading itself inactive information.
      if (element.closest('th, [role="columnheader"]') && Number(getComputedStyle(element).opacity) < 1) {
        override(element, 'opacity', '1');
      }
      const properties = getComputedStyle(element)
        .transitionProperty.split(',')
        .map(value => value.trim());
      const nonColor = properties.flatMap(property =>
        property === 'all'
          ? ['transform', 'translate', 'rotate', 'scale', 'opacity', 'width', 'height', 'max-height', 'max-width']
          : /color|background|border|outline|fill|stroke/.test(property)
            ? []
            : [property]
      );
      if (nonColor.join(', ') !== properties.join(', '))
        override(element, 'transition-property', nonColor.join(', ') || 'none');
    });
    elements.forEach(element => {
      if (!(element instanceof HTMLElement || element instanceof SVGElement)) return;
      if (element.closest('[disabled], [aria-disabled="true"]') || !element.getClientRects().length) return;
      const background = backgroundOf(element);
      if (!background) return;
      const style = getComputedStyle(element);
      apply(element, 'color', style.color, background);
      if (element instanceof SVGElement) {
        apply(element, 'fill', style.fill, background, 3);
        apply(element, 'stroke', style.stroke, background, 3);
      }
      for (const edge of ['top', 'right', 'bottom', 'left']) {
        if (parseFloat(style.getPropertyValue(`border-${edge}-width`)) > 0) {
          apply(element, `border-${edge}-color`, style.getPropertyValue(`border-${edge}-color`), background, 3);
        }
      }
      if (style.outlineStyle !== 'none') apply(element, 'outline-color', style.outlineColor, background, 3);
    });
    observe();
  };
  const schedule = () => {
    if (!frame && !stopped) frame = requestAnimationFrame(update);
  };
  const observer = new MutationObserver(schedule);
  const events = ['pointerover', 'pointerout', 'focusin', 'focusout', 'input', 'change'];
  events.forEach(event => scope.addEventListener(event, schedule, true));
  observe();
  schedule();
  return () => {
    stopped = true;
    observer.disconnect();
    cancelAnimationFrame(frame);
    events.forEach(event => scope.removeEventListener(event, schedule, true));
    restore();
  };
};
