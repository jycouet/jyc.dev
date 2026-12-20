import { error, redirect } from '@sveltejs/kit'

import { read } from '$app/server'

import propBoldTtf from '#lib/fonts/jyslexic-bold.ttf'
import propBoldWoff2 from '#lib/fonts/jyslexic-bold.woff2'
import monoBoldTtf from '#lib/fonts/jyslexic-mono-bold.ttf'
import monoBoldWoff2 from '#lib/fonts/jyslexic-mono-bold.woff2'
import monoTtf from '#lib/fonts/jyslexic-mono.ttf'
import monoWoff2 from '#lib/fonts/jyslexic-mono.woff2'
import propTtf from '#lib/fonts/jyslexic.ttf'
import propWoff2 from '#lib/fonts/jyslexic.woff2'
import { route } from '#lib/ROUTES.ts'

// not static/: adapter-node serves it before any hook, so no CORS header for other sites
export const prerender = false

const FILES: Record<string, { asset: string; type: string }> = {
	'jyslexic-mono.woff2': { asset: monoWoff2, type: 'font/woff2' },
	'jyslexic-mono.ttf': { asset: monoTtf, type: 'font/ttf' },
	'jyslexic.woff2': { asset: propWoff2, type: 'font/woff2' },
	'jyslexic.ttf': { asset: propTtf, type: 'font/ttf' },
	'jyslexic-mono-bold.woff2': { asset: monoBoldWoff2, type: 'font/woff2' },
	'jyslexic-mono-bold.ttf': { asset: monoBoldTtf, type: 'font/ttf' },
	'jyslexic-bold.woff2': { asset: propBoldWoff2, type: 'font/woff2' },
	'jyslexic-bold.ttf': { asset: propBoldTtf, type: 'font/ttf' },
}

// the unhinted otf was the desktop file before the hinted ttf
const MOVED: Record<string, string> = {
	'jyslexic-mono.otf': 'jyslexic-mono.ttf',
	'jyslexic.otf': 'jyslexic.ttf',
}

export const GET = ({ params }) => {
	const moved = MOVED[params.file]
	if (moved) redirect(301, route('GET /fonts/[file]', { file: moved }))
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
