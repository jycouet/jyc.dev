<script lang="ts">
	import { onMount } from 'svelte'

	import { shake } from '#lib/shake.ts'

	// moving by default, still for readers who asked for less motion
	let shaking = $state(true)
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) shaking = false
	})
</script>

<!-- moves the letters of its parent, not a wrapper: a wrapper would break `.memo > p` -->
<!-- same length both ways: toggling never reflows the text -->
<p {@attach (p) => (shaking ? shake(p.parentElement!) : undefined)}>
	<button class="link" aria-pressed={shaking} onclick={() => (shaking = !shaking)}
		>{shaking ? '[stop the letters, plz!]' : '[move the letters again]'}</button
	>
</p>
