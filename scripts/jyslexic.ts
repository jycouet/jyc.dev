// Builds jyslexic Mono and jyslexic, forks of OpenDyslexic Mono and OpenDyslexic: fonts/jyslexic/*.otf -> src/lib/fonts/*.woff2 + *.ttf
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { Font as Editor } from 'fonteditor-core'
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

/** Font units added to every stroke of the Bold: the source Bold read light next to the regular. */
const BOLDER = 24
/** No Mono Bold upstream: the regular grows to the proportional Bold's stems (~150). */
const MONO_BOLDER = 44
/** Font units added to the slash stroke: slanted, it read thinner than the stems. */
const SLASH = 30

// thickens every stroke by `strength`, half on each side: each point moves along the miter of its two edges
const embolden = (commands: Command[], strength: number) => {
	const sign = area(commands) > 0 ? 1 : -1
	let contour: { c: Command; x: 'x' | 'x1' | 'x2'; y: 'y' | 'y1' | 'y2' }[] = []
	const shift = () => {
		const pts = contour.map(({ c, x, y }) => ({ x: c[x]!, y: c[y]! }))
		const same = (a: number, b: number) => pts[a].x === pts[b].x && pts[a].y === pts[b].y
		const unit = (a: number, b: number) => {
			const dx = pts[b].x - pts[a].x
			const dy = pts[b].y - pts[a].y
			const l = Math.hypot(dx, dy)
			return { x: dx / l, y: dy / l }
		}
		const n = pts.length
		const moves = pts.map((_, i) => {
			let p = (i - 1 + n) % n
			while (p !== i && same(p, i)) p = (p - 1 + n) % n
			let q = (i + 1) % n
			while (q !== i && same(q, i)) q = (q + 1) % n
			if (p === i || q === i) return { x: 0, y: 0 }
			const a = unit(p, i)
			const b = unit(i, q)
			const d = 1 + a.x * b.x + a.y * b.y
			// a near U-turn would shoot the point away
			if (d < 0.0625) return { x: 0, y: 0 }
			const k = (sign * strength) / 2 / d
			return { x: (a.y + b.y) * k, y: -(a.x + b.x) * k }
		})
		contour.forEach(({ c, x, y }, i) => {
			c[x] = c[x]! + moves[i].x
			c[y] = c[y]! + moves[i].y
		})
		contour = []
	}
	for (const c of commands) {
		if (c.type === 'Z') shift()
		else if (c.type === 'C')
			contour.push({ c, x: 'x1', y: 'y1' }, { c, x: 'x2', y: 'y2' }, { c, x: 'x', y: 'y' })
		else if (c.type === 'Q') contour.push({ c, x: 'x1', y: 'y1' }, { c, x: 'x', y: 'y' })
		else contour.push({ c, x: 'x', y: 'y' })
	}
	if (contour.length) shift()
}

