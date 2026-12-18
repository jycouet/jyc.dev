---
title: Exploring Bluesky Numbers
date: 2024-11-17
description: Digging into Bluesky and AT Protocol registration numbers, different ways to count users, and a mystery delta.
tags: [bluesky, atproto]
bsky: https://bsky.app/profile/jyc.dev/post/3lb5z3y6ab223
note: start here
---

Ever wondered about your place in the Bluesky universe? 🌌 🤔 Like, "When did I actually join?" or "What's my user number?" Well, sit back and read - it's a bit more interesting (and complex) than you might think!

## The Official Numbers 📊

According to [bsky.jazco.dev](https://bsky.jazco.dev/stats), Bluesky is now home to millions of users! At the time of writing this article, we're looking at **18,587,493** users. Pretty impressive, right? 🚀

## The 10M Celebration Moment 🎉

Remember when Bluesky hit 10 million users? That was huge! They rolled out this cool feature where you could see your exact position in the Bluesky timeline. You could even generate a fancy image showing your number - but only if you were part of the first 10M club!

The neat thing was how personal they made it - you could only peek at your own number, not anyone else's. ✨

Check out this example:

> "Nous sommes désormais plus de 10 millions sur Bluesky, et j'étais n°99 654 !"
>
> Within 100K. Not bad... 😁
>
> [NotPatrick (@notpatrick.com), September 17, 2024](https://bsky.app/profile/notpatrick.com/post/3l4djsz4qab2r)

## A Deep Dive into the Numbers 🔍

My curiosity got me, so I dove into the [PLC Directory](https://web.plc.directory/). This is basically the big book of everyone who's ever been part of the AT Protocol system - we're talking about 25 million entries!

I had a lot of fun diving into the data. First I pulled everything locally and stored it in a raw JSON file. Then, I started to push entries to a Postgres database _(like this I could play with data without thinking about pulling latency to the PLC directory)_. All this thanks to [remult](https://remult.dev/) _(but let's not focus on that right now 😉)_!

Here's what I discovered when crunching the numbers:

1. **Raw AT Protocol Numbers**: Looking at creation timestamps where `prev is null`
2. **Bluesky-Only Numbers**: Filtering out non-Bluesky stuff (bye bye beeboo and localhost! 👋)
3. **Deduplicated Numbers**: Clean up duplicate DID creations _(I feel that it's a bug, it should probably never happen!)_

For instance, a user might show up as:

- Position in global directory: #16,725
- Position in Bluesky-only: #15,178
- Position after deduplication: #15,162

Here is the example:

> oh wow, yeah the new one is wrong.
>
> Official number 14,725
>
> Yours: 16,360
>
> [Wes (@notwes.bsky.social), November 15, 2024](https://bsky.app/profile/notwes.bsky.social/post/3layq2ekc7c2y)

## Different Counting Methods 🧮

I'm currently tracking two main numbers:

- `pos_atproto`: Your spot in the whole AT Protocol universe
- `pos_bsky`: Your position specifically in Bluesky's world

These numbers include everyone who ever registered, even if they later left or got banned. Think of it like yearbook photos - you're part of the history even if you transferred schools! 📚

Today, in [skyzoo.blue](https://skyzoo.blue), I display your `pos_atproto` number. In a bit the 2 values will be available _(only if you dig into details)_. I'm not sure if I should change the default number seen to the bsky one? Let me know what you think, tagging [me, @jyc.dev](https://bsky.app/profile/jyc.dev).

Side note: For users with a `did:web` identifier, I also show the closest person who registered around the same time based on their first post. This gives did:web users a rough idea of their "position" in the timeline, even though they don't have a direct PLC number. _(The position will end with "web")_

## The Mystery Delta ❓

Here's where it gets interesting - there's this quirky gap between different counting methods that I'm still trying to figure out.

At `2024-11-17T16:10:00.170373869Z`:

- plc directory: `19,442,992` Bluesky users
- bsky.jazco.dev: `18,587,493`

So what gives? Are some users missing from jazco's numbers? Should I be filtering more users out? I'm sticking with counting everyone who ever joined - it feels right to include everyone, even those who moved away! 🏠

## Conclusion 🎯

The AT Protocol and Bluesky ecosystem is like a goldmine for data nerds like me! 🤓 The transparency here is pretty unique - you don't get this kind of peek behind the curtain with other platforms.

Key takeaways:

1. The PLC directory is our window into the platform's growth story 📈 _(expect to see a chart soon!)_
2. Different counting methods tell different stories
3. The number gaps raise some great questions about what makes a user?! An active User?!

Want to explore more? Check out the [PLC Directory](https://web.plc.directory/) or [bsky.jazco.dev](https://bsky.jazco.dev) - and keep an eye out for these features coming to [skyzoo.blue](https://skyzoo.blue)!

Drop me a line if you have thoughts on these numbers - I'd love to geek out about it with you! 💬

---

So are we 18M or 19M already?! 🤔
