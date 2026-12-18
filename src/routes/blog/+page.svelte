<script lang="ts">
	import PostList from '#lib/PostList.svelte'

	let { data } = $props()
</script>

<svelte:head>
	<title>blog · jyc.dev</title>
	<meta name="description" content="Posts by Jean-Yves Couet, also on the atmosphere." />
</svelte:head>

<h1>Blog</h1>
<p class="muted">
	Each post is also a <a href="https://standard.site">standard.site</a> record on my PDS. Reactions come
	from Bluesky.
</p>
<PostList posts={data.posts} />
