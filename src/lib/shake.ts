const REGEX_WORD = /\p{L}{4,}/gu

/** Ms between two moves. */
const TICK = 160

// one random swap inside the word, first and last letters stay: the eye still finds it
export const jiggle = (word: string) => {
	if (Math.random() < 0.6) return word
	const i = 1 + Math.floor(Math.random() * (word.length - 3))
	return word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2)
}

/** Attachment: the letters of every word under `root` keep moving, until detached. */
export const shake = (root: HTMLElement) => {
	const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
		acceptNode: (node) =>
			node.parentElement?.closest('pre, code, kbd, button, .still')
				? NodeFilter.FILTER_REJECT
				: NodeFilter.FILTER_ACCEPT,
	})
	const texts: [Text, string][] = []
	while (walker.nextNode())
		texts.push([walker.currentNode as Text, (walker.currentNode as Text).data])

	const timer = setInterval(() => {
		for (const [node, text] of texts) node.data = text.replace(REGEX_WORD, jiggle)
	}, TICK)
	return () => {
		clearInterval(timer)
		for (const [node, text] of texts) node.data = text
	}
}
