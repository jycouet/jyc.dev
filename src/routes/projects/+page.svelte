<script lang="ts">
	const projects = [
		{
			name: 'sv',
			url: 'https://github.com/sveltejs/cli',
			line: 'The Svelte CLI. I maintain it, with esrap (its code printer) and bits of svelte.dev.',
		},
		{
			name: 'Remult',
			url: 'https://remult.dev',
			line: 'Full-stack CRUD, one entity from the DB to the UI. I am deep in it.',
		},
		{
			name: 'KitQL',
			url: 'https://kitql.dev',
			line:
				'Standalone tools to speedrun web apps: vite-plugin-kit-routes, kitql-pg, lint config, ...',
		},
		{
			name: 'firstly',
			url: 'https://firstly.fun',
			line: 'My opinionated layer on top of Remult and SvelteKit, built from real apps.',
		},
		{
			name: 'kimbia',
			url: 'https://kimbia.app',
			line: 'A free training journal for running, cycling and swimming. Yours, forever.',
		},
		{
			name: 'skyzoo.blue',
			url: 'https://skyzoo.blue',
			line: 'Bluesky stats with animals: are you a whale, a turtle or a squirrel?',
			source: 'https://tangled.org/jyc.dev/skyzoo.blue',
		},
	]
</script>

<svelte:head>
	<title>projects · jyc.dev</title>
	<meta name="description" content="What Jean-Yves Couet builds and maintains." />
</svelte:head>

<h1>Projects</h1>
<p class="muted">Things I build or maintain. Some are bigger than others.</p>

<dl>
	{#each projects as p (p.name)}
		<dt>
			<a href={p.url}>{p.name}</a>
			{#if p.source}<small>(<a href={p.source}>source</a>)</small>{/if}
		</dt>
		<dd>{p.line}</dd>
	{/each}
</dl>

<p>
	More about me on <a href="https://blento.app/jyc.dev">blento</a>.
</p>

<style>
	dt {
		font-weight: bold;
		margin-top: 1.1rem;
	}
	dd {
		margin: 0.15rem 0 0;
	}
</style>
