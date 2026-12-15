import React from 'react';

import { ColorItem, ColorPalette } from '@storybook/addon-docs/blocks';

import styles from './BrandPalette.module.scss';

import { brandColors, brandPairs, brandVariables } from './brandColors';
import { contrastRatio } from './contrast';
import { getHighContrastTokens } from './paletteTokens';
import { usePaletteTheme } from './usePaletteTheme';

const BrandPalette = ({ high }: { high: boolean }) => {
  const dark = usePaletteTheme();
  const variables = getHighContrastTokens(dark);
  const displayed = Object.fromEntries(Object.keys(brandVariables(true, dark)).map(key => [key, variables[key]]));
  return (
    <section className={styles.section} aria-labelledby="brand-palette-heading">
      <h2 id="brand-palette-heading">Фирменные цвета — источник палитры</h2>
      <p>
        Основы из брендбука фиксированы и одинаковы для обеих тем. Производные оттенки ниже — только смеси фирменного
        цвета с белым или чёрным, без произвольной генерации новой цветовой гаммы. Основные действия используют Sapphire
        Blue, навигация — Royal Blue. Amber и Sky Blue остаются акцентами.
      </p>
      <ColorPalette>
        {Object.values(brandColors).map(color => (
          <ColorItem key={color.hex} title={color.name} subtitle={color.role} colors={{ [color.hex]: color.hex }} />
        ))}
      </ColorPalette>
      <h3>Зависимости: заливка → текст и иконки</h3>
      <p>
        Цвет текста выбирается относительно фактической заливки, а не только светлой или тёмной темы. На Amber, Sky Blue
        и Blue Steel используется чёрный; белый текст на этих цветах не назначается автоматически. В высококонтрастном
        предпросмотре недостаточно контрастный текст и значки заменяются точными фирменными Royal Blue, Sapphire Blue,
        белым или чёрным. Проверка границ учитывает внутреннюю заливку; внешнее соседство проверяется отдельно.
      </p>
      <div className={styles.pairs}>
        {brandPairs.map(pair => (
          <div
            key={pair.role}
            className={styles.pair}
            style={{ backgroundColor: pair.background, color: pair.foreground }}
          >
            <strong>{pair.role}</strong>
            <span>
              {pair.background} → {pair.foreground}
            </span>
            <span>
              Контраст {(Math.floor(contrastRatio(pair.foreground, pair.background) * 100) / 100).toFixed(2)}:1
            </span>
          </div>
        ))}
      </div>
      <h3>
        Токены предпросмотра: {high ? 'высококонтрастные' : 'низкоконтрастные'} цвета · {dark ? 'тёмная' : 'светлая'}{' '}
        тема
      </h3>
      <p>
        Эти значения используются высококонтрастным вариантом переключателя «Цветовая палитра» в Controls компонентов.
        Низкоконтрастный режим сохраняет исходные токены DS без изменений; приведённые ниже правила к нему не
        применяются. Sapphire 10/20/30: в светлой теме 94% / 84% / 64% белого, в тёмной — 58% / 36% / 18% чёрного.
        Sapphire 40/50 — исходная основа, 60 — 18% чёрного. Royal Blue: исходный цвет, 18% и 36% чёрного. Текстовые
        токены при необходимости дополнительно осветляются или затемняются той же смесью с белым или чёрным до целевого
        контраста. Неизменные фирменные основы перечислены отдельно выше.
      </p>
      <ColorPalette>
        <ColorItem
          title="Фирменные токены"
          subtitle="HEX — единый источник для документации и компонентов"
          colors={displayed}
        />
      </ColorPalette>
      <p>
        Сигнальные цвета DS (ошибка, успех, предупреждение) — отдельная функциональная палитра, не дополнительные
        фирменные цвета. Их светлые заливки сохранены; усилены старшие текстовые оттенки. Предпросмотр не сертифицирует
        весь интерфейс по WCAG: изображения, градиенты, disabled-состояния и составные фоны требуют отдельной проверки.
      </p>
    </section>
  );
};

export default BrandPalette;
