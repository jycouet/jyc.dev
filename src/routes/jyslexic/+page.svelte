<script lang="ts">
	import { onMount } from 'svelte'

	import chars from '#lib/fonts/jyslexic-mono.chars.json'
	import RfcHeader from '#lib/RfcHeader.svelte'
	import { shake } from '#lib/shake.ts'
	import { FONTS, setFont } from '#lib/theme.ts'

	// keep in step with the version in scripts/jyslexic.ts
	const VERSION = 'v0.6'
	const SPECIMENS = [
		{ name: 'OpenDyslexic Mono', note: 'the original', cls: 'od-mono' },
		{ name: 'jyslexic Mono', note: VERSION, cls: 'jy-mono' },
		{ name: 'OpenDyslexic', note: 'the original', cls: 'od' },
		{ name: 'jyslexic', note: VERSION, cls: 'jy' },
	]
	const FORKS = SPECIMENS.filter((s) => s.cls.startsWith('jy'))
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
	// the alphabet already shows every letter: these pack the look-alikes into real words
	const SENTENCES = [
		'Bob dipped bread in the pond, and Doug picked plums.',
		'Ill Bill burned modern corn in the barn every morning.',
		'Le bébé de Paul boude, puis quémande du pain doré.',
	]
	// the tokens the post highlighter would emit, so the line reads like a ts block
	const CODE: [string, string][] = [
		['keyword', 'const'],
		['', ' '],
		['constant', 'sales'],
		['punctuation', ':'],
		['', ' '],
		['class-name', 'User'],
		['punctuation', '[]'],
		['', ' '],
		['operator', '='],
		['', ' '],
		['keyword', 'await'],
		['', ' '],
		['function', 'repo'],
		['punctuation', '('],
		['class-name', 'User'],
		['punctuation', ').'],
		['function', 'find'],
		['punctuation', '({'],
		['', ' where'],
		['operator', ':'],
		['punctuation', ' {'],
		['', ' isSale'],
		['operator', ':'],
		['', ' '],
		['boolean', 'true'],
		['punctuation', ' } })'],
	]

	const hex = (u: number) => `U+${u.toString(16).toUpperCase().padStart(4, '0')}`

	// moving by default, still for readers who asked for less motion
	let shaking = $state(true)
	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) shaking = false
	})
</script>

<svelte:head>
	<title>jyslexic · jyc.dev</title>
	<meta
		name="description"
		content="jyslexic and jyslexic Mono, the reading fonts of jyc.dev: forks of OpenDyslexic. Every letter, side by side."
	/>
</svelte:head>

<RfcHeader series="STD" number="0002" category="Typography" date="December 2026" />

<div {@attach shaking && shake}>
	<h1 class="jy-mono">jyslexic</h1>
	<p class="sub">reading fonts for jyc.dev, forked from OpenDyslexic · {VERSION}</p>

	<!-- before the numbered sections, like a memo's status: it explains what the reader sees first -->
	<section class="front">
		<h2>Moving letters</h2>
		<p>
			Yes, the letters on this page move. I read it just fine like this, and if you are dyslexic like
			me, it is probably no problem for you either :) Victor Widell shows the idea in <a
				href="https://geon.github.io/programming/2016/03/03/dsxyliea">Dsxyliea</a
			>: the first and last letters stay, the middle keeps swapping, and you can still read it.
		</p>
		<!-- same length both ways, on its own line: toggling never reflows the text -->
		<p>
			<button class="link" aria-pressed={shaking} onclick={() => (shaking = !shaking)}
				>{shaking ? '[stop the letters]' : '[move the letters]'}</button
			>
		</p>
	</section>

	<div class="memo">
		<h2>Introduction</h2>
		<p>
			OpenDyslexic gives each letter a heavy bottom, so it stays put and does not flip. I like the idea
			more than the look, so these are my forks: jyslexic Mono, one cell per letter, and jyslexic, each
			letter its own width. Same start, and they will drift from there. The whole site reads in
			jyslexic Mono by default. Pick another:
			{#each FONTS as font, i (font)}
				{i ? ' ' : ''}<button class="link" onclick={() => setFont(font)}>[{font}]</button>
			{/each}, or press <kbd>f</kbd> anywhere.
		</p>

		<h2>Alphabet</h2>
		<div class="versus still">
			{#each SPECIMENS as font (font.name)}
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
		<div class="versus still">
			{#each FORKS as font (font.name)}
				<figure class={font.cls}>
					<figcaption>{font.name}</figcaption>
					<ul class="pairs">
						{#each LOOKALIKES as pair (pair)}
							<li>{pair}</li>
						{/each}
					</ul>
				</figure>
			{/each}
		</div>

		<h2>Text</h2>
		<div class="versus">
			{#each SPECIMENS as font (font.name)}
				<figure class={font.cls}>
					<figcaption class="still">{font.name} <span class="quiet">· {font.note}</span></figcaption>
					{#each [13, 15, 18, 24] as size (size)}
						<p class="sample" style="font-size: {size}px">
							<span class="quiet">{size}px</span>
							{SENTENCES.join(' ')}
						</p>
					{/each}
				</figure>
			{/each}
		</div>
		<pre class="jy-mono" data-language="ts"><code
				>{#each CODE as [kind, text], i (i)}{#if kind}<span class="tok {kind}">{text}</span
						>{:else}{text}{/if}{/each}</code
			></pre>

		<h2>Every glyph</h2>
		<p>All {chars.length} characters of jyslexic Mono. Hover one for its code point.</p>
		<ol class="jy-mono still grid">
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

		<h2>Changes</h2>
		<ul>
			<li>
				v0.6: jyslexic, the proportional sibling from OpenDyslexic: same feet, tighter sides, serifs on
				I and i, more room after r so rn does not read as m.
			</li>
			<li>v0.5: serifs on I, J, i, j, and j centered in its cell.</li>
			<li>v0.4: tighter cell, 0.704em instead of 0.732em.</li>
			<li>v0.3: tall feet (0, O, D, E) as light as the rest.</li>
			<li>v0.2: lighter feet.</li>
			<li>v0.1: OpenDyslexic Mono, renamed.</li>
		</ul>
	</div>
</div>

<style>
	@font-face {
		font-family: 'OpenDyslexic Mono';
		src: url('../../lib/fonts/opendyslexic-mono.woff2') format('woff2');
		font-display: swap;
	}
	@font-face {
		font-family: 'OpenDyslexic';
		src: url('../../lib/fonts/opendyslexic.woff2') format('woff2');
		font-display: swap;
	}
	/* the specimens show their font, the prose follows the reader's pick */
	.od-mono {
		--mono: 'OpenDyslexic Mono', ui-monospace, monospace;
	}
	.jy-mono {
		--mono: 'jyslexic Mono', ui-monospace, monospace;
	}
	.od {
		--mono: 'OpenDyslexic', sans-serif;
	}
	.jy {
		--mono: 'jyslexic', sans-serif;
	}
	:is(.od-mono, .jy-mono, .od, .jy) {
		font-family: var(--mono);
	}
	figcaption {
		font-family: var(--text);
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
	.front h2 {
		margin: 1.5rem 0 0.25rem;
	}
	.front p {
		max-width: 68ch;
	}
	/* the sections that leave the column: two fonts side by side need the room */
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
