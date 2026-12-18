import { posts } from '#lib/server/posts.ts'
import { timeline } from '#lib/server/timeline.ts'

export const load = () => ({
	entries: timeline.slice(0, 7),
	count: posts.length,
	updated: timeline[0].date,
})
