import { defineParams } from '@sveltejs/kit/params'

const matchInt = (param: string) => {
	return /^\d+$/.test(param)
}

export const params = defineParams({
	int: (param) => (matchInt(param) ? param : undefined),
})
