# About

The page "À propos" ("About" in English), at `/fr/info` and `/en/info`. It tells a visitor who Pierre is and how he works, in his own words, then gives his CV and his experiences.

## Rules

- **R1** The title of the page is the label that the header gives to its link.
  Example: `/fr/info` is titled "À propos", `/en/info` "About".
  Proof: `tests/headings.test.ts` for the French title; the English one by hand, because it is wording.
- **R2** The text is seven paragraphs, with three passages in bold: the main technologies, what Pierre pays attention to, and the whole last paragraph. It names no technology of his stack besides TypeScript and Node.js, and does not say whether he is available.
  Example: the third paragraph of `/fr/info` starts with "Je travaille principalement avec **TypeScript et Node.js**."
  Proof: by hand, because it is wording: a test would repeat the translation files.
- **R3** The button under the text is outlined, without an arrow, and opens the CV of the language in a new tab.
  Example: "Voir mon CV" on `/fr/info` opens the PDF whose name ends in `-FR.pdf`; "View my CV" on `/en/info` opens the one in `-EN.pdf`.
  Proof: by hand, because the page only places the button that `tests/hero.test.ts` checks on Home.
- **R4** The experiences come last, the latest first, under a heading with the square in the accent colour. Each has its logo, the company, the role, and its dates with the duration.
  Example: under "Expériences", `/fr/info` lists Sanofi first and Orange last.
  Proof: by hand, because it is content and layout.
