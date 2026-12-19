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

/** dys = jyslexic, our fork. Rotation order. Keep in step with the list in app.html. */
export const FONTS = ['sans', 'dys', 'mono', 'dys mono'] as const
export type Font = (typeof FONTS)[number]

const attr = (font: Font) => font.replace(' ', '-')

// dys mono is the default: only the others are written on <html>
export const currentFont = (): Font =>
	FONTS.find((f) => attr(f) === document.documentElement.dataset.font) ?? 'dys mono'

export const setFont = (font: Font) => {
	if (font === 'dys mono') delete document.documentElement.dataset.font
	else document.documentElement.dataset.font = attr(font)
	localStorage.setItem('font', attr(font))
}

export const nextFont = () => setFont(FONTS[(FONTS.indexOf(currentFont()) + 1) % FONTS.length])

export const toggle1999 = () => {
	const on = document.documentElement.classList.toggle('y1999')
	if (on) localStorage.setItem('1999', '1')
	else localStorage.removeItem('1999')
	return on
}
