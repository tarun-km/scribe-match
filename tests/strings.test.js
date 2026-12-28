'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const S = require('../app/strings.js');
const src = fs.readFileSync(path.join(__dirname, '../app/app.js'), 'utf8');
const vars = (s) => (s.match(/\{\w+\}/g) || []).sort().join();

test('every language has the same keys and placeholders as English', () => {
  for (const { code } of S.LANGS) {
    assert.deepEqual(Object.keys(S[code]).sort(), Object.keys(S.en).sort(), code);
    for (const k of Object.keys(S.en)) {
      assert.ok(S[code][k].trim(), `${code}.${k} is empty`);
      assert.equal(vars(S[code][k]), vars(S.en[k]), `${code}.${k} placeholders`);
    }
  }
});

test('every key named in app.js exists', () => {
  const used = [...src.matchAll(/\b(?:t|e|b)\('(\w+)'[,)]/g)].map((m) => m[1]);
  assert.ok(used.length > 80);
  for (const k of used) assert.ok(k in S.en, k);
});

test('every reason, note, phase, rule and error the core can return has text', () => {
  const core = fs.readFileSync(path.join(__dirname, '../app/core.js'), 'utf8');
  for (const m of core.matchAll(/reasons\.push\('(\w+)'\)/g)) assert.ok('x_' + m[1] in S.en, m[1]);
  for (const m of core.matchAll(/notes\.push\('(\w+)'\)/g)) assert.ok('n_' + m[1] in S.en, m[1]);
  for (const m of core.matchAll(/source: '(\w+)'/g)) assert.ok('r_' + m[1] in S.en, m[1]);
  for (const m of core.matchAll(/ e\.\w+ = '(\w+)'/g)) assert.ok(m[1] in S.en, m[1]);
  for (const p of ['open', 'invited', 'confirmed', 'ready', 'closed']) assert.ok('p_' + p in S.en);
});

test('Hindi is still marked as an unchecked draft', () => {
  assert.equal(S.LANGS.find((l) => l.code === 'hi').draft, true);
});
