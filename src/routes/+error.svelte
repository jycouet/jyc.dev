<script lang="ts">
	import { page } from '$app/state'

	import { route } from '#lib/ROUTES.ts'
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Perdu ?' : page.status}</title>
</svelte:head>

{#if page.status === 404}
	<h1>Perdu sur l'Internet ?</h1>
	<h2>Pas de panique, on va vous aider</h2>
	<pre><strong>    * &lt;----- vous êtes ici</strong></pre>
	<p><a href={route('/')}>back home</a> · <a href={route('/blog')}>blog</a></p>
{:else}
	<h1>{page.status}</h1>
	<p>{page.error?.message}</p>
	<p><a href={route('/')}>back home</a></p>
{/if}

<style>
	pre {
		background: none;
		padding: 0;
	}
</style>
