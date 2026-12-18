import { PUBLICATION_URI } from '#lib/site.ts'

export const prerender = true

export const GET = () =>
	new Response(PUBLICATION_URI, { headers: { 'content-type': 'text/plain' } })
