---
version: 1
slug: 'src-routes-page-svelte'
primary_target: 'src/routes/+page.svelte'
related_targets:
 [
  'src/routes/blog/+page.svelte',
  'src/routes/blog/[slug]/+page.svelte',
  'src/routes/projects/+page.svelte',
 ]
---

Scope: whole site (home, /blog timeline, posts, /projects, 404). Mode: experience. Audience and job: see PRODUCT.md. Constraints: prerendered, readable without JS, posts stay mdsvex `.md`.

## Direction contract

- **THESIS:** jyc.dev is an RFC: a plain-text internet memo JYC writes about himself, every post a numbered RFC. Refuses the card-grid dev blog with a hero photo.
- **OWN-WORLD:** Monospace on a 76-column character grid (Monaspace Neon body, Monaspace Radon for hand margin notes), ASCII rails and boxes, one wordmark with a colour per letter. Three phases: jour (white paper, black ink), nuit (near-black, warm ink), aube (deep cobalt, rose ink). Full palette of six letter colours used only for the wordmark, rail nodes and call-outs.
- **STORY:** A visitor gets "a person who writes specs for fun and is not lost", reads the timeline of posts and life events, opens one RFC, reacts on Bluesky, presses ? and finds more.
- **FIRST VIEWPORT:** RFC header block (submission, number, category, date, at://), phase switch top right, the ASCII jyc.dev wordmark, title "The JYC Protocol", Status of This Memo, then section 1 Introduction starting above the fold.
- **FORM:** grounded list position 4 (RFC plain-text memo), seed:a75c85ee25cce2d4. Raises: named phases (cyclorama), stamped date + day count (brine), strict character grid (oscilloscope), hand call-outs with leader lines (gyaru), one word wins colour per letter (festival).
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
