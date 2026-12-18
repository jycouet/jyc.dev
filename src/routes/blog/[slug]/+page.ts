import type { Component } from 'svelte'

// lazy: each post is its own chunk
const modules = import.meta.glob<Component>('/src/content/blog/*.md', { import: 'default' })

export const load = async ({ data }) => ({
	...data,
	Content: await modules[`/src/content/blog/${data.post.slug}.md`](),
})
