<script lang="ts">
	import chars from '#lib/fonts/jyslexic.chars.json'
	import RfcHeader from '#lib/RfcHeader.svelte'
	import { setFont } from '#lib/theme.ts'

	// keep in step with the version in scripts/jyslexic.ts
	const VERSION = 'v0.5'
	const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
	const LOWER = 'abcdefghijklmnopqrstuvwxyz'
	const DIGITS = '0123456789'
	// the pairs a dyslexic reader mixes up, side by side
	const LOOKALIKES = [
		'b d p q',
		'm n u',
		'i l 1 I |',
		'0 O o',
		'rn m',
		'6 9',
		'a e o c',
		'g q y',
		'f t',
		'h n',
	]
	const PANGRAMS = [
		'The quick brown fox jumps over the lazy dog.',
		'Portez ce vieux whisky au juge blond qui fume.',
		'const sales = await repo(User).find({ where: { isSale: true } })',
	]

	const hex = (u: number) => `U+${u.toString(16).toUpperCase().padStart(4, '0')}`
</script>

<svelte:head>
	<title>jyslexic · jyc.dev</title>
	<meta
		name="description"
		content="jyslexic, the reading font of jyc.dev: a fork of OpenDyslexic Mono. Every letter, side by side."
	/>
</svelte:head>

<RfcHeader series="STD" number="0002" category="Typography" date="December 2026" />

<div class="jy">
	<h1>jyslexic</h1>
	<p class="sub">a reading font for jyc.dev, forked from OpenDyslexic Mono · {VERSION}</p>

	<div class="memo">
		<h2>Introduction</h2>
		<p>
			OpenDyslexic gives each letter a heavy bottom, so it stays put and does not flip. I like the idea
			more than the look, so this is my fork: same start, and it will drift from there. The whole site
			reads in it by default. Prefer the classic mono?
			<button class="link" onclick={() => setFont('mono')}>Switch</button>, or press <kbd>f</kbd> anywhere.
		</p>

		<h2>Changes</h2>
		<ul>
			<li>v0.5: j centered in its cell, longer top serifs on i and j.</li>
			<li>v0.4: halfway back on both (0.676em, feet a bit heavier), serifs on I, J, i, j.</li>
			<li>v0.3: tall feet (0, O, D, E) as light as the rest.</li>
			<li>v0.2: less space (0.62em, like mono), lighter feet.</li>
			<li>v0.1: OpenDyslexic Mono, renamed.</li>
		</ul>

		<h2>Alphabet</h2>
		<div class="versus">
			{#each [{ name: 'OpenDyslexic Mono', note: 'the original', cls: 'original' }, { name: 'jyslexic', note: VERSION, cls: '' }] as font (font.name)}
				<figure class={font.cls}>
					<figcaption>{font.name} <span class="quiet">· {font.note}</span></figcaption>
					<p class="big">{UPPER}</p>
					<p class="big">{LOWER}</p>
					<p class="big">{DIGITS}</p>
				</figure>
			{/each}
		</div>

		<h2>Look-alikes</h2>
		<p>The letters that swap places. Each one has to look like itself and nothing else.</p>
		<ul class="pairs">
			{#each LOOKALIKES as pair (pair)}
				<li>{pair}</li>
			{/each}
		</ul>

		<h2>Text</h2>
		{#each [13, 15, 18, 24] as size (size)}
			<p class="sample" style="font-size: {size}px">
				<span class="quiet">{size}px</span>
				{PANGRAMS[0]}
				{PANGRAMS[1]}
			</p>
		{/each}
		<pre><code>{PANGRAMS[2]}</code></pre>

		<h2>Every glyph</h2>
		<p>All {chars.length} characters in the font. Hover one for its code point.</p>
		<ol class="grid">
			{#each chars as u (u)}
				<li title={hex(u)}>{String.fromCodePoint(u)}</li>
			{/each}
		</ol>

		<h2>License</h2>
		<p>
			Based on OpenDyslexic by Abelardo Gonzalez (<a href="https://opendyslexic.org"
				>opendyslexic.org</a
			>), CC BY 3.0, itself built on Bitstream Vera. Both ask for a new name on a changed font, hence
			jyslexic. Full notice:
			<a href="https://github.com/jycouet/jyc.dev/blob/main/fonts/jyslexic/LICENSE.md">LICENSE.md</a>.
		</p>
	</div>
</div>

<style>
	@font-face {
		font-family: 'OpenDyslexic Mono';
		src: url('../../lib/fonts/opendyslexic-mono.woff2') format('woff2');
		font-display: swap;
	}
	/* this page always shows the font, whatever the reader picked */
	.jy {
		--mono: 'jyslexic', ui-monospace, monospace;
		--hand: 'jyslexic', ui-monospace, monospace;
		font-family: var(--mono);
	}
	h1 {
		text-align: center;
		font-size: 2.5em;
		margin: 2.5rem 0 0.25rem;
	}
	.sub {
		text-align: center;
		color: var(--quiet);
	}
	/* the one section that leaves the column: two alphabets need the room */
	.versus {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 2rem 4ch;
		width: min(100vw - 3rem, 1500px);
		margin-left: 50%;
		transform: translateX(-50%);
	}
	figure {
		margin: 0;
	}
	figcaption {
		color: var(--quiet);
		margin-bottom: 0.5rem;
		border-bottom: 1px dashed var(--rule);
	}
	.original .big {
		font-family: 'OpenDyslexic Mono', ui-monospace, monospace;
	}
	.big {
		font-size: clamp(1.3em, 1.9vw, 2em);
		line-height: 1.4;
		overflow-wrap: anywhere;
		margin-bottom: 0.5rem;
	}
	@media (max-width: 700px) {
		.versus {
			grid-template-columns: 1fr;
			width: auto;
			margin-left: 0;
			transform: none;
		}
	}
	.pairs {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(9ch, 1fr));
		gap: 0.5rem 2ch;
		padding: 0;
		font-size: 1.6em;
	}
	.pairs li::before {
		content: none;
	}
	.sample .quiet {
		font-size: 13px;
		margin-right: 1ch;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(2.6em, 1fr));
		gap: 1px;
		padding: 0;
		list-style: none;
		background: var(--rule);
		border: 1px solid var(--rule);
	}
	.grid li {
		display: grid;
		place-items: center;
		aspect-ratio: 1;
		font-size: 1.3em;
		background: var(--ground);
		cursor: default;
	}
	.grid li:hover {
		background: var(--ink);
		color: var(--ground);
	}
</style>
