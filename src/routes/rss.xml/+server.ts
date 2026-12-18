import { posts } from '#lib/server/posts.ts'
import { PUBLICATION, SITE_URL } from '#lib/site.ts'

const REGEX_XML = /[<>&'"]/g
const XML: Record<string, string> = {
	'<': '&lt;',
	'>': '&gt;',
	'&': '&amp;',
	"'": '&apos;',
	'"': '&quot;',
}
const esc = (s: string) => s.replace(REGEX_XML, (c) => XML[c])

export const prerender = true

export const GET = () => {
	const items = posts
		.map(
			(p) => `<item>
<title>${esc(p.title)}</title>
<link>${SITE_URL}/blog/${p.slug}</link>
<guid>${SITE_URL}/blog/${p.slug}</guid>
<pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate>
<description>${esc(p.description)}</description>
</item>`,
		)
		.join('\n')

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>${PUBLICATION.name}</title>
<link>${SITE_URL}</link>
<description>${esc(PUBLICATION.description)}</description>
${items}
</channel>
</rss>`

	return new Response(xml, { headers: { 'content-type': 'application/rss+xml' } })
}
