<script lang="ts">
	import Projects from '#lib/Projects.svelte'
	import RfcHeader from '#lib/RfcHeader.svelte'
</script>

<svelte:head>
	<title>projects · jyc.dev</title>
	<meta name="description" content="What Jean-Yves Couet builds and maintains." />
</svelte:head>

<RfcHeader series="STD" number="0001" category="Informational" date="December 2026" />

<h1>Projects</h1>
<p class="sub">Things I build or maintain. Some are bigger than others.</p>

<div class="memo">
	<h2>Overview</h2>
	<Projects full />

	<h2>More</h2>
	<p>The rest of me lives on <a href="https://blento.app/jyc.dev">blento</a>.</p>
</div>

<style>
	h1 {
		text-align: center;
		margin: 2rem 0 0;
	}
	.sub {
		text-align: center;
		color: var(--quiet);
	}
</style>
