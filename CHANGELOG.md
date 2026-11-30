# Changelog

## [0.3.3](https://github.com/thomasjvu/papers/compare/v0.3.2...v0.3.3) (2026-11-30)


### Performance Improvements

* lazy-load HomePage and small route pages ([d758cc9](https://github.com/thomasjvu/papers/commit/d758cc9d6c79897d88b10147be2dadcb2784932c))

## [0.3.2](https://github.com/thomasjvu/papers/compare/v0.3.1...v0.3.2) (2026-11-26)


### Features

* prerender supported docs routes at build time ([#26](https://github.com/thomasjvu/papers/issues/26)) ([9a9ddb4](https://github.com/thomasjvu/papers/commit/9a9ddb4d17a4773145d421bd3f34df397bb9ba0a))

## [0.3.1](https://github.com/thomasjvu/papers/compare/v0.3.0...v0.3.1) (2026-11-24)

### Bug Fixes

- **content:** refuse symlinked content sources (audit F-2) ([e4b143a](https://github.com/thomasjvu/papers/commit/e4b143a31640550ef93a5578a8814e72b6709547))
- **docs:** keep stale-collection cleanup inside public/ (audit F-3) ([5f59bce](https://github.com/thomasjvu/papers/commit/5f59bcecfadf18f3e38a83eced7b2ca7a2fac013))
- **security:** harden release, CI, upgrade and starter supply chain ([c72791f](https://github.com/thomasjvu/papers/commit/c72791faf9d9430d225c0db0567867baab891f53))
- **upgrade:** ignore refs left by another repository (audit F-1) ([abc11a4](https://github.com/thomasjvu/papers/commit/abc11a49ec6cdce9dca661fa137ce19b2231758d))

### Performance Improvements

- exclude disabled viewers, switch to esbuild, and cache content-only Vite bundles ([#25](https://github.com/thomasjvu/papers/issues/25)) ([7b27bc9](https://github.com/thomasjvu/papers/commit/7b27bc9efd8ba7c7908970942f7deb8a31e793b7))

## [0.3.0](https://github.com/thomasjvu/papers/compare/v0.2.0...v0.3.0) (2026-11-02)

### Changed (breaking for custom tooling)

- ESLint 10 and its compatible React plugins replace ESLint 9. The bundled config
  keeps the existing React hooks checks. Sites with custom ESLint plugins must
  use versions compatible with ESLint 10.
- KaTeX now uses the maintained 0.19 line, including Mermaid and Markdown math.
  Remove older KaTeX overrides when upgrading. Normal math rendering and the
  sanitizer remain covered by the browser suite.

### Fixed

- Code blocks no longer inherit a second frame from nested `pre` elements; untitled
  toolbar controls stay together. `--table-wrap-radius` customizes table corners
  while preserving each theme's default radius.

- Updated vulnerable dependencies and pinned compatible transitive glob/math
  dependencies; the Papers release gate now audits the complete dependency tree.
- The Node 24+ test loader uses synchronous module hooks and TypeScript instead
  of deprecated ts-node loader APIs. Existing test commands still work.
- Demo hosting is optional: validation still runs without a configured host,
  while deployment skips until an owned host and valid credentials are supplied.

### ⚠ BREAKING CHANGES

- custom lint plugins must support ESLint 10 and KaTeX uses the maintained 0.19 line. The 0.3.0 migration aligns obsolete KaTeX overrides with the direct dependency.

### Features

- configurable docs base path ([50d9747](https://github.com/thomasjvu/papers/commit/50d974755c5f2772e4bbd56b54e8e37baea8dbf5))
- configurable docs base path (docsRoutingConfig.basePath) ([9849a75](https://github.com/thomasjvu/papers/commit/9849a7505e427ba75a3b4b7fdf98cf7ec407c601))
- harden Papers rendering, navigation and release tooling ([33444e2](https://github.com/thomasjvu/papers/commit/33444e2ce163ec2af2683c59a35990a834b08693))

### Bug Fixes

- **build:** find Scalar in hoisted workspaces; pin it to ~1.66 ([c1a8f40](https://github.com/thomasjvu/papers/commit/c1a8f40434da2ea32cba1d7fc12ed927de16e895))
- **content:** allow links to the design book route ([55c167d](https://github.com/thomasjvu/papers/commit/55c167d91222d698b2150a387631f5fb2568e5c2))
- **content:** allow links to the design book route ([4a321ae](https://github.com/thomasjvu/papers/commit/4a321aef9c66336e6a1698b9a0d62e9202e91b77))
- skip the /llms redirect when it would loop in root mode ([e8d4ea3](https://github.com/thomasjvu/papers/commit/e8d4ea3a9bc979155e47faa37c70cce0f00cb44e))
- skip the /llms redirect when it would loop in root mode ([6137907](https://github.com/thomasjvu/papers/commit/6137907af36c72720253404f58b7775525232e4f))
- **upgrade:** always key-merge package.json ([a065146](https://github.com/thomasjvu/papers/commit/a065146f764729f0b8f14a2604b54675637ed4f5))
- **upgrade:** never downgrade a site; gate npm publish ([c36ba24](https://github.com/thomasjvu/papers/commit/c36ba2488ce23a6378ef0ec382f2e14845126934))
- **upgrade:** no downgrades, keep site package.json, gate npm publish ([f4366a4](https://github.com/thomasjvu/papers/commit/f4366a4df1c8a269082c9c2899dd9e401d5a0ea9))
- **upgrade:** src/data, release-please files and site-safe tests ([f5de2f1](https://github.com/thomasjvu/papers/commit/f5de2f1d9a71d8f8ea70e1d4b34b99fe63d897dc))
- **upgrade:** upgrade src/data and skip release-please files ([6e30239](https://github.com/thomasjvu/papers/commit/6e302393e8f72720dce5d99ca80e2dad3e66a361))

## 0.2.0 - 2026-10-28

Upgrade an existing site with `node scripts/papers-upgrade.mjs --to v0.2.0`
(see the README). The Tailwind 4 token renames below are applied to your own
themes and CSS by the bundled 0.2.0 codemod.

### Changed (breaking for custom themes)

- Tailwind CSS 3 → 4 via `@tailwindcss/vite` (`tailwind.config.js`, `postcss.config.js` and `autoprefixer` removed; config moved to `@theme` in `src/globals.css`)
- Papers tokens that collided with Tailwind 4 namespaces are prefixed: `--text-*` → `--papers-text-*` (incl. `--papers-text-color`, `--papers-text-secondary`), `--leading-*`, `--radius-*`, `--shadow-*` → `--papers-*`. Custom themes must rename these tokens
- explicit cascade layers `theme, base, components, papers-base, utilities, papers`; theme tokens, CSS modules and KaTeX CSS are layered, so unlayered consumer CSS overrides Papers
- media queries use rem range syntax matching Tailwind 4 breakpoints; homepage uses `.papers-container` (px max-widths) instead of `container`

### Fixed

- search works on deployed sites: the shipped CSP now allows WebAssembly (`'wasm-unsafe-eval'`) for Pagefind
- KaTeX fonts are emitted as files instead of inlined `data:` URLs the CSP blocked
- the favicon and web manifest links point at files that exist
- light-default themes no longer flash dark on load, and dark-only themes can no longer be toggled into a broken light mode
- the homepage and default share cards are PNG, and `og:image:type` matches the image
- combined `llms.txt` keeps each collection's first section heading
- CI Lighthouse gate: Chrome runs without the sandbox on Linux CI runners, and the preview server's process group is killed so the job can no longer hang

- theme toggle label and icon now show the **current** color mode (matching font and motion controls), not the mode you would switch to
- Mermaid diagrams rendered as empty boxes: the SVG sanitizer's `ALLOWED_URI_REGEXP` stripped all geometry and `<foreignObject>` labels; diagrams now keep shapes, edges and HTML labels with theme-token colors
- `check:runtime-audit` passes: Tailwind 3's glob dependencies (braces, micromatch, chokidar, fast-glob) are gone and vue / source-map-js / dompurify were updated within range
- direct links to a heading (`/docs/page#heading`) now scroll the heading into view after the page loads
- unknown `VITE_PAPERS_THEME` values (e.g. `pq2`) now fail with the env source, a "did you mean" hint, the available themes and the fix command

### Added

- `scripts/papers-upgrade.mjs`: three-way upgrade of a site's framework files from the release recorded in `papers.lock.json`, with site-owned paths in `papers.upgrade.json`, versioned codemods in `scripts/migrations/`, and `--install-workflow` for weekly upgrade pull requests (GitHub and Forgejo)
- `create-papers` writes `papers.lock.json` into new sites
- releases are cut by release-please and published to npm as `@thomasjvu/papers` and `create-papers` with provenance via npm trusted publishing (no stored token); `npx @thomasjvu/papers upgrade` runs the upgrader
- PNG social cards for each page (`@resvg/resvg-js`), with the SVG card as a fallback; `PAPERS_SOCIAL_CARD_FORMAT=svg` turns PNG off
- heading-level search results that open the page at the matching section, and All / Docs / API scope buttons in the command palette
- translatable sidebar, mindmap and command palette labels in `uiStringsConfig`, with placeholder checks for templates such as `Font: {font}`
- nested Markdown tabs: an outer `::::tabs` set can hold an inner `:::tabs` set
- `--code-inserted-*` and `--code-deleted-*` diff tokens, set by each bundled theme
- `dist/rss.xml`, an RSS feed of recently updated pages, linked from every page
- KaTeX math: inline `$...$`, display `$$...$$`, and typeset ` ```math ` fences (KaTeX lazy-loads only on pages with math)
- Mermaid labels with KaTeX math (`$$...$$`) rendered as native MathML; verified with KaTeX 0.16.47 and 0.18.10 overrides
- `developer-guides/math-and-diagrams` example page with unit and Playwright coverage
- Mermaid diagrams in `.mdx` pages (with readable source fallback)
- browser test pinning hover and focus states to the Tailwind 3 baseline
- math in `.mdx` pages (`remark-math`), with a `developer-guides/math-in-mdx` example page
- `developer-guides/tailwind-integration` guide for downstream Tailwind 4 sites
- `npm run visual:check` / `visual:update`: per-theme Playwright screenshot comparison
- reproducible `create-papers` package metadata with an immutable template commit manifest
- packed-package clean-consumer smoke coverage that scaffolds, installs, builds, and checks a direct docs route offline
- contributor and security policies plus a trusted provenance-enabled package release workflow

## 0.1.0 - 2026-03-12

First public beta release.

### Highlights

- added generated route-level HTML metadata for docs and `llms` pages
- switched build-time metadata generation to Vite-native env loading
- removed the third-party runtime icon script and tightened CSP headers
- fixed Cloudflare deployment behavior so generated route HTML can be served directly
- made docs landing routes and internal links config-driven instead of sample-path hardcoded
- preserved correct GitHub edit and source links for both `.md` and `.mdx` documents
- added release validation commands for artifact checks and served preview checks
- added route-aware version and locale scaffolding with content-variant resolution
- updated search, sitemap, `llms.txt`, and SEO metadata to use canonical docs routes

### Release Notes

This release is ready for public beta use as a static documentation framework.

Known limitations:

- versioning and i18n are supported structurally, but disabled by default in `shared/documentation-config.js`
- browser-interaction E2E coverage is still lightweight and focused on served-route smoke checks
