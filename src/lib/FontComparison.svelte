<script lang="ts">
	const samples = {
		words: {
			label: 'Modern and modem in three fonts',
			fonts: ['sans', 'Comic Sans MS', 'OpenDyslexic'],
			text: ['modern', 'modem'],
		},
		weight: {
			label: 'Weight at the bottom of zero and lowercase d',
			fonts: ['OpenDyslexic', 'jyslexic'],
			text: ['0', 'd'],
		},
	}

	let { sample }: { sample: keyof typeof samples } = $props()
	const comparison = $derived(samples[sample])
</script>

<table class={['still', sample]} aria-label={comparison.label}>
	<tbody>
		{#each comparison.fonts as font (font)}
			<tr style:font-family={font === 'sans' ? 'var(--sans)' : `"${font}", sans-serif`}>
				<th scope="row">{font}</th>
				{#each comparison.text as text (text)}
					<td>{text}</td>
				{/each}
			</tr>
		{/each}
	</tbody>
</table>

<style>
	table {
		margin: 0 0 1.25rem;
	}
	th,
	td {
		border: 0;
		padding: 0.125rem 0;
		vertical-align: baseline;
	}
	th {
		font-family: var(--text);
		font-weight: 400;
		color: var(--quiet);
		padding-right: 1.5ch;
	}
	td {
		font-size: clamp(1.3em, 5.5vw, 1.8em);
		font-kerning: normal;
	}
	td + td {
		padding-left: 0.9em;
	}
	@media (max-width: 359px) {
		.words th {
			padding-right: 1ch;
		}
		.words td + td {
			padding-left: 0.55em;
		}
	}
	.weight td {
		font-size: clamp(2.5em, 11vw, 4em);
		line-height: 1.3;
	}
	.weight td + td {
		padding-left: 0.5em;
	}
</style>
