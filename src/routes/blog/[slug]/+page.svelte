<script lang="ts">
	import Reactions from '#lib/Reactions.svelte'
	import { route } from '#lib/ROUTES.ts'
	import { bskyUrlToUri, SITE_URL } from '#lib/site.ts'

	let { data } = $props()

	let post = $derived(data.post)
	let bskyUri = $derived(post.bsky && bskyUrlToUri(post.bsky))
</script>

<svelte:head>
	<title>{post.title} · jyc.dev</title>
	<meta name="description" content={post.description} />
	<link rel="canonical" href="{SITE_URL}/blog/{post.slug}" />
	<link rel="site.standard.document" href={post.uri} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={post.title} />
	<meta property="og:description" content={post.description} />
	<meta property="og:url" content="{SITE_URL}/blog/{post.slug}" />
</svelte:head>

<article>
	<h1>{post.title}</h1>
	<p class="muted">
		<small class="tabular">{post.date} · {post.minutes} min read</small>
	</p>
	<data.Content />
</article>

<details>
	<summary>nerd info</summary>
	<ul>
		<li>
			record: <a href="https://pdsls.dev/{post.uri}"><code>{post.uri}</code></a>
		</li>
		<li>
			source: <a href="https://github.com/jycouet/jyc.dev/blob/main/src/content/blog/{post.slug}.md"
				>{post.slug}.md</a
			>
		</li>
		<li>{post.words} words{post.tags.length ? ` · ${post.tags.join(', ')}` : ''}</li>
	</ul>
</details>

{#key post.slug}
	{#if post.bsky && bskyUri}
		<Reactions uri={bskyUri} url={post.bsky} />
	{/if}
{/key}

<nav>
	{#if data.older}
		<a href={route('/blog/[slug]', { slug: data.older.slug })}>← {data.older.title}</a>
	{:else}<span></span>{/if}
	{#if data.newer}
		<a href={route('/blog/[slug]', { slug: data.newer.slug })}>{data.newer.title} →</a>
	{/if}
</nav>

<style>
	h1 + p {
		margin-top: 0;
	}
	details {
		margin-top: 3rem;
	}
	nav {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		margin-top: 2.5rem;
	}
</style>
