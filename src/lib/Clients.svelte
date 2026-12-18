<script lang="ts">
	import { client, CLIENTS, setClient } from './client.svelte'
</script>

<p class="clients" role="group" aria-label="Open atmosphere links with">
	<span class="quiet">open with</span>
	{#each CLIENTS as c (c.id)}
		<button
			type="button"
			aria-pressed={client.id === c.id}
			aria-label={c.id}
			title={c.id}
			onclick={() => setClient(c.id)}
		>
			<span class="icon" style="--icon: url(&quot;{c.icon}&quot;)"></span>
		</button>
	{/each}
</p>

<style>
	.clients {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 1.2ch;
	}
	button {
		display: grid;
		padding: 0.15rem;
		border: 0;
		border-bottom: 2px solid transparent;
		background: none;
		cursor: pointer;
	}
	/* one colour per phase: the logo is a mask filled with the ink */
	.icon {
		width: 1.7em;
		height: 1.7em;
		background: var(--quiet);
		mask: var(--icon) center / contain no-repeat;
		opacity: 0.75;
		transition:
			opacity 0.15s ease-out,
			background-color 0.15s ease-out;
	}
	button:hover .icon {
		opacity: 1;
	}
	button[aria-pressed='true'] {
		border-bottom-color: var(--l1);
	}
	button[aria-pressed='true'] .icon {
		background: var(--ink);
		opacity: 1;
	}
</style>
