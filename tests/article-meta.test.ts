import assert from 'node:assert/strict';
import { test } from 'node:test';
import { articleMeta } from '../lib/article-meta.ts';
import { messages } from './helpers/translations.ts';

const labelsOf = (locale: 'fr' | 'en') => (category: string) =>
  messages(locale).categories[category];

test('the meta line is the date, then the label of the category', () => {
  const post = { date: '2020-05-04', category: 'security' };

  assert.equal(articleMeta(post, 'fr', labelsOf('fr')), '4 mai 2020 · Sécurité');
  assert.equal(articleMeta(post, 'en', labelsOf('en')), 'May 4, 2020 · Security');
});

test('the meta line of a post without a category is its date alone', () => {
  assert.equal(
    articleMeta({ date: '2020-05-04' }, 'fr', labelsOf('fr')),
    '4 mai 2020'
  );
});
