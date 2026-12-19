```ts
const sales = await repo(User).find({ where: { isSale: true } })

console.info(sales.map((c) => c.handle))
```
