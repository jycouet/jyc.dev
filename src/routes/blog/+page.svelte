<script lang="ts">
	import RfcHeader from '#lib/RfcHeader.svelte'
	import { monthYear, rfc } from '#lib/site.ts'
	import Timeline from '#lib/Timeline.svelte'

	let { data } = $props()
</script>

<svelte:head>
	<title>Timeline · jyc.dev</title>
	<meta name="description" content="Every post and milestone of JYC, on one rail." />
</svelte:head>

<RfcHeader
	series="Index"
	number="RFC 0001-{rfc(data.entries.filter((e) => e.kind === 'post').length)}"
	category="Timeline"
	date={monthYear(data.entries[0].date)}
/>

<h1>Timeline</h1>
<p class="sub">
	○ a post, also a <a href="https://standard.site">standard.site</a> record · ● something that happened
</p>

<Timeline entries={data.entries} />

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
</style>
