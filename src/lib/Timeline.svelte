<script lang="ts">
	import { onMount } from 'svelte'

	import { route } from '#lib/ROUTES.ts'

	import { inClient } from './client.svelte'
	import type { Entry } from './server/timeline'
	import { rfc } from './site'

	let { entries }: { entries: Entry[] } = $props()

	const DAY = 86_400_000
	// a silence this long gets its own line on the rail
	const QUIET_DAYS = 75

	const day = () => Date.parse(new Date().toISOString().slice(0, 10))
	// prerendered at build time, moved to the visit day once mounted
	let today = $state(day())
	const age = (date: string) => Math.round((today - Date.parse(date)) / DAY)
	const quietMonths = (newer: string, older: string) =>
		Math.round((Date.parse(newer) - Date.parse(older)) / DAY / 30)

	let likes = $state<Record<string, number>>({})

	onMount(async () => {
		today = day()
		const uris = entries.flatMap((e) => (e.kind === 'post' && e.bskyUri ? [e.bskyUri] : []))
		if (!uris.length) return
		try {
			const q = uris.map((u) => `uris=${encodeURIComponent(u)}`).join('&')
			const res = await fetch(`https://public.api.bsky.app/xrpc/app.bsky.feed.getPosts?${q}`)
			const { posts } = (await res.json()) as { posts: { uri: string; likeCount?: number }[] }
			likes = Object.fromEntries(posts.map((p) => [p.uri, p.likeCount ?? 0]))
		} catch {
			// counts are a bonus, the rail stands without them
		}
	})
</script>

<ol class="rail">
	{#each entries as entry, i (entry.kind === 'post' ? entry.slug : entry.date + entry.title)}
		{@const prev = entries[i - 1]}
		{#if prev && (Date.parse(prev.date) - Date.parse(entry.date)) / DAY > QUIET_DAYS}
			<li class="quiet-gap" aria-hidden="true">
				<span></span><span class="node">┊</span><span
					>· · · {quietMonths(prev.date, entry.date)} quiet months · · ·</span
				>
			</li>
		{/if}
		<li class={entry.kind}>
			<time datetime={entry.date}>{entry.date}</time>
			<span class="node" aria-hidden="true">{entry.kind === 'event' ? '●' : '○'}</span>
			<span class="what">
				{#if entry.kind === 'post'}
					<a href={route('/blog/[slug]', { slug: entry.slug })}>{entry.title}</a>
					{#if entry.note}<span class="hand">&lt;── {entry.note}</span>{/if}
				{:else if entry.href}
					<a href={inClient(entry.href)}>{entry.title}</a>
				{:else}
					{entry.title}
				{/if}
			</span>
			<span class="meta">
				{#if entry.kind === 'post'}
					{#if entry.bskyUri && likes[entry.bskyUri]}<span class="likes">♥{likes[entry.bskyUri]}</span> ·
					{/if}<abbr title="RFC {rfc(entry.number)}, {entry.minutes} min read">{entry.minutes} min</abbr>
				{:else}
					<abbr title="{age(entry.date)} days ago"
						>{age(entry.date) === 0 ? 'today' : `${age(entry.date)}d`}</abbr
					>
				{/if}
			</span>
		</li>
	{/each}
</ol>

<style>
	.rail {
		list-style: none;
		padding: 0;
		margin: 0;
	}
	li {
		display: grid;
		grid-template-columns: 11ch 5ch 1fr auto;
		align-items: baseline;
		position: relative;
		padding: 0.15rem 0;
	}
	/* the rail: one line through every node, ASCII arms drawn around each node */
	li::before {
		content: '';
		position: absolute;
		left: calc(13.5ch - 0.5px);
		top: 0;
		bottom: 0;
		border-left: 1px solid var(--rule);
	}
	li:first-child::before {
		top: 0.9em;
	}
	li:last-child::before {
		bottom: calc(100% - 0.9em);
	}
	time {
		color: var(--quiet);
		font-variant-numeric: tabular-nums;
	}
	.node {
		text-align: center;
		position: relative;
		color: var(--quiet);
		background: linear-gradient(var(--ground), var(--ground)) center / 1.2ch 1.2em no-repeat;
	}
	.event .node {
		color: var(--l1);
	}
	.event .what {
		font-weight: 700;
	}
	.event .what a,
	.event .what a:visited {
		color: var(--ink);
	}
	.hand {
		margin-left: 1ch;
		white-space: nowrap;
	}
	.meta {
		color: var(--quiet);
		text-align: right;
		padding-left: 2ch;
		white-space: nowrap;
	}
	.meta abbr {
		text-decoration: none;
	}
	.likes {
		color: var(--l4);
	}
	.quiet-gap {
		color: var(--quiet);
	}
	.quiet-gap .node {
		background: none;
	}
	.quiet-gap::before {
		border-left-style: dashed;
	}
	@media (max-width: 600px) {
		li {
			grid-template-columns: 3ch 1fr auto;
			grid-template-areas:
				'node time meta'
				'node what what';
		}
		li::before {
			left: calc(1.5ch - 0.5px);
		}
		time {
			grid-area: time;
		}
		.node {
			grid-area: node;
			align-self: start;
		}
		.what {
			grid-area: what;
		}
		.meta {
			grid-area: meta;
		}
		.quiet-gap {
			grid-template-areas: 'node what what';
		}
		.quiet-gap > :last-child {
			grid-area: what;
		}
		.quiet-gap > :first-child {
			display: none;
		}
		.hand {
			display: block;
			margin-left: 0;
		}
	}
</style>
