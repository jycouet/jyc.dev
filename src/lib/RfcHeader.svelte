<script lang="ts">
	let {
		series = 'Request for Comments',
		number,
		category,
		date,
	}: { series?: string; number: string; category: string; date: string } = $props()
</script>

<div class="rfc">
	<span>Independent Submission</span><span>J-Y. Couet</span>
	<span>{series}: {number}</span><span>jyc.dev</span>
	<span>Category: {category}</span><span>{date}</span>
	<span></span><a href="https://pdsls.dev/at://jyc.dev">at://jyc.dev</a>
</div>

<style>
	.rfc {
		display: grid;
		grid-template-columns: 1fr auto;
		column-gap: 2ch;
		color: var(--quiet);
		margin-top: 1.5rem;
	}
	.rfc :nth-child(even) {
		text-align: right;
	}
	.rfc a {
		color: var(--quiet);
	}
	/* two columns read as a memo header, one column reads as a list */
	@media (max-width: 600px) {
		.rfc {
			font-size: 0.85em;
			column-gap: 1ch;
		}
	}
</style>
