---
title: '@ATProto Cheat Sheet'
date: 2024-11-04
description: Links and code snippets I keep around to work with the AT Protocol.
tags: [atproto]
bsky: https://bsky.app/profile/jyc.dev/post/3l7xw6nd3rx2t
---

I would like to save my thoughts here... it will at least help `me` in the future 😅

| Date       | Comment                       |
| ---------- | ----------------------------- |
| 02/11/2024 | First version                 |
| 04/11/2024 | Adding jyc.dev links & GitHub |

## Links

- [atproto.com](https://atproto.com) (Intro, Guides & **Specs** (DID, Repo, Lexicon, ...)!)
- [atproto-browser.com](https://atproto-browser.com) (AMAZING example to navigate on **RAW** data)
- [whtwnd.com/jyc.dev](https://whtwnd.com/jyc.dev) (Blog on atproto)
- [jyc.dev/blog](/blog) (The blog content in "my website")
- [skyzoo.blue/stats](https://skyzoo.blue/stats) (Stats with at handles)

## Codes

- With `pnpm add @atproto/identity @atproto/syntax -D` you can already browse everything (without any auth).
- In `+page.server.ts` _(yes I'm in Svelte 🧡)_, at build you can crawl your [whtwnd blog posts](https://whtwnd.com/jyc.dev) to display them on your personal blog, in my case: [jyc.dev/blog](/blog).
  1. with handle `jyc.dev` get the did `did:plc:dacfxuonkf2qtqft22sc23tu`
  2. `getPds(did)`
  3. `listRecords(pds, did, repo)`
- How to get blog content to the website? [GitHub link](https://github.com/jycouet/jyc.dev/blob/5f50e9d43e4878945b59bf0f1cc731f625bf3bfc/src/routes/blog/%5Bpds%5D/%5Brepo%5D/%5Bcollection%5D/%5Brkey%5D/%2Bpage.server.ts)
- Stats with handles: [GitHub link](https://github.com/jycouet/jyc.dev/blob/5f50e9d43e4878945b59bf0f1cc731f625bf3bfc/src/routes/at/%5Bhandle%5D/%2Bpage.server.ts)
