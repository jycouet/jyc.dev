// Switches desktop apps to jyslexic (prose, UI) + jyslexic Mono (code, terminal) and back: pnpm dys [on|off|status]
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { homedir, platform, tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { applyEdits, modify, parse, type JSONPath } from 'jsonc-parser'

const REGEX_INDENT = /\n([ \t]+)"/
const REGEX_GHOSTTY_FONT = /^\s*font-family\s*=/

const HOME = homedir()
const MAC = platform() === 'darwin'
const STATE = join(HOME, '.dys.json')
const FONTS = resolve(import.meta.dirname, '../src/lib/fonts')

const PROSE = 'jyslexic'
const MONO = 'jyslexic Mono'
// jyslexic Mono has no Nerd Font glyphs: the oh-my-posh prompt icons come from this one
const NERD = MAC ? 'CaskaydiaCove Nerd Font Mono' : 'CaskaydiaCove NFM'

type Setting = { id: string; path: JSONPath; dys: string }
type JsonApp = { name: string; file: string; settings: (doc: any) => Setting[] }
type Snapshot = Record<string, Record<string, unknown>>

const at = (doc: any, path: JSONPath) => path.reduce((o, k) => o?.[k], doc)

const appData = process.env.APPDATA ?? ''
const localAppData = process.env.LOCALAPPDATA ?? ''

const jsonApps: JsonApp[] = [
	{
		name: 'T3 Code',
		file: join(HOME, '.t3/userdata/client-settings.json'),
		settings: () => [
			{ id: 'fontFamilySans', path: ['fontFamilySans'], dys: `"${PROSE}"` },
			{ id: 'fontFamilyComposer', path: ['fontFamilyComposer'], dys: `"${PROSE}"` },
			{ id: 'fontFamilyCode', path: ['fontFamilyCode'], dys: `"${MONO}"` },
			{ id: 'fontFamilyTerminal', path: ['fontFamilyTerminal'], dys: `"${MONO}", "${NERD}"` },
		],
	},
	{
		name: 'VS Code',
		file: MAC
			? join(HOME, 'Library/Application Support/Code/User/settings.json')
			: join(appData, 'Code/User/settings.json'),
		settings: () =>
			[
				['editor.fontFamily', `'${MONO}', monospace`],
				['terminal.integrated.fontFamily', `'${MONO}', '${NERD}'`],
				['markdown.preview.fontFamily', `'${PROSE}', sans-serif`],
			].map(([id, dys]) => ({ id, path: [id], dys })),
	},
	{
		name: 'Windows Terminal',
		file: join(
			localAppData,
			'Packages/Microsoft.WindowsTerminal_8wekyb3d8bbwe/LocalState/settings.json',
		),
		settings: (doc) => [
			{ id: 'defaults', path: ['profiles', 'defaults', 'font', 'face'], dys: `${MONO}, ${NERD}` },
			// a profile's own face wins over defaults, so those get switched too
			...((doc?.profiles?.list ?? []) as any[]).flatMap((p, i) =>
				p.font?.face
					? [{ id: p.guid, path: ['profiles', 'list', i, 'font', 'face'], dys: `${MONO}, ${NERD}` }]
					: [],
			),
		],
	},
]

const ghostty = [
	join(HOME, '.config/ghostty/config'),
	join(HOME, 'Library/Application Support/com.mitchellh.ghostty/config'),
].find((f) => MAC && existsSync(f))

const readJson = (file: string) => {
	const text = readFileSync(file, 'utf8')
	return { text, doc: parse(text, [], { allowTrailingComma: true }) }
}

// keep the file's own indentation and comments, only the touched values change
const writeJson = (file: string, text: string, changes: [JSONPath, unknown][]) => {
	const indent = REGEX_INDENT.exec(text)?.[1] ?? '\t'
	const formattingOptions = { insertSpaces: indent[0] === ' ', tabSize: indent.length }
	for (const [path, value] of changes)
		text = applyEdits(text, modify(text, path, value, { formattingOptions }))
	writeFileSync(file, text)
}

const ghosttyLines = (file: string) => readFileSync(file, 'utf8').split('\n')

const setGhosttyFonts = (file: string, fonts: string[]) => {
	const lines = ghosttyLines(file)
	const first = lines.findIndex((l) => REGEX_GHOSTTY_FONT.test(l))
	const rest = lines.filter((l) => !REGEX_GHOSTTY_FONT.test(l))
	rest.splice(first === -1 ? rest.length : first, 0, ...fonts)
	writeFileSync(file, rest.join('\n'))
}

const present = jsonApps.filter((a) => existsSync(a.file))

const USER_FONTS = MAC ? join(HOME, 'Library/Fonts') : join(localAppData, 'Microsoft/Windows/Fonts')

const installFonts = () => {
	const dir = mkdtempSync(join(tmpdir(), 'dys-'))
	const zip = join(dir, 'jyslexic.zip')
	// a running app locks the font file it loaded: a new build goes beside it under a new name
	const files = ['jyslexic', 'jyslexic-bold', 'jyslexic-mono', 'jyslexic-mono-bold'].map((name) => {
		const bytes = readFileSync(join(FONTS, `${name}.ttf`))
		const file = `${name}-${createHash('sha256').update(bytes).digest('hex').slice(0, 8)}.ttf`
		writeFileSync(join(dir, file), bytes)
		return file
	})
	try {
		// bsdtar (macOS, Windows 10+; not Git Bash's GNU tar) picks zip from the extension
		execFileSync(MAC ? 'tar' : join(process.env.SystemRoot ?? 'C:/Windows', 'System32/tar.exe'), [
			'-a',
			'-cf',
			zip,
			'-C',
			dir,
			...files,
		])
		execFileSync('oh-my-posh', ['font', 'install', zip, '--plain'], { stdio: 'inherit' })
	} catch (e) {
		console.warn(`! fonts not installed (${(e as Error).message.split('\n')[0]})`)
	} finally {
		rmSync(dir, { recursive: true, force: true })
	}
	// older builds go once no app holds them, else on a later run
	for (const old of readdirSync(USER_FONTS))
		if (old.startsWith('jyslexic') && !files.includes(old))
			try {
				rmSync(join(USER_FONTS, old))
			} catch {}
}

const on = () => {
	const state: { snapshot: Snapshot } | undefined = existsSync(STATE)
		? JSON.parse(readFileSync(STATE, 'utf8'))
		: undefined
	// already on: keep the first snapshot, else it would save the dys values as "yours"
	const snapshot: Snapshot = state?.snapshot ?? {}
	installFonts()
	for (const app of present) {
		const { text, doc } = readJson(app.file)
		const settings = app.settings(doc)
		// null = not set: JSON drops undefined
		snapshot[app.name] ??= Object.fromEntries(settings.map((s) => [s.id, at(doc, s.path) ?? null]))
		writeJson(
			app.file,
			text,
			settings.map((s) => [s.path, s.dys]),
		)
		console.info(`✓ ${app.name}`)
	}
	if (ghostty) {
		snapshot.Ghostty ??= { lines: ghosttyLines(ghostty).filter((l) => REGEX_GHOSTTY_FONT.test(l)) }
		setGhosttyFonts(ghostty, [`font-family = ${MONO}`, `font-family = ${NERD}`])
		console.info('✓ Ghostty (reload: cmd+shift+,)')
	}
	writeFileSync(STATE, JSON.stringify({ snapshot }, null, 2))
	console.info(`dys on. Back with: pnpm dys off`)
}

const off = () => {
	if (!existsSync(STATE)) return console.info('dys already off')
	const { snapshot } = JSON.parse(readFileSync(STATE, 'utf8')) as { snapshot: Snapshot }
	for (const app of present) {
		const saved = snapshot[app.name]
		if (!saved) continue
		const { text, doc } = readJson(app.file)
		// undefined removes the key: the app falls back to its default
		const changes = app.settings(doc).filter((s) => s.id in saved)
		writeJson(
			app.file,
			text,
			changes.map((s) => [s.path, saved[s.id] ?? undefined]),
		)
		console.info(`✓ ${app.name}`)
	}
	if (ghostty && snapshot.Ghostty) {
		setGhosttyFonts(ghostty, snapshot.Ghostty.lines as string[])
		console.info('✓ Ghostty (reload: cmd+shift+,)')
	}
	rmSync(STATE)
	console.info('dys off')
}

const status = () => {
	console.info(`dys ${existsSync(STATE) ? 'on' : 'off'}`)
	for (const app of present) {
		const { doc } = readJson(app.file)
		for (const s of app.settings(doc))
			console.info(`  ${app.name} ${s.id}: ${JSON.stringify(at(doc, s.path))}`)
	}
	if (ghostty)
		for (const l of ghosttyLines(ghostty).filter((l) => REGEX_GHOSTTY_FONT.test(l)))
			console.info(`  Ghostty ${l.trim()}`)
}

const arg = process.argv[2] ?? (existsSync(STATE) ? 'off' : 'on')
const run = { on, off, status }[arg]
if (!run) {
	console.error('usage: pnpm dys [on|off|status]')
	process.exit(1)
}
run()
