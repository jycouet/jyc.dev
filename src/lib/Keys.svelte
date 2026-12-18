<script lang="ts">
	import { goto } from '$app/navigation'
	import { page } from '$app/state'

	import { route } from '#lib/ROUTES.ts'

	import { toggle1999, toggleTheme } from './theme'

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
				toggleTheme()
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

<dialog bind:this={dialog} closedby="any">
	<h2>Shortcuts</h2>
	<table>
		<tbody>
			<tr><td><kbd>h</kbd></td><td>home</td></tr>
			<tr><td><kbd>b</kbd></td><td>blog</td></tr>
			<tr><td><kbd>p</kbd></td><td>projects</td></tr>
			<tr><td><kbd>j</kbd> / <kbd>k</kbd></td><td>older / newer post</td></tr>
			<tr><td><kbd>t</kbd></td><td>light / dark</td></tr>
			<tr><td><kbd>?</kbd></td><td>this</td></tr>
			<tr><td>…</td><td>there is one more, from a famous game</td></tr>
		</tbody>
	</table>
	<form method="dialog"><button class="link">close</button></form>
</dialog>

<style>
	dialog {
		background: var(--bg);
		color: var(--fg);
		border: 1px solid var(--line);
		padding: 0.5rem 1.5rem 1rem;
	}
	dialog::backdrop {
		background: rgb(0 0 0 / 0.4);
	}
	h2 {
		margin-top: 0.75rem;
	}
	td {
		border: 0;
	}
</style>
