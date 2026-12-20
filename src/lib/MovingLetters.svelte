<script lang="ts">
	import { onMount } from 'svelte'

	import { shake } from '#lib/shake.ts'

	const labels = {
		still: '[Try the moving letters]',
		// says why they wait: else a reader with less motion asked thinks the page is broken
		reduced: '[Your device asks for less motion, so they wait. Move the letters]',
		moving: '[Tired yet? Stop the letters!]',
		paused: '[I wish I could too! Resume]',
	}
	let motion = $state<keyof typeof labels>('still')
	onMount(() => {
		motion = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduced' : 'moving'
	})
</script>

<!-- moves the letters of its parent, not a wrapper: a wrapper would break `.memo > p` -->
<p data-moving-letters {@attach (p) => (motion === 'moving' ? shake(p.parentElement!) : undefined)}>
	<button
		class="link"
		aria-pressed={motion === 'moving'}
		onclick={() => (motion = motion === 'moving' ? 'paused' : 'moving')}>{labels[motion]}</button
	>
</p>
