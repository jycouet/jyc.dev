import { timeline } from '#lib/server/timeline.ts'

export const load = () => ({
	entries: timeline.slice(0, 7),
	updated: timeline[0].date,
})
