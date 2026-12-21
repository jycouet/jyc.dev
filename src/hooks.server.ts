import { redirect } from '@sveltejs/kit'
import { sequence, type Handle } from '@sveltejs/kit/hooks'

import { handleProxies } from '@kitql/handles'

const REGEX_STATS = /^\/(stats|at)(\/|$)/
const REGEX_OLD_BLOG = /^\/blog\/\d{4}-\d{2}-\d{2}-(.+)$/
const REGEX_WHTWND = /^\/blog\/[^/]+\/[^/]+\/com\.whtwnd\.blog\.entry\/([^/]+)/

// WhiteWind rkey to the slug of its rewrite
const WHTWND: Record<string, string> = {
	'3l7vragd34a26': 'bsky-it-just-clicked',
	'3l7xtu3zdl525': 'atproto-cheat-sheet',
	'3l7xwx4gzcf25': 'a-story-about-testing',
	'3lacpu7klsv2a': 'jyc-saved-posts',
	'3lb5tzn76uh22': 'exploring-bluesky-numbers',
	'3m3jz5gh6ve2m': 'cool-tools',
}

// fetch already decoded the body: forwarding these headers would make the browser decode it again
const tweakResponseHeaders = (headers: Headers) => {
	headers.delete('content-encoding')
	headers.delete('content-length')
	return headers
}

export const handleRedirects: Handle = async ({ event, resolve }) => {
	const { pathname } = event.url

	if (REGEX_STATS.test(pathname)) {
		// `search` only here: reading it on a prerendered page throws
		redirect(
			301,
			`https://skyzoo.blue${pathname.replace(REGEX_STATS, '/stats$2')}${event.url.search}`,
			{ external: ['https://skyzoo.blue'] },
		)
	}
	if (pathname === '/card' || pathname.startsWith('/card/')) {
		redirect(301, 'https://blento.app/jyc.dev', { external: ['https://blento.app'] })
	}
	if (pathname === '/thumb-meta' || pathname.startsWith('/thumb-meta/')) {
		redirect(301, '/')
	}
	if (pathname === '/blog/nobody-should-have-to-care') {
		redirect(301, '/blog/atproto-a-la-carte')
	}
	const old = pathname.match(REGEX_OLD_BLOG)
	if (old) redirect(301, `/blog/${old[1]}`)
	const whtwnd = pathname.match(REGEX_WHTWND)
	if (whtwnd) redirect(301, WHTWND[whtwnd[1]] ? `/blog/${WHTWND[whtwnd[1]]}` : '/blog')

	return resolve(event)
}

export const handle = sequence(
	handleRedirects,
	handleProxies([
		['/posthog/static', { to: 'https://eu-assets.i.posthog.com/static', tweakResponseHeaders }],
		['/posthog', { to: 'https://eu.i.posthog.com', tweakResponseHeaders }],
	]),
)
