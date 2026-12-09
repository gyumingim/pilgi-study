// CBT 모의고사: 실전(현행 5과목 / 2027년형 4과목), 과목별 연습, 빠른 10문제, 오답 노트
(function () {
  var SUBJ = { 1: '소프트웨어 개발', 2: '데이터베이스 구축', 3: '프로그래밍 언어 활용', 4: '정보시스템 구축관리' };  // 2027년 개편 4과목
  var OLD5 = { 1: '소프트웨어 설계', 2: '소프트웨어 개발', 3: '데이터베이스 구축', 4: '프로그래밍 언어 활용', 5: '정보시스템 구축관리' };
  var TMAP = null;
  // 문제의 2027년 과목: 자체 문제는 관련 차시가 속한 과목, 기출은 옛 과목 번호로 대응(설계·개발→1)
  function ns(q) {
    if (!TMAP) { TMAP = []; [].forEach.call(document.querySelectorAll('section.subj'), function (sec) { var n = +sec.id.slice(1); if (n >= 1 && n <= 4) [].forEach.call(sec.querySelectorAll('.card'), function (c) { TMAP.push([c.querySelector('h3').childNodes[0].textContent.trim(), n]); }); }); }
    if (q.topic) for (var i = 0; i < TMAP.length; i++) if (TMAP[i][0].indexOf(q.topic) === 0) return TMAP[i][1];
    return { 1: 1, 2: 1, 3: 2, 4: 3, 5: 4 }[q.s];
  }
  window.CBTns = ns;
  var LS = { wrong: 'pilgi-cbt-wrong', hist: 'pilgi-cbt-hist', mine: 'pilgi-cbt-mine' };
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  var NUM = ['①', '②', '③', '④'];
  // 복수 정답(기출 '확정 답안' 정정) 지원: q.acc = [정답 인덱스들]
  function okA(q, k) { return q.acc ? q.acc.indexOf(k) > -1 : k === q.a; }
  // 풀 때마다 보기 순서를 섞은 사본 (정답 번호 a·acc 도 따라감, id 는 그대로라 오답 노트 유지)
  // 섞으면 뜻이 깨지는 문제는 그대로: 보기·해설에 ①~④ 번호가 나오거나, 보기가 숫자뿐(작은 수부터 두는 게 관례)
  // 보기 개수 설정 (2·3·4지선다): 정답 + 오답 일부만 남긴다. 기기끼리 동기화되는 pilgi- 키
  var CH = 'pilgi-choices';
  function choices() { var n = +load(CH, 4); return n === 2 || n === 3 ? n : 4; }
  window.PilgiChoices = { get: choices, set: function (n) { save(CH, n); } };
  // 고르는 칸 (쪽지시험·CBT·차시 기출에서 같이 씀): <div class="ch-seg"> 보기 개수 [2지][3지][4지]
  window.PilgiChoicesHTML = function () {
    var c = choices();
    return '<div class="ch-seg" role="group" aria-label="보기 개수"><span>보기 개수</span>' + [2, 3, 4].map(function (n) {
      return '<button type="button" data-ch="' + n + '" aria-pressed="' + (n === c) + '">' + n + '지선다</button>';
    }).join('') + '<small>다음에 시작하는 문제부터</small></div>';
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.ch-seg button[data-ch]'); if (!b) return;
    save(CH, +b.dataset.ch);
    [].forEach.call(document.querySelectorAll('.ch-seg button[data-ch]'), function (x) { x.setAttribute('aria-pressed', x.dataset.ch === b.dataset.ch ? 'true' : 'false'); });
  });
  function mix(q) {
    var o = q.o || [], e = String(q.e || ''), ANS = /(정답\s*)([①②③④](?:\s*[,·]\s*[①②③④])*)/g;
    if (o.length !== 4 || q.a == null || q.a < 0 || q.a > 3) return q;
    if (/[①②③④]/.test(o.join('') + e.replace(ANS, ''))) return q;   // 보기·해설이 보기 번호를 가리킴 → 그대로 4개
    var n = choices(), others = [0, 1, 2, 3].filter(function (k) { return k !== q.a && !(q.acc && q.acc.indexOf(k) > -1); });
    var keep = [q.a].concat(shuffle(others).slice(0, Math.max(0, n - 1)));
    var numeric = o.every(function (x) { return /^[\s\d.,+\-−×%()/]+[가-힣a-zA-Z]{0,3}$/.test(String(x).trim()); });
    if (numeric) { if (n === 4) return q; return permute(q, keep.sort(function (a, b) { return a - b; })); }  // 숫자 보기는 작은 수부터 그대로
    return permute(q, shuffle(keep));
  }
  // 보기 순서 p 로 바꾼 사본 (p 는 이어 풀기용으로 c._p 에 남김)
  function permute(q, p) {
    if (!p) return q;
    var o = q.o, e = String(q.e || ''), ANS = /(정답\s*)([①②③④](?:\s*[,·]\s*[①②③④])*)/g, c = Object.assign({}, q);
    c._p = p;
    c.o = p.map(function (k) { return o[k]; });
    c.a = p.indexOf(q.a);
    if (q.acc) c.acc = q.acc.map(function (k) { return p.indexOf(k); }).filter(function (k) { return k > -1; });
    // 기출 해설의 "정답 ③." 도 새 번호로 (보기를 줄여 빠진 번호는 지움)
    c.e = e.replace(ANS, function (m, pre, nums) {
      var ns = (nums.match(/[①②③④]/g) || []).map(function (d) { return p.indexOf(NUM.indexOf(d)); }).filter(function (k) { return k > -1; });
      return pre + ns.map(function (k) { return NUM[k]; }).join(', ');
    });
    return c;
  }
  window.PilgiMix = mix;

  var OLD_SUBJ = { 1: '데이터베이스', 2: '전자계산기 구조', 3: '운영체제', 4: '소프트웨어 공학', 5: '데이터 통신' };
  LS.src = 'pilgi-cbt-src';
  function allQ() { return (window.QBank || []).concat(load(LS.mine, []).filter(valid)); }
  // 실전·연습용 문제: 출처 필터 적용, 2020년 개편 전 기출(old)은 과목이 달라 회차별 모드에서만 사용
  function bank() {
    var src = load(LS.src, 'all'), noSolved = load('pilgi-cbt-nosolved', true), PD = window.PilgiData;
    return allQ().filter(function (x) {
      if (x.old) return false;
      if (noSolved && !x.exam && PD.solved(x.id)) return false;  // 쪽지시험에서 이미 맞힌 문제
      if (src === 'own') return !x.exam;
      if (src === 'past') return !!x.exam;
      return true;
    });
  }
  function exams() {
    var m = {};
    allQ().forEach(function (x) { if (x.exam) { m[x.exam] = m[x.exam] || { d: x.exam, n: 0, old: x.old }; m[x.exam].n++; } });
    return Object.keys(m).sort().reverse().map(function (k) { return m[k]; });
  }
  function valid(x) { return x && x.q && x.o && x.o.length === 4 && x.a >= 0 && x.a < 4 && x.s >= 1 && x.s <= 5; }
  function byId() { var m = {}; allQ().forEach(function (x) { m[x.id] = x; }); return m; }

  // 화면 뼈대
  var panel = document.createElement('section');
  panel.id = 'cbt'; panel.className = 'cbt wrap'; panel.hidden = true;
  document.querySelector('main').after(panel);

  var tabs = document.querySelector('.tabs');
  var tb = document.createElement('button');
  tb.type = 'button'; tb.setAttribute('role', 'tab'); tb.className = 'cbt-tab';
  tb.innerHTML = '<span class="bub">✎</span>CBT 모의고사';
  tabs.appendChild(tb);

  var state = null, timer = null;
  function open() {
    document.body.classList.add('cbt-on');
    document.querySelector('main').hidden = true;
    panel.hidden = false;
    [].forEach.call(tabs.children, function (b) { b.setAttribute('aria-selected', b === tb ? 'true' : 'false'); });
    if (location.hash !== '#cbt') { try { history.replaceState(null, '', '#cbt'); } catch (e) {} }
    if (!state) home();
    window.scrollTo(0, 0);
  }
  function close() {
    document.body.classList.remove('cbt-on');
    document.querySelector('main').hidden = false;
    panel.hidden = true;
  }
  tb.addEventListener('click', open);
  tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && b !== tb) close(); });
  document.querySelector('.toc') && document.querySelector('.toc').addEventListener('click', close);
  window.addEventListener('hashchange', function () { if (location.hash === '#cbt') open(); else if (!panel.hidden) close(); });

  /* ---------- 시작 화면 ---------- */
  function home() {
    stopTimer(); state = null;
    var run = loadRun(), ixw = ixWrong();
    var B = bank(), cnt = { 1: 0, 2: 0, 3: 0, 4: 0 };
    B.forEach(function (x) { cnt[ns(x)]++; });
    var BI = byId(), wrong = window.PilgiData.wrongIds().filter(function (id) { return BI[id]; });
    var hist = load(LS.hist, []);
    var EX = exams(), src = load(LS.src, 'all');
    var own = allQ().filter(function (x) { return !x.exam; }).length, past = allQ().filter(function (x) { return x.exam && !x.old; }).length;
    panel.innerHTML =
      (run ? '<div class="cbt-resume"><b>이어서 풀기</b><span>' + esc(run.label) + ' · ' + run.items.filter(function (x) { return x.ans > -1; }).length + ' / ' + run.items.length + ' 답함' + (run.left != null ? ' · 남은 시간 ' + Math.ceil(run.left / 60000) + '분' : '') + '<br><small>다른 시험을 시작하면 여기서 답한 문제만 기록하고 닫힙니다.</small></span>' +
        '<button type="button" class="primary cbt-go-on">이어서 풀기</button><button type="button" class="cbt-drop">버리기</button></div>' : '') +
      '<div class="cbt-head"><h2>CBT 모의고사</h2><p>' + (EX.length ? '자체 제작 <b>' + own + '</b>문제 + 내 PDF 기출 <b>' + past + '</b>문제 (2020년 개편 이후). 지금 출제 범위 <b>' + B.length + '</b>문제.' : '이 페이지 내용으로 새로 만든 연습 문제입니다 (실제 기출문제 아님). 총 <b>' + B.length + '</b>문제.') + '</p>' +
      (EX.length ? '<div class="cbt-src" role="group" aria-label="문제 출처">' + [['all', '전체'], ['own', '자체 제작만'], ['past', '기출만']].map(function (o) {
        return '<button type="button" data-src="' + o[0] + '" aria-pressed="' + (src === o[0]) + '">' + o[1] + '</button>';
      }).join('') + '</div>' : '') +
      '<label class="cbt-ns"><input type="checkbox" id="cbt-nosolved"' + (load('pilgi-cbt-nosolved', true) ? ' checked' : '') + '> 쪽지시험에서 이미 맞힌 문제는 빼기 (외운 답 방지)</label></div>' +
      '<h3 class="cbt-h3">진단 시험 <small>차시마다 1문제 · 맞힌 차시는 학습 계획에서 뒤로 미룸 · 시간 제한 없음</small></h3><div class="cbt-subs">' +
      [1, 2, 3, 4].map(function (s) { return '<button type="button" class="cs cd" data-s="' + s + '"><span class="bub">' + s + '</span>' + SUBJ[s] + ' 진단<em>' + lessonsOf(s).length + '문항</em></button>'; }).join('') + '</div>' +
      (EX.length ? '<h3 class="cbt-h3">기출 회차별 <small>내 PDF · 당시 형식 그대로 · 전체 100문항(150분) 또는 구간·과목별 · 이 컴퓨터에서만 보임</small></h3><div class="cbt-exams">' + EX.map(function (e) {
        var pr = progOf(e.d), ls = Object.keys(pr).sort(function (a, b) { return pr[b].t - pr[a].t; })[0];
        return '<button type="button" class="ce" data-d="' + e.d + '"><b>' + e.d.replace(/-/g, '.') + '</b><small>' + e.n + '문항' + (e.old ? ' · 개편 전 과목' : '') + '</small>' +
          (ls ? '<small class="ce-pr">최근 ' + segName(ls) + ' ' + pr[ls].n + '/' + pr[ls].tot + '</small>' : '') + '</button>';
      }).join('') + '</div>' : '') +
      window.PilgiChoicesHTML() +
      '<div class="cbt-modes">' +
      '<button type="button" class="cm" data-m="new27"><b>실전 모의고사</b><span>2027년형 4과목 × 20문항 · 120분</span><small>과목당 40점 미만 과락, 평균 60점 합격</small></button>' +
      '<button type="button" class="cm" data-m="quick"><b>빠른 10문제</b><span>전 과목 무작위</span><small>풀 때마다 바로 채점 (자체 문제는 해설, 기출은 정답·관련 차시)</small></button>' +
      '<button type="button" class="cm" data-m="wrong"' + (wrong.length ? '' : ' disabled') + '><b>오답 노트</b><span>' + wrong.length + '문제</span><small>많이 틀린 것부터 · 다른 날 2번 연속 맞히면 빠집니다</small></button>' +
      (ixw.length ? '<button type="button" class="cm cm-ix"><b>짝·순서·빈칸 오답</b><span>' + ixw.length + '문제</span><small>쪽지시험의 끌어 놓기 문제 · 다른 날 2번 연속 맞히면 빠집니다</small></button>' : '') +
      '</div>' +
      '<h3 class="cbt-h3">과목별 연습 <small>20문항 · 바로 채점</small></h3><div class="cbt-subs">' +
      [1, 2, 3, 4].map(function (s) { return '<button type="button" class="cs" data-s="' + s + '"' + (cnt[s] ? '' : ' disabled') + '><span class="bub">' + s + '</span>' + SUBJ[s] + '<em>' + cnt[s] + '문제</em></button>'; }).join('') +
      '</div>' +
      (hist.length ? '<h3 class="cbt-h3">최근 기록</h3><table class="cbt-hist"><tr><th>날짜</th><th>형식</th><th>평균</th><th>결과</th></tr>' + hist.slice(0, 5).map(function (h) {
        return '<tr><td>' + h.d + '</td><td>' + h.m + '</td><td>' + h.avg + '점</td><td class="' + (h.pass ? 'ok' : 'no') + '">' + (h.pass ? '합격' : '불합격') + '</td></tr>';
      }).join('') + '</table>' : '') +
      '<details class="cbt-import"><summary>내 문제 불러오기 (JSON)</summary><p>가지고 있는 문제를 같은 형식의 JSON 배열로 넣으면 함께 출제됩니다. 이 브라우저에만 저장됩니다.</p>' +
      '<pre>[{"id":"my-1","s":3,"topic":"정규화","q":"문제","o":["보기1","보기2","보기3","보기4"],"a":0,"e":"해설"}]</pre>' +
      '<input type="file" id="cbt-file" accept=".json,application/json"> <button type="button" id="cbt-clear">불러온 문제 지우기</button><p class="cbt-msg" aria-live="polite"></p></details>';
    panel.querySelectorAll('.cm[data-m]').forEach(function (b) { b.addEventListener('click', function () { start(b.dataset.m); }); });
    var cix = panel.querySelector('.cm-ix'); if (cix) cix.addEventListener('click', ixWrongRun);
    var gon = panel.querySelector('.cbt-go-on'); if (gon) gon.addEventListener('click', resume);
    var drp = panel.querySelector('.cbt-drop'); if (drp) drp.addEventListener('click', function () { clearRun(); home(); });
    panel.querySelectorAll('.cs').forEach(function (b) { b.addEventListener('click', function () { start('sub', +b.dataset.s); }); });
    panel.querySelectorAll('.ce').forEach(function (b) { b.addEventListener('click', function () { examPick(b.dataset.d); }); });
    panel.querySelectorAll('.cd').forEach(function (b) { b.addEventListener('click', function () { start('diag', +b.dataset.s); }); });
    var nsb = panel.querySelector('#cbt-nosolved'); if (nsb) nsb.addEventListener('change', function () { save('pilgi-cbt-nosolved', nsb.checked); home(); });
    panel.querySelectorAll('[data-src]').forEach(function (b) { b.addEventListener('click', function () { save(LS.src, b.dataset.src); home(); }); });
    var msg = panel.querySelector('.cbt-msg');
    panel.querySelector('#cbt-file').addEventListener('change', function (e) {
      var f = e.target.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var arr = JSON.parse(r.result); if (!Array.isArray(arr)) throw new Error('배열이 아닙니다');
          var ok = arr.filter(valid).map(function (x, i) { x.id = x.id || ('my-' + Date.now() + '-' + i); x.mine = true; return x; });
          save(LS.mine, load(LS.mine, []).concat(ok));
          msg.textContent = ok.length + '문제를 불러왔습니다' + (arr.length - ok.length ? ' (형식이 맞지 않는 ' + (arr.length - ok.length) + '개는 건너뜀)' : '') + '.';
          setTimeout(home, 1200);
        } catch (err) { msg.textContent = 'JSON을 읽지 못했습니다: ' + err.message; }
      };
      r.readAsText(f);
    });
    panel.querySelector('#cbt-clear').addEventListener('click', function () { save(LS.mine, []); msg.textContent = '불러온 문제를 지웠습니다.'; setTimeout(home, 800); });
  }

  /* ---------- 출제 ---------- */
  function pick(list, n) { return shuffle(list).slice(0, n); }
  function start(mode, sub) {
    flushSaved();
    var B = bank(), groups = [], instant = true, minutes = 0, label;
    function of(ss) { return B.filter(function (x) { return ss.indexOf(x.s) > -1; }); }
    if (mode === 'cur') {
      instant = false; minutes = 150; label = '실전 · 현행 5과목';
      groups = [1, 2, 3, 4, 5].map(function (s) { return { name: s + '과목 ' + OLD5[s], qs: pick(of([s]), 20) }; });
    } else if (mode === 'new27') {
      instant = false; minutes = 120; label = '실전 · 2027년형 4과목';
      groups = [1, 2, 3, 4].map(function (s) { return { name: s + '과목 ' + SUBJ[s], qs: pick(B.filter(function (x) { return ns(x) === s; }), 20) }; });
    } else if (mode === 'exam') {
      // sub: 회차 날짜(전체 100문항) 또는 { d, a, b } (a~b번 구간)
      var ex = typeof sub === 'string' ? { d: sub, a: 1, b: 100 } : sub; sub = ex;
      var EQ = allQ().filter(function (x) { return x.exam === ex.d && x.n >= ex.a && x.n <= ex.b; }).sort(function (a, b) { return a.n - b.n; });
      var whole = ex.a <= 1 && ex.b >= 100;
      instant = false; minutes = whole ? 150 : Math.max(5, Math.round(EQ.length * 1.5));
      label = '기출 ' + ex.d.replace(/-/g, '.') + (whole ? '' : ' ' + segName(ex.a + '-' + ex.b));
      var names = EQ.length && EQ[0].old ? OLD_SUBJ : OLD5;
      groups = [1, 2, 3, 4, 5].map(function (s) { return { name: s + '과목 ' + names[s], qs: EQ.filter(function (x) { return x.s === s; }) }; });
    } else if (mode === 'diag') {
      // 진단: 그 과목 차시마다 1문제 (기출 > 응용 > 기본 순으로 고름), 채점은 마지막에
      instant = false; label = sub + '과목 ' + SUBJ[sub] + ' 진단';
      var all = allQ().filter(function (x) { return !x.old && x.topic; });
      groups = [{ name: SUBJ[sub] + ' 진단', qs: lessonsOf(sub).map(function (t) {
        var c = all.filter(function (x) { return owner(x.topic) === t; });
        var pickFrom = c.filter(function (x) { return x.exam; }); if (!pickFrom.length) pickFrom = c.filter(function (x) { return x.level === '응용'; }); if (!pickFrom.length) pickFrom = c;
        return pickFrom.length ? pickFrom[Math.floor(Math.random() * pickFrom.length)] : null;
      }).filter(Boolean) }];
    } else if (mode === 'sub') {
      label = sub + '과목 ' + SUBJ[sub] + ' 연습'; groups = [{ name: SUBJ[sub], qs: pick(B.filter(function (x) { return ns(x) === sub; }), 20) }];
    } else if (mode === 'quick') {
      label = '빠른 10문제'; groups = [{ name: '전 과목', qs: pick(B, 10) }];
    } else {
      var m = byId(); label = '오답 노트';
      // 많이 틀린 것부터
      groups = [{ name: '오답', qs: window.PilgiData.wrongIds().map(function (id) { return m[id]; }).filter(Boolean) }];
    }
    groups = groups.filter(function (g) { return g.qs.length; });
    var items = [];
    groups.forEach(function (g, gi) { g.qs.forEach(function (q) { items.push({ q: mix(q), g: gi, ans: -1, checked: false }); }); });
    if (!items.length) return;
    state = { mode: mode, arg: sub, label: label, groups: groups, items: items, cur: 0, instant: instant, end: minutes ? Date.now() + minutes * 60000 : 0, started: Date.now(), submitArmed: false };
    render();
    if (minutes) { stopTimer(); timer = setInterval(tick, 1000); tick(); }
    window.scrollTo(0, 0);
  }

  /* ---------- 기출 회차: 구간 고르기 · 구간별 진도 (pilgi-cbt-prog, 기기끼리 합침) ---------- */
  var PROG = 'pilgi-cbt-prog';
  function progOf(d) { return load(PROG, {})[d] || {}; }
  function segName(k) { var m = String(k).split('-'); return +m[0] <= 1 && +m[1] >= 100 ? '전체' : m[0] + '~' + m[1] + '번'; }
  function saveProg(st) {
    if (st.mode !== 'exam' || !st.arg || !st.arg.d) return;
    var n = st.items.filter(function (x) { return x.ans > -1; }).length; if (!n) return;
    var P = load(PROG, {}), k = st.arg.a + '-' + st.arg.b, e = P[st.arg.d] = P[st.arg.d] || {};
    if (e[k] && e[k].n > n) return;   // 다 푼 구간을 다시 열어 조금만 풀고 그만둬도 ✓ 는 유지
    e[k] = { n: n, c: st.items.filter(function (x) { return x.ans > -1 && okA(x.q, x.ans); }).length, tot: st.items.length, t: Date.now() };
    save(PROG, P);
  }
  function examPick(d) {
    stopTimer(); state = null;
    var EQ = allQ().filter(function (x) { return x.exam === d; }), names = EQ.length && EQ[0].old ? OLD_SUBJ : OLD5, pr = progOf(d);
    function seg(a, b, big) {
      var k = a + '-' + b, r = pr[k], has = EQ.some(function (x) { return x.n >= a && x.n <= b; });
      return '<button type="button" class="ce cseg' + (r && r.n >= r.tot ? ' done' : '') + '" data-a="' + a + '" data-b="' + b + '"' + (has ? '' : ' disabled') + '><b>' + segName(k) + '</b>' +
        (big ? '<small>' + big + '</small>' : '') +
        '<small>' + (r ? (r.n >= r.tot ? '✓ ' : '') + r.n + '/' + r.tot + ' 답 · ' + r.c + '개 맞힘' : '아직 안 풂') + '</small></button>';
    }
    var tens = []; for (var a = 1; a <= 100; a += 10) tens.push(seg(a, a + 9));
    panel.innerHTML = '<div class="cbt-head"><h2>기출 ' + d.replace(/-/g, '.') + '</h2><p>구간을 고르면 그 문제만 실제 형식(다 풀고 제출)으로 풉니다. 시간은 문제당 1분 30초. 중간에 「그만하기」를 눌러도 답한 문제는 기록됩니다.</p></div>' +
      '<div class="cbt-exams">' + seg(1, 100, '100문항 · 150분 · 합격 판정') + '</div>' +
      '<h3 class="cbt-h3">과목별 <small>20문항 · 30분</small></h3><div class="cbt-exams">' + [1, 2, 3, 4, 5].map(function (s) { return seg(s * 20 - 19, s * 20, s + '과목 ' + names[s]); }).join('') + '</div>' +
      '<h3 class="cbt-h3">10문제씩 <small>15분</small></h3><div class="cbt-exams">' + tens.join('') + '</div>' +
      '<p><button type="button" class="cbt-back">처음 화면</button></p>';
    panel.querySelectorAll('.cseg').forEach(function (b) { b.addEventListener('click', function () { start('exam', { d: d, a: +b.dataset.a, b: +b.dataset.b }); }); });
    panel.querySelector('.cbt-back').addEventListener('click', home);
    window.scrollTo(0, 0);
  }

  /* ---------- 진행 중 상태 저장 (pilgi-cbt-run: 이 기기만, 동기화 안 함) → 새로고침해도 이어서 풀기 ---------- */
  var RUN = 'pilgi-cbt-run';
  function saveRun() {
    var st = state; if (!st) return;
    save(RUN, { v: 1, mode: st.mode, arg: st.arg, label: st.label, instant: st.instant, cur: st.cur,
      groups: st.groups.map(function (g) { return { name: g.name }; }),
      items: st.items.map(function (x) { return { id: x.q.id, p: x.q._p || null, g: x.g, ans: x.ans, checked: x.checked }; }),
      left: st.end ? Math.max(0, st.end - Date.now()) : null, used: Date.now() - st.started });
  }
  function loadRun() { var r = load(RUN, null); return r && r.v === 1 && Array.isArray(r.items) && r.items.length ? r : null; }
  function clearRun() { try { localStorage.removeItem(RUN); } catch (e) {} }
  function fromRun(r) {
    var m = byId(), items = r.items.map(function (x) { var q = m[x.id]; return q ? { q: permute(q, x.p), g: x.g, ans: x.ans, checked: x.checked } : null; }).filter(Boolean);
    if (!items.length) return null;
    // 시간은 닫혀 있던 동안 멈춘 것으로 (남은 시간부터 다시)
    return { mode: r.mode, arg: r.arg, label: r.label, groups: r.groups.map(function (g) { return { name: g.name, qs: [] }; }), items: items, cur: Math.min(r.cur || 0, items.length - 1),
      instant: r.instant, end: r.left != null ? Date.now() + r.left : 0, started: Date.now() - (r.used || 0), submitArmed: false };
  }
  // 이어 풀기가 남아 있는데 새 시험을 시작할 때: 그 시험에서 답한 것은 기록하고 닫는다 (말없이 버리지 않음)
  function flushSaved() {
    var r = loadRun(); if (!r) return;
    var st = fromRun(r); clearRun();
    if (st) keep(st);
  }
  // 답한 문제 기록 (바로 채점 모드는 풀 때 이미 기록함) + 진단 + 회차 구간 진도
  function keep(st) {
    if (!st.instant) {
      record(st.items);
      if (st.mode === 'diag') diagSave(st.items);
    }
    saveProg(st);
  }
  function resume() {
    var r = loadRun(); if (!r) return home();
    var st = fromRun(r);
    if (!st) { clearRun(); return home(); }
    state = st;
    render();
    if (state.end) { stopTimer(); timer = setInterval(tick, 1000); tick(); }
    window.scrollTo(0, 0);
  }
  // 그만하기: 답한 문제는 기록하고 (안 푼 문제는 건너뜀) 처음 화면으로
  function quit() {
    var st = state; stopTimer();
    clearRun();
    if (st && !st.over) keep(st);
    home();
  }
  function diagSave(items) {
    var dl = [];
    items.forEach(function (x) { var t = owner(x.q.topic); if (t && x.ans > -1) dl.push([t, okA(x.q, x.ans)]); });
    window.PilgiData.setDiag(dl);
  }

  /* ---------- 짝·순서·빈칸 오답 (quiz.js 엔진으로 풂) ---------- */
  function ixWrong() {
    return [];   // 짝·순서·빈칸 문제는 뺐음 (quiz.js IX_ON, 11-26)
    var ix = {}; (window.QuizIX || []).forEach(function (q) { if (q && q.id) ix[q.id] = q; });
    return window.PilgiData.wrongIds().map(function (id) { return ix[id]; }).filter(Boolean);
  }
  function ixWrongRun() {
    var qs = ixWrong(); if (!qs.length || !window.PilgiQuiz || !window.PilgiQuiz.runList) return;
    stopTimer(); state = null;
    panel.innerHTML = '<div class="cbt-bar"><b>짝·순서·빈칸 오답</b><span class="cbt-prog">' + qs.length + '문제 · 많이 틀린 것부터</span><button type="button" class="cbt-quit">처음 화면</button></div><section class="quiz"></section>';
    panel.querySelector('.cbt-quit').addEventListener('click', home);
    window.PilgiQuiz.runList(panel.querySelector('.quiz'), '짝·순서·빈칸 오답', qs, { kind: 'wrong' });
    window.scrollTo(0, 0);
  }
  function stopTimer() { if (timer) clearInterval(timer); timer = null; }
  function tick() {
    var el = panel.querySelector('.cbt-time'); if (!state || !el) return;
    var left = Math.max(0, state.end - Date.now()), m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
    el.textContent = '남은 시간 ' + m + ':' + (s < 10 ? '0' : '') + s;
    el.classList.toggle('low', left < 10 * 60000);
    if (left <= 0) { stopTimer(); finish(true); return; }
    if (Math.floor(left / 1000) % 10 === 0) saveRun();   // 남은 시간을 가끔 저장
  }

  /* ---------- 문제 화면 ---------- */
  function lessonsOf(s) { var sec = document.getElementById('s' + s); return sec ? [].map.call(sec.querySelectorAll('.card'), function (c) { return c.dataset.title; }) : []; }
  var OWN = null;
  function owner(topic) {
    if (!OWN) OWN = [].map.call(document.querySelectorAll('section.subj .card'), function (c) { return c.dataset.title; });
    return OWN.filter(function (t) { return t && t.indexOf(topic) === 0; }).sort(function (a, b) { return a.length - b.length; })[0];
  }
  function topicLink(t) {
    var c = [].filter.call(document.querySelectorAll('.card'), function (c) { return t && c.dataset.title && c.dataset.title.indexOf(t) === 0; })[0];
    return c ? '<a href="#' + c.id + '" class="cbt-topic">관련 차시: ' + c.dataset.title + ' →</a>' : '';
  }
  function render() {
    var st = state, it = st.items[st.cur], q = it.q, n = st.items.length;
    var done = st.items.filter(function (x) { return x.ans > -1; }).length;
    var reveal = st.instant && it.checked;
    saveRun();
    panel.innerHTML =
      '<div class="cbt-bar"><b>' + st.label + '</b><span class="cbt-prog">' + done + ' / ' + n + ' 답함</span>' + (st.end ? '<span class="cbt-time"></span>' : '') +
      '<button type="button" class="cbt-quit">그만하기</button>' + (st.instant ? '' : '<button type="button" class="cbt-submit">' + (st.submitArmed ? '정말 제출할까요? 한 번 더 누르면 채점' : '답안 제출') + '</button>') + '</div>' +
      '<div class="cbt-body"><article class="cbt-q">' +
      '<div class="cbt-qmeta">' + st.groups[it.g].name + ' · <b>' + (st.cur + 1) + '번</b>' + (q.mine ? ' · 내 문제' : '') + (q.exam ? ' · 기출 ' + q.exam.replace(/-/g, '.') + ' ' + q.n + '번' : '') + '</div>' +
      '<div class="cbt-qtext">' + q.q + '</div>' + (q.code ? '<pre class="cbt-code">' + esc(q.code) + '</pre>' : '') + (q.hint ? '<p class="qz-hint">' + esc(q.hint) + '</p>' : '') + (q.img ? [].concat(q.img).map(function (u) { return '<img class="cbt-img" src="' + u + '" alt="문제 그림">'; }).join('') : '') +
      '<div class="cbt-opts" role="radiogroup" aria-label="보기">' + q.o.map(function (o, k) {
        var cls = 'opt' + (it.ans === k ? ' sel' : '') + (reveal && okA(q, k) ? ' right' : '') + (reveal && it.ans === k && !okA(q, k) ? ' wrong' : '');
        return '<button type="button" role="radio" aria-checked="' + (it.ans === k) + '" class="' + cls + '" data-k="' + k + '"' + (reveal ? ' disabled' : '') + '><span class="on">' + NUM[k] + '</span><span>' + o + '</span></button>';
      }).join('') + '</div>' +
      (reveal ? '<div class="cbt-exp ' + (okA(q, it.ans) ? 'ok' : 'no') + '"><b>' + (okA(q, it.ans) ? '정답입니다' : '틀렸습니다 · 정답 ' + NUM[q.a]) + '</b><p>' + q.e + '</p>' + topicLink(q.topic) + '</div>' : '') +
      '<div class="cbt-nav"><button type="button" class="cbt-prev"' + (st.cur ? '' : ' disabled') + '>◀ 이전</button>' +
      (st.cur < n - 1 ? '<button type="button" class="cbt-next primary">다음 ▶</button>' : (st.instant ? '<button type="button" class="cbt-fin primary">결과 보기</button>' : '')) + '</div>' +
      '</article><aside class="cbt-omr" aria-label="답안지">' + st.groups.map(function (g, gi) {
        return '<div class="omr-g"><div class="omr-h">' + g.name + '</div><div class="omr-grid">' + st.items.map(function (x, i) {
          if (x.g !== gi) return '';
          var c = 'omr' + (i === st.cur ? ' cur' : '') + (x.ans > -1 ? ' ans' : '') + (st.instant && x.checked ? (okA(x.q, x.ans) ? ' ok' : ' no') : '');
          return '<button type="button" class="' + c + '" data-i="' + i + '" aria-label="' + (i + 1) + '번">' + (i + 1) + '</button>';
        }).join('') + '</div></div>';
      }).join('') + '</aside></div>';
    if (st.end) tick();
    panel.querySelectorAll('.opt').forEach(function (b) { b.addEventListener('click', function () { choose(+b.dataset.k); }); });
    panel.querySelectorAll('.omr').forEach(function (b) { b.addEventListener('click', function () { st.cur = +b.dataset.i; st.submitArmed = false; render(); }); });
    var on = function (sel, f) { var e = panel.querySelector(sel); if (e) e.addEventListener('click', f); };
    on('.cbt-prev', function () { st.cur--; st.submitArmed = false; render(); });
    on('.cbt-next', function () { st.cur++; st.submitArmed = false; render(); });
    on('.cbt-fin', function () { finish(false); });
    on('.cbt-quit', quit);
    on('.cbt-submit', function () { if (st.submitArmed) finish(false); else { st.submitArmed = true; render(); } });
    var cur = panel.querySelector('.omr.cur'); if (cur && cur.scrollIntoView && window.innerWidth > 820) cur.scrollIntoView({ block: 'nearest' });
  }
  function choose(k) {
    var it = state.items[state.cur];
    if (state.instant && it.checked) return;
    it.ans = k;
    if (state.instant) { it.checked = true; record([it]); }
    else if (state.cur < state.items.length - 1) { render(); setTimeout(function () { if (state && state.items[state.cur] === it) { state.cur++; render(); } }, 250); return; }
    render();
  }
  // 답한 문제만 기록 (안 푼 문제는 오답에 넣지 않음). 오답 노트·누적 정답률은 progress.js
  function record(list) {
    list.forEach(function (it) { if (it.ans > -1) window.PilgiData.answer(it.q, okA(it.q, it.ans)); });
    document.dispatchEvent(new CustomEvent('pilgi-progress'));  // '오늘' 카드의 오답 수 갱신
  }

  /* ---------- 결과 ---------- */
  // 틀린 문제를 관련 차시별로 모아 약한 차시부터 보여 준다
  function weakTable(items) {
    var m = {};
    items.forEach(function (x) { if (!x.q.topic) return; var t = m[x.q.topic] = m[x.q.topic] || { n: 0, w: 0 }; t.n++; if (!okA(x.q, x.ans)) t.w++; });
    var rows = Object.keys(m).filter(function (t) { return m[t].w; }).sort(function (a, b) { return m[b].w - m[a].w || m[a].n - m[b].n; }).slice(0, 10);
    if (!rows.length) return '';
    return '<div class="res-weak"><h3>다시 볼 차시 (틀린 문제 많은 순)</h3><table><tr><th>차시</th><th>틀림 / 출제</th></tr>' + rows.map(function (t) {
      return '<tr><td>' + topicLink(t).replace('관련 차시: ', '').replace(' →', '') + '</td><td>' + m[t].w + ' / ' + m[t].n + '</td></tr>';
    }).join('') + '</table></div>';
  }
  // 틀린 문제가 많은 차시 → {title, id, w, n} (많은 순)
  function weakRows(items) {
    var m = {}, order = [];
    items.forEach(function (x) {
      var t = owner(x.q.topic) || x.q.topic; if (!t) return;
      if (!m[t]) { m[t] = { t: t, n: 0, w: 0 }; order.push(m[t]); }
      m[t].n++; if (!okA(x.q, x.ans)) m[t].w++;
    });
    return order.filter(function (r) { return r.w; }).sort(function (a, b) { return b.w - a.w || a.n - b.n; });
  }
  function cardFor(t) { return [].filter.call(document.querySelectorAll('section.subj .card'), function (c) { return c.dataset.title && c.dataset.title.indexOf(t) === 0; })[0]; }
  // 연습·진단: 먼저 볼 차시 2개를 큰 버튼으로
  function firstReview(items) {
    var rows = weakRows(items).map(function (r) { var c = cardFor(r.t); return c ? { t: c.dataset.title, id: c.id, w: r.w } : null; }).filter(Boolean).slice(0, 2);
    if (!rows.length) return '';
    return '<div class="res-first"><h3>오늘 먼저 볼 차시</h3><div class="rf-btns">' + rows.map(function (r) {
      return '<a href="#' + r.id + '" class="cbt-topic rf-btn"><b>' + r.t + ' →</b><small>' + r.w + '문제 틀림</small></a>';
    }).join('') + '</div></div>';
  }
  // 과목 점수가 과락선(40점) 근처면 띠 하나 (연습·진단 — 실전은 막대에 이미 '과락' 표시)
  function cutBand(per) {
    var low = per.filter(function (p) { return p.score <= 55; });
    if (!low.length) return '';
    return '<div class="res-cut' + (low.some(function (p) { return p.score < 40; }) ? ' under' : '') + '"><b>과락 경계</b><span>' + low.map(function (p) {
      return p.name.replace(/ 진단$/, '') + ' ' + p.score + '점' + (p.score < 40 ? ' — 실제 시험이면 과락(40점 미만)' : ' — 과락선 40점 바로 위');
    }).join('<br>') + '</span><small>실제 시험은 한 과목이라도 40점 미만이면 평균이 높아도 떨어집니다. 아래 차시부터 보세요.</small></div>';
  }
  // 진단: 합격 대신 다음 행동
  function diagNext(items) {
    var ok = 0, no = 0, seen = {};
    var skip = 0;
    items.forEach(function (x) { var t = owner(x.q.topic); if (!t || seen[t]) return; seen[t] = 1; if (x.ans < 0) skip++; else if (okA(x.q, x.ans)) ok++; else no++; });
    return '<div class="res-diag"><p>맞힌 차시 <b>' + ok + '개</b>는 학습 계획 뒤로 미뤘습니다 · 틀린 차시 <b>' + no + '개</b>는 먼저 공부합니다.' + (skip ? ' 안 푼 ' + skip + '개는 기록하지 않았습니다.' : '') + '</p>' +
      '<a href="#s6-1" class="cbt-topic rf-plan">학습 계획 보기 →</a></div>';
  }
  function finish(timeout) {
    stopTimer();
    var st = state; if (!st || st.over) return;
    st.over = true;   // 채점 끝: 다시 제출·키보드 이동 막기
    clearRun();
    keep(st);
    var per = st.groups.map(function (g, gi) {
      var its = st.items.filter(function (x) { return x.g === gi; }), c = its.filter(function (x) { return okA(x.q, x.ans); }).length;
      return { name: g.name, n: its.length, c: c, score: Math.round(c / its.length * 100) };
    });
    var tot = st.items.length, cor = st.items.filter(function (x) { return okA(x.q, x.ans); }).length;
    var avg = Math.round(per.reduce(function (a, p) { return a + p.score; }, 0) / per.length);
    // 진단은 합격 판정·기록 없음 (차시를 고르는 시험). 실전·회차별만 합격/불합격
    // 기출 구간(100문항 전체가 아님)은 합격 판정 없이 결과만
    var part = st.mode === 'exam' && st.arg && !(st.arg.a <= 1 && st.arg.b >= 100);
    var diag = st.mode === 'diag', exam = !st.instant && !diag && !part, pass = per.every(function (p) { return p.score >= 40; }) && avg >= 60;
    var mins = Math.round((Date.now() - st.started) / 60000);
    if (exam) {
      var h = load(LS.hist, []); var d = new Date();
      h.unshift({ t: d.getTime(), d: (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2), m: st.label.replace('실전 · ', ''), avg: avg, pass: pass });
      save(LS.hist, h.slice(0, 20));
    }
    panel.innerHTML =
      '<div class="cbt-res ' + (exam ? (pass ? 'pass' : 'fail') : '') + '"><div class="res-top"><div><small>' + st.label + (timeout ? ' · 시간 종료' : '') + ' · ' + mins + '분</small>' +
      '<h2>' + (exam ? (pass ? '합격' : '불합격') : diag ? '진단 결과' : '결과') + '</h2><p>' + tot + '문제 중 <b>' + cor + '</b>개 정답 · 평균 <b>' + avg + '점</b></p></div>' +
      '<div class="res-btns"><button type="button" class="primary res-again">같은 형식 다시</button><button type="button" class="res-home">처음 화면</button></div></div>' +
      (diag ? diagNext(st.items) : '') +
      (per.length > 1 || exam || diag || st.mode === 'sub' ? '<div class="res-bars">' + per.map(function (p) {
        return '<div class="rb-row"><span class="rb-n">' + p.name + '</span><div class="rb-track"><i style="width:' + p.score + '%" class="' + (p.score < 40 ? 'low' : '') + '"></i><b class="rb-40" title="과락선 40점"></b></div><span class="rb-s">' + p.score + '점' + (p.score < 40 ? ' 과락' : '') + '</span></div>';
      }).join('') + '</div>' : '') + (st.mode === 'sub' || diag ? cutBand(per) : '') + '</div>' +
      (st.mode === 'sub' || diag || part ? firstReview(st.items) : '') +
      weakTable(st.items) +
      '<div class="res-filter"><label><input type="checkbox" id="res-wrong" checked> 틀린 문제만 보기</label></div><ol class="res-list">' +
      st.items.map(function (x, i) {
        var ok = okA(x.q, x.ans);
        return '<li class="' + (ok ? 'ok' : 'no') + '"><div class="rl-q"><b>' + (i + 1) + '.</b> ' + x.q.q + '</div>' + (x.q.code ? '<pre class="cbt-code">' + esc(x.q.code) + '</pre>' : '') + (x.q.hint ? '<p class="qz-hint">' + esc(x.q.hint) + '</p>' : '') + (x.q.img ? [].concat(x.q.img).map(function (u) { return '<img class="cbt-img" src="' + u + '" alt="문제 그림" loading="lazy">'; }).join('') : '') +
          '<div class="rl-a">내 답 <b>' + (x.ans > -1 ? NUM[x.ans] + ' ' + x.q.o[x.ans] : '안 씀') + '</b>' + (ok ? '' : ' · 정답 <b class="r">' + NUM[x.q.a] + ' ' + x.q.o[x.q.a] + '</b>') + '</div>' +
          '<p class="rl-e">' + x.q.e + '</p>' + topicLink(x.q.topic) + '</li>';
      }).join('') + '</ol>';
    var list = panel.querySelector('.res-list'), cb = panel.querySelector('#res-wrong');
    function f() { list.classList.toggle('only-wrong', cb.checked); }
    cb.addEventListener('change', f); f();
    var mode = st.mode, sub = st.arg;
    if (part) { var b2 = document.createElement('button'); b2.type = 'button'; b2.textContent = '다른 구간 고르기'; b2.addEventListener('click', function () { examPick(sub.d); }); panel.querySelector('.res-btns').appendChild(b2); }
    panel.querySelector('.res-again').addEventListener('click', function () { start(mode, sub); });
    panel.querySelector('.res-home').addEventListener('click', home);
    window.scrollTo(0, 0);
  }

  panel.addEventListener('click', function (e) {
    var a = e.target.closest('a.cbt-topic'); if (!a) return;
    close();
  });
  document.addEventListener('keydown', function (e) {
    if (!state || state.over || panel.hidden || e.target.tagName === 'INPUT') return;
    var k = '1234'.indexOf(e.key);
    if (k > -1 && panel.querySelector('.opt')) choose(k);
    if (e.key === 'ArrowRight' && state.cur < state.items.length - 1) { state.cur++; render(); }
    if (e.key === 'ArrowLeft' && state.cur > 0) { state.cur--; render(); }
  });

  // 다른 화면('오늘' 카드)에서 바로 시작: PilgiCBT.start('quick' | 'wrong')
  window.PilgiCBT = {
    open: open,
    start: function (mode, sub) {
      open();
      if (mode === 'wrong' && !window.PilgiCBT.wrongCount() && ixWrong().length) return ixWrongRun();
      start(mode, sub);
    },
    examPick: function (d) { open(); examPick(d); },
    wrongCount: function () { var m = byId(); return window.PilgiData.wrongIds().filter(function (id) { return m[id]; }).length; }
  };
  if (location.hash === '#cbt') open();
})();
