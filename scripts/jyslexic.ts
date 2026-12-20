// Builds jyslexic Mono and jyslexic, forks of OpenDyslexic Mono and OpenDyslexic: fonts/jyslexic/*.otf -> src/lib/fonts/*.woff2 + *.otf
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import opentype, { type Command, type Font } from 'opentype.js'
import wawoff2 from 'wawoff2'

const { parse } = opentype
const { compress } = wawoff2

const VERSION = '0.6'
const DIR = 'src/lib/fonts'

/** Source cell width, font units. */
const SOURCE_CELL = 732
/** The source (0.732em) reads too airy, 0.676em read cramped. */
const CELL = 704
/** Taken off each side of a proportional glyph: OpenDyslexic gives 73 units, too airy. */
const TRIM = 16
/** Widest ink allowed in a cell, wider glyphs (m, w, M, W, @) get narrowed. */
const MAX_INK = CELL - 40
/** Height of the weighted foot when it cannot be measured, and under descenders. */
const FOOT = 150
/** The foot keeps this share of its height: still weighted, less heavy. */
const FOOT_KEEP = 0.72
/** Highest a foot may end once squeezed, so tall ones (0, O, D) stay close to the rest. */
const FOOT_MAX = 116
/** Above this, outlines are untouched. */
const FOOT_TOP = 550

// squeeze [floor, floor+foot] into [floor, floor+kept] and stretch the rest up to top
const squeeze = (y: number, floor: number, top: number, foot: number, kept: number) => {
	if (y < floor || y > top) return y
	return y <= floor + foot
		? floor + ((y - floor) * kept) / foot
		: floor + kept + ((y - floor - foot) * (top - floor - kept)) / (top - floor - foot)
}

type Point = { x: number; y: number }

// top of the stroke sitting on the baseline at x, from the flattened outline (CFF: lines and cubics)
const footAt = (commands: Command[], x: number) => {
	const ys: number[] = []
	let start: Point = { x: 0, y: 0 }
	let prev = start
	const to = (b: Point) => {
		if (prev.x <= x !== b.x <= x) ys.push(prev.y + ((x - prev.x) * (b.y - prev.y)) / (b.x - prev.x))
		prev = b
	}
	for (const c of commands) {
		if (c.type === 'M') start = prev = { x: c.x!, y: c.y! }
		else if (c.type === 'Z') to(start)
		else if (c.type === 'C') {
			const p0 = prev
			for (let t = 1; t <= 16; t++) {
				const s = t / 16
				const u = 1 - s
				const bez = (a: number, b: number, c2: number, d: number) =>
					u * u * u * a + 3 * u * u * s * b + 3 * u * s * s * c2 + s * s * s * d
				to({ x: bez(p0.x, c.x1!, c.x2!, c.x!), y: bez(p0.y, c.y1!, c.y2!, c.y!) })
			}
		} else to({ x: c.x!, y: c.y! })
	}
	ys.sort((a, b) => a - b)
	// a stroke from the baseline, thick like a foot rather than tall like a stem
	return ys.length >= 2 && ys[0] <= 20 && ys[1] >= 90 && ys[1] <= 220 ? ys[1] : FOOT
}

/** Slab serifs, [x1, x2, y1, y2] with x from the cell center: a bare stem leaves the cell half empty. */
const SERIFS: Record<string, [number, number, number, number][]> = {
	I: [
		[-160, 160, 646, 729],
		[-160, 160, 0, 105],
	],
	J: [[-140, 159, 646, 729]],
	i: [
		[-170, 0, 477, 547],
		[-160, 160, 0, 105],
	],
	ı: [
		[-170, 0, 477, 547],
		[-160, 160, 0, 105],
	],
	j: [[-190, 0, 477, 547]],
	ȷ: [[-190, 0, 477, 547]],
}
/** Moves the whole glyph left: j's stem sat right of center, its hook still fits the cell. */
const SHIFT: Record<string, number> = { j: -100, ȷ: -100 }
/** Corner radius of a serif, soft like the rest of the font. */
const SERIF_R = 22
/** The proportional serifs, x from the ink center: narrower than the mono's, there is no cell to fill. */
const PROP_SERIFS: Record<string, [number, number, number, number][]> = {
	I: [
		[-120, 120, 646, 729],
		[-120, 120, 0, 105],
	],
	i: [
		[-130, 0, 477, 547],
		[-120, 120, 0, 105],
	],
	ı: [
		[-130, 0, 477, 547],
		[-120, 120, 0, 105],
	],
}
/** Extra right side, font units: r's arm nearly met the next stem, rn read as m. */
const AIR: Record<string, number> = { r: 70 }

