import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Prism, themes } from 'prism-react-renderer';
import { lightCodeTheme } from '../src/components/_storybook/codeTheme.js';

const iconNames = fileURLToPath(new URL('../src/components/Icon/IconsDirectory/unionType.ts', import.meta.url));
const moduleId = 'virtual:nlmk-welcome';

const imports = `import '@nlmk/ds-2.0/css/main.css';
import '@nlmk/ds-2.0/css/pt-root-ui.css';`;

const example = `import { Button } from '@nlmk/ds-2.0';

export default function App() {
  const check = () => alert('Готово');
  return (
    <Button onClick={check}>
      Проверить
    </Button>
  );
}`;

const components = `// Из корня пакета
import { Button, IconSearchOutlined24 } from '@nlmk/ds-2.0';

// По пути компонента
import { Input } from '@nlmk/ds-2.0/Input';

// Для Illustration используется путь Illustrations
import { Illustration } from '@nlmk/ds-2.0/Illustrations';

// Иконка напрямую по пути
import IconCancelOutlined24 from '@nlmk/ds-2.0/lib/Icon/IconsDirectory/System/CancelOutlined/24';`;

// Из тем редактора берём только цвета, нужные для статичных примеров TSX.
function codeColors(theme, tokens) {
  const colors = { background: theme.plain.backgroundColor, plain: theme.plain.color };
  const used = new Set(tokens.map(token => token.type));
  for (const { types, style, languages } of theme.styles) {
    if (languages && !languages.includes('tsx')) continue;
    for (const type of types) {
      if (used.has(type) && style.color) colors[type] = style.color;
    }
  }
  return colors;
}

// Передаём на страницу только текст и типы токенов, без кода Prism и каталога SVG.
function tokenize(source) {
  function flatten(tokens, type = 'plain') {
    return tokens.flatMap(token => {
      if (typeof token === 'string') return [{ type, text: token }];
      if (Array.isArray(token.content)) return flatten(token.content, token.type);
      return [{ type: token.type, text: token.content }];
    });
  }
  return flatten(Prism.tokenize(source, Prism.languages.tsx));
}

export const welcomeExamples = {
  name: 'storybook-welcome-examples',
  resolveId(id) {
    if (id === moduleId) return '\0' + id;
  },
  load(id) {
    if (id !== '\0' + moduleId) return;
    this.addWatchFile(iconNames);
    // Как в IconCatalog, разные размеры одной иконки считаем один раз.
    const names = readFileSync(iconNames, 'utf8').matchAll(/'Icon(\w+)\d{2}'/g);
    const count = new Set(Array.from(names, match => match[1])).size;
    const styleImports = tokenize(imports);
    const firstExample = tokenize(example);
    const componentImports = tokenize(components);
    const tokens = [...styleImports, ...firstExample, ...componentImports];
    const colors = { light: codeColors(lightCodeTheme, tokens), dark: codeColors(themes.vsDark, tokens) };
    return `export const colors = ${JSON.stringify(colors)};
      export const iconCount = ${count};
      export const styleImports = ${JSON.stringify(styleImports)};
      export const firstExample = ${JSON.stringify(firstExample)};
      export const componentImports = ${JSON.stringify(componentImports)};`;
  }
};
