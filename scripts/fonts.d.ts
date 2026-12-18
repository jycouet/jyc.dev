// both libraries ship without types; only what scripts/jyslexic.ts touches
declare module 'opentype.js' {
	type Names = Record<string, { en: string }>
	export type Command = {
		type: string
		x?: number
		y?: number
		x1?: number
		y1?: number
		x2?: number
		y2?: number
	}
	type Box = { x1: number; y1: number; x2: number; y2: number }
	type Glyph = {
		unicode?: number
		unicodes: number[]
		advanceWidth: number
		leftSideBearing: number
		path: { commands: Command[]; getBoundingBox(): Box }
		getBoundingBox(): Box
	}
	type Font = {
		numGlyphs: number
		names: { windows?: Names; macintosh?: Names }
		glyphs: { get(index: number): Glyph }
		toArrayBuffer(): ArrayBuffer
	}
	const opentype: { parse(buffer: ArrayBuffer): Font }
	export default opentype
}

declare module 'wawoff2' {
	const wawoff2: { compress(otf: Uint8Array): Promise<Uint8Array> }
	export default wawoff2
}
