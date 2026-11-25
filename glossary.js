// 용어 풀이: window.Glossary[용어] = 뜻. 차시 글 속 용어에 점선 밑줄을 긋고
// PC 는 마우스를 올리면, 폰(터치)은 누르면 뜻 상자가 뜬다.
(function () {
  // 과목별 사전(GlossaryBy.s1~s4). 차시가 속한 과목의 뜻이 먼저, 없으면 다른 과목 뜻을 빌림
  var BY = window.GlossaryBy || {}, SUBS = ['s1', 's2', 's3', 's4'];
  var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  var AL = /[A-Za-z0-9]/;
  var DICT = {}, REGEX = {}, total = 0;
  function dictFor(sid) {
    if (DICT[sid]) return DICT[sid];
    var d = {}, order = SUBS.indexOf(sid) > -1 ? SUBS.filter(function (s) { return s !== sid; }).concat([sid]) : SUBS;
    order.forEach(function (s) { Object.assign(d, BY[s] || {}); });
    var keys = Object.keys(d).filter(function (k) { return k.length >= 2; }).sort(function (a, b) { return b.length - a.length; });
    DICT[sid] = d;
    REGEX[sid] = keys.length ? new RegExp(keys.map(function (k) {
      // 영문·숫자로 시작/끝나는 용어는 더 긴 영문 단어 속에서 잡히지 않게 (IP ↔ VIP)
      return (AL.test(k[0]) ? '(?<![A-Za-z0-9])' : '') + esc(k) + (AL.test(k[k.length - 1]) ? '(?![A-Za-z0-9])' : '');
    }).join('|'), 'g') : null;
    return d;
  }
  SUBS.forEach(function (s) { total += Object.keys(BY[s] || {}).length; });
  if (!total) return;
  var SKIP = 'h3,.lesson-no,svg,pre,code,button,input,textarea,select,summary,.anim,.quiz,.freq,.gl,.done-box,.vz-head,.tag,script,style';
  var HOVER = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 차시 글: 애니(.anim)·쪽지(.quiz) 안은 건너뜀 — 그 안의 애니 캡션과 쪽지 해설만 아래 LIVE 가 따로 밑줄
  // 쪽지 질문·보기에는 절대 긋지 않음(답이 샘). SVG 안도 안 됨.
  var LIVE = '.anim-cap, .cbt-exp';
  // 아주 흔한 기초 낱말은 카드(또는 캡션·해설) 하나에서 첫 번째만 밑줄 — 온 화면이 밑줄로 덮이지 않게
  var BASIC = {};
  ['인터페이스', '모듈', '객체', '클래스', '메서드', '속성', '레코드', '도메인', '스키마', '트랜잭션', '조인', 'NULL', 'return', '반환값',
    '매개변수', '플래그', '전역 변수', '함수 호출', '생성자'].forEach(function (k) { BASIC[k] = 1; });
  var SKIP_LIVE = 'svg,pre,code,button,input,textarea,select,.gl,script,style,.qz-text,.qz-opts,.ix-pool';
  function mark(card) {
    if (!card || card.dataset.gl) return;
    card.dataset.gl = '1';
    var sec = card.closest('section.subj');
    markIn(card, sec ? sec.id : 'all', SKIP);
    [].forEach.call(card.querySelectorAll(LIVE), markLive);
  }
  function markLive(el) {
    var sec = el.closest('section.subj');
    markIn(el, sec ? sec.id : 'all', SKIP_LIVE, el);
  }
  function markIn(root, sid, skip, stop) {
    dictFor(sid); var RE = REGEX[sid]; if (!RE) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement, x = p && p.closest(skip);
        // stop: 이 요소 안쪽만 본다 (바깥의 .anim/.quiz 는 따지지 않음)
        return p && (!x || (stop && !stop.contains(x))) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    var seen = {};
    [].forEach.call(root.querySelectorAll('.gl'), function (g) { seen[g.textContent] = 1; });
    nodes.forEach(function (n) {
      var s = n.nodeValue; RE.lastIndex = 0;
      if (!RE.test(s)) return;
      RE.lastIndex = 0;
      var f = document.createDocumentFragment(), last = 0, m;
      var any = false;
      while ((m = RE.exec(s))) {
        if (BASIC[m[0]] && seen[m[0]]) continue;
        seen[m[0]] = 1; any = true;
        if (m.index > last) f.appendChild(document.createTextNode(s.slice(last, m.index)));
        var sp = document.createElement('span');
        sp.className = 'gl'; sp.tabIndex = 0; sp.textContent = m[0];
        f.appendChild(sp);
        last = m.index + m[0].length;
      }
      if (!any) return;
      if (last < s.length) f.appendChild(document.createTextNode(s.slice(last)));
      n.parentNode.replaceChild(f, n);
    });
  }
  // 애니 캡션은 단계마다, 쪽지 해설은 답을 고를 때마다 새로 그려짐 → 바뀔 때 다시 밑줄
  var pend = [], tick = 0;
  function queue(el) { if (pend.indexOf(el) < 0) pend.push(el); if (!tick) tick = setTimeout(flush, 0); }
  function flush() { tick = 0; var l = pend; pend = []; l.forEach(function (el) { if (el.isConnected) markLive(el); }); }
  if (window.MutationObserver) new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      var t = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (!t || !t.closest) return;
      var live = t.closest(LIVE);
      if (live) { if (!(m.addedNodes.length === 1 && m.addedNodes[0].nodeType === 1 && m.addedNodes[0].classList.contains('gl'))) queue(live); return; }
      [].forEach.call(m.addedNodes, function (a) {
        if (a.nodeType !== 1) return;
        if (a.matches(LIVE)) queue(a);
        [].forEach.call(a.querySelectorAll(LIVE), queue);
      });
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

  var st = document.createElement('style');
  st.textContent =
    '.gl{text-decoration:underline dotted;text-decoration-color:var(--accent);text-underline-offset:3px;text-decoration-thickness:1.5px;cursor:help}' +
    '.gl:focus{outline:none}.gl.on{background:var(--accent-soft)}' +
    '#gl-tip{position:fixed;z-index:9999;max-width:min(22rem,calc(100vw - 24px));padding:9px 12px;border:1.5px solid var(--accent);border-radius:7px;' +
    'background:var(--surface);color:var(--ink);font-size:.875rem;line-height:1.5;box-shadow:0 4px 14px rgba(0,0,0,.15);pointer-events:none}' +
    '#gl-tip b{display:block;color:var(--accent);margin-bottom:2px}' +
    'body.hide .k:not(.show) .gl{text-decoration:none}';
  document.head.appendChild(st);
  var tip = document.createElement('div');
  tip.id = 'gl-tip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
  document.body.appendChild(tip);
  var cur = null;

  function hiddenKey(el) {  // 핵심어 가리기 중 아직 안 연 글자면 뜻을 보여 주지 않음
    var k = el.closest('.k');
    return k && document.body.classList.contains('hide') && !k.classList.contains('show');
  }
  function show(el) {
    if (hiddenKey(el)) return;
    var sec = el.closest('section.subj'), t = el.textContent, d = dictFor(sec ? sec.id : 'all')[t];
    if (!d) return;
    if (cur) cur.classList.remove('on');
    cur = el; el.classList.add('on');
    tip.innerHTML = '<b></b><span></span>';
    tip.firstChild.textContent = t; tip.lastChild.textContent = d;
    tip.hidden = false;
    place();
  }
  function place() {  // 글자 바로 아래(자리가 없으면 위)에 붙임. 스크롤해도 따라감
    if (!cur) return;
    var el = cur, r = el.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    if (r.bottom < 0 || r.top > innerHeight || !r.width) { hide(); return; }
    var x = Math.max(12, Math.min(r.left, innerWidth - tw - 12));
    var y = r.bottom + 6;
    if (y + th > innerHeight - 8 && r.top - th - 6 > 8) y = r.top - th - 6;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  }
  function hide() { tip.hidden = true; if (cur) cur.classList.remove('on'); cur = null; }

  if (HOVER) {
    document.addEventListener('mouseover', function (e) { var g = e.target.closest && e.target.closest('.gl'); if (g) show(g); });
    document.addEventListener('mouseout', function (e) { var g = e.target.closest && e.target.closest('.gl'); if (g && !g.contains(e.relatedTarget)) hide(); });
  }
  document.addEventListener('click', function (e) {
    var g = e.target.closest && e.target.closest('.gl');
    if (!g) { hide(); return; }
    if (hiddenKey(g)) return;               // 첫 누름은 핵심어 열기(app.js)
    if (cur === g && !HOVER) hide(); else show(g);
  });
  // 키보드(Tab)로 왔을 때만 focus 로 띄움. 손가락으로 누르면 focus 가 먼저 와서 click 이 바로 닫아 버리므로 click 에 맡긴다
  var ptrAt = 0;
  document.addEventListener('pointerdown', function () { ptrAt = Date.now(); }, true);
  document.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('gl') && Date.now() - ptrAt > 800) show(e.target); });
  document.addEventListener('focusout', function (e) { if (e.target.classList && e.target.classList.contains('gl')) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  window.addEventListener('scroll', place, true);
  window.addEventListener('resize', hide);

  document.addEventListener('lesson-shown', function (e) { hide(); mark(e.detail); });
  [].forEach.call(document.querySelectorAll('section.subj .card:not([hidden])'), mark);
  window.GlossaryCount = total;
})();
