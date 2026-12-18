<script lang="ts">
	import { goto } from '$app/navigation'
	import { page } from '$app/state'

	import { route } from '#lib/ROUTES.ts'

	import Clients from './Clients.svelte'
	import { nextFont, nextPhase, toggle1999 } from './theme'

	const KONAMI = [
		'ArrowUp',
		'ArrowUp',
		'ArrowDown',
		'ArrowDown',
		'ArrowLeft',
		'ArrowRight',
		'ArrowLeft',
		'ArrowRight',
		'b',
		'a',
	]

	let dialog: HTMLDialogElement
	let konami = 0

	const onkeydown = (e: KeyboardEvent) => {
		if (e.metaKey || e.ctrlKey || e.altKey) return
		const target = e.target as HTMLElement
		if (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return

		konami = e.key === KONAMI[konami] ? konami + 1 : e.key === KONAMI[0] ? 1 : 0
		if (konami === KONAMI.length) {
			konami = 0
			const on = toggle1999()
			console.info(on ? 'Welcome to 1999.' : 'Back to the future.')
			return
		}
		// mid code, `b` must not open the blog
		if (konami > 1) return

		const near = page.data as { older?: { slug: string }; newer?: { slug: string } }
		switch (e.key) {
			case '?':
				if (dialog.open) dialog.close()
				else dialog.showModal()
				break
			case 't':
				nextPhase()
				break
			case 'f':
				nextFont()
				break
			case 'h':
				goto(route('/'))
				break
			case 'b':
				goto(route('/blog'))
				break
			case 'p':
				goto(route('/projects'))
				break
			case 'j':
				if (near.older) goto(route('/blog/[slug]', { slug: near.older.slug }))
				break
			case 'k':
				if (near.newer) goto(route('/blog/[slug]', { slug: near.newer.slug }))
				break
		}
	}
</script>

<svelte:window {onkeydown} />

<dialog bind:this={dialog} closedby="any" aria-label="Keyboard shortcuts">
	<pre>+--------------------------------------+
|  Appendix A.  Keyboard               |
|                                      |
|    h      home                       |
|    b      blog                       |
|    p      projects                   |
|    j / k  older / newer RFC          |
|    t      next phase (nuit/aube/jour)|
|    f      font (mono/jyslexic)       |
|    ?      this appendix              |
|                                      |
|    <span class="hand">one more, from a famous game</span>      |
+--------------------------------------+</pre>
	<Clients />
	<form method="dialog"><button class="link">[close]</button></form>
</dialog>

<style>
	dialog {
		background: var(--ground);
		color: var(--ink);
		border: 0;
		padding: 1rem 2ch;
	}
	dialog::backdrop {
		background: rgb(0 0 0 / 0.5);
	}
	form {
		text-align: right;
		margin-top: 0.5rem;
	}
</style>
