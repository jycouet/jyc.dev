---
title: Why jyslexic
date: 2026-12-19
description: I am dyslexic, so jyc.dev now reads in a font I forked from OpenDyslexic. Here is why.
tags: [dyslexia, fonts, meta]
---

<script>
	import MovingLetters from '#lib/MovingLetters.svelte'
</script>

I am dyslexic.

<!-- TODO: your story, when you found out, what a page of text does to you -->

When I read, some letters swap places. b and d flip, rn turns into m, 3 and 9 blur together.

## OpenDyslexic

[OpenDyslexic](https://opendyslexic.org) gives each letter a heavy bottom, so it stays put and does not flip. I like the idea more than the look. So I forked it, twice:

- **jyslexic Mono**, one cell per letter. This is the one you are reading now.
- **jyslexic**, each letter its own width.

The license asks for a new name on a changed font, hence jyslexic. So far the changes are small. Lighter feet, serifs on I and i so they do not read as l, more room after r so rn does not read as m, and 3 6 7 9 that each look like themselves. Every letter, side by side with the original, is on [/jyslexic](/jyslexic).

## Why it is the default here

This is my site, so it reads the way I read best. If it does not work for you, press `f` anywhere. It cycles through dys mono, mono, dys and sans, and code stays mono in every pick.

## Letters that move

Victor Widell made [Dsxyliea](https://geon.github.io/programming/2016/03/03/dsxyliea), a page where the first and last letters of each word stay and the middle keeps swapping. It shows people what reading can feel like for us.

<MovingLetters>
<p>Yes, the letters of this paragraph move. I read it just fine like this, and if you are dyslexic like me, it is probably no problem for you either :) The first and last letters of each word stay, the middle keeps swapping, and you can still read it.</p>
</MovingLetters>

## What next

The two fonts start from OpenDyslexic and will drift from there, one letter at a time. If you are dyslexic and a letter still trips you, tell me which one.
