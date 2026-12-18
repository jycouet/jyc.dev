// Writes the favicon and the share image from the vector wordmark in src/lib/logo.ts
import { readFileSync, writeFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
import opentype from 'opentype.js'

import { logo, type Shadow } from '../src/lib/logo.ts'

const FAVICON = 'src/lib/assets/favicon.svg'
const SHARE = 'static/og.png'
const TOUCH = 'static/apple-touch-icon.png'

// nuit, the phase the logo pops most on; keep in step with app.css
const NUIT = {
	ground: '#0d0e10',
	ink: '#e8e5dd',
	quiet: '#9a968c',
	rule: '#2c2d30',
	l: ['#ff7a5c', '#93b1ff', '#7fd49a', '#ff8fcf', '#ffc45c', '#b99bff', '#e8e5dd'],
}
const JOUR_L1 = '#c1381e'

const paths = (word: string, shadow: Shadow, color: (i: number) => string) => {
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

// favicon: the J alone, one thick shadow line (two blur at 16px), dark-tab colour from the system
const j = paths('J', 'solid', () => 'var(--c)')
const [jx, jy] = j.viewBox.split(' ').map(Number)
const side = Math.max(j.w, j.h)
const square = `${jx - (side - j.w) / 2} ${jy - (side - j.h) / 2} ${side} ${side}`
writeFileSync(
	FAVICON,
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${square}"><style>svg{--c:${JOUR_L1}}@media (prefers-color-scheme: dark){svg{--c:${NUIT.l[0]}}}</style>${j.body}</svg>\n`,
)

// home screen icon: iOS fills transparency with black and rounds the corners itself, so a full square
const big = paths('J', 'double', () => NUIT.l[0])
const inner = 112
const touch = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
<rect width="180" height="180" fill="${NUIT.ground}"/>
<g transform="translate(${(180 - (inner * big.w) / big.h) / 2} ${(180 - inner) / 2}) scale(${inner / big.h})">${big.body}</g>
</svg>`
writeFileSync(TOUCH, new Resvg(touch).render().asPng())

const load = (file: string) => {
	const bytes = readFileSync(`node_modules/@fontsource/monaspace-neon/files/${file}`)
	return opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))
}
const bold = load('monaspace-neon-latin-700-normal.woff')
const regular = load('monaspace-neon-latin-400-normal.woff')

// text as outlines: the rasteriser then needs no font
const text = (font: typeof bold, s: string, size: number, y: number, fill: string) => {
	const x = (1200 - font.getAdvanceWidth(s, size)) / 2
	return `<path d="${font.getPath(s, x, y, size).toPathData(2)}" fill="${fill}"/>`
}

const word = paths('JYC.DEV', 'double', (i) => NUIT.l[i])
const width = 940
const scale = width / word.w
const top = 195
const share = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${NUIT.ground}"/>
${text(regular, 'Independent Submission', 22, 115, NUIT.quiet)}
<g transform="translate(${(1200 - width) / 2} ${top}) scale(${scale})">${word.body}</g>
<line x1="130" x2="1070" y1="${top + word.h * scale + 50}" y2="${top + word.h * scale + 50}" stroke="${NUIT.rule}" stroke-width="2" stroke-dasharray="8 8"/>
${text(bold, 'The JYC Protocol', 46, top + word.h * scale + 120, NUIT.ink)}
${text(regular, 'Svelte maintainer, Remult nerd, citizen of the atmosphere', 24, top + word.h * scale + 165, NUIT.quiet)}
</svg>`
writeFileSync(SHARE, new Resvg(share).render().asPng())

console.info(`${FAVICON}, ${TOUCH}, ${SHARE}`)
