import { tid } from './tid.ts'

export const SITE_URL = 'https://jyc.dev'
export const HANDLE = 'jyc.dev'
export const DID = 'did:plc:dacfxuonkf2qtqft22sc23tu'

export const PUBLICATION = {
	rkey: tid(Date.parse('2024-03-10T00:00:00Z')),
	name: 'jyc.dev',
	description: 'Notes from a Svelte maintainer: SvelteKit, Remult, atproto, and the rest.',
}

export const PUBLICATION_URI = `at://${DID}/site.standard.publication/${PUBLICATION.rkey}`

export const documentUri = (rkey: string) => `at://${DID}/site.standard.document/${rkey}`

const REGEX_BSKY_POST = /^https:\/\/bsky\.app\/profile\/([^/]+)\/post\/([^/?#]+)/

/** https://bsky.app/profile/x/post/y to at://x/app.bsky.feed.post/y */
export const bskyUrlToUri = (url: string) => {
	const m = url.match(REGEX_BSKY_POST)
	// the AppView answers getLikes / getPosts only for did uris
	return m ? `at://${m[1] === HANDLE ? DID : m[1]}/app.bsky.feed.post/${m[2]}` : undefined
}

/** RFC number, 4 digits. */
export const rfc = (n: number) => String(n).padStart(4, '0')

const MONTHS =
	'January February March April May June July August September October November December'.split(' ')
export const monthYear = (day: string) =>
	`${MONTHS[Number(day.slice(5, 7)) - 1]} ${day.slice(0, 4)}`
