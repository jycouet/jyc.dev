---
title: 4 bros walk into the Atmosphere
date: 2026-12-18
description: One of us is a comedian. Unfortunately for you, it's the dev telling the joke.
tags: [atproto, kimbia, ux]
draft: true
---

<script>
	import Didascalie from '#lib/Didascalie.svelte'
</script>

In November 2024, you could stop being a sloth on Bluesky just by posting "I'm a sloth 🦥".

I know, [I wrote the code](https://github.com/jycouet/jyc.dev/blob/6ec3e8b354e96f9e45aa3b36d3739e82465812b1/src/routes/at/%5Bhandle%5D/determineCategory.ts#L105-L108) 😅

I discovered atproto while building [skyzoo.blue](https://skyzoo.blue). You enter your Bluesky handle and you get an animal based on your activity. Back then I counted your posts and replies over the last 4 weeks. Anything below 10 and you were a Sleepy Sloth.

So if you had 9 and you shared your result... hop, 10!

Good thing [I asked for a screenshot](https://bsky.app/profile/jyc.dev/post/3ldyhjjkgt22h) ;)

Now, if I can [get a sloth to post](https://bsky.app/profile/jyc.dev/post/3la6lp5hadv2q), how hard can it be to get a runner to share a run?

## What happened between the sloth and the half marathon?

When I started [Kimbia](https://kimbia.app), a training journal for runners, I wanted to tell every runner that they should care about their data. And btw, Bluesky is an amazing place, you can tweet your runs there!

Et voilà! In 2 sentences I managed to speak about data, Bluesky, Twitter... How is Kimbia going to help you prepare your next race? Ah yes, I forgot to speak about that!

I was all wrong.

Users don't care a lot about their data. Hummm, they care... but they don't really care... "Jean-Yves, you are too technical."

Let's say you want to run a half marathon. You already ran one 2 years ago and you would like to check how you trained for it. How many times a week did you go running? How long was your longest run? And how many days before the race did you do your last long run?

Now imagine you switched apps in between and your journal starts on the day you switched. Ah merde! What do you do? You install the previous one again? You keep both? And the day you change again you keep all 3?

I find it a bit funny that to know how much I ran 2 years ago, I first have to remember which app I was using 2 years ago.

And yes, you can give me a big zip file with all my activities. Merci beaucoup, I own the zip! So... how long was my longest run?

So now, on my side, it's **feature, feature, feature!** The underlying tech is 0 important when I present Kimbia.

In a traditional app nobody tells you they are using PostgreSQL. Here, give a dev 2 sentences to present an app and hop, we are already speaking about atproto. It's like going to see your family and telling them "SQLite is amazing!"

Yes it is! Don't tell your family, they don't care!

<Didascalie cue="jyc, à voix basse">(Rhooo, but SQLite is REALLY amazing!)</Didascalie>

## It works on my brother

I just read [On Atmosphere Experiences](https://lou.gg/blog/on-atmosphere-experiences) by Lou ([@lou.gg](https://bsky.app/profile/lou.gg)). Go read it!

Lou tested on mom! On my side I have THE perfect test panel.

![4 brothers smiling, each holding a glass of champagne](https://npmx.social/xrpc/com.atproto.sync.getBlob?did=did%3Aplc%3Adacfxuonkf2qtqft22sc23tu&cid=bafkreiadixybu3f7rrqrbrvtn76yzycg3k63w7jwqxfvzadvpi57t3naoy)

[4 bros, 1 fam 🖤](https://bsky.app/profile/jyc.dev/post/3mgascjdjr22w)

We are 4 bros, all VERY different. To be fair, there is one who would be VERY interested to know which database you are using.

Jean-Yves ([@jyc.dev](https://bsky.app/profile/jyc.dev)), dev. Go check [what made Bluesky click for me](/blog/bsky-it-just-clicked). First item? I could have my domain as a handle! So of course I'm putting everybody's full handle here \^\^

Geoffrey ([@geoffreycouet.fr](https://bsky.app/profile/geoffreycouet.fr)) is a comedian. Sharing what he does and when is de facto part of his job. He was on Linktree. I showed him [Blento](https://blento.app) and he got hooked! In 2 clicks he can change things on his page. He even switched his husband to Blento!

Do you realize what just happened here? A user recommending an Atmosphere app to another user, without knowing ANYTHING about the Atmosphere.

<Didascalie cue="jyc, counting on his fingers">(Shit, I'm still saying "Atmosphere" too many times!!!)</Didascalie>

At this point I could have shut up.

"Oh, and you can also speak on Bluesky!"

> "Oh no, I don't want to be on social media, and I don't want to create an account there."

I love it! Geoffrey is using Blento, his husband is using Blento, everybody is happy. I open my mouth and all of a sudden we have an account creation issue. Haha!

Alexis ([@alexiscoute.bsky.social](https://bsky.app/profile/alexiscoute.bsky.social)) is a chef. He has a very nice restaurant in Marseille, [Nabu et Jéro](https://www.nabuetjero.com/). He was curious about social media, so he created an account. I'm not sure how many times he's logged in since...

For him, being able to tweak his website every week to update the menu could be a thing. Today he needs to ask the person managing his online stuff.

Let's say he writes the new menu in a message to this person. By the time he clicks on "Send", he's already typed the full menu, no? What if, at this exact moment, the new menu was on his website?

Hoooo, now that I'm writing this... Maybe I should ask Geoffrey to show Blento to Alexis and see if it could do the job? In any case I know who should shut up during the demo ;)

Mathieu ([@gueco13.kimbia.social](https://bsky.app/profile/gueco13.kimbia.social)) is the youngest. He barely knows what a website is, he is full on phone. What a generation! I enrolled him on Kimbia (of course).

**Each time** I tell him he can post a run in public, he reminds me he doesn't want a Bluesky account and asks me to keep it simple.

Have another look at his handle. See the `kimbia.social`?

He already has an Atmosphere account! He doesn't know it. And it's perfectly fine.

See what's wrong with my question about the sloth? I want Mathieu to decide what he does with HIS data. He tells me. And me, I ask again 🤦‍♂️

## 4 bros, 4 setups

Little quiz! Looking at our handles, can you spot the 2 accounts hosted by Bluesky?

Alexis, easy! The `bsky.social` gave it away. And... Geoffrey! Yes, the one who doesn't want to be on social media! He uses his own domain, `geoffreycouet.fr`, on Blento.

Mathieu has a `kimbia.social` handle and Kimbia hosts his account. And me, I use my own domain, `jyc.dev`, and my account lives on `npmx.social`. I'm a .dev after all!!!

2 personal domains, 3 hosts, 4 bros. Diversity at its [PIC](https://bsky.app/profile/jyc.dev/post/3mgascjdjr22w)!!!

## And my mum?!

I speak sooo much about owning your data (I annoy so many people with this!) that my mum is now pitching to her town that they need a Bluesky account to communicate!

I'm trying to convince 1 guy. My mum goes directly for the whole town 🤣

Let's see when this happens!

## Stop being a dev

Yes, the Atmosphere as a concept is complicated. So, dear dev (me), stop being a dev!

`Build experiences`. Sell the experience.

Coming back to my half marathon, imagine you develop an app to compare how you trained for 2 races. I would LOVE to try it! If I need to start logging my runs in your app today, run a first half marathon, prepare a second one and run it... I'll give you feedback in 2 years ;)

Now imagine I can use my Kimbia account in your app and give you access to my runs. I pick 2 half marathons I already ran and hop, I can compare! You send me the link, 5 min later we are discussing why the hell I ran more to finish slower!

That's where it will shine by itself, when people start using their account in different places.

And if I have a friend preparing a half marathon, guess which link I'm going to send?

Our best promoters are the users of our apps. They will share what this or that app managed to solve for them.

I got Geoffrey to switch to Blento. Geoffrey got his husband to switch to Blento. One of us needed to write 1,400 words to understand what the other one did naturally 😅

And our users don't need to solve data ownership.

<Didascalie cue="jyc, turning to the audience">(Actually they do, they just don't know it yet!)</Didascalie>

I like to call it the Web 5.0. Hummm, maybe already too technical... But you, tech readers, what do you think?

There was never a better time than now!

<Didascalie cue="jyc, on his way out">(Mathieu, did you know you can... OK OK, j'arrête!)</Didascalie>

---

Thank you to my family, you are a great test panel! See you soon for the fête de fin d'année ;)

Stay safe all, and go running ;)
