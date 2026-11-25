// 과목 1 (소프트웨어 설계) 그림 비유 장면. 규격: SCENES_GUIDE.md
(function () {
  /* ---------- 공통 CSS ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '.s1-sc text{font-size:13px;fill:var(--ink)}',
    '.s1-sc .c{text-anchor:middle}.s1-sc .e{text-anchor:end}.s1-sc .b{font-weight:700}',
    '.s1-sc .s{font-size:11.5px}.s1-sc .l{font-size:15px}.s1-sc .xl{font-size:22px}.s1-sc .xxl{font-size:30px}',
    '.s1-sc [data-v],.s1-sc [data-tr],.s1-sc [data-c]{transition:opacity .5s ease,transform .75s cubic-bezier(.45,0,.2,1),fill .4s,stroke .4s}',
    '.s1-na *{transition:none!important}',
    '.s1-sc .m{font-size:16.5px}.s1-sc .m2{font-size:18px}',
    '.s1-sc .s1-dim{opacity:.22}',
    '.s1-sc .s1-off{opacity:0;pointer-events:none}',
    '.s1-sc .s1-ln{stroke-dasharray:1 1;stroke-dashoffset:1;transition:stroke-dashoffset .9s ease,opacity .5s,stroke .4s}',
    '.s1-sc .s1-ln.s1-on{stroke-dashoffset:0}',
    '.s1-sc .s1-ln.s1-off{opacity:0}',
    '.s1-blink{animation:s1blink 1.1s ease-in-out infinite}',
    '@keyframes s1blink{50%{opacity:.3}}',
    '.s1-spin{animation:s1spin 3.2s linear infinite}',
    '@keyframes s1spin{to{transform:rotate(360deg)}}',
    '.s1-go .s1-gone{animation:s1gone 2.8s ease forwards}',
    '@keyframes s1gone{0%,40%{opacity:1}75%,100%{opacity:.12}}',
    '.s1-go .s1-ride{animation:s1ride 1.6s ease-in-out .2s both}',
    '@keyframes s1ride{from{transform:translate(0,0)}to{transform:translate(120px,0)}}',
    '.s1-go .s1-pick{animation:s1pick 4s infinite}.s1-go .s1-pick2{animation-delay:-2s}',
    '@keyframes s1pick{0%,45%{opacity:1}50%,95%{opacity:.25}100%{opacity:1}}',
    '.s1-go .s1-tok{animation:s1tok 3.6s ease-in-out infinite}',
    '@keyframes s1tok{0%,12%{transform:translate(0,0)}40%,55%{transform:translate(100px,0)}85%,100%{transform:translate(200px,0)}}',
    '.s1-lever{transform-origin:170px 102px;animation:s1lev 6s ease-in-out infinite}',
    '@keyframes s1lev{0%,28%{transform:rotate(77deg)}36%,61%{transform:rotate(0deg)}69%,94%{transform:rotate(-77deg)}100%{transform:rotate(77deg)}}',
    '.s1-lg{animation:s1lg 6s infinite}.s1-lg+.s1-lg{animation-delay:-4s}.s1-lg+.s1-lg+.s1-lg{animation-delay:-2s}',
    '@keyframes s1lg{0%,28%{opacity:1}33%,95%{opacity:.35}100%{opacity:1}}',
    '.s1-go .s1-pop,.s1-sc .s1-pop.s1-go{animation:s1pop .5s cubic-bezier(.2,1.4,.4,1) both;transform-box:fill-box;transform-origin:center}',
    '@keyframes s1pop{from{transform:scale(.2);opacity:0}to{transform:scale(1);opacity:1}}',
    '.s1-ripple{animation:s1rip 1.2s ease-out infinite;transform-box:fill-box;transform-origin:center}',
    '@keyframes s1rip{from{transform:scale(.6);opacity:.9}to{transform:scale(1.9);opacity:0}}',
    /* 카드 / 칩 */
    '.s1-card rect{fill:var(--surface);stroke:var(--line);stroke-width:2;transition:fill .4s,stroke .4s}',
    '.s1-card.s1-cs rect{fill:var(--c2-soft);stroke:var(--c2)}.s1-card.s1-cb rect{fill:var(--accent-soft);stroke:var(--accent)}',
    '.s1-chip>rect{fill:var(--surface);stroke:var(--line);transition:fill .4s,stroke .4s}',
    '.s1-chip.s1-on>rect{fill:var(--accent);stroke:var(--accent)}.s1-chip.s1-on>text{fill:var(--on-c)!important;font-weight:700}',
    '.s1-chip.s1-done>rect{fill:var(--accent-soft);stroke:var(--accent)}',
    '.s1-q{opacity:0}.s1-q.s1-on{opacity:1}',
    '.s1-seg>rect{opacity:.45;transition:opacity .4s}.s1-seg.s1-on>rect{opacity:1}.s1-seg.s1-on>text{font-weight:700}',
    '.s1-drop circle{fill:var(--c4);transition:fill .6s}.s1-drop.s1-d1 circle{fill:var(--muted)}.s1-drop.s1-d2 circle{fill:var(--c2)}',
    '.s1-scr{fill:var(--line);transition:fill .4s}.s1-lit .s1-scr{fill:var(--accent-soft)}',
    '.s1-hot rect{stroke:var(--accent);stroke-width:3.5;fill:var(--accent-soft)}.s1-hot text{fill:var(--accent)}',
    '.s1-broke circle{fill:var(--bad-soft)!important;stroke:var(--bad)!important}',
    '.s1-sc .s1-cut{stroke:var(--bad)!important;opacity:.35}',
    '.s1-err{fill:var(--bad)!important}',
    '.s1-go .s1-swR{animation:s1swR .9s ease forwards}.s1-go .s1-swL{animation:s1swL .9s ease forwards}',
    '@keyframes s1swR{0%{transform:translate(0,0)}50%{transform:translate(15px,-26px)}100%{transform:translate(30px,0)}}',
    '@keyframes s1swL{0%{transform:translate(0,0)}50%{transform:translate(-15px,22px)}100%{transform:translate(-30px,0)}}',
    '@media (prefers-reduced-motion:reduce){.s1-sc *{animation-duration:.01s!important;animation-iteration-count:1!important}}'
  ].join('');
  document.head.appendChild(css);

  /* ---------- 그리기 도우미 ---------- */
  var uid = 0, cur = 's1x';
  // 폰(화면 600 이하): 장면 init 때 정함. 폰 전용 배치·큰 글자를 고르는 데 쓴다
  function isPH() { return !!(window.matchMedia && window.matchMedia('(max-width:600px)').matches); }
  function begin() { cur = 's1k' + (++uid); }
  function C(n) { return n === 'none' || n == null ? 'none' : 'var(--' + n + ')'; }
  function T(x, y, s, cls, col, ex) {
    return '<text x="' + x + '" y="' + y + '" class="' + (cls == null ? 'c' : cls) + '"' + (col ? ' style="fill:' + C(col) + '"' : '') + (ex || '') + '>' + s + '</text>';
  }
  function R(x, y, w, h, f, s, rx, ex) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 6 : rx) + '" fill="' + C(f) + '" stroke="' + C(s) + '" stroke-width="2"' + (ex || '') + '/>';
  }
  function O(x, y, r, f, s, ex) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + C(f) + '" stroke="' + C(s) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function E(x, y, rx, ry, f, s, ex) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + C(f) + '" stroke="' + C(s) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function L(x1, y1, x2, y2, s, ex) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + C(s) + '" stroke-width="2" stroke-linecap="round"' + (ex || '') + '/>'; }
  function A(x1, y1, x2, y2, s, ex) { return L(x1, y1, x2, y2, s, ' marker-end="url(#' + cur + '-' + s + ')"' + (ex || '')); }
  function D(d, f, s, ex) { return '<path d="' + d + '" fill="' + C(f) + '" stroke="' + C(s) + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"' + (ex || '') + '/>'; }
  // 그려지는 선 (pathLength 1). steps 는 보이는 단계
  function LN(d, s, steps, arrow, ex, dc) {
    return '<path d="' + d + '" pathLength="1" class="s1-ln" fill="none" stroke="' + C(s) + '" stroke-width="2" stroke-linecap="round" data-v="' + steps + '" data-c="s1-on@' + steps + (dc ? ';' + dc : '') + '"' + (arrow ? ' marker-end="url(#' + cur + '-' + s + ')"' : '') + (ex || '') + '/>';
  }
  function G(a, inner) { return '<g ' + (a || '') + '>' + inner + '</g>'; }
  // 사람: 발끝 y
  function P(x, y, c) {
    return '<rect x="' + (x - 12) + '" y="' + (y - 28) + '" width="24" height="28" rx="10" fill="' + C(c) + '"/>' +
      '<circle cx="' + x + '" cy="' + (y - 38) + '" r="9" fill="' + C('surface') + '" stroke="' + C(c) + '" stroke-width="2.5"/>';
  }
  function chip(x, y, s, cls, w) {
    w = w || (s.length * 12 + 18);
    return G('class="s1-chip ' + (cls || '') + '"', R(x - w / 2, y - 12, w, 24, 'surface', 'line', 12) + T(x, y + 4, s, 'c s'));
  }
  // 글자 폭 어림 (한글 1, 그 밖 0.6)
  function tw(s, fs) { var w = 0; for (var i = 0; i < s.length; i++) w += /[\u3131-\uD79D]/.test(s[i]) ? fs : fs * 0.6; return w; }
  // big: true = 글자 13 (폰), 숫자 = 그 글자 크기 (폰에서 520 폭 그림용)
  function pill(x, y, s, col, big) {
    if (typeof big === 'number') {
      var wn = tw(s, big) + 22, hn = big + 10;
      return R(x - wn / 2, y - hn / 2, wn, hn, col || 'accent', 'none', hn / 2) + '<text x="' + x + '" y="' + (y + big * 0.36) + '" class="c b" style="fill:var(--on-c);font-size:' + big + 'px">' + s + '</text>';
    }
    var w = s.length * (big ? 13 : 12) + 16;
    return R(x - w / 2, y - (big ? 12 : 11), w, big ? 24 : 22, col || 'accent', 'none', big ? 12 : 11) + T(x, y + (big ? 5 : 4), s, big ? 'c b' : 'c s b', 'on-c');
  }
  function okMark(x, y) { return O(x, y, 11, 'ok-soft', 'ok') + D('M' + (x - 5) + ',' + y + ' l4,4 l7,-8', 'none', 'ok', ' stroke-width="2.5"'); }
  function noMark(x, y) { return O(x, y, 11, 'bad-soft', 'bad') + D('M' + (x - 4) + ',' + (y - 4) + ' l8,8 M' + (x + 4) + ',' + (y - 4) + ' l-8,8', 'none', 'bad', ' stroke-width="2.5"'); }
  function defs(extra) {
    return '<defs>' + ['ink', 'muted', 'accent', 'c2', 'c3', 'c4', 'ok', 'bad'].map(function (c) {
      return '<marker id="' + cur + '-' + c + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="' + C(c) + '"/></marker>';
    }).join('') + (extra || '') + '</defs>';
  }

  /* ---------- 선언적 단계 적용 ---------- */
  function inS(spec, i) {
    return String(spec).split(',').some(function (p) {
      if (p === '') return false;
      var m = p.split('-');
      if (m.length === 1) return +m[0] === i;
      var a = m[0] === '' ? 0 : +m[0], b = m[1] === '' ? 1e9 : +m[1];
      return i >= a && i <= b;
    });
  }
  function pick(spec, i) {
    var best = null;
    spec.split('|').forEach(function (p) {
      var k = p.indexOf(':'), s = +p.slice(0, k);
      if (s <= i && (best === null || s >= best[0])) best = [s, p.slice(k + 1)];
    });
    return best ? best[1] : null;
  }
  function make(stage, W, H, inner, S, fn, extraDefs) {
    // H 를 문자열로 주면 viewBox 그대로 ("x y w h")
    stage.innerHTML = '<svg viewBox="' + (typeof H === 'string' ? H : '0 0 ' + W + ' ' + H) + '" class="svg s1-sc s1-na" role="img">' + defs(extraDefs) + inner + '</svg>';
    var root = stage.querySelector('svg');
    function all(sel) { return [].slice.call(root.querySelectorAll(sel)); }
    var vs = all('[data-v]'), cs = all('[data-c]'), trs = all('[data-tr]'), txs = all('[data-tx]');
    var ready = false;
    return {
      n: S.length,
      draw: function (i) {
        vs.forEach(function (e) { e.classList.toggle('s1-off', !inS(e.getAttribute('data-v'), i)); });
        cs.forEach(function (e) {
          e.getAttribute('data-c').split(';').forEach(function (p) {
            var k = p.indexOf('@'); if (k < 0) return;
            e.classList.toggle(p.slice(0, k), inS(p.slice(k + 1), i));
          });
        });
        trs.forEach(function (e) {
          var v = pick(e.getAttribute('data-tr'), i); if (v === null) return;
          var a = v.split(',');
          e.style.transform = 'translate(' + a[0] + 'px,' + a[1] + 'px)' + (a[2] ? ' scale(' + a[2] + ')' : '') + (a[3] ? ' rotate(' + a[3] + 'deg)' : '');
        });
        txs.forEach(function (e) { var v = pick(e.getAttribute('data-tx'), i); if (v !== null) e.textContent = v; });
        if (fn) fn(i, root, !ready);
        if (!ready) {
          ready = true;
          requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('s1-na'); }); });
        }
        return S[i];
      }
    };
  }
  window.AnimExtra = window.AnimExtra || [];
  function reg(t, def) { window.AnimExtra.push([t, def]); }

  /* =====================================================================
     1. 소프트웨어 생명주기 모델 — 나선형 = 달팽이 나선
     ===================================================================== */
  reg('소프트웨어 생명주기 모델', {
    title: '나선형 모델: 달팽이 껍데기처럼 돌며 키우기', speed: 2000,
    init: function (stage) {
      begin();
      var cx = 150, cy = 128, PH = isPH();
      function pt(ph) { var a = ph * Math.PI / 180, r = 8 + (ph - 180) / 720 * 96; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
      var pts = [], len = [0], ph, k;
      for (ph = 180; ph <= 900; ph += 4) pts.push(pt(ph));
      for (k = 1; k < pts.length; k++) len.push(len[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
      var d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join('L');
      function frac(p) { return len[Math.round((p - 180) / 4)] / len[len.length - 1]; }
      var stops = [180, 225, 315, 405, 495, 855, 855];
      var q = [[40, 18], [150, 18], [150, 128], [40, 128]], qs = ['1', '2', '3', '4'];
      var px = 405;
      var inner =
        q.map(function (p, j) { return R(p[0], p[1], 110, 110, 'accent-soft', 'none', 0, ' class="s1-q" data-c="s1-on@' + qs[j] + '"'); }).join('') +
        L(40, cy, 260, cy, 'line', ' stroke-dasharray="4 4"') + L(cx, 18, cx, 238, 'line', ' stroke-dasharray="4 4"') +
        (PH ? T(42, 36, '① 계획 및 정의', 'm b', null, ' text-anchor="start"') + T(258, 36, '② 위험 분석', 'e m b') +
          T(258, 258, '③ 공학적 개발', 'e m b') + T(42, 258, '④ 고객 평가', 'm b')
        : T(46, 34, '① 계획 및 정의', 's b', null, ' text-anchor="start"') + T(254, 34, '② 위험 분석', 'e s b') +
          T(254, 232, '③ 공학적 개발', 'e s b') + T(46, 232, '④ 고객 평가', 's b')) +
        '<path d="' + d + '" fill="none" stroke="' + C('line') + '" stroke-width="2.5"/>' +
        '<path class="s1-trail" d="' + d + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" fill="none" stroke="' + C('accent') + '" stroke-width="3" stroke-linecap="round"/>' +
        G('class="s1-dot"', O(0, 0, 12, 'accent-soft', 'none') + O(0, 0, 6.5, 'accent', 'surface')) +
        R(286, 14, 226, 222, 'surface', 'line', 12) +
        G('data-v="0"', T(px, 60, '나선형 (Spiral)', 'c l b') + T(px, 82, 'Boehm이 만든 모델', 'c s', 'muted') +
          chip(px - 50, 118, '계획') + chip(px + 50, 118, '위험 분석') + chip(px + 50, 158, '개발') + chip(px - 50, 158, '고객 평가') +
          A(px - 26, 118, px + 6, 118, 'muted') + A(px + 50, 132, px + 50, 144, 'muted') + A(px + 22, 158, px - 18, 158, 'muted') + A(px - 50, 144, px - 50, 132, 'muted') +
          T(px, 205, '이 한 바퀴를 계속 반복', 'c s', 'muted')) +
        G('data-v="1"', R(px - 36, 44, 72, 96, 'paper', 'ink', 6) + R(px - 16, 38, 32, 12, 'c2', 'c2', 3) +
          [64, 88, 112].map(function (y) { return D('M' + (px - 24) + ',' + y + ' l4,4 l7,-8', 'none', 'ok') + L(px - 6, y, px + 24, y, 'muted'); }).join('') +
          T(px, 170, '이번 바퀴에 만들 것과', 'c') + T(px, 188, '목표를 정합니다', 'c')) +
        G('data-v="2"', G('class="s1-blink"', D('M' + px + ',36 L' + (px + 54) + ',130 L' + (px - 54) + ',130 Z', 'c4-soft', 'c4', ' stroke-width="3"') + T(px, 118, '!', 'c xxl b', 'c4')) +
          T(px, 166, '위험을 먼저 찾아 줄입니다', 'c b') + T(px, 186, '나선형의 핵심', 'c s', 'accent')) +
        G('data-v="3"', D('M' + (px - 34) + ',70 l34,-16 l34,16 v48 l-34,16 l-34,-16 z', 'c2-soft', 'c2') + D('M' + (px - 34) + ',70 l34,16 l34,-16 M' + px + ',86 v48', 'none', 'c2') +
          T(px, 170, '실제로 만들고 시험합니다', 'c')) +
        G('data-v="4"', P(px - 40, 140, 'c3') + (PH ? R(px - 26, 36, 130, 54, 'paper', 'c3', 10) + D('M' + (px - 6) + ',90 l-14,12 l2,-12', 'paper', 'c3') +
          T(px + 39, 58, '좋아요,', 'c m') + T(px + 39, 80, '여기만 고쳐요', 'c m')
          : R(px - 16, 46, 100, 40, 'paper', 'c3', 10) + D('M' + (px - 6) + ',86 l-14,14 l2,-14', 'paper', 'c3') +
          T(px + 34, 63, '좋아요,', 'c s') + T(px + 34, 78, '여기만 고쳐요', 'c s')) + T(px, 170, '고객이 써 보고 의견을 줍니다', 'c')) +
        G('data-v="5"', D('M' + (px - 70) + ',112 l16,-8 l16,8 v20 l-16,8 l-16,-8 z', 'c2-soft', 'c2') + T(px - 54, 160, '1바퀴', 'c s', 'muted') +
          A(px - 28, 120, px - 2, 120, 'accent') +
          D('M' + (px + 10) + ',96 l34,-16 l34,16 v44 l-34,16 l-34,-16 z', 'c2-soft', 'c2') + D('M' + (px + 10) + ',96 l34,16 l34,-16 M' + (px + 44) + ',112 v44', 'none', 'c2') +
          T(px + 44, 180, '2바퀴', 'c s', 'muted') + T(px, 208, '바퀴마다 더 완성', 'c b')) +
        G('data-v="6"', T(px, 44, '그림 ↔ 시험 용어', 'c b', 'accent') +
          [['나선 한 바퀴', '= 반복 1회'], ['② 위험 분석', '= 가장 중요'], ['큰 시스템', '에 적합'], ['만든 사람', '= Boehm'], ['폭포수', '= 계단 한 번']].map(function (r, j) {
            return O(302, 72 + j * 32, 4, 'accent', 'none') + T(312, 76 + j * 32, '<tspan class="b">' + r[0] + '</tspan> ' + r[1], '');
          }).join(''));
      var S = [
        '나선형 모델은 4단계를 <b>달팽이 껍데기처럼 빙글빙글</b> 돌며 키워 갑니다. 점이 한 바퀴씩 돕니다.',
        '① <b>계획 및 정의</b>: 이번 바퀴에서 만들 것과 목표를 정합니다.',
        '② <b>위험 분석</b>: 실패할 만한 위험을 먼저 찾아 줄입니다. 나선형의 <b>핵심</b>입니다.',
        '③ <b>공학적 개발</b>: 실제로 만들고 시험합니다.',
        '④ <b>고객 평가</b>: 고객이 결과를 보고 의견을 줍니다. 이 의견으로 다음 바퀴를 계획합니다.',
        '같은 4단계를 또 돕니다. 바퀴가 늘수록 결과물이 <b>점점 커지고 완성</b>됩니다 (반복).',
        '정리: 나선 한 바퀴 = 반복 1회, <b>위험 분석</b> 중점, <b>대규모 시스템</b>에 적합 (Boehm).'
      ];
      var curPh = 180, raf = 0, dot, trail;
      function put(p) {
        var xy = pt(p);
        dot.setAttribute('transform', 'translate(' + xy[0].toFixed(1) + ',' + xy[1].toFixed(1) + ')');
        trail.setAttribute('stroke-dashoffset', (1 - frac(Math.round(p / 4) * 4)).toFixed(4));
      }
      return make(stage, 520, PH ? 266 : 250, inner, S, function (i, root, first) {
        dot = dot || root.querySelector('.s1-dot'); trail = trail || root.querySelector('.s1-trail');
        var to = stops[i], from = curPh;
        cancelAnimationFrame(raf);
        if (first || from === to) { curPh = to; put(to); return; }
        var t0 = null, dur = Math.min(1100, 350 + Math.abs(to - from) * 1.6);
        (function step(ts) {
          if (t0 === null) t0 = ts;
          var u = Math.min(1, (ts - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          curPh = from + (to - from) * e; put(curPh);
          if (u < 1) raf = requestAnimationFrame(step); else curPh = to;
        })(performance.now());
      });
    }
  });

  /* =====================================================================
     2. 애자일 — 스크럼 스프린트 고리
     ===================================================================== */
  // 폰 배치(폭 360): 백로그·스프린트 고리를 위에, 번다운·완성 선반·사람을 아래에 쌓음
  function scrumPH(names) {
    var ccx = 250, ccy = 120, cr = 62;
    function cp(a) { a = a * Math.PI / 180; return (ccx + cr * Math.cos(a)).toFixed(1) + ',' + (ccy + cr * Math.sin(a)).toFixed(1); }
    var slot = function (s) { return '17,' + (48 + s * 28); };
    var TR = [
      '0:' + slot(0) + '|1:142,92|2:200,78|3:233,270',
      '0:' + slot(1) + '|1:142,120|2:200,106|3:233,274',
      '0:' + slot(2) + '|1:' + slot(0) + '|4:233,236',
      '0:' + slot(3) + '|1:' + slot(1) + '|4:233,240',
      '0:' + slot(4) + '|1:' + slot(2) + '|4:' + slot(0),
      '0:' + slot(5) + '|1:' + slot(3) + '|4:' + slot(1)
    ];
    var VV = ['0-2', '0-2', '0-3', '0-3', '0-', '0-'];
    var main =
      T(67, 28, '제품 백로그', 'c b') + R(10, 38, 114, 180, 'none', 'line', 8, ' stroke-dasharray="4 4"') +
      D('M' + cp(-80) + ' A' + cr + ',' + cr + ' 0 1 1 ' + cp(258), 'none', 'c2', ' stroke-width="3" marker-end="url(#' + cur + '-c2)"') +
      T(ccx, 156, '스프린트 1', 'c b', 'c2', ' data-tx="0:스프린트 1|4:스프린트 2"') + T(ccx, 174, '2~4주', 'c', 'muted') +
      G('data-v="2-4"', G('class="s1-spin" style="transform-origin:' + ccx + 'px ' + ccy + 'px"', O(ccx, ccy - cr, 5, 'accent', 'surface'))) +
      G('data-c="s1-blink@2"', O(328, 50, 25, 'c2-soft', 'c2') + T(328, 46, '매일', 'c b') + T(328, 63, '15분', 'c b')) +
      T(312, 14, '일일 스크럼', 'c b', 'muted') +
      G('data-v="4-"', L(20, 236, 20, 300, 'muted') + L(20, 300, 140, 300, 'muted') +
        LN('M24,242 L52,256 L80,266 L108,284 L134,296', 'accent', '4-') + T(80, 320, '번다운 차트', 'c b')) +
      T(275, 214, '작동하는', 'c b') + T(275, 230, '소프트웨어', 'c b') + L(205, 304, 345, 304, 'ink', ' stroke-width="3"') +
      G('data-v="3-"', R(235, 272, 80, 30, 'ok-soft', 'ok', 6) + T(275, 292, 'v1', 'c b', 'ok')) +
      G('data-v="4-"', R(235, 238, 80, 30, 'ok-soft', 'ok', 6) + T(275, 258, 'v2', 'c b', 'ok')) +
      names.map(function (n, k) {
        return G('data-tr="' + TR[k] + '" data-v="' + VV[k] + '"', R(0, 0, 100, 24, 'c4-soft', 'c4', 4) + T(50, 17, (k + 1) + '. ' + n, 'c'));
      }).join('') +
      P(30, 384, 'c4') + T(48, 376, 'PO', 'b', null, ' text-anchor="start"') +
      P(125, 384, 'c3') + T(143, 376, 'SM', 'b', null, ' text-anchor="start"') +
      P(210, 384, 'c2') + P(238, 384, 'c2') + P(266, 384, 'c2') + T(284, 376, '개발팀', 'b', null, ' text-anchor="start"');
    var cmp = G('data-v="5"',
      R(6, 10, 348, 340, 'surface', 'line', 14) + T(180, 42, '결과물을 언제 손에 쥐나?', 'c l b') +
      T(22, 86, '폭포수', 'l b', 'c2', ' text-anchor="start"') + T(22, 112, '요구 → 설계 → 구현 → 시험', '', 'muted', ' text-anchor="start"') +
      LN('M22,140 L250,140', 'c2', '5', true) +
      G('class="s1-pop" data-c="s1-go@5" style="animation-delay:.8s"', R(262, 120, 80, 40, 'c2-soft', 'c2', 6) + T(302, 145, '완성', 'c b')) +
      T(22, 204, '애자일', 'l b', 'accent', ' text-anchor="start"') +
      [0, 1, 2].map(function (j) {
        var x = 22 + j * 110;
        return LN('M' + x + ',240 L' + (x + 40) + ',240', 'accent', '5', true) +
          G('class="s1-pop" data-c="s1-go@5" style="animation-delay:' + (0.3 + j * 0.35) + 's"', R(x + 48, 222, 50, 36, 'ok-soft', 'ok', 6) + T(x + 73, 245, 'v' + (j + 1), 'c b', 'ok'));
      }).join('') + T(180, 298, '애자일은 스프린트마다', 'c', 'muted') + T(180, 318, '작동하는 것을 내놓습니다', 'c', 'muted'));
    var mani = G('data-v="6"',
      R(6, 10, 348, 372, 'surface', 'line', 14) + T(180, 40, '애자일 선언: 왼쪽을 더 중시', 'c l b') +
      [['개인과 상호작용', '프로세스·도구'], ['작동하는 소프트웨어', '문서'], ['고객 협업', '계약'], ['변화 대응', '계획']].map(function (r, j) {
        var y = 84 + j * 36;
        return T(168, y, r[0], 'e l b', 'accent') + T(182, y, '>', 'c l b', 'muted') + T(196, y, r[1], 'l', 'muted', ' text-anchor="start"');
      }).join('') +
      T(180, 250, 'XP 5가치', 'c l b') + T(180, 276, '용기 · 단순성 · 의사소통 · 피드백 · 존중', 'c l') +
      T(180, 334, '함정: 폭포수 · 나선형은 애자일이 아님', 'c l b', 'bad'));
    return G('data-v="0-4"', main) + cmp + mani;
  }
  reg('애자일 (Agile)', {
    title: '스크럼: 스프린트 고리를 돌며 조금씩 내놓기', speed: 2100,
    init: function (stage) {
      begin();
      var ccx = 265, ccy = 115, cr = 62;
      function cp(a) { a = a * Math.PI / 180; return (ccx + cr * Math.cos(a)).toFixed(1) + ',' + (ccy + cr * Math.sin(a)).toFixed(1); }
      var names = ['로그인', '장바구니', '결제', '리뷰', '검색', '알림'];
      var slot = function (s) { return '25,' + (62 + s * 22); };
      var TR = [
        '0:' + slot(0) + '|1:178,96|2:227,70|3:417,193',
        '0:' + slot(1) + '|1:178,118|2:227,92|3:417,197',
        '0:' + slot(2) + '|1:' + slot(0) + '|4:417,161',
        '0:' + slot(3) + '|1:' + slot(1) + '|4:417,165',
        '0:' + slot(4) + '|1:' + slot(2) + '|4:' + slot(0),
        '0:' + slot(5) + '|1:' + slot(3) + '|4:' + slot(1)
      ];
      var VV = ['0-2', '0-2', '0-3', '0-3', '0-', '0-'];
      var main =
        T(63, 50, '제품 백로그', 'c s b') + R(18, 56, 90, 140, 'none', 'line', 8, ' stroke-dasharray="4 4"') +
        D('M' + cp(-80) + ' A' + cr + ',' + cr + ' 0 1 1 ' + cp(258), 'none', 'c2', ' stroke-width="3" marker-end="url(#' + cur + '-c2)"') +
        T(ccx, 150, '스프린트 1', 'c b', 'c2', ' data-tx="0:스프린트 1|4:스프린트 2"') + T(ccx, 166, '2~4주', 'c s', 'muted') +
        G('data-v="2-4"', G('class="s1-spin" style="transform-origin:' + ccx + 'px ' + ccy + 'px"', O(ccx, ccy - cr, 5, 'accent', 'surface'))) +
        G('data-c="s1-blink@2"', O(326, 62, 22, 'c2-soft', 'c2') + T(326, 59, '매일', 'c s b') + T(326, 75, '15분', 'c s b')) +
        T(326, 32, '일일 스크럼', 'c s b', 'muted') +
        // 번다운 차트
        G('data-v="4-"', L(410, 22, 410, 92, 'muted') + L(410, 92, 505, 92, 'muted') +
          LN('M414,30 L440,46 L462,56 L484,74 L500,88', 'accent', '4-') + T(458, 108, '번다운 차트', 'c s b')) +
        T(458, 134, '작동하는', 'c s b') + T(458, 148, '소프트웨어', 'c s b') + L(402, 222, 512, 222, 'ink', ' stroke-width="3"') +
        G('data-v="3-"', R(418, 190, 80, 30, 'ok-soft', 'ok', 6) + T(458, 210, 'v1', 'c b', 'ok')) +
        G('data-v="4-"', R(418, 158, 80, 30, 'ok-soft', 'ok', 6) + T(458, 178, 'v2', 'c b', 'ok')) +
        names.map(function (n, k) {
          return G('data-tr="' + TR[k] + '" data-v="' + VV[k] + '"', R(0, 0, 76, 18, 'c4-soft', 'c4', 4) + T(38, 13, (k + 1) + '. ' + n, 'c s'));
        }).join('') +
        P(40, 252, 'c4') + T(58, 244, 'PO', 's b', null, ' text-anchor="start"') +
        P(205, 252, 'c3') + T(223, 244, 'SM', 's b', null, ' text-anchor="start"') +
        P(272, 252, 'c2') + P(300, 252, 'c2') + P(328, 252, 'c2') + T(346, 244, '개발팀', 's b', null, ' text-anchor="start"');
      var cmp = G('data-v="5"',
        R(30, 20, 460, 222, 'surface', 'line', 14) + T(260, 46, '결과물을 언제 손에 쥐나?', 'c b') +
        T(52, 92, '폭포수', 'b', 'c2', ' text-anchor="start"') + LN('M110,88 L385,88', 'c2', '5', true) +
        T(245, 76, '요구 → 설계 → 구현 → 시험', 'c s', 'muted') +
        G('class="s1-pop" data-c="s1-go@5" style="animation-delay:.8s"', R(400, 68, 70, 40, 'c2-soft', 'c2', 6) + T(435, 93, '완성', 'c b')) +
        T(52, 172, '애자일', 'b', 'accent', ' text-anchor="start"') +
        [0, 1, 2].map(function (j) {
          var x = 110 + j * 125;
          return LN('M' + x + ',168 L' + (x + 50) + ',168', 'accent', '5', true) +
            G('class="s1-pop" data-c="s1-go@5" style="animation-delay:' + (0.3 + j * 0.35) + 's"', R(x + 58, 150, 50, 36, 'ok-soft', 'ok', 6) + T(x + 83, 173, 'v' + (j + 1), 'c b', 'ok'));
        }).join('') + T(260, 220, '애자일은 스프린트마다 작동하는 것을 내놓습니다', 'c s', 'muted'));
      var mani = G('data-v="6"',
        R(30, 14, 460, 232, 'surface', 'line', 14) + T(260, 40, '애자일 선언: 왼쪽을 더 중시', 'c b') +
        [['개인과 상호작용', '프로세스·도구'], ['작동하는 소프트웨어', '문서'], ['고객 협업', '계약'], ['변화 대응', '계획']].map(function (r, j) {
          var y = 70 + j * 30;
          return T(240, y, r[0], 'e b', 'accent') + T(260, y, '>', 'c b', 'muted') + T(280, y, r[1], '', 'muted');
        }).join('') +
        T(260, 196, 'XP 5가치: 용기 · 단순성 · 의사소통 · 피드백 · 존중', 'c s') +
        T(260, 224, '함정: 폭포수 · 나선형은 애자일이 아님', 'c s b', 'bad'));
      var S = [
        '스크럼 팀이 일하는 모습입니다. 왼쪽 <b>제품 백로그</b>는 할 일 카드 더미, 가운데 고리는 <b>스프린트</b>입니다.',
        '<b>제품 책임자(PO)</b>가 정한 우선순위대로 위쪽 카드 몇 장을 이번 스프린트로 가져옵니다 (<b>스프린트 백로그</b>).',
        '보통 <b>2~4주</b> 동안 고리를 돕니다. 매일 15분 <b>일일 스크럼</b>으로 진행 상황을 맞춥니다.',
        '스프린트 끝: <b>리뷰</b>로 결과를 보여 주고 <b>회고</b>로 일하는 방식을 돌아봅니다. 작동하는 소프트웨어가 하나 쌓입니다.',
        '다음 스프린트도 같은 고리를 돌아 또 하나가 쌓입니다. 남은 일은 <b>번다운 차트</b>로 봅니다.',
        '폭포수는 끝에 한 번에 내놓고, 애자일은 스프린트마다 조금씩 내놓습니다. 그래서 <b>변화에 유연</b>합니다.',
        '정리: 애자일 선언 네 가지와 XP 5가치. 폭포수·나선형은 애자일이 <b>아닙니다</b>.'
      ];
      if (isPH()) return make(stage, 360, 392, scrumPH(names, cur), S);
      return make(stage, 520, 270, G('data-c="s1-dim@5-"', main) + cmp + mani, S);
    }
  });

  /* =====================================================================
     3. 요구사항 공학 — 자판기: 기능 vs 비기능
     ===================================================================== */
  reg('요구사항 공학', {
    title: '자판기로 보는 기능 vs 비기능 요구사항', speed: 2000,
    init: function (stage) {
      begin();
      var PH = isPH();
      function note(x, y, a, b, col, steps) {
        if (PH) return G('data-v="' + steps + '" class="s1-pop" data-c="s1-go@' + steps + '"', R(x, y, 164, 46, col + '-soft', col, 6) + T(x + 82, y + 19, a, 'c b') + T(x + 82, y + 38, b, 'c', 'muted'));
        return G('data-v="' + steps + '" class="s1-pop" data-c="s1-go@' + steps + '"', R(x, y, 134, 38, col + '-soft', col, 6) + T(x + 67, y + 16, a, 'c s b') + T(x + 67, y + 31, b, 'c s', 'muted'));
      }
      var cans = '';
      [['bad', 46], ['c2', 72], ['ok', 98]].forEach(function (c) {
        cans += R(c[1], 44, 18, 34, c[0], 'none', 5) + R(c[1], 92, 18, 34, c[0], 'none', 5);
      });
      var inner =
        R(30, 20, 130, 214, 'c2-soft', 'c2', 12) + R(40, 34, 84, 100, 'surface', 'line', 6) + cans +
        O(140, 46, 6, 'surface', 'c2') + O(140, 66, 6, 'surface', 'c2') + O(140, 86, 6, 'surface', 'c2') +
        R(134, 148, 12, 22, 'ink', 'none', 3) + T(PH ? 136 : 140, PH ? 186 : 184, '동전', PH ? 'c' : 'c s', 'muted') +
        R(44, 190, 80, 30, 'paper', 'ink', 6) +
        G('data-tr="0:0,0|1:0,96"', R(72, 92, 18, 34, 'c2', 'none', 5)) +
        G('data-v="0-1" data-tr="0:212,190|1:140,152"', (PH ? O(0, 0, 11, 'c4', 'surface') + T(0, 5, '원', 'c', 'on-c') : O(0, 0, 9, 'c4', 'surface') + T(0, 4, '원', 'c s', 'on-c'))) +
        G('data-v="2-" data-tr="0:150,206|2:108,206"', O(0, 0, 7, 'c4', 'surface')) +
        P(210, 236, 'c4') + L(198, 196, 210, 192, 'c4', ' stroke-width="4"') +
        G('data-v="3-"', G('data-c="s1-blink@3"', O(186, 40, 14, 'surface', 'c2') + L(186, 40, 186, 31, 'c2') + L(186, 40, 193, 44, 'c2') + R(182, 22, 8, 5, 'c2', 'c2', 2))) +
        G('data-v="4-"', R(70, 160, 26, 20, 'c4', 'c4', 4) + D('M75,160 v-6 a8,8 0 0 1 16,0 v6', 'none', 'c4', ' stroke-width="2.5"')) +
        '';
      var side = PH ? T(94, 274, '기능 · 무엇을', 'c b', 'accent') + T(268, 274, '비기능 · 어떻게', 'c b', 'c2') +
        L(180, 260, 180, 432, 'line', ' stroke-dasharray="4 4"') +
        note(8, 286, '음료가 나온다', '돈 넣고 버튼 → 음료', 'accent', '1-') +
        note(8, 338, '거스름돈을 준다', '계산해서 돌려줌', 'accent', '2-') +
        note(188, 286, '3초 안에 나온다', '성능', 'c2', '3-') +
        note(188, 338, '돈통은 잠겨 있다', '보안', 'c2', '4-') +
        note(188, 390, '고장 없이 오래', '품질', 'c2', '4-') +
        G('data-v="5"', T(180, 458, '요구사항 다루는 순서', 'c', 'muted') +
          ['도출', '분석', '명세', '확인'].map(function (s, j) { return G('class="s1-chip s1-done"', R(24 + j * 84, 468, 60, 28, 'surface', 'line', 14) + T(54 + j * 84, 487, s, 'c')) + (j < 3 ? A(86 + j * 84, 482, 106 + j * 84, 482, 'muted') : ''); }).join(''))
      : T(305, 28, '기능 · 무엇을', 'c b', 'accent') + T(445, 28, '비기능 · 어떻게', 'c b', 'c2') +
        L(375, 16, 375, 186, 'line', ' stroke-dasharray="4 4"') +
        note(238, 42, '음료가 나온다', '돈 넣고 버튼 → 음료', 'accent', '1-') +
        note(238, 88, '거스름돈을 준다', '계산해서 돌려줌', 'accent', '2-') +
        note(378, 42, '3초 안에 나온다', '성능', 'c2', '3-') +
        note(378, 88, '돈통은 잠겨 있다', '보안', 'c2', '4-') +
        note(378, 134, '고장 없이 오래', '품질', 'c2', '4-') +
        G('data-v="5"', T(375, 208, '요구사항 다루는 순서', 'c s', 'muted') +
          ['도출', '분석', '명세', '확인'].map(function (s, j) { return chip(250 + j * 78, 228, s, 's1-done', 56) + (j < 3 ? A(280 + j * 78, 228, 298 + j * 78, 228, 'muted') : ''); }).join(''));
      var S = [
        '자판기를 주문 제작한다고 생각해 봅시다. 손님이 바라는 것을 적은 것이 <b>요구사항</b>입니다.',
        '<b>기능</b> 요구사항: 시스템이 <i>무엇을</i> 하는가. 돈을 넣고 버튼을 누르면 음료가 나온다 (입력 → 처리 → 출력).',
        '거스름돈 계산도 자판기가 <b>하는 일</b>이므로 기능 요구사항입니다.',
        '<b>비기능</b> 요구사항: <i>어떻게</i> 잘 하는가. "3초 안에"는 빠르기, 즉 <b>성능</b>입니다.',
        '돈통 잠금은 <b>보안</b>, 고장 없이 오래가는 것은 <b>품질</b>. 모두 비기능입니다.',
        '정리: 하는 일 = 기능, 얼마나 잘 = 비기능(성능·보안·품질·제약). 요구사항은 <b>도출 → 분석 → 명세 → 확인</b> 순서로 다룹니다.'
      ];
      if (PH) return make(stage, 360, 504, G('transform="translate(70,0)"', inner) + side, S);
      return make(stage, 520, 248, inner + side, S);
    }
  });

  /* =====================================================================
     4. 구조적 분석 도구 — 식당 주문 DFD
     ===================================================================== */
  reg('구조적 분석 도구', {
    title: '식당 주문으로 그리는 DFD 네 기호', speed: 2000,
    init: function (stage) {
      begin();
      function paper(tr, v) { return G('data-tr="' + tr + '" data-v="' + v + '"', R(0, 0, 18, 14, 'surface', 'c4', 2) + L(4, 5, 14, 5, 'c4', ' stroke-width="1.5"') + L(4, 9, 11, 9, 'c4', ' stroke-width="1.5"')); }
      var inner =
        G('data-c="s1-dim@0"', R(18, 82, 100, 62, 'c2-soft', 'c2', 4) + P(44, 138, 'c2') + T(86, 118, '손님', 'c b') +
          R(402, 82, 100, 62, 'c4-soft', 'c4', 4) + R(416, 112, 30, 18, 'c4', 'none', 4) + L(412, 112, 450, 112, 'c4', ' stroke-width="3"') +
          D('M424,104 q-4,-6 0,-12 M436,104 q-4,-6 0,-12', 'none', 'muted') + T(476, 118, '주방', 'c b')) +
        G('data-c="s1-dim@0-1"', O(260, 113, 46, 'accent-soft', 'accent', ' stroke-width="2.5"') + T(260, 108, '주문', 'c b') + T(260, 126, '받기', 'c b')) +
        G('data-c="s1-dim@0-2"', A(120, 100, 210, 100, 'ink') + T(166, 92, '주문', 'c s b') +
          A(210, 128, 120, 128, 'ink') + T(166, 145, '영수증', 'c s b') +
          A(306, 113, 398, 113, 'ink') + T(352, 105, '조리 요청', 'c s b') +
          A(260, 160, 260, 200, 'ink') + T(268, 184, '주문 기록', 's b', null, ' text-anchor="start"')) +
        G('data-c="s1-dim@0-3"', L(196, 206, 324, 206, 'ink', ' stroke-width="2.5"') + L(196, 236, 324, 236, 'ink', ' stroke-width="2.5"') + T(260, 226, '주문 장부', 'c b')) +
        paper('0:116,93|3:188,93', '3') + paper('0:304,98|3:376,98', '3') + paper('0:251,150|4:251,186', '4') +
        G('data-v="1-" data-c="s1-blink@1"', pill(68, 66, '단말') + pill(452, 66, '단말')) +
        G('data-v="2-" data-c="s1-blink@2"', pill(330, 56, '프로세스')) +
        G('data-v="3-" data-c="s1-blink@3"', pill(166, 62, '자료 흐름')) +
        G('data-v="4-" data-c="s1-blink@4"', pill(386, 222, '자료 저장소')) +
        G('data-v="5" class="s1-pop" data-c="s1-go@5"', R(10, 158, 168, 76, 'surface', 'c2', 8) + T(94, 178, '자료사전(DD)', 'c s b', 'c2') +
          T(94, 200, '주문 = 메뉴 + 수량', 'c s') + T(94, 220, '+ (요청사항)', 'c s')) +
        // [ | ] 선택: 둘 중 하나만
        G('data-v="6" class="s1-pop" data-c="s1-go@6"', R(10, 150, 500, 92, 'surface', 'c2', 8) + T(260, 176, '결제 = [ 카드 | 현금 ]', 'c b') +
          G('class="s1-pick"', R(150, 192, 90, 34, 'ok-soft', 'ok', 8) + T(195, 214, '카드', 'c b', 'ok')) + T(260, 214, '또는', 'c s', 'muted') +
          G('class="s1-pick s1-pick2"', R(280, 192, 90, 34, 'ok-soft', 'ok', 8) + T(325, 214, '현금', 'c b', 'ok')) + T(450, 214, '하나만 고름', 'c s b', 'c2')) +
        // { } 반복: 같은 것이 여러 번
        G('data-v="7" class="s1-pop" data-c="s1-go@7"', R(10, 150, 500, 92, 'surface', 'c2', 8) + T(260, 176, '주문 = 메뉴 + { 토핑 }', 'c b') +
          R(40, 192, 80, 34, 'c2-soft', 'c2', 8) + T(80, 214, '메뉴', 'c b') + T(132, 214, '+', 'c b') +
          [0, 1, 2].map(function (j) { return G('class="s1-pop" style="animation-delay:' + (0.4 + j * 0.45) + 's"', R(150 + j * 80, 192, 70, 34, 'c4-soft', 'c4', 17) + T(185 + j * 80, 214, '토핑', 'c s b')); }).join('') +
          T(450, 214, '여러 번 반복', 'c s b', 'c2'));
      var S = [
        '식당 주문을 <b>DFD</b>(자료 흐름도)로 그려 봅니다. 기호는 딱 네 가지입니다.',
        '<b>단말</b>(사각형): 시스템 바깥에서 데이터를 주거나 받는 사람·조직. 손님과 주방입니다.',
        '<b>프로세스</b>(원): 들어온 데이터를 처리하는 일. 여기서는 "주문 받기"입니다.',
        '<b>자료 흐름</b>(화살표): 데이터가 움직이는 길. 화살표 위에 데이터 이름(주문, 조리 요청)을 씁니다.',
        '<b>자료 저장소</b>(평행선 두 줄): 데이터를 보관하는 곳. 주문 장부에 기록합니다.',
        '화살표 속 데이터는 <b>자료사전</b>으로 정의합니다: <code>=</code> 정의, <code>+</code> 연결, <code>( )</code> 생략 가능.',
        '<code>[ | ]</code> = <b>선택</b>. 결제는 카드 <b>또는</b> 현금 중 하나만 들어갑니다.',
        '<code>{ }</code> = <b>반복</b>. 토핑은 몇 개든 여러 번 붙을 수 있습니다.',
        '정리: 사각형=단말, 원=프로세스, 화살표=자료 흐름, 평행선=저장소. 자료사전 기호 <code>=</code> 정의 · <code>+</code> 연결 · <code>( )</code> 생략 · <code>[ | ]</code> 선택 · <code>{ }</code> 반복 · <code>* *</code> 주석.'
      ];
      if (isPH()) {
        // 폰 배치(폭 390): 손님·주방 상자와 화살표를 줄이고, 자료사전 칸은 아래로
        var pp = function (x, y, t) { var w = t.length * 14 + 16; return R(x - w / 2, y - 12, w, 24, 'accent', 'none', 12) + T(x, y + 5, t, 'c b', 'on-c'); };
        inner =
          G('data-c="s1-dim@0"', R(8, 82, 84, 62, 'c2-soft', 'c2', 4) + P(30, 138, 'c2') + T(66, 118, '손님', 'c b') +
            R(298, 82, 84, 62, 'c4-soft', 'c4', 4) + R(310, 112, 28, 18, 'c4', 'none', 4) + L(306, 112, 342, 112, 'c4', ' stroke-width="3"') +
            D('M318,104 q-4,-6 0,-12 M330,104 q-4,-6 0,-12', 'none', 'muted') + T(362, 118, '주방', 'c b')) +
          G('data-c="s1-dim@0-1"', O(195, 113, 46, 'accent-soft', 'accent', ' stroke-width="2.5"') + T(195, 108, '주문', 'c b') + T(195, 126, '받기', 'c b')) +
          G('data-c="s1-dim@0-2"', A(94, 100, 147, 100, 'ink') + T(120, 92, '주문', 'c b') +
            A(147, 128, 94, 128, 'ink') + T(120, 146, '영수증', 'c b') +
            A(243, 113, 294, 113, 'ink') + T(268, 104, '조리 요청', 'c b') +
            A(195, 160, 195, 200, 'ink') + T(203, 184, '주문 기록', 'b', null, ' text-anchor="start"')) +
          G('data-c="s1-dim@0-3"', L(131, 206, 259, 206, 'ink', ' stroke-width="2.5"') + L(131, 236, 259, 236, 'ink', ' stroke-width="2.5"') + T(195, 226, '주문 장부', 'c b')) +
          paper('0:92,93|3:128,93', '3') + paper('0:243,98|3:274,98', '3') + paper('0:186,150|4:186,186', '4') +
          G('data-v="1-" data-c="s1-blink@1"', pp(50, 64, '단말') + pp(340, 64, '단말')) +
          G('data-v="2-" data-c="s1-blink@2"', pp(265, 52, '프로세스')) +
          G('data-v="3-" data-c="s1-blink@3"', pp(120, 52, '자료 흐름')) +
          G('data-v="4-" data-c="s1-blink@4"', pp(318, 222, '자료 저장소')) +
          G('data-v="5" class="s1-pop" data-c="s1-go@5"', R(8, 248, 374, 66, 'surface', 'c2', 8) + T(195, 272, '자료사전(DD)', 'c b', 'c2') +
            T(195, 298, '주문 = 메뉴 + 수량 + (요청사항)', 'c')) +
          G('data-v="6" class="s1-pop" data-c="s1-go@6"', R(8, 150, 374, 166, 'surface', 'c2', 8) + T(195, 182, '결제 = [ 카드 | 현금 ]', 'c l b') +
            G('class="s1-pick"', R(56, 202, 90, 36, 'ok-soft', 'ok', 8) + T(101, 225, '카드', 'c b', 'ok')) + T(195, 225, '또는', 'c', 'muted') +
            G('class="s1-pick s1-pick2"', R(244, 202, 90, 36, 'ok-soft', 'ok', 8) + T(289, 225, '현금', 'c b', 'ok')) + T(195, 280, '하나만 고름', 'c l b', 'c2')) +
          G('data-v="7" class="s1-pop" data-c="s1-go@7"', R(8, 150, 374, 166, 'surface', 'c2', 8) + T(195, 182, '주문 = 메뉴 + { 토핑 }', 'c l b') +
            R(18, 202, 70, 36, 'c2-soft', 'c2', 8) + T(53, 225, '메뉴', 'c b') + T(103, 225, '+', 'c b') +
            [0, 1, 2].map(function (j) { return G('class="s1-pop" style="animation-delay:' + (0.4 + j * 0.45) + 's"', R(118 + j * 88, 202, 78, 36, 'c4-soft', 'c4', 18) + T(157 + j * 88, 225, '토핑', 'c b')); }).join('') +
            T(195, 280, '여러 번 반복', 'c l b', 'c2'));
        return make(stage, 390, 322, inner, S);
      }
      return make(stage, 520, 246, inner, S);
    }
  });

  /* =====================================================================
     5. UML 구성요소 — 관계 선 6종을 생활 속 짝으로
     ===================================================================== */
  function rel(t, x1, y, x2) {
    var dash = (t === 'de' || t === 're') ? ' stroke-dasharray="7 5"' : '', s = '', a = x1, b = x2;
    if (t === 'ag' || t === 'co') { s += D('M' + x1 + ',' + y + ' l13,-7 l13,7 l-13,7z', t === 'co' ? 'ink' : 'surface', 'ink'); a = x1 + 26; }
    if (t === 'ge' || t === 're') { s += D('M' + x2 + ',' + y + ' l-15,-9 v18z', 'surface', 'ink'); b = x2 - 15; }
    if (t === 'de') s += D('M' + (x2 - 11) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 11) + ',' + (y + 7), 'none', 'ink');
    return L(a, y, b, y, 'ink', dash) + s;
  }
  function dog(c, s) {
    return E(0, 0, 18, 10, s, c) + O(-18, -10, 9, s, c) + E(-23, -17, 4, 7, c, 'none') + O(-21, -11, 1.6, 'ink', 'none') +
      L(-10, 9, -10, 20, c, ' stroke-width="3"') + L(10, 9, 10, 20, c, ' stroke-width="3"') + D('M17,-4 q9,-6 6,-15', 'none', c, ' stroke-width="3"');
  }
  function cat(c, s) {
    return E(0, 0, 17, 10, s, c) + O(-17, -11, 9, s, c) + D('M-25,-15 l1,-10 l7,6 M-14,-19 l5,-7 l2,10', s, c) + O(-20, -12, 1.6, 'ink', 'none') +
      L(-9, 9, -9, 20, c, ' stroke-width="3"') + L(9, 9, 9, 20, c, ' stroke-width="3"') + D('M16,-2 q14,-4 10,-22', 'none', c, ' stroke-width="3"');
  }
  reg('UML 구성요소', {
    title: '관계 선 6가지를 생활 속 짝으로', speed: 2300,
    init: function (stage) {
      begin();
      var R6 = [
        ['as', '연관 (Association)', '실선', '학생과 선생님: 서로 관련이 있음',
          P(95, 128, 'c2') + T(95, 150, '학생', 'c s b'), P(425, 128, 'c3') + T(425, 150, '선생님', 'c s b'), '서로 관련'],
        ['ag', '집합 (Aggregation)', '빈 마름모 ◇ (전체 쪽)', '반이 없어져도 학생은 남음 → 부분이 독립적',
          G('class="s1-gone"', R(55, 62, 80, 62, 'c4-soft', 'c4', 6) + R(65, 70, 60, 16, 'c3', 'none', 3) + T(95, 110, '3반', 'c b') + T(95, 150, '반 (전체)', 'c s b')),
          P(425, 128, 'c2') + T(425, 150, '학생 (부분)', 'c s b'), '부분 독립'],
        ['co', '포함 (Composition)', '채운 마름모 ◆ (전체 쪽)', '집을 허물면 방도 함께 사라짐 → 생명주기를 같이함',
          G('class="s1-gone"', D('M52,92 L95,58 L138,92 Z', 'bad-soft', 'bad') + R(62, 92, 66, 38, 'surface', 'ink', 2) + R(88, 108, 14, 22, 'c4', 'none', 2) + T(95, 150, '집 (전체)', 'c s b')),
          G('class="s1-gone"', R(395, 76, 60, 50, 'surface', 'ink', 4) + R(405, 84, 18, 14, 'c2-soft', 'c2', 2) + T(432, 116, '방', 'c b') + T(425, 150, '방 (부분)', 'c s b')), '생명주기 같이'],
        ['ge', '일반화 (Generalization)', '빈 삼각형 화살표 ▷ (부모 쪽)', '강아지는 동물이다 (is-a) → 상속',
          G('transform="translate(100,106)"', dog('c4', 'c4-soft')) + T(95, 150, '강아지 (자식)', 'c s b'),
          R(375, 78, 100, 44, 'paper', 'ink', 6) + T(425, 105, '동물', 'c b') + T(425, 150, '동물 (부모)', 'c s b'), 'is-a 상속'],
        ['de', '의존 (Dependency)', '점선 화살표', '비 올 때만 우산을 잠깐 씀 → 짧은 시간 사용',
          P(95, 128, 'c2') + T(95, 150, '사람', 'c s b'),
          D('M383,100 Q425,52 467,100 Z', 'c2-soft', 'c2') + D('M425,100 L425,132 q0,8 -8,6', 'none', 'ink') + T(425, isPH() ? 151 : 150, '우산', isPH() ? 'c m2 b' : 'c s b'), '잠깐 사용'],
        ['re', '실체화 (Realization)', '점선 + 빈 삼각형', '스마트폰이 충전 규격(인터페이스)을 실제로 구현',
          R(75, 60, 40, 74, 'surface', 'ink', 8) + R(80, 68, 30, 52, 'c2-soft', 'none', 3) + O(95, 127, 2.5, 'ink', 'none') + T(95, 150, '스마트폰', 'c s b'),
          R(365, 72, 120, 56, 'paper', 'ink', 6) + T(425, 94, '«interface»', 'c s', 'muted') + T(425, 115, '충전 규격', 'c b') + T(425, 150, '규격', 'c s b'), '인터페이스 구현']
      ];
      var inner = R6.map(function (r, k) {
        return G('data-v="' + k + '" data-c="s1-go@' + k + '"',
          T(260, 30, r[1], 'c l b') + T(260, 84, r[2], 'c s', 'accent') + rel(r[0], 175, 100, 345) + r[4] + r[5] +
          R(60, 162, 400, 28, 'surface', 'line', 14) + T(260, 181, r[3], 'c s'));
      }).join('') +
        G('data-v="6"', T(260, 26, '선 모양만 보고 관계를 맞히기', 'c l b') +
          R6.map(function (r, k) {
            var cx = k % 2 ? 280 : 30, y = 60 + Math.floor(k / 2) * 46;
            return rel(r[0], cx, y, cx + 80) + T(cx + 96, y + 5, r[1].split(' ')[0], 'b', null, ' text-anchor="start"') + T(cx + 146, y + 5, r[6], 's', 'muted', ' text-anchor="start"');
          }).join('')) +
        R6.map(function (r, k) {
          return chip(48 + k * 85, 214, r[1].split(' ')[0], '', 78).replace('class="s1-chip ', 'data-c="s1-on@' + k + ';s1-done@' + (k + 1) + '-" class="s1-chip ');
        }).join('');
      var S = [
        'UML 관계는 <b>선 모양</b>으로 구분합니다. 먼저 <b>연관</b>: 그냥 실선. 서로 관련이 있다는 뜻입니다.',
        '<b>집합</b> ◇: 전체와 부분. 반이 사라져도 학생은 남습니다 → 부분이 <b>독립적</b>.',
        '<b>포함</b> ◆: 전체와 부분이 운명을 같이합니다. 집이 사라지면 방도 사라집니다 (<b>생명주기 같이함</b>).',
        '<b>일반화</b>: 빈 삼각형이 부모를 가리킵니다. "강아지는 동물이다" = 상속(is-a).',
        '<b>의존</b>: 점선 화살표. 필요할 때만 <b>짧은 시간</b> 빌려 씁니다.',
        '<b>실체화</b>: 점선 + 빈 삼각형. 인터페이스(규격)를 실제로 구현합니다.',
        '정리: 실선=연관, ◇=집합, ◆=포함, 실선+▷=일반화, 점선→=의존, 점선+▷=실체화. 구성요소는 <b>사물·관계·다이어그램</b>.'
      ];
      return make(stage, 520, 232, inner, S);
    }
  });

  /* =====================================================================
     6. UML 다이어그램 — 설계도(구조) vs 동영상(행위) 상자에 분류
     ===================================================================== */
  reg('UML 다이어그램', {
    title: '설계도 상자 vs 동영상 상자에 나눠 담기', speed: 1900,
    init: function (stage) {
      begin();
      // [이름, 구조?, 들어가는 단계]
      var K = [['시퀀스', 0, 3], ['클래스', 1, 1], ['상태', 0, 4], ['배치', 1, 2], ['유스케이스', 0, 3], ['패키지', 1, 2], ['활동', 0, 4],
        ['컴포넌트', 1, 2], ['타이밍', 0, 5], ['객체', 1, 1], ['커뮤니케이션', 0, 5], ['복합 구조', 1, 2], ['상호작용 개요', 0, 5]];
      var ord = { 1: ['클래스', '객체', '컴포넌트', '배치', '패키지', '복합 구조'], 0: ['유스케이스', '시퀀스', '상태', '활동', '커뮤니케이션', '상호작용 개요', '타이밍'] };
      var trap = ['시퀀스', '상태', '활동', '패키지', '배치', '컴포넌트'];
      var PH = isPH();
      var inner = PH ?
        // 폰 배치(폭 360): 위에 카드 5열, 아래에 두 상자를 나란히 (카드 2열)
        R(4, 130, 174, 228, 'surface', 'c2', 12) + R(182, 130, 174, 228, 'surface', 'accent', 12) +
        G('transform="translate(-10,36)"', R(22, 102, 46, 36, 'c2-soft', 'c2', 3) + D('M30,122 l15,-12 l15,12 v10 h-30z', 'none', 'c2', ' stroke-width="1.5"') +
          L(22, 114, 68, 114, 'c2', ' stroke-width=".7" opacity=".5"') + L(45, 102, 45, 138, 'c2', ' stroke-width=".7" opacity=".5"')) +
        T(66, 152, '구조 (정적)', 'b', 'c2', ' text-anchor="start"') + T(66, 170, '= 건물 설계도', '', 'muted', ' text-anchor="start"') +
        G('transform="translate(-88,36)"', R(278, 102, 46, 36, 'accent-soft', 'accent', 3) + [0, 1, 2, 3].map(function (j) { return R(282 + j * 11, 104, 5, 4, 'accent', 'none', 1) + R(282 + j * 11, 132, 5, 4, 'accent', 'none', 1); }).join('') +
          D('M296,112 l12,8 l-12,8z', 'accent', 'none')) +
        T(244, 152, '행위 (동적)', 'b', 'accent', ' text-anchor="start"') + T(244, 170, '= 움직임 동영상', '', 'muted', ' text-anchor="start"') +
        K.map(function (c, k) {
          var r0 = Math.floor(k / 5), c0 = k % 5 + (r0 === 2 ? 1 : 0);
          var home = (4 + c0 * 71) + ',' + (6 + r0 * 40);
          var idx = ord[c[1]].indexOf(c[0]);
          var bx = (c[1] ? 14 : 192) + (idx % 2) * 80, by = 184 + Math.floor(idx / 2) * 42;
          var isTrap = trap.indexOf(c[0]) > -1;
          var two = c[0] === '상호작용 개요' ? ['상호작용', '개요'] : c[0] === '커뮤니케이션' ? ['커뮤니', '케이션'] : null;
          return G('class="s1-card" data-tr="0:' + home + '|' + c[2] + ':' + bx + ',' + by + '" data-c="' + (c[1] ? 's1-cs' : 's1-cb') + '@' + c[2] + '-' + (isTrap ? ';s1-blink@6' : ';s1-dim@6') + '"',
            R(0, 0, 70, 36, 'surface', 'line', 5) + (two ? T(35, 15, two[0], 'c b') + T(35, 31, two[1], 'c b') : T(35, 23, c[0], 'c')));
        }).join('') :
        R(10, 92, 244, 182, 'surface', 'c2', 12) + R(266, 92, 244, 182, 'surface', 'accent', 12) +
        // 설계도 그림
        R(22, 102, 46, 36, 'c2-soft', 'c2', 3) + D('M30,122 l15,-12 l15,12 v10 h-30z', 'none', 'c2', ' stroke-width="1.5"') +
        L(22, 114, 68, 114, 'c2', ' stroke-width=".7" opacity=".5"') + L(45, 102, 45, 138, 'c2', ' stroke-width=".7" opacity=".5"') +
        T(78, 116, '구조 (정적)', 'b', 'c2', ' text-anchor="start"') + T(78, 133, '= 건물 설계도', 's', 'muted', ' text-anchor="start"') +
        // 필름 그림
        R(278, 102, 46, 36, 'accent-soft', 'accent', 3) + [0, 1, 2, 3].map(function (j) { return R(282 + j * 11, 104, 5, 4, 'accent', 'none', 1) + R(282 + j * 11, 132, 5, 4, 'accent', 'none', 1); }).join('') +
        D('M296,112 l12,8 l-12,8z', 'accent', 'none') +
        T(334, 116, '행위 (동적)', 'b', 'accent', ' text-anchor="start"') + T(334, 133, '= 움직임 동영상', 's', 'muted', ' text-anchor="start"') +
        K.map(function (c, k) {
          var r0 = k < 7 ? 0 : 1, c0 = k < 7 ? k : k - 7;
          var home = (r0 ? 40 : 4) + c0 * 73 + ',' + (10 + r0 * 40);
          var idx = ord[c[1]].indexOf(c[0]);
          var bx = (c[1] ? 18 : 274) + (idx % 3) * 76, by = 150 + Math.floor(idx / 3) * 40;
          var isTrap = trap.indexOf(c[0]) > -1;
          return G('class="s1-card" data-tr="0:' + home + '|' + c[2] + ':' + bx + ',' + by + '" data-c="' + (c[1] ? 's1-cs' : 's1-cb') + '@' + c[2] + '-' + (isTrap ? ';s1-blink@6' : ';s1-dim@6') + '"',
            R(0, 0, 70, 36, 'surface', 'line', 5) + (c[0] === '상호작용 개요' ? T(35, 15, '상호작용', 'c b', null, ' font-size="15"') + T(35, 31, '개요', 'c b', null, ' font-size="15"') : c[0] === '커뮤니케이션' ? T(35, 15, '커뮤니', 'c b', null, ' font-size="15"') + T(35, 31, '케이션', 'c b', null, ' font-size="15"') : T(35, 23, c[0], 'c s')));
        }).join('');
      var S = [
        'UML 다이어그램 13장이 섞여 있습니다. <b>설계도</b>(무엇이 있나) 상자와 <b>동영상</b>(어떻게 움직이나) 상자에 나눠 담습니다.',
        '<b>클래스·객체</b> 다이어그램: 무엇이 있고 어떻게 연결됐나 → 설계도 = <b>구조</b>.',
        '<b>컴포넌트·배치·패키지·복합 구조</b>도 부품과 배치를 그린 설계도 → <b>구조</b>.',
        '<b>유스케이스</b>(사용자가 하는 일), <b>시퀀스</b>(메시지를 시간 순서로) → 동영상 = <b>행위</b>.',
        '<b>상태</b>(이벤트로 상태 변화), <b>활동</b>(처리 흐름 순서)도 움직임 → <b>행위</b>.',
        '<b>커뮤니케이션·상호작용 개요·타이밍</b>도 행위입니다. 구조 6개, 행위 7개.',
        '함정 정리: 깜빡이는 카드를 보세요. <b>시퀀스·상태·활동 = 행위</b>, <b>패키지·배치·컴포넌트 = 구조</b>.'
      ];
      return PH ? make(stage, 360, 362, inner, S) : make(stage, 520, 280, inner, S);
    }
  });

  /* =====================================================================
     7. UI 설계 — 같은 화면이 점점 완성
     ===================================================================== */
  reg('UI 설계', {
    title: '같은 화면이 뼈대에서 진짜처럼 되기까지', speed: 2100,
    init: function (stage) {
      begin();
      var PH = isPH(), sc = PH ? 'c' : 'c s', sb = PH ? 'c b' : 'c s b', cx = PH ? 248 : 340;
      var clip = '<clipPath id="' + cur + '-clip"><rect x="50" y="34" width="104" height="186" rx="4"/></clipPath>';
      var wire =
        R(56, 40, 92, 12, 'none', 'muted', 3, ' stroke-dasharray="3 3"') +
        R(58, 62, 88, 60, 'none', 'muted', 4) + L(58, 62, 146, 122, 'muted', ' stroke-width="1.2"') + L(146, 62, 58, 122, 'muted', ' stroke-width="1.2"') +
        R(58, 132, 60, 8, 'line', 'none', 4) + R(58, 146, 36, 8, 'line', 'none', 4) + R(58, 160, 84, 5, 'line', 'none', 3) + R(58, 170, 70, 5, 'line', 'none', 3) +
        R(58, 186, 88, 24, 'none', 'muted', 8) + T(102, 202, '버튼', sc, 'muted');
      var mock =
        R(50, 34, 104, 186, 'paper', 'none', 4) + R(50, 34, 104, 22, 'accent', 'none', 0) + T(102, PH ? 50 : 49, '카페 메뉴', sb, 'on-c') +
        R(58, 62, 88, 60, 'c4-soft', 'none', 4) + D('M86,76 h32 l-4,34 h-24 z', 'surface', 'c4') + D('M118,84 q10,0 8,10 q-2,7 -10,7', 'none', 'c4') +
        D('M95,72 q-3,-4 0,-8 M105,72 q-3,-4 0,-8', 'none', 'muted', ' stroke-width="1.5"') +
        T(58, 140, '아메리카노', PH ? 'b' : 's b', null, ' text-anchor="start"') + T(58, 156, '3,000원', PH ? '' : 's', 'accent', ' text-anchor="start"') +
        (PH ? T(56, 174, '진하고 고소한 맛', '', 'muted', ' text-anchor="start"') : T(58, 172, '진하고 고소한 맛', 's', null, ' text-anchor="start" style="font-size:10px;fill:var(--muted)"')) +
        R(58, 186, 88, 24, 'accent', 'none', 8) + T(102, 202, '주문하기', sb, 'on-c');
      var pay =
        R(50, 34, 104, 186, 'surface', 'none', 0) + R(50, 34, 104, 22, 'ok', 'none', 0) + T(102, PH ? 50 : 49, '결제', sb, 'on-c') +
        T(102, 86, '아메리카노', sb) + T(102, 104, '3,000원', sc, 'accent') +
        R(70, 120, 64, 40, 'c2-soft', 'c2', 6) + R(70, 130, 64, 8, 'c2', 'none', 0) +
        R(58, 186, 88, 24, 'ok', 'none', 8) + T(102, 202, '결제하기', sb, 'on-c');
      var dev =
        R(40, 14, 124, 226, 'surface', 'ink', 18) + L(88, 24, 116, 24, 'muted', ' stroke-width="3"') + R(50, 34, 104, 186, 'paper', 'line', 4) +
        G('data-v="1-"', wire) + G('data-v="3-"', mock) +
        G('clip-path="url(#' + cur + '-clip)"', G('data-v="4-" data-tr="0:110,0|4:0,0"', pay)) +
        G('data-v="3-4" data-tr="0:150,240|3:124,204"', O(0, 0, 14, 'none', 'c4', ' class="s1-ripple"') + O(0, 0, 9, 'c4-soft', 'c4'));
      var head =
        T(cx, 36, '', 'c l b', null, ' data-tx="0:같은 화면을 점점 완성|1:① 와이어프레임|2:② 스토리보드|3:③ 목업|4:④ 프로토타입|5:정리"') +
        T(cx, 58, '', sc, 'muted', ' data-tx="0:카페 앱 메뉴 화면 하나|1:선과 상자로 배치만 (뼈대)|2:뼈대 + 설명 + 다음 화면 흐름|3:실물처럼 보이지만 멈춘 그림|4:누르면 진짜처럼 움직임|5:도구와 원칙"') +
        G('data-v="0"', T(cx, 120, '같은 화면이 4단계를 거치며', 'c') + T(cx, 140, '점점 진짜처럼 됩니다', 'c'));
      var inner = PH ?
        // 폰 배치(폭 360): 기기를 왼쪽으로 붙이고 글자를 키움. 정리 단계는 기기를 감추고 전체 폭 사용
        G('data-v="0-4"', G('transform="translate(-36,0)"', dev) +
          G('data-v="2"',
            [['① 메뉴 사진', 78, 110, 92], ['② 이름 · 가격', 134, 82, 140], ['③ 누르면 결제로', 194, 110, 198]].map(function (n) {
              return L(n[2], n[3], 140, n[1], 'muted', ' stroke-dasharray="3 3" stroke-width="1.5"') + R(140, n[1] - 14, 118, 28, 'c4-soft', 'c4', 4) + T(199, n[1] + 5, n[0], 'c b');
            }).join('') +
            A(260, 194, 282, 170, 'accent') +
            R(284, 76, 72, 140, 'surface', 'ink', 12) + R(290, 86, 60, 20, 'ok', 'none', 2) + T(320, 101, '결제', 'c b', 'on-c') + R(296, 114, 48, 6, 'line', 'none', 3) + R(296, 126, 36, 6, 'line', 'none', 3) + R(296, 186, 48, 18, 'none', 'muted', 6) +
            T(320, 234, '다음 화면', 'c', 'muted')) +
          G('data-v="3"', T(214, 214, '눌러도 반응 없음', 'c b', 'bad') + A(156, 210, 112, 206, 'bad') + T(cx, 120, '색 · 글자 · 그림이', 'c') + T(cx, 140, '실제와 같음', 'c') + T(cx, 166, '= 정적 모형', 'c b')) +
          G('data-v="4"', T(cx, 120, '버튼을 누르면', 'c') + T(cx, 140, '결제 화면으로 넘어감', 'c') + T(cx, 166, '= 동적 시뮬레이션', 'c b'))) +
        G('data-v="0-4"', head) +
        G('data-v="5"', T(180, 32, '정리: 도구와 원칙', 'c l b') +
          [['와이어프레임', '= 뼈대(레이아웃)'], ['스토리보드', '= 뼈대+설명+흐름 (최종 산출물)'], ['목업', '= 실물 같은 정적 모형'], ['프로토타입', '= 동적 효과 시뮬레이션']].map(function (r, j) {
            return O(16, 66 + j * 30, 4, 'accent', 'none') + T(26, 71 + j * 30, '<tspan class="b">' + r[0] + '</tspan> ' + r[1], '', null, ' text-anchor="start"');
          }).join('') +
          T(180, 196, 'UI 설계 원칙', 'c', 'muted') + ['직관성', '유효성', '학습성', '유연성'].map(function (s, j) {
            return G('class="s1-chip s1-done"', R(14 + j * 84, 208, 76, 30, 'surface', 'line', 15) + T(52 + j * 84, 228, s, 'c'));
          }).join(''))
      : dev + head +
        G('data-v="2"',
          [['① 메뉴 사진', 78, 146, 92], ['② 이름 · 가격', 134, 118, 140], ['③ 누르면 결제로', 194, 146, 198]].map(function (n) {
            return L(n[2], n[3], 196, n[1], 'muted', ' stroke-dasharray="3 3" stroke-width="1.5"') + R(196, n[1] - 13, 120, 26, 'c4-soft', 'c4', 4) + T(256, n[1] + 4, n[0], 'c s b');
          }).join('') +
          A(318, 194, 376, 160, 'accent') +
          R(380, 76, 84, 140, 'surface', 'ink', 12) + R(386, 88, 72, 14, 'ok', 'none', 2) + T(422, 99, '결제', 'c s b', 'on-c') + R(392, 112, 60, 6, 'line', 'none', 3) + R(392, 124, 44, 6, 'line', 'none', 3) + R(392, 186, 60, 18, 'none', 'muted', 6) +
          T(422, 232, '다음 화면', 'c s', 'muted')) +
        G('data-v="3"', T(250, 214, '눌러도 반응 없음', 'c s b', 'bad') + A(198, 210, 146, 206, 'bad') + T(340, 120, '색 · 글자 · 그림이 실제와 같음', 'c') + T(340, 140, '= 정적 모형', 'c b')) +
        G('data-v="4"', T(340, 120, '버튼을 누르면 결제 화면으로', 'c') + T(340, 140, '넘어감 = 동적 시뮬레이션', 'c b')) +
        G('data-v="5"',
          [['와이어프레임', '= 뼈대(레이아웃)'], ['스토리보드', '= 뼈대+설명+흐름 (최종 산출물)'], ['목업', '= 실물 같은 정적 모형'], ['프로토타입', '= 동적 효과 시뮬레이션']].map(function (r, j) {
            return O(190, 88 + j * 26, 4, 'accent', 'none') + T(200, 92 + j * 26, '<tspan class="b">' + r[0] + '</tspan> ' + r[1], 's');
          }).join('') +
          T(340, 200, 'UI 설계 원칙', 'c s', 'muted') + ['직관성', '유효성', '학습성', '유연성'].map(function (s, j) { return chip(232 + j * 72, 224, s, 's1-done', 64); }).join(''));
      var S = [
        '카페 앱의 메뉴 화면 하나가 4단계를 거쳐 점점 진짜처럼 됩니다.',
        '<b>와이어프레임</b>: 선과 상자로 어디에 무엇을 둘지만 그린 <b>뼈대</b>입니다.',
        '<b>스토리보드</b>: 뼈대에 콘텐츠 설명과 <b>페이지 흐름</b>(다음 화면)을 붙입니다. 최종 산출물입니다.',
        '<b>목업</b>: 실물과 똑같이 보이지만 <b>정적</b>인 모형. 눌러도 아무 일이 없습니다.',
        '<b>프로토타입</b>: 동적 효과를 넣은 시뮬레이션. 누르면 결제 화면으로 넘어갑니다.',
        '정리: 와이어프레임(뼈대) · 스토리보드(설명+흐름) · 목업(정적) · 프로토타입(동적). 원칙은 <b>직관성·유효성·학습성·유연성</b>.'
      ];
      return make(stage, PH ? 360 : 520, 244, inner, S, null, clip);
    }
  });

  /* =====================================================================
     8. 설계 기본 원리 · 아키텍처 — MVC 식당 / 파이프-필터 정수기
     ===================================================================== */
  reg('설계 기본 원리 · 아키텍처', {
    title: '식당으로 보는 MVC, 정수기로 보는 파이프-필터', speed: 2100, modes: [['mvc', 'MVC 식당'], ['pipe', '파이프-필터']],
    init: function (stage, mode) {
      begin();
      var PH = isPH(), sc = PH ? 'c m' : 'c s', sb = PH ? 'c m b' : 'c s b';
      if (mode === 'pipe') {
        var pipe = function (x1, x2) { return R(x1, 99, x2 - x1, 14, 'line', 'muted', 3); };
        var filt = function (x, a, b) {
          return R(x, 66, 80, 80, 'surface', 'ink', 10) + [0, 1, 2, 3, 4].map(function (j) { return L(x + 14 + j * 13, 76, x + 14 + j * 13, 136, 'muted', ' stroke-width="1.5"'); }).join('') +
            T(x + 40, 164, a, PH ? 'c m b' : 'c b') + T(x + 40, PH ? 184 : 181, b, sc, 'muted');
        };
        var inp =
          R(14, 54, 72, 96, 'c4-soft', 'c4', 8) + D('M22,80 q8,-6 16,0 t16,0 t16,0 t12,0', 'none', 'c4') + T(50, 172, '흙탕물', 'c b') +
          pipe(86, 150) + filt(150, '필터 1', '모래 거름') + pipe(230, 296) + filt(296, '필터 2', '냄새 거름') + pipe(376, 432) +
          D('M432,92 L446,182 H490 L504,92', 'none', 'ink', ' stroke-width="2.5"') +
          G('data-v="3-"', D('M438,130 L446,180 H490 L498,130 Z', 'c2-soft', 'none')) + T(468, 204, '깨끗한 물', 'c b') +
          G('class="s1-drop" data-tr="0:50,106|1:190,106|2:336,106|3:468,156" data-c="s1-d1@1;s1-d2@2-"', '<circle r="11" stroke="' + C('surface') + '" stroke-width="2"/>') +
          G('data-v="4"', [118, 263, 404].map(function (x) { return pill(x, 82, '파이프', 'c2', PH); }).join('') + pill(190, 50, '필터', null, PH) + pill(336, 50, '필터', null, PH) +
            R(80, 210, 360, 28, 'surface', 'line', 14) + T(260, 229, '명령1 | 명령2 | 명령3   ( | 가 파이프 )', sb));
        var S2 = [
          '<b>파이프-필터</b>는 정수기와 같습니다. 흙탕물(데이터)이 관을 따라 필터를 차례로 지납니다.',
          '첫 필터가 모래를 거릅니다. 필터는 자기 일 하나만 하고 다음으로 넘깁니다.',
          '두 번째 필터가 냄새를 거릅니다. 단계별로 조금씩 처리됩니다.',
          '깨끗한 물이 컵에 담깁니다. 데이터 스트림이 <b>단계별 처리</b>를 거쳐 결과가 됩니다.',
          '정리: 물 = 데이터 스트림, 관 = <b>파이프</b>, 거름망 = <b>필터</b>. UNIX 쉘의 <code>명령1 | 명령2</code>가 대표 예입니다.'
        ];
        return make(stage, 520, 244, inp, S2);
      }
      var chef = P(430, 206, 'c4') + D('M420,160 q-6,-14 4,-16 q6,-10 12,0 q10,2 4,16 z', 'surface', 'ink', ' stroke-width="1.5"');
      var inner =
        L(8, 226, 512, 226, 'line', ' stroke-width="2"') +
        T(90, 30, '홀', 'c b', 'muted') + T(436, 30, '주방', 'c b', 'muted') +
        // 벽 (가운데 창구)
        G('data-c="s1-blink@4"', R(346, 20, 10, 115, 'muted', 'none', 2) + R(346, 182, 10, 44, 'muted', 'none', 2)) +
        // 손님 + 테이블 + 메뉴판
        P(42, 196, 'c2') + R(18, 172, 150, 10, 'c4', 'none', 3) + L(30, 182, 30, 226, 'c4', ' stroke-width="3"') + L(156, 182, 156, 226, 'c4', ' stroke-width="3"') +
        R(78, 128, 34, 44, 'surface', 'accent', 4) + T(95, PH ? 145 : 144, '메뉴', PH ? 'c b' : 'c s b', 'accent') + L(85, 152, 105, 152, 'muted', ' stroke-width="1.5"') + L(85, 160, 101, 160, 'muted', ' stroke-width="1.5"') +
        // 주방
        chef + R(372, 172, 50, 12, 'ink', 'none', 3) + R(376, 152, 30, 20, 'muted', 'none', 4) +
        G('data-c="s1-blink@2"', D('M384,146 q-4,-6 0,-12 M396,146 q-4,-6 0,-12', 'none', 'muted')) +
        R(466, 84, 42, 120, 'c2-soft', 'c2', 6) + L(466, 124, 508, 124, 'c2') + T(487, 108, '재료', sb, 'c2') + (PH ? T(487, 221, '데이터', 'c m', 'muted') : T(487, 164, '데이터', 'c s', 'muted')) +
        // 웨이터
        G('data-tr="0:220,0|1:190,0|2:316,0|3:190,0|4:250,0"', P(0, 220, 'c3') + D('M-5,186 l5,4 l5,-4 l-5,-4z', 'surface', 'surface', ' stroke-width="1"') + L(10, 196, 20, 186, 'c3', ' stroke-width="4"') + G('data-v="1-"', pill(0, 150, '컨트롤러', 'c3', PH))) +
        // 주문 쪽지
        G('data-v="1-2" data-tr="0:120,140|1:204,166|2:362,140"', R(0, 0, 16, 20, 'surface', 'c4', 2) + L(4, 6, 12, 6, 'c4', ' stroke-width="1.5"') + L(4, 11, 12, 11, 'c4', ' stroke-width="1.5"')) +
        // 요리 접시
        G('data-v="2-" data-tr="0:392,148|2:392,148|3:138,170"', E(0, 0, 20, 4, 'surface', 'ink') + D('M-13,-2 a13,11 0 0 1 26,0 z', 'c4-soft', 'c4')) +
        G('data-v="1-"', pill(95, 112, '뷰 (View)', null, PH)) + G('data-v="2-"', pill(PH ? 434 : 436, 64, '모델 (Model)', 'c2', PH));
      var S = [
        '식당으로 보는 <b>MVC</b>. 손님이 보는 메뉴판·접시, 주문을 나르는 웨이터, 요리하는 주방이 나뉘어 있습니다.',
        '손님이 메뉴판(화면 = <b>뷰</b>)을 보고 주문합니다. 웨이터(<b>컨트롤러</b>)가 그 <b>입력</b>을 받습니다.',
        '웨이터는 주문을 주방에 넘깁니다. 주방(<b>모델</b>)은 재료(데이터)로 요리합니다.',
        '요리가 손님 앞 접시에 놓입니다. 바뀐 결과가 <b>화면에 다시 보이는</b> 셈입니다.',
        '손님은 벽 너머 주방을 볼 필요가 없습니다. 맡은 일을 나누니 <b>모듈화</b>, 안을 숨기니 <b>정보 은닉</b>입니다.',
        '정리: 메뉴판·접시 = <b>뷰</b>(화면), 웨이터 = <b>컨트롤러</b>(입력 처리), 주방·재료 = <b>모델</b>(데이터).'
      ];
      return make(stage, 520, 236, inner, S);
    }
  });

  /* =====================================================================
     9. 객체지향 — 붕어빵 틀 / 리모컨 / 동물 가족
     ===================================================================== */
  function fish() {
    return D('M-24,0 Q-10,-16 14,-8 L28,-16 L24,0 L28,16 L14,8 Q-10,16 -24,0Z', 'c4-soft', 'c4') + O(-14, -3, 2, 'ink', 'none') +
      D('M-4,-6 q5,6 0,12 M5,-6 q5,6 0,12', 'none', 'c4', ' stroke-width="1.5"');
  }
  reg('객체지향', {
    title: '붕어빵 틀, 리모컨, 동물 가족', speed: 2100,
    modes: [['oo', '클래스·캡슐화·상속'], ['ov', '오버로딩 vs 오버라이딩']],
    init: function (stage, mode) {
      begin();
      if (mode === 'ov') {
        var mono = ' style="font-family:var(--f-mono)"';
        var ovl = R(8, 30, 250, 170, 'surface', 'c2', 10) + T(133, 22, '오버로딩 (한 클래스 안)', 'c b', 'c2') + T(133, 52, 'class 계산기', 'c b', null, mono) +
          [['add(a, b)', 0], ['add(a, b, c)', 1], ['add(x, y) 실수', 2]].map(function (m, k) {
            return G('data-c="s1-hot@' + (k === 1 ? '2' : '99') + '"', R(28, 64 + k * 40, 210, 32, 'c2-soft', 'c2', 6) + T(133, 85 + k * 40, m[0], 'c b', null, mono));
          }).join('') +
          G('data-v="2-"', R(60, 206, 150, 30, 'accent-soft', 'accent', 15) + T(135, 226, 'add(1, 2, 3) 호출', 'c s b', 'accent', mono) + A(200, 206, 238, 120, 'accent'));
        var ovr = R(270, 30, 242, 170, 'surface', 'c4', 10) + T(391, 22, '오버라이딩 (부모 → 자식)', 'c b', 'c4') +
          R(300, 46, 180, 44, 'paper', 'ink', 6) + T(390, 64, '동물', 'c s b') + G('data-c="s1-dim@4-"', T(390, 82, '울기() { "..." }', 'c s', 'muted', mono)) +
          D('M390,90 l-9,14 h18 z', 'surface', 'ink') + L(390, 104, 390, 116, 'ink') +
          R(300, 116, 180, 60, 'c4-soft', 'c4', 6) + T(390, 136, '강아지', 'c s b') + G('data-c="s1-hot@4"', T(390, 160, '울기() { "멍멍" }', 'c s b', 'c4', mono)) +
          G('data-v="4-"', R(310, 206, 170, 30, 'accent-soft', 'accent', 15) + T(395, 226, '강아지.울기() → 멍멍', 'c s b', 'accent', mono)) +
          G('data-v="3-"', isPH() ? T(390, 194, '같은 모양', 'c m b', 'bad') : T(492, 140, '같은', 'c s b', 'bad') + T(492, 156, '모양', 'c s b', 'bad'));
        var inner0 = G('data-c="s1-dim@3-4"', ovl) + G('data-c="s1-dim@1-2"', ovr);
        var S0 = [
          '이름이 비슷한 두 개념, <b>오버로딩</b>과 <b>오버라이딩</b>을 나란히 봅니다.',
          '<b>오버로딩</b>: 한 클래스 안에 <b>이름은 같고 매개변수(개수·자료형)가 다른</b> 메서드를 여러 개 둡니다.',
          'add(1, 2, 3)을 부르면 매개변수가 3개인 add(a, b, c)가 골라집니다. 고르는 기준 = 매개변수.',
          '<b>오버라이딩</b>: 부모(동물)에게 물려받은 울기()를 자식(강아지)이 <b>이름·매개변수 그대로</b> 다시 만듭니다.',
          '강아지.울기()를 부르면 부모의 "..." 대신 자식이 다시 만든 <b>멍멍</b>이 실행됩니다.',
          '정리: 오버<b>로딩</b> = 한 클래스, 같은 이름·<b>다른 매개변수</b> / 오버<b>라이딩</b> = 상속, 같은 이름·<b>같은 매개변수</b>로 재정의.'
        ];
        return make(stage, 520, 244, inner0, S0);
      }
      var fills = ['팥', '슈크림', '팥'], slots = ['42,150', '89,170', '136,150'];
      var PH = isPH();
      var p1 =
        G('data-c="s1-dim@2-4"',
          R(6, 18, 166, 206, 'surface', 'line', 12) + T(89, 38, '붕어빵', 'c b') +
          R(39, 50, 100, 56, 'line', 'muted', 12) + G('transform="translate(89,78)"', D('M-24,0 Q-10,-16 14,-8 L28,-16 L24,0 L28,16 L14,8 Q-10,16 -24,0Z', 'paper', 'muted', ' stroke-dasharray="4 3"')) +
          T(89, 124, '틀 = 클래스', 'c s b', 'c4') +
          fills.map(function (f, k) {
            return G('data-v="1-" data-tr="0:89,78,0.5|1:' + slots[k] + ',0.8"', fish() + T(0, 30, f, 'c s b'));
          }).join('') +
          G('data-v="1-"', T(89, 216, '붕어빵 = 인스턴스', 'c s b', 'c4')));
      var p2 =
        G('data-v="2-" data-c="s1-dim@3-4;s1-lit@2-"',
          R(178, 18, 166, 206, 'surface', 'line', 12) + T(261, 38, '리모컨', 'c b') +
          R(194, 52, 46, 132, 'c2-soft', 'c2', 14) + O(217, 70, 7, 'bad', 'none') +
          [0, 1, 2, 3, 4, 5].map(function (j) { return O(208 + (j % 2) * 18, 96 + Math.floor(j / 2) * 22, 6, 'surface', 'c2'); }).join('') +
          G('data-c="s1-blink@2"', D('M246,64 q6,6 0,12 M252,58 q11,12 0,24', 'none', 'accent')) +
          R(262, 54, 72, 50, 'surface', 'ink', 6) + '<rect class="s1-scr" x="268" y="60" width="60" height="38" rx="3"/>' + L(298, 104, 298, 112, 'ink') + L(284, 112, 312, 112, 'ink') +
          R(256, 126, 80, 56, 'paper', 'muted', 6, ' stroke-dasharray="4 3"') + D('M266,140 h16 v14 h20 v-8 h24 M276,170 h40', 'none', 'muted', ' stroke-width="1.5"') + R(292, 150, 16, 12, 'muted', 'none', 2) +
          T(296, 196, '속은 숨김', 'c s', 'muted') + T(261, 216, '버튼만 보임 = 캡슐화', 'c s b', 'c2'));
      var p3 =
        G('data-v="3-" data-c="s1-dim@2"',
          R(350, 18, 164, 206, 'surface', 'line', 12) + T(432, 38, '동물 가족', 'c b') +
          R(388, 48, 90, 42, 'paper', 'ink', 6) + T(433, 66, '동물', 'c b') + T(433, 82, '울기()', 'c s', 'muted') +
          D('M433,90 l-9,14 h18 z', 'surface', 'ink') + L(433, 104, 433, 116, 'ink') + L(390, 116, 476, 116, 'ink') + L(390, 116, 390, 130, 'ink') + L(476, 116, 476, 130, 'ink') +
          G('transform="translate(394,154) scale(.85)"', dog('c4', 'c4-soft')) + G('transform="translate(480,154) scale(.85)"', cat('c2', 'c2-soft')) +
          T(390, 192, '강아지', 'c s b') + T(476, 192, '고양이', 'c s b') +
          G('data-v="4-" class="s1-pop" data-c="s1-go@4"', pill(390, 210, '멍멍!', 'c4')) + G('data-v="4-" class="s1-pop" data-c="s1-go@4" style="animation-delay:.25s"', pill(476, 210, '야옹!', 'c2')));
      var inner = p1 + p2 + p3 +
        G('data-v="5"', T(89, 244, '클래스 · 인스턴스', 'c s b', 'accent') + T(261, 244, '캡슐화 · 정보 은닉', 'c s b', 'accent') + T(432, 244, '상속 · 다형성', 'c s b', 'accent'));
      var S = [
        '<b>붕어빵 틀</b>이 하나 있습니다. 어떤 모양·속을 가질지 정해 둔 설계도, 즉 <b>클래스</b>입니다.',
        '틀로 찍어 낸 붕어빵 하나하나가 <b>인스턴스</b>(객체)입니다. 모양은 같고 속(속성 값)은 각자 다릅니다.',
        '리모컨은 버튼만 보이고 회로는 안에 숨겨져 있습니다. 묶고 숨기기 = <b>캡슐화·정보 은닉</b>. 버튼 누르기 = <b>메시지</b>.',
        '강아지와 고양이는 동물의 "울기()"를 물려받습니다 = <b>상속</b>.',
        '같은 "울어!" 메시지에 강아지는 멍멍, 고양이는 야옹. 같은 명령, 다른 동작 = <b>다형성</b> (물려받은 것을 재정의 = <b>오버라이딩</b>).',
        '정리: 틀=클래스, 붕어빵=인스턴스, 리모컨=캡슐화, 동물 가족=상속·다형성. 같은 이름에 매개변수만 다르면 <b>오버로딩</b>입니다.'
      ];
      if (PH) {
        // 폰: 세 칸을 한 번에 하나씩 크게 (폭 240). 정리 단계는 세 줄 요약
        var sm = [['붕어빵 틀 · 붕어빵', '클래스 · 인스턴스'], ['리모컨', '캡슐화 · 정보 은닉'], ['동물 가족', '상속 · 다형성']];
        return make(stage, 240, 232,
          G('data-v="0-1"', G('transform="translate(31,0)"', p1)) + G('data-v="2"', G('transform="translate(-141,0)"', p2)) +
          G('data-v="3-4"', G('transform="translate(-312,0)"', p3)) +
          G('data-v="5"', T(120, 30, '정리', 'c l b') + sm.map(function (r, k) {
            return R(20, 46 + k * 60, 200, 52, 'surface', 'line', 8) + T(120, 67 + k * 60, r[0], 'c b') + T(120, 87 + k * 60, r[1], 'c b', 'accent');
          }).join('')), S);
      }
      return make(stage, 520, 252, inner, S);
    }
  });

  /* =====================================================================
     10. 객체지향 설계 원칙 SOLID — 생활 도구 다섯 가지
     ===================================================================== */
  reg('객체지향 설계 원칙 SOLID', {
    title: 'SOLID 다섯 원칙을 생활 도구로', speed: 2300,
    init: function (stage) {
      begin();
      var cards = [['S', '단일 책임'], ['O', '개방-폐쇄'], ['L', '리스코프 치환'], ['I', '인터페이스 분리'], ['D', '의존 역전']];
      var PH = isPH(), two = [['단일', '책임'], ['개방-', '폐쇄'], ['리스코프', '치환'], ['인터페이스', '분리'], ['의존', '역전']];
      var top = cards.map(function (c, k) {
        var x = 12 + k * 100;
        // 폰: 이름을 두 줄로 나눠 글자를 키움 (카드가 24 더 길어짐)
        if (PH) return G('class="s1-chip" data-c="s1-on@' + (k + 1) + ';s1-done@6"', R(x, 6, 92, 74, 'surface', 'line', 8) + T(x + 46, 29, c[0], 'c xl b') + T(x + 46, 51, two[k][0], 'c m') + T(x + 46, 70, two[k][1], 'c m'));
        return G('class="s1-chip" data-c="s1-on@' + (k + 1) + ';s1-done@6"', R(x, 8, 92, 48, 'surface', 'line', 8) + T(x + 46, 32, c[0], 'c xl b') + T(x + 46, 50, c[1], 'c s', null, c[1].length > 6 ? ' style="font-size:10.5px"' : ''));
      }).join('');
      var plug = function (col) { return L(0, -18, 0, -50, 'ink', ' stroke-width="2.5"') + R(-12, -18, 24, 22, col + '-soft', col, 5) + R(-7, 4, 3, 8, 'ink', 'none', 1) + R(4, 4, 3, 8, 'ink', 'none', 1); };
      var socket = function (x, y) { return O(x, y, 14, 'paper', 'ink') + O(x - 5, y, 2.5, 'ink', 'none') + O(x + 5, y, 2.5, 'ink', 'none'); };
      var lamp = function (x, y) { return R(x - 22, y, 44, 8, 'ink', 'none', 3) + L(x, y, x, y - 50, 'ink', ' stroke-width="3"') + D('M' + (x - 22) + ',' + (y - 50) + ' l10,-26 h24 l10,26 z', 'c4-soft', 'c4'); };
      var g1 = G('data-v="1"',
        noMark(30, 82) + T(46, 87, '만능칼 하나에 다 넣기', 's b', null, ' text-anchor="start"') +
        [-15, -45, -75, -105].map(function (a, j) { return D('M95,160 l64,-4 l4,4 l-68,4z', ['muted', 'c2', 'c4', 'ok'][j] + (j ? '-soft' : ''), 'ink', ' transform="rotate(' + a + ',95,160)"'); }).join('') +
        R(70, 152, 130, 26, 'bad-soft', 'bad', 13) + T(135, 200, '하나 고치려면 전부 손댐', 'c s', 'muted') +
        okMark(290, 82) + T(306, 87, '도구 하나 = 일 하나', 's b', null, ' text-anchor="start"') +
        D('M300,170 l40,-46 l8,6 l-34,46z', 'c2-soft', 'c2') + R(296, 168, 14, 30, 'c2', 'none', 4) + T(310, 222, '칼', 'c s b') +
        O(378, 182, 8, 'none', 'c4', ' stroke-width="3"') + O(398, 182, 8, 'none', 'c4', ' stroke-width="3"') + L(382, 176, 410, 120, 'ink', ' stroke-width="3"') + L(394, 176, 366, 120, 'ink', ' stroke-width="3"') + T(388, 222, '가위', 'c s b') +
        R(452, 160, 16, 38, 'ok', 'none', 5) + L(460, 160, 460, 116, 'ink', ' stroke-width="4"') + T(460, 222, '드라이버', 'c s b'));
      var g2 = G('data-v="2"',
        noMark(30, 82) + T(46, 87, '기기 늘 때마다 벽을 뜯기', 's b', null, ' text-anchor="start"') +
        R(40, 104, 150, 100, 'line', 'muted', 4) + R(80, 124, 70, 60, 'paper', 'bad', 4, ' stroke-dasharray="4 3"') +
        D('M88,140 l10,8 l-8,8 l10,8 l-8,8 M120,134 l-8,10 l10,8 l-8,10 l10,10', 'none', 'bad', ' stroke-width="2.5"') +
        okMark(290, 82) + T(306, 87, '멀티탭에 꽂기만', 's b', null, ' text-anchor="start"') +
        R(300, 176, 190, 40, 'surface', 'ink', 12) + socket(336, 196) + socket(392, 196) + socket(448, 196) +
        G('transform="translate(336,192)"', plug('c2')) + G('transform="translate(392,192)"', plug('c2')) +
        G('data-tr="0:500,100|2:448,192"', plug('accent')) +
        T(394, 234, '본체는 그대로 (변경 X)', 'c s', 'muted') + T(448, 112, '새 기기 (확장 O)', 'c s b', 'accent'));
      var g3 = G('data-v="3" data-c="s1-go@3"',
        T(110, 88, '부모 자리: AA 건전지', 'c s b') + R(60, 104, 90, 32, 'c4-soft', 'c4', 8) + R(150, 113, 8, 14, 'c4', 'none', 2) + T(105, 125, 'AA', 'c b', 'c4') +
        T(110, 162, '자식: 충전식 AA', 'c s b', 'ok') +
        G('data-tr="0:60,172|3:336,104"', R(0, 0, 90, 32, 'ok-soft', 'ok', 8) + R(90, 9, 8, 14, 'ok', 'none', 2) + T(45, 21, '충전 AA', 'c s b', 'ok')) +
        R(326, 96, 112, 48, 'none', 'muted', 6, ' stroke-dasharray="4 3"') +
        R(300, 140, 170, 44, 'c2-soft', 'c2', 14) + T(385, 168, '장난감 자동차', 'c s b', 'c2') +
        [330, 440].map(function (x) { return G('class="s1-spin" style="transform-origin:' + x + 'px 196px"', O(x, 196, 14, 'surface', 'ink') + L(x - 10, 196, x + 10, 196, 'ink') + L(x, 186, x, 206, 'ink')); }).join('') +
        T(385, 88, '부모 자리에 끼워도 잘 달림', 'c s b', 'ok'));
      var g4 = G('data-v="4"',
        noMark(30, 82) + T(46, 87, '버튼 40개 리모컨', 's b', null, ' text-anchor="start"') +
        R(60, 100, 66, 130, 'surface', 'ink', 12) +
        (function () { var s = ''; for (var r = 0; r < 8; r++) for (var c = 0; c < 4; c++) s += R(68 + c * 14, 108 + r * 14, 9, 9, 'line', 'none', 3); return s; })() +
        P(180, 230, 'muted') + R(196, 140, 34, 30, 'paper', 'bad', 12) + T(213, 162, '?', 'c l b', 'bad') +
        okMark(290, 82) + T(306, 87, '필요한 버튼만', 's b', null, ' text-anchor="start"') +
        R(320, 110, 46, 104, 'surface', 'ink', 12) + O(343, 130, 8, 'bad', 'none') + O(343, 156, 8, 'c2', 'none') + O(343, 182, 8, 'c2', 'none') +
        T(380, 134, '전원', 's', null, ' text-anchor="start"') + T(380, 160, '채널', 's', null, ' text-anchor="start"') + T(380, 186, '소리', 's', null, ' text-anchor="start"') +
        P(450, 230, 'ok') + okMark(470, 150));
      var g5 = G('data-v="5"',
        noMark(30, 82) + T(46, 87, '벽 속 전선에 바로 연결', 's b', null, ' text-anchor="start"') +
        R(40, 100, 34, 130, 'line', 'muted', 4) + D('M74,180 q30,30 60,10', 'none', 'bad', ' stroke-width="3"') + O(74, 180, 5, 'bad', 'none') + lamp(150, 222) +
        okMark(290, 82) + T(306, 87, '콘센트 규격에 꽂기', 's b', null, ' text-anchor="start"') +
        R(296, 100, 40, 130, 'line', 'muted', 4) + R(310, 132, 34, 50, 'surface', 'ink', 8) + O(320, 150, 2.5, 'ink', 'none') + O(334, 150, 2.5, 'ink', 'none') +
        D('M344,150 q30,0 46,40', 'none', 'ink', ' stroke-width="2.5"') + lamp(400, 222) +
        D('M344,160 q40,10 70,-30', 'none', 'ink', ' stroke-width="2.5"') + O(450, 118, 20, 'c2-soft', 'c2') + D('M450,118 l0,-16 M450,118 l14,8 M450,118 l-14,8', 'none', 'c2', ' stroke-width="3"') + L(450, 138, 450, 222, 'c2', ' stroke-width="3"') +
        (PH ? T(402, 246, '전등도 선풍기도 같은 규격', 'c m', 'muted') : T(420, 244, '전등도 선풍기도 같은 규격', 'c s', 'muted')));
      var sum = G('data-v="6"',
        [['전용 도구', '책임 하나'], ['멀티탭', '확장 O 변경 X'], ['충전식 AA', '부모 자리 대체'], ['간단 리모컨', '안 쓰는 것 분리'], ['콘센트', '추상에 의존']].map(function (r, k) {
          var x = 58 + k * 100;
          if (PH) {
            var w2 = [['책임 하나'], ['확장 O', '변경 X'], ['부모 자리', '대체'], ['안 쓰는 것', '분리'], ['추상에', '의존']][k];
            return R(x - 47, 66, 94, 84, 'surface', 'line', 8) + T(x, 90, r[0], 'c m b', 'accent') + w2.map(function (t, q) { return T(x, 114 + q * 20, t, 'c m'); }).join('');
          }
          return R(x - 44, 72, 88, 64, 'surface', 'line', 8) + T(x, 98, r[0], 'c s b', 'accent') + T(x, 120, r[1], 'c s', null, r[1].length > 6 ? ' style="font-size:10.5px"' : '');
        }).join('') +
        T(260, 176, 'SOLID = 바꾸기 쉽고 튼튼한', 'c b') + T(260, 198, '객체지향 설계 다섯 원칙', 'c b'));
      var S = [
        '좋은 객체지향 설계 다섯 원칙의 첫 글자를 모으면 <b>SOLID</b>. 하나씩 생활 도구로 봅니다.',
        '<b>SRP 단일 책임</b>: 클래스 하나는 책임 하나만. 만능칼보다 전용 도구가 고치기 쉽습니다.',
        '<b>OCP 개방-폐쇄</b>: 새 기기는 멀티탭에 꽂아 <b>확장</b>하고, 멀티탭 본체는 <b>고치지 않습니다</b>.',
        '<b>LSP 리스코프 치환</b>: 자식은 부모 자리를 대신할 수 있어야. AA 자리에 충전식 AA를 넣어도 잘 달립니다.',
        '<b>ISP 인터페이스 분리</b>: 안 쓰는 버튼(인터페이스)에 의존하지 않도록 필요한 것만 나눠 줍니다.',
        '<b>DIP 의존 역전</b>: 구체(벽 속 전선)가 아니라 <b>추상</b>(콘센트 규격)에 의존합니다.',
        '정리: S 책임 하나, O 확장 열림·변경 닫힘, L 자식이 부모 대체, I 인터페이스 쪼개기, D 추상에 의존.'
      ];
      if (PH) return make(stage, 520, 278, top + G('transform="translate(0,24)"', g1 + g2 + g3 + g4 + g5 + sum), S);
      return make(stage, 520, 252, top + g1 + g2 + g3 + g4 + g5 + sum, S);
    }
  });

  /* =====================================================================
     11. 결합도 · 응집도 — 두 상자 사이의 끈 / 공구함
     ===================================================================== */
  function meter(names, cols, y, x0, w, last) {
    return names.map(function (n, k) {
      return G('class="s1-seg" data-c="s1-on@' + k + (k === 0 && last ? ',' + last : '') + '"', R(x0 + k * w, y, w - 4, 24, cols[k], 'none', 5) + T(x0 + k * w + (w - 4) / 2, y + 16, n, 'c s'));
    }).join('');
  }
  reg('결합도 · 응집도', {
    title: '끈으로 보는 결합도, 공구함으로 보는 응집도', speed: 2200, modes: [['cp', '결합도'], ['ch', '응집도']],
    init: function (stage, mode) {
      begin();
      if (mode === 'ch') {
        var N = ['기능', '순차', '교환', '절차', '시간', '논리', '우연'];
        var cc = ['ok-soft', 'ok-soft', 'c2-soft', 'c2-soft', 'c4-soft', 'bad-soft', 'bad-soft'];
        var row = function (items, y, arrows) {
          var w = 100, x0 = 170 - (items.length * w) / 2 + w / 2;
          return items.map(function (s, j) { return chip(x0 + j * w, y, s, '', 82) + (arrows && j < items.length - 1 ? A(x0 + j * w + 42, y, x0 + j * w + 58, y, 'ink') : ''); }).join('');
        };
        var lv = [
          // 기능: 모든 부품이 목적 하나(가운데)를 향함
          [O(170, 142, 24, 'ok-soft', 'ok') + T(170, 139, '목적', 'c s b', 'ok') + T(170, 153, '1개', 'c s b', 'ok') +
            chip(72, 112, '입력 검사', '', 84) + chip(268, 112, '세금 계산', '', 84) + chip(170, 100 - 6, '급여 출력', '', 84) +
            A(112, 118, 148, 134, 'ok') + A(228, 118, 192, 134, 'ok') + A(170, 106, 170, 117, 'ok'), '전부 "급여 계산" 한 목적만'],
          // 순차: 앞 칸의 결과(토큰)가 다음 칸 입력으로 넘어감
          [row(['원두 갈기', '커피 내리기', '컵에 붓기'], 130, true) + G('class="s1-tok"', O(70, 108, 8, 'c4', 'c4')), '앞의 출력(●)이 다음 입력'],
          [chip(170, 108, '주문서', 's1-done', 84) + chip(105, 152, '영수증 출력', '', 90) + chip(235, 152, '재고 줄이기', '', 90) + A(160, 121, 122, 139, 'ink') + A(180, 121, 218, 139, 'ink'), '같은 자료를 함께 씀'],
          // 절차: 번호(순서)만 있고 넘겨주는 자료는 없음
          [row(['씻기', '옷 입기', '문 잠그기'], 130, true) + [70, 170, 270].map(function (x, j) { return O(x - 34, 108, 10, 'c2', 'c2') + T(x - 34, 112, String(j + 1), 'c s b', 'surface'); }).join(''), '번호(순서)만, 넘겨주는 자료 없음'],
          [O(60, 132, 16, 'surface', 'ink') + L(60, 132, 60, 122, 'ink') + L(60, 132, 67, 136, 'ink') + chip(140, 112, '알람 끄기', '', 84) + chip(250, 112, '커피 머신 켜기', '', 104) + chip(190, 152, '뉴스 틀기', '', 84), '아침 7시에 한꺼번에 (초기화)'],
          // 논리: 비슷한 것 여럿 중 스위치(플래그)로 하나만 골라 실행
          [row(['프린트 출력', '화면 출력', '스피커 출력'], 140).replace(/<g class="s1-chip /g, '<g class="s1-lg s1-chip ') +
            O(170, 102, 6, 'ink', 'ink') + G('class="s1-lever"', L(170, 102, 170, 124, 'ink', ' stroke-width="3"')) + T(250, 106, '플래그로 하나만', 'c s b', 'c2'), '비슷한 것 중 스위치로 하나만 골라 씀'],
          [chip(80, 116, '건전지', '', 70).replace('<g ', '<g transform="rotate(-8,80,116)" ') + chip(170, 108, '영수증', '', 70).replace('<g ', '<g transform="rotate(6,170,108)" ') +
            chip(258, 120, '사탕', '', 60).replace('<g ', '<g transform="rotate(-5,258,120)" ') + chip(120, 156, '열쇠', '', 60).replace('<g ', '<g transform="rotate(7,120,156)" ') +
            chip(222, 160, '고무줄', '', 70).replace('<g ', '<g transform="rotate(-10,222,160)" '), '아무 관련 없음 (잡동사니)']
        ];
        var verdict = ['가장 강함 · 최고', '강함', '조금 강함', '중간', '조금 약함', '약함', '가장 약함 · 최악'];
        var box = null;
        if (isPH()) {
          // 폰 배치(폭 340): 설명 칸을 상자 아래로, 눈금 막대를 좁게
          box =
            D('M30,80 L48,60 H292 L310,80 Z', 'c4-soft', 'c4') + D('M140,60 v-14 h60 v14', 'none', 'c4', ' stroke-width="4"') +
            R(20, 80, 300, 118, 'c4-soft', 'c4', 10) + R(30, 90, 280, 98, 'paper', 'none', 6) + T(170, 75, '모듈 상자', 'c b', 'c4') +
            lv.map(function (l, k) {
              return G('data-v="' + k + '" data-c="s1-go@' + k + '"', G('class="s1-pop"', l[0]) + T(170, 182, l[1], 'c', 'muted'));
            }).join('') +
            G('data-v="7"', T(170, 130, '상자 하나 = 일 하나', 'c l b', 'ok') + T(170, 156, '응집도는 높게!', 'c b')) +
            R(20, 206, 300, 64, 'surface', 'line', 12) +
            T(95, 248, '', 'c xl b', null, ' data-tx="' + N.map(function (n, k) { return k + ':' + n; }).join('|') + '|7:응집도"') +
            T(232, 232, '', 'c b', null, ' data-tx="' + N.map(function (n, k) { return k + ':' + (k === 2 ? '(통신) 응집도' : '응집도'); }).join('|') + '|7:강할수록 좋음"') +
            T(232, 256, '', 'c', 'muted', ' data-tx="' + verdict.map(function (n, k) { return k + ':' + n; }).join('|') + '|7:결합도는 낮게"') +
            meter(N, cc, 290, 20, 43, 7).replace(/class="c s"/g, 'class="c"') +
            T(20, 332, '← 강함 (좋음)', '', 'ok', ' text-anchor="start"') + T(318, 332, '약함 (나쁨) →', 'e', 'bad') +
            G('data-tr="' + N.map(function (n, k) { return k + ':' + (20 + k * 43 + 19.5) + ',0'; }).join('|') + '|7:39.5,0"', D('M0,287 l-6,-9 h12 z', 'ink', 'none'));
        }
        var inner =
          D('M30,80 L48,60 H292 L310,80 Z', 'c4-soft', 'c4') + D('M140,60 v-14 h60 v14', 'none', 'c4', ' stroke-width="4"') +
          R(20, 80, 300, 118, 'c4-soft', 'c4', 10) + R(30, 90, 280, 98, 'paper', 'none', 6) + T(170, 74, '모듈 상자', 'c s b', 'c4') +
          lv.map(function (l, k) {
            return G('data-v="' + k + '" data-c="s1-go@' + k + '"', G('class="s1-pop"', l[0]) + T(170, 182, l[1], 'c s', 'muted'));
          }).join('') +
          G('data-v="7"', T(170, 130, '상자 하나 = 일 하나', 'c l b', 'ok') + T(170, 156, '응집도는 높게!', 'c b')) +
          R(336, 60, 176, 138, 'surface', 'line', 12) +
          T(424, 104, '', 'c xl b', null, ' data-tx="' + N.map(function (n, k) { return k + ':' + n; }).join('|') + '|7:응집도"') +
          T(424, 130, '', 'c b', null, ' data-tx="' + N.map(function (n, k) { return k + ':' + (k === 2 ? '(통신) 응집도' : '응집도'); }).join('|') + '|7:강할수록 좋음"') +
          T(424, 162, '', 'c s', 'muted', ' data-tx="' + verdict.map(function (n, k) { return k + ':' + n; }).join('|') + '|7:결합도는 낮게"') +
          meter(N, cc, 212, 16, 70, 7) +
          T(16, 252, '← 강함 (좋음)', 's', 'ok', ' text-anchor="start"') + T(502, 252, '약함 (나쁨) →', 'e s', 'bad') +
          G('data-tr="' + N.map(function (n, k) { return k + ':' + (16 + k * 70 + 33) + ',0'; }).join('|') + '|7:49,0"', D('M0,208 l-6,-9 h12 z', 'ink', 'none'));
        var S2 = [
          '상자(모듈) 안에 무엇을 모았는지 봅니다. <b>기능 응집도</b>: 모든 요소가 <b>한 목적</b>(급여 계산)만 위해 모였습니다. 가장 좋습니다.',
          '<b>순차</b>: 한 활동의 <b>출력(●)이 다음 입력</b>으로 넘어갑니다. 원두 → 커피 → 컵.',
          '<b>교환(통신)</b>: 같은 입력·출력(주문서)을 쓰는 일끼리 모았습니다.',
          '<b>절차</b>: 정해진 <b>순서(번호)</b>대로 수행하는 일을 모았습니다. 순차와 달리 서로 넘겨주는 자료는 없습니다.',
          '<b>시간</b>: 같은 시기에 처리하는 일을 모았습니다 (아침에, 초기화 때).',
          '<b>논리</b>: 성격이 비슷한 일(출력 3가지)을 모아 두고, 스위치(플래그)로 <b>그중 하나만</b> 골라 실행합니다.',
          '<b>우연</b>: 아무 관련 없는 잡동사니 서랍. 가장 나쁩니다.',
          '정리: 응집도 <b>기능 &gt; 순차 &gt; 교환 &gt; 절차 &gt; 시간 &gt; 논리 &gt; 우연</b>. 응집도는 높게, 결합도는 낮게.'
        ];
        return box ? make(stage, 340, '0 38 340 304', box, S2) : make(stage, 520, 258, inner, S2);
      }
      var NC = ['자료', '스탬프', '제어', '외부', '공통', '내용'];
      var cc2 = ['ok-soft', 'ok-soft', 'c4-soft', 'c4-soft', 'bad-soft', 'bad-soft'];
      var inner2 = G('transform="translate(20,0)"',
        R(330, 50, 120, 110, 'c4-soft', 'c4', 12) + T(390, 72, '모듈 B', 'c b') +
        G('data-c="s1-blink@5"', R(350, 92, 22, 18, 'surface', 'c4', 3) + R(380, 118, 22, 18, 'surface', 'c4', 3) + R(410, 94, 22, 18, 'surface', 'c4', 3)) + T(390, 152, '내부 값', 'c s', 'muted') +
        // 0 자료
        G('data-v="0" data-c="s1-go@0"', L(150, 105, 330, 105, 'ink', ' stroke-width="1.5"') + G('class="s1-ride"', R(160, 93, 34, 24, 'ok-soft', 'ok', 12) + T(177, 110, '3', 'c b', 'ok')) + T(240, 140, '값 하나만 실 한 가닥으로', 'c s', 'muted')) +
        // 1 스탬프
        G('data-v="1" data-c="s1-go@1"', L(150, 105, 330, 105, 'ink', ' stroke-width="3"') +
          G('class="s1-ride"', R(158, 90, 40, 30, 'ok-soft', 'ok', 4) + L(158, 100, 198, 100, 'ok', ' stroke-width="1.5"') + L(158, 110, 198, 110, 'ok', ' stroke-width="1.5"') + L(171, 90, 171, 120, 'ok', ' stroke-width="1.5"') + L(185, 90, 185, 120, 'ok', ' stroke-width="1.5"')) +
          T(240, 140, '배열·레코드를 통째로', 'c s', 'muted')) +
        // 2 제어
        G('data-v="2" data-c="s1-go@2"', L(150, 105, 330, 105, 'ink', ' stroke-width="3"') +
          G('class="s1-ride"', L(170, 118, 170, 84, 'ink', ' stroke-width="2.5"') + D('M170,84 l24,8 l-24,8z', 'c4', 'c4')) +
          T(240, 140, '깃발(플래그)로 B의 할 일을 정함', 'c s', 'muted')) +
        // 3 외부
        G('data-v="3"', R(200, 8, 80, 30, 'paper', 'ink', 8) + T(240, 28, '외부 변수', 'c s b') +
          A(120, 50, 198, 30, 'c4', ' stroke-dasharray="5 4"') + A(360, 50, 282, 30, 'c4', ' stroke-dasharray="5 4"') +
          (isPH() ? T(240, 110, '바깥에 선언된', 'c m', 'muted') + T(240, 132, '변수를 함께 참조', 'c m', 'muted') : T(240, 112, '바깥에 선언된', 'c s', 'muted') + T(240, 128, '변수를 함께 참조', 'c s', 'muted'))) +
        // 4 공통
        G('data-v="4"', R(188, 74, 104, 62, 'surface', 'ink', 6) + T(240, 98, '전역 변수', 'c b') + D('M202,114 q10,-8 20,0 t20,0 t20,0 t16,0', 'none', 'muted') +
          R(205, 168, 70, 32, 'paper', 'muted', 6) + T(240, 189, '모듈 C', 'c s b') +
          L(150, 95, 188, 95, 'bad', ' stroke-width="3"') + L(150, 115, 188, 115, 'bad', ' stroke-width="3"') + L(292, 95, 330, 95, 'bad', ' stroke-width="3"') + L(292, 115, 330, 115, 'bad', ' stroke-width="3"') +
          L(240, 136, 240, 168, 'bad', ' stroke-width="3"')) +
        // 5 내용 (팔이 B 안으로)
        G('data-v="5" data-tr="0:-170,0|5:0,0"', R(140, 98, 238, 16, 'c4-soft', 'bad', 8) + O(386, 106, 12, 'c4-soft', 'bad') + L(380, 96, 388, 90, 'bad', ' stroke-width="3"') + L(390, 98, 398, 94, 'bad', ' stroke-width="3"')) +
        R(30, 50, 120, 110, 'c2-soft', 'c2', 12) + T(90, 72, '모듈 A', 'c b') + R(52, 92, 22, 18, 'surface', 'c2', 3) + R(84, 116, 22, 18, 'surface', 'c2', 3) +
        G('data-v="6"', R(70, 160, 340, 34, 'surface', 'line', 12) + T(240, 182, '결합도는 낮게! (끈은 가늘게)', 'c b', 'ok')) +
        meter(NC, cc2, 214, 30, 70, 6) +
        T(30, isPH() ? 253 : 252, '← 약함 (좋음)', isPH() ? 'm' : 's', 'ok', ' text-anchor="start"') + T(446, isPH() ? 253 : 252, '강함 (나쁨) →', isPH() ? 'e m' : 'e s', 'bad') +
        G('data-tr="' + NC.map(function (n, k) { return k + ':' + (30 + k * 70 + 33) + ',0'; }).join('|') + '|6:63,0"', D('M0,210 l-6,-9 h12 z', 'ink', 'none')));
      var S = [
        '두 상자(모듈)가 얼마나 단단히 묶였나 = <b>결합도</b>. <b>자료</b> 결합도: 값 하나만 실 한 가닥으로 건넵니다. 가장 좋습니다.',
        '<b>스탬프</b>: 배열·레코드 같은 <b>자료구조</b>를 통째로 건넵니다.',
        '<b>제어</b>: 깃발(<b>플래그</b>) 같은 제어 신호를 보내 B가 무엇을 할지 A가 정합니다.',
        '<b>외부</b>: 바깥에 선언된 변수를 둘이 함께 참조합니다.',
        '<b>공통</b>: 여럿이 같은 <b>전역 변수</b>를 공유합니다. 하나 바꾸면 모두 흔들립니다.',
        '<b>내용</b>: A가 B 안으로 손을 넣어 <b>내부를 직접</b> 건드립니다. 가장 나쁩니다.',
        '정리: 결합도 <b>자료 &lt; 스탬프 &lt; 제어 &lt; 외부 &lt; 공통 &lt; 내용</b>. 왼쪽일수록 좋습니다. 결합도는 낮게, 응집도는 높게.'
      ];
      return make(stage, 520, isPH() ? 264 : 258, inner2, S);
    }
  });

  /* =====================================================================
     12. GoF 디자인 패턴 — 생활 속 다섯 장면
     ===================================================================== */
  reg('GoF 디자인 패턴', {
    title: '생활 속 디자인 패턴 다섯 장면', speed: 2100,
    modes: [['cls', '23개 나눠 담기'], ['sg', '싱글톤'], ['ad', '어댑터'], ['fc', '퍼사드'], ['ob', '옵저버'], ['dc', '데코레이터']],
    init: function (stage, mode) {
      begin();
      var PH = isPH(), PF = PH ? 16.5 : false;
      if (mode === 'cls') {
        var GP = [['생성', 'c4', ['싱글톤', '빌더', '프로토타입', '추상 팩토리', '팩토리 메서드']],
          ['구조', 'c2', ['어댑터', '브리지', '컴포지트', '데코레이터', '퍼사드', '플라이웨이트', '프록시']],
          ['행위', 'accent', ['옵저버', '전략', '템플릿 메서드', '커맨드', '반복자', '상태', '방문자', '중재자', '메멘토', '책임 연쇄', '인터프리터']]];
        var BY = [22, 92, 162], all = [];
        GP.forEach(function (g, gi) { g[2].forEach(function (n, j) { all.push([n, gi, j]); }); });
        // 처음엔 섞어서 늘어놓음 (고정된 섞기 순서)
        var mix = [7, 19, 2, 13, 22, 9, 0, 16, 4, 11, 20, 6, 14, 1, 18, 10, 3, 21, 8, 15, 5, 12, 17];
        var inner = GP.map(function (g, gi) {
          var h = gi === 2 ? 90 : 60;
          return G('data-c="s1-dim@0"', R(4, BY[gi] - 4, 512, h, g[1] + '-soft', g[1], 10) + T(12, BY[gi] + 12, g[0] + ' ' + g[2].length + '개', 's b', g[1], ' text-anchor="start"'));
        }).join('') + all.map(function (c, k) {
          var p = mix.indexOf(k), hx = 8 + (p % 7) * 73, hy = 20 + Math.floor(p / 7) * 52;
          var col = c[2] % 7, row = Math.floor(c[2] / 7), bx = 8 + col * 73, by = BY[c[1]] + 22 + row * 32;
          var nm = c[0].length > 5 ? c[0].split(' ') : [c[0]];
          var tx = nm.length > 1 ? T(34, 11, nm[0], 'c s') + T(34, 24, nm[1], 'c s') : T(34, 18, c[0], 'c s');
          return G('class="s1-card" data-tr="0:' + hx + ',' + hy + '|' + (c[1] + 1) + ':' + bx + ',' + by + '"', R(0, 0, 68, 28, 'surface', GP[c[1]][1], 5) + tx);
        }).join('');
        if (PH) {
          // 폰 배치(폭 360): 4열 카드, 상자도 4열 높이에 맞춤
          var Y0 = [4, 104, 204], HH = [94, 94, 130];
          inner = GP.map(function (g, gi) {
            return G('data-c="s1-dim@0"', R(4, Y0[gi], 352, HH[gi], g[1] + '-soft', g[1], 10) + T(12, Y0[gi] + 17, g[0] + ' ' + g[2].length + '개', 'b', g[1], ' text-anchor="start"'));
          }).join('') + all.map(function (c, k) {
            var p = mix.indexOf(k), hx = 6 + (p % 4) * 88, hy = 24 + Math.floor(p / 4) * 42;
            var bx = 10 + (c[2] % 4) * 86, by = Y0[c[1]] + 24 + Math.floor(c[2] / 4) * 34;
            var nm = c[0].length > 5 ? c[0].split(' ') : [c[0]];
            var tx = nm.length > 1 ? T(41, 13, nm[0], 'c', null, ' style="font-size:12.5px"') + T(41, 27, nm[1], 'c', null, ' style="font-size:12.5px"') : T(41, 20, c[0], 'c');
            return G('class="s1-card" data-tr="0:' + hx + ',' + hy + '|' + (c[1] + 1) + ':' + bx + ',' + by + '"', R(0, 0, 82, 31, 'surface', GP[c[1]][1], 5) + tx);
          }).join('');
        }
        var S = [
          'GoF 23개 패턴이 섞여 있습니다. 무엇을 다루느냐로 세 상자에 나눠 담습니다.',
          '<b>생성</b> 5개: 객체를 <b>만드는</b> 방법. 싱글톤·빌더·프로토타입·추상 팩토리·팩토리 메서드.',
          '<b>구조</b> 7개: 클래스·객체를 <b>조합</b>해 더 큰 구조로. 어댑터·브리지·컴포지트·데코레이터·퍼사드·플라이웨이트·프록시.',
          '<b>행위</b> 11개: 객체끼리 <b>책임을 나누고 소통</b>하는 방법. 옵저버·전략·템플릿 메서드·커맨드·반복자 등.',
          '정리: 생성 5 · 구조 7 · 행위 11 = 23. 헷갈리는 것: 프로토타입은 <b>생성</b>, 브리지·프록시는 <b>구조</b>, 반복자·중재자는 <b>행위</b>.'
        ];
        return PH ? make(stage, 360, 338, inner, S) : make(stage, 520, 258, inner, S);
      }
      var badge = function (s, x) {
        x = x || 456;
        if (PH) return R(x - 56, 6, 112, 28, 'accent-soft', 'accent', 14) + T(x, 26, s, 'c m b', 'accent');
        return R(424, 8, 88, 24, 'accent-soft', 'accent', 12) + T(468, 25, s, 'c s b', 'accent');
      };
      var inner, S;
      if (mode === 'ad') {
        var plugG = R(-18, -20, 36, 40, 'c2-soft', 'c2', 6) + R(18, -11, 16, 5, 'ink', 'none', 1) + R(18, 6, 16, 5, 'ink', 'none', 1);
        var adG = R(-16, -18, 32, 36, 'ok-soft', 'ok', 8) + R(-14, -11, 8, 4, 'ink', 'none', 1) + R(-14, 7, 8, 4, 'ink', 'none', 1) + L(16, -8, 26, -8, 'ink', ' stroke-width="4"') + L(16, 8, 26, 8, 'ink', ' stroke-width="4"');
        inner = badge('구조 패턴') +
          R(38, 204, 64, 10, 'ink', 'none', 3) + D('M70,204 L70,124 L104,96', 'none', 'ink', ' stroke-width="3"') + D('M92,80 L136,94 L118,120 Z', 'c4-soft', 'c4') +
          G('data-v="2-"', G('class="s1-blink"', D('M116,128 l8,16 M128,120 l16,8 M104,132 l0,18', 'none', 'c4', ' stroke-width="2.5"'))) +
          D('M100,210 Q150,224 170,150', 'none', 'ink', ' stroke-width="2.5"') +
          R(440, 50, 76, 170, 'line', 'muted', 6) + O(450, 135, 30, 'surface', 'ink') + O(450, 126, 4.5, 'ink', 'none') + O(450, 144, 4.5, 'ink', 'none') +
          T(478, 238, '우리 콘센트', 'c s', 'muted') +
          G('data-tr="0:300,135|1:250,135|2:352,135"', plugG + T(0, PH ? 42 : 40, '해외 플러그', PH ? 'c m' : 'c s', 'muted')) +
          G('data-v="0"', G('class="s1-blink"', noMark(370, 102))) +
          G('data-v="1-" data-tr="0:330,200|1:330,135|2:404,135"', adG + T(0, PH ? -28 : 36, '돼지코', PH ? 'c m b' : 'c s b', 'ok')) +
          G('data-v="3"', pill(150, PH ? 38 : 40, '어댑터 = 돼지코', 'ok', PF) + T(150, PH ? 68 : 64, '플러그도 콘센트도 그대로', PH ? 'c m' : 'c s', 'muted'));
        S = [
          '해외 플러그(납작한 핀)를 우리 콘센트(동그란 구멍)에 꽂으려니 <b>모양이 안 맞습니다</b>.',
          '가운데에 <b>돼지코</b>를 끼웁니다. 한쪽은 납작 구멍, 다른 쪽은 동그란 핀입니다.',
          '플러그도 콘센트도 고치지 않고 이어졌습니다. 불이 켜집니다.',
          '정리: 돼지코 = <b>Adapter</b>. 호환되지 않는 인터페이스를 이어 주는 <b>구조 패턴</b>입니다.'
        ];
      } else if (mode === 'fc') {
        var dept = function (y, name, icon) { return R(396, y, 110, 48, 'surface', 'ink', 8) + icon + T(474, y + 29, name, 'c s b'); };
        inner = badge('구조 패턴') +
          R(362, 40, 154, 190, 'none', 'muted', 12, ' stroke-dasharray="5 4"') + G('data-v="0-2"', T(439, 56, '호텔 안 (복잡)', PH ? 'c m' : 'c s', 'muted', PH ? ' dy="2"' : '')) +
          dept(66, '청소', D('M412,92 h22 l-3,18 h-16z', 'c2-soft', 'c2') + D('M414,92 q9,-10 18,0', 'none', 'c2')) +
          dept(122, '식당', O(424, 146, 10, 'paper', 'c4') + L(410, 136, 410, 156, 'c4')) +
          dept(178, '택시', R(408, 196, 34, 14, 'c4', 'none', 4) + O(416, 212, 4, 'ink', 'none') + O(434, 212, 4, 'ink', 'none')) +
          P(50, 214, 'c2') +
          G('data-v="0"', D('M66,180 C160,40 280,200 394,90', 'none', 'bad', ' stroke-dasharray="5 4"') + D('M66,186 C200,250 250,60 394,146', 'none', 'bad', ' stroke-dasharray="5 4"') +
            D('M66,192 C150,140 300,260 394,202', 'none', 'bad', ' stroke-dasharray="5 4"') + G('class="s1-blink"', T(180, 120, '?', 'c xl b', 'bad') + T(300, 160, '?', 'c xl b', 'bad') + T(240, 220, '?', 'c xl b', 'bad'))) +
          G('data-v="1-" data-c="s1-dim@0"', P(250, 172, 'c3') + R(196, 172, 108, 40, 'c4-soft', 'c4', 6) + T(250, 197, '프런트', 'c b')) +
          G('data-v="1-"', LN('M76,190 L192,190', 'ink', '1-', true) + R(16, 92, 160, 50, 'surface', 'c2', 10) + T(96, 112, '청소랑 택시', 'c s') + T(96, 130, '부탁해요', 'c s')) +
          LN('M304,184 L392,92', 'c2', '2-', true) + LN('M304,190 L392,146', 'c2', '2-', true) + LN('M304,196 L392,202', 'c2', '2-', true) +
          G('data-v="3"', (PH ? pill(268, 110, 'Facade = 단순 창구', 'accent', 16) : pill(250, 152, 'Facade = 단순 창구', 'accent')) + pill(439, 52, '서브시스템', 'c2', PF));
        S = [
          '손님이 청소·식당·택시 담당을 <b>하나하나 직접</b> 찾아다니면 복잡합니다.',
          '호텔 <b>프런트</b> 한 곳에만 말합니다.',
          '프런트가 뒤에서 각 부서에 일을 나눠 맡깁니다. 손님은 속사정을 몰라도 됩니다.',
          '정리: 프런트 = <b>Facade</b>. 복잡한 서브시스템에 <b>단순한 창구</b>를 하나 두는 구조 패턴입니다.'
        ];
      } else if (mode === 'ob') {
        var sub = function (y, c) {
          return R(380, y, 36, 52, 'surface', 'ink', 7) + R(384, y + 6, 28, 34, 'paper', 'none', 3) +
            G('data-c="s1-blink@2"', G('data-v="2-"', D('M398,' + (y + 14) + ' q-7,0 -7,8 v6 h14 v-6 q0,-8 -7,-8z', 'c4', 'c4') + O(398, y + 31, 2, 'c4', 'none'))) +
            P(450, y + 52, c);
        };
        inner = badge('행위 패턴', 256) +
          R(26, 40, 150, 100, 'surface', 'ink', 10) + T(101, 60, '내 채널', 'c b') + P(101, 220, 'accent') + R(118, 168, 22, 14, 'ink', 'none', 3) + O(129, 175, 4, 'surface', 'none') +
          G('data-v="1-" class="s1-pop" data-c="s1-go@1"', R(46, 70, 110, 58, 'accent-soft', 'accent', 6) + D('M92,86 l18,13 l-18,13z', 'accent', 'none')) +
          G('data-v="1"', T(101, 156, '새 영상!', 'c b', 'accent')) +
          sub(24, 'c2') + sub(98, 'c3') + sub(172, 'c4') +
          LN('M376,50 L180,70', 'muted', '0', true) + LN('M376,124 L180,92', 'muted', '0', true) + LN('M376,198 L180,118', 'muted', '0', true) +
          G('data-v="0"', PH ? T(280, 50, '구독', 'c m b', 'muted') + T(280, 98, '구독', 'c m b', 'muted') + T(280, 146, '구독', 'c m b', 'muted')
            : T(280, 54, '구독', 'c s b', 'muted') + T(280, 104, '구독', 'c s b', 'muted') + T(280, 166, '구독', 'c s b', 'muted')) +
          LN('M180,70 L374,48', 'accent', '2-', true) + LN('M180,92 L374,124', 'accent', '2-', true) + LN('M180,118 L374,196', 'accent', '2-', true) +
          G('data-v="3"', pill(101, 24, '관찰 대상', 'accent', PF) + pill(PH ? 436 : 450, PH ? 240 : 234, '옵저버(구독자)', 'c2', PF));
        S = [
          '세 사람이 채널을 <b>구독</b>합니다. 채널의 알림 명단에 이름이 올라갑니다.',
          '채널에 <b>새 영상</b>이 올라옵니다 (상태 변화).',
          '명단에 있는 <b>모두에게 자동으로 알림</b>이 갑니다. 구독자가 계속 들여다볼 필요가 없습니다.',
          '정리: 상태가 바뀌면 등록된 객체들에 알려 주는 것 = <b>Observer</b> (행위 패턴).'
        ];
      } else if (mode === 'dc') {
        var clip = '<clipPath id="' + cur + '-cup"><path d="M226,72 L240,208 H340 L354,72 Z"/></clipPath>';
        var layer = function (y, h, col, k) { return G('data-v="' + k + '-" data-tr="0:0,-60|' + k + ':0,0"', R(220, y, 140, h, col, 'none', 0)); };
        inner = badge('구조 패턴') +
          G('clip-path="url(#' + cur + '-cup)"', layer(150, 60, 'c4', 0) + layer(118, 32, 'c4-soft', 1) + layer(100, 18, 'accent-soft', 2)) +
          G('data-v="2-"', D('M232,104 q14,8 28,0 t28,0 t28,0 t28,0', 'none', 'accent', ' stroke-width="2.5"')) +
          G('data-v="3-" data-tr="0:0,-30|3:0,0"', O(250, 66, 14, 'surface', 'line') + O(276, 58, 18, 'surface', 'line') + O(304, 58, 18, 'surface', 'line') + O(330, 66, 14, 'surface', 'line') + O(290, 44, 12, 'surface', 'line')) +
          D('M224,70 L240,210 H340 L356,70', 'none', 'ink', ' stroke-width="2.5"') + D('M354,100 q34,0 30,40 q-4,26 -36,26', 'none', 'ink', ' stroke-width="2.5"') +
          // 겹겹이 감싸기
          T(95, 50, '겹겹이 감싸기', 'c s b', 'muted') +
          G('data-v="3-"', R(25, 62, 140, 140, 'none', 'muted', 14) + T(95, 78, '휘핑', 'c s', 'muted')) +
          G('data-v="2-"', R(38, 86, 114, 104, 'none', 'accent', 12) + T(95, 102, '시럽', 'c s', 'accent')) +
          G('data-v="1-"', R(52, 110, 86, 68, 'none', 'c4', 10) + T(95, 126, '우유', 'c s', 'c4')) +
          R(66, 134, 58, 32, 'c4', 'none', 8) + T(95, 155, '커피', 'c s b', 'on-c') +
          G('', [['기본 커피', 0], ['+ 우유', 1], ['+ 시럽', 2], ['+ 휘핑', 3]].map(function (r) {
            return G('data-v="' + r[1] + '-"', chip(450, 196 - r[1] * 36, r[0], r[1] ? 's1-done' : '', 90));
          }).join('')) +
          G('data-v="4"', pill(290, 232, '원래 커피는 그대로 + 기능 덧붙이기', 'accent'));
        S = [
          '기본 <b>커피</b> 한 잔입니다.',
          '<b>우유</b>를 더합니다. 커피 자체는 그대로 두고 위에 덧붙입니다.',
          '<b>시럽</b>도 더합니다. 원하는 만큼, 원하는 순서로 붙일 수 있습니다.',
          '<b>휘핑</b>까지 올리면 완성. 왼쪽처럼 겹겹이 감싸는 구조입니다.',
          '정리: 원래 객체에 기능을 <b>동적으로 덧붙이는</b> 것 = <b>Decorator</b> (구조 패턴).'
        ];
        return make(stage, 520, 246, inner, S, null, clip);
      } else {
        var req = [[60, 76, 'c2'], [60, 146, 'c3'], [60, 216, 'c4']];
        inner = badge('생성 패턴') +
          req.map(function (r, k) { return P(r[0], r[1], r[2]) + (PH ? T(24, r[1] - 52, '대통령 만나요', 'm', 'muted', ' text-anchor="start"') : T(r[0] + 20, r[1] - 34, '대통령 만나요', 's', 'muted', ' text-anchor="start"')); }).join('') +
          R(210, 76, 76, 110, 'paper', 'ink', 6) + O(274, 134, 3, 'ink', 'none') +
          (PH ? R(202, 46, 92, 28, 'c4-soft', 'c4', 4) + T(248, 66, '대통령실', 'c m b') : R(214, 54, 68, 20, 'c4-soft', 'c4', 4) + T(248, 69, '대통령실', 'c s b')) +
          LN('M84,56 L206,120', 'c2', '1-', true) + LN('M84,126 L206,130', 'c3', '2-', true) + LN('M84,196 L206,140', 'c4', '2-', true) +
          LN('M290,132 L380,150', 'accent', '1-', true) +
          G('data-v="1-" class="s1-pop" data-c="s1-go@1"', P(410, 196, 'accent') + D('M400,170 l20,20', 'none', 'c4', ' stroke-width="4"') + T(410, 216, '단 한 명', 'c s b', 'accent')) +
          G('data-v="2"', D('M488,196 h-24 v-28 q0,-10 12,-10 q12,0 12,10z M476,148 m-9,0 a9,9 0 1 0 18,0 a9,9 0 1 0 -18,0', 'none', 'muted', ' stroke-dasharray="3 3"') + noMark(492, 140) + T(480, 216, '또 만들기 X', 'c s', 'bad')) +
          G('data-v="3"', pill(410, 98, '인스턴스 하나', 'accent', PF));
        S = [
          '여러 부서가 각자 "대통령을 만나게 해 주세요" 합니다. 나라에 대통령은 몇 명이어야 할까요?',
          '첫 요청: 아직 없으니 <b>딱 한 명</b>을 만듭니다 (생성).',
          '다음 요청들: 새로 만들지 않고 <b>이미 있는 그 한 명</b>에게 연결합니다.',
          '정리: 인스턴스를 하나만 만들어 모두가 함께 쓰는 것 = <b>Singleton</b> (생성 패턴).'
        ];
      }
      return make(stage, 520, PH ? 254 : 246, inner, S);
    }
  });

  /* =====================================================================
     13. 인터페이스 · 미들웨어 — EAI 연결 방식 4종
     ===================================================================== */
  reg('인터페이스 · 미들웨어', {
    title: 'EAI: 회사 프로그램들을 잇는 네 가지 방법', speed: 2100,
    modes: [['p2p', 'Point-to-Point'], ['hub', 'Hub & Spoke'], ['bus', 'Message Bus'], ['hyb', 'Hybrid']],
    init: function (stage, mode) {
      begin();
      var names = ['인사', '회계', '영업', '물류', '고객', mode === 'hyb' ? '재고' : '새 앱'], hot = mode !== 'hyb', PH = isPH();
      var pos;
      if (mode === 'bus') pos = [[100, 42], [260, 42], [420, 42], [100, 206], [260, 206], [420, 206]];
      else if (mode === 'hyb') pos = [[60, 42], [200, 42], [130, 206], [320, 42], [460, 42], [390, 206]];
      else pos = [0, 1, 2, 3, 4, 5].map(function (k) { var a = (-90 + k * 60) * Math.PI / 180; return [Math.round(260 + 180 * Math.cos(a)), Math.round(124 + 90 * Math.sin(a))]; });
      function app(k, v) {
        var p = pos[k];
        return G('data-v="' + v + '" class="s1-pop" data-c="s1-go@' + v.split('-')[0] + '"',
          R(p[0] - 36, p[1] - 17, 72, 34, k === 5 && hot ? 'accent-soft' : 'surface', k === 5 && hot ? 'accent' : 'ink', 8) +
          R(p[0] - 28, p[1] - 9, 14, 18, 'c2-soft', 'c2', 2) + L(p[0] - 25, p[1] - 3, p[0] - 17, p[1] - 3, 'c2', ' stroke-width="1.5"') + L(p[0] - 25, p[1] + 3, p[0] - 17, p[1] + 3, 'c2', ' stroke-width="1.5"') +
          T(p[0] + 8, p[1] + (PH ? 6 : 5), names[k], PH ? 'c m b' : 'c s b'));
      }
      function seg(a, b, col, v, ex, dc) { return LN('M' + a[0] + ',' + a[1] + ' L' + b[0] + ',' + b[1], col, v, false, ex, dc); }
      var lines = '', hubs = '', apps = '', S, newV = mode === 'hyb' ? '0-' : '2-';
      if (mode === 'p2p') {
        for (var i = 0; i < 6; i++) for (var j = i + 1; j < 6; j++) lines += seg(pos[i], pos[j], j === 5 ? 'accent' : 'muted', j === 5 ? '2-' : '1-');
        S = ['회사 안 프로그램 다섯 개(인사·회계·영업·물류·고객)를 서로 이어 봅시다.',
          '<b>Point-to-Point</b>: 둘씩 <b>1:1로 직접</b> 잇습니다. 다섯 개만 돼도 선이 10개입니다.',
          '프로그램이 하나 늘면 다른 모두와 또 이어야 합니다. 선이 <b>거미줄</b>처럼 늘어납니다 (15개).',
          '정리: Point-to-Point = 1:1 직접 연결. 수가 적을 땐 단순하지만 늘어나면 복잡해집니다.'];
      } else if (mode === 'hub') {
        var H = [260, 124];
        for (var k = 0; k < 6; k++) lines += seg(pos[k], H, k === 5 ? 'accent' : 'c2', k === 5 ? '2-' : '1-', '', 's1-cut@3');
        hubs = G('data-v="1-" data-c="s1-broke@3"', O(260, 124, 28, 'c2-soft', 'c2', ' stroke-width="3"') + T(260, 129, '허브', 'c b')) +
          G('data-v="3"', D('M248,96 l10,14 l-8,4 l12,16', 'none', 'bad', ' stroke-width="3"') + pill(260, PH ? 172 : 170, '허브 장애 = 전체 영향', 'bad', PH ? 16.5 : false));
        S = ['회사 안 프로그램 다섯 개를 이어 봅시다.',
          '<b>Hub &amp; Spoke</b>: 가운데 <b>허브</b> 하나에 모두 연결합니다. 자전거 바퀴살 모양입니다.',
          '새 프로그램은 허브에 선 하나만 이으면 됩니다.',
          '그런데 <b>허브가 고장 나면</b> 모두가 끊깁니다. 허브 장애 = 전체 영향.',
          '정리: Hub &amp; Spoke = 중앙 허브 방식. 연결은 단순하지만 허브가 약점입니다.'];
      } else if (mode === 'bus') {
        hubs = G('data-v="1-"', R(40, 110, 440, 28, 'c2-soft', 'c2', 14) + T(260, 129, 'ESB (메시지 버스)', 'c s b', 'c2'));
        for (var b = 0; b < 6; b++) lines += seg([pos[b][0], pos[b][1] + (b < 3 ? 17 : -17)], [pos[b][0], b < 3 ? 110 : 138], b === 5 ? 'accent' : 'c2', b === 5 ? '2-' : '1-', ' stroke-width="3"');
        S = ['회사 안 프로그램 다섯 개를 이어 봅시다.',
          '<b>Message Bus</b>(ESB 방식): 가운데 버스(공용 통로)를 깔고 각자 버스에 연결합니다.',
          '새 프로그램은 버스에 꽂기만 하면 됩니다. <b>확장성</b>이 좋습니다.',
          '정리: ESB = 표준 기반 통합, 버스 중심, <b>느슨한 결합</b>.'];
      } else {
        var hA = [130, 124], hB = [390, 124];
        hubs = G('data-v="2-"', R(40, 112, 440, 24, 'c2-soft', 'c2', 12) + T(260, 129, '버스', 'c s b', 'c2')) +
          G('data-v="1-"', O(hA[0], hA[1], 22, 'c4-soft', 'c4', ' stroke-width="3"') + T(hA[0], hA[1] + (PH ? 6 : 5), '허브', PH ? 'c m b' : 'c s b') +
            O(hB[0], hB[1], 22, 'c4-soft', 'c4', ' stroke-width="3"') + T(hB[0], hB[1] + (PH ? 6 : 5), '허브', PH ? 'c m b' : 'c s b')) +
          G('data-v="0-"', T(130, 240, '그룹 1', 'c s', 'muted') + T(390, 240, '그룹 2', 'c s', 'muted'));
        for (var h = 0; h < 6; h++) lines += seg(pos[h], h < 3 ? hA : hB, 'c4', '1-');
        S = ['프로그램 여섯 개가 두 그룹으로 나뉘어 있습니다.',
          '그룹마다 <b>허브</b>를 두고, 그룹 안은 허브로 묶습니다.',
          '그룹과 그룹 사이는 <b>버스</b>로 잇습니다.',
          '정리: <b>Hybrid</b> = 허브와 버스를 섞은 방식입니다.'];
      }
      for (var a = 0; a < 6; a++) apps += app(a, a === 5 ? newV : '0-');
      return make(stage, 520, 248, lines + hubs + apps, S);
    }
  });

  /* =====================================================================
     14. 코드 설계 · 공통 모듈 — 번호 옮겨 적기 실수
     ===================================================================== */
  reg('코드 설계 · 공통 모듈', {
    title: '번호 옮겨 적기로 보는 코드 오류', speed: 2100,
    init: function (stage) {
      begin();
      var dx = [355, 385, 415, 445], PH = isPH();
      var digits = ['1', '2', '3', '4'].map(function (d, k) {
        var ex = '';
        if (k === 3) ex = ' data-tx="0:4|1:7|2:4" data-v="0-2,4-" data-c="s1-err@1-2;s1-swL@2"';
        if (k === 2) ex = ' data-c="s1-err@2;s1-swR@2"';
        return T(dx[k], 92, d, 'c xxl b', null, ex);
      }).join('');
      var note = function (v, a, b) {
        return G('data-v="' + v + '" class="s1-pop" data-c="s1-go@' + v + '"', R(30, 160, 460, 64, 'surface', 'line', 12) + T(260, PH ? 187 : 186, a, PH ? 'c m b' : 'c b') + T(260, PH ? 213 : 210, b, PH ? 'c m' : 'c', 'muted'));
      };
      var card = function (x, icon, code, name, desc) {
        if (PH) return R(x, 140, 150, 110, 'surface', 'line', 10) + icon + T(x + 75, 201, code, 'c m2 b', 'accent') + T(x + 75, 222, name, 'c m b') + T(x + 75, 242, desc, 'c m', 'muted');
        return R(x, 140, 150, 104, 'surface', 'line', 10) + icon + T(x + 75, 196, code, 'c l b', 'accent') + T(x + 75, 216, name, 'c s b') + T(x + 75, 234, desc, 'c s', 'muted');
      };
      var inner =
        G('data-c="s1-dim@4"',
          R(30, 30, 130, 80, 'surface', 'ink', 6) + D('M140,30 v20 h20', 'none', 'ink') + T(95, 52, '주문 번호', 'c s', 'muted') + T(95, 90, '1 2 3 4', 'c xl b') +
          A(168, 64, 290, 64, 'muted') + P(228, 140, 'c3') + R(240, 112, 14, 6, 'c3', 'none', 2) +
          R(300, 22, 190, 100, 'surface', 'ink', 10) + R(310, 32, 170, 80, 'paper', 'line', 4) + R(384, 122, 22, 12, 'ink', 'none', 2) + R(360, 134, 70, 6, 'ink', 'none', 3) +
          G('data-c="s1-go@2"', digits) + G('data-v="3"', T(445, 92, '_', 'c xxl b', 'bad')) +
          G('data-v="0,5"', okMark(470, 44)) + G('data-v="1-3"', noMark(470, 44))) +
        note('0', '코드의 기능: 식별 · 분류 · 배열', '물건마다 붙이는 이름표') +
        note('1', '필사(사본) 오류: 옮겨 적다 한 자리를 잘못 씀', '1234 → 1237') +
        note('2', '전위(Transposition) 오류: 좌우 자리가 바뀜', '1234 → 1243') +
        G('data-v="3" class="s1-pop" data-c="s1-go@3"', R(30, 160, 460, 64, 'surface', 'line', 12) + T(150, 186, '생략 오류', 'c b') + T(150, 210, '1234 → 123', 'c', 'muted') +
          T(370, 186, '추가 오류', 'c b') + T(370, 210, '1234 → 12345', 'c', 'muted') + L(260, 172, 260, 214, 'line')) +
        G('data-v="4"',
          card(18, R(70, 147, 46, 28, 'c2-soft', 'ink', 4) + L(84, 180, 102, 180, 'ink', ' stroke-width="3"'), 'TV-40', '연상 코드', '이름을 떠올림') +
          card(185, D('M230,166 h56 l10,-6 v6 l-6,6 h-60z', 'c2-soft', 'ink') + D('M256,166 l-8,-12 h8 l12,12', 'c2-soft', 'ink'), 'KE-711', '합성 코드', '2개 이상 조합') +
          card(352, R(392, 150, 12, 32, 'bad-soft', 'bad', 2) + R(406, 154, 12, 28, 'c2-soft', 'c2', 2) + R(420, 150, 12, 32, 'ok-soft', 'ok', 2) + R(434, 156, 12, 26, 'c4-soft', 'c4', 2) + L(386, 182, 452, 182, 'ink'), '000~900', '10진 코드', '도서 분류')) +
        (PH ? G('data-v="5" class="s1-pop" data-c="s1-go@5"', R(22, 150, 476, 102, 'surface', 'line', 12) + T(260, 175, '전위 = 자리 바뀜 (1234→1243) · 필사 = 옮겨 적기 실수', 'c m b') +
          T(260, 200, '공통 모듈 재사용 범위', 'c m', 'muted') +
          ['함수 · 객체', '컴포넌트', '애플리케이션'].map(function (s, j) { return G('class="s1-chip s1-done"', R(42 + j * 148, 213, 140, 30, 'surface', 'line', 15) + T(112 + j * 148, 234, s, 'c m')); }).join('')) :
        G('data-v="5" class="s1-pop" data-c="s1-go@5"', R(30, 154, 460, 82, 'surface', 'line', 12) + T(260, 178, '전위 = 자리 바뀜 (1234→1243) · 필사 = 옮겨 적기 실수', 'c s b') +
          T(260, 202, '공통 모듈 재사용 범위', 'c s', 'muted') +
          ['함수 · 객체', '컴포넌트', '애플리케이션'].map(function (s, j) { return chip(150 + j * 110, 222, s, 's1-done', 96); }).join('')));
      var S = [
        '주문 번호를 종이에서 컴퓨터로 옮겨 적습니다. 코드는 물건을 <b>식별·분류·배열</b>하는 이름표입니다.',
        '<b>필사 오류</b>: 옮겨 적다가 한 자리를 잘못 씁니다 (4 → 7).',
        '<b>전위 오류</b>: 좌우 두 자리가 서로 바뀝니다. <b>1234 → 1243</b>.',
        '<b>생략</b>은 한 자리가 빠지고, <b>추가</b>는 한 자리가 더 붙습니다.',
        '코드 종류 예: <b>연상</b> TV-40, <b>합성</b> KE-711(항공편), <b>10진</b> 도서 분류.',
        '정리: 전위 = 자리 바뀜, 필사 = 옮겨 적기 실수. 공통 모듈은 <b>함수·객체 → 컴포넌트 → 애플리케이션</b> 범위로 재사용합니다.'
      ];
      return make(stage, 520, PH ? 256 : 250, inner, S);
    }
  });
})();
