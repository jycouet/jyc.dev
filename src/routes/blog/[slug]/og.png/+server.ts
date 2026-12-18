import { error } from '@sveltejs/kit'

import { postOg } from '#lib/server/og.ts'
import { posts } from '#lib/server/posts.ts'

export const prerender = true

// no page links to it, so the crawler needs the list
export const entries = () => posts.map(({ slug }) => ({ slug }))

export const GET = ({ params }) => {
	const post = posts.find((p) => p.slug === params.slug)
	if (!post) error(404, 'Not found')
	return new Response(postOg(post), { headers: { 'content-type': 'image/png' } })
}
