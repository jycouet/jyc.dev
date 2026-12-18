import { error, redirect } from '@sveltejs/kit'

export const prerender = false

// jyc.dev/<a bsky.app url> used to open its stats, they live on skyzoo.blue now
export const load = ({ params, url }) => {
	if (params.redirect.includes('bsky.app')) {
		redirect(301, `https://skyzoo.blue/${params.redirect}${url.search}`, {
			external: ['https://skyzoo.blue'],
		})
	}
	if (params.redirect.includes('youtube')) {
		redirect(301, '/')
	}
	error(404, 'Not found')
}
