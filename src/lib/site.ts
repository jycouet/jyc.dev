import { tid } from './tid'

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
	return m ? `at://${m[1]}/app.bsky.feed.post/${m[2]}` : undefined
}
