#!/usr/bin/env bash
DEMO_DIR=$(mktemp -d)
cd "$DEMO_DIR"
git init -b main
echo "const greeting = 'Hello';" > greeting.js
git add greeting.js
git commit -m "feat: add greeting"

git checkout -b anna
echo "const greeting = 'Hello, world';" > greeting.js
git add greeting.js
git commit -m "feat: greet the world"

git checkout main
git checkout -b david
echo "const greeting = 'Hi there';" > greeting.js
git add greeting.js
git commit -m "feat: use a friendlier greeting"

git checkout main
git merge anna
git merge david

cat greeting.js

echo "Demo repo: $DEMO_DIR"