#!/usr/bin/env node

/**
 * Проверка tree-shaking и subpath exports на собранном lib/:
 * 1. Отсутствие .d.ts.map файлов (declarationMap: false)
 * 2. Ноль паразитных side-effect bare-импортов в lib/**\/*.js (допускается только ./css/main.css в lib/index.js)
 * 3. Покрытие всех файлов с CSS-инъекцией обоими массивами sideEffects (root package.json и lib/package.json)
 * 4. Целостность package.json exports и наличие именованного экспорта у всех default-компонентов
 * 5. Проверка esbuild на subpath-импортах и корневом импорте (0 warnings, минимальный граф, сохранение main.css)
 * 6. Проверка Vite/Rollup prod-сборки (реальная CSS-инъекция createElement('style') + CSS-правила, токены, tree-shaking)
 */
import esbuild from 'esbuild';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { build as viteBuild } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const LIB_DIR = path.join(ROOT_DIR, 'lib');
const PACKAGE_JSON = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));

const EXTERNAL_DEPS = [
  'react',
  'react-dom',
  'react/jsx-runtime',
  'clsx',
  'date-fns',
  '@floating-ui/react',
  '@tanstack/react-table',
  'react-dnd',
  'react-dnd-html5-backend',
  'react-imask',
  'react-is',
  'react-tooltip',
  'react-transition-group',
  'rc-tree'
];

const errors = [];

const fail = message => {
  errors.push(message);
  console.error(`❌ ${message}`);
};

const ok = message => {
  console.log(`✅ ${message}`);
};

function walkFiles(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, acc);
    } else {
      acc.push(fullPath);
    }
  }
  return acc;
}

