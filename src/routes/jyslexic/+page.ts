import { route } from '#lib/ROUTES.ts'

export const load = () => ({
	og: { src: route('GET /jyslexic/og.png'), alt: 'jyslexic, reading fonts for jyc.dev' },
})
