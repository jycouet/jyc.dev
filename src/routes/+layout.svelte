<script lang="ts">
	import '../app.css'
	import posthog from 'posthog-js'
	import { onMount } from 'svelte'

	import { PUBLIC_POSTHOG_KEY } from '$app/env/public'
	import { onNavigate } from '$app/navigation'
	import { page } from '$app/state'

	import fav from '#lib/assets/favicon.svg'
	import { loadClient, profileUrl } from '#lib/client.svelte.ts'
	import Clients from '#lib/Clients.svelte'
	import jyslexic from '#lib/fonts/jyslexic-mono.woff2?url'
	import Keys from '#lib/Keys.svelte'
	import Prefs from '#lib/Prefs.svelte'
	import { route } from '#lib/ROUTES.ts'
	import { SITE_URL } from '#lib/site.ts'

	let { children } = $props()

	const nav = [
		{ href: route('/'), label: 'jyc' },
		{ href: route('/blog'), label: 'blog' },
		{ href: route('/projects'), label: 'projects' },
	]

	const isCurrent = (href: string) =>
		href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href)

	onMount(() => {
		loadClient()
		if (PUBLIC_POSTHOG_KEY) {
			posthog.init(PUBLIC_POSTHOG_KEY, {
				api_host: `${page.url.origin}/posthog`,
				ui_host: 'https://eu.posthog.com',
			})
		}
		console.info(
			[
				'+------------------------------------------+',
				'|  hello curious dev, welcome to the memo  |',
				'|  press ? on the page, more is hidden     |',
				'|  source: github.com/jycouet/jyc.dev      |',
				'+------------------------------------------+',
			].join('\n'),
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
	<link rel="icon" href={fav} type="image/svg+xml" />
	<!-- the default reading font: fetched with the html, not after the css -->
	<link rel="preload" href={jyslexic} as="font" type="font/woff2" crossorigin="anonymous" />
	<!-- written by `pnpm logo` -->
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta property="og:image" content="{SITE_URL}{page.data.og?.src ?? '/og.png'}" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={page.data.og?.alt ?? 'JYC.DEV, The JYC Protocol'} />
	<meta name="twitter:card" content="summary_large_image" />
	<link rel="alternate" type="application/rss+xml" title="jyc.dev" href={route('GET /rss.xml')} />
</svelte:head>

<header>
	<nav>
		{#each nav as item (item.href)}
			<a href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</a>
		{/each}
	</nav>
	<Prefs />
</header>

<main>
	{@render children()}
</main>

<footer>
	<pre class="pagefoot"><a href={route('/')}>jyc.dev</a><span>Personal</span><span
			>press <kbd>?</kbd></span
		></pre>
	<p class="links">
		<span><a href={profileUrl('jyc.dev')}>atmosphere</a><Clients compact /></span>
		<span>
			<a href={route('/jyslexic')}>jyslexic</a> ·
			<a href="https://github.com/jycouet">github</a>
			/ <a href="https://tangled.org/jyc.dev">tangled</a> ·
			<a href="https://blento.app/jyc.dev">blento</a>
		</span>
	</p>
</footer>

<Keys />

<style>
	header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 2ch;
	}
	nav {
		display: flex;
		gap: 2ch;
	}
	@media (max-width: 600px) {
		header {
			font-size: clamp(0.94em, 3.55vw, 1em);
		}
		header,
		nav {
			gap: 1ch;
		}
	}
	nav a:first-child {
		font-weight: 700;
	}
	nav a,
	nav a:visited {
		color: var(--ink);
		text-decoration: none;
	}
	nav a:hover {
		text-decoration: underline;
	}
	nav a[aria-current='page']::before {
		content: '>';
		color: var(--l1);
	}
	footer {
		margin-top: 4rem;
		color: var(--quiet);
	}
	.pagefoot {
		display: flex;
		flex-wrap: wrap;
		column-gap: 1ch;
		justify-content: space-between;
		border-top: 1px dashed var(--rule);
		padding-top: 1rem;
		margin-bottom: 0.5rem;
	}
	.links {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 0 2ch;
	}
	footer a,
	footer a:visited {
		color: var(--quiet);
	}
</style>
