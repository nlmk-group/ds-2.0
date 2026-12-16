const crypto = require('crypto');
const path = require('path');
const esbuild = require('esbuild');

const CACHE_VERSION = 'esbuild-jest-v1';

const getLoader = filename => {
  const ext = path.extname(filename).toLowerCase();
  if (ext === '.tsx') return 'tsx';
  if (ext === '.ts') return 'ts';
  if (ext === '.jsx') return 'jsx';
  return 'js';
};

module.exports = {
  getCacheKey(sourceText, sourcePath, options) {
    return crypto
      .createHash('sha1')
      .update(CACHE_VERSION)
      .update('\0')
      .update(esbuild.version)
      .update('\0')
      .update(sourceText)
      .update('\0')
      .update(sourcePath)
      .update('\0')
      .update(JSON.stringify(options?.config?.rootDir ?? ''))
      .digest('hex');
  },

  process(sourceText, sourcePath) {
    const { code } = esbuild.transformSync(sourceText, {
      loader: getLoader(sourcePath),
      format: 'cjs',
      target: 'node16',
      jsx: 'transform',
      supported: { 'dynamic-import': false },
      sourcemap: 'inline',
      sourcefile: sourcePath
    });

    return { code };
  }
};
