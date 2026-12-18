<script lang="ts">
	// ANSI Shadow figlet, one column block per letter so each takes its own colour
	const LETTERS = [
		['     ██╗', '     ██║', '     ██║', '██   ██║', '╚█████╔╝', ' ╚════╝ '],
		['██╗   ██╗', '╚██╗ ██╔╝', ' ╚████╔╝ ', '  ╚██╔╝  ', '   ██║   ', '   ╚═╝   '],
		[' ██████╗', '██╔════╝', '██║     ', '██║     ', '╚██████╗', ' ╚═════╝'],
		['   ', '   ', '   ', '   ', '██╗', '╚═╝'],
		['██████╗ ', '██╔══██╗', '██║  ██║', '██║  ██║', '██████╔╝', '╚═════╝ '],
		['███████╗', '██╔════╝', '█████╗  ', '██╔══╝  ', '███████╗', '╚══════╝'],
		['██╗   ██╗', '██║   ██║', '██║   ██║', '╚██╗ ██╔╝', ' ╚████╔╝ ', '  ╚═══╝  '],
	]
	const NL = '\n'
</script>

<pre
	class="mark"
	aria-label="jyc.dev"
	role="img">{#each LETTERS[0] as _, row (row)}{#each LETTERS as letter, i (i)}<span
				style="color: var(--l{i + 1})">{letter[row]}</span
			>{/each}{NL}{/each}</pre>

<style>
	.mark {
		/* box drawing is not in the latin subset of the body face: one font for every cell keeps columns true */
		font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
		font-size: min(15px, calc((100vw - 2.5rem) / 34));
		line-height: 1;
		width: fit-content;
		max-width: 100%;
		margin: 2.5rem auto 1.5rem;
		overflow: hidden;
	}
	span {
		transition: color 0.4s ease-out;
	}
</style>
