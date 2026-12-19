<script lang="ts">
	let { text }: { text: string } = $props()

	const words = $derived(text.split(' '))
	/** Em, from 1 to 2.4: slow at first, then it runs away. */
	const size = (i: number) => 1 + 1.4 * (i / Math.max(words.length - 1, 1)) ** 2
</script>

{#each words as word, i (i)}{i ? ' ' : ''}<span style="font-size: {size(i)}em">{word}</span>{/each}
