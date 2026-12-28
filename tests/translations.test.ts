import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { keyDifference, keysOf } from './helpers/keys.ts';

const messages = (locale: string): object =>
  JSON.parse(
    readFileSync(
      join(import.meta.dirname, '..', 'translations', `${locale}.json`),
      'utf8'
    )
  );

test('a key that only one translation file has is named', () => {
  const fr = { home: { hero: { tags: { craft: 'Craft', security: 'Sécurité' } } } };
  const en = { home: { hero: { tags: { security: 'Security' } } } };

  assert.deepEqual(keyDifference(fr, en), {
    onlyInFirst: ['home.hero.tags.craft'],
    onlyInSecond: [],
  });
  assert.deepEqual(keyDifference(en, fr), {
    onlyInFirst: [],
    onlyInSecond: ['home.hero.tags.craft'],
  });
});

test('fr.json and en.json have the same keys', () => {
  const fr = messages('fr');
  const en = messages('en');

  // An empty file would agree with another empty one.
  assert.ok(keysOf(fr).includes('navigation.home'));
  assert.deepEqual(keyDifference(fr, en), { onlyInFirst: [], onlyInSecond: [] });
});
