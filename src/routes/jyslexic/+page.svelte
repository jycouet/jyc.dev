<script lang="ts">
	import type { Component } from 'svelte'

	import FontComparison from '#lib/FontComparison.svelte'
	import chars from '#lib/fonts/jyslexic-mono.chars.json'
	import RfcHeader from '#lib/RfcHeader.svelte'
	import { route } from '#lib/ROUTES.ts'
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
		'0 2 3 6 7 9',
		'a e o c',
		'g q y',
		'f t',
		'h n',
	]
	// the alphabet already shows every letter: real sentences here. The \u00a0 keeps ! on its line
	const SENTENCES = [
		'On ne voit bien qu’avec le cœur. L’essentiel est invisible pour les yeux.',
		'Trois tortues trottaient sur trois toits très étroits. 13 et 3, seize\u00a0!',
	]
	// through mdsvex, so they are highlighted like a post's code block
	const MD = import.meta.glob<Component>('./*.md', {
		import: 'default',
		eager: true,
	})
	const Sample = MD['./sample.md']
	const Use = MD['./use.md']
	const SOURCE = 'https://github.com/jycouet/jyc.dev/blob/main'
	const DOWNLOADS = [
		{ name: 'jyslexic Mono', file: 'jyslexic-mono' },
		{ name: 'jyslexic Mono Bold', file: 'jyslexic-mono-bold' },
		{ name: 'jyslexic', file: 'jyslexic' },
		{ name: 'jyslexic Bold', file: 'jyslexic-bold' },
	]
	const font = (file: string) => route('GET /fonts/[file]', { file })

	const hex = (u: number) => `U+${u.toString(16).toUpperCase().padStart(4, '0')}`
</script>

<svelte:head>
	<title>jyslexic · jyc.dev</title>
	<meta
		name="description"
		content="jyslexic and jyslexic Mono, the reading fonts of jyc.dev: forks of OpenDyslexic. Every letter, side by side."
	/>
</svelte:head>

<RfcHeader series="STD" number="0002" category="Typography" date="December 2026" />

<h1 class="jy-mono">jyslexic</h1>
<p class="sub">
	reading fonts for jyc.dev, forked from OpenDyslexic · {VERSION}
</p>

<div class="memo">
	<h2>Introduction</h2>
	<p>
		I made these fonts for my own needs. I am <b>dyslexic</b>, and I like the idea of OpenDyslexic
		more than its look, so I forked it! As it is personal taste, I named it jyslexic! The longer story
		is in
		<a href={route('/blog/[slug]', { slug: 'why-jyslexic' })}>Why jyslexic?</a>
	</p>
	<p>
		Not for you? Read in another font:
		{#each FONTS as font, i (font)}
			{i ? ' ' : ''}<button class="link" onclick={() => setFont(font)}>[{font}]</button>
		{/each}, or press <kbd>f</kbd> anywhere.
	</p>

	<h2>Alphabet</h2>
	<div class="versus">
		{#each SPECIMENS as font (font.name)}
			<figure class={font.cls}>
				<figcaption>
					{font.name} <span class="quiet">· {font.note}</span>
				</figcaption>
				<p class="big">{UPPER}</p>
				<p class="big">{LOWER}</p>
				<p class="big">{DIGITS}</p>
			</figure>
		{/each}
	</div>

	<p>
		Look at the bottom of the <code>0</code> and the <code>d</code>. I like the extra weight
		OpenDyslexic puts there. For my taste, a little less is enough!
	</p>
	<FontComparison sample="weight" />

	<h2>Look-alikes</h2>
	<p>
		Can you tell <b>modern</b> from <b>modem</b>? Depending on the font, I can easily read
		<code>rn</code> as <code>m</code>.
	</p>
	<FontComparison sample="words" />
	<p>Each letter and number has to look like itself and nothing else.</p>
	<div class="versus">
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
				<figcaption>
					{font.name} <span class="quiet">· {font.note}</span>
				</figcaption>
				{#each [13, 15, 18, 24] as size (size)}
					<p class="sample" style="font-size: {size}px">
						<span class="quiet">{size}px</span>
						{SENTENCES.join(' ')}
					</p>
				{/each}
			</figure>
		{/each}
	</div>
	<div class="jy-mono"><Sample /></div>

	<h2>Every glyph</h2>
	<p>
		All {chars.length} characters of jyslexic Mono. Hover one for its code point.
	</p>
	<ol class="jy-mono grid">
		{#each chars as u (u)}
			<li title={hex(u)}>{String.fromCodePoint(u)}</li>
		{/each}
	</ol>

	<h2 id="use-it">Use it</h2>
	<p>
		Take the fonts as they are and keep the license below with them. woff2 is for a website. Link it
		from jyc.dev as below, or host your own copy. ttf installs on your computer, for your editor or
		your documents.
	</p>
	<ul>
		{#each DOWNLOADS as { name, file } (file)}
			<li>
				{name}:
				<a href={font(`${file}.woff2`)} download>[woff2]</a>
				<a href={font(`${file}.ttf`)} download>[ttf]</a>
			</li>
		{/each}
	</ul>
	<Use />
	<p>
		Or start from the source and make your own. The originals are in
		<a href="{SOURCE}/fonts/jyslexic">fonts/jyslexic</a>, every change is in
		<a href="{SOURCE}/scripts/jyslexic.ts">scripts/jyslexic.ts</a>, and
		<code>pnpm font:jyslexic</code> builds them. Changed fonts need a new name.
	</p>

	<h2>License</h2>
	<p>
		Based on OpenDyslexic by Abelardo Gonzalez (<a href="https://opendyslexic.org">
			opendyslexic.org
		</a>), CC BY 3.0, itself built on Bitstream Vera. Both ask for a new name on a changed font, hence
		jyslexic. Full notice:
		<a href="{SOURCE}/fonts/jyslexic/LICENSE.md">LICENSE.md</a>.
	</p>

	<h2>Changes</h2>
	<ul>
		<li>
			v0.6: jyslexic, the proportional sibling from OpenDyslexic: same feet, tighter sides, serifs on I
			and i, more room after r.
		</li>
		<li>v0.5: serifs on I, J, i, j, and j centered in its cell.</li>
		<li>v0.4: tighter cell, 0.704em instead of 0.732em.</li>
		<li>v0.3: tall feet (0, O, D, E) as light as the rest.</li>
		<li>v0.2: lighter feet.</li>
		<li>v0.1: OpenDyslexic Mono, renamed.</li>
	</ul>
</div>

<style>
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
		grid-template-columns: repeat(auto-fill, minmax(11ch, 1fr));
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
