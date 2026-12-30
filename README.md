# Physics in Code

Physics ideas explained through small runnable code examples.

This repository is the companion to my LinkedIn series **Physics in Code**. Each post connects one idea from physics with one idea from software engineering. Each folder here turns that idea into a small example you can run in a few seconds.

All code is written by hand, without AI tools.

## The examples

| # | Physics | Software | Folder |
|---|---|---|---|
| 1 | Schrödinger's cat | "Works on my machine": missing environment variables | [01-schrodingers-cat](01-schrodingers-cat) |
| 2 | Inertia | Legacy code and magic numbers | [02-inertia](02-inertia) |
| 3 | Entropy | Technical debt | [03-entropy](03-entropy) |
| 4 | Interference | Merge conflicts | [04-interference](04-interference) |
| 5 | Relativity | Time zones and UTC | [05-relativity](05-relativity) |
| 6 | Black hole | A module that pulls in everything | [06-black-hole](06-black-hole) |
| 7 | Half-life | Old dependencies | [07-half-life](07-half-life) |
| 8 | Power grid synchronization | Server clock drift | [08-grid-sync](08-grid-sync) |
| 9 | Oil and water | Code that merges well | [09-oil-and-water](09-oil-and-water) |
| 10 | Room acoustics | Same code, different environment (locale) | [10-acoustics](10-acoustics) |

Some examples continue earlier ones: #6 grows out of #3, #7 is the other side of #2, #8 builds on #5, #9 on #4, and #10 comes back to #1.

## Requirements

- Node.js 22.12 or newer (tested on Node.js 24)
- Bash and Git, for examples #4 and #9

No `npm install` needed: the examples use only what comes with Node.js.

## How to run

Each folder has its own README with the commands and the real output. For example:

```bash
cd 05-relativity
TZ=Europe/London node meeting-date.js
TZ=Asia/Yerevan node meeting-date.js
```

## License

[MIT](LICENSE)