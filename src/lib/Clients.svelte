<script lang="ts">
	import { client, CLIENTS, setClient } from './client.svelte'
</script>

<p class="clients" role="group" aria-label="Open atmosphere links with">
	<span class="quiet">open with</span>
	{#each CLIENTS as c (c.id)}
		<button
			type="button"
			aria-pressed={client.id === c.id}
			title={c.host.replace('https://', '')}
			onclick={() => setClient(c.id)}>[{c.id}]</button
		>
	{/each}
</p>

<style>
	.clients {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1ch;
	}
	button {
		background: none;
		border: 0;
		padding: 0;
		font: inherit;
		color: var(--quiet);
		cursor: pointer;
	}
	button:hover {
		color: var(--ink);
	}
	button[aria-pressed='true'] {
		background: var(--ink);
		color: var(--ground);
	}
</style>
