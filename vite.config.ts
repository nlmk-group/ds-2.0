import react from '@vitejs/plugin-react';
import fs from 'fs';
import { resolve } from 'path';
import { typescriptPaths } from 'rollup-plugin-typescript-paths';
import { defineConfig } from 'vite';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';
import dts from 'vite-plugin-dts';
import svgr from 'vite-plugin-svgr';
import tsConfigPaths from 'vite-tsconfig-paths';

import packageMetadata from './package.json';

const isLibBuild = process.env.BUILD_MODE === 'lib';

/**
 * Получение размера директории в байтах
 */
const getDirectorySize = (dirPath: string): number => {
  let totalSize = 0;

  try {
    const files = fs.readdirSync(dirPath, { withFileTypes: true });

    for (const file of files) {
      const filePath = resolve(dirPath, file.name);

      if (file.isDirectory()) {
        totalSize += getDirectorySize(filePath);
      } else {
        totalSize += fs.statSync(filePath).size;
      }
    }
  } catch (error) {
    console.warn(`Не удалось прочитать директорию ${dirPath}:`, error);
  }

  return totalSize;
};

/**
 * Форматирование размера в человекочитаемый формат
 */
const formatSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

/**
 * Пост-обработка сборки:
 * - Копирование CSS токенов и шрифтов
 * - Создание package.json для tree-shaking
 * - Подсчет размера пакета
 */
