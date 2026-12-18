// The JYC.DEV wordmark: ANSI Shadow figlet, drawn as vector so it needs no font and never drifts
export const LETTERS = {
	J: ['     ██╗', '     ██║', '     ██║', '██   ██║', '╚█████╔╝', ' ╚════╝ '],
	Y: ['██╗   ██╗', '╚██╗ ██╔╝', ' ╚████╔╝ ', '  ╚██╔╝  ', '   ██║   ', '   ╚═╝   '],
	C: [' ██████╗', '██╔════╝', '██║     ', '██║     ', '╚██████╗', ' ╚═════╝'],
	'.': ['   ', '   ', '   ', '   ', '██╗', '╚═╝'],
	D: ['██████╗ ', '██╔══██╗', '██║  ██║', '██║  ██║', '██████╔╝', '╚═════╝ '],
	E: ['███████╗', '██╔════╝', '█████╗  ', '██╔══╝  ', '███████╗', '╚══════╝'],
	V: ['██╗   ██╗', '██║   ██║', '██║   ██║', '╚██╗ ██╔╝', ' ╚████╔╝ ', '  ╚═══╝  '],
} as const

export type Letter = keyof typeof LETTERS

/** Cell size, a terminal cell at line-height 1. */
export const CELL_W = 6
export const CELL_H = 10
export const ROWS = 6

/**
 * double: the two thin lines of the terminal shadow.
 * solid: one thick line, for tab icons where two lines blur together.
 */
export type Shadow = 'double' | 'solid'
const SHADOW = {
	double: { gap: 1.1, width: 0.7 },
	solid: { gap: 0, width: 2.6 },
} as const

type Point = [number, number]
const poly = (pts: Point[]) => 'M' + pts.map(([a, b]) => `${a} ${b}`).join('L')

// one cell: a block, or the strokes of a double box-drawing char
const cell = (ch: string, x: number, y: number, g: number): { block?: string; line?: string } => {
	const cx = x + CELL_W / 2
	const cy = y + CELL_H / 2
	const two = (a: Point[], b: Point[]) => ({ line: poly(a) + poly(b) })
	switch (ch) {
		case '█':
			return { block: `M${x} ${y}h${CELL_W}v${CELL_H}h${-CELL_W}z` }
		case '═':
			return two(
				[
					[x, cy - g],
					[x + CELL_W, cy - g],
				],
				[
					[x, cy + g],
					[x + CELL_W, cy + g],
				],
			)
		case '║':
			return two(
				[
					[cx - g, y],
					[cx - g, y + CELL_H],
				],
				[
					[cx + g, y],
					[cx + g, y + CELL_H],
				],
			)
		case '╔':
			return two(
				[
					[x + CELL_W, cy - g],
					[cx - g, cy - g],
					[cx - g, y + CELL_H],
				],
				[
					[x + CELL_W, cy + g],
					[cx + g, cy + g],
					[cx + g, y + CELL_H],
				],
			)
		case '╗':
			return two(
				[
					[x, cy - g],
					[cx + g, cy - g],
					[cx + g, y + CELL_H],
				],
				[
					[x, cy + g],
					[cx - g, cy + g],
					[cx - g, y + CELL_H],
				],
			)
		case '╚':
			return two(
				[
					[cx - g, y],
					[cx - g, cy + g],
					[x + CELL_W, cy + g],
				],
				[
					[cx + g, y],
					[cx + g, cy - g],
					[x + CELL_W, cy - g],
				],
			)
		case '╝':
			return two(
				[
					[cx + g, y],
					[cx + g, cy + g],
					[x, cy + g],
				],
				[
					[cx - g, y],
					[cx - g, cy - g],
					[x, cy - g],
				],
			)
		default:
			return {}
	}
}

export type Glyph = { letter: Letter; block: string; line: string; strokeWidth: number }

/** Each letter as one block path (no seams between cells) and one shadow path, laid out left to right. */
export const logo = (word: string, shadow: Shadow = 'double') => {
	const { gap, width } = SHADOW[shadow]
	let x0 = 0
	const glyphs: Glyph[] = []
	for (const letter of word as Iterable<Letter>) {
		const rows = LETTERS[letter]
		let block = ''
		let line = ''
		rows.forEach((row, r) =>
			[...row].forEach((ch, c) => {
				const d = cell(ch, x0 + c * CELL_W, r * CELL_H, gap)
				block += d.block ?? ''
				line += d.line ?? ''
			}),
		)
		glyphs.push({ letter, block, line, strokeWidth: width })
		x0 += rows[0].length * CELL_W
	}
	// the strokes reach half a line past the grid
	const pad = width / 2
	return { glyphs, viewBox: `${-pad} ${-pad} ${x0 + 2 * pad} ${ROWS * CELL_H + 2 * pad}` }
}
