import { describe, expect, it } from 'vitest'

import { clockIdOf, tid, tidToMs } from './tid'

const REGEX_TID = /^[234567abcdefghij][234567abcdefghijklmnopqrstuvwxyz]{12}$/

describe('tid', () => {
	it('matches the atproto tid syntax', () => {
		expect(tid(Date.parse('2024-03-10T00:00:00Z'))).toMatch(REGEX_TID)
		expect(tid(Date.now(), 1023)).toMatch(REGEX_TID)
	})

	it('round trips the time and sorts by time', () => {
		const ms = Date.parse('2024-06-13T00:00:00Z')
		expect(tidToMs(tid(ms, clockIdOf('x')))).toBe(ms)
		expect(tid(ms) < tid(ms + 1)).toBe(true)
	})

	it('is stable per slug', () => {
		expect(clockIdOf('the-switch-to-remult')).toBe(clockIdOf('the-switch-to-remult'))
		expect(clockIdOf('a')).not.toBe(clockIdOf('b'))
	})
})
