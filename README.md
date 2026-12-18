# jyc.dev

👋 Thank you for passing by! Personal site and blog of JYC.

skyzoo.blue moved to its own repo: [tangled.org/jyc.dev/skyzoo.blue](https://tangled.org/jyc.dev/skyzoo.blue).

## Try it locally

```bash
git clone git@github.com:jycouet/jyc.dev.git
pnpm i
pnpm dev
```

## Write a post

1. Add `src/content/blog/<slug>.md` (rendered with [mdsvex](https://mdsvex.com), Svelte components allowed):

   ```md
   ---
   title: My post
   date: 2026-12-18
   description: One sentence.
   tags: [svelte]
   ---
   ```

2. Merge, deploy.
3. Publish it as a [standard.site](https://standard.site) record and announce it on Bluesky (writes `bsky:` in the frontmatter, commit it, reactions show under the post):

   ```bash
   ATPROTO_APP_PASSWORD=xxxx pnpm atproto:publish --announce <slug>
   ```

`pnpm atproto:publish` alone updates every record (rerun is safe, `--dry` shows what would change). An existing Bluesky post can be linked by hand: `bsky: https://bsky.app/profile/jyc.dev/post/<rkey>`.
