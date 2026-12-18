<script lang="ts">
	import { profileUrl } from '#lib/client.svelte.ts'
	import Projects from '#lib/Projects.svelte'
	import RfcHeader from '#lib/RfcHeader.svelte'
	import { route } from '#lib/ROUTES.ts'
	import { monthYear } from '#lib/site.ts'
	import Timeline from '#lib/Timeline.svelte'
	import Wordmark from '#lib/Wordmark.svelte'

	let { data } = $props()
</script>

<svelte:head>
	<title>jyc.dev · The JYC Protocol</title>
	<meta
		name="description"
		content="Jean-Yves Couet, Svelte maintainer. Posts published on the atmosphere, projects, and a timeline."
	/>
</svelte:head>

<RfcHeader number="0000" category="Personal" date={monthYear(data.updated)} />

<Wordmark />

<h1>The JYC Protocol</h1>
<p class="sub">Svelte maintainer, Remult nerd, citizen of the atmosphere</p>

<div class="memo">
	<h2>Introduction</h2>
	<p>
		Salut, I'm Jean-Yves (JYC). I'm one of the Svelte maintainers, focused on
		<a href="https://github.com/sveltejs/cli">sv</a>, the Svelte CLI. I'm also deep in
		<a href="https://remult.dev">Remult</a>, and I build small things on the
		<a href="https://atproto.com">atmosphere</a>. This page is the whole site, more or less. Press
		<kbd>?</kbd> to see what else it does.
	</p>
	<p>
		Off the keyboard, I run, ride and swim, and log it all in
		<a href="https://kimbia.app">kimbia</a>, the training journal I build for it.
	</p>

	<h2>Timeline</h2>
	<Timeline entries={data.entries} />
	<p class="more"><a href={route('/blog')}>the full timeline</a></p>

	<h2>Projects</h2>
	<Projects />

	<h2>Author's Address</h2>
	<pre class="address">Atmosphere: <a href={profileUrl('jyc.dev')}>@jyc.dev</a>
Code:       <a href="https://github.com/jycouet">github</a> / <a href="https://tangled.org/jyc.dev"
			>tangled</a
		>
Blento:     <a href="https://blento.app/jyc.dev">blento.app/jyc.dev</a></pre>
</div>

<style>
	h1 {
		text-align: center;
		margin: 0;
	}
	.sub {
		text-align: center;
		color: var(--quiet);
	}
	.more {
		margin-top: 0.75rem;
		padding-left: 16ch;
	}
	.address {
		border: 0;
		padding: 0;
	}
	@media (max-width: 600px) {
		.more {
			padding-left: 3ch;
		}
	}
</style>
