import { error } from '@sveltejs/kit'

import { route } from '#lib/ROUTES.ts'
import { drafts, posts } from '#lib/server/posts.ts'

export const entries = () => [...posts, ...drafts].map(({ slug }) => ({ slug }))

const brief = (p?: (typeof posts)[number]) =>
	p && { slug: p.slug, title: p.title, number: p.number }

export const load = ({ params }) => {
	const i = posts.findIndex((p) => p.slug === params.slug)
	// a draft links to no other memo, so nothing leads back to it
	const post = posts[i] ?? drafts.find((p) => p.slug === params.slug)
	if (!post) error(404, 'Not found')
	return {
		post,
		newer: i === -1 ? undefined : brief(posts[i - 1]),
		older: i === -1 ? undefined : brief(posts[i + 1]),
		og: { src: route('GET /blog/[slug]/og.png', { slug: post.slug }), alt: post.title },
	}
}
