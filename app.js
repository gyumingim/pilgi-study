// 과목 탭 + 차시 목록 + 한 차시씩 보기
(function () {
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var secs = [].slice.call(document.querySelectorAll('section.subj'));
  var main = document.querySelector('main');
  var empty = document.getElementById('empty');
  var q = document.getElementById('q');
  if (q) q.placeholder = '검색 (예: 응집도, LRU)';
  var hideBtn = document.getElementById('hideBtn');

  var aside = document.createElement('aside');
  aside.className = 'toc';
  aside.setAttribute('aria-label', '차시 목록');
  var stage = document.createElement('div');
  stage.className = 'stagewrap';
  main.classList.add('lesson');
  main.prepend(aside);
  main.appendChild(stage);
  secs.forEach(function (s) { stage.appendChild(s); });
  stage.appendChild(empty);
  var pager = document.createElement('div');
  pager.className = 'pager';
  pager.innerHTML = '<button type="button" class="pg-prev"></button><span class="pg-pos"></span><button type="button" class="pg-next"></button>';
  stage.appendChild(pager);
  var pPrev = pager.querySelector('.pg-prev'), pNext = pager.querySelector('.pg-next'), pPos = pager.querySelector('.pg-pos');

  var data = secs.map(function (s) {
    return { id: s.id, name: s.querySelector('h2').textContent, el: s, cards: [].slice.call(s.querySelectorAll('.card')) };
  });
  data.forEach(function (d) {
    d.cards.forEach(function (c, i) {
      c.id = d.id + '-' + (i + 1);
      c.dataset.title = c.querySelector('h3').childNodes[0].textContent.trim();
      var lb = document.createElement('div');
      lb.className = 'lesson-no';
      lb.textContent = d.name + ' · ' + (i + 1) + '차시';
      c.prepend(lb);
    });
  });
  // 두문자·공식 표의 「차시 →」: 제목(data-lesson)으로 지금 차시 번호를 찾아 링크를 맞춤 (차시 순서가 바뀌어도)
  [].forEach.call(document.querySelectorAll('a[data-lesson]'), function (a) {
    data.some(function (d) { return d.cards.some(function (c) { if (c.dataset.title === a.dataset.lesson) { a.href = '#' + c.id; return true; } }); });
  });

  var tabs = document.querySelector('.tabs');
  tabs.setAttribute('role', 'tablist');
  tabs.innerHTML = data.map(function (d, i) {
    return '<button type="button" role="tab" data-s="' + d.id + '"><span class="bub">' + (d.id === 's6' ? '★' : i + 1) + '</span>' + d.name.replace('시험 직전 ', '') + '</button>';
  }).join('');
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-s]');
    if (b) { clearSearch(); go(b.dataset.s, 1); }
  });

  var visited = {};
  try { visited = JSON.parse(localStorage.getItem('pilgi-visited') || '{}'); } catch (e) {}
  function markVisited(id) {
    try { visited = Object.assign(JSON.parse(localStorage.getItem('pilgi-visited') || '{}'), visited); } catch (e) {}  // 다른 탭 기록과 합침
    visited[id] = 1;
    try { localStorage.setItem('pilgi-last', id); } catch (e) {}
    try { localStorage.setItem('pilgi-visited', JSON.stringify(visited)); } catch (e) {}
  }

  var ctrls = new Map();
  function mountFor(card) {
    if (ctrls.has(card)) return ctrls.get(card);
    var defs = window.Anim ? window.Anim.forTitle(card.dataset.title) : [];
    var anchor = card.querySelector('h3');
    var list = defs.map(function (def) {
      var c = window.Anim.mount(def);
      anchor.after(c.el);
      anchor = c.el;
      return c;
    });
    ctrls.set(card, list);
    return list;
  }
  function stopAll() { ctrls.forEach(function (l) { l.forEach(function (c) { c.stop(); }); }); }

  var cur = { s: 's1', n: 1 };
  function find(sid) { return data.filter(function (x) { return x.id === sid; })[0] || data[0]; }

  function go(sid, n, noScroll) {
    var d = find(sid);
    n = Math.max(1, Math.min(d.cards.length, n || 1));
    stopAll();
    cur = { s: d.id, n: n };
    data.forEach(function (x) {
      x.el.hidden = x !== d;
      x.cards.forEach(function (c, i) { c.hidden = !(x === d && i === n - 1); });
    });
    empty.hidden = true;
    pager.hidden = false;
    [].forEach.call(tabs.children, function (b) { b.setAttribute('aria-selected', b.dataset.s === d.id ? 'true' : 'false'); });
    var card = d.cards[n - 1];
    markVisited(card.id);
    renderToc(d);
    card.classList.remove('enter'); void card.offsetWidth; card.classList.add('enter');
    mountFor(card).forEach(function (c) { c.reset(); });  // 자동 재생 안 함: ▶ 재생을 눌러야 움직임
    updatePager(d, n);
    document.dispatchEvent(new CustomEvent('lesson-shown', { detail: card }));
    setHash(card.id);
    if (!noScroll && stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ block: 'start', behavior: RM ? 'auto' : 'smooth' });
    var activeTab = tabs.querySelector('[aria-selected="true"]');
    if (activeTab && activeTab.scrollIntoView) activeTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  // 주소에 #차시 를 적는다. 페이지를 다 읽기 전에 적으면 브라우저가 load 때 그 앵커로 화면을 내려 버려
  // (해시 없이 열었는데 '오늘' 카드가 위로 사라짐) → load 뒤로 미룬다
  var pendingHash = null;
  function setHash(id) {
    if (document.readyState !== 'complete') { pendingHash = id; return; }
    if (location.hash.slice(1) !== id) { try { history.replaceState(null, '', '#' + id); } catch (e) {} }
  }
  window.addEventListener('load', function () {
    setTimeout(function () { var id = pendingHash; pendingHash = null; if (id && location.hash !== '#cbt') setHash(id); }, 0);
  });

  function neighbor(dir) {
    var di = data.indexOf(find(cur.s)), n = cur.n + dir;
    if (n >= 1 && n <= data[di].cards.length) return { s: data[di].id, n: n };
    var dj = di + dir;
    if (dj < 0 || dj >= data.length) return null;
    return { s: data[dj].id, n: dir > 0 ? 1 : data[dj].cards.length };
  }
  function updatePager(d, n) {
    var p = neighbor(-1), x = neighbor(1);
    pPrev.disabled = !p; pNext.disabled = !x;
    pPrev.textContent = p ? '← ' + find(p.s).cards[p.n - 1].dataset.title : '처음입니다';
    pNext.textContent = x ? find(x.s).cards[x.n - 1].dataset.title + ' →' : '마지막입니다';
    pPos.innerHTML = n + ' / ' + d.cards.length + '차시 <span class="key-hint">· 키보드 ← → 로 이동</span>';
  }
  pPrev.addEventListener('click', function () { var p = neighbor(-1); if (p) go(p.s, p.n); });
  pNext.addEventListener('click', function () { var p = neighbor(1); if (p) go(p.s, p.n); });

  function renderToc(d) {
    var done = d.cards.filter(function (c) { return visited[c.id]; }).length;
    aside.innerHTML = '<div class="toc-h"><b>' + d.name + '</b><span>' + done + ' / ' + d.cards.length + ' 차시 봄</span></div><ol>' +
      d.cards.map(function (c, i) {
        var hasAnim = window.Anim && window.Anim.forTitle(c.dataset.title).length;
        return '<li><button type="button" data-id="' + c.id + '" class="' + (i === cur.n - 1 ? 'on ' : '') + (visited[c.id] ? 'seen' : '') + '"' + (i === cur.n - 1 ? ' aria-current="true"' : '') + '>' +
          '<span class="toc-n">' + (i + 1) + '</span><span class="toc-t">' + c.dataset.title + '</span>' + (hasAnim ? '<span class="toc-a" title="애니메이션 있음">▶</span>' : '') + '</button></li>';
      }).join('') + '</ol>';
    var on = aside.querySelector('.on');
    if (on && on.scrollIntoView && window.innerWidth <= 820) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  aside.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-id]');
    if (!b) return;
    var m = b.dataset.id.match(/^(s\d)-(\d+)$/);
    clearSearch();
    go(m[1], +m[2]);
  });

  // 검색: 모든 과목에서 맞는 차시를 한꺼번에 보여줌
  function clearSearch() { if (q.value) { q.value = ''; } }
  q.addEventListener('input', function () {
    var t = q.value.trim().toLowerCase();
    if (!t) { go(cur.s, cur.n, true); return; }
    stopAll();
    var hits = [];
    data.forEach(function (d) {
      var any = false;
      d.cards.forEach(function (c) {
        var hit = c.textContent.toLowerCase().indexOf(t) > -1;
        c.hidden = !hit;
        if (hit) { any = true; hits.push(c); }
      });
      d.el.hidden = !any;
    });
    empty.hidden = hits.length > 0;
    pager.hidden = true;
    [].forEach.call(tabs.children, function (b) { b.setAttribute('aria-selected', 'false'); });
    aside.innerHTML = '<div class="toc-h"><b>검색 결과</b><span>' + hits.length + '개 차시</span></div><ol>' + hits.map(function (c) {
      return '<li><button type="button" data-id="' + c.id + '"><span class="toc-n">' + c.id.slice(1).replace('-', '·') + '</span><span class="toc-t">' + c.dataset.title + '</span></button></li>';
    }).join('') + '</ol>';
  });

  // 핵심어 가리기
  function setHide(on) {
    document.body.classList.toggle('hide', on);
    hideBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    hideBtn.textContent = on ? '핵심어 보이기' : '핵심어 가리기';
    if (!on) [].forEach.call(document.querySelectorAll('.k.show'), function (e) { e.classList.remove('show'); });
    try { localStorage.setItem('hideK', on ? '1' : '0'); } catch (e) {}
  }
  hideBtn.addEventListener('click', function () { setHide(!document.body.classList.contains('hide')); });
  document.addEventListener('click', function (e) {
    var k = e.target.closest && e.target.closest('.k');
    if (k && document.body.classList.contains('hide')) k.classList.toggle('show');
  });
  try { if (localStorage.getItem('hideK') === '1') setHide(true); } catch (e) {}

  document.addEventListener('keydown', function (e) {
    var tg = e.target.tagName;
    if (document.body.classList.contains('cbt-on')) return;
    if (tg === 'INPUT' || tg === 'TEXTAREA' || e.altKey || e.ctrlKey || e.metaKey || q.value) return;
    if (e.key === 'ArrowRight') { var p = neighbor(1); if (p) go(p.s, p.n); }
    if (e.key === 'ArrowLeft') { var r = neighbor(-1); if (r) go(r.s, r.n); }
  });

  window.Lesson = { go: go };
  function fromHash() {
    if (location.hash === '#cbt') return;
    var m = location.hash.slice(1).match(/^(s\d)-(\d+)$/);
    if (m) { go(m[1], +m[2], true); return; }
    // 해시 없이 열면 마지막으로 보던 차시로 (이어서 공부)
    var last = null; try { last = localStorage.getItem('pilgi-last'); } catch (e) {}
    var lm = last && last.match(/^(s\d)-(\d+)$/);
    if (lm && document.getElementById(last)) {
      // '이어 갑니다' 안내는 맨 위 '오늘' 카드(study.js) 안의 작은 줄로 보여 준다
      window.PilgiResume = { id: last, title: document.getElementById(last).dataset.title };
      go(lm[1], +lm[2], true);
    } else go('s1', 1, true);
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
