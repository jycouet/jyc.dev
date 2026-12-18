<script lang="ts">
	import { logo, type Shadow } from './logo'

	let {
		word = 'JYC',
		shadow = 'double',
		label = 'jyc.dev',
	}: { word?: string; shadow?: Shadow; label?: string } = $props()

	let mark = $derived(logo(word, shadow))
</script>

<svg viewBox={mark.viewBox} role="img" aria-label={label}>
	{#each mark.glyphs as g, i (i)}
		<g style="--c: var(--l{i + 1})">
			<path d={g.block} />
			<path class="shadow" d={g.line} stroke-width={g.strokeWidth} />
		</g>
	{/each}
</svg>

<style>
	svg {
		display: block;
		height: 100%;
		width: auto;
		overflow: visible;
	}
	path {
		fill: var(--c);
		transition:
			fill 0.4s ease-out,
			stroke 0.4s ease-out;
	}
	.shadow {
		fill: none;
		stroke: var(--c);
	}
</style>
