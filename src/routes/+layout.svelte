<script lang="ts">
	import '../app.css'
	import posthog from 'posthog-js'
	import { onMount } from 'svelte'

	import { PUBLIC_POSTHOG_KEY } from '$app/env/public'
	import { onNavigate } from '$app/navigation'
	import { page } from '$app/state'

	import fav from '#lib/assets/favicon.svg'
	import Keys from '#lib/Keys.svelte'
	import { route } from '#lib/ROUTES.ts'
	import { toggleTheme } from '#lib/theme.ts'

	let { children } = $props()

	onMount(() => {
		if (PUBLIC_POSTHOG_KEY) {
			posthog.init(PUBLIC_POSTHOG_KEY, {
				api_host: `${page.url.origin}/posthog`,
				ui_host: 'https://eu.posthog.com',
			})
		}
		console.info(
			'%chello curious dev 👋%c\npress ? on the page, the source is on github.com/jycouet/jyc.dev',
			'font-size:1.4em;font-weight:bold',
			'',
		)
	})

	onNavigate((navigation) => {
		if (!document.startViewTransition) return
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve()
				await navigation.complete
			})
		})
	})
</script>

<svelte:head>
	<link rel="icon" href={fav} />
	<link rel="alternate" type="application/rss+xml" title="jyc.dev" href={route('GET /rss.xml')} />
</svelte:head>

<header>
	<a href={route('/')} class="home">jyc.dev</a>
	<nav>
		<a href={route('/blog')}>blog</a>
		<a href={route('/projects')}>projects</a>
		<button class="link" onclick={toggleTheme} title="light / dark (t)">theme</button>
	</nav>
</header>

<main>
	{@render children()}
</main>

<footer>
	<hr />
	<small>
		<a href="https://bsky.app/profile/jyc.dev">bluesky</a> ·
		<a href="https://github.com/jycouet">github</a> ·
		<a href="https://blento.app/jyc.dev">blento</a> ·
		<a href={route('GET /rss.xml')}>rss</a> · press <kbd>?</kbd>
	</small>
</footer>

<Keys />

<style>
	header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
	}
	.home {
		font-weight: bold;
		color: var(--fg);
		text-decoration: none;
	}
	nav {
		display: flex;
		gap: 1rem;
	}
	nav a:visited {
		color: var(--link);
	}
</style>
