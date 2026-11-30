import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const directory = mkdtempSync(join(tmpdir(), 'nlmk-package-test-'));
const compiler = resolve('node_modules/typescript/bin/tsc');
const run = (program, args) => execFileSync(program, args, { cwd: directory, stdio: 'inherit' });
try {
  const output = execFileSync('npm', ['pack', '--json', '--pack-destination', directory], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  const [archive] = JSON.parse(output);
  const files = new Set(archive.files.map(file => file.path));
  const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
  for (const [name, entry] of Object.entries(manifest.exports)) {
    if (name.includes('*')) continue;
    for (const path of typeof entry === 'string' ? [entry] : Object.values(entry)) {
      if (!files.has(path.replace(/^\.\//, ''))) throw new Error(`Missing ${name} target ${path}`);
    }
  }
  writeFileSync(join(directory, 'package.json'), JSON.stringify({ private: true, type: 'module' }));
  run('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', './' + archive.filename,
    'react@18.3.1', 'react-dom@18.3.1', '@types/react@18', '@types/react-dom@18']);
  const consumer = `import { Table, Row, Cell } from '@nlmk/ds-2.0/Table';
import { TreeList } from '@nlmk/ds-2.0/TreeList';
if (![Table, Row, Cell, TreeList].every(Boolean)) throw new Error('Missing public component');`;
  writeFileSync(join(directory, 'consumer.mjs'), consumer);
  writeFileSync(join(directory, 'consumer.ts'), consumer);
  run(process.execPath, ['consumer.mjs']);
  run(process.execPath, [compiler, '--strict', '--noEmit', '--moduleResolution', 'bundler',
    '--module', 'esnext', '--target', 'es2020', '--jsx', 'react-jsx', 'consumer.ts']);
} finally {
  rmSync(directory, { recursive: true, force: true });
}
