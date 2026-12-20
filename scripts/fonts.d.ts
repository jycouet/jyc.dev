// both libraries ship without types; only what the font and share-image code touches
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
	export type Font = {
		numGlyphs: number
		names: { windows?: Names; macintosh?: Names }
		tables: { head: { macStyle: number } }
		glyphs: { get(index: number): Glyph }
		toArrayBuffer(): ArrayBuffer
		hasChar(c: string): boolean
		charToGlyph(c: string): Glyph
		getAdvanceWidth(text: string, size: number): number
		getPath(
			text: string,
			x: number,
			y: number,
			size: number,
		): { toPathData(decimals?: number): string }
	}
	const opentype: { parse(buffer: ArrayBuffer): Font }
	export default opentype
}

declare module 'wawoff2' {
	const wawoff2: {
		compress(otf: Uint8Array): Promise<Uint8Array>
		decompress(woff2: Uint8Array): Promise<Uint8Array<ArrayBuffer>>
	}
	export default wawoff2
}
