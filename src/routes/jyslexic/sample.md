```ts
const sales: User[] = await repo(User).find({ where: { isSale: true } })

const total = sales.reduce((sum, { amount }) => sum + amount, 0)
const best = sales.toSorted((a, b) => b.amount - a.amount).at(0)

if (best && total > 1000) {
	console.info(`${best.name} leads, ${(total / 100).toFixed(2)} € in total`)
}
```
