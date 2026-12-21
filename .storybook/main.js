import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import path from 'path';
import { mergeConfig } from 'vite';
import { fileURLToPath, URL } from 'url';
import { devIcons, iconCatalog, iconChunk } from './iconCatalog.js';
import { welcomeExamples } from './welcomeExamples.js';
import { renderPreviewSkeleton } from './previewSkeleton.js';
import { storybookLightTheme, storybookDarkTheme } from './storybookTheme.js';

const dirname = fileURLToPath(new URL('.', import.meta.url));

const withLoadingTheme = head => readFileSync(new URL('./loading-head.html', import.meta.url), 'utf8') + head;

let skeletonMarkup;

export default {
  managerHead: head => {
    const { name, version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
    // Счётчик нужен только в опубликованном Storybook, включая вариант без JavaScript.
    const metrika = process.env.STORYBOOK_METRIKA === 'true'
      ? readFileSync(new URL('./metrika.html', import.meta.url), 'utf8')
      : '';
    return withLoadingTheme(head) + metrika + `<meta name="ds-package" content="${name}" data-version="${version}">`;
  },
  previewHead: withLoadingTheme,
  previewBody: async body => {
    skeletonMarkup ??= renderPreviewSkeleton();
    return body + await skeletonMarkup;
  },
  staticDirs: ['../public'],
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],

  async viteFinal(config) {
    if (process.env.NODE_ENV === 'production') {
      config.build.chunkSizeWarningLimit = 4000;
    }
    return mergeConfig(config, {
      base: './',
      plugins: [iconCatalog, devIcons, welcomeExamples, {
        name: 'storybook-test-results',
        enforce: 'pre',
        transform(source, id) {
          if (id !== path.resolve(dirname, '../.jest-test-results.json')) return;

          // Only the visible test results should invalidate cached documentation.
          const { testResults } = JSON.parse(source);
          const suites = testResults.map(({ name, assertionResults }) => ({
            name: path.basename(name),
            assertionResults: assertionResults.map(({ title, status }) => ({ title, status }))
          }));
          suites.sort((a, b) => a.name.localeCompare(b.name, 'en'));
          return { code: JSON.stringify({ testResults: suites }), map: null };
        }
      }],
      build: {
        sourcemap: false,
        rollupOptions: {
          cache: false,
          external: [/sb-preview\/runtime.js$/],
          onwarn(warning, warn) {
            if (warning.message.includes('IconsDirectory/loaders.ts') && warning.message.includes('dynamic import will not move module')) return;
            warn(warning);
          },
          output: {
            onlyExplicitManualChunks: true,
            manualChunks: iconChunk
          }
        }
      },
      resolve: {
        alias: {
          '@components': path.resolve(dirname, '../src/components'),
          '@root': path.resolve(dirname, '../'),
          'path': 'path-browserify'
        }
      }
    });
  },

  plugins: [react()],

  addons: [
    '@storybook/addon-links',
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    {
      name: 'sb-theme-switcher',
      options: {
        themes: [
          {
            id: 'light',
            title: 'Светлая',
            class: 'light-theme',
            storybookTheme: storybookLightTheme
          },
          {
            id: 'dark',
            title: 'Тёмная',
            class: 'dark-theme',
            storybookTheme: storybookDarkTheme
          }
        ],
        storageKey: 'nlmk-storybook-theme',
        placement: 'right',
        labels: {
          switchTheme: 'Переключить тему',
          selectTheme: 'Выбрать тему',
          switchToTheme: '{theme} тема'
        }
      }
    }
  ],

  framework: {
    name: '@storybook/react-vite',
    options: {}
  },

  features: {
    interactionsDebugger: true
  },

  docs: {},

  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      fileSystemCache: true,
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      skipChildrenPropWithoutDoc: false
    }
  }
};
