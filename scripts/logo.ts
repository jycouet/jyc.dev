// Writes the favicon and the share image from the vector wordmark in src/lib/logo.ts
import { writeFileSync } from 'node:fs'

import { bold, H, NUIT, png, regular, text, W, wordmark } from '../src/lib/server/og.ts'

const FAVICON = 'src/lib/assets/favicon.svg'
const SHARE = 'static/og.png'
const TOUCH = 'static/apple-touch-icon.png'

const JOUR_L1 = '#c1381e'

// favicon: the J alone, one thick shadow line (two blur at 16px), dark-tab colour from the system
const j = wordmark('J', 'solid', () => 'var(--c)')
const [jx, jy] = j.viewBox.split(' ').map(Number)
const side = Math.max(j.w, j.h)
const square = `${jx - (side - j.w) / 2} ${jy - (side - j.h) / 2} ${side} ${side}`
writeFileSync(
	FAVICON,
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${square}"><style>svg{--c:${JOUR_L1}}@media (prefers-color-scheme: dark){svg{--c:${NUIT.l[0]}}}</style>${j.body}</svg>\n`,
)

// home screen icon: iOS fills transparency with black and rounds the corners itself, so a full square
const big = wordmark('J', 'double', () => NUIT.l[0])
const inner = 112
writeFileSync(
	TOUCH,
	png(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
<rect width="180" height="180" fill="${NUIT.ground}"/>
<g transform="translate(${(180 - (inner * big.w) / big.h) / 2} ${(180 - inner) / 2}) scale(${inner / big.h})">${big.body}</g>
</svg>`),
)

const word = wordmark('JYC.DEV', 'double', (i) => NUIT.l[i])
const width = 940
const scale = width / word.w
const top = 195
const c = W / 2
writeFileSync(
	SHARE,
	png(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${NUIT.ground}"/>
${text(regular, 'Independent Submission', 22, c, 115, NUIT.quiet, 'center')}
<g transform="translate(${(W - width) / 2} ${top}) scale(${scale})">${word.body}</g>
<line x1="130" x2="1070" y1="${top + word.h * scale + 50}" y2="${top + word.h * scale + 50}" stroke="${NUIT.rule}" stroke-width="2" stroke-dasharray="8 8"/>
${text(bold, 'The JYC Protocol', 46, c, top + word.h * scale + 120, NUIT.ink, 'center')}
${text(regular, 'Svelte maintainer, Remult nerd, citizen of the atmosphere', 24, c, top + word.h * scale + 165, NUIT.quiet, 'center')}
</svg>`),
)

console.info(`${FAVICON}, ${TOUCH}, ${SHARE}`)
