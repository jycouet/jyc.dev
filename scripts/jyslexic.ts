// Builds jyslexic, a fork of OpenDyslexic Mono: fonts/jyslexic/source.otf -> src/lib/fonts/jyslexic.woff2
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import opentype from 'opentype.js'
import wawoff2 from 'wawoff2'

const { parse } = opentype
const { compress } = wawoff2

const SOURCE = 'fonts/jyslexic/source.otf'
const OUT = 'src/lib/fonts/jyslexic.woff2'

const bytes = readFileSync(SOURCE)
const font = parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))

// both licenses require a new name on a modified font; copyright and license notices stay as they are
const names = {
	fontFamily: 'jyslexic',
	fullName: 'jyslexic',
	postScriptName: 'jyslexic-Regular',
	uniqueID: 'jyslexic-Regular',
	version: 'Version 0.1',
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
