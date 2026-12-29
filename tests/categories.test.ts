import assert from 'node:assert/strict';
import { test } from 'node:test';
import { locales } from '../i18n/config.ts';
import { postCategories, withoutLabel } from './helpers/categories.ts';
import { messages } from './helpers/translations.ts';

test('a category that has no label is named', () => {
  const labels = { categories: { craft: 'Craft', security: 'Sécurité' } };

  assert.deepEqual(withoutLabel(['craft', 'secrity'], labels), ['secrity']);
});

test('every category of the posts has a label in both translation files', () => {
  const categories = postCategories();

  // An empty list would have no category without a label.
  assert.ok(categories.includes('security'), 'no post has the category security');
  for (const locale of locales) {
    assert.deepEqual(withoutLabel(categories, messages(locale)), [], locale);
  }
});
