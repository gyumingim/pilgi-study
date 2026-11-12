// 차시마다 붙는 쪽지시험: 그 차시 주제 문제를 바로 채점, 최고 점수는 목록에 표시, 틀린 문제는 CBT 오답 노트로
(function () {
  var KEY = 'pilgi-quiz', WRONG = 'pilgi-cbt-wrong', NUM = ['①', '②', '③', '④'];
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // 문제의 topic 은 그것으로 시작하는 차시 제목 중 가장 짧은 차시에 속한다
  // ('객체지향' 문제는 '객체지향' 차시로, 'GoF 디자인 패턴' 과 'GoF 디자인 패턴 (23개)' 는 같은 차시로). 기출은 차시 정보가 없어 제외.
  var TITLES = null;
  function owner(topic) {
    if (!TITLES) TITLES = [].map.call(document.querySelectorAll('section.subj .card'), function (c) { return c.dataset.title || c.querySelector('h3').childNodes[0].textContent.trim(); });
    var m = TITLES.filter(function (t) { return t.indexOf(topic) === 0; }).sort(function (a, b) { return a.length - b.length; });
    return m[0];
  }
  function questionsFor(title) {
    return (window.QBank || []).filter(function (q) { return q.topic && !q.exam && owner(q.topic) === title; });
  }
  function scores() { return load(KEY, {}); }
  // 기본 문제(섞어서) 다음에 응용 문제(섞어서)
  function order(qs) {
    return shuffle(qs.filter(function (q) { return q.level !== '응용'; })).concat(shuffle(qs.filter(function (q) { return q.level === '응용'; })));
  }

  function mount(card) {
    var title = card.dataset.title, qs = questionsFor(title);
    if (!qs.length) return;
    var box = card.querySelector('.quiz');
    if (!box) { box = document.createElement('section'); box.className = 'quiz'; card.appendChild(box); }
    intro(box, title, qs);
    skipLink(card, box);
  }
  // 차시 맨 위 작은 바로가기: "아는 내용이면 쪽지시험 먼저 →" (빈출 표시 줄 아래, 없으면 제목 아래)
  function skipLink(card, box) {
    if (card.querySelector('.qz-skip')) return;
    var h = card.querySelector('h3'); if (!h) return;
    var p = document.createElement('p'); p.className = 'qz-skip';
    p.innerHTML = '<button type="button">아는 내용이면 쪽지시험 먼저 →</button>';
    var f = card.querySelector('.freq'); (f && f.parentNode === h.parentNode ? f : h).after(p);
    p.querySelector('button').addEventListener('click', function () {
      var st = box.querySelector('.qz-start');
      if (st && !box.querySelector('.qz-list')) st.click();
      // 위에 붙어 있는 탭 줄(nav.bar, sticky)에 쪽지시험 제목이 가리지 않게
      var bar = document.querySelector('nav.bar'), ps = bar && getComputedStyle(bar).position;
      var off = bar && (ps === 'sticky' || ps === 'fixed') ? bar.offsetHeight : 0;
      window.scrollTo(0, Math.max(0, box.getBoundingClientRect().top + window.pageYOffset - off - 8));
    });
  }
  function intro(box, title, qs) {
    var s = scores()[title];
    box.innerHTML = '<div class="qz-head"><span class="qz-badge">쪽지시험</span><b>' + title + '</b><span class="qz-meta">' + qs.length + '문제' +
      (s ? ' · 최고 ' + s.best + '/' + s.n + (s.best === s.n ? ' 만점' : '') : '') + '</span></div>' +
      '<p class="qz-desc">기본 문제 다음에 <b>응용</b>(기출 수준) 문제가 나옵니다. 고르면 바로 채점되고, 틀린 문제는 CBT 오답 노트에 들어갑니다.</p>' +
      '<button type="button" class="primary qz-start">' + (s ? '다시 풀기' : '쪽지시험 시작') + '</button>' +
      (s && window.PilgiStudy ? window.PilgiStudy.ruleHTML(title) : '');
    box.querySelector('.qz-start').addEventListener('click', function () { run(box, title, order(qs)); });
  }
  function run(box, title, qs) {
    if (window.PilgiMix) qs = qs.map(window.PilgiMix);  // 풀 때마다 보기 순서도 섞음
    var ans = qs.map(function () { return -1; });
    function draw() {
      var done = ans.filter(function (a) { return a > -1; }).length, right = ans.filter(function (a, i) { return a === qs[i].a; }).length;
      box.innerHTML = '<div class="qz-head"><span class="qz-badge">쪽지시험</span><b>' + title + '</b><span class="qz-meta">' + done + ' / ' + qs.length + ' 풂 · 맞힘 ' + right + '</span></div>' +
        '<ol class="qz-list">' + qs.map(function (q, i) {
          var a = ans[i], show = a > -1;
          return '<li class="qz-q' + (show ? (a === q.a ? ' ok' : ' no') : '') + '"><div class="qz-text">' + (q.level === '응용' ? '<span class="qz-lv">응용</span> ' : '') + q.q + '</div>' + (q.code ? '<pre class="cbt-code">' + esc(q.code) + '</pre>' : '') +
            '<div class="qz-opts">' + q.o.map(function (o, k) {
              var c = 'opt' + (a === k ? ' sel' : '') + (show && k === q.a ? ' right' : '') + (show && a === k && k !== q.a ? ' wrong' : '');
              return '<button type="button" class="' + c + '" data-i="' + i + '" data-k="' + k + '"' + (show ? ' disabled' : '') + '><span class="on">' + NUM[k] + '</span><span>' + o + '</span></button>';
            }).join('') + '</div>' +
            (show ? '<div class="cbt-exp ' + (a === q.a ? 'ok' : 'no') + '"><b>' + (a === q.a ? '정답' : '오답 · 정답 ' + NUM[q.a]) + '</b><p>' + q.e + '</p></div>' : '') + '</li>';
        }).join('') + '</ol>' +
        (done === qs.length ? endHTML(right) : '');
      box.querySelectorAll('.opt').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.dataset.i, k = +b.dataset.k; if (ans[i] > -1) return;
          ans[i] = k; record(qs[i], k);
          if (ans.every(function (x) { return x > -1; })) finish();
          var y = window.scrollY; draw(); window.scrollTo(0, y);
        });
      });
      var ag = box.querySelector('.qz-again'); if (ag) ag.addEventListener('click', function () { run(box, title, order(qs)); box.scrollIntoView({ block: 'start' }); });
    }
    // 결과 문구: '다음 차시로' 는 완료 조건(쪽지 80% + 기출 60%)을 다 채웠을 때만 (study.js 의 한 줄 규칙과 같은 말)
    function endHTML(right) {
      var n = qs.length, pass = right >= Math.ceil(n * 0.8), S = window.PilgiStudy, R = S ? S.rule(title) : { met: pass, needPast: false };
      var msg = pass && R.met ? (right === n ? '만점! 이 차시 완료입니다.' : '완료 기준(80%) 통과. 틀린 해설만 다시 읽어 보세요.')
        : pass ? '쪽지시험 통과. 이 차시 기출 60%까지 맞히면 완료입니다.'
        : right >= Math.ceil(n * 0.8) - 1 ? '1문제만 더 맞히면 쪽지 통과입니다. 해설을 읽고 다시 풀어 보세요.'
        : '위의 그림·애니메이션(보기 탭: 응집도 등도)과 아래 그림 정리를 한 번 더 보고 다시 풀어 보세요.';
      return '<div class="qz-end ' + (right === n ? 'perfect' : '') + '"><b>' + right + ' / ' + n + '</b><span>' + msg + '</span>' +
        '<button type="button" class="qz-again">다시 풀기 (순서 섞기)</button>' + (S ? S.ruleHTML(title) : '') + '</div>';
    }
    function finish() {
      var right = ans.filter(function (a, i) { return a === qs[i].a; }).length, S = scores(), p = S[title] || { best: 0, n: qs.length, tries: 0 };
      S[title] = { best: Math.max(p.best, right), n: qs.length, last: right, tries: (p.tries || 0) + 1 };
      save(KEY, S); badges();
      if (window.PilgiStudy) window.PilgiStudy.check(title);  // 규칙 충족 시 '이 차시 완료' 자동 체크
    }
    draw();
  }
  function record(q, k) {
    var w = load(WRONG, []), i = w.indexOf(q.id);
    if (k === q.a) { if (i > -1) w.splice(i, 1); } else if (i < 0) w.push(q.id);
    save(WRONG, w);
    // CBT 에서 '쪽지시험에서 맞힌 문제 빼기' 에 쓰는 기록
    var sv = load('pilgi-solved', []), j = sv.indexOf(q.id);
    if (k === q.a) { if (j < 0) sv.push(q.id); } else if (j > -1) sv.splice(j, 1);
    save('pilgi-solved', sv);
  }
  // 차시 목록에 쪽지시험 점수 표시
  function badges() {
    var S = scores();
    document.querySelectorAll('.toc button[data-id]').forEach(function (b) {
      var card = document.getElementById(b.dataset.id); if (!card) return;
      var s = S[card.dataset.title], old = b.querySelector('.toc-q'); if (old) old.remove();
      if (!s) return;
      var t = document.createElement('span');
      t.className = 'toc-q' + (s.best === s.n ? ' full' : '');
      t.textContent = s.best + '/' + s.n; t.title = '쪽지시험 최고 점수';
      b.appendChild(t);
    });
  }
  document.addEventListener('lesson-shown', function (e) { mount(e.detail); badges(); });
  var cur = document.querySelector('.card:not([hidden])');
  if (cur && cur.closest('section.subj') && !cur.closest('section.subj').hidden) { mount(cur); badges(); }
})();
