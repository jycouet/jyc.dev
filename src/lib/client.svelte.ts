import blacksky from './assets/clients/blacksky.svg'
import bluesky from './assets/clients/bluesky.svg'
import mu from './assets/clients/mu.svg'
import parfait from './assets/clients/parfait.svg'
import witchsky from './assets/clients/witchsky.svg'

/** Atmosphere apps that open any Bluesky post or profile at the same path. */
export const CLIENTS = [
	{ id: 'bluesky', host: 'https://bsky.app', icon: bluesky },
	{ id: 'blacksky', host: 'https://blacksky.community', icon: blacksky },
	{ id: 'mu', host: 'https://mu.social', icon: mu },
	{ id: 'witchsky', host: 'https://witchsky.app', icon: witchsky },
	{ id: 'parfait', host: 'https://parfait.social', icon: parfait },
] as const

export type ClientId = (typeof CLIENTS)[number]['id']

const KEY = 'client'
const BSKY = 'https://bsky.app'

export const client = $state<{ id: ClientId }>({ id: 'bluesky' })

// called after mount: prerendered html carries bsky links, swapping during hydration would mismatch
export const loadClient = () => {
	const saved = localStorage.getItem(KEY)
	if (CLIENTS.some((c) => c.id === saved)) client.id = saved as ClientId
}

export const setClient = (id: ClientId) => {
	client.id = id
	localStorage.setItem(KEY, id)
}

const host = (id: ClientId = client.id) => CLIENTS.find((c) => c.id === id)!.host

export const profileUrl = (actor: string) => `${host()}/profile/${actor}`
export const postUrl = (actor: string, rkey: string) => `${host()}/profile/${actor}/post/${rkey}`

/** A bsky.app link opened in the given app (the chosen one by default); any other link stays as is. */
export const inClient = (url: string, id: ClientId = client.id) =>
	url.startsWith(BSKY) ? host(id) + url.slice(BSKY.length) : url
