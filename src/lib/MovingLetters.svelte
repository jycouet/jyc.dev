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
<p {@attach (p) => (shaking ? shake(p.parentElement!) : undefined)}>
	<button class="link" aria-pressed={shaking} onclick={() => (shaking = !shaking)}
		>{shaking
			? "[|| I'm not dys, can you turn it off?]"
			: '[> done! I wish I could!!! play again]'}</button
	>
</p>
