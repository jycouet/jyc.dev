<script lang="ts">
	import '../app.css'
	import posthog from 'posthog-js'
	import { onMount } from 'svelte'

	import { PUBLIC_POSTHOG_KEY } from '$app/env/public'
	import { onNavigate } from '$app/navigation'
	import { page } from '$app/state'

	import fav from '#lib/assets/favicon.svg'
	import { loadClient, profileUrl } from '#lib/client.svelte.ts'
	import Keys from '#lib/Keys.svelte'
	import Logo from '#lib/Logo.svelte'
	import Prefs from '#lib/Prefs.svelte'
	import { route } from '#lib/ROUTES.ts'
	import { SITE_URL } from '#lib/site.ts'

	let { children } = $props()

	const nav = [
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
	<!-- written by `pnpm logo` -->
	<meta property="og:image" content="{SITE_URL}/og.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="JYC.DEV, The JYC Protocol" />
	<meta name="twitter:card" content="summary_large_image" />
	<link rel="alternate" type="application/rss+xml" title="jyc.dev" href={route('GET /rss.xml')} />
</svelte:head>

<header>
	<nav>
		<a class="home" href={route('/')} aria-current={isCurrent('/') ? 'page' : undefined}
			><Logo label="jyc.dev, home" /></a
		>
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
	<pre class="pagefoot"><span>jyc.dev</span><span>Personal</span><span>[Page 1]</span></pre>
	<p>
		<a href={profileUrl('jyc.dev')}>atmosphere</a> · code:
		<a href="https://github.com/jycouet">github</a>
		/ <a href="https://tangled.org/jyc.dev">tangled</a> ·
		<a href="https://blento.app/jyc.dev">blento</a> ·
		<a href={route('GET /rss.xml')}>rss</a> ·
		<a href={route('/jyslexic')}>jyslexic</a> · press <kbd>?</kbd>
	</p>
</footer>

<Keys />

<style>
	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 2ch;
		flex-wrap: wrap;
	}
	nav {
		display: flex;
		align-items: center;
		gap: 2ch;
	}
	/* the mark is the way home: no '>' marker, a nudge on hover instead */
	.home {
		height: 1.6em;
		margin-right: 1ch;
	}
	.home:hover {
		opacity: 0.8;
	}
	nav a.home[aria-current='page']::before {
		content: none;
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
		justify-content: space-between;
		border-top: 1px dashed var(--rule);
		padding-top: 1rem;
		margin-bottom: 0.5rem;
	}
	footer a,
	footer a:visited {
		color: var(--quiet);
	}
</style>
