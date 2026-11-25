#!/bin/sh
# 배포본(dist/) 만들고 Cloudflare 에 올린다. 사용: sh deploy.sh
# - 공개 파일: index.html 이 부르는 js/css
# - 개인 기출(local/*.js): dist/local/ 에 넣지만, worker.js 가 비밀 열쇠 쿠키 있는 기기에만 준다
#   (열쇠가 없는 사람에게는 빈 파일 → 기출 없는 공개판으로 보임)
# - 계정 서버(server.js)·계정 데이터(data/)는 올리지 않는다.
set -e
cd "$(dirname "$0")"
rm -rf dist && mkdir -p dist/local
cp index.html dist/index.html
for f in $(grep -o '\(src\|href\)="[^"]*\.\(js\|css\)' dist/index.html | sed 's/.*="//' | sort -u); do
  case "$f" in
    local/*) [ -f "$f" ] && cp "$f" "dist/$f" ;;
    *) cp "$f" dist/ ;;
  esac
done
# 브라우저 캐시 갱신: dist 의 ?v= 를 커밋 해시로 (작업 트리가 커밋과 다르면 시각을 덧붙임, git 이 없으면 시각만). 원본 index.html 은 그대로
V=$(git rev-parse --short HEAD 2>/dev/null || true)
if [ -z "$V" ]; then V=$(date +%Y%m%d%H%M)
elif [ -n "$(git status --porcelain -- . ':!dist' 2>/dev/null)" ]; then V="$V-$(date +%Y%m%d%H%M)"; fi
sed -i "s/?v=[0-9A-Za-z-]*\"/?v=$V\"/g" dist/index.html
echo "?v=$V"
npx -y wrangler@4 deploy
