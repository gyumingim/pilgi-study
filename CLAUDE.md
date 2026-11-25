# 정보처리기사 필기 학습 페이지 — 프로젝트 안내 (Claude 용 인수인계)

사용자: 2027년 1~2월 정보처리기사 필기 응시. 하루 1시간, PC·폰. 혼자 쓰는 개인 학습 페이지.
대답은 한국어, 짧게(결론 먼저, 쉬운 말). 전역 규칙은 `~/.claude/CLAUDE.md`.

## 무엇이 있나
- 2027 출제기준 4과목 118차시 + 두문자·학습 계획(s6). 차시마다: 그림으로 이해(단계 애니) → 그림 정리(움직이는 SVG) → 글로 자세히 보기(접힘) → 쪽지시험.
- 쪽지시험: 4지선다 + 인터랙티브(짝·순서·빈칸 드래그, `quizix-s*.js`) + 기출 개념 보강(`quiz-cover-s*.js`, 2020~2022 기출 800 중 797 개념을 원문 없이 새로 출제). 보기 순서는 풀 때마다 섞임(`cbt.js` 의 `PilgiMix`).
- CBT(실전·과목별·진단·빠른10·오답노트), 학습 계획(오늘 카드, 1시간 기본, 이론 끝내기 방식), 용어 툴팁(`glossary-*.js`, PC 호버/폰 탭).
- 배포: https://pilgi-study.a31620504.workers.dev (Cloudflare Workers, 무료). 저장소: github.com/gyumingim/pilgi-study (비공개).

## 파일 구조 (핵심만)
- `index.html` 은 **생성물**: `python tools/integrate_gaps.py` 가 `index-before-gaps.html` + `gap-s*-cards.html` 로 다시 만든다. 그 뒤 `?v=N` 을 한 번에 올린다: `sed -i 's/?v=[0-9]*"/?v=NN"/g' index.html` (파일을 바꾸면 꼭 올려야 브라우저 캐시가 갱신됨).
- 내용: `visual-1a/1b/2/3/4.js`(그림 정리), `scenes-*.js`·`gap-*-scenes.js`(애니), `quiz-*.js`·`questions-*.js`·`applied-*.js`·`gap-*-quiz.js`(문제), `glossary-*.js`.
- 화면 로직: `app.js`(탭·이동) `anim.js`(단계 애니, 폰 맞춤·크게 보기) `quiz.js`(쪽지·인터랙티브 엔진) `study.js`(빈출·계획·오늘 카드) `cbt.js` `ui.js` `glossary.js` `account.js`(동기화).
- 스타일: `app.css` `theme.css`(수험서 지면 톤) `visual.css` `p1.css`.
- 서버: `worker.js`(Cloudflare) — `/local/*` 는 비밀 쿠키 있는 기기만, `/api/*` 진도 동기화(KV `PROGRESS`). `server.js` 는 로컬 전용 계정 서버(따로 동작).
- 동기화 규칙은 `sync-merge.js` 한 곳(worker·server·account 공용): 쌓이는 기록(쪽지 점수·오답·푼 문제·완료·방문·진단·CBT 기록·누적 정답률 `pilgi-stat`·회차 진도 `pilgi-cbt-prog`·복습 `pilgi-review`)은 **항목별 병합**, 지우기는 시각을 남겨(묘비) 되살아나지 않게. 나머지 설정은 키마다 나중 값. 기기별 키(`pilgi-last`·`pilgi-summary`·`pilgi-textopen`·`pilgi-cbt-run`)는 동기화 안 함. 새 쌓이는 키를 만들면 `RULES` 에 병합 규칙을 꼭 넣는다.
- 학습 기록은 `progress.js`(`PilgiData`)로만: 문제를 풀면 `PilgiData.answer(q, ok)` (오답 노트 + 누적 정답률). 오답 = id → `{n, last, ok, okd, del}`, 다른 날 2번 연속 맞히면 뺌. 옛 배열 형식도 읽힌다.
- 작업 규칙 문서: `VISUAL_GUIDE.md` `ANIMVIS_GUIDE.md` `ANIMVIS_ADDENDUM.md` `ANIMVIS_TILES.md` `QUIZIX_GUIDE.md` `COVER_GUIDE.md` `GLOSS_GUIDE.md` `EVAL2_GUIDE.md` 등 — 에이전트에게 일을 줄 때 이 문서를 읽게 한다.

