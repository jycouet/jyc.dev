import adapter from '@sveltejs/adapter-node'
import { sveltekit } from '@sveltejs/kit/vite'
import { svelteDevtools } from '@sveltejs/vite-devtools-svelte'
import { mdsvex } from 'mdsvex'
import { defineConfig } from 'vite'
import { kitRoutes } from 'vite-plugin-kit-routes'

import type { KIT_ROUTES } from '#lib/ROUTES.ts'

export default defineConfig({
	plugins: [
		svelteDevtools(),
		mdsvex({ extensions: ['.md'], heading_ids: true }),
		sveltekit({
			adapter: adapter(),
			prerender: {
				// the site.standard.document <link> of each post is an at:// uri, not a page to crawl
				handleInvalidUrl: ({ href, message }) => {
					if (!href.startsWith('at://')) throw new Error(message)
				},
			},
		}),
		kitRoutes<KIT_ROUTES>({
			LINKS: {
				bsky_profile: 'https://bsky.app/profile/[handle]',
				bsky_post: 'https://bsky.app/profile/[handle]/post/[rkey]',
			},
		}),
	],
	devtools: { apply: 'serve', clientAuth: false },
})
