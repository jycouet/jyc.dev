import { events } from '../events'
import { bskyUrlToUri } from '../site'
import { posts } from './posts'

export type Entry =
	| {
			kind: 'post'
			date: string
			title: string
			slug: string
			number: number
			minutes: number
			tags: string[]
			note?: string
			bskyUri?: string
	  }
	| { kind: 'event'; date: string; title: string; href?: string }

export const timeline: Entry[] = [
	...posts.map((p) => ({
		kind: 'post' as const,
		date: p.date,
		title: p.title,
		slug: p.slug,
		number: p.number,
		minutes: p.minutes,
		tags: p.tags,
		note: p.note,
		bskyUri: p.bsky && bskyUrlToUri(p.bsky),
	})),
	...events.map((e) => ({ kind: 'event' as const, ...e })),
].sort((a, b) => b.date.localeCompare(a.date))
