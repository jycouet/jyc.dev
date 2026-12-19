import { jyslexicOg } from '#lib/server/og.ts'

export const prerender = true

// keep in step with the page's RfcHeader
export const GET = async () =>
	new Response(await jyslexicOg('December 2026'), { headers: { 'content-type': 'image/png' } })
