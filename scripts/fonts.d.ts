// both libraries ship without types; only what scripts/jyslexic.ts touches
declare module 'opentype.js' {
	type Names = Record<string, { en: string }>
	type Font = {
		numGlyphs: number
		names: { windows?: Names; macintosh?: Names }
		glyphs: { get(index: number): { unicodes: number[] } }
		toArrayBuffer(): ArrayBuffer
	}
	const opentype: { parse(buffer: ArrayBuffer): Font }
	export default opentype
}

declare module 'wawoff2' {
	const wawoff2: { compress(otf: Uint8Array): Promise<Uint8Array> }
	export default wawoff2
}
