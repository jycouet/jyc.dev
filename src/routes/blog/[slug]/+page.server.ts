import { error } from '@sveltejs/kit'

import { route } from '#lib/ROUTES.ts'
import { posts } from '#lib/server/posts.ts'

export const entries = () => posts.map(({ slug }) => ({ slug }))

const brief = (p?: (typeof posts)[number]) =>
	p && { slug: p.slug, title: p.title, number: p.number }

export const load = ({ params }) => {
	const i = posts.findIndex((p) => p.slug === params.slug)
	if (i === -1) error(404, 'Not found')
	const post = posts[i]
	return {
		post,
		newer: brief(posts[i - 1]),
		older: brief(posts[i + 1]),
		og: { src: route('GET /blog/[slug]/og.png', { slug: post.slug }), alt: post.title },
	}
}
