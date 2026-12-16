import assert from 'node:assert/strict';
import { realpathSync } from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';

// Resolve through the installed tarball, exactly as a consuming application does.
export async function checkIconBundle(directory) {
  const consumerDirectory = realpathSync(directory);
  const source = `
    import React from 'react';
    import { createRoot } from 'react-dom/client';
    import { Alert, Button, Header, IconSearchOutlined24, Input } from '@nlmk/ds-2.0';
    createRoot(document.getElementById('root')).render(<>
      <Header title="Заявки" /><Input value="Поиск" reset />
      <Alert title="Статус" /><Button startIcon={<IconSearchOutlined24 />}>Поиск</Button>
    </>);
  `;
  for (const splitting of [false, true]) {
    const { metafile, outputFiles } = await build({
      absWorkingDir: consumerDirectory,
      stdin: { contents: source, loader: 'jsx', resolveDir: consumerDirectory },
      outdir: 'bundle',
      platform: 'browser',
      format: splitting ? 'esm' : 'iife',
      splitting,
      bundle: true,
      minify: true,
      metafile: true,
      write: false,
      define: { 'process.env.NODE_ENV': '"production"' }
    });
    const entry = Object.keys(metafile.outputs).find(file => metafile.outputs[file].entryPoint === '<stdin>');
    assert.ok(entry, 'Missing application entry');
    const initialFiles = new Set();
    function visit(file) {
      if (initialFiles.has(file)) return;
      initialFiles.add(file);
      for (const dependency of metafile.outputs[file].imports) {
        if (dependency.kind === 'import-statement' && !dependency.external) visit(dependency.path);
      }
    }
    visit(entry);
    const modules = new Set();
    for (const file of initialFiles) {
      for (const [name, input] of Object.entries(metafile.outputs[file].inputs)) {
        if (input.bytesInOutput > 0) modules.add(name);
      }
    }
    const glyphs = [...modules].filter(name => /\/IconsDirectory\/[^/]+\/[^/]+\/\d+\.js(?:\?|$)/.test(name));
    const size = outputFiles
      .filter(file => initialFiles.has(path.relative(consumerDirectory, file.path)))
      .reduce((bytes, file) => bytes + gzipSync(file.contents).length, 0);
    console.log(`Icon bundle (splitting=${splitting}): ${glyphs.length} glyphs, ${initialFiles.size} JS files, ${size} bytes gzip`);
    assert.ok(glyphs.some(name => name.includes('/SearchOutlined/24.js')), 'Missing the requested button icon');
    assert.ok(glyphs.length <= 13, 'Unexpected SVG modules in the initial bundle');
    assert.ok(![...modules].some(name => name.endsWith('/IconsDirectory/loaders.js')), 'Full icon loader in initial JS');
    assert.ok(size > 0 && size <= 110_000, 'Initial JS exceeds the 110 kB gzip budget');
  }

  // Keep the entire public API live to catch a second copy reached through lazy Icon.
  // React is a peer here, matching the full-library reference measurement.
  const full = await build({
    absWorkingDir: consumerDirectory,
    stdin: { contents: "import * as ds from '@nlmk/ds-2.0'; window.ds = ds;", resolveDir: consumerDirectory },
    outdir: 'catalogue',
    conditions: ['module', 'nlmk-single-file'],
    platform: 'browser',
    format: 'iife',
    bundle: true,
    minify: true,
    write: false,
    metafile: true,
    external: ['react', 'react/*', 'react-dom', 'react-dom/*'],
    define: { 'process.env.NODE_ENV': '"production"' }
  });
  const scripts = full.outputFiles.filter(file => file.path.endsWith('.js'));
  assert.equal(scripts.length, 1, 'Full catalogue must be measured as a single JS file');
  const fullSize = gzipSync(scripts[0].contents).length;
  const output = Object.entries(full.metafile.outputs).find(([file]) => file.endsWith('.js'))[1];
  const glyphs = Object.entries(output.inputs)
    .filter(([name, input]) => input.bytesInOutput && /\/IconsDirectory\/[^/]+\/[^/]+\/\d+\.js(?:[?#]|$)/.test(name))
    .map(([name]) => name.split(/[?#]/)[0]);
  console.log(`Full public API: ${glyphs.length} glyph modules, ${new Set(glyphs).size} distinct files, ${fullSize} bytes gzip`);
  assert.ok(glyphs.length >= 1807, 'Full catalogue fixture lost glyphs');
  assert.equal(glyphs.length, new Set(glyphs).size, 'The same SVG module contributes more than once');
  assert.ok(fullSize <= 870_000, 'Full JS exceeds the 870 kB gzip budget');
}
