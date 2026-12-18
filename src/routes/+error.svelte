<script lang="ts">
	import { page } from '$app/state'

	import RfcHeader from '#lib/RfcHeader.svelte'
	import { route } from '#lib/ROUTES.ts'
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Perdu ?' : page.status}</title>
</svelte:head>

<RfcHeader series="Erratum" number={String(page.status)} category="Lost" date="Not Found" />

{#if page.status === 404}
	<h1>Perdu sur l'Internet ?</h1>
	<p class="sub">Pas de panique, on va vous aider</p>
	<pre class="here" aria-hidden="true">
    jyc.dev ──┬── <span class="quiet">blog</span>
              ├── <span class="quiet">projects</span>
              └── <strong class="hand">* &lt;───── vous êtes ici</strong></pre>
	<p class="links"><a href={route('/')}>back home</a> · <a href={route('/blog')}>timeline</a></p>
{:else}
	<h1>{page.status}</h1>
	<p class="sub">{page.error?.message}</p>
	<p class="links"><a href={route('/')}>back home</a></p>
{/if}

<style>
	h1 {
		text-align: center;
		margin: 3rem 0 0;
	}
	.sub,
	.links {
		text-align: center;
		color: var(--quiet);
	}
	.here {
		font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
		margin: 2.5rem auto;
		width: fit-content;
		max-width: 100%;
		overflow-x: auto;
		overflow-y: hidden;
	}
	.here strong {
		font-weight: 400;
	}
</style>
