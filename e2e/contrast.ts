import type { Locator } from '@playwright/test';

export async function luminance(
  locator: Locator,
  property: 'backgroundColor' | 'borderInlineStartColor' | 'color' | 'fill' | 'stroke' | 'outlineColor',
  pseudo?: string
) {
  return locator.evaluate(
    (element, { property, pseudo }) => {
      // Canvas resolves both rgb() tokens and color-mix() to sRGB channels.
      const context = document.createElement('canvas').getContext('2d')!;
      context.fillStyle = getComputedStyle(element, pseudo)[property];
      context.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
      if (a !== 255) throw new Error('Expected an opaque foreground or background');
      const linear = (channel: number) => {
        const value = channel / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
    },
    { property, pseudo }
  );
}

export function contrast(a: number, b: number) {
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

// Браузер нормализует HEX, альфа-канал и color-mix так же, как при рендеринге компонента.
export function tokenColor(locator: Locator, token: string) {
  return locator.evaluate((element, name) => {
    const value = getComputedStyle(element).getPropertyValue(name).trim();
    if (!value) throw new Error(`Отсутствует переменная ${name}`);
    const probe = document.createElement('span');
    probe.style.color = value;
    element.ownerDocument.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  }, token);
}
