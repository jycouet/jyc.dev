---
title: Why jyslexic?
date: 2026-12-19
description: I am dyslexic. With personal software everywhere, why not a personal font?
tags: [dyslexia, fonts, meta]
bsky: https://bsky.app/profile/jyc.dev/post/3n52c66jgtc24
---

<script>
	import FontComparison from '#lib/FontComparison.svelte'
	import MovingLetters from '#lib/MovingLetters.svelte'
	import Zoom from '#lib/Zoom.svelte'
</script>

I am dyslexic _`(dys)`_. Reading was always hard for me, and it still is!

Yes, letters of this post are moving. That's how text looks to me, all the time.
Where you see fixed words, I see letters swapping places non stop.

So reading this page is no particular challenge for me, I'm actually very used to it!
It is also a good way for you to see what I see.

<MovingLetters />

_Thanks to Victor Widell and his [Dsxyliea](https://geon.github.io/programming/2016/03/03/dsxyliea)
post that helps illustrate it._

## Zoom out

I was never diagnosed, but school was... let's say... challenging!

You remember in first grade, when everyone had to read out loud in class?
Sentence by sentence... people after people? These moments were terrifying for me!

I remember counting the people before me to find **MY** sentence, and practicing it again and again
to try to deliver it by heart. It was HORRIBLE!

Even today, under stress, sometimes I just can't read: it moves too much.
With stress, my field of vision narrows and I lock onto letters.
The more I focus, the more they move, because I look only at one spot.
<Zoom text="I zoom in so much that EVERYTHING MOVES! EVERYTHING!" />

With this experiences, I think that my brain learned to adapt, by zooming out instead of staying
locked onto one spot. It's fascinating! From a bigger perspective, I think that's why I can grasp
big pictures in general better.

Same in math. So many times I had the whole reasoning right, and paff, a 9 turned into a 6,
and the result was wrong!

So I had to grow other skills. Check the result another way, with orders of magnitude to be
more confident.

In the end, work with diagrams and drawings... those don't move! 😉

## Fonts help

Some fonts make it easier for people like me. The famous one is `Comic Sans MS`, the font
everybody on the web makes fun of. But for dys people, it is an easy-going font.
Not perfect, but okay!

<p>
	<span class="opendyslexic">
		The official one is [OpenDyslexic](https://opendyslexic.org). I gave it a few tries, and
		every time I found it "too much". I like the idea more than its look. And there are millions
		of fonts out there, why should dys people get only ONE? haha
	</span>
</p>

> 👆 You just read that paragraph in the original OpenDyslexic!

Let's have a closer look at how different fonts affect readability:

<FontComparison sample="words" />

Depending on the font, `rn` can look so much like `m`

To me that I read `modem` twice! 😅

You can see that letter swings and shapes can make a big difference in readability (for everyone?)

## A personal font

Everyone is talking about personal software these days. So I thought... why not a personal font?

So I forked OpenDyslexic as a good base and called it [jyslexic](/jyslexic) _(It's for me, after all! *[JY...C]*)_

What did I mean by "too much"? Look at the bottom of the `0` and the `d`.

<FontComparison sample="weight" />

I like the extra weight down there. I just wanted a little less of it.
Et voilà... **MY** flavor! 😉

That's what I like about personal software. How many people need to have this problem before
it's worth fixing? Well... one, ME!

This one is for me. You don't like, don't use it and press <kbd>f</kbd> or tap the font name at the top right. I picked mine. You pick yours!

## So, does it help?

I've been using jyslexic for a few days now, and I really enjoy it!

Is it easier for me to read? Or do I love how easy it is to tweak the font just for me?

Honestly, I don't know yet! But I'm happy with it!

In first grade, I was counting kids to find **MY** sentence. Now I have a whole blog in **MY** font! 😉

Now, go [grab jyslexic](/jyslexic#use-it) and go make **YOUR** own font!
