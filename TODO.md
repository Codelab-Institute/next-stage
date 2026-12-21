# TODO

Technical work still pending. When an item is done, remove it in the same change.

- [ ] **Bring back markuplint once it supports TypeScript 7.** Removed on 2026-12-21 (PR #32) so the project could run on TypeScript 7.1.2 alone. `@markuplint/jsx-parser` (5.11.0 at the time) parses JSX with `@typescript-eslint/typescript-estree`, which needs the TypeScript 6 JS API (`typescript` below 6.1) and fails to load on 7.1. Check with `npm view @markuplint/jsx-parser@latest dependencies` and `npm view @typescript-eslint/typescript-estree@latest peerDependencies`: it's ready when `typescript` 7 is accepted. To restore it, add the `markuplint`, `@markuplint/jsx-parser` and `@markuplint/react-spec` dev dependencies, the config (`git show 86f7477:.markuplintrc`), a `lint:markup` script (`markuplint "./src/**/*.{jsx,tsx}"`) run from `lint` and `check`, a CI step, and the Markuplint mentions in the docs and the landing page's tech stack.
