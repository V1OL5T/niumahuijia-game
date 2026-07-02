const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function test(name, fn) {
  try {
    fn();
    console.log(`ok - ${name}`);
  } catch (err) {
    console.error(`not ok - ${name}`);
    throw err;
  }
}

test('python image tooling declares its runtime dependencies', () => {
  const requirements = read('requirements.txt');

  assert.match(requirements, /^Pillow(?:[<>=].*)?$/m);
  assert.match(requirements, /^numpy(?:[<>=].*)?$/m);
  assert.match(requirements, /^scipy(?:[<>=].*)?$/m);
});

test('opening text renderer searches for Windows and Linux fonts', () => {
  const renderer = read('开头动画设计/render_opening_text.py');

  assert.match(renderer, /WINDIR/);
  assert.match(renderer, /msyh\.ttc/);
  assert.match(renderer, /usr\/share\/fonts/);
});

test('sprite extraction uses the platform temporary directory', () => {
  const extractor = read('tools/extract_sprites.py');

  assert.match(extractor, /tempfile\.gettempdir\(\)/);
  assert.doesNotMatch(extractor, /['"]\/tmp\//);
});
