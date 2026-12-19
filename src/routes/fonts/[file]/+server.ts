import { error } from '@sveltejs/kit'

import { read } from '$app/server'

import monoOtf from '#lib/fonts/jyslexic-mono.otf'
import monoWoff2 from '#lib/fonts/jyslexic-mono.woff2'
import propOtf from '#lib/fonts/jyslexic.otf'
import propWoff2 from '#lib/fonts/jyslexic.woff2'

// not static/: adapter-node serves it before any hook, so no CORS header for other sites
export const prerender = false

const FILES: Record<string, { asset: string; type: string }> = {
	'jyslexic-mono.woff2': { asset: monoWoff2, type: 'font/woff2' },
	'jyslexic-mono.otf': { asset: monoOtf, type: 'font/otf' },
	'jyslexic.woff2': { asset: propWoff2, type: 'font/woff2' },
	'jyslexic.otf': { asset: propOtf, type: 'font/otf' },
}

export const GET = ({ params }) => {
	const file = FILES[params.file]
	if (!file) error(404)
	return new Response(read(file.asset).body, {
		headers: {
			'content-type': file.type,
			'access-control-allow-origin': '*',
			// stable names, so a day: a new version reaches other sites by tomorrow
			'cache-control': 'public, max-age=86400',
		},
	})
}
