import { asyncTransform } from '@sheepdog/svelte/vite'
import adapter from '@sveltejs/adapter-node'
import { sveltekit } from '@sveltejs/kit/vite'
import { svelteDevtools } from '@sveltejs/vite-devtools-svelte'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'
import { kitRoutes } from 'vite-plugin-kit-routes'

import { write } from '@kitql/internals'

import type { KIT_ROUTES } from '#lib/ROUTES.ts'

import { getProfile } from './src/modules/at/agentHelper'

export default defineConfig({
	plugins: [
		svelteDevtools(),
		sveltekit({
			// Consult https://kit.svelte.dev/docs/integrations#preprocessors
			// for more information about preprocessors
			preprocess: [vitePreprocess({})],

			// adapter-auto only supports some environments, see https://kit.svelte.dev/docs/adapter-auto for a list.
			// If your environment is not supported or you settled on a specific environment, switch out the adapter.
			// See https://kit.svelte.dev/docs/adapters for more information about adapters.
			adapter: adapter(),
			alias: { $modules: './src/modules' },
		}),
		asyncTransform(),
		kitRoutes<KIT_ROUTES>({
			PAGES: {
				'/stats/[handle]': {
					explicit_search_params: {
						skip_follow: {
							required: false,
							type: '"true" | "false"',
						},
					},
				},
				'/stats/turtle': {
					explicit_search_params: {
						postUrl: {
							required: false,
							type: 'string',
						},
					},
				},
			},
			LINKS: {
				bsky_profile: {
					href: 'https://bsky.app/profile/[did]',
				},
				bsky_hashtag: {
					href: 'https://bsky.app/hashtag/[hashtag]',
				},
				bsky_post: {
					href: 'https://bsky.app/profile/[did]/post/[rkey]',
				},
				bsky_starter_pack: {
					href: 'https://bsky.app/starter-pack/[creator_handle]/[rkey]',
				},
			},
		}),
		{
			name: 'sponsors',
			async buildStart() {
				const sponsors = [
					'tigur.com',
					'imlunahey.com',
					'harry-lewiston.bsky.social',
					'patak.dev',
					'robertl.in',
					'eomasters.org',
					'adaszpilka.art',
					'fettstorch.com',
					'rahaeli.bsky.social',
					'aunticles.bsky.social',
					'srsholmes.com',
					'booksthatburn.com',
					'sea-level.bsky.social',
					'santoshyadav.dev',
					'heyfriend-1.bsky.social',
					'hyunb.in',
				]
				const sponsorsData = await Promise.all(
					sponsors.map(async (handle) => {
						try {
							return await getProfile(handle)
						} catch (error) {
							console.error(`Failed to get profile for "${handle}":`, error)
						}
					}),
				)

				write('src/lib/sponsors.ts', [
					`export const sponsors = [`,
					sponsorsData
						.filter((c) => c !== undefined)
						.map((sponsor) => {
							return `  {
    did: '${sponsor.data.did}',
    handle: '${sponsor.data.handle}',
    avatar:
      '${sponsor.data.avatar}',
    displayName: '${sponsor.data.displayName}',
  }`
						})
						.join(',\n') + ',',
					`]`,
					'',
				])
			},
		},
	],
	devtools: { apply: 'serve', clientAuth: true },
})
