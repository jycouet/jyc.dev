import { error } from '@sveltejs/kit'

import { posts } from '#lib/server/posts.ts'

export const entries = () => posts.map(({ slug }) => ({ slug }))

const brief = (p?: (typeof posts)[number]) =>
	p && { slug: p.slug, title: p.title, number: p.number }

export const load = ({ params }) => {
	const i = posts.findIndex((p) => p.slug === params.slug)
	if (i === -1) error(404, 'Not found')
	return { post: posts[i], newer: brief(posts[i - 1]), older: brief(posts[i + 1]) }
}
