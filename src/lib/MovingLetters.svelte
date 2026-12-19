<script lang="ts">
	import { onMount, type Snippet } from 'svelte'

	import { shake } from '#lib/shake.ts'

	let { children }: { children: Snippet } = $props()

	// moving by default, still for readers who asked for less motion
	let shaking = $state(true)
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) shaking = false
	})
</script>

<div {@attach shaking && shake}>
	{@render children()}
	<!-- same length both ways, on its own line: toggling never reflows the text -->
	<p>
		<button class="link" aria-pressed={shaking} onclick={() => (shaking = !shaking)}
			>{shaking ? '[stop the letters]' : '[move the letters]'}</button
		>
	</p>
</div>
