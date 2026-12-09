// 차시마다 붙는 쪽지시험: 그 차시 주제 문제를 바로 채점, 최고 점수는 목록에 표시, 틀린 문제는 CBT 오답 노트로
// 4지선다(window.QBank) 다음, 응용 앞에 인터랙티브 문제(window.QuizIX: 짝 맞추기·순서 맞추기·빈칸 끌어 넣기)가 나온다.
(function () {
  var KEY = 'pilgi-quiz', NUM = ['①', '②', '③', '④'];
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // 문제의 topic 은 그것으로 시작하는 차시 제목 중 가장 짧은 차시에 속한다
  // ('객체지향' 문제는 '객체지향' 차시로, 'GoF 디자인 패턴' 과 'GoF 디자인 패턴 (23개)' 는 같은 차시로). 기출은 차시 정보가 없어 제외.
  var TITLES = null;
  function owner(topic) {
    if (!TITLES) TITLES = [].map.call(document.querySelectorAll('section.subj .card'), function (c) { return c.dataset.title || c.querySelector('h3').childNodes[0].textContent.trim(); });
    var m = TITLES.filter(function (t) { return t.indexOf(topic) === 0; }).sort(function (a, b) { return a.length - b.length; });
    return m[0];
  }
  // r: 1 = 1차(기존 문제, round 없음), 2 = 2차(round: 2, quiz2-*.js), 없으면 전부 (복습 쪽지)
  function questionsFor(title, r) {
    return (window.QBank || []).filter(function (q) { return q.topic && !q.exam && (!r || (q.round || 1) === r) && owner(q.topic) === title; });
  }
  // 인터랙티브 문제: 형식이 맞는 것만 (다른 파일이 아직 쓰는 중이어도 깨지지 않게)
  function ixValid(q) {
    if (!q || !q.topic || !q.id) return false;
    if (q.type === 'match') return Array.isArray(q.pairs) && q.pairs.length >= 2 && q.pairs.every(function (p) { return p && p.length === 2; });
    if (q.type === 'order') return Array.isArray(q.items) && q.items.length >= 2;
    if (q.type === 'fill') return typeof q.text === 'string' && /\{\{.+?\}\}/.test(q.text);
    return false;
  }
  // 쪽지시험은 4지선다만 (짝·순서·빈칸 뺌, 사용자 11-26: 폰에서 귀찮음). 다시 켜려면 IX_ON = true
  var IX_ON = false;
  function ixFor(title) {
    if (!IX_ON) return [];
    return (window.QuizIX || []).filter(function (q) { return ixValid(q) && owner(q.topic) === title; });
  }
  function isIX(q) { return !!(q.ix || (!q.o && (q.type === 'match' || q.type === 'order' || q.type === 'fill'))); }
  function scores() { return load(KEY, {}); }
  // 점수 칸: 1차 = 차시 제목 (완료 규칙·목록 배지가 이것을 봄), 2차 = '제목 · 2차' (같은 pilgi-quiz 에 따로, 동기화는 항목별 병합)
  function skey(title, r) { return r === 2 ? title + ' · 2차' : title; }
  function scoreLine(s) {
    return s ? ' · 최고 ' + s.best + '/' + s.n + (s.best === s.n ? ' 만점' : '') + (s.first != null ? ' · 첫 시도 ' + s.first + '/' + s.n + (s.fd ? ' (' + (new Date(s.fd).getMonth() + 1) + '/' + new Date(s.fd).getDate() + ')' : '') : '') + (s.d ? ' · 마지막 ' + (new Date(s.d).getMonth() + 1) + '/' + new Date(s.d).getDate() : '') : '';
  }
  // 기본 문제(섞어서) → 인터랙티브(섞어서) → 응용 문제(섞어서)
  function order(qs) {
    var ix = isIX;
    return shuffle(qs.filter(function (q) { return !ix(q) && q.level !== '응용'; }))
      .concat(shuffle(qs.filter(ix)))
      .concat(shuffle(qs.filter(function (q) { return !ix(q) && q.level === '응용'; })));
  }

  function mount(card) {
    var title = card.dataset.title, qs = questionsFor(title, 1).concat(ixFor(title)), qs2 = questionsFor(title, 2);
    if (!qs.length && !qs2.length) return;
    var box = card.querySelector('.quiz');
    if (!box) { box = document.createElement('section'); box.className = 'quiz'; card.appendChild(box); }
    box._q1 = qs; box._q2 = qs2;
    intro(box, title, qs, qs2);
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
  // 1차(기존) · 2차(새 문제) 쪽지 두 개. 2차는 1차를 푼 뒤 다른 문제로 한 번 더 확인하는 용도 (완료 규칙은 1차 기준)
  function intro(box, title, qs, qs2) {
    qs = qs || box._q1 || []; qs2 = qs2 || box._q2 || [];
    var S = scores(), s = S[skey(title, 1)], s2 = S[skey(title, 2)];
    box.innerHTML = '<div class="qz-head"><span class="qz-badge">쪽지시험</span><b>' + title + '</b></div>' +
      '<p class="qz-desc">기본 문제 다음에 <b>응용</b>(기출 수준) 문제가 나옵니다. 고르면 바로 채점되고, 틀린 문제는 오답 노트에 들어갑니다.' + (qs2.length ? ' <b>2차</b>는 1차와 다른 새 문제입니다.' : '') + '</p>' +
      (window.PilgiChoicesHTML ? window.PilgiChoicesHTML() : '') +
      (qs.length ? '<div class="qz-round"><button type="button" class="primary qz-start" data-r="1">' + (s ? '1차 다시 풀기' : '1차 쪽지시험 시작') + '</button><span class="qz-meta">' + qs.length + '문제' + scoreLine(s) + '</span></div>' : '') +
      (qs2.length ? '<div class="qz-round"><button type="button" class="primary qz-start" data-r="2">' + (s2 ? '2차 다시 풀기' : '2차 쪽지시험 시작') + '</button><span class="qz-meta">' + qs2.length + '문제' + scoreLine(s2) + '</span></div>' : '') +
      (s && window.PilgiStudy ? window.PilgiStudy.ruleHTML(title) : '');
    box.querySelectorAll('.qz-start').forEach(function (b) {
      b.addEventListener('click', function () { var r = +b.dataset.r; run(box, title, order(r === 2 ? qs2 : qs), { round: r }); });
    });
  }

  /* ---------- 인터랙티브 문제: 풀 때마다 새 판 ----------
     모든 형식을 '칸(slots) + 낱말 더미(pool)' 하나로 다룬다.
     chips[c] = 낱말, slots[k] = 칸 k 에 놓인 낱말 번호(없으면 -1), want[k] = 칸 k 의 정답 낱말. */
  function build(q) {
    q = q.src || q;
    var o = { ix: true, src: q, id: q.id, type: q.type, q: q.q || '', e: q.e || '', a: 1, sel: -1, res: null }, want, words;
    if (q.type === 'match') {
      o.rows = shuffle(q.pairs.map(function (p) { return { l: p[0], r: p[1] }; }));
      want = o.rows.map(function (r) { return r.r; }); words = want.slice();
    } else if (q.type === 'order') {
      want = q.items.slice(); words = want.slice();
    } else {
      o.parts = []; want = [];
      var re = /\{\{(.+?)\}\}/g, m, last = 0;
      while ((m = re.exec(q.text))) { o.parts.push(q.text.slice(last, m.index)); want.push(m[1].trim()); last = re.lastIndex; }
      o.parts.push(q.text.slice(last));
      words = want.concat(q.extra || []);
    }
    o.want = want;
    // 처음 낱말 더미가 정답 순서 그대로면 위에서부터 누르기만 해도 맞으니 다시 섞는다
    var chips = shuffle(words);
    for (var t = 0; t < 12 && words.length > 1 && chips.slice(0, want.length).join('\u0001') === want.join('\u0001'); t++) chips = shuffle(words);
    o.chips = chips;
    o.slots = want.map(function () { return -1; });
    return o;
  }
  function inPool(o) { return o.chips.map(function (c, i) { return i; }).filter(function (i) { return o.slots.indexOf(i) < 0; }); }
  function grade(o) { o.res = o.slots.map(function (c, k) { return c > -1 && o.chips[c] === o.want[k]; }); return o.res.every(Boolean); }
  var IXNAME = { match: '짝 맞추기', order: '순서 맞추기', fill: '빈칸 채우기' };
  // 끌기 없음 (폰에서 귀찮음, 사용자 11-26). 순서·빈칸은 누르면 다음 빈칸에 바로, 짝은 낱말 → 칸 누르기
  var IXHOW = { match: '낱말을 누른 뒤 알맞은 칸을 누르세요.', order: '1번부터 차례대로 낱말을 누르세요.', fill: '앞 빈칸부터 차례대로 낱말을 누르세요.' };

  function ixSlot(o, k, extra) {
    var c = o.slots[k], done = !!o.res, r = done ? (o.res[k] ? ' right' : ' wrong') : '';
    var lab = c > -1 ? '<span class="ix-chip in" data-c="' + c + '">' + esc(o.chips[c]) + '</span>' : '<span class="ix-ph">' + (o.type === 'fill' ? '　' : '빈칸') + '</span>';
    return '<button type="button" class="ix-slot' + (c > -1 ? ' full' : '') + (o.sel > -1 && !done ? ' ready' : '') + r + (extra || '') + '" data-s="' + k + '"' +
      (done ? ' disabled' : '') + ' aria-label="' + (k + 1) + '번 칸' + (c > -1 ? ': ' + esc(o.chips[c]) : ', 비어 있음') + '">' + lab + '</button>' +
      (done && !o.res[k] ? '<span class="ix-ans">정답 <b>' + esc(o.want[k]) + '</b></span>' : '');
  }
  function ixLi(o, i) {
    var done = !!o.res, ok = done && o.res.every(Boolean), body;
    if (o.type === 'match') {
      body = '<div class="ix-match">' + o.rows.map(function (r, k) {
        return '<div class="ix-row"><span class="ix-left">' + esc(r.l) + '</span><span class="ix-cell">' + ixSlot(o, k) + '</span></div>';
      }).join('') + '</div>';
    } else if (o.type === 'order') {
      body = '<div class="ix-order">' + o.want.map(function (w, k) {
        return '<div class="ix-row"><span class="ix-n">' + (k + 1) + '</span><span class="ix-cell">' + ixSlot(o, k) + '</span></div>';
      }).join('') + '</div>';
    } else {
      body = '<p class="ix-fill">' + o.parts.map(function (p, k) {
        return esc(p) + (k < o.want.length ? '<span class="ix-bl">' + ixSlot(o, k, ' ix-blank') + '</span>' : '');
      }).join('') + '</p>';
    }
    var pool = inPool(o), full = o.slots.every(function (c) { return c > -1; });
    return '<li class="qz-q qz-ix ix-' + o.type + (done ? (ok ? ' ok' : ' no') : '') + '" data-i="' + i + '">' +
      '<div class="qz-text"><span class="ix-kind">' + IXNAME[o.type] + '</span> ' + o.q + '</div>' +
      (done ? '' : '<p class="ix-how">' + IXHOW[o.type] + ' 놓인 낱말을 누르면 되돌아갑니다.</p>') + body +
      (done ? '' : '<div class="ix-pool" data-pool="1" aria-label="낱말">' + (pool.length ? pool.map(function (c) {
        return '<button type="button" class="ix-chip' + (o.sel === c ? ' sel' : '') + '" data-c="' + c + '" aria-pressed="' + (o.sel === c) + '">' + esc(o.chips[c]) + '</button>';
      }).join('') : '<span class="ix-empty">낱말을 모두 놓았습니다.</span>') + '</div>' +
        '<div class="ix-act"><button type="button" class="ix-check"' + (full ? '' : ' disabled') + '>확인</button>' +
        (full ? '' : '<span class="ix-left-n">빈칸 ' + o.slots.filter(function (c) { return c < 0; }).length + '개 남음</span>') + '</div>') +
      (done ? '<div class="cbt-exp ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '정답' : '오답 · ' + o.res.filter(Boolean).length + '/' + o.res.length + '칸 맞음') + '</b>' + (o.e ? '<p>' + o.e + '</p>' : '') + '</div>' : '') +
      '</li>';
  }

  // opts.kind: 없으면 차시 쪽지시험(점수 기록) · 'review' 복습 쪽지(opts.stage) · 'wrong' 오답 다시 풀기 (점수 기록 안 함)
  function run(box, title, qs, opts) {
    opts = opts || {};
    var raw = qs;
    // 풀 때마다 보기 순서도 섞음 (4지선다), 인터랙티브는 새 판
    qs = qs.map(function (q) { return isIX(q) ? build(q) : window.PilgiMix ? window.PilgiMix(q) : q; });
    var ans = qs.map(function () { return -1; });
    function draw() {
      var done = ans.filter(function (a) { return a > -1; }).length, right = ans.filter(function (a, i) { return a === qs[i].a; }).length;
      box.innerHTML = '<div class="qz-head"><span class="qz-badge">' + (opts.kind === 'review' ? '복습 쪽지 · 완료 ' + opts.stage + '일 뒤' : opts.kind === 'wrong' ? '오답 다시' : (opts.round === 2 ? '2차 쪽지' : opts.round === 1 ? '1차 쪽지' : '쪽지시험')) + '</span><b>' + title + '</b><span class="qz-meta">' + done + ' / ' + qs.length + ' 풂 · 맞힘 ' + right + '</span></div>' +
        '<ol class="qz-list">' + qs.map(function (q, i) {
          if (q.ix) return ixLi(q, i);
          var a = ans[i], show = a > -1;
          return '<li class="qz-q' + (show ? (a === q.a ? ' ok' : ' no') : '') + '"><div class="qz-text">' + (q.level === '응용' ? '<span class="qz-lv">응용</span> ' : '') + q.q + '</div>' + (q.code ? '<pre class="cbt-code">' + esc(q.code) + '</pre>' : '') +
            (q.hint ? '<p class="qz-hint">' + esc(q.hint) + '</p>' : '') +   // 문제 아래 한 줄 힌트 (서식·기호 읽는 법, 답은 아님)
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
          ans[i] = k; record(qs[i], k === qs[i].a);
          after();
        });
      });
      var pk = box.querySelector('.qz-pick'); if (pk) pk.addEventListener('click', function () { intro(box, title); box.scrollIntoView({ block: 'start' }); });
      var ag = box.querySelector('.qz-again'); if (ag) ag.addEventListener('click', function () { run(box, title, opts.kind ? raw : order(qs), opts); box.scrollIntoView({ block: 'start' }); });
    }
    function after() {
      if (ans.every(function (x) { return x > -1; })) finish();
      var y = window.scrollY; draw(); window.scrollTo(0, y);
    }
    // 결과 문구: '다음 차시로' 는 완료 조건(쪽지 80% + 기출 60%)을 다 채웠을 때만 (study.js 의 한 줄 규칙과 같은 말)
    function endHTML(right) {
      if (opts.kind) {
        var left = opts.kind === 'wrong' ? qs.filter(function (q) { return window.PilgiData.isWrong(q.id); }).length : 0;
        return '<div class="qz-end ' + (right === qs.length ? 'perfect' : '') + '"><b>' + right + ' / ' + qs.length + '</b><span>' +
          (opts.kind === 'review' ? '복습 기록됨. 틀린 문제는 오답 노트에 남습니다.' : '오답 노트에 남은 문제 ' + left + '개 (다른 날 2번 연속 맞히면 빠집니다).') + '</span>' +
          '<button type="button" class="qz-again">다시 풀기</button></div>';
      }
      var n = qs.length, pass = right >= Math.ceil(n * 0.8), S = window.PilgiStudy, R = S ? S.rule(title) : { met: pass, needPast: false };
      var pick = '<button type="button" class="qz-pick">1차·2차 고르기</button>';
      if (opts.round === 2) return '<div class="qz-end ' + (right === n ? 'perfect' : '') + '"><b>' + right + ' / ' + n + '</b><span>' +
        (pass ? '2차도 80% 넘음. 이 차시는 확실합니다.' : '1차와 다른 문제에서 틀렸습니다. 틀린 해설과 본문을 다시 보세요.') + '</span>' +
        '<button type="button" class="qz-again">2차 다시 풀기 (순서 섞기)</button>' + pick + '</div>';
      var msg = pass && R.met ? (right === n ? '만점! 이 차시 완료입니다.' : '완료 기준(80%) 통과. 틀린 해설만 다시 읽어 보세요.')
        : pass ? '쪽지시험 통과. 이 차시 기출 60%까지 맞히면 완료입니다.'
        : right >= Math.ceil(n * 0.8) - 1 ? '1문제만 더 맞히면 쪽지 통과입니다. 해설을 읽고 다시 풀어 보세요.'
        : '위의 그림·애니메이션(보기 탭: 응집도 등도)과 아래 그림 정리를 한 번 더 보고 다시 풀어 보세요.';
      return '<div class="qz-end ' + (right === n ? 'perfect' : '') + '"><b>' + right + ' / ' + n + '</b><span>' + msg + '</span>' +
        '<button type="button" class="qz-again">다시 풀기 (순서 섞기)</button>' + pick + (S ? S.ruleHTML(title) : '') + '</div>';
    }
    function finish() {
      if (opts.kind) {
        var r0 = ans.filter(function (a, i) { return a === qs[i].a; }).length;
        if (opts.kind === 'review') window.PilgiData.doneReview(title, opts.stage, r0, qs.length);
        document.dispatchEvent(new CustomEvent('pilgi-progress'));
        return;
      }
      var right = ans.filter(function (a, i) { return a === qs[i].a; }).length, S = scores(), K = skey(title, opts.round), p = S[K] || { best: 0, n: qs.length, tries: 0 }, now = Date.now();
      // d: 마지막으로 푼 시각, first·fd: 첫 시도 점수와 시각 (예전 기록에는 없음 → 이번 것이 첫 기록이면 첫 시도로)
      var e = { best: Math.max(p.best, right), n: qs.length, last: right, tries: (p.tries || 0) + 1, d: now };
      if (p.first != null) { e.first = p.first; if (p.fd) e.fd = p.fd; } else if (!p.tries) { e.first = right; e.fd = now; }
      S[K] = e;
      save(KEY, S); badges();
      if (window.PilgiStudy && opts.round !== 2) window.PilgiStudy.check(title);  // 규칙 충족 시 '이 차시 완료' 자동 체크
    }

    // 인터랙티브 문제 한 개만 다시 그림 (누르거나 끌 때마다 전체를 다시 그리지 않게). 키보드 초점은 같은 자리로 되돌린다.
    function redrawIX(i) {
      var li = box.querySelector('.qz-ix[data-i="' + i + '"]'); if (!li) return;
      var f = document.activeElement, key = null;
      if (f && li.contains(f)) key = f.dataset.s != null ? '[data-s="' + f.dataset.s + '"]' : f.dataset.c != null ? '.ix-pool [data-c="' + f.dataset.c + '"]' : f.classList.contains('ix-check') ? '.ix-check' : null;
      var t = document.createElement('div'); t.innerHTML = '<ol>' + ixLi(qs[i], i) + '</ol>';
      var nl = t.firstChild.firstChild; li.replaceWith(nl);
      if (key) { var g = nl.querySelector(key) || nl.querySelector('.ix-pool .ix-chip') || nl.querySelector('.ix-check:not([disabled])') || nl.querySelector('.ix-slot'); if (g) g.focus(); }
    }
    // 동작: 낱말 c 를 칸 k 에 놓기 (칸에 있던 낱말은 더미로, 다른 칸에서 왔으면 두 칸을 맞바꿈)
    function place(o, c, k) {
      var from = o.slots.indexOf(c), old = o.slots[k];
      if (from === k) return;
      o.slots[k] = c;
      if (from > -1) o.slots[from] = old;   // 칸 ↔ 칸: 맞바꿈 (old 가 -1 이면 빈칸이 됨)
      o.sel = -1;
    }
    function unplace(o, c) { var k = o.slots.indexOf(c); if (k > -1) o.slots[k] = -1; o.sel = -1; }
    var ctl = {
      tap: function (el) {
        var li = el.closest('.qz-ix'); if (!li) return;
        var i = +li.dataset.i, o = qs[i]; if (!o || !o.ix || o.res) return;
        if (el.classList.contains('ix-check')) {
          if (o.slots.some(function (c) { return c < 0; })) return;
          ans[i] = grade(o) ? 1 : 0;
          record({ id: o.id, topic: o.src.topic }, ans[i] === 1);   // 짝·순서·빈칸도 오답 노트·정답률에
          after(); return;
        }
        var slot = el.closest('.ix-slot'), chip = el.closest('.ix-pool .ix-chip');
        if (chip) {
          var c = +chip.dataset.c, k0 = o.slots.indexOf(-1);
          if (o.type !== 'match' && k0 > -1) place(o, c, k0);   // 순서·빈칸: 누르면 다음 빈칸으로
          else o.sel = o.sel === c ? -1 : c;
        }
        else if (slot) {
          var k = +slot.dataset.s;
          if (o.sel > -1) place(o, o.sel, k);
          else if (o.slots[k] > -1) unplace(o, o.slots[k]);   // 놓인 낱말 누르기 → 더미로 되돌림
        } else return;
        redrawIX(i);
      },
      drop: function (li, c, target) {
        var i = +li.dataset.i, o = qs[i]; if (!o || !o.ix || o.res) return;
        if (target.slot != null) place(o, c, target.slot);
        else if (target.pool) unplace(o, c);
        else return;
        redrawIX(i);
      }
    };
    box._ixCtl = ctl;
    wireIX(box);
    draw();
  }

  /* ---------- 끌어 놓기: 포인터 이벤트 (마우스·터치·펜 공통). HTML5 드래그는 폰에서 안 되므로 쓰지 않는다 ---------- */
  function wireIX(box) {
    if (box._ixWired) return; box._ixWired = true;
    var d = null, suppress = false, EDGE = 56, NODRAG = true;   // 끌기 끔 (아래 pointer 코드는 남겨 둠)
    function targetAt(x, y) {
      var el = document.elementFromPoint(x, y); if (!el || !d) return null;
      if (el.closest('.qz-ix') !== d.li) return null;
      var s = el.closest('.ix-slot'); if (s && !s.disabled) return { slot: +s.dataset.s, el: s };
      var p = el.closest('.ix-pool'); if (p) return { pool: true, el: p };
      return null;
    }
    function mark(t) {
      if (d.over && (!t || d.over !== t.el)) d.over.classList.remove('ix-over');
      d.over = t ? t.el : null; if (d.over) d.over.classList.add('ix-over');
    }
    function move(x, y) {
      d.x = x; d.y = y;
      d.ghost.style.left = (x - d.dx) + 'px'; d.ghost.style.top = (y - d.dy) + 'px';
      mark(targetAt(x, y));
    }
    // 화면 위·아래 끝 가까이 끌면 조금씩 저절로 스크롤
    function edgeTick() {
      if (!d || !d.on) return;
      var v = d.y < EDGE ? -Math.ceil((EDGE - d.y) / 4) : d.y > window.innerHeight - EDGE ? Math.ceil((d.y - window.innerHeight + EDGE) / 4) : 0;
      if (v) { window.scrollBy(0, v); mark(targetAt(d.x, d.y)); }
    }
    function end(ok) {
      if (!d) return;
      var t = d.on && ok ? targetAt(d.x, d.y) : null, li = d.li, c = d.c, was = d.on;
      clearInterval(d.timer);
      if (d.ghost) d.ghost.remove();
      if (d.src) d.src.classList.remove('ix-dragging');
      if (d.over) d.over.classList.remove('ix-over');
      document.documentElement.classList.remove('ix-drag-on');
      d = null;
      if (was) { suppress = true; if (t && box._ixCtl) box._ixCtl.drop(li, c, t); }
    }
    box.addEventListener('pointerdown', function (e) {
      suppress = false;
      if (NODRAG || e.button > 0 || d) return;
      var chip = e.target.closest('.ix-chip'); if (!chip) return;
      var li = chip.closest('.qz-ix'); if (!li || li.classList.contains('ok') || li.classList.contains('no')) return;
      var src = chip.closest('.ix-slot') || chip;
      if (src.disabled) return;
      d = { id: e.pointerId, li: li, c: +chip.dataset.c, src: src, chip: chip, sx: e.clientX, sy: e.clientY, x: e.clientX, y: e.clientY, on: false };
      if (e.pointerType === 'mouse') e.preventDefault();   // 글자 선택 막기 (초점은 아래 click 에서 따로)
    });
    window.addEventListener('pointermove', function (e) {
      if (!d || e.pointerId !== d.id) return;
      if (!d.on) {
        if (Math.abs(e.clientX - d.sx) + Math.abs(e.clientY - d.sy) < 7) return;
        var r = d.chip.getBoundingClientRect();
        d.on = true; d.dx = d.sx - r.left; d.dy = d.sy - r.top;
        d.ghost = d.chip.cloneNode(true); d.ghost.className = 'ix-chip ix-ghost';
        d.ghost.style.width = r.width + 'px';
        document.body.appendChild(d.ghost);
        d.src.classList.add('ix-dragging');
        document.documentElement.classList.add('ix-drag-on');
        d.timer = setInterval(edgeTick, 30);
      }
      e.preventDefault();
      move(e.clientX, e.clientY);
    }, { passive: false });
    window.addEventListener('pointerup', function (e) { if (d && e.pointerId === d.id) end(true); });
    window.addEventListener('pointercancel', function (e) { if (d && e.pointerId === d.id) end(false); });
    window.addEventListener('keydown', function (e) { if (d && d.on && e.key === 'Escape') end(false); });
    // 누르기(마우스 클릭·손가락 탭·키보드 Enter/Space) — 끌기가 끝난 바로 그 클릭은 무시
    box.addEventListener('click', function (e) {
      var el = e.target.closest('.ix-chip, .ix-slot, .ix-check'); if (!el || !el.closest('.qz-ix')) return;
      if (suppress && e.detail !== 0) { suppress = false; return; }
      if (box._ixCtl) box._ixCtl.tap(el.closest('.ix-slot') || el);
    });
  }

  // 오답 노트·누적 정답률 + CBT 에서 '쪽지시험에서 맞힌 문제 빼기' 에 쓰는 기록 (progress.js)
  function record(q, ok) { window.PilgiData.answer(q, ok, { quiz: true }); }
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
  // 문제 목록 그대로 풀기 (CBT 의 짝·순서·빈칸 오답 등)
  function runList(box, label, qs, opts) { box.classList.add('quiz'); wireIX(box); run(box, label, qs, opts || { kind: 'wrong' }); }
  // 복습 쪽지: 그 차시에서 오답 노트에 있는 문제(기출 포함, 최대 10) + 나머지에서 무작위 5문제
  function review(title, stage) {
    var card = [].filter.call(document.querySelectorAll('section.subj .card'), function (c) { return c.dataset.title === title; })[0];
    if (!card) return;
    var PD = window.PilgiData, all = questionsFor(title).concat(ixFor(title));
    (window.QBank || []).forEach(function (q) { if (q.exam && q.topic && owner(q.topic) === title) all.push(q); });
    var W = PD.wrongIds(), wset = {}; W.forEach(function (id, i) { wset[id] = i + 1; });
    var wq = all.filter(function (q) { return wset[q.id]; }).sort(function (a, b) { return wset[a.id] - wset[b.id]; }).slice(0, 10);
    var rest = shuffle(all.filter(function (q) { return !wset[q.id] && !q.exam; })).slice(0, 5);
    var qs = wq.concat(rest); if (!qs.length) return;
    var box = card.querySelector('.quiz.rv') || document.createElement('section');
    box.className = 'quiz rv'; card.appendChild(box);
    wireIX(box);
    run(box, title, qs, { kind: 'review', stage: stage });
    box.scrollIntoView({ block: 'start' });
  }
  window.PilgiQuiz = { mount: mount, runList: runList, review: review };   // 시험·점검용 (데이터를 넣은 뒤 다시 붙이기)
  document.addEventListener('lesson-shown', function (e) { mount(e.detail); badges(); });
  var cur = document.querySelector('.card:not([hidden])');
  if (cur && cur.closest('section.subj') && !cur.closest('section.subj').hidden) { mount(cur); badges(); }
})();
