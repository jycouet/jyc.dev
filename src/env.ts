import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
	// unset: no analytics (dev, tests)
	PUBLIC_POSTHOG_KEY: { public: true, static: true, schema: (value) => value || undefined },
})
