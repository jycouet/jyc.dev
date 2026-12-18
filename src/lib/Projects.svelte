<script lang="ts">
	let { full = false }: { full?: boolean } = $props()

	const MAP = [
		'  sv  ─────────▶  Remult  ─────────▶  firstly',
		'   │                 │                   │',
		'   └────────── KitQL tools ──────────────┘',
		'                                         │',
		'                   ┌─────────────────────┤',
		'                   ▼                     ▼',
		'                 kimbia             skyzoo.blue',
	].join('\n')

	const projects = [
		{
			name: 'sv',
			url: 'https://github.com/sveltejs/cli',
			line: 'The Svelte CLI, my main focus in the Svelte team. Also esrap and bits of svelte.dev.',
		},
		{
			name: 'Remult',
			url: 'https://remult.dev',
			line: 'Full-stack CRUD, one entity from the DB to the UI. I am deep in it.',
		},
		{
			name: 'KitQL',
			url: 'https://kitql.dev',
			line: 'Standalone tools to speedrun web apps: vite-plugin-kit-routes, kitql-pg, lint config.',
		},
		{
			name: 'firstly',
			url: 'https://firstly.fun',
			line: 'My opinionated layer on top of Remult and SvelteKit, grown from real apps.',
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

<pre class="map" aria-hidden="true">{MAP}</pre>

{#if full}
	<dl>
		{#each projects as p (p.name)}
			<dt><a href={p.url}>{p.name}</a></dt>
			<dd>
				{p.line}
				{#if p.source}<a href={p.source}>source</a>{/if}
			</dd>
		{/each}
	</dl>
{:else}
	<p>
		{#each projects as p, i (p.name)}<a href={p.url}>{p.name}</a>{i < projects.length - 1
				? ' · '
				: ''}{/each}
	</p>
{/if}

<style>
	.map {
		font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
		overflow-x: auto;
		overflow-y: hidden;
		line-height: 1.35;
		color: var(--quiet);
		margin: 1rem 0 1.25rem;
	}
	dt {
		font-weight: 700;
		margin-top: 1rem;
	}
	dt::before {
		content: '[';
		color: var(--quiet);
	}
	dt::after {
		content: ']';
		color: var(--quiet);
	}
	dd {
		margin: 0 0 0 4ch;
	}
</style>
