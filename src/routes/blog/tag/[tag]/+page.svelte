<script lang="ts">
	import RfcHeader from '#lib/RfcHeader.svelte'
	import { route } from '#lib/ROUTES.ts'
	import { monthYear } from '#lib/site.ts'
	import Timeline from '#lib/Timeline.svelte'

	let { data } = $props()
</script>

<svelte:head>
	<title>{data.tag} · jyc.dev</title>
	<meta name="description" content="Posts of JYC tagged {data.tag}." />
</svelte:head>

<RfcHeader
	series="Index"
	number="{data.entries.length} memo{data.entries.length > 1 ? 's' : ''}"
	category={data.tag}
	date={monthYear(data.entries[0].date)}
/>

<h1>{data.tag}</h1>
<p class="sub"><a href={route('/blog')}>all posts</a></p>

<Timeline entries={data.entries} />

<nav class="tags" aria-label="Tags">
	{#each data.tags as { tag, count } (tag)}
		{#if tag === data.tag}
			<span class="on">{tag}</span>
		{:else}
			<a href={route('/blog/tag/[tag]', { tag })}>{tag}</a>
		{/if}<sup>{count}</sup>
	{/each}
</nav>

<style>
	h1 {
		text-align: center;
		margin: 2.5rem 0 0;
	}
	.sub {
		text-align: center;
		color: var(--quiet);
		margin-bottom: 2rem;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.5rem 2.5ch;
		margin-top: 3rem;
		padding-top: 1.5rem;
		border-top: 1px dashed var(--rule);
	}
	.on {
		background: var(--ink);
		color: var(--ground);
	}
	sup {
		color: var(--quiet);
	}
</style>
