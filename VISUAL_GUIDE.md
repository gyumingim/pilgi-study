# 그림 정리(글 → 그림) 규격

사용자 요청: "글보단 최대한 그림으로 설명". 각 차시 카드의 **글 정리(표·문장·목록)를 그림 한 장으로** 다시 그린다.
그림이 생긴 차시는 원래 글이 "글로 자세히 보기" 안에 접힌다. 즉 **그림만 보고도 그 차시 핵심을 다 알 수 있어야** 한다.

## 파일
- 담당 범위의 그림을 `visual-XX.js` 하나에 담는다 (XX 는 지시받은 이름). 다른 파일은 고치지 않는다.
- 형식:
```js
(function () {
  window.CardVisual = window.CardVisual || {};
  window.CardVisual['네트워크 장비 · L2~L7 스위치'] = '<div class="vz">...</div>';   // 키 = 카드 h3 제목 그대로(태그 span 제외)
})();
```
- 값은 HTML 문자열 하나 (템플릿 리터럴 써도 됨). 자기 CSS 가 꼭 필요하면 `<style>` 을 넣되 클래스 접두사는 `vzXX-` 로.

## 그리는 법
- 공통 부품은 `visual.css` 에 있다. 먼저 읽고 최대한 이것으로 조립한다:
  - `.vz` 안에 `.vz-sec`(+ `.vz-cap` 소제목) 여러 개
  - 타일 `.vz-box` (`.vz-h` 제목, `.vz-d` 짧은 설명, `.vz-n` 번호, 색 `c1~c4/ok/bad`, 강조 `hl`), 아이콘 `.vz-ih` + `.vz-ico`(인라인 SVG)
  - 흐름 `.vz-flow` + `.vz-arr`(→), 계층 `.vz-stack` + `.vz-layer`(`.vz-lv` 번호), 비교 `.vz-vs`(가운데 `.vz-x` = "vs"), 줄 `.vz-row c2/c3/c4`
  - 알약 `.vz-pills .vz-pill`, 정도 막대 `.vz-meter`(style="--w:70%"), 함정 `.vz-trap`
  - 구조도가 필요하면 인라인 SVG(`class="vz-svg"`, viewBox 폭 ≤ 560, 글자 ≥ 13)
- **글을 그림으로 바꾸는 요령**: 표 → 타일 줄/계층/비교, 순서 → 흐름 화살표, 분류 → 묶음 상자, 정도·크기 → 막대, 함정 → `.vz-trap` 한 줄.
  예) 네트워크 장비 카드: 1·2·3·4·7 계층 사다리에 장비 타일을 올리고 각 타일에 판단 기준(MAC/IP/포트/URL)을 한 단어로, 스위칭 3방식은 "프레임 전체 저장 → 검사 / 앞 64바이트 / 목적지 MAC만" 비교 타일, 백본→분배→액세스는 위에서 아래 계층.
- **글자는 짧게**: 문장 대신 낱말·짧은 구(대략 15자 이하). 시험 핵심어(카드에서 노란 표시 `<span class="k">` 인 것)는 그림에도 반드시 넣고 `<span class="k">핵심어</span>` 로 감싼다 (핵심어 가리기 기능이 동작하도록).
- **카드의 사실을 빠짐없이**: 카드 글에 있는 항목(표의 행, 목록의 항목, 숫자, 함정)은 모두 그림 어딘가에 있어야 한다. 카드에 없는 사실은 넣지 않는다. 숫자·순서·기호를 바꾸지 않는다.
- 코드 블록은 그림으로 바꾸기 어렵다: 짧은 코드는 `<pre><code>` 그대로 두고 옆에 결과·화살표 그림을 붙인다.
- **반응형**: 폰 폭 340px 에서도 읽혀야 한다. 넓은 표 대신 줄바꿈되는 타일을 쓴다. SVG 는 가로 스크롤 없이 줄어들어도 읽히는 크기로.
- **색은 CSS 변수만** (`--accent --accent-soft --c1~c4 --c2-soft --c4-soft --ok --ok-soft --bad --bad-soft --ink --muted --line --surface --paper --on-c`). 리터럴 색 금지. 이모지 금지(아이콘은 SVG).

## 검사
- `node --check visual-XX.js`
- `node -e "global.window={};require('./visual-XX.js');const V=window.CardVisual;console.log(Object.keys(V).length)"` 가 담당 차시 수와 같은지.
- 키가 `visual-plan.json` 의 제목과 정확히 같은지.
- 각 그림의 `<div` 와 `</div>` 수가 같은지.
- 가능하면 로컬 서버(http://localhost:8765, 이미 실행 중)에서 자기 탭을 열어, 콘솔로 `document.querySelector('#s1-1 h3').insertAdjacentHTML('afterend', window.CardVisual['제목'])` 처럼 띄워 보고 폰 폭(resize_window mobile)도 확인한 뒤 탭을 닫는다. 화면이 가려져 스크린샷이 안 되면 요소 크기를 스크립트로 잰다.

## 보고
만든 그림 수, 카드 사실 중 그림에 못 넣은 것(있다면 이유), 불확실한 것.
