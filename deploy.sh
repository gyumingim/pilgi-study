#!/bin/sh
# 정적 배포본(dist/) 만들고 Cloudflare 에 올린다. 사용: sh deploy.sh
# 개인 기출(local/), 계정 서버(server.js), 계정 데이터(data/)는 넣지 않는다.
set -e
cd "$(dirname "$0")"
rm -rf dist && mkdir dist
sed '/src="local\//d' index.html > dist/index.html
for f in $(grep -o '\(src\|href\)="[^"]*\.\(js\|css\)' dist/index.html | sed 's/.*="//' | sort -u); do cp "$f" dist/; done
npx -y wrangler@4 deploy
