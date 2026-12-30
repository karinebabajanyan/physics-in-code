#!/usr/bin/env bash
DEMO_DIR=$(mktemp -d)
cd "$DEMO_DIR"
git init -b main
cat > config.js <<'EOF'
const config = {
    timeout: 1000,
    host: 'localhost',
    retries: 3,
};
EOF
git add config.js
git commit -m "feat: add config"

git checkout -b anna
cat > config.js <<'EOF'
const config = {
    timeout: 5000,
    host: 'localhost',
    retries: 3,
};
EOF
git add config.js
git commit -m "feat: increase timeout"

git checkout main
git checkout -b david
cat > config.js <<'EOF'
const config = {
    timeout: 1000,
    host: 'localhost',
    retries: 5,
};
EOF
git add config.js
git commit -m "feat: increase retries"

git checkout main
git merge anna
git merge david --no-edit

cat config.js

echo "Demo repo: $DEMO_DIR"