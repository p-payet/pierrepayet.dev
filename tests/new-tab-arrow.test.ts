import assert from 'node:assert/strict';
import { test } from 'node:test';
import { linksOf, page, routes } from './helpers/html.ts';

const hiddenTexts: Record<string, string> = {
  fr: '(nouvel onglet)',
  en: '(new tab)',
};

test('on every page, the links that open a new tab have the arrow and its hidden text, and no other link has the arrow', () => {
  const all = routes();
  // The list comes from the build output: these show that it was found.
  ['/fr', '/en', '/fr/info', '/en/info', '/fr/contact', '/en/contact'].forEach(
    (route) => assert.ok(all.includes(route), `the build output has no ${route}`)
  );

  const wrong = all.flatMap((route) => {
    const signal = `↗ ${hiddenTexts[route.split('/')[1]]}`;
    return linksOf(page(route))
      .filter(({ text, attributes }) =>
        attributes.target === '_blank'
          ? !text.includes(signal)
          : text.includes('↗')
      )
      .map(({ text }) => ({ route, text }));
  });
  assert.deepEqual(wrong, []);
});
