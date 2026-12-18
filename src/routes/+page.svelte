<script lang="ts">
	import PostList from '#lib/PostList.svelte'
	import { route } from '#lib/ROUTES.ts'

	let { data } = $props()
</script>

<svelte:head>
	<title>jyc.dev</title>
	<meta name="description" content="Jean-Yves Couet, Svelte maintainer. Blog and projects." />
</svelte:head>

<h1>Salut, I'm JYC.</h1>
<p>
	I maintain <a href="https://github.com/sveltejs/cli">sv</a>, the Svelte CLI, I'm deep in
	<a href="https://remult.dev">Remult</a>, and I build small things on the
	<a href="https://atproto.com">atmosphere</a>.
</p>
<p>
	Here you'll find <a href={route('/blog')}>what I write</a> and
	<a href={route('/projects')}>what I build</a>. That's it. Or is it?
</p>

<h2>Latest</h2>
<PostList posts={data.posts} />
<p><a href={route('/blog')}>all posts</a></p>
