<script lang="ts">
	import { onMount } from 'svelte'

	import { currentFont, FONTS, setFont, type Font } from './theme'

	let font = $state<Font>()

	onMount(() => {
		font = currentFont()
		const observer = new MutationObserver(() => (font = currentFont()))
		observer.observe(document.documentElement, { attributeFilter: ['data-font'] })
		return () => observer.disconnect()
	})
</script>

<span class="fonts" role="group" aria-label="Font (f)">
	{#each FONTS as f (f)}
		<button class:on={font === f} aria-pressed={font === f} onclick={() => setFont(f)}>[{f}]</button>
	{/each}
</span>

<style>
	.fonts {
		display: inline-flex;
		gap: 1ch;
	}
	button {
		font: inherit;
		color: var(--quiet);
		background: none;
		border: 0;
		padding: 0;
		cursor: pointer;
	}
	button:hover {
		color: var(--ink);
	}
	.on {
		color: var(--ground);
		background: var(--ink);
	}
</style>
