// Builds jyslexic, a fork of OpenDyslexic Mono: fonts/jyslexic/source.otf -> src/lib/fonts/jyslexic.woff2
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import opentype from 'opentype.js'
import wawoff2 from 'wawoff2'

const { parse } = opentype
const { compress } = wawoff2

const SOURCE = 'fonts/jyslexic/source.otf'
const OUT = 'src/lib/fonts/jyslexic.woff2'

/** Source cell width, font units. */
const SOURCE_CELL = 732
/** Monaspace Neon's cell (0.62em), so switching fonts keeps every column in place. */
const CELL = 620
/** Widest ink allowed in a cell, wider glyphs (m, w, M, W, @) get narrowed. */
const MAX_INK = 580
/** Height of the weighted foot under each letter and under each descender. */
const FOOT = 150
/** The foot keeps this share of its height: still weighted, less heavy. */
const FOOT_KEEP = 0.72
/** Above this, outlines are untouched. */
const FOOT_TOP = 550

const bytes = readFileSync(SOURCE)
const font = parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))

// squeeze [floor, floor+FOOT] and stretch the rest up to top, so only the foot gets thinner
const squeeze = (y: number, floor: number, top: number) => {
	if (y < floor || y > top) return y
	const foot = floor + FOOT
	return y <= foot
		? floor + (y - floor) * FOOT_KEEP
		: floor + FOOT * FOOT_KEEP + ((y - foot) * (top - floor - FOOT * FOOT_KEEP)) / (top - foot)
}

for (let i = 0; i < font.numGlyphs; i++) {
	const glyph = font.glyphs.get(i)
	const cells = Math.round(glyph.advanceWidth / SOURCE_CELL)
	const commands = glyph.path.commands
	// combining marks have no cell, they follow the base glyph's new center
	if (cells === 0) {
		for (const c of commands)
			for (const k of ['x', 'x1', 'x2'] as const) if (k in c) c[k]! -= (SOURCE_CELL - CELL) / 2
	} else {
		const yMin = glyph.getBoundingBox().y1
		const footY = (y: number) =>
			y >= 0 ? squeeze(y, 0, FOOT_TOP) : yMin < -FOOT ? squeeze(y, yMin, 0) : y
		for (const c of commands)
			for (const k of ['y', 'y1', 'y2'] as const) if (k in c) c[k] = footY(c[k]!)

		const { x1, x2 } = glyph.path.getBoundingBox()
		const ink = x2 - x1
		const scale = Math.min(1, (MAX_INK * cells) / ink)
		const left = (CELL * cells - ink * scale) / 2
		if (commands.length)
			for (const c of commands)
				for (const k of ['x', 'x1', 'x2'] as const) if (k in c) c[k] = left + (c[k]! - x1) * scale
		glyph.advanceWidth = CELL * cells
	}
	for (const c of commands)
		for (const k of ['x', 'y', 'x1', 'y1', 'x2', 'y2'] as const) if (k in c) c[k] = Math.round(c[k]!)
	glyph.leftSideBearing = commands.length ? glyph.path.getBoundingBox().x1 : 0
}

// both licenses require a new name on a modified font; copyright and license notices stay as they are
const names = {
	fontFamily: 'jyslexic',
	fullName: 'jyslexic',
	postScriptName: 'jyslexic-Regular',
	uniqueID: 'jyslexic-Regular',
	version: 'Version 0.2',
	description: 'jyslexic, a fork of OpenDyslexic Mono by Abelardo Gonzalez, for jyc.dev',
}
for (const platform of ['windows', 'macintosh'] as const) {
	const table = font.names[platform]
	if (!table) continue
	for (const [key, value] of Object.entries(names)) table[key] = { en: value }
}

const otf = new Uint8Array(font.toArrayBuffer())
mkdirSync(dirname(OUT), { recursive: true })
writeFileSync(OUT, await compress(otf))

// the specimen page lists every mapped character
const chars = new Set<number>()
for (let i = 0; i < font.numGlyphs; i++) {
	for (const u of font.glyphs.get(i).unicodes) if (u > 32) chars.add(u)
}
const list = [...chars].sort((a, b) => a - b)
writeFileSync(OUT.replace('.woff2', '.chars.json'), JSON.stringify(list) + '\n')
console.info(`${OUT}: ${font.numGlyphs} glyphs, ${list.length} characters`)
