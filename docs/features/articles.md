# Articles

The posts of the site, as Home and the Blog page list them. Home gives the visitor the latest ones and what each is about; the Blog page has them all.

## Rules

- **R1** The section "Articles" of Home shows the three latest posts of the language, each as one link with its title, its meta line and its summary, then a button to the Blog page.
  Example: the first row of `/fr` has the meta line `23 avr. 2026 · Craft`; that of `/en` has `Apr 23, 2026 · Craft`.
  Proof: `tests/articles.test.ts`
- **R2** The meta line of a post on Home is its date, then ` · ` and the label of its category. A post without a category shows its date alone.
  Example: a post of `2020-05-04` with the category `security` gives `4 mai 2020 · Sécurité` in French and `May 4, 2020 · Security` in English; with no category, `4 mai 2020`.
  Proof: `tests/article-meta.test.ts`
- **R3** Every `category` in the front matter of a post has a label in both languages, under `categories` in the translation files.
  Example: a post with `category: secrity` makes the test fail and name `secrity`.
  Proof: `tests/categories.test.ts`
- **R4** The Blog page shows the date of each post after "Publié le" ("Published on"), without its category.
  Example: the first row of `/fr/blog` shows `Publié le 23 avr. 2026`.
  Proof: `tests/articles.test.ts`
- **R5** The date of each post, on Home and on the Blog page, is machine-readable: it carries the date in the file name of the post.
  Example: `23 avr. 2026` is in a `<time>` whose `datetime` is `2026-04-23`.
  Proof: `tests/articles.test.ts`
