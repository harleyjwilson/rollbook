# Rollbook

A static Astro site for sharing Brazilian Jiu-Jitsu training games, with Svelte components for the homepage and game details. No accounts or database are required.

```sh
pnpm install
pnpm astro dev --background
pnpm check
pnpm test
pnpm build
```

Use `pnpm astro dev status`, `pnpm astro dev logs`, and `pnpm astro dev stop` to manage the dev server. The production build is written to `dist/`.

## Game Data

The homepage reads its example from [`src/data/games/open-guard-game.json`](src/data/games/open-guard-game.json). Use it as a template and save each game as its own lowercase, hyphenated JSON file in `src/data/games/`.

- Every game needs a `title`, `description`, `publishedAt` timestamp in UTC (e.g. `2026-12-09T14:30:00Z`), and at least one entry in `instructions`. The `tags` and `source` are optional. Tags are an array of distinct, non-blank strings, displayed as written.
- A source can be plain text, such as `"source": "Notes from open mat"`, or an object with a `name` and an absolute HTTPS `url` that a browser can parse.
- Each instruction needs a `name`, `startingCondition`, and `tasks`. Omit `winConditions` or `constraints` when they don't apply. Instructions are displayed in array order. All game text is plain text.

[`schemas/game.schema.json`](schemas/game.schema.json) is the checked-in JSON Schema (Draft 2020-12). Keep the `$schema` reference from the example in new game files for editor autocomplete; no Astro-generated schema is needed. Astro uses [`validateGameJson`](src/data/game-json-validation.ts) to validate against the same file at build time. The validator can also be used independently after parsing a submission; it does not fetch schema URLs from game data.

Each game gets three URLs at build time, all based on the filename without `.json`. For example:

- `/games/open-guard-game/` — game page
- `/games/open-guard-game.json` — validated JSON without the repository-local `$schema` hint
- `/games/open-guard-game.md` — raw Markdown with the game details and instructions

Use the `.json` and `.md` URLs without a trailing slash.

## Game Catalogue and Search

The catalogue at `/games/` shows 12 games per page. With JavaScript enabled, Pagefind handles search, tag filters, and pagination. An empty search lists all games newest first.

Without JavaScript, the catalogue shows static pages in newest-first order. Use the pagination links to browse routes such as `/games/page/2/`. With JavaScript enabled, those routes open the corresponding Pagefind results page. Search and tag filters are available only with JavaScript.

Search matches game titles, descriptions, tags, and instructions. A game must have **all** selected tags. If you also submit a text query, it must match the query too. Tag-only results are newest first; text results are ranked by relevance.

Browse URLs such as `/games/?page=2` and filtered URLs such as `/games/?tag=Open+Guard&page=2` are shareable. Changing the query or tags starts at page one.

`pnpm build` runs [Pagefind](https://pagefind.app/) after Astro and writes the index to `dist/pagefind/`. Only individual game pages are indexed. To try search locally, run `pnpm build` followed by `pnpm preview` and open `/games/`. The Astro dev server does not generate the index. Rebuild after editing game data to refresh search results.
