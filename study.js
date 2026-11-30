// 빈출도(기출 몇 번 나왔나) 표시 + 차시별 기출 풀기(로컬만) + 시험일 기준 학습 계획
// 데이터: freq.js → window.PilgiFreq = { exams: 8, counts: {차시 제목: 문제 수} } (숫자만, 공개 가능)
//        local/freq-ids.js → window.PilgiFreqIds = {차시 제목: [기출 id...]} (로컬 전용)
(function () {
  var F = window.PilgiFreq || { exams: 0, counts: {} }, IDS = window.PilgiFreqIds || null;
  // 복수 정답(기출 '확정 답안' 정정) 지원: q.acc = [정답 인덱스들]
  function okA(q, k) { return q.acc ? q.acc.indexOf(k) > -1 : k === q.a; }
  var NUM = ['①', '②', '③', '④'], PLAN = 'pilgi-plan', QUIZ = 'pilgi-quiz';
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function count(t) { return F.counts[t] || 0; }
  if (IDS) {
    var rev = {}; Object.keys(IDS).forEach(function (t) { IDS[t].forEach(function (id) { rev[id] = t; }); });
    (window.QBank || []).forEach(function (q) {
      if (q.exam && !q.topic && rev[q.id]) { q.topic = rev[q.id]; q.e = q.e.replace(/\.$/, '') + ' · 관련 차시 「' + rev[q.id] + '」에서 다시 보세요.'; }
    });
  }
  var PAST = 'pilgi-past';  // 차시별 기출 풀기 최고 정답률 {제목: {best, n}}
  // 이 차시 기출 id (실제로 문제은행에 있는 것만). 공개 사이트에는 기출이 없어 항상 []
  var QB = null;
  function pastIds(t) {
    if (!IDS || !IDS[t]) return [];
    if (!QB) { QB = {}; (window.QBank || []).forEach(function (q) { QB[q.id] = 1; }); }
    return IDS[t].filter(function (id) { return QB[id]; });
  }
  /* ---------- 완료 규칙 (한 곳에서만 정함): 쪽지 80% + (기출 3문제 이상인 차시만) 기출 60% ---------- */
  function rule(t) {
    var q = load(QUIZ, {})[t], ids = pastIds(t), p = load(PAST, {})[t];
    var r = { qn: q ? q.n : 0, qbest: q ? q.best : 0, pn: ids.length, needPast: ids.length >= 3 };
    r.qneed = q ? Math.ceil(q.n * 0.8) : 0;
    r.quizOk = !!q && q.best >= r.qneed;
    r.pneed = Math.ceil(ids.length * 0.6);
    r.pbest = p ? p.best : 0;
    r.pastOk = !r.needPast || (!!p && p.best >= Math.ceil(p.n * 0.6));
    r.met = r.quizOk && r.pastOk;
    return r;
  }
  // 규칙을 채우면 '이 차시 완료' 체크박스를 자동으로 켠다 (끄지는 않음)
  function check(t) {
    if (rule(t).met && window.PilgiDone) window.PilgiDone.mark(t, true);
    document.dispatchEvent(new CustomEvent('pilgi-progress'));
  }
  function cardOf(t) { return [].filter.call(document.querySelectorAll('section.subj .card'), function (c) { return c.dataset.title === t; })[0]; }
  function escA(s) { return String(s).replace(/[&"<>]/g, function (c) { return { '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  // 쪽지시험 결과·기출 풀기 끝에 붙는 한 줄: "완료 조건: 쪽지 80% ✓ · 기출 60% ☐" + 다음 할 일 버튼
  function ruleHTML(t) {
    var r = rule(t), y = '✓', n = '☐';
    var h = '<div class="rule' + (r.met ? ' met' : '') + '" data-t="' + escA(t) + '"><p class="rule-l"><b>완료 조건</b> <span class="' + (r.quizOk ? 'ok' : '') + '">쪽지 80% ' + (r.quizOk ? y : n) + '</span>' +
      (r.needPast ? ' · <span class="' + (r.pastOk ? 'ok' : '') + '">이 차시 기출 60% ' + (r.pastOk ? y : n) + '</span>' : '') + '</p>';
    if (r.met) {
      var nx = nextToday(t);
      h += '<p class="rule-done">완료 ✓ ' + (nx ? '<a class="rule-go" href="#' + nx.id + '">오늘 남은 차시: ' + nx.t + ' →</a>' : '<button type="button" class="rule-go rule-pg">다음 차시로 →</button>') + '</p>';
    } else if (r.quizOk && r.needPast) {
      h += '<button type="button" class="rule-go rule-past" data-t="' + escA(t) + '">이 차시 기출 풀기 (' + r.pn + '문제, ' + r.pneed + '개 맞히면 완료)</button>';
    }
    return h + '</div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.rule-past, .rule-pg');
    if (!b) return;
    if (b.classList.contains('rule-pg')) { var nb = document.querySelector('.pager .pg-next'); if (nb && !nb.disabled) nb.click(); return; }
    var c = cardOf(b.dataset.t); if (c) pastQuiz(c, pastIds(c.dataset.title));
  });
  // 8회 기준: 8+ = 매 회 1문제 꼴
  function tier(n) { return n >= 8 ? 3 : n >= 4 ? 2 : n >= 1 ? 1 : 0; }
  var TIER_LABEL = ['기출 없음', '★', '★★', '★★★'];
  function cards() { return [].slice.call(document.querySelectorAll('section.subj:not(#s6) .card')); }

  /* ---------- 차시 목록 · 카드 표시 ---------- */
  function badges() {
    if (!F.exams) return;
    document.querySelectorAll('.toc button[data-id]').forEach(function (b) {
      var c = document.getElementById(b.dataset.id); if (!c || c.closest('#s6')) return;
      var old = b.querySelector('.toc-f'); if (old) old.remove();
      var n = count(c.dataset.title), t = tier(n), s = document.createElement('span');
      s.className = 'toc-f t' + t; s.textContent = t ? TIER_LABEL[t] : '·';
      s.title = '기출 ' + F.exams + '회 중 ' + n + '문제';
      b.insertBefore(s, b.querySelector('.toc-t').nextSibling);
    });
  }
  function cardInfo(card) {
    if (!F.exams || card.closest('#s6') || card.querySelector('.freq')) return;
    var n = count(card.dataset.title), t = tier(n), ids = pastIds(card.dataset.title);
    var d = document.createElement('div'); d.className = 'freq t' + t;
    d.innerHTML = '<span class="freq-tag">' + (t ? '빈출 ' + TIER_LABEL[t] : '기출 없음') + '</span><span>2020~2022 기출 ' + F.exams + '회 중 <b>' + n + '문제</b>' +
      (t === 3 ? ' · 매 회 나오는 편' : t === 0 ? ' · 2027 개편으로 새로 나올 수 있는 범위' : '') + '</span>' +
      (ids.length ? '<button type="button" class="freq-go">이 차시 기출 풀기 (' + ids.length + ')</button>' : '');
    card.querySelector('h3').after(d);   // 쪽지 바로가기(.qz-skip, quiz.js)보다 위
    var go = d.querySelector('.freq-go');
    if (go) go.addEventListener('click', function () { pastQuiz(card, ids); });
  }
  // 차시별 기출 풀기 (로컬 전용, 바로 채점)
  function pastQuiz(card, ids) {
    var by = {}; (window.QBank || []).forEach(function (q) { by[q.id] = q; });
    var qs = ids.map(function (i) { return by[i]; }).filter(Boolean).map(window.PilgiMix || function (q) { return q; }), ans = qs.map(function () { return -1; });
    var box = card.querySelector('.pq') || document.createElement('section');
    box.className = 'quiz pq'; card.appendChild(box);
    function draw() {
      var done = ans.filter(function (a) { return a > -1; }).length, right = ans.filter(function (a, i) { return okA(qs[i], a); }).length;
      box.innerHTML = '<div class="qz-head"><span class="qz-badge pq-badge">이 차시 기출</span><b>' + card.dataset.title + '</b><span class="qz-meta">' + done + ' / ' + qs.length + ' · 맞힘 ' + right + '</span></div><ol class="qz-list">' +
        qs.map(function (q, i) {
          var a = ans[i], show = a > -1;
          return '<li class="qz-q"><div class="cbt-qmeta">기출 ' + q.exam.replace(/-/g, '.') + ' ' + q.n + '번</div><div class="qz-text">' + q.q + '</div>' +
            (q.img ? [].concat(q.img).map(function (u) { return '<img class="cbt-img" src="' + u + '" alt="문제 그림" loading="lazy">'; }).join('') : '') +
            '<div class="qz-opts">' + q.o.map(function (o, k) {
              var c = 'opt' + (a === k ? ' sel' : '') + (show && okA(q, k) ? ' right' : '') + (show && a === k && !okA(q, k) ? ' wrong' : '');
              return '<button type="button" class="' + c + '" data-i="' + i + '" data-k="' + k + '"' + (show ? ' disabled' : '') + '><span class="on">' + NUM[k] + '</span><span>' + o + '</span></button>';
            }).join('') + '</div>' + (show ? '<div class="cbt-exp ' + (okA(q, a) ? 'ok' : 'no') + '"><b>' + (okA(q, a) ? '정답' : '오답 · 정답 ' + NUM[q.a]) + '</b></div>' : '') + '</li>';
        }).join('') + '</ol>' +
        (done === qs.length && qs.length ? '<div class="qz-end' + (right >= Math.ceil(qs.length * 0.6) ? ' perfect' : '') + '"><b>' + right + ' / ' + qs.length + '</b><span>' +
          (right >= Math.ceil(qs.length * 0.6) ? '기출 60% 통과.' : Math.ceil(qs.length * 0.6) + '개 맞히면 통과입니다. 틀린 문제의 관련 차시 내용을 다시 보고 풀어 보세요.') + '</span>' + ruleHTML(card.dataset.title) + '</div>' : '');
      box.querySelectorAll('.opt').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.dataset.i, k = +b.dataset.k; if (ans[i] > -1) return; ans[i] = k;
          window.PilgiData.answer(qs[i], okA(qs[i], k), { title: card.dataset.title });
          if (ans.every(function (x) { return x > -1; })) {
            var right = ans.filter(function (x, j) { return okA(qs[j], x); }).length, P = load(PAST, {}), t = card.dataset.title;
            P[t] = { best: Math.max((P[t] || {}).best || 0, right), n: qs.length }; save(PAST, P);
            check(t);
          }
          var y = window.scrollY; draw(); window.scrollTo(0, y);
        });
      });
    }
    draw(); box.scrollIntoView({ block: 'start' });
  }

  /* ---------- 학습 계획 ---------- */
  // 선수 관계 (차시 제목 → 먼저 봐야 하는 차시 제목들). 계획은 빈출순이되 선수 차시를 항상 먼저 놓는다.
  // 제목이 바뀌어 못 찾는 항목은 그냥 무시된다.
  var PREREQ = {
    // 1과목
    '애자일 (Agile)': ['소프트웨어 생명주기 모델'],
    '프로세스 성숙도 · 방법론': ['소프트웨어 생명주기 모델'],
    '구조적 분석 도구': ['요구사항 공학'],
    '요구 분석 자동화 · 관리 도구': ['요구사항 공학'],
    'UML 다이어그램': ['UML 구성요소'],
    'UI 설계': ['UI 표준 · 지침 · 감성공학'],
    '결합도 · 응집도': ['설계 기본 원리 · 아키텍처'],
    '객체지향 설계 원칙 SOLID': ['객체지향'],
    'GoF 디자인 패턴 (23개)': ['객체지향'],
    '인터페이스 송수신 · 명세화': ['인터페이스 · 미들웨어'],
    '인터페이스 기능 · 데이터 표준 확인': ['인터페이스 · 미들웨어'],
    '인터페이스 구현 기술': ['인터페이스 · 미들웨어'],
    '연계 테스트 · 인터페이스 명세서': ['인터페이스 송수신 · 명세화'],
    '수학적 산정 모델': ['비용 산정 기법'],
    '버전 관리 방식 · 빌드 도구': ['형상 관리 (SCM)'],
    '화이트박스 vs 블랙박스': ['테스트 기본 원리'],
    '테스트 도구 · 오라클': ['테스트 기본 원리'],
    '테스트 레벨 · 통합 테스트': ['테스트 기본 원리'],
    '테스트 시나리오 · 지식 체계': ['테스트 기본 원리'],
    '결함 관리 · 테스트 자동화': ['테스트 기본 원리'],
    '정렬 · 검색': ['알고리즘 · 복잡도'],
    // 2과목: 관계형 용어 → (함수적 종속 → 키 → 정규화), (SQL 분류 → SELECT → 조인·윈도우·절차형)
    'SQL 분류': ['관계형 모델 용어'],
    'SELECT 문': ['관계형 모델 용어', 'SQL 분류'],
    '윈도우 함수 · 그룹 함수': ['SELECT 문'],
    '조인 · 서브쿼리': ['SELECT 문'],
    '절차형 SQL (프로시저 · 트리거 · 함수)': ['SELECT 문'],
    '테이블 생성 · 칼럼 속성': ['SQL 분류'],
    '뷰 · 인덱스 · 카탈로그': ['SQL 분류'],
    '병행 제어 · 회복': ['트랜잭션 ACID'],
    '관계대수 · 관계해석': ['관계형 모델 용어'],
    '함수적 종속': ['관계형 모델 용어'],
    '키 (Key)': ['관계형 모델 용어', '함수적 종속'],
    '정규화': ['함수적 종속', '키 (Key)'],
    '반정규화 기법': ['정규화'],
    '무결성 제약 조건': ['키 (Key)'],
    '데이터 모델 · 품질 검증': ['DB 설계 순서'],
    '물리 모델 품질 · CRUD · 튜닝': ['DB 설계 순서'],
    '파티셔닝 · 클러스터링 · 사이징': ['DB 설계 순서'],
    '데이터 검증 · 정제': ['데이터 전환 기술 · 계획'],
    // 3과목: 변수 → 연산자 → 비트 → C 포인터 → Java·Python
    '연산자 우선순위 (C · Java)': ['데이터 타입 · 변수'],
    '비트 · 증감 연산': ['연산자 우선순위 (C · Java)'],
    'C 포인터 · 배열 · 문자열': ['비트 · 증감 연산'],
    'Java 핵심': ['C 포인터 · 배열 · 문자열'],
    'Python 핵심': ['C 포인터 · 배열 · 문자열'],
    '표준 라이브러리 · 함수 원형': ['데이터 타입 · 변수'],
    '입출력 · 예외 처리': ['데이터 타입 · 변수'],
    '언어 분류 · 라이브러리': ['언어 특성 · 번역 방식'],
    '트리 · 그래프': ['자료구조 분류'],
    '수식 표기법 변환': ['자료구조 분류'],
    '기억장치 관리': ['운영체제 · 프로세스'],
    '페이지 교체 알고리즘': ['기억장치 관리'],
    'CPU 스케줄링': ['운영체제 · 프로세스'],
    '교착상태 (Deadlock)': ['운영체제 · 프로세스'],
    '쉘 스크립트 (Bash)': ['운영체제 종류 · 환경변수'],
    'IP 주소 · 서브네팅': ['OSI 7계층 · 장비'],
    '프로토콜 · 포트': ['OSI 7계층 · 장비'],
    // 4과목
    '네트워크 장비 · L2~L7 스위치': ['OSI 7계층 · 장비'],
    '시큐어 코딩 · Secure SDLC': ['SW 개발보안 정책'],
    '입력 검증 · 보안기능 약점': ['시큐어 코딩 · Secure SDLC'],
    '에러처리 · 세션통제 · 코드 약점': ['시큐어 코딩 · Secure SDLC'],
    '암호화 알고리즘': ['정보보안 3요소'],
    '접근 통제': ['정보보안 3요소'],
    '서버 인증 · 서버 접근통제': ['접근 통제'],
    '서비스 거부(DoS) 공격': ['정보보안 3요소'],
    '네트워크 · 웹 공격': ['정보보안 3요소'],
    '보안 솔루션': ['정보보안 3요소']
  };
  // 무거운 차시(쪽지 문제 수 + 기출 수가 큰 것)는 하루 1개만. 기준 28 ≈ 위에서 18개 정도
  var HEAVY = 28, QN = null, QNkey = '';
  function quizN(t) {
    var k = (window.QBank || []).length + '|' + (window.QuizIX || []).length;   // 문제 파일이 늦게 붙으면 다시 셈
    if (!QN || QNkey !== k) {
      QN = {}; QNkey = k;
      var T = cards().map(function (c) { return c.dataset.title; });
      var own = function (tp) { return T.filter(function (x) { return x.indexOf(tp) === 0; }).sort(function (a, b) { return a.length - b.length; })[0]; };
      (window.QBank || []).forEach(function (q) { if (q.topic && !q.exam && !q.round) { var o = own(q.topic); if (o) QN[o] = (QN[o] || 0) + 1; } });
      if (0) (window.QuizIX || []).forEach(function (q) { if (q.topic) { var o = own(q.topic); if (o) QN[o] = (QN[o] || 0) + 1; } });
    }
    return QN[t] || 0;
  }
  // 우선순위 목록을 선수 관계에 맞게 다시 줄 세움: 앞에서부터 꺼내되, 아직 안 놓인 선수 차시를 바로 앞에 끌어온다.
  // 같은 묶음(grp 값이 같은 것)끼리만 끌어온다 — 이미 끝낸/아는 선수 차시는 충족된 것으로 본다.
  function prereqSort(list, grp) {
    var byT = {}, out = [], seen = {};
    list.forEach(function (o) { byT[o.c.dataset.title] = o; });
    function visit(o) {
      var t = o.c.dataset.title; if (seen[t]) return; seen[t] = 1;
      (PREREQ[t] || []).forEach(function (pt) { var p = byT[pt]; if (p && grp(p) === grp(o)) visit(p); });
      out.push(o);
    }
    list.forEach(visit);
    return out;
  }
  // 날짜별로 나누기. sizeAt(k, takenSoFar, left) = 그날 목표 개수 (null 이면 남은 것 전부).
  // 선수 차시가 같은 날 앞이나 이전 날에 있어야 꺼낼 수 있고, 무거운 차시는 하루 maxH 개까지 (보통 1).
  function fillDays(list, nd, sizeAt) {
    var q = list.slice(), inL = {}, taken = {}, out = [], got = 0;
    list.forEach(function (o) { inL[o.c.dataset.title] = o; });
    // 같은 묶음(rk: 0 = 새로 볼 것, 1 = 진단에서 맞힌 것)의 선수 차시만 기다린다
    function ready(o) { return (PREREQ[o.c.dataset.title] || []).every(function (pt) { var p = inL[pt]; return !p || p.rk !== o.rk || taken[pt]; }); }
    for (var k = 0; q.length && (nd == null || k < nd); k++) {
      var want = sizeAt(k, got, q.length), day = [], hv = 0;
      var hLeft = q.filter(function (o) { return o.heavy; }).length;
      var maxH = nd == null ? 1 : Math.max(1, Math.ceil(hLeft / (nd - k)));
      for (var i = 0; i < q.length && (want == null || day.length < want);) {
        var o = q[i];
        if ((!o.heavy || hv < maxH) && ready(o)) { day.push(o); taken[o.c.dataset.title] = 1; if (o.heavy) hv++; q.splice(i, 1); }
        else i++;
      }
      // 조건 때문에 하나도 못 꺼내면(이론상 없음) 맨 앞 것을 그냥 넣는다
      if (!day.length) { var f = q.shift(); day.push(f); taken[f.c.dataset.title] = 1; }
      got += day.length; out.push(day);
    }
    if (q.length && out.length) out[out.length - 1] = out[out.length - 1].concat(q);
    while (nd != null && out.length < nd) out.push([]);
    return out.length ? out : [[]];
  }
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function md(d) { return (d.getMonth() + 1) + '/' + d.getDate() + '(' + '일월화수목금토'[d.getDay()] + ')'; }
  function state(card) {
    var t = card.dataset.title, q = load(QUIZ, {})[t], v = load('pilgi-visited', {})[card.id];
    if (window.PilgiData.doneAt(t) > 0) return 'done';   // '이 차시 완료' 체크 (직접 또는 규칙 충족 시 자동)
    var r = rule(t);
    if (r.met) return 'done';
    if (!q && window.PilgiData.diag(t) === true) return 'known';   // 진단 시험에서 맞힘
    if (r.quizOk) return 'quiz';   // 쪽지는 통과, 이 차시 기출은 아직
    if (q || v) return 'seen';
    return 'todo';
  }
  var PACE_OPTS = [['', '시험일에 맞춰 고르게 (기본)'], ['fast', '하루 공부 시간만큼 앞당기기'], ['w3', '3주 안에 끝내기'], ['date', '날짜 정하기']];
  var MIN_OPTS = [[20, '20분 (출퇴근)'], [45, '45분'], [60, '1시간'], [90, '1시간 30분'], [150, '2시간 30분'], [240, '4시간 이상']];
  // 계획 계산 (학습 계획 화면과 '오늘' 카드가 같이 씀)
  // 오늘 목록은 날짜별로 고정(pilgi-plan.today): 끝낸 차시는 ✓로 남고, 내일 차시가 당겨지지 않는다
  function compute() {
    var P = load(PLAN, {}), today = new Date(); today.setHours(0, 0, 0, 0);
    var mins = +P.min || 60;
    var exam = P.date ? new Date(P.date + 'T00:00:00') : null;
    var R = { P: P, today: today, mins: mins, exam: exam };
    if (!exam || isNaN(exam) || exam <= today) return R;
    var days = [];
    for (var d = new Date(today); d < exam; d = addDays(d, 1)) if (String(d.getDay()) !== String(P.rest)) days.push(new Date(d));
    if (!days.length) return R;
    var C = cards(), order = C.map(function (c, i) {
      var sj = c.closest('section.subj'), m = sj && sj.id.match(/\d+/);
      var n = count(c.dataset.title);
      return { c: c, i: i, s: m ? +m[0] : 0, n: n, st: state(c), heavy: quizN(c.dataset.title) + n >= HEAVY };
    });
    // 이미 완료한 차시는 뒤로(진단에서 맞힌 차시도 뒤로), 그다음 빈출 높은 순.
    // 같은 등급 안에서는 과목을 번갈아(1→2→3→4→1…) — 한 과목만 몰아 하다 다른 과목을 늦게 보면 과락(40점) 위험
    var rank = function (o) { return o.st === 'done' ? 2 : o.st === 'known' ? 1 : 0; };
    order.sort(function (a, b) { return rank(a) - rank(b) || tier(b.n) - tier(a.n) || a.i - b.i; });
    var seq = {};
    order.forEach(function (o) { var g = rank(o) + '|' + tier(o.n) + '|' + o.s; o.p = seq[g] = (seq[g] || 0) + 1; });
    order.sort(function (a, b) { return rank(a) - rank(b) || tier(b.n) - tier(a.n) || a.p - b.p || a.s - b.s || a.i - b.i; });
    order.forEach(function (o) { o.rk = rank(o); });
    order = prereqSort(order, rank);   // 선수 차시를 먼저 (위상 정렬)
    var N = order.length, done = order.filter(function (o) { return o.st === 'done'; }).length, openN = N - done;
    var review = Math.min(14, Math.max(3, Math.floor(days.length / 4)));
    if (days.length - review < 5) review = Math.max(1, Math.floor(days.length / 3));
    var sd = Math.max(1, days.length - review);   // 기본: 시험 전 복습 기간을 빼고 고르게
    // 이론 끝내는 속도 (pilgi-plan.pace): '' = 기본(고르게) · 'fast' = 하루 공부 시간만큼 앞에서부터 · 'date' = 정한 날까지
    // 하루 공부 시간으로 처리할 수 있는 차시 수 (차시 1개 ≈ 25분: 그림·정리·쪽지) — 추정
    var cap = Math.max(1, Math.floor(mins / 25)), pace = P.pace || '', per = 0, finD = null;
    if (pace === 'date' && P.fin) {
      finD = new Date(P.fin + 'T00:00:00');
      if (isNaN(finD) || finD < today) finD = null;
      else sd = Math.max(1, Math.min(days.length > 1 ? days.length - 1 : 1, days.filter(function (d) { return d <= finD; }).length));
    } else if (pace === 'fast') {
      per = Math.max(cap, Math.ceil(openN / sd));   // 시간이 모자라면 기본 분량까지는 올림
    }
    var tk = ymd(today), todayStudy = ymd(days[0]) === tk, key = P.date + '|' + P.rest + '|' + mins + '|' + pace + '|' + (finD ? P.fin : '');
    // nd 일에 고르게 (선수 관계 · 무거운 차시 하루 1개를 지키며 fillDays 로 나눔)
    function split(list, nd) { var L = list.length; return fillDays(list, nd, function (k, got) { return Math.max(1, Math.ceil((k + 1) * L / nd) - got); }); }
    // per 가 있으면 하루 per 개씩 앞에서부터 채우고(남는 날은 복습), 없으면 nd 일에 고르게
    function chunk(list, nd) {
      if (!per) return split(list, nd);
      return list.length ? fillDays(list, null, function () { return per; }) : [[]];
    }
    var byId = {}; order.forEach(function (o) { byId[o.c.id] = o; });
    var frozen = [];
    if (todayStudy) {
      var T = P.today;
      if (!T || T.d !== tk || T.key !== key || !Array.isArray(T.ids)) {
        var open0 = order.filter(function (o) { return o.st !== 'done'; });
        // 같은 날 설정만 바꾼 경우: 오늘 이미 끝낸 차시는 ✓로 남긴다
        var kept = T && T.d === tk && Array.isArray(T.ids) ? T.ids.filter(function (id) { return byId[id] && byId[id].st === 'done'; }) : [];
        var c0 = chunk(open0, sd)[0];
        T = { d: tk, key: key, ids: kept.concat(c0.slice(0, Math.max(kept.length ? 1 : 0, c0.length - kept.length)).map(function (o) { return o.c.id; })) };
        P.today = T; save(PLAN, P);
      }
      frozen = T.ids.map(function (id) { return byId[id]; }).filter(Boolean);
    }
    var fz = {}; frozen.forEach(function (o) { fz[o.c.id] = 1; });
    var todo = order.filter(function (o) { return o.st !== 'done' && !fz[o.c.id]; });
    var fin = order.filter(function (o) { return o.st === 'done' && !fz[o.c.id]; });
    var item = function (o) { return { t: o.c.dataset.title, id: o.c.id, st: o.st, tier: tier(o.n) }; };
    var chunks, rows = [];
    if (todayStudy) {
      if (per) chunks = todo.length ? [frozen].concat(chunk(todo)) : [frozen];
      else chunks = sd > 1 ? [frozen].concat(split(todo, sd - 1)) : [frozen.concat(todo)];
    } else chunks = chunk(todo, sd);
    // 앞당기기에서 날이 모자라면(계획 도중 시간을 줄인 경우 등) 남는 것을 마지막 이론일에 붙인다
    if (chunks.length > days.length) { var extra = chunks.splice(days.length).reduce(function (a, c) { return a.concat(c); }, []); chunks[days.length - 1] = chunks[days.length - 1].concat(extra); }
    chunks.forEach(function (ch, k) { rows.push({ d: days[k], items: ch.map(item) }); });
    sd = chunks.length; review = days.length - sd;
    var need = per || Math.ceil(openN / sd);
    // 복습: 하루 시간에 맞춰 기출 회차를 쪼갬 (150분 이상이면 100문항 한 번에). 공개 사이트는 기출이 없어 오답 노트 위주
    var exams = Object.keys((window.QBank || []).reduce(function (m, q) { if (q.exam && !q.old) m[q.exam] = 1; return m; }, {})).sort().reverse();
    var chunkQ = mins >= 150 ? 100 : mins >= 90 ? 40 : mins >= 45 ? 20 : 10, parts = [];
    exams.forEach(function (e) { for (var a = 1; a <= 100; a += chunkQ) parts.push({ t: '기출 ' + e.replace(/-/g, '.') + ' ' + (chunkQ === 100 ? '회차 전체(100문항, 150분)' : a + '~' + Math.min(100, a + chunkQ - 1) + '번'), act: { m: 'exam', a: { d: e, a: a, b: Math.min(100, a + chunkQ - 1) } } }); });
    // 과목별 연습은 누적 정답률이 가장 낮은 과목 (기록이 없으면 1과목)
    var SS = window.PilgiData.stats().subj, weakS = [1, 2, 3, 4].sort(function (a, b) { var x = SS[a], y = SS[b]; return (x.n ? x.c / x.n : 2) - (y.n ? y.c / y.n : 2) || a - b; })[0];
    var pi = 0, WR = { m: 'wrong' }, NEW = { m: 'new27' };
    for (var r = 0; r < review && sd + r < days.length; r++) {
      var task, act;
      if (r === review - 1) { task = mins >= 120 ? '실전 모의고사(2027년형 80문항 120분) + 오답 노트 마지막 정리' : '오답 노트 마지막 정리 + 빈출 ★★★ 차시 쪽지시험 다시'; act = mins >= 120 ? NEW : WR; }
      else if (review > 14 && r % 7 === 6) { task = mins >= 120 ? '실전 모의고사(2027년형 80문항 120분) + 과목별 점수 확인(40점 미만 과목 차시 다시)' : 'CBT 과목별 연습 — 점수 낮은 과목의 ★★★ 차시 쪽지시험 다시'; act = mins >= 120 ? NEW : { m: 'sub', a: weakS }; }
      else if (parts.length && r % 3 !== 2) { var pt = parts[pi++ % parts.length]; task = pt.t + ' + 틀린 문제 관련 차시 다시 보기'; act = pt.act; }
      else { task = '오답 노트 풀기 + 완료(✓) 안 된 차시 다시'; act = WR; }
      rows.push({ d: days[sd + r], review: task, act: act });
    }
    var todayRow = -1;
    rows.forEach(function (row, i) { if (row.d && ymd(row.d) === tk) todayRow = i; });
    // ★ 이하를 '그림 정리 + 쪽지만' 하면 차시 1개 ≈ 15분 — 추정
    var open = order.filter(function (o) { return o.st !== 'done'; });
    var lightMin = Math.ceil(open.reduce(function (a, o) { return a + (tier(o.n) >= 2 ? 25 : 15); }, 0) / sd);
    R.days = days; R.rows = rows; R.todayRow = todayRow; R.N = N; R.done = done; R.review = review; R.sd = sd;
    R.pace = finD ? 'date' : per ? 'fast' : ''; R.finDay = days[sd - 1];
    R.cap = cap; R.need = need; R.lightMin = lightMin; R.fin = fin; R.dleft = Math.round((exam - today) / 864e5);
    R.todayItems = todayRow > -1 && rows[todayRow].items ? rows[todayRow].items : null;
    R.todayTask = todayRow > -1 && rows[todayRow].review ? rows[todayRow].review : null;
    R.todayAct = todayRow > -1 && rows[todayRow].act ? rows[todayRow].act : null;
    return R;
  }
  // 오늘 목록에서 t 다음으로 남은 차시
  function nextToday(t) {
    var R = compute(); if (!R.todayItems) return null;
    return R.todayItems.filter(function (it) { return it.t !== t && it.st !== 'done'; })[0] || null;
  }
  function buildPlan(root) {
    var R = compute(), P = R.P, mins = R.mins, today = R.today;
    var head = '<div class="plan-form"><label for="plan-date">필기 시험일</label><input type="date" id="plan-date" value="' + (P.date || '') + '" min="' + ymd(today) + '">' +
      '<label for="plan-rest">쉬는 요일</label><select id="plan-rest"><option value="">없음</option>' + '일월화수목금토'.split('').map(function (c, i) { return '<option value="' + i + '"' + (String(P.rest) === String(i) ? ' selected' : '') + '>' + c + '요일</option>'; }).join('') + '</select>' +
      '<label for="plan-min">하루 공부 시간</label><select id="plan-min">' + MIN_OPTS.map(function (o) { return '<option value="' + o[0] + '"' + (mins === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
      '<label for="plan-pace">이론 끝내기</label><select id="plan-pace">' + PACE_OPTS.map(function (o) { return '<option value="' + o[0] + '"' + ((P.pace || '') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
      (P.pace === 'date' ? '<input type="date" id="plan-fin" aria-label="이론 끝낼 날짜" value="' + (P.fin || '') + '" min="' + ymd(today) + '"' + (P.date ? ' max="' + P.date + '"' : '') + '>' : '') + '</div>' +
      (P.pace === 'fast' ? '<p class="plan-note plan-pace-n">하루 ' + mins + '분 ≈ 차시 ' + Math.max(1, Math.floor(mins / 25)) + '개(차시 1개 ≈ 25분, 추정)씩 앞에서부터 채우고, 이론이 끝난 뒤 날은 기출 회차·오답 노트로 씁니다.</p>'
        : P.pace === 'date' ? '<p class="plan-note plan-pace-n">정한 날까지 차시를 나누고, 그 뒤 시험 전날까지는 기출 회차·오답 노트·실전 모의고사로 씁니다.</p>' : '') +
      '<p class="plan-note">2027년 1회 필기 날짜는 보통 12월에 큐넷에 공고됩니다. 공고 전에는 예상 날짜를 넣고, 공고가 나오면 바꾸세요.<br><b>완료(✓) 조건:</b> 쪽지시험 80%' + (IDS ? ' · 기출이 3문제 이상인 차시는 이 차시 기출 60%까지' : '') + '. 조건을 채우면 「이 차시 완료」가 자동으로 체크됩니다.</p>';
    if (!R.rows) { root.innerHTML = head + '<p class="plan-empty">시험일을 넣으면 오늘부터 시험 전날까지 하루 분량을 짜 드립니다.</p>'; wire(root); return; }
    var rows = R.rows, todayRow = R.todayRow, N = R.N, done = R.done, need = R.need, cap = R.cap;
    var warn = '';
    if (need > cap) {
      warn = '<p class="plan-behind"><b>해결:</b> ' + (R.lightMin <= mins
        ? '★ 이하 차시는 「그림 정리 + 쪽지시험」만(약 15분) 하고 넘어가면 하루 약 <b>' + R.lightMin + '분</b>으로 맞습니다.'
        : '하루 공부 시간을 <b>' + (Math.ceil(R.lightMin / 15) * 15) + '분</b> 이상으로 늘리고, ★ 이하 차시는 「그림 정리 + 쪽지시험」만(약 15분) 하세요.') +
        (R.pace === 'date' ? ' 아니면 「이론 끝내기」 날짜를 늦추세요.' : '') +
        ' <small>(지금 남은 양은 하루 ' + need + '개, 하루 ' + mins + '분이면 보통 ' + cap + '개 — 차시 1개 ≈ 25분으로 잡은 추정입니다)</small></p>';
    }
    root.innerHTML = head +
      '<div class="plan-sum"><div><b>D-' + R.dleft + '</b><span>시험까지</span></div><div><b>' + done + ' / ' + N + '</b><span>완료 차시</span></div><div><b>' + need + '</b><span>하루 차시 (남은 것)</span></div><div><b>' + md(R.finDay) + '</b><span>이론 끝</span></div><div><b>' + R.review + '일</b><span>' + (R.pace ? '기출·복습 기간' : '마지막 복습 기간') + '</span></div></div>' +
      '<div class="plan-bar"><i style="width:' + (done / N * 100).toFixed(1) + '%"></i></div>' + warn +
      '<ol class="plan-days">' + rows.map(function (row, i) {
        var cls = (i === todayRow ? 'today ' : '') + (row.review ? 'rev' : '');
        var items = row.items || [], nd = items.filter(function (it) { return it.st === 'done'; }).length;
        return '<li class="' + cls + '"><span class="pd">' + md(row.d) + (i === todayRow ? ' <em>오늘' + (items.length ? ' ' + nd + '/' + items.length : '') + '</em>' : '') + '</span><span class="pi">' +
          (row.review ? taskBtn(row.review, row.act, 'pl-task') : items.length ? items.map(function (it) {
            return '<a href="#' + it.id + '" class="pl-it ' + it.st + '">' + (it.st === 'done' ? '✓ ' : it.st === 'quiz' ? '◐ ' : it.st === 'known' ? '○ ' : '') + it.t + (it.tier ? ' <small>' + TIER_LABEL[it.tier] + '</small>' : '') + '</a>';
          }).join('') : '<span class="pl-task">남은 차시 없음 — 오답 노트·빠른 10문제</span>') + '</span></li>';
      }).join('') + '</ol>' +
      (R.fin.length ? '<details class="plan-fin"><summary>완료한 차시 ' + R.fin.length + '개</summary>' + R.fin.map(function (o) { return '<a href="#' + o.c.id + '" class="pl-it done">✓ ' + o.c.dataset.title + '</a>'; }).join('') + '</details>' : '') +
      '<p class="plan-note">오늘 목록은 하루 동안 고정됩니다 (끝낸 차시는 ✓로 남고, 내일 차시가 당겨지지 않음). ' + (IDS ? '◐ = 쪽지시험은 통과, 이 차시 기출이 아직 60% 미만 · ' : '') + '○ = 진단 시험에서 맞혀 뒤로 미룬 차시 (시간 남으면 쪽지시험만). CBT 탭의 <b>진단 시험</b>을 먼저 보면 아는 차시가 계획 뒤로 갑니다.</p>';
    wire(root);
    var t = root.querySelector('.plan-days li.today'); if (t && root.offsetParent) { var ol = t.parentNode; ol.scrollTop = t.offsetTop - ol.offsetTop - 8; }
  }
  // 복습일 과제: 누르면 그 CBT 가 바로 시작 (오답이 없으면 빠른 10문제)
  function taskBtn(text, act, cls) {
    if (!act) return '<span class="' + cls + '">' + text + '</span>';
    return '<button type="button" class="' + cls + ' pl-go" data-act="' + escA(JSON.stringify(act)) + '">' + text + ' <b>시작 →</b></button>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.pl-go'); if (!b || !window.PilgiCBT) return;
    var a; try { a = JSON.parse(b.dataset.act); } catch (er) { return; }
    if (a.m === 'wrong' && !window.PilgiCBT.wrongCount() && !window.PilgiData.wrongIds().length) a = { m: 'quick' };
    window.PilgiCBT.start(a.m, a.a);
  });
  function wire(root) {
    var di = root.querySelector('#plan-date'), re = root.querySelector('#plan-rest'), mi = root.querySelector('#plan-min'),
      pa = root.querySelector('#plan-pace'), fi = root.querySelector('#plan-fin');
    function upd() {
      var P = load(PLAN, {}); P.date = di.value; P.rest = re.value; P.min = +mi.value;
      var v = pa ? pa.value : '';
      if (v === 'w3' || (v === 'date' && !P.fin && !(fi && fi.value))) { var t0 = new Date(); t0.setHours(0, 0, 0, 0); P.fin = ymd(addDays(t0, 20)); v = 'date'; }
      else if (v === 'date' && fi && fi.value) P.fin = fi.value;
      if (v) P.pace = v; else delete P.pace;
      save(PLAN, P); buildPlan(root);
      var f = root.querySelector('#plan-fin'); if (f && this === pa) f.focus();
    }
    [di, re, mi, pa, fi].forEach(function (el) { if (el) el.addEventListener('change', upd); });
  }
  // 위쪽 탭 줄에 '학습 계획' 바로가기
  (function () {
    var tabs = document.querySelector('.tabs'); if (!tabs || !window.Lesson) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'plan-tab'; b.innerHTML = '<span class="bub">✓</span>학습 계획';
    var cbtTab = tabs.querySelector('.cbt-tab'); tabs.insertBefore(b, cbtTab || null);
    b.addEventListener('click', function () { if (document.body.classList.contains('cbt-on')) location.hash = '#s6-1'; window.Lesson.go('s6', 1); });
  })();

  /* ---------- 첫 화면 '오늘' 카드 (차시 화면 맨 위) ---------- */
  var server = null;  // 계정 서버(server.js)가 있으면 { user } — 공개 사이트는 null
  try {
    fetch('/api/me', { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { server = { user: j && j.user, mode: j && j.mode }; renderToday(); }).catch(function () {});
  } catch (e) {}
  var FOLD = 'todayFold';  // 접힘 상태(이 기기만, 동기화 안 함)
  // 자리: 차시 화면 맨 위. 폰(600px 이하)에서는 시험 안내표가 한 화면을 다 차지하므로 안내표 바로 위로 올린다
  var PHONE = window.matchMedia ? matchMedia('(max-width:600px)') : null;
  function placeToday(box) {
    var stage = document.querySelector('.stagewrap'), ex = document.querySelector('header.top .exam');
    if (PHONE && PHONE.matches && ex) { if (box.nextElementSibling !== ex) ex.parentNode.insertBefore(box, ex); }
    else if (stage && stage.firstChild !== box) stage.insertBefore(box, stage.firstChild);
  }
  if (PHONE) { var onMQ = function () { var b = document.querySelector('.today-card'); if (b) placeToday(b); }; if (PHONE.addEventListener) PHONE.addEventListener('change', onMQ); else if (PHONE.addListener) PHONE.addListener(onMQ); }
  function renderToday() {
    var stage = document.querySelector('.stagewrap'); if (!stage) return;
    var box = document.querySelector('.today-card');
    if (!box) {
      box = document.createElement('details'); box.className = 'today-card';
      var fold = false; try { fold = localStorage.getItem(FOLD) === '1'; } catch (e) {}
      box.open = !fold;
      box.addEventListener('toggle', function () { try { if (box.open) localStorage.removeItem(FOLD); else localStorage.setItem(FOLD, '1'); } catch (e) {} });
      placeToday(box);
    }
    var R = compute(), wrongN = window.PilgiCBT ? window.PilgiCBT.wrongCount() : window.PilgiData.wrongIds().length;
    var sum = '<summary><b class="td-h">오늘</b>', body = '';
    if (!R.rows) {
      sum += '<span class="td-s">학습 계획 없음</span>';
      body += '<p class="td-empty">시험일만 넣으면 하루 분량을 짜 드립니다. <a href="#s6-1" class="td-plan">학습 계획 만들기 →</a></p>';
    } else {
      var its = R.todayItems || [], nd = its.filter(function (it) { return it.st === 'done'; }).length;
      sum += '<span class="td-d">D-' + R.dleft + '</span>' + (its.length ? '<span class="td-s">' + nd + ' / ' + its.length + ' 끝' + (nd === its.length ? ' ✓' : '') + '</span>' : '');
      if (its.length) {
        body += '<div class="td-list">' + its.map(function (it) {
          var ok = it.st === 'done';
          return '<a href="#' + it.id + '" class="td-it' + (ok ? ' done' : '') + '">' + (ok ? '<span class="td-ck">✓</span>' : '') + '<span class="td-t">' + it.t + '</span>' + (ok ? '' : ' →') + '</a>';
        }).join('') + '</div>' +
          (nd === its.length ? '<p class="td-msg">오늘 차시를 다 끝냈습니다. 남은 시간은 빠른 10문제나 오답 노트로.</p>' : '');
      } else if (R.todayTask) body += '<p class="td-msg"><b>복습일:</b> ' + taskBtn(R.todayTask, R.todayAct, 'td-task') + '</p>';
      else body += '<p class="td-msg">오늘은 쉬는 날입니다. <a href="#s6-1" class="td-plan">학습 계획 보기</a></p>';
    }
    var due = window.PilgiData.dueReviews();
    if (due.length) {
      body += '<div class="td-rv"><b>복습 쪽지</b> <small>완료 3·7·21일 뒤 · 그 차시에서 틀린 것 + 무작위 몇 문제</small><div class="td-list">' + due.slice(0, 4).map(function (d) {
        return '<button type="button" class="td-it td-rvgo" data-t="' + escA(d.t) + '" data-s="' + d.stage + '" data-id="' + d.id + '"><span class="td-t">' + d.t + '</span> <small>' + d.stage + '일</small></button>';
      }).join('') + (due.length > 4 ? '<span class="td-more">+' + (due.length - 4) + '개는 내일</span>' : '') + '</div></div>';
    }
    body += statHTML();
    body += '<div class="td-acts"><button type="button" class="td-quick">빠른 10문제</button>' +
      '<button type="button" class="td-wrong"' + (wrongN ? '' : ' disabled') + '>오답 ' + wrongN + '개' + (wrongN ? ' 풀기' : '') + '</button>' +
      (R.rows ? '<a href="#s6-1" class="td-plan">학습 계획</a>' : '') + '</div>';
    body += '<p class="td-note">' + (server ? (server.user ? (server.mode === 'key' ? '동기화 켜짐 · 모든 기기에 푼 문제·진도가 공유됩니다' : '로그인됨 · 폰·PC 진도가 합쳐집니다') : '로그인하면 폰·PC 진도가 합쳐집니다') : '진도는 이 기기 브라우저에 저장됩니다') + '</p>';
    var rs = window.PilgiResume;
    var rc = rs && document.getElementById(rs.id);
    if (rc && !rc.hidden) body += '<p class="td-resume">지난번에 보던 <b>' + rs.title + '</b>에서 이어 갑니다 · <button type="button" class="td-first">처음부터 보기</button></p>';
    box.innerHTML = sum + '</summary><div class="td-body">' + body + '</div>';
    box.querySelector('.td-quick').addEventListener('click', function () { if (window.PilgiCBT) window.PilgiCBT.start('quick'); });
    box.querySelector('.td-wrong').addEventListener('click', function () { if (window.PilgiCBT) window.PilgiCBT.start('wrong'); });
    [].forEach.call(box.querySelectorAll('.td-rvgo'), function (b) {
      b.addEventListener('click', function () {
        var m = b.dataset.id.match(/^(s\d)-(\d+)$/);
        if (m && window.Lesson) window.Lesson.go(m[1], +m[2]);
        if (window.PilgiQuiz && window.PilgiQuiz.review) window.PilgiQuiz.review(b.dataset.t, +b.dataset.s);
      });
    });
    var sd = box.querySelector('.td-stat');   // 펼침 상태는 이 기기만 (동기화 안 함)
    if (sd) { try { sd.open = localStorage.getItem('todayStat') === '1'; } catch (e) {} sd.addEventListener('toggle', function () { try { localStorage.setItem('todayStat', sd.open ? '1' : '0'); } catch (e) {} }); }
    var f = box.querySelector('.td-first'); if (f) f.addEventListener('click', function () { window.PilgiResume = null; if (window.Lesson) window.Lesson.go('s1', 1); });
  }
  // 누적 정답률: 과목별 막대(과락선 40%) + 약한 차시 5개 (3문제 이상 푼 차시 중 정답률 낮은 순)
  var SUBJ = { 1: '소프트웨어 개발', 2: '데이터베이스 구축', 3: '프로그래밍 언어 활용', 4: '정보시스템 구축관리' };
  function statHTML() {
    var S = window.PilgiData.stats(), tot = 0;
    [1, 2, 3, 4].forEach(function (k) { tot += S.subj[k].n; });
    if (!tot) return '';
    var weak = Object.keys(S.by).map(function (t) { return S.by[t]; }).filter(function (r) { return r.n >= 3 && r.id; })
      .sort(function (a, b) { return a.c / a.n - b.c / b.n || b.n - a.n; }).slice(0, 5).filter(function (r) { return r.c / r.n < 0.8; });
    return '<details class="td-stat"><summary><b>누적 정답률</b> <small>지금까지 푼 ' + tot + '문제 · 세로선 = 과락 40%</small></summary><div class="td-bars">' + [1, 2, 3, 4].map(function (k) {
      var x = S.subj[k], pc = x.n ? Math.round(x.c / x.n * 100) : null;
      return '<div class="tb-row"><span class="tb-n">' + k + '. ' + SUBJ[k] + '</span><span class="tb-track"><i style="width:' + (pc || 0) + '%"' + (pc != null && pc < 40 ? ' class="low"' : '') + '></i><b class="tb-40"></b></span>' +
        '<span class="tb-s">' + (pc == null ? '–' : pc + '%') + ' <small>' + x.c + '/' + x.n + '</small></span></div>';
    }).join('') + '</div>' +
      (weak.length ? '<p class="td-weak-h">약한 차시</p><ol class="td-weak">' + weak.map(function (r) {
        return '<li><a href="#' + r.id + '">' + r.t + '</a> <small>' + Math.round(r.c / r.n * 100) + '% (' + r.c + '/' + r.n + ')</small></li>';
      }).join('') + '</ol>' : '') + '</details>';
  }
  // 오늘 카드 링크 #s6-1 이 지금 차시와 같으면 hashchange 가 안 생기므로 직접 이동
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.today-card a[href^="#s"]');
    if (!a || !window.Lesson) return;
    var m = a.getAttribute('href').slice(1).match(/^(s\d)-(\d+)$/); if (!m) return;
    e.preventDefault(); window.Lesson.go(m[1], +m[2]);
    // 폰에서 카드가 머리 영역에 있으면 차시 본문이 화면 아래에 있으므로 내려 준다
    var lc = document.getElementById(m[0]); if (lc && lc.getBoundingClientRect().top > window.innerHeight * 0.6) lc.scrollIntoView({ block: 'start' });
    if (location.hash.slice(1) !== m[0]) { try { history.replaceState(null, '', '#' + m[0]); } catch (er) {} }
  });

  window.PilgiStudy = { rule: rule, ruleHTML: ruleHTML, check: check, state: state, compute: compute, pastIds: pastIds, renderToday: renderToday };
  window.PilgiPast = function (title) { var c = cardOf(title); if (c) pastQuiz(c, pastIds(title)); };

  var tmr = 0;
  function refresh() {
    clearTimeout(tmr);
    tmr = setTimeout(function () {
      renderToday();
      // 이미 그려진 '완료 조건' 줄도 새 상태로 (쪽지 결과 줄 ↔ 기출 풀기 끝 줄)
      [].forEach.call(document.querySelectorAll('.rule[data-t]'), function (el) { var w = document.createElement('div'); w.innerHTML = ruleHTML(el.dataset.t); el.replaceWith(w.firstChild); });
      var pr = document.getElementById('plan-root'); if (pr && pr.offsetParent) buildPlan(pr);
    }, 30);
  }
  document.addEventListener('pilgi-progress', refresh);
  window.addEventListener('storage', function (e) { if (!e.key || /^pilgi-/.test(e.key)) refresh(); });
  document.addEventListener('lesson-shown', function (e) {
    var card = e.detail;
    cardInfo(card); badges(); renderToday();
    var pr = card.querySelector('#plan-root'); if (pr) buildPlan(pr);
  });
  // 처음 그리기는 모든 스크립트(쪽지 문제 파일 포함)가 붙은 뒤에: 무거운 차시 판단에 쪽지 문제 수가 필요
  function first() {
    var cur = document.querySelector('.card:not([hidden])');
    if (cur && !cur.closest('section.subj').hidden) { cardInfo(cur); badges(); var pr = cur.querySelector('#plan-root'); if (pr) buildPlan(pr); }
    renderToday();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', first); else first();
})();
