// Share images (1200x630), drawn as SVG with text as outlines so the rasteriser needs no font
import { readFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
import opentype from 'opentype.js'
import wawoff2 from 'wawoff2'

import { logo, type Shadow } from '../logo.ts'
import { monthYear, rfc } from '../site.ts'

const REGEX_EMPTY_PARENS = /\(\s*\)/g
const REGEX_SPACES = /\s+/g

export const W = 1200
export const H = 630

// nuit, the phase the logo pops most on; keep in step with app.css
export const NUIT = {
	ground: '#0d0e10',
	ink: '#e8e5dd',
	quiet: '#9a968c',
	rule: '#2c2d30',
	l: ['#ff7a5c', '#93b1ff', '#7fd49a', '#ff8fcf', '#ffc45c', '#b99bff', '#e8e5dd'],
}

type Font = ReturnType<typeof opentype.parse>

const parse = (bytes: Uint8Array<ArrayBuffer>): Font =>
	opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))
const load = (file: string) =>
	parse(readFileSync(`node_modules/@fontsource/monaspace-neon/files/${file}`))
export const bold = load('monaspace-neon-latin-700-normal.woff')
export const regular = load('monaspace-neon-latin-400-normal.woff')
// opentype.js reads no woff2
const ours = async (file: string) =>
	parse(await wawoff2.decompress(readFileSync(`src/lib/fonts/${file}`)))

/** The wordmark as SVG paths, with its size in logo units. */
export const wordmark = (word: string, shadow: Shadow, color: (i: number) => string) => {
	const mark = logo(word, shadow)
	const body = mark.glyphs
		.map(
			(g, i) =>
				`<path d="${g.block}" fill="${color(i)}"/><path d="${g.line}" fill="none" stroke="${color(i)}" stroke-width="${g.strokeWidth}"/>`,
		)
		.join('')
	const [, , w, h] = mark.viewBox.split(' ').map(Number)
	return { body, viewBox: mark.viewBox, w, h }
}

type Align = 'left' | 'center' | 'right'

/** One line of text as a path; x is its left, centre or right edge. */
export const text = (
	font: Font,
	s: string,
	size: number,
	x: number,
	y: number,
	fill: string,
	align: Align = 'left',
) => {
	const w = font.getAdvanceWidth(s, size)
	const left = align === 'left' ? x : align === 'center' ? x - w / 2 : x - w
	return `<path d="${font.getPath(s, left, y, size).toPathData(2)}" fill="${fill}"/>`
}

// Monaspace has no emoji: drop what it cannot draw, and the "()" left around it
const drawable = (font: Font, s: string) =>
	[...s]
		.filter((c) => font.hasChar(c))
		.join('')
		.replace(REGEX_EMPTY_PARENS, '')
		.replace(REGEX_SPACES, ' ')
		.trim()

/** Greedy word wrap; the last kept line ends in an ellipsis when text is left over. */
const wrap = (font: Font, s: string, size: number, width: number, max: number) => {
	const lines: string[] = []
	for (const word of s.split(' ')) {
		const last = lines.at(-1)
		if (last !== undefined && font.getAdvanceWidth(`${last} ${word}`, size) <= width)
			lines[lines.length - 1] = `${last} ${word}`
		else lines.push(word)
	}
	if (lines.length <= max) return lines
	const kept = lines.slice(0, max)
	while (font.getAdvanceWidth(`${kept[max - 1]}…`, size) > width)
		kept[max - 1] = kept[max - 1].split(' ').slice(0, -1).join(' ')
	kept[max - 1] += '…'
	return kept
}

// a plain Uint8Array: a Buffer is not a Response body for TypeScript
export const png = (svg: string) => new Uint8Array(new Resvg(svg).render().asPng())

// One solid shadow keeps the J legible at tab and link-card sizes.
export const favicon = (color: string) => {
	const j = wordmark('J', 'solid', () => color)
	const [x, y] = j.viewBox.split(' ').map(Number)
	const side = Math.max(j.w, j.h)
	const viewBox = `${x - (side - j.w) / 2} ${y - (side - j.h) / 2} ${side} ${side}`
	return { body: j.body, viewBox }
}

