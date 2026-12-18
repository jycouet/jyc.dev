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
	/** Hand call-out next to it on the timeline. */
	note?: string
	/** Reachable by its link only: off the timeline, tags, RSS and the PDS. */
	draft: boolean
	words: number
	minutes: number
	rkey: string
	uri: string
	/** RFC number, 1 for the oldest post. */
	number: number
	toc: { id: string; heading: string }[]
}

// yaml turns `date: 2024-03-10` into a Date
const toDay = (value: unknown) =>
	value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? '')

const all: Post[] = Object.entries(metas)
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
			note: typeof meta.note === 'string' ? meta.note : undefined,
			draft: meta.draft === true,
			words,
			minutes: Math.max(1, Math.round(words / 230)),
			rkey,
			uri: documentUri(rkey),
			number: 0,
			toc: (texts[path]?.sections ?? [])
				.filter((s) => s.depth === 2 && s.id)
				.map((s) => ({ id: s.id!, heading: s.heading })),
		}
	})
	// rkeys sort by date then slug, so same-day posts keep a stable order
	.sort((a, b) => b.rkey.localeCompare(a.rkey))

/** Published posts, newest first. */
export const posts = all
	.filter((p) => !p.draft)
	.map((p, i, list) => ({ ...p, number: list.length - i }))

// a draft takes the next free number, it has no place in the published sequence yet
export const drafts = all
	.filter((p) => p.draft)
	.map((p, i, list) => ({ ...p, number: posts.length + list.length - i }))

/** Every tag with its post count, most used first. */
export const tags = Array.from(new Set(posts.flatMap((p) => p.tags)), (tag) => ({
	tag,
	count: posts.filter((p) => p.tags.includes(tag)).length,
})).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))

export const postText = (slug: string) => texts[`/src/content/blog/${slug}.md`]?.text ?? ''
