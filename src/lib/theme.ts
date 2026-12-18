export const toggleTheme = () => {
	const root = document.documentElement
	const current =
		root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
	const next = current === 'dark' ? 'light' : 'dark'
	root.dataset.theme = next
	localStorage.setItem('theme', next)
}

export const toggle1999 = () => {
	const on = document.documentElement.classList.toggle('y1999')
	if (on) localStorage.setItem('1999', '1')
	else localStorage.removeItem('1999')
	return on
}
