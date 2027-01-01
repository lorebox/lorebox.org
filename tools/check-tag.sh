#!/usr/bin/env bash
set -euo pipefail
tag=$1
[[ $3 == true && $4 == false ]] || { echo 'Expected a new tag' >&2; exit 1; }
[[ $tag =~ ^v([1-9][0-9]{3})\.([0-9]{2})\.([0-9]{2})(\.[1-9][0-9]*)?$ ]] ||
  { echo 'Invalid release tag' >&2; exit 1; }
date -u -d "${BASH_REMATCH[1]}-${BASH_REMATCH[2]}-${BASH_REMATCH[3]}" +%F >/dev/null
commit=$(git rev-parse --verify "refs/tags/$tag^{commit}")
[[ $commit == "$(git rev-parse --verify "$2^{commit}")" ]] ||
  { echo 'Tag target changed' >&2; exit 1; }
git merge-base --is-ancestor "$commit" refs/remotes/origin/main ||
  { echo 'Tag is outside main history' >&2; exit 1; }
echo "$commit"
