import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isCurrentPage } from '../lib/current-page.ts';

test('a link is current on its own page and on the pages below it', () => {
  assert.equal(isCurrentPage('/info', '/info'), true);
  assert.equal(isCurrentPage('/blog/some-article', '/blog'), true);
  assert.equal(isCurrentPage('/', '/'), true);
});

test('a link is not current on a page whose path only starts with the same letters', () => {
  assert.equal(isCurrentPage('/information', '/info'), false);
});

test('the link to Home is current on Home only', () => {
  assert.equal(isCurrentPage('/info', '/'), false);
  assert.equal(isCurrentPage('/', '/info'), false);
});
