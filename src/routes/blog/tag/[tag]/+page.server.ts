import { error } from '@sveltejs/kit'

import { tags } from '#lib/server/posts.ts'
import { timeline } from '#lib/server/timeline.ts'

export const entries = () => tags.map(({ tag }) => ({ tag }))

export const load = ({ params }) => {
	const entries = timeline.filter((e) => e.kind === 'post' && e.tags.includes(params.tag))
	if (!entries.length) error(404, 'Not found')
	return { tag: params.tag, entries, tags }
}
