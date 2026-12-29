# #1 Schrödinger's cat → "Works on my machine"

In Schrödinger's thought experiment, the cat in the box is both alive and dead until you open the box.

Code can be like that too. It works on one computer and fails on another, and you only find out when you run it. Very often the reason is not the code, but the environment: a missing environment variable.

## The example

The same code runs on two "computers". The only difference is the env file:

| File | `CAT_FACTS_URL` |
|---|---|
| `computer-1.env` | set |
| `computer-2.env` | not set |

`open-the-box.js` reads `CAT_FACTS_URL` and gets a random cat fact from [catfact.ninja](https://catfact.ninja).

## Run it

Requirements: Node.js 20.6+ (for `--env-file`).

```bash
node --env-file=computer-1.env open-the-box.js
node --env-file=computer-2.env open-the-box.js
```

### Computer 1: the cat is alive 🐱

```
The first commercially cloned pet was a cat named "Little Nicky." He cost his owner $50,000, making him one of the most expensive cats ever.
```

(The fact is random, so you will see a different one.)

### Computer 2: the cat is dead 💀

```
TypeError: Failed to parse URL from undefined
  [cause]: TypeError: Invalid URL
    code: 'ERR_INVALID_URL',
    input: 'undefined'
```

The code did not change. Only the environment did.