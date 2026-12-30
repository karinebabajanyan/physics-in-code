#!/usr/bin/env bash
DEMO_DIR=$(mktemp -d)
cd "$DEMO_DIR"
git init -b main
echo "const config = { timeout: 1000, host: 'localhost', retries: 3 };" > config.js
git add config.js
git commit -m "feat: add config"

git checkout -b anna
echo "const config = { timeout: 5000, host: 'localhost', retries: 3 };" > config.js
git add config.js
git commit -m "feat: increase timeout"

git checkout main
git checkout -b david
echo "const config = { timeout: 1000, host: 'localhost', retries: 5 };" > config.js
git add config.js
git commit -m "feat: increase retries"

git checkout main
git merge anna
git merge david

cat config.js

echo "Demo repo: $DEMO_DIR"