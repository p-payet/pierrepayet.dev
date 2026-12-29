# Home hero

The top of the Home page. It tells the visitor who Pierre is and what kind of work to expect, and leads to the two next steps: getting in touch, or reading the CV.

## Rules

- **R1** The hero shows the photo, the greeting with the job title, three tags in plain text, a short introduction, then two buttons.
  Example: `/fr` shows the tags "TypeScript / Node.js", "Software Craft" and "Workflows agentiques".
  Proof: by hand, because it is wording: a test would repeat the translation files.
- **R2** The heading is beside the photo, vertically centred, and goes below it on a phone. The photo has the same size at every width.
  Example: the heading is right of the photo at 1280px wide and below it at 390px; the photo is 112px wide at both.
  Proof: by hand, because the repository has no browser test tooling.
- **R3** The first button goes to the Contact page of the language.
  Example: "Me contacter" on `/fr` goes to `/fr/contact`; "Contact me" on `/en` goes to `/en/contact`.
  Proof: `tests/hero.test.ts`
- **R4** The second button opens the CV of the language in a new tab, with the arrow of [such a link](site-layout.md).
  Example: "Voir mon CV" on `/fr` opens the PDF whose name ends in `-FR.pdf`; "View my CV" on `/en` opens the one in `-EN.pdf`.
  Proof: `tests/hero.test.ts`
