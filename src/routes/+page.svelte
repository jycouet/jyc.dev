<script lang="ts">
	import Projects from '#lib/Projects.svelte'
	import RfcHeader from '#lib/RfcHeader.svelte'
	import { route } from '#lib/ROUTES.ts'
	import { monthYear, PUBLICATION_URI } from '#lib/site.ts'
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

<section class="status">
	<h2>Status of This Memo</h2>
	<p>
		This memo and its {data.count} updates are published on the atmosphere as
		<a href="https://pdsls.dev/{PUBLICATION_URI}">standard.site records</a>. Distribution of this memo
		is unlimited. Vous êtes perdu ? Non, vous êtes ici.
	</p>
</section>

<div class="memo">
	<h2>Introduction</h2>
	<p>
		Salut, I'm JYC. I maintain <a href="https://github.com/sveltejs/cli">sv</a>, the Svelte CLI, I'm
		deep in <a href="https://remult.dev">Remult</a>, and I build small things on the
		<a href="https://atproto.com">atmosphere</a>. This page is the whole site, more or less. Press
		<kbd>?</kbd> to see what else it does.
	</p>

	<h2>Timeline</h2>
	<Timeline entries={data.entries} />
	<p class="more"><a href={route('/blog')}>the full timeline</a></p>

	<h2>Projects</h2>
	<Projects />

	<h2>Author's Address</h2>
	<pre class="address">Jean-Yves Couet
jyc.dev

Bluesky: <a href="https://bsky.app/profile/jyc.dev">@jyc.dev</a>
GitHub:  <a href="https://github.com/jycouet">jycouet</a>
Blento:  <a href="https://blento.app/jyc.dev">blento.app/jyc.dev</a></pre>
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
	.status {
		border-top: 1px dashed var(--rule);
		border-bottom: 1px dashed var(--rule);
		margin: 2rem 0;
		padding-top: 0.25rem;
	}
	.status h2 {
		margin: 0.75rem 0 0.25rem;
	}
	.status p {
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
