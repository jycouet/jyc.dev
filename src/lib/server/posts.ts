import type { DocumentText } from 'mdsvex'

import { documentUri } from '../site'
import { clockIdOf, tid } from '../tid'

const metas = import.meta.glob<Record<string, unknown> | undefined>('/src/content/blog/*.md', {
	query: '?metadata',
	import: 'default',
	eager: true,
})
const texts = import.meta.glob<DocumentText>('/src/content/blog/*.md', {
	query: '?text',
	import: 'default',
	eager: true,
})

const REGEX_SLUG = /([^/]+)\.md$/
const REGEX_WORD = /\S+/g

export type Post = {
	slug: string
	title: string
	date: string
	description: string
	tags: string[]
	/** Bluesky post announcing it, reactions come from there. */
	bsky?: string
	words: number
	minutes: number
	rkey: string
	uri: string
}

// yaml turns `date: 2024-03-10` into a Date
const toDay = (value: unknown) =>
	value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? '')

export const posts: Post[] = Object.entries(metas)
	.map(([path, meta = {}]) => {
		const slug = path.match(REGEX_SLUG)![1]
		const date = toDay(meta.date)
		const words = texts[path]?.text.match(REGEX_WORD)?.length ?? 0
		const rkey = tid(Date.parse(`${date}T00:00:00Z`), clockIdOf(slug))
		return {
			slug,
			title: String(meta.title ?? slug),
			date,
			description: String(meta.description ?? ''),
			tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
			bsky: typeof meta.bsky === 'string' ? meta.bsky : undefined,
			words,
			minutes: Math.max(1, Math.round(words / 230)),
			rkey,
			uri: documentUri(rkey),
		}
	})
	.sort((a, b) => b.date.localeCompare(a.date))

export const postText = (slug: string) => texts[`/src/content/blog/${slug}.md`]?.text ?? ''
