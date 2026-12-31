const test = require('node:test'), a = require('node:assert'), fs = require('fs'), path = require('path');
const { groups, n } = require('../build.js'), ids = groups.flatMap(g => g[1].map(w => w[0]));
test('겹치는 작품이 없고 그림이 모두 있다', () => { a.equal(new Set(ids).size, n); for (const i of ids) a.ok(fs.statSync(path.join(__dirname, '..', 'img', i + '.webp')).size > 500, i); });
test('모든 작품 페이지가 열린다', async () => { const r = await Promise.all(ids.map(async i => [i, (await fetch('https://iamtalker.github.io/' + i + '/', { method: 'HEAD' })).status])); a.deepEqual(r.filter(x => x[1] !== 200), []); });