const baseOf = (unicode?: number) =>
	unicode ? String.fromCodePoint(unicode).normalize('NFD')[0] : ''

// signed area of the on-curve polygon: positive when the outline runs counter-clockwise
const area = (commands: Command[]) => {
	let sum = 0
	let start: Command | undefined
	let prev: Command | undefined
	for (const c of commands) {
		if (c.type === 'M') start = prev = c
		else if (c.type === 'Z' && start && prev) sum += prev.x! * start.y! - start.x! * prev.y!
		else if (prev) {
			sum += prev.x! * c.y! - c.x! * prev.y!
			prev = c
		}
	}
	return sum
}

// rounded rectangle running the same way as the glyph, so the fill adds up instead of cutting a hole
const bar = ([x1, x2, y1, y2]: [number, number, number, number], ccw: boolean): Command[] => {
	const r = SERIF_R
	const k = r * 0.45
	const corners: Point[][] = [
		[
			{ x: x2 - r, y: y1 },
			{ x: x2 - r + k, y: y1 },
			{ x: x2, y: y1 + r - k },
			{ x: x2, y: y1 + r },
		],
		[
			{ x: x2, y: y2 - r },
			{ x: x2, y: y2 - r + k },
			{ x: x2 - r + k, y: y2 },
			{ x: x2 - r, y: y2 },
		],
		[
			{ x: x1 + r, y: y2 },
			{ x: x1 + r - k, y: y2 },
			{ x: x1, y: y2 - r + k },
			{ x: x1, y: y2 - r },
		],
		[
			{ x: x1, y: y1 + r },
			{ x: x1, y: y1 + r - k },
			{ x: x1 + r - k, y: y1 },
			{ x: x1 + r, y: y1 },
		],
	]
	const ordered = ccw ? corners : corners.toReversed().map((c) => c.toReversed())
	const out: Command[] = [{ type: 'M', ...ordered[0][0] }]
	ordered.forEach(([, c1, c2, end], i) => {
		out.push({ type: 'C', x1: c1.x, y1: c1.y, x2: c2.x, y2: c2.y, x: end.x, y: end.y })
		out.push({ type: 'L', ...ordered[(i + 1) % ordered.length][0] })
	})
	out.push({ type: 'Z' })
	return out
}

const moveX = (commands: Command[], f: (x: number) => number) => {
	for (const c of commands) for (const k of ['x', 'x1', 'x2'] as const) if (k in c) c[k] = f(c[k]!)
}

// lighter weighted feet, the change both forks share
const feet = (commands: Command[], box: { x1: number; x2: number; y1: number }) => {
	const foot = footAt(commands, (box.x1 + box.x2) / 2)
	const kept = Math.min(foot * FOOT_KEEP, FOOT_MAX)
	const footY = (y: number) =>
		y >= 0
			? squeeze(y, 0, FOOT_TOP, foot, kept)
			: box.y1 < -FOOT
				? squeeze(y, box.y1, 0, FOOT, FOOT * FOOT_KEEP)
				: y
	for (const c of commands)
		for (const k of ['y', 'y1', 'y2'] as const) if (k in c) c[k] = footY(c[k]!)
}

const load = (path: string) => {
	const bytes = readFileSync(path)
	return {
		bytes,
		font: parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)),
	}
}

const mono = (font: Font) => {
	for (let i = 0; i < font.numGlyphs; i++) {
		const glyph = font.glyphs.get(i)
		const cells = Math.round(glyph.advanceWidth / SOURCE_CELL)
		const commands = glyph.path.commands
		// combining marks have no cell, they follow the base glyph's new center
		if (cells === 0) {
			moveX(commands, (x) => x - (SOURCE_CELL - CELL) / 2)
			continue
		}
		feet(commands, glyph.getBoundingBox())

		const { x1, x2 } = glyph.path.getBoundingBox()
		const ink = x2 - x1
		const scale = Math.min(1, (MAX_INK * cells) / ink)
		const base = baseOf(glyph.unicode)
		const left = (CELL * cells - ink * scale) / 2 + (SHIFT[base] ?? 0)
		if (commands.length) moveX(commands, (x) => left + (x - x1) * scale)
		glyph.advanceWidth = CELL * cells

		const bars = SERIFS[base]
		if (cells === 1 && bars) {
			const ccw = area(commands) > 0
			for (const [x1, x2, y1, y2] of bars)
				commands.push(...bar([x1 + CELL / 2, x2 + CELL / 2, y1, y2], ccw))
		}
	}
}

