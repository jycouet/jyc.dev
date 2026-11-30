import { defineParams } from '@sveltejs/kit/params'

const REGEX_INT = /^\d+$/

const matchInt = (param: string) => {
	return REGEX_INT.test(param)
}

export const params = defineParams({
	int: (param) => (matchInt(param) ? param : undefined),
})
