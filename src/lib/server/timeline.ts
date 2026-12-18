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
	| { kind: 'event'; date: string; title: string; href?: string; bskyUri?: string }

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
	// an event that is a Bluesky post gets its likes too
	...events.map((e) => ({ kind: 'event' as const, ...e, bskyUri: e.href && bskyUrlToUri(e.href) })),
].sort((a, b) => b.date.localeCompare(a.date))
