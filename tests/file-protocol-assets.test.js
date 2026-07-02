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

test('embedded assets load before runtime asset helpers', () => {
  const index = read('index.html');
  const embeddedIndex = index.indexOf('src/embeddedAssets.js');
  const assetHelperIndex = index.indexOf('src/assets.js');
  const uiArtIndex = index.indexOf('src/uiArt.js');

  assert.ok(embeddedIndex >= 0);
  assert.ok(embeddedIndex < assetHelperIndex);
  assert.ok(embeddedIndex < uiArtIndex);
});

test('file protocol bundle contains every runtime image', () => {
  const embedded = read('src/embeddedAssets.js');
  const expected = [
    'graphics/optimized/ui/title_screen.jpg',
    'graphics/optimized/ui/settlement_screen.jpg',
    'graphics/optimized/背景.jpg',
    'graphics/sprites/player.png',
    'graphics/sprites/boss.png',
  ];

  for (const asset of expected) {
    assert.ok(embedded.includes(JSON.stringify(asset)), asset);
  }
  assert.match(embedded, /data:image\/jpeg;base64,/);
  assert.match(embedded, /data:image\/png;base64,/);
});

test('runtime loaders resolve embedded assets for file protocol', () => {
  const assets = read('src/assets.js');
  const uiArt = read('src/uiArt.js');

  assert.match(assets, /getGameAssetUrl\(PLAYER_SHEET\.url\)/);
  assert.match(assets, /getGameAssetUrl\(BOSS_SHEET\.url\)/);
  assert.match(uiArt, /getGameAssetUrl\(url\)/);
});
