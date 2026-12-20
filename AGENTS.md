# jyc.dev

Personal site + blog. Every page prerendered (adapter-node on Coolify, `/api/healthz` is its health check). skyzoo.blue is a separate repo: tangled.org/jyc.dev/skyzoo.blue.

## Posts

- `src/content/blog/<slug>.md`, compiled by mdsvex 1.2 (a Vite plugin, Svelte syntax inside): write literal `{` `}` in prose as `&#123;` `&#125;`, and `<` as `&lt;`.
- Frontmatter: `title`, `date` (YYYY-MM-DD), `description`, `tags`, optional `bsky` (URL of the Bluesky post announcing it, reactions under the post come from there).
- The standard.site record key is derived from `date` + slug (`src/lib/server/posts.ts`): changing either on a published post orphans its record on the PDS. Rename only before publishing.
- `pnpm atproto:publish` writes to the real PDS. Run it only when asked; get the app password with `request_secret` (delivery `file`) into `ATPROTO_APP_PASSWORD`. `--dry` is free.

## Look

"The JYC Protocol": every page is an RFC memo (perdu.com spirit, `RfcHeader`, numbered `.memo` sections, ASCII art). One hand-written `src/app.css`, no UI kit. Body font is jyslexic Mono by default (our OpenDyslexic Mono fork; jyslexic is the OpenDyslexic one, both built by `pnpm font:jyslexic`, which needs the `ttfautohint` binary on PATH; both have a Bold, the Mono one emboldened from the regular); `f` cycles dys mono (default) / mono (Monaspace Neon, Radon for `.hand` notes) / dys (jyslexic) / sans. `--text` is prose, `--mono` is code: code stays mono in every pick. Colors are CSS variables in its three phase blocks (jour `:root`, nuit, aube); a new color goes in all three. Box-drawing art uses `ui-monospace`: the Monaspace subset lacks those glyphs and columns drift. Post RFC numbers come from date order (oldest = 1). `pnpm dys [on|off|status]` (no arg toggles) puts jyslexic in T3 Code, VS Code, Windows Terminal and Ghostty, mac and Windows; `on` saves the previous fonts to `~/.dys.json`, `off` puts them back. Product brief: `PRODUCT.md`.

## Gotchas

- Old URLs must keep working: the 301s live in `src/hooks.server.ts` (skyzoo, blento, old blog + WhiteWind slugs) and `src/routes/[...redirect]`.
- SvelteKit 3: `redirect()` to another origin needs `{ external: ['https://host'] }`; reading `url.search` in a hook throws on prerendered pages, so read it only inside the branch that redirects.
