# Site layout

What every page of the site shares: the header, the width of the content, a single main heading, and its text in French and in English. The visitor finds the same navigation on every page, and a screen reader or a search engine reads one title per page.

## Rules

- **R1** Every page has exactly one `h1`. It belongs to the page: the header has none.
  Example: `/fr` has one `h1`, which starts with "Salut, moi c'est Pierre 👋"; `/fr/info` has one, "À propos".
  Proof: `tests/headings.test.ts`
- **R2** Every text of the translation files exists in both languages: `translations/fr.json` and `translations/en.json` have the same keys.
  Example: a key `home.hero.tags.craft` that only the French file has makes the test fail and name that key.
  Proof: `tests/translations.test.ts`
- **R3** The header shows the brand "Pierre Payet", which links to Home, then the links "À propos", "Blog" and "Contact" ("About", "Blog", "Contact" in English) and the language switcher. On a narrow screen the links are in a menu, which lists "Accueil" ("Home") first. A screen reader announces the switcher in the language of the page. The link of the current page, or of the page above it, is underlined in the accent colour and has `aria-current="page"`, in both forms of the header.
  Example: the header of `/fr` reads "Pierre Payet À propos Blog Contact"; on an article, "Blog" is underlined.
  Proof: `tests/current-page.test.ts` for which link is current; the rest by hand, because it is wording and look.
- **R4** A link or a button that has the keyboard focus shows an outline.
  Example: pressing Tab until "Me contacter" on `/fr` draws a dark line around the button.
  Proof: by hand, because the repository has no browser test tooling.
- **R5** Nothing is animated for a visitor who asks their system for reduced motion.
  Example: with `prefers-reduced-motion: reduce`, the arrow of "Me contacter" stays in place on hover; without it, the arrow slides to the right.
  Proof: by hand, because the repository has no browser test tooling.
- **R6** The content of every page is centred and 768px wide. On a screen narrower than 800px, it takes the width of the screen minus 16px on each side. The header, the page and the footer have the same left and right edges, and the text of the About page and of the articles takes the whole width.
  Example: the content is 768px wide on a 1440px screen, 736px on a 768px one and 358px on a 390px one.
  Proof: by hand, because the repository has no browser test tooling.
- **R7** A link that opens a new tab has a `↗` after the text that names it, then a text that only a screen reader gets: "(nouvel onglet)" in French, "(new tab)" in English. A link without `↗` opens no tab. The arrow is in the accent colour after a plain link or the title of a card, and in the colour of the text in a button and in the footer. It is never alone on a line, and moves up and to the right when the pointer is on the link.
  Example: on `/fr/contact`, "git/p-payet" has an orange `↗` and a screen reader says "git/p-payet (nouvel onglet)"; the email link has no arrow, because it opens the mail application.
  Proof: `tests/new-tab-arrow.test.ts` for the arrow and its text on every page, `tests/external-links.test.ts` for the links of the Contact page and of the footer; the look and the movement by hand, because the repository has no browser test tooling.
