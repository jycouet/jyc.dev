<script lang="ts">
	import type { Snippet } from 'svelte'

	let { cue, children }: { cue: string; children: Snippet } = $props()
</script>

<div class="didascalie" role="note">
	<i class="quiet">[{cue}]</i>
	<div class="hand">{@render children()}</div>
</div>
