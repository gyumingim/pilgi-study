# 쪽지시험 ⊇ 기출 개념, 차시 그림 ⊇ 쪽지시험 개념

사용자 요청: "차시 애니메이션에 모든 쪽지시험 내용이 나오게 하고, 쪽지시험 100점 맞으면 기출도 100점 맞을 수 있게 만들어 줘."
목표 두 겹:
1. **기출 → 쪽지시험**: 2020~2022 기출 800문항(로컬 전용) 각각이 묻는 **개념·함정**을, 그 차시 쪽지시험의 어떤 문제가 반드시 묻도록 한다. 쪽지 만점이면 그 기출들을 풀 수 있어야 한다.
2. **쪽지시험 → 차시 그림**: 쪽지시험(기존 + 새로 만든 것)이 묻는 모든 개념이 차시의 **보이는 부분**(그림으로 이해·애니메이션 장면 = scenes-*.js / gap-*-scenes.js, 또는 그림 정리 = visual-*.js 의 CardVisual)에 나와야 한다. 접힌 「글로 자세히 보기」에만 있는 것은 안 됨.

## 입력
- 기출: `local/qbank-local.js` (window.QBank, id `gYYYY-MM-DD-NNN`, 필드 q·code·img·o·a·acc·e), 해설 `local/expl-1.js`, `local/expl-2.js` (window.QBankExpl). `old:true` 문항(2018~2019)은 제외.
- 기출 → 차시 매핑: `local/freq-ids.js` (window.PilgiFreqIds = {차시 제목: [기출 id…]}).
- 기존 쪽지: `quiz-s1a.js quiz-s1b.js quiz-s2.js quiz-s3.js quiz-s4.js quiz-extra-solid.js gap-s*-quiz.js applied-s*.js questions-s*.js` (window.QBank, topic = 차시 제목 앞부분) + 인터랙티브 `quizix-s*.js` (window.QuizIX).
- 차시 화면: `index.html` 카드, `visual-*.js`(CardVisual[제목]), `scenes-*.js`·`gap-*-scenes.js`(애니 장면, 제목으로 등록).

## 저작권·개인정보 (중요)
기출은 사용자 개인 PDF 에서 온 비공개 자료다. 새 쪽지 문제와 그림은 **공개 배포**된다. 그러므로
- 기출 문장·보기·코드·표를 **그대로 옮기지 않는다**. 같은 개념을 **다른 상황·다른 값·다른 문장**으로 새로 만든다(코드 문제는 다른 코드, 계산은 다른 숫자).
- 보고서에도 기출 문장을 길게 인용하지 않는다(id 와 개념 이름만).

## 할 일 (차시마다)
1. 그 차시 기출들을 읽고, 각 문항이 묻는 **개념 + 정답 근거 + 매력적 오답(함정)** 을 한 줄로 정리한다.
2. 그 차시 쪽지(QBank topic + QuizIX topic) 중 그 개념·함정을 묻는 문제가 있는지 본다. 없으면 **새 4지선다 문제**를 만든다(같은 함정을 오답 보기로 포함). 한 문제가 여러 기출 개념을 묶어도 된다. 응용(계산·코드)은 `level:'응용'`.
3. 쪽지 전체(기존 + 새것)가 묻는 개념이 그 차시의 보이는 그림(그림 정리 / 애니 장면)에 있는지 본다. 없으면 담당 visual 파일의 그 차시 CardVisual 에 **짧은 그림/칸**으로 넣는다(VISUAL_GUIDE.md, ANIMVIS_GUIDE.md, ANIMVIS_TILES.md 규칙: CSS 변수만, 이모지·리터럴 색 금지, 핵심어 K()/<span class="k">, SVG 글자 ≥13, 폰 340px). 움직임이 의미 있으면 움직임, 아니면 그림+짧은 글. 차시 글과 다른 사실 금지.

## 새 쪽지 문제 파일
`quiz-cover-s{N}.js` (담당 과목 파일만, 1과목은 두 에이전트가 `quiz-cover-s1a.js` / `quiz-cover-s1b.js`):
```js
// 기출 개념 보강 쪽지 (원문 아님 · 같은 개념을 새로 출제)
window.QBank = (window.QBank || []).concat([
  { id: 'cv2-001', s: 3, topic: '정규화', q: '…', o: ['…','…','…','…'], a: 2, e: '해설(왜 정답, 왜 함정이 틀렸나)', level: '기본', covers: ['g2021-03-07-045'] },
]);
```
- 필드는 기존 쪽지 문제와 같다(`s` 는 기존 파일과 같은 규칙: questions-s*.js 를 보고 맞출 것 — 옛 5과목 번호). `covers` = 이 문제가 보강하는 기출 id 목록(로컬 id 문자열만, 내용 아님).
- 보기 4개, 정답 1개, 보기·해설에 ①~④ 번호 쓰지 않기(보기 순서가 섞임). 숫자 보기만 있는 문제는 작은 수부터.
- 쪽지 한 차시가 너무 길어지지 않게: 차시당 새 문제는 대략 기출 수 ÷ 2 이내, 최대 8.

## 저장·검사
- 조금씩 저장, 저장마다 `node --check`(세션이 끊길 수 있음).
- 끝에 node 로: 담당 차시의 **모든 기출 id 가 `covers` 또는 '기존 쪽지로 이미 덮임' 목록에 들어 있는지** 표를 만들어 `C:\Users\a3162\AppData\Local\Temp\claude\dea8d31730dcc578\16e7b568-3b2d-4c18-96f3-e159cc07d226\scratchpad\cover\{담당}.json` 에 저장: `[{id, lesson, concept, coveredBy: [쪽지 id…], visual: '그림 위치 한 줄'}]` (기출 문장 넣지 말 것).
- 브라우저: http://localhost:8791 (꺼져 있으면 폴더에서 `python -m http.server 8791` 백그라운드) **자기 탭**에서 바꾼 차시 몇 개를 열어 쪽지가 뜨고 폰 375 에서 가로 넘침 없는지 확인 후 탭 닫기·desktop 복귀. index.html 은 메인이 고친다(새 파일 script 태그도 메인이 넣음) — 테스트는 콘솔에서 파일을 직접 불러서.
- 커밋하지 않는다. localStorage 지우지 않는다.

## 보고 (한국어, 짧게)
담당 차시 수, 기출 수, 기존 쪽지로 덮인 수, 새 문제 수, 그림에 추가한 곳 수, 덮지 못한 기출(id + 이유: 그림만 있는 문제·범위 밖 등).
