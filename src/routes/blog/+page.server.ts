import { posts } from '#lib/server/posts.ts'

export const load = () => ({
	posts: posts.map(({ slug, title, date }) => ({ slug, title, date })),
})
