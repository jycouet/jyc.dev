const CHARSET = '234567abcdefghijklmnopqrstuvwxyz'

/** atproto record key (13 chars, sortable). */
export const tid = (ms: number, clockId = 0) => {
	let n = ((BigInt(ms) * 1000n) << 10n) | BigInt(clockId & 1023)
	let out = ''
	for (let i = 0; i < 13; i++) {
		out = CHARSET[Number(n & 31n)] + out
		n >>= 5n
	}
	return out
}

export const tidToMs = (value: string) => {
	let n = 0n
	for (const c of value) n = (n << 5n) | BigInt(CHARSET.indexOf(c))
	return Number((n >> 10n) / 1000n)
}

/** Stable 0..1023, so two posts on the same day get distinct rkeys. */
export const clockIdOf = (text: string) => {
	let h = 0
	for (const c of text) h = (h * 31 + c.charCodeAt(0)) >>> 0
	return h % 1024
}
