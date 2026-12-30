# #4 Interference → Merge conflicts

When two waves meet at the same point, they add up. This is interference. If they meet in different places, nothing special happens: each wave just goes its own way.

Code changes work the same way. Two developers can change the same file without any problem, if they change different lines. But when they change the **same line**, the changes "interfere", and Git cannot decide alone which one to keep.

## How Git decides

Git does not compare the two branches with each other. It compares each branch with their **common ancestor**, the last commit they both started from:

- only one side changed the line → Git takes that change
- both sides changed the same line → conflict

## The example

`create-conflict.sh` builds a small demo repo in a temporary folder, so your real repo stays untouched:

```
          anna:  'Hello, world'
         /
main: 'Hello'
         \
          david: 'Hi there'
```

1. `main` has one line: `const greeting = 'Hello';` (the common ancestor)
2. Anna changes it to `'Hello, world'` on her branch
3. David starts from the same ancestor and changes it to `'Hi there'`
4. Both branches are merged into `main`

## Run it

```bash
bash create-conflict.sh
```

The end of the output:

```
Updating 765a8ca..283c7a8
Fast-forward
 greeting.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
Auto-merging greeting.js
CONFLICT (content): Merge conflict in greeting.js
Automatic merge failed; fix conflicts and then commit the result.
<<<<<<< HEAD
const greeting = 'Hello, world';
=======
const greeting = 'Hi there';
>>>>>>> david
Demo repo: /tmp/tmp.PFofJUi16R
```

(The commit hashes and the folder name will be different on your machine.)

- **Anna's merge** is a `Fast-forward`. `main` had not changed since the ancestor, so Git just moved `main` forward to Anna's commit.
- **David's merge** is a `CONFLICT`. Now `main` has Anna's line, David has his own, and both changed the same line.

## Reading the markers

```
<<<<<<< HEAD
const greeting = 'Hello, world';     ← what main has now (Anna's change)
=======
const greeting = 'Hi there';         ← what we are bringing in (David's change)
>>>>>>> david
```

`HEAD` means "the branch I am on now". Git does not say `anna` here, because Anna's change is already part of `main`.

## Resolving it

A conflict is not an error. It is Git saying: "two people had different ideas about the same thing, please talk".

The fix is not "take mine" or "take theirs" without thinking. Anna and David talk, and decide together. Maybe the answer is one of them, maybe it is something new:

```bash
cd /tmp/tmp.PFofJUi16R              # the path from "Demo repo:"
```

Open `greeting.js`, remove the markers and write the line you agreed on, for example:

```js
const greeting = 'Hi there, world';
```

Then finish the merge:

```bash
git add greeting.js
git commit -m "merge: combine both greetings"
```

The demo repo is in a temporary folder, so you can delete it after, or just leave it: the system cleans it up.