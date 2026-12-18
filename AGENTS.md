# jyc.dev

Personal site + blog. Every page prerendered (adapter-node on Coolify, `/api/healthz` is its health check). skyzoo.blue is a separate repo: tangled.org/jyc.dev/skyzoo.blue.

## Posts

- `src/content/blog/<slug>.md`, compiled by mdsvex 1.2 (a Vite plugin, Svelte syntax inside): write literal `{` `}` in prose as `&#123;` `&#125;`, and `<` as `&lt;`.
- Frontmatter: `title`, `date` (YYYY-MM-DD), `description`, `tags`, optional `bsky` (URL of the Bluesky post announcing it, reactions under the post come from there).
- The standard.site record key is derived from `date` + slug (`src/lib/server/posts.ts`): changing either on a published post orphans its record on the PDS. Rename only before publishing.
- `pnpm atproto:publish` writes to the real PDS. Run it only when asked; get the app password with `request_secret` (delivery `file`) into `ATPROTO_APP_PASSWORD`. `--dry` is free.

## Look

Plain HTML look (perdu.com spirit): one hand-written `src/app.css`, system font, no UI kit. Colors are CSS variables set in its three theme blocks (light, `prefers-color-scheme` dark, `[data-theme='dark']`); a new color goes in all three.

## Gotchas

- Old URLs must keep working: the 301s live in `src/hooks.server.ts` (skyzoo, blento, old blog + WhiteWind slugs) and `src/routes/[...redirect]`.
- SvelteKit 3: `redirect()` to another origin needs `{ external: ['https://host'] }`; reading `url.search` in a hook throws on prerendered pages, so read it only inside the branch that redirects.