const buildPostProcessPlugin = () => ({
  name: 'build-post-process',
  closeBundle: async () => {
    if (!isLibBuild) return;

    console.log('\n🔧 Пост-обработка сборки...\n');

    const libPath = resolve(__dirname, 'lib');
    const cssDir = resolve(libPath, 'css');

    if (!fs.existsSync(cssDir)) {
      fs.mkdirSync(cssDir, { recursive: true });
    }

    const publicCssDir = resolve(__dirname, 'public/css');
    if (fs.existsSync(publicCssDir)) {
      fs.cpSync(publicCssDir, cssDir, {
        recursive: true,
        filter: src => !src.endsWith('.DS_Store')
      });
      console.log('✅ Скопированы CSS токены и main.css');
    }

    // The optional PT Root UI stylesheet resolves these files relative to lib/css.
    const fontsDir = resolve(libPath, 'fonts');
    fs.mkdirSync(fontsDir, { recursive: true });
    for (const face of ['Regular', 'Medium', 'Bold']) {
      const filename = `PT_Root_${face}.woff2`;
      fs.copyFileSync(resolve(__dirname, 'public/fonts', filename), resolve(fontsDir, filename));
    }

    if (!Array.isArray(packageMetadata.sideEffects)) {
      throw new Error('Ожидается массив package.json#sideEffects с путями относительно ./lib/');
    }
    const libSideEffects = packageMetadata.sideEffects.map(pattern => {
      if (!pattern.startsWith('./lib/')) {
        throw new Error(`Неподдерживаемый паттерн sideEffects в package.json: "${pattern}" (ожидается префикс "./lib/")`);
      }
      return pattern.replace(/^\.\/lib\//, './');
    });

    const packageJson = {
      type: 'module',
      sideEffects: libSideEffects,
      imports: {
        '#nlmk-icon-resolver': {
          // Оптимизатор Vite 8 воспринимает суффикс ?nlmk-icon как часть имени файла.
          development: './Icon/getIconSingleFile.js',
          'nlmk-single-file': './Icon/getIconSingleFile.js',
          default: './Icon/getIcon.js'
        }
      }
    };

    fs.writeFileSync(resolve(libPath, 'package.json'), JSON.stringify(packageJson, null, 2));

    const cssExports = `// CSS файлы библиотеки NLMK DS 2.0
// CSS модули компонентов инжектируются автоматически
// Токены можно импортировать отдельно при необходимости
export const mainCSS = './css/main.css';
export const variablesCSS = './css/temp-variables.css';
export const darkThemeCSS = './css/dark-theme-storybook.css';
`;
    fs.writeFileSync(resolve(libPath, 'styles.js'), cssExports);

    const indexJsPath = resolve(libPath, 'index.js');
    if (fs.existsSync(indexJsPath)) {
      let indexContent = fs.readFileSync(indexJsPath, 'utf-8');

      if (!indexContent.includes("import './css/main.css'")) {
        indexContent = `import './css/main.css';\n\n${indexContent}`;
        fs.writeFileSync(indexJsPath, indexContent);
        console.log('✅ Добавлен импорт токенов в index.js');
      }
    }

    const totalSize = getDirectorySize(libPath);
    const cssSize = fs.existsSync(cssDir) ? getDirectorySize(cssDir) : 0;

    const componentDirs = fs
      .readdirSync(libPath, { withFileTypes: true })
      .filter(
        item => item.isDirectory() && !['css', 'declaration', 'utils'].includes(item.name) && !item.name.startsWith('.')
      );

    const componentSizes = componentDirs
      .map(dir => {
        const dirPath = resolve(libPath, dir.name);
        const size = getDirectorySize(dirPath);
        return { name: dir.name, size };
      })
      .sort((a, b) => b.size - a.size);

    const componentsSize = componentSizes.reduce((sum, comp) => sum + comp.size, 0);

    console.log('📦 Статистика сборки:\n');
    console.log('📂 Компоненты:');
    componentSizes.forEach(comp => {
      console.log(`   ${comp.name.padEnd(25)} ${formatSize(comp.size).padStart(10)}`);
    });
    console.log(`\n   Итого компонентов (${componentDirs.length} шт): ${formatSize(componentsSize)}`);
    console.log(`   CSS токены: ${formatSize(cssSize)}`);
    console.log(`   ─────────────────────────────`);
    console.log(`   Общий размер: ${formatSize(totalSize)}`);
    console.log('\n✅ Сборка завершена!\n');
  }
});

export default defineConfig({
  root: isLibBuild ? undefined : 'src',
  publicDir: isLibBuild ? false : '../public',
  logLevel: isLibBuild ? 'warn' : 'info',

  resolve: {
    alias: {
      '@components': resolve(__dirname, 'src/components'),
      '@root': resolve(__dirname)
    }
  },

  server: {
    open: true,
    port: 3000
  },

  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development')
  },

  ...(isLibBuild && {
    build: {
      lib: {
        entry: Object.fromEntries(
          Object.entries(packageMetadata.exports)
            .filter(([key, target]) => !key.includes('*') && typeof target === 'object' && 'import' in target)
            .map(([key]) => {
              const name = key === '.' ? 'index' : `${key.slice(2)}/index`;
              return [name, resolve(__dirname, 'src/components', name)];
            })
        ),
        formats: ['es'],
        fileName: () => '[name].js'
      },
      outDir: 'lib',
      sourcemap: true,
      minify: false,
      rollupOptions: {
        plugins: [
          typescriptPaths({
            preserveExtensions: true,
            transform: path => path.replace(/\.tsx?$/, '.js')
          })
        ],
        external: id => {
          if (id === 'rc-tree/assets/index.css') return false;
          if (['react', 'react-dom', 'react/jsx-runtime'].includes(id)) return true;
          if (id.startsWith('react/') || id.startsWith('react-dom/')) return true;

          if (/(_stories|\.stories\.|_storybook|\.test\.|__tests__)/.test(id)) return true;

          if (id.startsWith('@components/') || id === '@components/index') {
            return false;
          }

          if (!id.startsWith('.') && !id.startsWith('/') && !id.includes('src/components')) {
            return true;
          }

          return false;
        },
        output: {
          preserveModules: true,
          preserveModulesRoot: 'src/components',
          entryFileNames: '[name].js',
          assetFileNames: assetInfo => {
            if (assetInfo.name?.endsWith('.css')) {
              return '[name][extname]';
            }
            return 'assets/[name][extname]';
          }
        }
      },
      cssCodeSplit: true,
      cssMinify: false
    }
  }),

  plugins: [
    ...(!isLibBuild ? [tsConfigPaths()] : []),
    ...(isLibBuild
      ? [
          {
            name: 'isolate-lazy-icon-entry-points',
            enforce: 'pre' as const,
            buildStart() {
              for (const name of ['getIcon', 'getIconSingleFile']) {
                this.emitFile({
                  type: 'chunk',
                  id: resolve(__dirname, 'src/components/Icon', name + '.ts'),
                  fileName: 'Icon/' + name + '.js'
                });
              }
            },
            resolveId(source, importer) {
              if (source === './getIcon' && importer?.endsWith('/Icon/index.tsx')) {
                return { id: '#nlmk-icon-resolver', external: true };
              }
            },
            resolveDynamicImport(specifier, importer) {
              if (importer.endsWith('/Icon/IconsDirectory/loaders.ts') && typeof specifier === 'string') {
                // The public named export and the lazy entry share one file on disk.
                // Separate module IDs keep esbuild from eagerly linking every lazy chunk through the root.
                return { id: specifier + '.js?nlmk-icon', external: true };
              }
            }
          },
          cssInjectedByJsPlugin({
            relativeCSSInjection: true,
            jsAssetsFilterFunction: chunk => {
              return (
                (!chunk.fileName.includes('utils/') || chunk.fileName.includes('OverlaySheet/')) &&
                !chunk.fileName.includes('declaration/') &&
                !chunk.fileName.includes('Density/') &&
                !chunk.fileName.includes('Theme/')
              );
            }
          }),
          dts({
            tsconfigPath: './tsconfig.json',
            include: ['src/components/**/*'],
            exclude: [
              'src/components/**/_stories/**/*',
              'src/components/**/*.stories.*',
              'src/components/**/*.test.*',
              'src/components/Theme/palettes/**/*',
              'src/components/_storybook/**/*',
              'src/stories/**/*',
              'src/**/__tests__/**/*'
            ],
            outDir: 'lib',
            insertTypesEntry: false,
            rollupTypes: false,
            logLevel: 'error',
            compilerOptions: {
              declarationMap: false,
              skipLibCheck: true,
              emitDeclarationOnly: true
            }
          }),
          buildPostProcessPlugin()
        ]
      : []),
    react({
      include: '**/*.{jsx,tsx}',
      exclude: ['**/_stories/**/*', '**/*.stories.*', '**/_storybook/**/*', '**/*.test.*', '**/__tests__/**/*']
    }),
    svgr({
      include: '**/*.svg'
    })
  ],

  css: {
    modules: {
      localsConvention: 'camelCase',
      generateScopedName: '[name]__[local]___[hash:base64:5]'
    },
    preprocessorOptions: {
      scss: {
        loadPaths: [resolve(__dirname, 'src/components')]
      }
    }
  }
});
