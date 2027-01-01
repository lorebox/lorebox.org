#!/usr/bin/env bash
set -euo pipefail
[[ $1 =~ ^v[0-9.]+$ ]]
base="lorebox.org-$1"
[[ -f dist/index.html && ! -L dist ]]
unexpected=$(find dist ! -type f ! -type d -print -quit)
[[ -z $unexpected ]] || { echo "Unsupported site entry: $unexpected" >&2; exit 1; }
mkdir out
tar -czf "out/$base.tar.gz" -C dist .
(cd dist && zip -qr "../out/$base.zip" .)
check=$(mktemp -d)
trap 'rm -rf "$check"' EXIT
mkdir "$check/tar"
tar -xzf "out/$base.tar.gz" -C "$check/tar"
unzip -q "out/$base.zip" -d "$check/zip"
diff -r dist "$check/tar"
diff -r dist "$check/zip"
(cd out && sha256sum "$base.tar.gz" "$base.zip" > SHA256SUMS)
