const fs = require('fs');
const path = require('path');

// В тестах подгружаем иконки из IconsDirectory лениво по первому обращению,
// чтобы импорт из @components/index не поднимал все 1800+ файлов иконок в каждом тестовом файле.
const loadersPath = path.resolve(__dirname, '../src/components/Icon/IconsDirectory/loaders.ts');
const loadersSource = fs.readFileSync(loadersPath, 'utf8');

const iconPaths = Object.create(null);
const pattern = /^\s*(\w+):\s*\(\)\s*=>\s*import\(['"]\.\/([^'"]+)['"]\)/gm;
let match;
while ((match = pattern.exec(loadersSource)) !== null) {
  iconPaths[match[1]] = match[2];
}

const cache = Object.create(null);

const loadIcon = name => {
  if (!(name in cache)) {
    const mod = require(`../src/components/Icon/IconsDirectory/${iconPaths[name]}`);
    cache[name] = mod && mod.__esModule ? mod.default : mod;
  }
  return cache[name];
};

Object.defineProperty(exports, '__esModule', { value: true });

const defaultIcons = {
  16: {},
  24: {},
  32: {},
  44: {}
};

for (const name of Object.keys(iconPaths)) {
  const descriptor = {
    enumerable: true,
    get: () => loadIcon(name)
  };
  Object.defineProperty(exports, name, descriptor);

  const sizeMatch = /(\d+)$/.exec(name);
  if (sizeMatch && sizeMatch[1] in defaultIcons) {
    Object.defineProperty(defaultIcons[sizeMatch[1]], name, descriptor);
  }
}

exports.default = defaultIcons;
