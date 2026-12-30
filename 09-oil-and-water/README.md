# #9 Oil and water → Changes that mix

Oil and water do not mix. You can shake them, but they separate again. An **emulsifier**, like the egg yolk in mayonnaise, changes this: it holds both together, so they can mix.

In [#4](../04-interference), two people changed the same line and Git stopped with a conflict. But often people do not even change the same *thing*, only the same *line*. Then the structure of the code decides if the changes mix or not.

## The example

Anna and David both change the same `config` object, but different values:

- Anna: `timeout` from `1000` to `5000`
- David: `retries` from `3` to `5`

Two scripts run the same story, with one difference: how `config.js` is written.

| Script | `config.js` |
|---|---|
| `one-line.sh` | `const config = { timeout: 1000, host: 'localhost', retries: 3 };` |
| `one-per-line.sh` | the same object, one key per line |

## Run it

```bash
bash one-line.sh
bash one-per-line.sh
```

`one-line.sh`, the end of the output:

```
Auto-merging config.js
CONFLICT (content): Merge conflict in config.js
Automatic merge failed; fix conflicts and then commit the result.
<<<<<<< HEAD
const config = { timeout: 5000, host: 'localhost', retries: 3 };
=======
const config = { timeout: 1000, host: 'localhost', retries: 5 };
>>>>>>> david
```

`one-per-line.sh`, the end of the output:

```
Auto-merging config.js
Merge made by the 'ort' strategy.
 config.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
const config = {
    timeout: 5000,
    host: 'localhost',
    retries: 5,
};
```

Same people, same changes. In the first case, Git sees one changed line on both sides, so it cannot decide. In the second case, the changes are on different lines, and Git merges them alone. The result has both.

Git compares **lines**, not values.

Note: in the example, the `host` line is between the two changed lines. If two changed lines touch each other, Git can still treat them as one block and give a conflict.

## Emulsifiers for code

- **One thing per line**: object keys, array items, imports, function parameters in long lists
- **Small files and small functions** (see [#6](../06-black-hole)): fewer people work in the same place
- **Small, frequent commits and pulls**: changes meet early, while they are still small
- **Talk**: if you know someone is working in the same file, a short message saves a long conflict

Changes do not mix by themselves. You can write code that helps them mix.