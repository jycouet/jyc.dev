# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Svelte / Remult devs who know JYC from sv, Remult, KitQL, firstly: come for tech posts and projects.
- Atmosphere folks (Bluesky / atproto): read posts that live as standard.site records and react on Bluesky.
- Non-dev friends and family (JYC's 3 brothers, "society"): read the human posts, must not feel locked out by dev jargon or UI.

## Product Purpose

Personal site of Jean-Yves Couet (JYC), Svelte maintainer. A blog whose posts are also atproto records on his PDS, a projects page, and a timeline of his story. Success: people read, react on Bluesky, and come back; discovering small hidden details is part of the fun.

## Positioning

Looks as dead simple as perdu.com, but every corner hides a goodie. Posts are owned data on the atmosphere (standard.site), reactions come from Bluesky, not a comment widget.

## Operating Context

Visitors arrive from Bluesky posts, GitHub, Svelte community links, and RSS. Read on phones and desktops, often in dark mode.

## Capabilities and Constraints

- SvelteKit, every page prerendered; posts are `.md` rendered by mdsvex.
- `/blog` is a timeline: posts plus life events (project launches, sv / Remult releases, talks, meetups, joining Bluesky).
- Reactions fetched client-side from the public Bluesky AppView.
- Undecided: the exact list and dates of life events (JYC provides them).

## Brand Commitments

- perdu.com spirit: dead simple on the surface, many goodies underneath.
- ASCII art, multiple themes, an icon, a timeline on `/blog` are requested.
- French touches in the voice (404 "Perdu sur l'Internet ?").
- Everything else is open ("go wild").

## Evidence on Hand

- 12 posts in `src/content/blog/` (2024-03 to 2025-10).
- Projects: sv, Remult, KitQL, firstly, kimbia, skyzoo.blue.
- No life-event list yet: do not invent dates; placeholders are marked as such.

## Product Principles

1. Simple first glance, depth on second look.
2. Readable by non-devs: words before widgets.
3. Owned data: the site renders what lives on the atmosphere.
