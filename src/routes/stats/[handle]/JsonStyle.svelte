<script lang="ts">
	let {
		key,
		value,
		comment = undefined,
	}: {
		key: string
		value: string | number
		comment?: string
	} = $props()
</script>

<div class="ml-4 text-sm">
	{#if comment}<span class="ml-1 font-extralight text-neutral-500">// {@html comment}</span>{/if}
	<div>
		<span class="text-gray-600">"</span><span class="text-gray-400">{key}</span><span
			class="text-gray-600">"</span
		>:
		<span class="text-gray-600">"</span
		>{#if typeof value === 'string' && value.startsWith('https://')}<a
				class="link link-info"
				href={value}
				target="_blank">{value.replace('https://', '')}</a
			>{:else}<span class="font-mono text-secondary">{value}</span>{/if}<span class="text-gray-600"
			>"</span
		>
	</div>
</div>

<!-- <a class='link link-info' href='https://bsky.app/profile/jay.bsky.team/post/3lb6fa7sjzc2p' target='_blank'>source</a> -->