// mono keeps its cell, the ink grows around its center; proportional glyphs widen, side bearings stay
const thicken = (font: Font, strength: number, mono: boolean, only?: string) => {
	for (let i = 0; i < font.numGlyphs; i++) {
		const glyph = font.glyphs.get(i)
		if (only && glyph.unicode !== only.codePointAt(0)) continue
		const commands = glyph.path.commands
		if (!commands.length) continue
		embolden(commands, strength)
		if (mono) continue
		moveX(commands, (x) => x + strength / 2)
		glyph.advanceWidth += strength
	}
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

const tablesOf = (bytes: Uint8Array) => {
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
	const tables = new Map<string, Uint8Array>()
	for (let i = 0; i < view.getUint16(4); i++) {
		const at = 12 + 16 * i
		const offset = view.getUint32(at + 8)
		tables.set(
			String.fromCharCode(...bytes.subarray(at, at + 4)),
			bytes.subarray(offset, offset + view.getUint32(at + 12)),
		)
	}
	return tables
}

const checksum = (bytes: Uint8Array) => {
	const padded = new Uint8Array(Math.ceil(bytes.length / 4) * 4)
	padded.set(bytes)
	const view = new DataView(padded.buffer)
	let sum = 0
	for (let i = 0; i < padded.length; i += 4) sum = (sum + view.getUint32(i)) >>> 0
	return sum
}

const sfnt = (tables: Map<string, Uint8Array>) => {
	const tags = [...tables.keys()].sort()
	const pad = (n: number) => Math.ceil(n / 4) * 4
	let size = 12 + 16 * tags.length
	const offsets = tags.map((tag) => {
		const at = size
		size += pad(tables.get(tag)!.length)
		return at
	})
	const out = new Uint8Array(size)
	const view = new DataView(out.buffer)
	const log2 = Math.floor(Math.log2(tags.length))
	view.setUint32(0, 0x00010000)
	view.setUint16(4, tags.length)
	view.setUint16(6, 16 * 2 ** log2)
	view.setUint16(8, log2)
	view.setUint16(10, 16 * tags.length - 16 * 2 ** log2)
	tags.forEach((tag, i) => {
		const data = tables.get(tag)!.slice()
		if (tag === 'head') new DataView(data.buffer).setUint32(8, 0)
		out.set(data, offsets[i])
		const at = 12 + 16 * i
		for (let c = 0; c < 4; c++) out[at + c] = tag.charCodeAt(c)
		view.setUint32(at + 4, checksum(data))
		view.setUint32(at + 8, offsets[i])
		view.setUint32(at + 12, data.length)
	})
	view.setUint32(offsets[tags.indexOf('head')] + 8, (0xb1b0afba - checksum(out)) >>> 0)
	return out
}

// outlines to TrueType, keeping the otf's own tables (fonteditor-core would drop GSUB: liga, frac, locl)
const toTrueType = (otf: Uint8Array) => {
	const tables = tablesOf(otf)
	const editor = Editor.create(Buffer.from(otf), { type: 'otf' })
	const ttf = tablesOf(new Uint8Array(editor.write({ type: 'ttf' }) as ArrayBuffer))
	tables.delete('CFF ')
	for (const tag of ['glyf', 'loca', 'maxp', 'hhea', 'hmtx']) tables.set(tag, ttf.get(tag)!)
	const head = tables.get('head')!.slice()
	// short or long loca offsets, as written
	head.set(ttf.get('head')!.subarray(50, 52), 50)
	tables.set('head', head)
	return sfnt(tables)
}

// opentype.js drops the CFF hints and the otf looked blurry on Windows: ttfautohint snaps the ttf to the pixels
const hint = (ttf: Uint8Array, file: string) => {
	const raw = `tmp/fonts/${file}.unhinted.ttf`
	writeFileSync(raw, ttf)
	execFileSync('ttfautohint', ['--windows-compatibility', raw, `${DIR}/${file}.ttf`])
}

const write = async (font: Font, family: string, from: string, file: string, style: string) => {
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
		fullName: style === 'Regular' ? family : `${family} ${style}`,
		postScriptName: `${ps}-${style}`,
		uniqueID: `${ps}-${style}`,
		version: `Version ${VERSION}`,
		description: `${family}, a fork of ${from} by Abelardo Gonzalez, for jyc.dev`,
	}
	for (const platform of ['windows', 'macintosh'] as const) {
		const table = font.names[platform]
		if (!table) continue
		for (const [key, value] of Object.entries(names)) table[key] = { en: value }
	}
	// the source Bold leaves it unset, and macOS reads it
	if (style === 'Bold') font.tables.head.macStyle = 1
	const otf = new Uint8Array(font.toArrayBuffer())
	writeFileSync(`${DIR}/${file}.woff2`, await compress(otf))
	hint(toTrueType(otf), file)
	console.info(`${DIR}/${file}.ttf: ${font.numGlyphs} glyphs`)
}

mkdirSync(DIR, { recursive: true })
mkdirSync('tmp/fonts', { recursive: true })
for (const { source, from, family, style, file, original, build, bolder } of [
	{
		source: 'OpenDyslexicMono-Regular',
		from: 'OpenDyslexic Mono',
		family: 'jyslexic Mono',
		style: 'Regular',
		file: 'jyslexic-mono',
		original: 'opendyslexic-mono',
		build: mono,
	},
	{
		source: 'OpenDyslexicMono-Regular',
		from: 'OpenDyslexic Mono',
		family: 'jyslexic Mono',
		style: 'Bold',
		file: 'jyslexic-mono-bold',
		build: mono,
		bolder: MONO_BOLDER,
	},
	{
		source: 'OpenDyslexic-Regular',
		from: 'OpenDyslexic',
		family: 'jyslexic',
		style: 'Regular',
		file: 'jyslexic',
		original: 'opendyslexic',
		build: proportional,
	},
	{
		source: 'OpenDyslexic-Bold',
		from: 'OpenDyslexic',
		family: 'jyslexic',
		style: 'Bold',
		file: 'jyslexic-bold',
		build: proportional,
		bolder: BOLDER,
	},
]) {
	const { bytes, font } = load(`fonts/jyslexic/${source}.otf`)
	// before the build: the mono cell fitting then narrows the widened glyphs back into their cell
	if (bolder) thicken(font, bolder, build === mono)
	build(font)
	thicken(font, SLASH, build === mono, '/')
	await write(font, family, from, file, style)
	if (!original) continue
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
