<script lang="ts">
	import { onMount } from 'svelte'

	import { currentFont, currentPhase, nextFont, nextPhase, type Font, type Phase } from './theme'

	let font = $state<Font>()
	let phase = $state<Phase>()

	onMount(() => {
		const sync = () => {
			font = currentFont()
			phase = currentPhase()
		}
		sync()
		const observer = new MutationObserver(sync)
		observer.observe(document.documentElement, { attributeFilter: ['data-font', 'data-phase'] })
		const media = matchMedia('(prefers-color-scheme: dark)')
		media.addEventListener('change', sync)
		return () => {
			observer.disconnect()
			media.removeEventListener('change', sync)
		}
	})
</script>

<!-- empty until mounted: the prerendered page cannot know the visitor's pick -->
<span class={['prefs', font && 'ready']}>
	<button title="Font, press f" aria-label="Font: {font}, change" onclick={nextFont}>[{font}]</button
	>
	<button title="Phase, press t" aria-label="Phase: {phase}, change" onclick={nextPhase}
		>[{phase}]</button
	>
</span>

<style>
	.prefs {
		display: inline-flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0 1ch;
		visibility: hidden;
	}
	.ready {
		visibility: visible;
	}
	button {
		font: inherit;
		white-space: nowrap;
		color: var(--quiet);
		background: none;
		border: 0;
		padding: 0;
		cursor: pointer;
	}
	button:hover {
		color: var(--ink);
	}
</style>