/** The standard.site icon leaves room for the badge over its top left corner. */
export const publicationIcon = () => {
	const j = favicon(NUIT.l[0])
	return png(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
<rect width="512" height="512" fill="${NUIT.ground}"/>
<svg x="56" y="56" width="400" height="400" viewBox="${j.viewBox}">${j.body}</svg>
</svg>`)
}

type OgPost = {
	title: string
	description: string
	date: string
	number: number
	minutes: number
	tags: string[]
	draft?: boolean
}

const PAD = 80
const INNER = W - 2 * PAD

/** The RFC memo frame every cover shares: header, then body, then the wordmark over a dashed rule. */
const memo = (doc: string, date: string, body: string[], meta: string) => {
	const head = 24
	const mark = wordmark('JYC.DEV', 'double', (i) => NUIT.l[i])
	const markH = 52
	const foot = H - PAD
	return png(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${NUIT.ground}"/>
<rect width="${W}" height="10" fill="${NUIT.l[0]}"/>
${text(regular, 'Independent Submission', head, PAD, 80, NUIT.quiet)}
${text(regular, 'jyc.dev', head, W - PAD, 80, NUIT.quiet, 'right')}
${text(regular, doc, head, PAD, 116, NUIT.quiet)}
${text(regular, date, head, W - PAD, 116, NUIT.quiet, 'right')}
${body.join('\n')}
<line x1="${PAD}" x2="${W - PAD}" y1="${foot - markH - 34}" y2="${foot - markH - 34}" stroke="${NUIT.rule}" stroke-width="2" stroke-dasharray="8 8"/>
<g transform="translate(${PAD} ${foot - markH}) scale(${markH / mark.h})">${mark.body}</g>
${text(regular, meta, head, W - PAD, foot - 14, NUIT.quiet, 'right')}
</svg>`)
}

/** A post as an RFC memo cover: title, abstract. */
export const postOg = (post: OgPost) => {
	// the title shrinks before it takes a fourth line
	const title = drawable(bold, post.title)
	const size = [64, 56, 48].find((s) => wrap(bold, title, s, INNER, 9).length <= 2) ?? 48
	const titleLines = wrap(bold, title, size, INNER, 3)
	let y = 180 + size
	const titleSvg = titleLines.map((line, i) =>
		text(bold, line, size, PAD, y + i * size * 1.2, NUIT.ink),
	)
	y += (titleLines.length - 1) * size * 1.2 + 56

	// title and abstract share 4 lines above the rule
	const abstractLines = wrap(
		regular,
		drawable(regular, post.description),
		28,
		INNER,
		4 - titleLines.length,
	)
	const abstractSvg = abstractLines.map((line, i) =>
		text(regular, line, 28, PAD, y + i * 40, NUIT.quiet),
	)

	return memo(
		`${post.draft ? 'Internet-Draft' : 'Request for Comments'}: ${rfc(post.number)}`,
		monthYear(post.date),
		[...titleSvg, ...abstractSvg],
		[`${post.minutes} min read`, ...post.tags.slice(0, 2)].join(' · '),
	)
}

const LOOK_ALIKES = ['b d p q', 'rn m', 'i l 1 I |', '0 2 3 6 7 9']

/** The jyslexic page cover, set in the fonts themselves. */
export const jyslexicOg = async (date: string) => {
	const mono = await ours('jyslexic-mono.woff2')
	const prop = await ours('jyslexic.woff2')
	const size = 42
	let x = PAD
	const pairs = LOOK_ALIKES.map((s, i) => {
		const svg = text(mono, s, size, x, 410, NUIT.l[i + 1])
		x += mono.getAdvanceWidth(s, size) + 40
		return svg
	})
	return memo(
		'STD: 0002',
		date,
		[
			text(mono, 'jyslexic', 112, PAD, 252, NUIT.ink),
			text(prop, 'reading fonts for jyc.dev, forked from OpenDyslexic', 32, PAD, 316, NUIT.quiet),
			...pairs,
		],
		'jyslexic Mono · jyslexic',
	)
}
