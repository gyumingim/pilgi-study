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

  function mark(card) {
    if (!card || card.dataset.gl) return;
    card.dataset.gl = '1';
    var sec = card.closest('section.subj'), sid = sec ? sec.id : 'all';
    dictFor(sid); var RE = REGEX[sid]; if (!RE) return;
    var w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        return p && !p.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(function (n) {
      var s = n.nodeValue; RE.lastIndex = 0;
      if (!RE.test(s)) return;
      RE.lastIndex = 0;
      var f = document.createDocumentFragment(), last = 0, m;
      while ((m = RE.exec(s))) {
        if (m.index > last) f.appendChild(document.createTextNode(s.slice(last, m.index)));
        var sp = document.createElement('span');
        sp.className = 'gl'; sp.tabIndex = 0; sp.textContent = m[0];
        f.appendChild(sp);
        last = m.index + m[0].length;
      }
      if (last < s.length) f.appendChild(document.createTextNode(s.slice(last)));
      n.parentNode.replaceChild(f, n);
    });
  }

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
  document.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('gl')) show(e.target); });
  document.addEventListener('focusout', function (e) { if (e.target.classList && e.target.classList.contains('gl')) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  window.addEventListener('scroll', place, true);
  window.addEventListener('resize', hide);

  document.addEventListener('lesson-shown', function (e) { hide(); mark(e.detail); });
  [].forEach.call(document.querySelectorAll('section.subj .card:not([hidden])'), mark);
  window.GlossaryCount = total;
})();
