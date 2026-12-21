import { error } from '@sveltejs/kit'

import { postOg } from '#lib/server/og.ts'
import { drafts, posts } from '#lib/server/posts.ts'

export const prerender = true

const all = [...posts, ...drafts]

// no page links to it, so the crawler needs the list
export const entries = () => all.map(({ slug }) => ({ slug }))

export const GET = ({ params }) => {
	const post = all.find((p) => p.slug === params.slug)
	if (!post) error(404, 'Not found')
	return new Response(postOg(post), { headers: { 'content-type': 'image/png' } })
}
