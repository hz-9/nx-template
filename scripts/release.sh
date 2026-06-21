#!/bin/bash
# ====================================================
# Release script for publishing packages
# ====================================================

set -e

echo "=== Step 1: Record current versions ==="
for pkg in packages/*/; do
  pkg_name=$(basename "$pkg")
  current_version=$(node -p "require('${pkg}package.json').version")
  echo "  ${pkg_name}: ${current_version}"
done

echo "=== Step 2: Bump versions via changesets ==="
pnpm changeset version

echo "=== Step 3: Update lockfile ==="
pnpm install --lockfile-only

echo "=== Step 4: Detect changed packages ==="
tags=""
for pkg in packages/*/; do
  pkg_name=$(basename "$pkg")
  new_version=$(node -p "require('${pkg}package.json').version")
  tags="${tags} ${pkg_name}@${new_version}"
done

echo "  Tags to create:${tags}"

echo "=== Step 5: Git commit and tag ==="
git add .
git commit -m "chore: version bump"
for tag in ${tags}; do
  git tag "${tag}"
done

echo "=== Step 6: Publish (dry-run, uncomment to enable) ==="
# pnpm publish -r --access public
# git push --follow-tags

echo "=== Done ==="
