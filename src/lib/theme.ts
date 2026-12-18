export const PHASES = ['nuit', 'aube', 'jour'] as const
export type Phase = (typeof PHASES)[number]

/** The phase showing now, the system one when none was picked. */
export const currentPhase = (): Phase =>
	(document.documentElement.dataset.phase as Phase | undefined) ??
	(matchMedia('(prefers-color-scheme: dark)').matches ? 'nuit' : 'jour')

export const setPhase = (phase: Phase) => {
	document.documentElement.dataset.phase = phase
	localStorage.setItem('phase', phase)
}

export const nextPhase = () => {
	const i = PHASES.indexOf(currentPhase())
	setPhase(PHASES[(i + 1) % PHASES.length])
}

export const toggle1999 = () => {
	const on = document.documentElement.classList.toggle('y1999')
	if (on) localStorage.setItem('1999', '1')
	else localStorage.removeItem('1999')
	return on
}
