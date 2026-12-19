import { describe, expect, it } from 'vitest'

import { jiggle } from './shake'

const sorted = (word: string) => [...word].toSorted().join('')

describe('jiggle', () => {
	it('keeps the first and last letters and every letter of the word', () => {
		for (const word of ['dyslexic', 'read', 'letters', 'jyslexic']) {
			for (let i = 0; i < 200; i++) {
				const moved = jiggle(word)
				expect(moved[0]).toBe(word[0])
				expect(moved.at(-1)).toBe(word.at(-1))
				expect(sorted(moved)).toBe(sorted(word))
			}
		}
	})

	it('moves letters some of the time', () => {
		const seen = new Set(Array.from({ length: 200 }, () => jiggle('dyslexic')))
		expect(seen.size).toBeGreaterThan(1)
	})
})
