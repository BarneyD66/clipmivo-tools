// Run from npm test so the same npm CLI handles installation and packing.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const common = ['LICENSE', 'README.md', 'package.json'];
const clients = {
  cli: ['bin/clipmivo.mjs', 'lib/webhooks.d.mts', 'lib/webhooks.mjs'],
  mcp: ['bin/clipmivo-mcp.mjs', 'lib/cli-bridge.mjs', 'lib/server.mjs', 'vendor/clipmivo.mjs'],
};
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
for (const [dir, files] of Object.entries(clients)) {
  const manifest = JSON.parse(readFileSync(dir + '/package.json', 'utf8'));
  const [pack] = JSON.parse(execFileSync(process.execPath, [
    process.env.npm_execpath, 'pack', '--workspace=' + dir, '--dry-run',
    '--offline', '--ignore-scripts', '--json',
  ], { encoding: 'utf8' }));
  assert.equal(pack.name, '@clipmivo/' + dir);
  assert.equal(pack.version, lock.packages[dir].version);
  assert.equal(manifest.license, 'MIT');
  const expected = [...common, ...files].sort();
  const actual = pack.files.map(file => file.path).sort();
  // Avoid printing unexpected filenames into public build logs.
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(dir + ' package contents differ from the reviewed file list');
  }
  for (const file of files.filter(path => path.endsWith('.mjs'))) {
    execFileSync(process.execPath, ['--check', dir + '/' + file]);
  }
  console.log(pack.name + ': verified ' + expected.length + ' package files');
}
