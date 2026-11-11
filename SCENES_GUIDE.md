# 그림 비유 장면 만들기 규격

정보처리기사 필기 학습 페이지(`index.html`)의 각 차시(카드)에 **"그림으로 이해"** 장면을 하나씩 붙인다.
독자는 비전공 수험생. 일상 비유 그림 + 단계별 애니메이션으로 개념을 처음 보는 사람도 "아, 그거구나" 하게 만드는 것이 목표.

## 파일 규칙
- 과목마다 파일 하나: `scenes-s1.js` … `scenes-s5.js`. **자기 파일만** 만든다. 다른 파일은 고치지 않는다.
- 즉시 실행 함수 하나. 맨 위에서 자기 CSS를 `<style>`로 주입한다 (클래스 접두사 `sN-` 필수, 예: `s2-plate`).
- 등록: `window.AnimExtra = window.AnimExtra || []; window.AnimExtra.push(['차시 제목 앞부분', def]);`
  - 제목 앞부분은 카드 `<h3>` 텍스트의 시작과 정확히 같아야 함 (예: `'자료구조 분류'`, `'서비스 거부'`).
- `node --check scenes-sN.js` 통과 필수.

## def 형태 (기존 anim.js 와 같은 스테퍼)
```js
{
  title: '접시 쌓기로 보는 스택',      // 장면 제목 (짧게)
  speed: 1600,                        // 자동 재생 간격 ms (1300~2200)
  modes: [['a','접시'],['b','줄서기']], // 선택. 있으면 init 의 두 번째 인자로 들어옴
  init: function (stage, mode) {      // stage 는 빈 div. innerHTML 로 그림을 그림
    stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg">...</svg>';
    return {
      n: 4,                           // 단계 수 (3~7 권장)
      draw: function (i) {            // i 단계의 상태를 '결정적으로' 그림 (이전/다음 버튼이 아무 순서로 부름)
        // 클래스 토글, 위치 변경 등. CSS transition 으로 움직임이 생김
        return '단계 설명 한두 문장. 핵심어는 <b>굵게</b>';
      }
    };
  }
}
```
- 0단계: 비유 그림 전체 소개. 중간 단계: 움직이며 설명. **마지막 단계: "비유 ↔ 시험 용어" 연결 정리** (예: "접시 = 데이터, 맨 위 = Top, 쌓기 = Push").
- draw(i) 는 i만 보고 그려야 한다 (누적 상태 금지). 같은 요소를 유지하면서 클래스·transform 을 바꿔야 움직임이 부드럽다.

## 그림 스타일
- 인라인 SVG, `viewBox="0 0 520 240"` 전후 (높이 200~280 자유), `class="svg"` (폭 100%, 최대 520px).
- **색은 CSS 변수만**: `--ink --muted --line --surface --paper --accent --accent-soft --c2 --c2-soft --c3 --c4 --c4-soft --ok --ok-soft --bad --bad-soft --on-c`. 리터럴 색(#fff 등) 금지 (다크 모드가 깨짐).
- 평평한 일러스트: 선 2~2.5px, 둥근 모서리, 단순 도형. 사람 = 원(머리) + 둥근 사각형(몸). 이모지 금지 (도형으로 그림).
- 글자: `fill: var(--ink)` 또는 `var(--muted)`, 크기 12~16 (viewBox 단위). 한국어 라벨 짧게.
- 움직임: CSS transition(0.4~0.8s) 또는 keyframes. 무한 반복 애니메이션은 작은 강조(깜빡임, 흔들림)에만.
- 쓸 수 있는 기존 클래스: `.svg`, `.new`(톡 튀어나오는 등장), `.pl`(작은 회색 라벨, text-anchor middle).
- SVG `<g>` 이동은 `style.transform = 'translate(Xpx,Ypx)'` + CSS `transition: transform .6s` 가 가장 안정적 (`transform-box` 신경 쓸 필요 없음).
- marker id 는 겹치지 않게 접두사 + 카운터로.

## 내용
- 사실은 `index.html` 의 해당 카드 내용과 맞아야 한다. 카드에 없는 새 사실은 넣지 말 것. 틀린 비유 금지 (예: 스택을 줄서기로 설명하면 안 됨).
- 이미 기존 애니메이션이 있는 차시(아래 표 ▶)는 **메커니즘 재현이 아니라 일상 비유**로 다른 각도를 준다.
- 캡션은 쉬운 말, 존댓말 "~합니다/~입니다". 한 단계 2문장 이하.

## 예시 (자료구조 분류 — 이 코드는 s2 담당이 그대로 써도 됨)
```js
(function () {
  var css = document.createElement('style');
  css.textContent = '.s2-pl rect{fill:var(--accent-soft);stroke:var(--accent);stroke-width:2}' +
    '.s2-pl{transition:transform .6s ease,opacity .5s}.s2-pl.off{opacity:0}' +
    '.s2-hand{transition:transform .6s ease}';
  document.head.appendChild(css);
  window.AnimExtra = window.AnimExtra || [];
  window.AnimExtra.push(['자료구조 분류', {
    title: '접시 쌓기 = 스택', speed: 1500,
    init: function (stage) {
      var plates = ['A', 'B', 'C'];
      stage.innerHTML = '<svg viewBox="0 0 520 220" class="svg">' +
        '<rect x="170" y="196" width="180" height="10" rx="3" fill="var(--muted)"/>' +
        plates.map(function (p, k) {
          return '<g class="s2-pl" data-k="' + k + '"><rect x="200" y="0" width="120" height="22" rx="11"/>' +
            '<text x="260" y="16" text-anchor="middle" fill="var(--accent)" font-weight="700">' + p + '</text></g>';
        }).join('') + '</svg>';
      var g = [].slice.call(stage.querySelectorAll('.s2-pl'));
      var S = [[0, '빈 받침대입니다.'], [1, '접시 A를 올립니다 (<b>Push</b>).'], [2, 'B를 그 위에.'], [3, 'C를 맨 위에.'],
        [2, '꺼낼 땐 맨 위 C부터 (<b>Pop</b>). 나중에 넣은 게 먼저 = <b>LIFO</b>.']];
      return { n: S.length, draw: function (i) {
        g.forEach(function (e, k) {
          var on = k < S[i][0];
          e.classList.toggle('off', !on);
          e.style.transform = 'translate(0px,' + (on ? 170 - k * 26 : 20) + 'px)';
        });
        return S[i][1];
      } };
    }
  }]);
})();
```

## 기존 애니메이션이 이미 있는 차시 (겹치지 말 것)
s1: 생명주기(폭포수 계단), 요구사항 공학(단계), 결합도·응집도(순서 막대)
s2: 자료구조(스택·큐 상자), 트리(순회), 수식 표기(후위 변환), 정렬·검색(막대 정렬, 이진 검색), 화이트/블랙박스(경계값 수직선), 통합 테스트(스텁·드라이버), 형상 관리(단계)
s3: DB 설계 순서, 관계대수(σ·π 표), 정규화(표 분리), SELECT(실행 순서), 트랜잭션(계좌 이체)
s4: 비트 연산, 포인터, 프로세스 상태 전이, CPU 스케줄링 간트, 교착상태 그래프, 메모리 배치, 페이지 교체 표, chmod 계산기, OSI 캡슐화, TCP handshake, 서브넷 계산기
s5: 임계 경로, CMMI, 암호(대칭·공개키·서명), 벨-라파듈라/비바, SYN Flooding, RAID
