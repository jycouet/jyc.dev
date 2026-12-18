<script lang="ts">
	import Logo from './Logo.svelte'
</script>

<div class="mark">
	<Logo word="JYC.DEV" />
</div>

<style>
	.mark {
		height: min(90px, calc((100vw - 2.5rem) / 34 * 6));
		width: fit-content;
		max-width: 100%;
		margin: 2.5rem auto 1.5rem;
	}
</style>
