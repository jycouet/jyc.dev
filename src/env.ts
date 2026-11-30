import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
	DATABASE_URL: { static: true },
	DID_PLC_ADMIN: { static: true },
	PUBLIC_POSTHOG_KEY: { public: true, static: true },
	DISCORD_WEBHOOK_URL: { static: true },
	YOUTUBE_API_KEY: { static: true },
})
