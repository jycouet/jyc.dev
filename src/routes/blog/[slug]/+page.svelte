<script lang="ts">
	import { inClient, linksInClient, profileUrl } from '#lib/client.svelte.ts'
	import Reactions from '#lib/Reactions.svelte'
	import RfcHeader from '#lib/RfcHeader.svelte'
	import { route } from '#lib/ROUTES.ts'
	import { bskyUrlToUri, monthYear, rfc, SITE_URL } from '#lib/site.ts'

	let { data } = $props()

	const NL = '\n'

	let post = $derived(data.post)
	let bskyUri = $derived(post.bsky && bskyUrlToUri(post.bsky))
	let source = $derived(
		`https://github.com/jycouet/jyc.dev/blob/main/src/content/blog/${post.slug}.md`,
	)
</script>

<svelte:head>
	<title>{post.title} · jyc.dev</title>
	<meta name="description" content={post.description} />
	<link rel="canonical" href="{SITE_URL}/blog/{post.slug}" />
	{#if post.draft}
		<meta name="robots" content="noindex" />
	{:else}
		<link rel="site.standard.document" href={post.uri} />
	{/if}
	<meta property="og:type" content="article" />
	<meta property="og:title" content={post.title} />
	<meta property="og:description" content={post.description} />
	<meta property="og:url" content="{SITE_URL}/blog/{post.slug}" />
</svelte:head>

<RfcHeader
	series={post.draft ? 'Internet-Draft' : undefined}
	number={rfc(post.number)}
	category={post.tags[0] ?? 'Personal'}
	date={monthYear(post.date)}
/>

<h1>{post.title}</h1>
<p class="sub">{post.date} · {post.minutes} min read</p>

{#if post.description}
	<section class="front">
		<h2>Abstract</h2>
		<p>{post.description}</p>
	</section>
{/if}

<section class="front">
	<h2>Status of This Memo</h2>
	{#if post.draft}
		<p class="quiet">
			This document is an Internet-Draft, shared by link for review. It is not listed anywhere yet,
			please do not distribute it.
		</p>
	{:else}<p class="quiet">
			This document is a <a href="https://pdsls.dev/{post.uri}">standard.site record</a> on the
			atmosphere{#if post.bsky}, announced <a href={inClient(post.bsky)}>there</a>{/if}. Distribution
			of this memo is unlimited.
		</p>{/if}
</section>

{#if post.toc.length > 1}
	<nav class="toc" aria-label="Table of Contents">
		<h2>Table of Contents</h2>
		<ol>
			{#each post.toc as s (s.id)}
				<li><a href="#{s.id}">{s.heading}</a></li>
			{/each}
		</ol>
	</nav>
{/if}

<!-- keyed: the links of each post's markdown get rewritten once it is in the DOM -->
{#key post.slug}<article class="memo" {@attach linksInClient}>
		<data.Content />

		{#if post.bsky && bskyUri}
			<Reactions uri={bskyUri} url={post.bsky} />
		{/if}

		<h2>Author's Address</h2>
		<pre class="address">Atmosphere: <a href={profileUrl('jyc.dev')}>@jyc.dev</a>
Source:     <a href={source}>{post.slug}.md</a>
Words:      {post.words}{#if post.tags.length}{NL}Tags:       {#each post.tags as tag, i (tag)}{i
						? ', '
						: ''}{#if post.draft}{tag}{:else}<a href={route('/blog/tag/[tag]', { tag })}>{tag}</a
						>{/if}{/each}{/if}</pre>
	</article>{/key}

<nav class="pager" aria-label="Other memos">
	{#if data.older}
		<a href={route('/blog/[slug]', { slug: data.older.slug })}>
			<span class="quiet">&lt;── RFC {rfc(data.older.number)}</span>
			{data.older.title}
		</a>
	{:else}<span></span>{/if}
	{#if data.newer}
		<a class="next" href={route('/blog/[slug]', { slug: data.newer.slug })}>
			<span class="quiet">RFC {rfc(data.newer.number)} ──&gt;</span>
			{data.newer.title}
		</a>
	{/if}
</nav>

<style>
	h1 {
		text-align: center;
		font-size: 1.75em;
		line-height: 1.3;
		max-width: 30ch;
		margin: 2.5rem auto 0.5rem;
	}
	.sub {
		text-align: center;
		color: var(--quiet);
	}
	.front h2,
	.toc h2 {
		margin: 1.5rem 0 0.25rem;
	}
	.toc ol {
		margin: 0;
		padding-left: 4ch;
	}
	.toc li::marker {
		color: var(--quiet);
	}
	.toc {
		border-bottom: 1px dashed var(--rule);
		padding-bottom: 1.5rem;
		margin-bottom: 1rem;
	}
	/* Wrap long source links on phones and leave room for their underlines. */
	.address {
		border: 0;
		padding: 0;
		white-space: pre-wrap;
		overflow: visible;
	}
	.pager {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 2ch;
		margin-top: 3rem;
		padding-top: 1rem;
		border-top: 1px dashed var(--rule);
	}
	.pager a {
		display: flex;
		flex-direction: column;
		text-decoration: none;
	}
	.pager .next {
		text-align: right;
	}
	@media (max-width: 600px) {
		h1 {
			font-size: 1.4em;
		}
		.pager {
			grid-template-columns: 1fr;
		}
	}
</style>
