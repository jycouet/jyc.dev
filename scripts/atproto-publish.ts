// Publishes the blog as standard.site records on my PDS. Rerun = update, rkeys are derived from the posts.
//   ATPROTO_APP_PASSWORD=... pnpm atproto:publish [--dry] [--announce <slug>]
import { hash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { AtpAgent, BlobRef, ComAtprotoRepoGetRecord } from '@atproto/api'
import { createServer } from 'vite'

import type { Post } from '../src/lib/server/posts.ts'

const REGEX_FM_END = /\n---\n/
const REGEX_BSKY_POST = /^https:\/\/bsky\.app\/profile\/([^/]+)\/post\/([^/?#]+)/

const args = process.argv.slice(2)
const dry = args.includes('--dry')
const announce = args.includes('--announce') ? args[args.indexOf('--announce') + 1] : undefined

const password = process.env.ATPROTO_APP_PASSWORD
if (!password && !dry) throw new Error('ATPROTO_APP_PASSWORD is missing (or pass --dry)')

// through vite, so posts compile with the same mdsvex plugin as the site
const vite = await createServer({
	server: { middlewareMode: true },
	appType: 'custom',
	logLevel: 'error',
})
const { posts, postText } = (await vite.ssrLoadModule('/src/lib/server/posts.ts')) as {
	posts: Post[]
	postText: (slug: string) => string
}
const site = await vite.ssrLoadModule('/src/lib/site.ts')
const { postOg, publicationIcon } = (await vite.ssrLoadModule(
	'/src/lib/server/og.ts',
)) as typeof import('../src/lib/server/og.ts')
await vite.close()

const didDoc = await (await fetch(`https://plc.directory/${site.DID}`)).json()
const pds: string = didDoc.service.find(
	(s: { id: string }) => s.id === '#atproto_pds',
).serviceEndpoint

const agent = new AtpAgent({ service: pds })
if (!dry) await agent.login({ identifier: site.HANDLE, password: password! })

const getRecord = async (collection: string, rkey: string) => {
	try {
		const { data } = await agent.com.atproto.repo.getRecord({ repo: site.DID, collection, rkey })
		return data.value as Record<string, unknown>
	} catch (error) {
		if (!(error instanceof ComAtprotoRepoGetRecord.RecordNotFoundError)) throw error
		return undefined
	}
}

const iconBlob = async (bytes: Uint8Array, current: unknown) => {
	// AT Protocol blob CIDs contain the SHA-256 digest of the original bytes.
	if (
		current instanceof BlobRef &&
		current.mimeType === 'image/png' &&
		hash('sha256', bytes, 'buffer').equals(current.ref.multihash.digest)
	)
		return current
	if (dry) return null // Mark the icon as changed without uploading it.
	return (await agent.uploadBlob(bytes, { encoding: 'image/png' })).data.blob
}

// key order and updatedAt must not count as a change
const canon = (v: unknown): unknown =>
	Array.isArray(v)
		? v.map(canon)
		: v && typeof v === 'object'
			? Object.fromEntries(
					Object.entries(v)
						.filter(([k]) => k !== 'updatedAt')
						.sort(([a], [b]) => a.localeCompare(b))
						.map(([k, x]) => [k, canon(x)]),
				)
			: v
const same = (a: Record<string, unknown> | undefined, b: Record<string, unknown>) =>
	!!a && JSON.stringify(canon(a)) === JSON.stringify(canon(b))

const put = async (
	collection: string,
	rkey: string,
	record: Record<string, unknown>,
	icon?: Uint8Array,
) => {
	const current = await getRecord(collection, rkey)
	if (icon) record.icon = await iconBlob(icon, current?.icon)
	if (same(current, record)) return console.info(`=  ${collection}/${rkey}`)
	const value = current ? { ...record, updatedAt: new Date().toISOString() } : record
	console.info(`${current ? '~ ' : '+ '} ${collection}/${rkey}`)
	if (!dry)
		await agent.com.atproto.repo.putRecord({ repo: site.DID, collection, rkey, record: value })
}

const strongRef = async (url: string) => {
	const m = url.match(REGEX_BSKY_POST)
	if (!m) throw new Error(`not a bsky post url: ${url}`)
	const did = m[1].startsWith('did:')
		? m[1]
		: (await agent.com.atproto.identity.resolveHandle({ handle: m[1] })).data.did
	const uri = `at://${did}/app.bsky.feed.post/${m[2]}`
	const { data } = await agent.com.atproto.repo.getRecord({
		repo: did,
		collection: 'app.bsky.feed.post',
		rkey: m[2],
	})
	return { uri, cid: data.cid! }
}

if (announce) {
	const post = posts.find((p) => p.slug === announce)
	if (!post) throw new Error(`no post ${announce}`)
	if (post.bsky) throw new Error(`${announce} is already announced: ${post.bsky}`)
	const url = `${site.SITE_URL}/blog/${post.slug}`
	console.info(`announce ${url}`)
	// the card image, same as the page's og:image
	const og = postOg(post)
	console.info(`   thumb ${Math.round(og.byteLength / 1024)} KB`)
	if (!dry) {
		const { data: thumb } = await agent.uploadBlob(og, { encoding: 'image/png' })
		const res = await agent.post({
			text: post.title,
			embed: {
				$type: 'app.bsky.embed.external',
				external: {
					uri: url,
					title: post.title,
					description: post.description,
					thumb: thumb.blob,
				},
			},
		})
		post.bsky = `https://bsky.app/profile/${site.HANDLE}/post/${res.uri.split('/').pop()}`
		const file = `src/content/blog/${post.slug}.md`
		writeFileSync(
			file,
			readFileSync(file, 'utf8').replace(REGEX_FM_END, `\nbsky: ${post.bsky}\n---\n`),
		)
		console.info(`   ${post.bsky} (written in ${file}, commit it)`)
	}
}

await put(
	'site.standard.publication',
	site.PUBLICATION.rkey,
	{
		$type: 'site.standard.publication',
		url: site.SITE_URL,
		name: site.PUBLICATION.name,
		description: site.PUBLICATION.description,
		preferences: { showInDiscover: true },
	},
	publicationIcon(),
)

for (const post of posts) {
	await put('site.standard.document', post.rkey, {
		$type: 'site.standard.document',
		site: site.PUBLICATION_URI,
		path: `/blog/${post.slug}`,
		title: post.title,
		description: post.description,
		publishedAt: `${post.date}T00:00:00.000Z`,
		tags: post.tags,
		textContent: postText(post.slug),
		...(post.bsky ? { bskyPostRef: await strongRef(post.bsky) } : {}),
	})
}
