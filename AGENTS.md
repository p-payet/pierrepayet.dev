# pierrepayet.dev

Personal site: Next.js App Router, next-intl (French and English), Tailwind. The build prerenders every page.

## Commands

- `pnpm install --frozen-lockfile`: install the dependencies. `.harness/setup.sh` does it for a fresh worktree.
- `pnpm dev`: the site on http://localhost:3000.
- `pnpm lint`, `pnpm build`, `pnpm test`: the three steps of the check. `.harness/check.sh` runs them in this order and stops at the first failure.
- `pnpm test` needs a build first: the tests read the pages that `pnpm build` prerenders in `.next/server/app/`.

## Tests

- The runner is Node's own, with no dependency. Test files are `tests/**/*.test.ts`, and their helpers are in `tests/helpers/`.
- A test asserts on what is served or stored: the prerendered HTML (through `tests/helpers/html.ts`), the translation files, the content files. There is no component test.
- Imports are relative paths that end in `.ts`. Node does not resolve the `@/` alias, so a module that a test imports has relative imports only.
- The type check of `pnpm build` covers the test files, with the `es5` target of `tsconfig.json`: no spread and no `for...of` on an iterator (use `Array.from`), no `s` or `u` flag on a regular expression.
- The `test` script turns off Node's `MODULE_TYPELESS_PACKAGE_JSON` warning: `package.json` has no `type`, and Node finds by itself that the `.ts` files are ES modules.

## Documents

- `docs/features/`: what the site does, one file per capability, as numbered rules.