const proportional = (font: Font) => {
	for (let i = 0; i < font.numGlyphs; i++) {
		const glyph = font.glyphs.get(i)
		const commands = glyph.path.commands
		// a mark hangs back over its base, whose center is now TRIM closer
		if (glyph.advanceWidth === 0) {
			moveX(commands, (x) => x + TRIM)
			continue
		}
		const base = baseOf(glyph.unicode)
		const bars = PROP_SERIFS[base]
		if (commands.length) feet(commands, glyph.getBoundingBox())
		if (bars) {
			const { x1, x2 } = glyph.path.getBoundingBox()
			const ccw = area(commands) > 0
			for (const [bx1, bx2, y1, y2] of bars)
				commands.push(...bar([bx1 + (x1 + x2) / 2, bx2 + (x1 + x2) / 2, y1, y2], ccw))
			// the serifs widen the ink: sides back to the trimmed width
			const box = glyph.path.getBoundingBox()
			const side = (glyph.advanceWidth - (x2 - x1)) / 2 - TRIM
			moveX(commands, (x) => x - box.x1 + side)
			glyph.advanceWidth = box.x2 - box.x1 + 2 * side
		} else {
			if (commands.length) moveX(commands, (x) => x - TRIM)
			glyph.advanceWidth = Math.max(0, glyph.advanceWidth - 2 * TRIM)
		}
		glyph.advanceWidth += AIR[base] ?? 0
	}
	// the source's no-break space is twice its space: French « ! » and « ? » gaped
	font.charToGlyph('\u00a0').advanceWidth = font.charToGlyph(' ').advanceWidth
}

const write = async (font: Font, family: string, from: string, file: string) => {
	for (let i = 0; i < font.numGlyphs; i++) {
		const glyph = font.glyphs.get(i)
		const commands = glyph.path.commands
		for (const c of commands)
			for (const k of ['x', 'y', 'x1', 'y1', 'x2', 'y2'] as const) if (k in c) c[k] = Math.round(c[k]!)
		glyph.leftSideBearing = commands.length ? glyph.path.getBoundingBox().x1 : 0
	}
	// both licenses require a new name on a modified font; copyright and license notices stay as they are
	const ps = family.replace(' ', '')
	const names = {
		fontFamily: family,
		fullName: family,
		postScriptName: `${ps}-Regular`,
		uniqueID: `${ps}-Regular`,
		version: `Version ${VERSION}`,
		description: `${family}, a fork of ${from} by Abelardo Gonzalez, for jyc.dev`,
	}
	for (const platform of ['windows', 'macintosh'] as const) {
		const table = font.names[platform]
		if (!table) continue
		for (const [key, value] of Object.entries(names)) table[key] = { en: value }
	}
	const otf = new Uint8Array(font.toArrayBuffer())
	writeFileSync(`${DIR}/${file}.woff2`, await compress(otf))
	// unhinted: jyslexic-hint.py turns it into the desktop ttf
	writeFileSync(`tmp/fonts/${file}.otf`, otf)
	console.info(`${DIR}/${file}.woff2 + tmp/fonts/${file}.otf: ${font.numGlyphs} glyphs`)
}

mkdirSync(DIR, { recursive: true })
mkdirSync('tmp/fonts', { recursive: true })
for (const { source, from, family, file, original, build } of [
	{
		source: 'OpenDyslexicMono-Regular',
		from: 'OpenDyslexic Mono',
		family: 'jyslexic Mono',
		file: 'jyslexic-mono',
		original: 'opendyslexic-mono',
		build: mono,
	},
	{
		source: 'OpenDyslexic-Regular',
		from: 'OpenDyslexic',
		family: 'jyslexic',
		file: 'jyslexic',
		original: 'opendyslexic',
		build: proportional,
	},
]) {
	const { bytes, font } = load(`fonts/jyslexic/${source}.otf`)
	build(font)
	await write(font, family, from, file)
	// the specimen page shows the untouched original next to the fork
	writeFileSync(`${DIR}/${original}.woff2`, await compress(new Uint8Array(bytes)))

	// the specimen page lists every character of the mono, one per cell
	if (build !== mono) continue
	const chars = new Set<number>()
	for (let i = 0; i < font.numGlyphs; i++)
		for (const u of font.glyphs.get(i).unicodes) if (u > 32) chars.add(u)
	const list = [...chars].sort((a, b) => a - b)
	writeFileSync(`${DIR}/${file}.chars.json`, JSON.stringify(list) + '\n')
}