## local/ (git 에 없음 · 절대 커밋/공개 금지)
사용자 개인 PDF 에서 변환한 기출(`qbank-local.js` 1200문항), 해설(`expl-1.js` `expl-2.js` `expl-apply.js`), 차시 매핑(`freq-ids.js`), 비밀 링크(`unlock-link.txt`). 배포본에는 올라가지만 `worker.js` 가 비밀 쿠키 기기에만 준다. 열쇠는 `npx wrangler secret put KEY` 에만 있음.

## 돌리기 · 배포
- 로컬 확인: 이 폴더에서 `python -m http.server 8791 --bind 127.0.0.1` → http://127.0.0.1:8791 (기출 포함, 다른 기기에서 못 들어오게 127.0.0.1 에만). 계정 서버까지: `node server.js`.
- 배포: `sh deploy.sh` (dist/ 를 만들고 `npx wrangler@4 deploy`). dist 의 index.html `?v=` 는 커밋 해시(+작업 트리가 바뀌었으면 시각)로 자동으로 바뀐다(원본 index.html 은 그대로). **작업 트리를 그대로 올리므로, 다른 작업이 반쯤 된 상태면** `git archive HEAD` 로 커밋된 것만 따로 풀고 `local/*.js` 를 복사해 그 안에서 `sh deploy.sh` 한다.
- 커밋은 경로 지정(`git add -A` 금지), force push 금지. 커밋 끝에 `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## 사용자 취향 (지켜야 함)
- 글보다 그림·움직임. 단계 애니는 **자동으로 넘기지 않음**(누를 때만), 그림 속 움직임은 계속.
- 의미 없는 것(기호 표, 이름만 외우는 목록)은 억지로 그림/애니로 바꾸지 않음.
- AI 같지 않은 담백한 수험서 디자인, 큰 글씨, 폰 가로 넘침 0.
- 예시가 있어야 이해됨(기호 표에는 예시 + "한 줄로 읽기").

## 일하는 방식 (이번까지의 교훈)
- 큰 작업은 파일 소유권을 나눠 에이전트 여러 명에게(같은 파일 동시 편집 금지), 끝나면 **만든 사람이 아닌 에이전트가 검사**(사실·계산 재실행). 검사 지적은 반영 전 한 번 더 확인.
- 세션이 끊기면 백그라운드 에이전트가 멈춘다 → 에이전트에게 "조금씩 저장, 편집마다 `node --check`" 를 시킨다.
- 평가 에이전트끼리 브라우저 localStorage 를 공유 → 지우지 말게 한다.
- **공개 파일에 기출 원문 금지**: 새 문제는 같은 개념을 다른 문장·값·보기로. 유사도 검사 스크립트로 확인(보기 4개가 기출과 같으면 다시 쓰기).
- 브라우저 확인은 폰(375)·PC 둘 다. 화면 창이 숨겨져 있으면 rAF·scroll 이벤트가 안 돌 수 있어 setTimeout·직접 이벤트로 시험.

## 남은 것 / 알려진 점
- 기출 3문항(g2020-08-22-044, g2021-05-15-046, g2022-03-05-057)은 원본 그림이 비어 덮지 못함.
- 실제 폰으로는 아직 확인 안 함(폰 폭 브라우저로만 확인).
- 사소: GoF Interpreter 그림에서 결과가 강조보다 조금 먼저 뜸, ORB 그림 점이 상자 위 점선으로 지나감, Decorator 반복 시작에 잠깐 빈 그림.
- 2027 실제 시험은 새 문제가 섞여 100점 보장 불가 → 쪽지 → 기출 회차 → CBT 순으로 권장.

## 지난 작업 (2026-11-24~25, 배포 끝남)
검토·수정을 중간에 멈춤. **REVIEW_20261124.md 를 먼저 읽고 이어서 한다** (11-25 두 번째 멈춤: WIP 브랜치 wip/review-20261125, 배포 안 됨).
