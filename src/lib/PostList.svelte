<script lang="ts">
	import { route } from '#lib/ROUTES.ts'

	let { posts }: { posts: { slug: string; title: string; date: string }[] } = $props()
</script>

<ul class="plain">
	{#each posts as post (post.slug)}
		<li>
			<small class="tabular">{post.date}</small>
			<a href={route('/blog/[slug]', { slug: post.slug })}>{post.title}</a>
		</li>
	{/each}
</ul>

<style>
	li {
		display: flex;
		align-items: baseline;
		gap: 1rem;
		padding: 0.2rem 0;
	}
	small {
		flex: none;
	}
</style>
