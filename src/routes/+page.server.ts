import { posts } from '#lib/server/posts.ts'

export const load = () => ({
	posts: posts.slice(0, 5).map(({ slug, title, date }) => ({ slug, title, date })),
})