function globToRegExp(glob) {
  const normalized = glob.replace(/^\.\//, '');
  const regexStr = normalized
    .replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*\*\//g, '__GLOBSTAR_SLASH__')
    .replace(/\*\*/g, '__GLOBSTAR__')
    .replace(/\*/g, '[^/]*')
    .replace(/__GLOBSTAR_SLASH__/g, '(?:.*/)?')
    .replace(/__GLOBSTAR__/g, '.*');
  return new RegExp(`^${regexStr}$`);
}

function matchesSideEffects(relPath, patterns) {
  const normalized = relPath.split(path.sep).join('/').replace(/^\.\//, '');
  return (
    Array.isArray(patterns) &&
    patterns.some(pattern => {
      // Как в Webpack 5 / Vite: паттерн без слеша (например, "*.css") матчит на любой глубине
      const effectivePattern = pattern.includes('/') ? pattern : `**/${pattern}`;
      return globToRegExp(effectivePattern).test(normalized);
    })
  );
}

function extractLibDir(moduleId) {
  const idx = moduleId.lastIndexOf('/lib/');
  if (idx === -1) return null;
  const rest = moduleId.slice(idx + 5);
  const slash = rest.indexOf('/');
  return slash === -1 ? 'root' : rest.slice(0, slash);
}

if (!fs.existsSync(LIB_DIR)) {
  console.error('❌ Папка lib/ не найдена. Сначала выполните yarn build.');
  process.exit(1);
}

const LIB_PACKAGE_JSON = JSON.parse(fs.readFileSync(path.join(LIB_DIR, 'package.json'), 'utf8'));

// 1. Проверка отсутствия .d.ts.map
const allLibFiles = walkFiles(LIB_DIR);
const dtsMaps = allLibFiles.filter(file => file.endsWith('.d.ts.map'));
if (dtsMaps.length > 0) {
  fail(`Найдено ${dtsMaps.length} файлов .d.ts.map (ожидалось 0 при declarationMap: false).`);
} else {
  ok('Файлы .d.ts.map отсутствуют');
}

// 2. Проверка отсутствия любых паразитных bare-импортов в lib/**/*.js
// Допускается только import './css/main.css' в lib/index.js
const bareImportRe = /^import\s+['"]([^'"]+)['"];?$/gm;
const pollutedFiles = [];
const cssInjectedFiles = [];

for (const file of allLibFiles) {
  if (!file.endsWith('.js')) continue;
  const relFromRoot = path.relative(ROOT_DIR, file).split(path.sep).join('/');
  const relFromLib = path.relative(LIB_DIR, file).split(path.sep).join('/');
  const content = fs.readFileSync(file, 'utf8');

  if (content.includes('vite-plugin-css-injected-by-js') && content.includes('document.createElement("style")')) {
    cssInjectedFiles.push({ relFromRoot, relFromLib });
  }

  const unexpectedBare = [];
  for (const match of content.matchAll(bareImportRe)) {
    const spec = match[1];
    if (relFromLib === 'index.js' && spec === './css/main.css') continue;
    unexpectedBare.push(spec);
  }
  if (unexpectedBare.length > 0) {
    pollutedFiles.push({ file: relFromRoot, count: unexpectedBare.length, sample: unexpectedBare.slice(0, 3) });
  }
}

if (pollutedFiles.length > 0) {
  fail(
    `Найдено ${pollutedFiles.length} файлов с паразитными bare-импортами: ${pollutedFiles
      .slice(0, 5)
      .map(item => `${item.file} (${item.count}: ${item.sample.join(', ')})`)
      .join('; ')}`
  );
} else {
  ok('Ноль паразитных bare-импортов в lib/**/*.js (единственный допустимый — ./css/main.css в lib/index.js)');
}

// 3. Проверка покрытия всех файлов с CSS-инъекцией обоими массивами sideEffects
const uncoveredRoot = [];
const uncoveredLib = [];
for (const item of cssInjectedFiles) {
  if (!matchesSideEffects(item.relFromRoot, PACKAGE_JSON.sideEffects)) {
    uncoveredRoot.push(item.relFromRoot);
  }
  if (!matchesSideEffects(item.relFromLib, LIB_PACKAGE_JSON.sideEffects)) {
    uncoveredLib.push(item.relFromLib);
  }
}
if (!matchesSideEffects('lib/css/main.css', PACKAGE_JSON.sideEffects) || !matchesSideEffects('css/main.css', LIB_PACKAGE_JSON.sideEffects)) {
  fail('lib/css/main.css не покрыт массивом sideEffects в package.json или lib/package.json');
}
if (!matchesSideEffects('lib/index.js', PACKAGE_JSON.sideEffects) || !matchesSideEffects('index.js', LIB_PACKAGE_JSON.sideEffects)) {
  fail('lib/index.js не покрыт массивом sideEffects в package.json или lib/package.json');
}
if (uncoveredRoot.length > 0 || uncoveredLib.length > 0) {
  fail(
    `Не все файлы с CSS-инъекцией покрыты sideEffects: root=[${uncoveredRoot.slice(0, 5).join(', ')}], lib=[${uncoveredLib.slice(0, 5).join(', ')}]`
  );
} else {
  ok(`Все ${cssInjectedFiles.length} файлов с CSS-инъекцией + main.css + index.js покрыты sideEffects в обоих package.json`);
}

// 4. Проверка целостности package.json exports, полноты покрытия компонентов и именованных экспортов
const srcComponentsDir = path.join(ROOT_DIR, 'src/components');
const excludedComponentDirs = new Set(['_storybook', 'declaration', 'utils']);
const unregisteredComponents = fs
  .readdirSync(srcComponentsDir, { withFileTypes: true })
  .filter(entry => {
    if (!entry.isDirectory() || excludedComponentDirs.has(entry.name)) return false;
    const base = path.join(srcComponentsDir, entry.name, 'index');
    return fs.existsSync(`${base}.tsx`) || fs.existsSync(`${base}.ts`);
  })
  .map(entry => entry.name)
  .filter(name => !PACKAGE_JSON.exports?.[`./${name}`]);

if (unregisteredComponents.length > 0) {
  fail(
    `Компоненты отсутствуют в package.json exports (запустите yarn generate:exports): ${unregisteredComponents.join(', ')}`
  );
} else {
  ok('Все компоненты из src/components/ зарегистрированы в package.json exports');
}

let checkedExports = 0;
const missingExportTargets = [];
const missingNamedExports = [];

for (const [subpath, target] of Object.entries(PACKAGE_JSON.exports || {})) {
  if (subpath.includes('*')) continue;

  if (typeof target === 'string') {
    checkedExports++;
    if (!fs.existsSync(path.join(ROOT_DIR, target))) {
      missingExportTargets.push(`${subpath} -> ${target}`);
    }
    continue;
  }

  if (typeof target === 'object' && target !== null) {
    for (const key of ['import', 'types']) {
      if (!target[key]) continue;
      checkedExports++;
      const fullPath = path.join(ROOT_DIR, target[key]);
      if (!fs.existsSync(fullPath)) {
        missingExportTargets.push(`${subpath}.${key} -> ${target[key]}`);
      }
    }

    if (subpath !== '.' && subpath !== './declaration' && target.import) {
      const entryPath = path.join(ROOT_DIR, target.import);
      if (fs.existsSync(entryPath)) {
        const content = fs.readFileSync(entryPath, 'utf8');
        const exportIdx = content.lastIndexOf('export ');
        const exportTail = exportIdx >= 0 ? content.slice(exportIdx) : '';
        const hasDefault = /\bas default\b|\bexport default\b/.test(exportTail);
        if (hasDefault) {
          const dirName = subpath.slice(2);
          const expectedNamed = dirName === 'Illustrations' ? 'Illustration' : dirName;
          const namedExportRe = new RegExp(`\\b${expectedNamed}\\b(?!\\s+as\\s+default)`);
          if (!namedExportRe.test(exportTail)) {
            missingNamedExports.push(`${subpath} (ожидался named export ${expectedNamed})`);
          }
        }
      }
    }
  }
}

if (missingExportTargets.length > 0) {
  fail(`Отсутствуют целевые файлы exports: ${missingExportTargets.slice(0, 10).join(', ')}`);
} else {
  ok(`Все ${checkedExports} целевых файлов из package.json exports существуют`);
}

if (missingNamedExports.length > 0) {
  fail(`Компоненты без именованного экспорта: ${missingNamedExports.join(', ')}`);
} else {
  ok('Все default-компоненты имеют соответствующий именованный экспорт');
}

// Временное окружение потребителя для esbuild и Vite/Rollup
const tmpDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ds-treeshaking-check-')));

try {
  const pkgScopeDir = path.join(tmpDir, 'node_modules', '@nlmk');
  fs.mkdirSync(pkgScopeDir, { recursive: true });
  fs.symlinkSync(ROOT_DIR, path.join(pkgScopeDir, 'ds-2.0'));

  // 5a. Проверка через esbuild (subpath-импорты — путь Vite optimizeDeps и esbuild)
  const forbiddenDirs = new Set(['Sidebar', 'Avatar', 'Comments', 'DatePicker', 'Table', 'TreeList']);
  const forbiddenPkgs = new Set(['date-fns', '@floating-ui/react', 'react-tooltip']);

  const esbuildCases = [
    { subpath: '@nlmk/ds-2.0/Button', maxFiles: 20 },
    { subpath: '@nlmk/ds-2.0/Alert', maxFiles: 40 },
    { subpath: '@nlmk/ds-2.0/Input', maxFiles: 35 },
    { subpath: '@nlmk/ds-2.0/Typography', maxFiles: 5 }
  ];

  for (const testCase of esbuildCases) {
    const res = esbuild.buildSync({
      entryPoints: [testCase.subpath],
      bundle: true,
      format: 'esm',
      write: false,
      metafile: true,
      logLevel: 'silent',
      external: EXTERNAL_DEPS,
      loader: { '.css': 'css', '.woff2': 'empty' },
      absWorkingDir: tmpDir
    });

    const bareWarnings = res.warnings.filter(w => w.id === 'ignored-bare-import');
    if (bareWarnings.length > 0) {
      fail(`esbuild (${testCase.subpath}): получено ${bareWarnings.length} предупреждений ignored-bare-import`);
    }

    const inputs = Object.keys(res.metafile.inputs);
    if (inputs.length > testCase.maxFiles) {
      fail(`esbuild (${testCase.subpath}): распарсено ${inputs.length} файлов (лимит <= ${testCase.maxFiles})`);
    }

    const pullsRootBarrel = inputs.some(input => input.endsWith('/lib/index.js') || input === 'lib/index.js');
    if (pullsRootBarrel) {
      fail(`esbuild (${testCase.subpath}): в граф попал корневой баррель lib/index.js`);
    }

    const libDirs = new Set(inputs.map(extractLibDir).filter(Boolean));
    const leakedDirs = [...libDirs].filter(dir => forbiddenDirs.has(dir));
    if (leakedDirs.length > 0) {
      fail(`esbuild (${testCase.subpath}): утекли лишние компоненты: ${leakedDirs.join(', ')}`);
    }

    const outputCode = res.outputFiles.map(file => file.text).join('\n');
    const leakedPkgs = [...forbiddenPkgs].filter(
      pkg => outputCode.includes(`"${pkg}"`) || outputCode.includes(`'${pkg}'`)
    );
    if (leakedPkgs.length > 0) {
      fail(`esbuild (${testCase.subpath}): утекли лишние внешние пакеты: ${leakedPkgs.join(', ')}`);
    }

    if (
      bareWarnings.length === 0 &&
      !pullsRootBarrel &&
      inputs.length <= testCase.maxFiles &&
      leakedDirs.length === 0 &&
      leakedPkgs.length === 0
    ) {
      ok(`esbuild (${testCase.subpath}): ${inputs.length} файлов, 0 warnings, чистые зависимости (${[...libDirs].sort().join(', ')})`);
    }
  }

  // 5b. Проверка esbuild для корневого импорта: main.css должен сохраниться в выходном CSS
  const rootEsbuildEntry = path.join(tmpDir, 'esbuild-root.js');
  fs.writeFileSync(rootEsbuildEntry, "import { Button } from '@nlmk/ds-2.0';\nexport { Button };\n", 'utf8');
  const rootEsbuild = esbuild.buildSync({
    entryPoints: [rootEsbuildEntry],
    bundle: true,
    format: 'esm',
    write: false,
    outdir: path.join(tmpDir, 'esbuild-out'),
    logLevel: 'silent',
    external: EXTERNAL_DEPS,
    loader: { '.css': 'css', '.woff2': 'empty' },
    absWorkingDir: tmpDir
  });
  const rootEsbuildCss = rootEsbuild.outputFiles.filter(f => f.path.endsWith('.css')).map(f => f.text).join('\n');
  const rootEsbuildJs = rootEsbuild.outputFiles.filter(f => f.path.endsWith('.js')).map(f => f.text).join('\n');
  if (!rootEsbuildCss.includes('--brand-sapphire-50')) {
    fail('esbuild (root Button): пропали CSS-токены main.css (--brand-sapphire-50)');
  } else if (!rootEsbuildJs.includes('.Button-module__button___')) {
    fail('esbuild (root Button): пропала CSS-инъекция стилей Button');
  } else {
    ok('esbuild (root Button): токены main.css и CSS-инъекция Button сохранены');
  }

  // 6. Проверка через Vite/Rollup production build
  async function runViteBuild(entryName, code) {
    const entryPath = path.join(tmpDir, `${entryName}.js`);
    fs.writeFileSync(entryPath, code, 'utf8');

    const result = await viteBuild({
      root: tmpDir,
      configFile: false,
      logLevel: 'silent',
      build: {
        write: false,
        minify: false,
        lib: {
          entry: entryPath,
          formats: ['es'],
          fileName: entryName
        },
        rollupOptions: {
          external: id => {
            if (id.startsWith('.') || id.startsWith('/') || id.startsWith('@nlmk/ds-2.0') || id.startsWith('#nlmk')) {
              return false;
            }
            return true;
          }
        }
      }
    });

    const outputs = Array.isArray(result) ? result[0].output : result.output;
    const chunks = outputs.filter(item => item.type === 'chunk');
    const cssAssets = outputs.filter(item => item.type === 'asset' && item.fileName.endsWith('.css'));
    const jsCode = chunks.map(chunk => chunk.code).join('\n');
    const cssCode = cssAssets.map(asset => String(asset.source)).join('\n');
    const libDirs = new Set(chunks.flatMap(chunk => Object.keys(chunk.modules)).map(extractLibDir).filter(Boolean));

    return { jsCode, cssCode, libDirs, chunkCount: chunks.length };
  }

  const hasInjectedCssRule = (jsCode, cssSelectorPrefix) =>
    jsCode.includes('document.createElement("style")') && jsCode.includes(cssSelectorPrefix);

  // 6a. Корневой импорт Button — токены + реальная CSS-инъекция Button сохранены, лишние компоненты вырезаны
  const rootButton = await runViteBuild(
    'root-button',
    "import { Button } from '@nlmk/ds-2.0';\nexport { Button };\n"
  );
  if (!rootButton.cssCode.includes('--brand-sapphire-50')) {
    fail('Vite prod (root Button): пропали CSS-токены (--brand-sapphire-50)');
  }
  if (!hasInjectedCssRule(rootButton.jsCode, '.Button-module__button___')) {
    fail('Vite prod (root Button): пропала реальная CSS-инъекция правил .Button-module__button___');
  }
  const rootLeaked = ['Alert', 'Sidebar', 'Table', 'TreeList'].filter(dir => rootButton.libDirs.has(dir));
  if (rootLeaked.length > 0) {
    fail(`Vite prod (root Button): попали лишние компоненты: ${rootLeaked.join(', ')}`);
  } else if (rootButton.cssCode.includes('--brand-sapphire-50') && hasInjectedCssRule(rootButton.jsCode, '.Button-module__button___')) {
    ok(`Vite prod (root Button): токены + CSS-инъекция на месте, в бандле только [${[...rootButton.libDirs].sort().join(', ')}]`);
  }

  // 6b. Subpath Alert — работают и named, и default импорты; CSS-инъекция на месте, лишнего нет
  for (const [label, code] of [
    ['subpath Alert (named)', "import { Alert } from '@nlmk/ds-2.0/Alert';\nexport { Alert };\n"],
    ['subpath Alert (default)', "import Alert from '@nlmk/ds-2.0/Alert';\nexport { Alert };\n"]
  ]) {
    const res = await runViteBuild(label.replace(/[^a-z0-9]/gi, '-'), code);
    if (!hasInjectedCssRule(res.jsCode, '.Alert-module__')) {
      fail(`Vite prod (${label}): пропала реальная CSS-инъекция правил .Alert-module__`);
    }
    const leaked = ['Sidebar', 'Avatar', 'Comments', 'Table', 'TreeList'].filter(dir => res.libDirs.has(dir));
    if (leaked.length > 0) {
      fail(`Vite prod (${label}): попали лишние компоненты: ${leaked.join(', ')}`);
    } else if (hasInjectedCssRule(res.jsCode, '.Alert-module__')) {
      ok(`Vite prod (${label}): CSS-инъекция на месте, в бандле только [${[...res.libDirs].sort().join(', ')}]`);
    }
  }

  // 6c. TreeList — сохранены стили rc-tree
  const treeListRes = await runViteBuild(
    'subpath-treelist',
    "import { TreeList } from '@nlmk/ds-2.0/TreeList';\nexport { TreeList };\n"
  );
  if (!hasInjectedCssRule(treeListRes.jsCode, '.rc-tree {')) {
    fail('Vite prod (TreeList): пропала реальная CSS-инъекция стилей .rc-tree');
  } else {
    ok('Vite prod (TreeList): инъекция стилей .rc-tree сохранена');
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

if (errors.length > 0) {
  console.error(`\n❌ Проверка tree-shaking завершилась с ${errors.length} ошибками.`);
  process.exit(1);
}

console.log('\n🎉 Все проверки tree-shaking и subpath exports пройдены!');
