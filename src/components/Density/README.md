# Density

Управление плотностью контролов дизайн-системы через CSS-токены (`public/css/tokens/density.css`) и HTML-атрибут `data-density`.

## Режимы

- `default` — базовые десктопные размеры (`m/s/xs`: `40 / 32 / 28px`).
- `touch` — укрупнённые размеры для сенсорных экранов и терминалов (`m/s/xs`: `48 / 44 / 40px`, зона нажатия `44px`).
- `auto` — `default` для мыши (`pointer: fine`) и `touch` для сенсорного ввода (`pointer: coarse`).

## Совместимость со старым автоувеличением на сенсорных экранах

Если атрибут `data-density` не задан, сохраняется прежнее поведение библиотеки (`@include touch` увеличивает целевые области до `44px` на устройствах с `any-pointer: coarse`). Как только на элементе или выше по дереву задан любой явный `data-density` (`default`, `touch` или `auto`), старое автоувеличение отключается (`--ds-legacy-touch-target: 0px`), и размерами полностью управляет выбранный режим плотности. Это позволяет принудительно оставить `default` даже на ноутбуках с сенсорным экраном.

## Способы подключения

Через HTML-атрибут (глобально или на отдельной панели):

```html
<html data-density="touch">
```

Через хук `useDensity` (вызывайте один раз на корневом уровне приложения — при размонтировании хук восстанавливает предыдущий атрибут `data-density` на `<html>`):

```tsx
import { useDensity } from '@nlmk/ds-2.0';

const { density, setDensity, toggleDensity } = useDensity({
  defaultDensity: 'auto',
  storage: 'local'
});
```

Локально для фрагмента интерфейса (с автоматической передачей в порталы `SimpleSelect` и `MultiSelect`):

```tsx
import { Button, DensityProvider } from '@nlmk/ds-2.0';

<DensityProvider density="touch">
  <Button>Подтвердить</Button>
</DensityProvider>
```
