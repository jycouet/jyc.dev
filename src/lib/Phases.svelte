<script lang="ts">
	import { onMount } from 'svelte'

	import { currentPhase, PHASES, setPhase, type Phase } from './theme'

	let phase = $state<Phase>()

	onMount(() => {
		phase = currentPhase()
		const sync = () => (phase = currentPhase())
		const observer = new MutationObserver(sync)
		observer.observe(document.documentElement, { attributeFilter: ['data-phase'] })
		const media = matchMedia('(prefers-color-scheme: dark)')
		media.addEventListener('change', sync)
		return () => {
			observer.disconnect()
			media.removeEventListener('change', sync)
		}
	})
</script>

<span class="phases" role="group" aria-label="Phase (t)">
	{#each PHASES as p (p)}
		<button class:on={phase === p} aria-pressed={phase === p} onclick={() => setPhase(p)}
			>[{p}]</button
		>
	{/each}
</span>

<style>
	.phases {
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
