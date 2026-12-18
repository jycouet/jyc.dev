<script lang="ts">
	import { onMount } from 'svelte'

	import { client, inClient, postUrl, profileUrl } from './client.svelte'
	import Clients from './Clients.svelte'

	type Author = { did: string; handle: string; displayName?: string; avatar?: string }
	type PostView = {
		uri: string
		author: Author
		record: { text?: string; createdAt: string }
		likeCount?: number
		repostCount?: number
		replyCount?: number
		quoteCount?: number
	}
	type Thread = { $type: string; post?: PostView; replies?: Thread[] }

	const API = 'https://public.api.bsky.app/xrpc'
	const REGEX_RKEY = /[^/]+$/

	let { uri, url }: { uri: string; url: string } = $props()

	let thread = $state<Thread>()
	let likers = $state<Author[]>([])
	let failed = $state(false)

	onMount(async () => {
		try {
			const q = encodeURIComponent(uri)
			const t = await fetch(`${API}/app.bsky.feed.getPostThread?uri=${q}&depth=6&parentHeight=0`)
			thread = (await t.json()).thread
			// getLikes fails on a handle uri, the thread gives the did one
			const did = encodeURIComponent(thread?.post?.uri ?? uri)
			const l = await fetch(`${API}/app.bsky.feed.getLikes?uri=${did}&limit=60`)
			likers = ((await l.json()).likes ?? []).map((x: { actor: Author }) => x.actor)
		} catch {
			failed = true
		}
	})

	const linkOf = (p: PostView) => postUrl(p.author.handle, p.uri.match(REGEX_RKEY)![0])
	let open = $derived(inClient(url))

	const visible = (replies: Thread[] = []) =>
		replies
			.filter((r) => r.$type === 'app.bsky.feed.defs#threadViewPost' && r.post)
			.sort((a, b) => a.post!.record.createdAt.localeCompare(b.post!.record.createdAt))
</script>

{#snippet replies(list: Thread[] | undefined)}
	{#if visible(list).length}
		<ul class="replies">
			{#each visible(list) as r (r.post!.uri)}
				{@const p = r.post!}
				<li>
					<div class="who">
						{#if p.author.avatar}<img src={p.author.avatar} alt="" width="20" height="20" />{/if}
						<a href={profileUrl(p.author.handle)}>{p.author.displayName || p.author.handle}</a>
						<a class="quiet when" href={linkOf(p)}>{p.record.createdAt.slice(0, 10)}</a>
					</div>
					<p>{p.record.text}</p>
					{@render replies(r.replies)}
				</li>
			{/each}
		</ul>
	{/if}
{/snippet}

<section>
	<h2>Reactions</h2>
	{#if failed}
		<p class="quiet">Bluesky did not answer. <a href={open}>See the post there</a>.</p>
	{:else if thread?.post}
		{@const p = thread.post}
		<pre class="counts"><a href={open}
				>♥ {p.likeCount ?? 0}  ⟲ {p.repostCount ?? 0}  ❝ {p.quoteCount ?? 0}  ↳ {p.replyCount ?? 0}</a
			></pre>
		{#if likers.length}
			<p class="likers">
				{#each likers as a (a.did)}
					<a href={profileUrl(a.did)} title={a.displayName || a.handle}>
						{#if a.avatar}
							<img src={a.avatar} alt="" width="24" height="24" loading="lazy" />
						{:else}
							<span class="noavatar"></span>
						{/if}
					</a>
				{/each}
			</p>
		{/if}
		{@render replies(thread.replies)}
		<p><a href={open}>Reply on {client.id}</a></p>
		<Clients />
	{:else}
		<p class="quiet">Loading from Bluesky…</p>
	{/if}
</section>

<style>
	img {
		border-radius: 50%;
		vertical-align: middle;
		/* a dead avatar stays a grey dot */
		background: var(--rule);
		overflow: hidden;
	}
	.noavatar {
		display: inline-block;
		width: 24px;
		height: 24px;
		border-radius: 50%;
		background: var(--rule);
		vertical-align: middle;
	}
	.counts {
		border: 0;
		padding: 0;
	}
	.counts a {
		text-decoration: none;
	}
	.likers {
		display: flex;
		flex-wrap: wrap;
		gap: 2px;
	}
	.replies {
		margin: 0;
		padding: 0;
	}
	.replies .replies {
		padding-left: 2ch;
		border-left: 1px dashed var(--rule);
	}
	.replies li {
		margin: 0.9rem 0;
	}
	/* replies carry avatars, not memo bullets */
	.replies li::before {
		content: none;
	}
	.replies p {
		margin: 0.2rem 0 0;
		white-space: pre-wrap;
	}
	.who {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.9rem;
	}
	.when {
		font-size: 0.8rem;
	}
</style>
