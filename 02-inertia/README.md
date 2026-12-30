# #2 Inertia → Legacy code

Inertia: an object keeps doing what it is doing until a force changes it. The more mass it has, the more force you need.

Legacy code is the same. The "mass" is how many places depend on the same thing. The more places, the more force (time, risk, courage) you need to change it.

## The example

A small online shop with three functions. All of them use VAT (20%):

- `calculatePriceWithVat(price)`: the price of one item with VAT
- `calculateCartTotal(prices)`: the cart total with VAT
- `formatReceipt(total)`: the receipt text

Both files give the same result:

```bash
node legacy.js
node refactored.js
```

```
120
Total: 180 (incl. 20% VAT)
```

## The force: VAT changes to 18%

| | `legacy.js` | `refactored.js` |
|---|---|---|
| Where VAT lives | 3 places: `0.2` twice, `20%` once in the text | 1 place: `VAT_RATE` |
| Lines to change | 3 | 1 |
| Easy to miss one? | Yes | No |

In `legacy.js` it is easy to change the numbers and forget the text. Then the receipt shows the new total with the old rate:

```
Total: 177 (incl. 20% VAT)
```

The code still runs, but the receipt lies.

In `refactored.js` you change one line:

```js
const VAT_RATE = 0.18;
```

and everything follows:

```
118
Total: 177 (incl. 18% VAT)
```

Legacy code is not bad because it is old. It is hard to move because too many things depend on the same hidden value.