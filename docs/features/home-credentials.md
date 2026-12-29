# Home credentials

The four sections of Home that say why to trust Pierre with a project: the clients he delivered for, how he works, what he builds, and what clients say. They are for a visitor who is considering working with him.

## Rules

- **R1** "J'ai livré pour" comes right after the hero, then "Ma façon de travailler" and "Ce que je construis", and "Ce qu'en disent mes clients" is the last section before the articles.
  Example: on `/en` the order is "I've shipped for", "How I work", "What I build", "What my clients say", "Articles".
  Proof: by hand, because it is the arrangement of a static page.
- **R2** The clients are names only, with no logo and no link, in a grid that has no empty cell: 3 columns, or 2 on a phone.
  Example: the six names take two rows of three at 1280px wide, and three rows of two at 390px.
  Proof: by hand, because the repository has no browser test tooling.
- **R3** Each principle of "Ma façon de travailler" has a title, a text and a line that gives a proof of it. The title is left of the text, and above it on a phone. The section ends with a button to the About page of the language.
  Example: "Le craft comme cadre" has the proof "Club de lecture hebdomadaire autour du Software Craftsmanship, animé chez Inicio."
  Proof: by hand, because it is wording and layout.
- **R4** The reviews are quoted word for word from Malt, and `[…]` marks what is left out. A reviewer is named by first name, and by company when the review gives one, never by surname.
  Example: "Boris, Single Quote · nov. 2021".
  Proof: by hand, because the source is on Malt.
- **R5** The reviews were written in French: in English, the caption of each one says that it is translated.
  Example: "Tao, Malt client · Jan 2022 · Translated from French".
  Proof: by hand, because it is wording: a test would repeat the translation file.
- **R6** Every link of Home that leaves the site opens in a new tab, with the arrow of [such a link](site-layout.md). The button under the reviews goes to Pierre's Malt profile.
  Example: "Lire les avis sur Malt" on `/fr` opens `https://www.malt.fr/profile/pierrepayet` in a new tab.
  Proof: `tests/external-links.test.ts`
- **R7** "Ce que je construis" shows two cards, Ecotrace then hx, side by side with the same height, and stacked on a phone. Each has a visual, a name, a description, its technologies and its status.
  Example: the Ecotrace card ends with "TypeScript · Svelte · WXT" and "En ligne sur Chrome et Firefox".
  Proof: by hand, because it is wording and layout.
- **R8** The whole Ecotrace card is one link to its site. The hx card is not a link, because its repository is private.
  Example: a click anywhere on the Ecotrace card opens `https://ecotrace.app` in a new tab; the hx card does not react to the pointer.
  Proof: `tests/external-links.test.ts`
- **R9** The visual of hx is a diagram of its steps, which a screen reader announces as one image with a label in the language of the page.
  Example: on `/en` the label starts with "The steps of hx: spec, slices, implement".
  Proof: by hand, because it is wording: a test would repeat the translation file.
