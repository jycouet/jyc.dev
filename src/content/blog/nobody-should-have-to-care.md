---
title: I care about the Atmosphere, so I should NEVER speak about atproto
date: 2026-12-18
description: I wanted every runner to care about their data. Here's how I changed the way I present Kimbia.
tags: [atproto, kimbia, ux]
draft: true
---

<script>
	import Didascalie from '#lib/Didascalie.svelte'
</script>

In November 2024, I discovered atproto as a dev while building [skyzoo.blue](https://skyzoo.blue). It gave you an animal based on your Bluesky activity. [Remember yours?](https://bsky.app/profile/jyc.dev/post/3ldyhjjkgt22h) 🐝🦚🕷️🦥🐱🦉🦋

With just your handle I could get your public posts and play with the numbers. How often did you reply? At what time of the day did you post?

My app was a few days old and I could already show you **4 weeks of your activity** on your first visit! For me this was magic.

On November 1st, in [my first blog post about Bluesky](/blog/bsky-it-just-clicked), I was still quite calm.

> I'm playing a bit with `atproto` and love it already!

[4 days later](https://bsky.app/profile/jyc.dev/post/3la6meeqjay2l)...

> ATProto is damn good, I'm re thinking the web !

## From skyzoo to Kimbia

If you know me a little bit, you know how much I love sport. Especially running. And I have a hard time keeping running and coding separate 😅

Let's say you want to finish a marathon in 3h30 and run the second half a bit faster than the first. At what pace should you start?

I guess you take a calculator. Me, [I opened the Svelte playground](https://bsky.app/profile/jyc.dev/post/3liwx3bzkk225). A few weeks later I was [playing with race strategies on kimbia.jyc.dev](https://bsky.app/profile/jyc.dev/post/3lkescjt5z22j).

<Didascalie cue="jyc, looking at his splits">(On the computer I always manage to run the second half faster.)</Didascalie>

Today I'm building [Kimbia](https://kimbia.app), a training journal for runners. Remember those 4 weeks with skyzoo? Here I'm interested in years!

Imagine you develop an app to compare how I trained for 2 half marathons. I would LOVE to try it! If I have to start logging my runs today, train for one half marathon, run it, train for the next one... I'll give you feedback in 2 years ;)

I already did the running part!

I want to open your app, give it access to my runs and pick 2 races. And 5 minutes after you send me the link we can discuss why the hell I ran more to finish slower.

I want to be able to change apps and keep all my runs. And yes, it works both ways... One day you might want to leave Kimbia ;)

When I started Kimbia I wanted to tell EVERY runner that they should care about owning their data. And btw, Bluesky is an amazing place, you can tweet there!

I was all wrong. I was explaining why I wanted to **build** Kimbia. Why would you want to **use** it?

## Feature, feature, feature!

Users don't care a lot about their data. Hummm... they care, but they don't really care. "Jean-Yves, you are too technical."

Look at [how I presented Kimbia in August](https://bsky.app/profile/jyc.dev/post/3mt7gmodmns2l).

> You like early stuff, you're into atproto and sport?

I even added a note in case you were not an "atproto native speaker". Very nice of me. Now you have to learn a foreign language to go running 😅

The more I present Kimbia, the more I go for **feature, feature, feature!**

You connected both Strava and Wahoo? [Your ride will show up only once](https://bsky.app/profile/jyc.dev/post/3mvpbbhz3n22b). And if only Wahoo has the power data, you'll have it on that ride too.

And [this week](https://bsky.app/profile/jyc.dev/post/3n4sb3til222a) I shared a little quiz.

> Do you know me?!
> Guess 5 things about my 2026 🏃🚴

[Give it a try](https://kimbia.app/did:plc:gxtm42yvxkrx7bygfcxwttd2/quiz/3ki25hfo57gan) and hop, you're playing with my data. The underlying tech is 0 important to you.

In a traditional app nobody tells you they are using PostgreSQL. Here, after 2 sentences we devs are already speaking about atproto. It's like telling your family "SQLite is amazing!"

Yes it is! Don't tell your family, they don't care!

<Didascalie cue="jyc, à voix basse">(Rhooo, but SQLite is REALLY amazing!)</Didascalie>

## Speaking about family...

I just read [On Atmosphere Experiences](https://lou.gg/blog/on-atmosphere-experiences) by Lou ([@lou.gg](https://bsky.app/profile/lou.gg)). Lou tested on mom!

On my side I have a big advantage. I have 3 brothers and we are all VERY different. Each time I have an idea, I can try it out on my 3 guinea pigs, aka `test users` 😅

Voilà [THE perfect test panel](https://bsky.app/profile/jyc.dev/post/3n4os45rlas22)!

![4 brothers smiling, each holding a glass of champagne](https://npmx.social/xrpc/com.atproto.sync.getBlob?did=did%3Aplc%3Adacfxuonkf2qtqft22sc23tu&cid=bafkreiadixybu3f7rrqrbrvtn76yzycg3k63w7jwqxfvzadvpi57t3naoy)

[4 bros, 1 fam 🖤](https://bsky.app/profile/jyc.dev/post/3mgascjdjr22w)

Geoffrey ([@geoffreycouet.fr](https://bsky.app/profile/geoffreycouet.fr)) is a comedian. Sharing what he does and when is de facto part of his job. He was on Linktree. I showed him [Blento](https://blento.app) and he got hooked! In 2 clicks he can change things on his page. He even switched his husband to Blento!

A user recommending an Atmosphere app to another user, without knowing ANYTHING about the Atmosphere.

<Didascalie cue="jyc, counting on his fingers">(Shit, I'm still saying "Atmosphere" too many times!!!)</Didascalie>

At this point I could have shut up.

"Oh, and you can also speak on Bluesky!"

> "Oh no, I don't want to be on social media, and I don't want to create an account there."

They both use Blento, everybody is happy. I open my mouth and all of a sudden we have an account creation issue.

Alexis ([@alexiscoute.bsky.social](https://bsky.app/profile/alexiscoute.bsky.social)) is a chef. He has a very nice restaurant in Marseille, [Nabu et Jéro](https://www.nabuetjero.com/). He was curious about social media, so he created an account. I'm not sure how many times he's logged in since...

Being able to update the menu on his website every week could be a thing. Today he needs to ask the person managing his online stuff.

Let's say he writes the new menu in a message to this person. By the time he clicks on "Send", he's already typed the full menu, no? What if, at this exact moment, the new menu was on his website?

Maybe I should ask Geoffrey to show Blento to Alexis and see if it could do the job? I know who should shut up during the demo ;)

Mathieu ([@gueco13.kimbia.social](https://bsky.app/profile/gueco13.kimbia.social)) is the youngest. He barely knows what a website is, he is full on phone. What a generation! I enrolled him on Kimbia (of course).

Each time I tell him he can post a run in public, he reminds me he doesn't want a Bluesky account and asks me to keep it simple.

Have another look at his handle. He already has an Atmosphere account! He doesn't know it. And it's perfectly fine.

I just wrote **"each time"**. I want Mathieu to decide what he does with HIS data. He tells me. And me, I ask again 🤦‍♂️

## 4 bros, 4 setups

The 4th one is me, Jean-Yves ([@jyc.dev](https://bsky.app/profile/jyc.dev)). Looking at our handles, can you spot the 2 accounts hosted by Bluesky?

Alexis, easy! The `bsky.social` gave it away. And... Geoffrey! He uses his own domain, `geoffreycouet.fr`, on Blento.

Mathieu has a `kimbia.social` handle and Kimbia hosts his account. And me, I use my own domain, `jyc.dev`, and my account lives on `npmx.social`. I'm a .dev after all!!!

2 personal domains, 3 hosts, 4 bros. Diversity at its [PIC](https://bsky.app/profile/jyc.dev/post/3mgascjdjr22w)!!!

Hummm... THE perfect test panel? 100% of my brothers have an Atmosphere account. I'm not sure we're very representative of the world population anymore 🤣

<Didascalie cue="jyc, redoing the maths">(I added myself to get a bigger sample. Still 100%.)</Didascalie>

And my mum? I speak sooo much about owning your data (I annoy so many people with this!) that she's now pitching to her town that they need a Bluesky account to communicate!

I'm trying to convince 1 guy. My mum goes directly for the whole town 🤣 Let's see when this happens!

## Stop being a dev

Yes, the Atmosphere as a concept is complicated. So, dear dev (me), stop being a dev!

`Build experiences`. Sell the experience.

Our best promoters are the users of our apps. They can show somebody else exactly what the app solved for them. Look at Geoffrey! They don't need to solve data ownership.

<Didascalie cue="jyc, turning to the audience">(Actually they do, they just don't know it yet!)</Didascalie>

In September, [a swim synced by atswim showed up in Kimbia](https://bsky.app/profile/jyc.dev/post/3mupo3cmdxc2q) with a little "via atswim" next to it.

Same magic as with skyzoo 2 years ago. You open an app and your data is already there! When people start using their account in different places, the Atmosphere will shine by itself.

I like to call it the Web 5.0. Hummm, maybe already too technical... But you, tech readers, what do you think?

There was never a better time than now!

---

Thank you to my family, you are a great test panel! See you soon for the fête de fin d'année ;)

Stay safe all, and go running ;)
