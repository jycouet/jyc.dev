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
<p data-moving-letters {@attach (p) => (shaking ? shake(p.parentElement!) : undefined)}>
	<button class="link" aria-pressed={shaking} onclick={() => (shaking = !shaking)}
		>{shaking
			? "[I'm not dys, stop the letters!]"
			: '[stopped! I wish I could!!! move them again]'}</button
	>
</p>
