import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const darkTokensPath = path.join(__dirname, '../public/css/tokens/dark-tokens.css');

// Пути для выходных файлов
const writeFilePath = path.join(__dirname, '../src/components/ThemeSwitcher/DarkTheme.ts');
const storyBookCSSFilePath = path.join(__dirname, '../public/css/dark-theme-storybook.css');

try {
  const darkTokens = fs.readFileSync(darkTokensPath, { encoding: 'utf-8' });

  // Извлекаем содержимое из :root блока
  const cleanStyles = darkTokens
    .replace(/\/\*[\s\S]*?\*\//g, '') // вырезаем CSS-комментарии, чтобы они не попадали в выходные файлы
    .replace(/:root\s*{([^}]*)}/g, '$1') // извлекаем содержимое :root
    .replace(/\s/g, ' '); // убираем излишние пробелы и переносы строк

  // Оборачиваем все стили в единый селектор :root[data-theme="dark-theme"]
  const storyBookTheme = `:root[data-theme="dark-theme"] {\n${cleanStyles.trimEnd()}\n}`;

  // Записываем результирующие файлы
  fs.writeFileSync(writeFilePath, `export const darkThemeStyles = \`:root{${cleanStyles}}\`;\n`);
  fs.writeFileSync(storyBookCSSFilePath, storyBookTheme);

  console.log('✅ Файлы темной темы созданы успешно');
} catch (err) {
  console.error('❌ Произошла ошибка при создании темной темы:', err);
}
