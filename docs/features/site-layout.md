# Site layout

What every page of the site shares: the header, a single main heading, and its text in French and in English. The visitor finds the same navigation on every page, and a screen reader or a search engine reads one title per page.

## Rules

- **R1** Every page has exactly one `h1`. It belongs to the page: the header has none.
  Example: `/fr` has one `h1`, which starts with "Salut, moi c'est Pierre 👋"; `/fr/info` has one, "Information".
  Proof: `tests/headings.test.ts`
- **R2** Every text of the site exists in both languages: `translations/fr.json` and `translations/en.json` have the same keys.
  Example: a key `home.hero.tags.craft` that only the French file has makes the test fail and name that key.
  Proof: `tests/translations.test.ts`
- **R3** The header shows the brand "Pierre Payet", which links to Home, then the links "À propos", "Blog" and "Contact" ("About", "Blog", "Contact" in English) and the language switcher. On a narrow screen the links are in a menu, which lists "Accueil" ("Home") first.
  Example: the header of `/fr` reads "Pierre Payet À propos Blog Contact".
  Proof: by hand, because it is wording: a test would repeat the labels of the translation files.
