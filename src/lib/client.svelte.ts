/** Atmosphere apps that open any Bluesky post or profile at the same path. */
export const CLIENTS = [
	{ id: 'bluesky', host: 'https://bsky.app' },
	{ id: 'blacksky', host: 'https://blacksky.community' },
	{ id: 'deer', host: 'https://deer.social' },
	{ id: 'witchsky', host: 'https://witchsky.app' },
	{ id: 'mu', host: 'https://mu.social' },
	{ id: 'reddwarf', host: 'https://reddwarf.app' },
	{ id: 'anisota', host: 'https://anisota.net' },
	{ id: 'parfait', host: 'https://parfait.social' },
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

const host = () => CLIENTS.find((c) => c.id === client.id)!.host

export const profileUrl = (actor: string) => `${host()}/profile/${actor}`
export const postUrl = (actor: string, rkey: string) => `${host()}/profile/${actor}/post/${rkey}`

/** A bsky.app link opened in the chosen app; any other link stays as is. */
export const inClient = (url: string) =>
	url.startsWith(BSKY) ? host() + url.slice(BSKY.length) : url
