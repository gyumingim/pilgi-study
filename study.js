// 빈출도(기출 몇 번 나왔나) 표시 + 차시별 기출 풀기(로컬만) + 시험일 기준 학습 계획
// 데이터: freq.js → window.PilgiFreq = { exams: 8, counts: {차시 제목: 문제 수} } (숫자만, 공개 가능)
//        local/freq-ids.js → window.PilgiFreqIds = {차시 제목: [기출 id...]} (로컬 전용)
(function () {
  var F = window.PilgiFreq || { exams: 0, counts: {} }, IDS = window.PilgiFreqIds || null;
  // 복수 정답(기출 '확정 답안' 정정) 지원: q.acc = [정답 인덱스들]
  function okA(q, k) { return q.acc ? q.acc.indexOf(k) > -1 : k === q.a; }
  var NUM = ['①', '②', '③', '④'], PLAN = 'pilgi-plan', QUIZ = 'pilgi-quiz', WRONG = 'pilgi-cbt-wrong';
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
    var n = count(card.dataset.title), t = tier(n), ids = IDS && IDS[card.dataset.title] || [];
    var d = document.createElement('div'); d.className = 'freq t' + t;
    d.innerHTML = '<span class="freq-tag">' + (t ? '빈출 ' + TIER_LABEL[t] : '기출 없음') + '</span><span>2020~2022 기출 ' + F.exams + '회 중 <b>' + n + '문제</b>' +
      (t === 3 ? ' · 매 회 나오는 편' : t === 0 ? ' · 2027 개편으로 새로 나올 수 있는 범위' : '') + '</span>' +
      (ids.length ? '<button type="button" class="freq-go">이 차시 기출 풀기 (' + ids.length + ')</button>' : '');
    card.querySelector('h3').after(d);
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
        }).join('') + '</ol>';
      box.querySelectorAll('.opt').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.dataset.i, k = +b.dataset.k; if (ans[i] > -1) return; ans[i] = k;
          var w = load(WRONG, []), j = w.indexOf(qs[i].id);
          if (okA(qs[i], k)) { if (j > -1) w.splice(j, 1); } else if (j < 0) w.push(qs[i].id);
          save(WRONG, w);
          if (ans.every(function (x) { return x > -1; })) {
            var right = ans.filter(function (x, j) { return okA(qs[j], x); }).length, P = load(PAST, {}), t = card.dataset.title;
            P[t] = { best: Math.max((P[t] || {}).best || 0, right), n: qs.length }; save(PAST, P);
          }
          var y = window.scrollY; draw(); window.scrollTo(0, y);
        });
      });
    }
    draw(); box.scrollIntoView({ block: 'start' });
  }

  /* ---------- 학습 계획 ---------- */
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function md(d) { return (d.getMonth() + 1) + '/' + d.getDate() + '(' + '일월화수목금토'[d.getDay()] + ')'; }
  function state(card) {
    var t = card.dataset.title, q = load(QUIZ, {})[t], v = load('pilgi-visited', {})[card.id];
    if (load('pilgi-done', {})[t]) return 'done';   // '이 차시 완료' 직접 체크
    var quizOk = q && q.best >= Math.ceil(q.n * 0.8);
    var needPast = IDS && (IDS[t] || []).length >= 3, p = load(PAST, {})[t];
    var pastOk = !needPast || (p && p.best >= Math.ceil(p.n * 0.6));
    if (quizOk && pastOk) return 'done';
    if (!q && load('pilgi-diag', {})[t] === true) return 'known';   // 진단 시험에서 맞힘
    if (quizOk) return 'quiz';   // 쪽지는 통과, 이 차시 기출은 아직
    if (q || v) return 'seen';
    return 'todo';
  }
  function buildPlan(root) {
    var P = load(PLAN, {}), today = new Date(); today.setHours(0, 0, 0, 0);
    var mins = +P.min || 90;
    var exam = P.date ? new Date(P.date + 'T00:00:00') : null;
    var head = '<div class="plan-form"><label for="plan-date">필기 시험일</label><input type="date" id="plan-date" value="' + (P.date || '') + '" min="' + ymd(today) + '">' +
      '<label for="plan-rest">쉬는 요일</label><select id="plan-rest"><option value="">없음</option>' + '일월화수목금토'.split('').map(function (c, i) { return '<option value="' + i + '"' + (String(P.rest) === String(i) ? ' selected' : '') + '>' + c + '요일</option>'; }).join('') + '</select>' +
      '<label for="plan-min">하루 공부 시간</label><select id="plan-min">' + [[20, '20분 (출퇴근)'], [45, '45분'], [90, '1시간 30분'], [150, '2시간 30분'], [240, '4시간 이상']].map(function (o) { return '<option value="' + o[0] + '"' + (mins === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
      '<p class="plan-note">2027년 1회 필기 날짜는 보통 12월에 큐넷에 공고됩니다. 공고 전에는 예상 날짜를 넣고, 공고가 나오면 바꾸세요.' + (IDS ? ' 기출이 3문제 이상인 차시는 <b>이 차시 기출 60%</b>까지 맞혀야 완료(✓)입니다.' : '') + '</p>';
    if (!exam || exam <= today) { root.innerHTML = head + '<p class="plan-empty">시험일을 넣으면 오늘부터 시험 전날까지 하루 분량을 짜 드립니다.</p>'; wire(root); return; }
    var days = [];
    for (var d = new Date(today); d < exam; d = addDays(d, 1)) if (String(d.getDay()) !== String(P.rest)) days.push(new Date(d));
    var C = cards(), order = C.map(function (c, i) { return { c: c, i: i, n: count(c.dataset.title), st: state(c) }; });
    // 이미 완료한 차시는 뒤로, 그다음 빈출 높은 순, 같은 등급은 과목·차시 순서
    var rank = function (o) { return o.st === 'done' ? 2 : o.st === 'known' ? 1 : 0; };
    order.sort(function (a, b) { return rank(a) - rank(b) || tier(b.n) - tier(a.n) || a.i - b.i; });
    var N = order.length, done = order.filter(function (o) { return o.st === 'done'; }).length;
    var review = Math.min(14, Math.max(3, Math.floor(days.length / 4)));
    if (days.length - review < 5) review = Math.max(1, Math.floor(days.length / 3));
    var sd = Math.max(1, days.length - review);
    // 하루 공부 시간으로 처리할 수 있는 차시 수 (차시 1개 ≈ 25분: 그림·정리·쪽지)
    var cap = Math.max(1, Math.floor(mins / 25)), need = Math.ceil((N - done) / sd);
    var rows = [], todayRow = -1, k;
    var todo = order.slice(0, N - done), fin = order.slice(N - done);
    for (k = 0; k < sd; k++) {
      var chunk = todo.slice(Math.floor(k * todo.length / sd), Math.floor((k + 1) * todo.length / sd));
      rows.push({ d: days[k], items: chunk.map(function (o) { return { t: o.c.dataset.title, id: o.c.id, st: o.st, tier: tier(o.n) }; }) });
    }
    // 복습: 하루 시간에 맞춰 기출 회차를 쪼갬 (150분 이상이면 100문항 한 번에)
    var exams = Object.keys((window.QBank || []).reduce(function (m, q) { if (q.exam && !q.old) m[q.exam] = 1; return m; }, {})).sort().reverse();
    var chunkQ = mins >= 150 ? 100 : mins >= 90 ? 40 : mins >= 45 ? 20 : 10, parts = [];
    exams.forEach(function (e) { for (var a = 1; a <= 100; a += chunkQ) parts.push('기출 ' + e.replace(/-/g, '.') + ' ' + (chunkQ === 100 ? '회차 전체(100문항, 150분)' : a + '~' + Math.min(100, a + chunkQ - 1) + '번')); });
    var pi = 0;
    for (var r = 0; r < review; r++) {
      var task;
      if (r === review - 1) task = mins >= 120 ? '실전 모의고사(2027년형 80문항 120분) + 오답 노트 마지막 정리' : '오답 노트 마지막 정리 + 빈출 ★★★ 차시 쪽지시험 다시';
      else if (parts.length && r % 3 !== 2) task = parts[pi++ % parts.length] + ' + 틀린 문제 관련 차시 다시 보기';
      else task = '오답 노트 풀기 + 완료(✓) 안 된 차시 다시';
      rows.push({ d: days[sd + r], review: task });
    }
    rows.forEach(function (row, i) { if (row.d && ymd(row.d) === ymd(today)) todayRow = i; });
    var behind = 0;
    rows.forEach(function (row) { if (row.items && row.d < today) row.items.forEach(function (it) { if (it.st !== 'done') behind++; }); });
    var dleft = Math.round((exam - today) / 864e5);
    var warn = need > cap ? '<p class="plan-behind">하루 ' + mins + '분으로는 차시를 하루 ' + cap + '개 정도 볼 수 있는데, 시험일까지 하루 <b>' + need + '개</b>가 필요합니다. 공부 시간을 늘리거나 ★ 낮은 차시는 쪽지시험만 풀고 넘어가세요.</p>' : '';
    root.innerHTML = head +
      '<div class="plan-sum"><div><b>D-' + dleft + '</b><span>시험까지</span></div><div><b>' + done + ' / ' + N + '</b><span>완료 차시</span></div><div><b>' + need + '</b><span>하루 차시 (남은 것)</span></div><div><b>' + review + '일</b><span>마지막 복습 기간</span></div></div>' +
      '<div class="plan-bar"><i style="width:' + (done / N * 100).toFixed(1) + '%"></i></div>' + warn +
      (behind ? '<p class="plan-behind">지난 날짜에 못 끝낸 차시가 <b>' + behind + '개</b> 있습니다. 계획은 매일 남은 차시로 다시 나뉩니다.</p>' : '') +
      '<ol class="plan-days">' + rows.map(function (row, i) {
        var cls = (i === todayRow ? 'today ' : '') + (row.d < today ? 'past ' : '') + (row.review ? 'rev' : '');
        return '<li class="' + cls + '"><span class="pd">' + md(row.d) + (i === todayRow ? ' <em>오늘</em>' : '') + '</span><span class="pi">' +
          (row.review ? '<span class="pl-task">' + row.review + '</span>' : row.items.map(function (it) {
            return '<a href="#' + it.id + '" class="pl-it ' + it.st + '">' + (it.st === 'done' ? '✓ ' : it.st === 'quiz' ? '◐ ' : it.st === 'known' ? '○ ' : '') + it.t + (it.tier ? ' <small>' + TIER_LABEL[it.tier] + '</small>' : '') + '</a>';
          }).join('')) + '</span></li>';
      }).join('') + '</ol>' +
      (fin.length ? '<details class="plan-fin"><summary>완료한 차시 ' + fin.length + '개</summary>' + fin.map(function (o) { return '<a href="#' + o.c.id + '" class="pl-it done">✓ ' + o.c.dataset.title + '</a>'; }).join('') + '</details>' : '') +
      '<p class="plan-note">◐ = 쪽지시험은 통과, 이 차시 기출이 아직 60% 미만 · ○ = 진단 시험에서 맞혀 뒤로 미룬 차시 (시간 남으면 쪽지시험만). CBT 탭의 <b>진단 시험</b>을 먼저 보면 아는 차시가 계획 뒤로 갑니다.</p>';
    wire(root);
    var t = root.querySelector('.plan-days li.today'); if (t && root.offsetParent) t.scrollIntoView({ block: 'nearest' });
  }
  function wire(root) {
    var di = root.querySelector('#plan-date'), re = root.querySelector('#plan-rest'), mi = root.querySelector('#plan-min');
    function upd() { var P = load(PLAN, {}); P.date = di.value; P.rest = re.value; P.min = +mi.value; save(PLAN, P); buildPlan(root); }
    di.addEventListener('change', upd); re.addEventListener('change', upd); mi.addEventListener('change', upd);
  }
  // 위쪽 탭 줄에 '학습 계획' 바로가기
  (function () {
    var tabs = document.querySelector('.tabs'); if (!tabs || !window.Lesson) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'plan-tab'; b.innerHTML = '<span class="bub">✓</span>학습 계획';
    var cbtTab = tabs.querySelector('.cbt-tab'); tabs.insertBefore(b, cbtTab || null);
    b.addEventListener('click', function () { if (document.body.classList.contains('cbt-on')) location.hash = '#s6-1'; window.Lesson.go('s6', 1); });
  })();

  document.addEventListener('lesson-shown', function (e) {
    var card = e.detail;
    cardInfo(card); badges();
    var pr = card.querySelector('#plan-root'); if (pr) buildPlan(pr);
  });
  var cur = document.querySelector('.card:not([hidden])');
  if (cur && !cur.closest('section.subj').hidden) { cardInfo(cur); badges(); var pr = cur.querySelector('#plan-root'); if (pr) buildPlan(pr); }
})();
