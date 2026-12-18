<script lang="ts">
	import { client, CLIENTS, inClient, setClient } from './client.svelte'

	/**
	 * With a post: each icon replies there in that app. Without: a plain app picker.
	 * compact: inline, small, no label, for a line of text like the footer.
	 */
	let { url, compact = false }: { url?: string; compact?: boolean } = $props()
</script>

<svelte:element
	this={compact ? 'span' : 'p'}
	class={['clients', compact && 'compact']}
	role="group"
	aria-label={url ? 'Reply on' : 'Pick your atmosphere app'}
	title={compact ? 'pick your fav' : undefined}
>
	{#if !compact}<span class="quiet">{url ? 'reply on' : 'open with'}</span>{/if}
	{#each CLIENTS as c (c.id)}
		{#if url}
			<a
				href={inClient(url, c.id)}
				aria-current={client.id === c.id}
				aria-label="Reply on {c.id}"
				title={c.id}
				onclick={() => setClient(c.id)}
			>
				<span class="icon" style="--icon: url(&quot;{c.icon}&quot;)"></span>
			</a>
		{:else}
			<button
				type="button"
				aria-pressed={client.id === c.id}
				aria-label={c.id}
				title={c.id}
				onclick={() => setClient(c.id)}
			>
				<span class="icon" style="--icon: url(&quot;{c.icon}&quot;)"></span>
			</button>
		{/if}
	{/each}
</svelte:element>

<style>
	.clients {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 1.2ch;
	}
	.compact {
		display: inline-flex;
		vertical-align: middle;
		gap: 0 0.6ch;
		margin-left: 0.5ch;
	}
	.compact .icon {
		width: 1.15em;
		height: 1.15em;
	}
	a,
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
	a:hover .icon,
	button:hover .icon {
		opacity: 1;
	}
	[aria-current='true'],
	[aria-pressed='true'] {
		border-bottom-color: var(--l1);
	}
	[aria-current='true'] .icon,
	[aria-pressed='true'] .icon {
		background: var(--ink);
		opacity: 1;
	}
</style>
