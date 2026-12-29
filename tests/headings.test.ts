import assert from 'node:assert/strict';
import { test } from 'node:test';
import { page, routes, textsOf } from './helpers/html.ts';

test('every prerendered page has exactly one h1', () => {
  const all = routes();
  // The list comes from the build output: these two show that it was found.
  assert.ok(all.includes('/fr'), 'the build output has no /fr page');
  assert.ok(all.includes('/en'), 'the build output has no /en page');

  const counts = all.map((route) => ({
    route,
    h1: textsOf(page(route), 'h1').length,
  }));
  assert.deepEqual(
    counts.filter(({ h1 }) => h1 !== 1),
    []
  );
});

test('the h1 of Home is the greeting', () => {
  const h1 = textsOf(page('/fr'), 'h1');
  assert.equal(h1.length, 1);
  assert.ok(
    h1[0].startsWith("Salut, moi c'est Pierre 👋"),
    `the h1 of /fr is "${h1[0]}"`
  );
});

test('the h1 of the Info page is its title', () => {
  assert.deepEqual(textsOf(page('/fr/info'), 'h1'), ['Information']);
});

test('the error pages have exactly one h1', () => {
  // They are outside the locales, so `routes()` does not list them.
  ['/_not-found', '/_global-error'].forEach((route) => {
    assert.equal(textsOf(page(route), 'h1').length, 1, route);
  });
});
