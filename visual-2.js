// 그림 정리 — 2과목 데이터베이스 구축 (s2). 공통 부품은 visual.css, 자체 스타일 접두사 vz2-
(function () {
  window.CardVisual = window.CardVisual || {};
  var V = window.CardVisual;

  // ---- 작은 조립 도우미 ----
  var k = function (t) { return '<span class="k">' + t + '</span>'; };
  var box = function (h, d, c, n) {
    return '<div class="vz-box ' + (c || '') + '">' + (n ? '<span class="vz-n">' + n + '</span>' : '') +
      '<div class="vz-h">' + h + '</div>' + (d ? '<div class="vz-d">' + d + '</div>' : '') + '</div>';
  };
  var sec = function (cap, inner) { return '<div class="vz-sec">' + (cap ? '<div class="vz-cap">' + cap + '</div>' : '') + inner + '</div>'; };
  var row = function (n, items) { return '<div class="vz-row c' + n + '">' + items.join('') + '</div>'; };
  var flow = function (items) { return '<div class="vz-flow">' + items.join('<span class="vz-arr">→</span>') + '</div>'; };
  var pills = function (items) { return '<div class="vz-pills">' + items.map(function (p) { return '<span class="vz-pill">' + p + '</span>'; }).join('') + '</div>'; };
  var vs = function (a, b, x) { return '<div class="vz-vs">' + a + '<span class="vz-x">' + (x || 'vs') + '</span>' + b + '</div>'; };
  var trap = function (t) { return '<div class="vz-trap"><span>' + t + '</span></div>'; };
  var code = function (t) { return '<pre class="vz2-code"><code>' + t + '</code></pre>'; };
  var stack = function (layers) {
    return '<div class="vz-stack">' + layers.map(function (l) {
      if (l[0] === '') return l[1];
      return '<div class="vz-layer ' + (l[2] || '') + '"><span class="vz-lv">' + l[0] + '</span><div>' + l[1] + '</div></div>';
    }).join('') + '</div>';
  };
  var link = function (t) { return '<div class="vz2-link">' + t + '</div>'; };
  var vz = function (parts) { return CSS + '<div class="vz">' + parts.join('') + '</div>'; };

  var CSS = '<style>' +
    '.vz2-code{margin:0;padding:8px 10px;border:1px solid var(--line);border-radius:6px;background:var(--paper);font-family:var(--f-mono);font-size:.75rem;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%}' +
    '.vz2-link{font-size:.75rem;color:var(--muted);text-align:center;padding:1px 0}' +
    '.vz2-seq{font-family:var(--f-mono);font-size:.9rem;letter-spacing:.06em}' +
    '.vz2-seq b{color:var(--bad)}' +
    '.vz2-mono{font-family:var(--f-mono);font-size:.8125rem}' +
    '.vz2-nest{border:1.5px dashed var(--line);border-radius:8px;padding:8px;display:flex;flex-direction:column;gap:6px;background:var(--paper)}' +
    '.vz2-nest.in{border-style:solid;border-color:var(--accent);background:var(--accent-soft)}' +
    '.vz2-nest > .vz2-t{font-size:.8125rem;font-weight:700}' +
    '.vz2-nest > .vz2-t small{font-weight:400;color:var(--muted)}' +
    '.vz2-grid{display:grid;grid-template-columns:minmax(4.5rem,1.3fr) repeat(3,1fr);border:1.5px solid var(--line);border-radius:6px;overflow:hidden;font-size:.8125rem;text-align:center}' +
    '.vz2-grid > span{padding:5px 4px;border-top:1px solid var(--line);border-left:1px solid var(--line);background:var(--paper)}' +
    '.vz2-grid > span.h{font-weight:700;background:var(--accent-soft)}' +
    '.vz2-grid > span.r{text-align:left;font-weight:700}' +
    '.vz2-grid > span.miss{background:var(--bad-soft);color:var(--bad);font-weight:700}' +
    '.vz2-grid > span.c{font-family:var(--f-mono);font-weight:700;color:var(--accent)}' +
    '.vz2-sym{font-size:1.5rem;line-height:1;color:var(--accent);font-weight:700}' +
    '.vz2-ex{display:block;margin-top:2px;overflow-wrap:anywhere}' +
    '.vz2-ex code,.vz2-tb code{color:var(--ink)}' +
    '.vz2-tbw{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start}' +
    '.vz2-tb{border-collapse:collapse;font-size:.875rem;background:var(--paper)}' +
    '.vz2-tb caption{font-weight:700;font-size:.8125rem;text-align:left;padding-bottom:2px}' +
    '.vz2-tb td,.vz2-tb th{border:1px solid var(--line);padding:2px 7px;text-align:center}' +
    '.vz2-tb th{background:var(--accent-soft)}' +
    '.vz2-tb .on td{background:var(--ok-soft);font-weight:700}' +
    '.vz2-tb u{text-decoration-thickness:2px}' +
    '</style>';
  var ex = function (t) { return '<span class="vz2-ex">예) ' + t + '</span>'; };
  var tb = function (capt, head, rows, on) {
    return '<table class="vz2-tb"><caption>' + capt + '</caption><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r, i) { return '<tr' + (on && on.indexOf(i) >= 0 ? ' class="on"' : '') + '>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
  };

  // ---- 움직이는 그림(SVG) 도우미 — 클래스·keyframes 접두사 vza2- (ANIMVIS_GUIDE) ----
  var AN = function (n, extra, dur) { return '.vza2-anim .' + n + '{animation:' + n + ' ' + (dur || '8s') + ' ease-in-out infinite' + (extra ? ';' + extra : '') + '}'; };
  var A2 = [
    'svg.vza2-anim{max-width:440px}',
    '.vza2-anim text{font-size:14px;fill:var(--ink)}',
    '.vza2-anim .vza2-s{font-size:13px}',
    '.vza2-anim .vza2-b{font-weight:700}',
    '.vza2-anim .vza2-mu{fill:var(--muted)}',
    '.vza2-anim .vza2-ac{fill:var(--accent)}',
    '.vza2-anim .vza2-c2{fill:var(--c2)}',
    '.vza2-anim .vza2-bd{fill:var(--bad)}',
    '.vza2-anim .vza2-okf{fill:var(--ok)}',
    '.vza2-bx{fill:var(--paper);stroke:var(--line);stroke-width:1.5}',
    '.vza2-bxa{fill:var(--accent-soft);stroke:var(--accent);stroke-width:2}',
    '.vza2-bx2{fill:var(--c2-soft);stroke:var(--c2);stroke-width:2}',
    '.vza2-bxo{fill:var(--ok-soft);stroke:var(--ok);stroke-width:2}',
    '.vza2-lm{fill:none;stroke:var(--muted);stroke-width:2}',
    '.vza2-la{fill:none;stroke:var(--accent);stroke-width:2.5}',
    '.vza2-l2{fill:none;stroke:var(--c2);stroke-width:2.5}',
    '.vza2-lb{fill:none;stroke:var(--bad);stroke-width:2.5}',
    '.vza2-dash{stroke-dasharray:5 4}',
    '.vza2-ra{fill:none;stroke:var(--accent);stroke-width:3}',
    '.vza2-ro{fill:none;stroke:var(--ok);stroke-width:3}',
    '.vza2-rb{fill:none;stroke:var(--bad);stroke-width:3}',
    '.vza2-r2{fill:none;stroke:var(--c2);stroke-width:3}',
    '.vza2-anim .vza2-ov{opacity:0}',
    '.vza2-cap{font-size:.8125rem;color:var(--muted);line-height:1.55;text-align:center}',
    '.vza2-cap b{color:var(--ink)}'
  ];
  // 차례로 나타나기: vza2-iNN = 주기의 NN% 에 나타나 끝까지 유지 (기본 상태 = 다 보임)
  [10, 20, 30, 40, 50, 60, 70].forEach(function (n) {
    A2.push('@keyframes vza2-i' + n + '{0%,' + n + '%{opacity:0}' + (n + 6) + '%,94%{opacity:1}100%{opacity:0}}' + AN('vza2-i' + n));
  });
  A2.push('@media (prefers-reduced-motion:reduce){ .vza2-anim, .vza2-anim * { animation:none !important } }');
  A2 = A2.join('');
  var T2 = function (x, y, s, cls, anc) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anc || 'middle') + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + s + '</text>'; };
  var R2 = function (x, y, w, h, cls, rx, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" class="' + cls + '"' + (extra || '') + '/>'; };
  var P2 = function (d, cls) { return '<path d="' + d + '" class="' + cls + '"/>'; };
  var C2 = function (x, y, r, cls) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>'; };
  var G2 = function (cls, inner) { return '<g class="' + cls + '">' + inner + '</g>'; };
  var AH = function (x, y, dir, cls) {
    var p = { r: [x - 8, y - 5, x - 8, y + 5], l: [x + 8, y - 5, x + 8, y + 5], d: [x - 5, y - 8, x + 5, y - 8], u: [x - 5, y + 8, x + 5, y + 8] }[dir];
    return '<polygon points="' + x + ',' + y + ' ' + p[0] + ',' + p[1] + ' ' + p[2] + ',' + p[3] + '" class="' + cls + '"/>';
  };
  var SV = function (w, h, label, inner) { return '<svg class="vz-svg vza2-anim" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + inner + '</svg>'; };
  var fig = function (css, svg, cap) { return '<style>' + A2 + css + '</style>' + svg + '<div class="vza2-cap">' + cap + '</div>'; };
  // 절차 흐름: 강조(테두리+옅은 바탕)가 단계를 따라 한 칸씩 이동. 단계당 1.4초, 멈추면 강조 없는 완성 상태
  var FLC = (function () {
    var r = '';
    for (var n = 2; n <= 6; n++) {
      var p = Math.round(100 / n);
      r += '@keyframes vza2-f' + n + '{0%,' + (p - 3) + '%{box-shadow:0 0 0 2px var(--accent);background:var(--accent-soft)}' + p + '%,100%{box-shadow:0 0 0 0 var(--accent)}}';
    }
    return r;
  })();
  var aflow = function (items) {
    var n = items.length, T = (n * 1.4).toFixed(1);
    var it = items.map(function (h, i) {
      return h.replace('<div class="vz-box', '<div style="animation:vza2-f' + n + ' ' + T + 's ease-in-out ' + (i * 1.4).toFixed(1) + 's infinite" class="vz-box');
    });
    return '<style>' + A2 + FLC + '</style><div class="vz-flow vza2-anim">' + it.join('<span class="vz-arr">→</span>') + '</div>';
  };
  var cyl = function (cx, cy) {
    return '<path d="M' + (cx - 16) + ' ' + cy + ' V' + (cy + 24) + ' A16 5 0 0 0 ' + (cx + 16) + ' ' + (cy + 24) + ' V' + cy + '" class="vza2-bx2"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="16" ry="5" class="vza2-bx2"/>';
  };

  // ---- 칸 미니 그림 (ANIMVIS_TILES) — 칸 글자는 그대로, 위에 160×70 장면. 접두사 vza2-t- ----
  var TK = [
    'svg.vz-svg.vza2-anim.vza2-t{max-width:240px !important;margin:0 auto 2px}',
    '.vza2-t-bxb{fill:var(--bad-soft);stroke:var(--bad);stroke-width:2}',
    '.vza2-t-bx4{fill:var(--c4-soft);stroke:var(--c4);stroke-width:2}',
    '.vza2-t-e1{fill:var(--paper);stroke:var(--c1);stroke-width:2}',
    '.vza2-t-l4{fill:none;stroke:var(--c4);stroke-width:2.5}',
    '.vza2-t-lk{fill:none;stroke:var(--accent);stroke-width:1.5}',
    '.vza2-t-cut{fill:var(--paper);stroke:none}',
    '.vza2-t-pad{fill:var(--line)}',
    '.vza2-anim .vza2-t-c4{fill:var(--c4)}',
    '@keyframes vza2-t-a{0%,15%{opacity:0}22%,92%{opacity:1}100%{opacity:0}}',
    '@keyframes vza2-t-b{0%,40%{opacity:0}47%,92%{opacity:1}100%{opacity:0}}',
    '@keyframes vza2-t-c{0%,65%{opacity:0}72%,92%{opacity:1}100%{opacity:0}}',
    '@keyframes vza2-t-p1{0%,8%{opacity:0}14%,44%{opacity:1}50%,100%{opacity:0}}',
    '@keyframes vza2-t-p2{0%,50%{opacity:0}56%,92%{opacity:1}100%{opacity:0}}',
    '@keyframes vza2-t-fo{0%,40%{opacity:1}48%,92%{opacity:.18}100%{opacity:1}}',
    '@keyframes vza2-t-f2{0%,62%{opacity:1}70%,92%{opacity:.18}100%{opacity:1}}',
    '@keyframes vza2-t-o{0%,40%{opacity:1}47%,92%{opacity:0}100%{opacity:1}}',
    '@keyframes vza2-t-ff{0%,15%{opacity:0}22%,50%{opacity:1}58%,100%{opacity:0}}',
    '@keyframes vza2-t-mv{0%{opacity:0;transform:translate(var(--dx),var(--dy))}8%,14%{opacity:1;transform:translate(var(--dx),var(--dy))}42%,94%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(0,0)}}',
    '@keyframes vza2-t-m2{0%,46%{opacity:0;transform:translate(var(--dx),var(--dy))}52%{opacity:1;transform:translate(var(--dx),var(--dy))}80%,94%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(0,0)}}',
    '@keyframes vza2-t-m3{0%{opacity:0;transform:translate(var(--dx),var(--dy))}6%,40%{opacity:1;transform:translate(var(--dx),var(--dy))}70%,94%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(0,0)}}',
    '@keyframes vza2-t-fl{0%,30%,100%{opacity:.25}6%,22%{opacity:1}}',
    '@keyframes vza2-t-rt{to{transform:rotate(360deg)}}',
    '@keyframes vza2-t-gx{0%,10%{transform:scaleX(0)}45%,100%{transform:scaleX(1)}}',
    '@keyframes vza2-t-g2{0%,40%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}}',
    '@keyframes vza2-t-pv{0%,25%{transform:rotate(0)}45%,92%{transform:rotate(90deg)}100%{transform:rotate(0)}}'
  ];
  var TAN = function (n, extra) { return AN(n, extra, '6s'); };
  TK.push(TAN('vza2-t-a') + TAN('vza2-t-b') + TAN('vza2-t-c') + TAN('vza2-t-p1') + TAN('vza2-t-p2') +
    TAN('vza2-t-fo', 'opacity:.18') + TAN('vza2-t-f2', 'opacity:.18') + TAN('vza2-t-o', 'opacity:0') + TAN('vza2-t-ff', 'opacity:0') +
    TAN('vza2-t-mv') + TAN('vza2-t-m2') + TAN('vza2-t-m3') + TAN('vza2-t-fl') +
    TAN('vza2-t-gx', 'transform-box:fill-box;transform-origin:left center') + TAN('vza2-t-g2', 'transform-box:fill-box;transform-origin:left center') +
    TAN('vza2-t-pv', 'transform-box:view-box') + '.vza2-anim .vza2-t-rt{animation:vza2-t-rt 6s linear infinite;transform-box:view-box}');
  TK.push('@media (max-width:560px){ .vz-row.c4:has(.vza2-t) > *{flex-basis:calc(50% - 8px)} }');
  TK.push('@media (prefers-reduced-motion:reduce){ .vza2-anim, .vza2-anim * { animation:none !important } }');
  var TSTY = '<style>' + A2 + TK.join('') + '</style>';
  var tsec = function (cap, inner) { return sec(cap, TSTY + inner); };
  var MS = function (label, inner) { return '<svg class="vz-svg vza2-anim vza2-t" viewBox="0 0 160 70" role="img" aria-label="' + label + '">' + inner + '</svg>'; };
  var MB = function (svg, bx) { return bx.replace('<div class="vz-h">', svg + '<div class="vz-h">'); };
  var GA = function (cls, inner, st) { return '<g class="' + cls + '"' + (st ? ' style="' + st + '"' : '') + '>' + inner + '</g>'; };
  var MVG = function (cls, dx, dy, inner, extra) { return GA(cls, inner, '--dx:' + dx + 'px;--dy:' + dy + 'px' + (extra ? ';' + extra : '')); };
  var XX = function (x, y, cls) { return P2('M' + (x - 5) + ' ' + (y - 5) + ' L' + (x + 5) + ' ' + (y + 5) + ' M' + (x + 5) + ' ' + (y - 5) + ' L' + (x - 5) + ' ' + (y + 5), 'vza2-lb' + (cls ? ' ' + cls : '')); };
  var CK = function (x, y, cls) { return P2('M' + (x - 6) + ' ' + y + ' L' + (x - 2) + ' ' + (y + 5) + ' L' + (x + 7) + ' ' + (y - 6), 'vza2-ro' + (cls ? ' ' + cls : '')); };
  var CEL = function (x, y, w, t, cls, h) { h = h || 16; return R2(x, y, w, h, cls || 'vza2-bx', 3) + (t ? T2(x + w / 2, y + Math.round(h / 2 + 4.5), t, 'vza2-s') : ''); };
  var RY = [6, 26, 46];
  var COL = function (x, w, vals, cls) { return vals.map(function (v, i) { return v == null ? '' : CEL(x, RY[i], w, v, cls); }).join(''); };
  var LKN = function (x1, y1, x2, y2, cls) { return P2('M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, cls); };
  var MT = function (x, y, c, r, cw, rh, body) { var t = ''; for (var i = 0; i < r; i++) for (var j = 0; j < c; j++) t += R2(x + cw * j, y + rh * i, cw, rh, i === 0 ? 'vza2-bxa' : (body || 'vza2-bx'), 0); return t; };
  var AR = function (x1, x2, y, cls, hc) { return P2('M' + x1 + ' ' + y + ' H' + (x2 - 8), cls || 'vza2-lm') + AH(x2, y, 'r', hc || 'vza2-mu'); };
  // 두 표 잇기 (조인): A 칸 x 8..44, B 칸 x 112..152
  var JL = function (ia, ib, cls) { return LKN(44, RY[ia] + 8, 112, RY[ib] + 8, cls); };
  var JA = function (v) { return COL(8, 36, v); };
  var JB = function (v) { return COL(112, 40, v); };
  // 벤 다이어그램: u 합, ua 합(겹친 곳 두 번), i 교, d 차
  var VN = function (mode, la, lb) {
    var A = '<circle cx="64" cy="35" r="26" class="', B = '<circle cx="96" cy="35" r="26" class="';
    var lens = '<path d="M80 14.5 A26 26 0 0 1 80 55.5 A26 26 0 0 1 80 14.5 Z" class="';
    var s = '';
    if (mode === 'u' || mode === 'ua') s += GA('vza2-t-a', A + 'vza2-bxa"/>' + B + 'vza2-bxa"/>');
    if (mode === 'ua') s += lens + 'vza2-bx2 vza2-t-b"/>';
    if (mode === 'i') s += lens + 'vza2-bxa vza2-t-b"/>';
    if (mode === 'd') s += A + 'vza2-bxa vza2-t-a"/>' + lens + 'vza2-t-cut vza2-t-b"/>';
    s += A + 'vza2-lm"/>' + B + 'vza2-lm"/>';
    return s + T2(50, 40, la, 'vza2-s vza2-b') + T2(110, 40, lb, 'vza2-s vza2-b');
  };
  // 값 넣기 시도 두 번 (p1 → p2): 왼쪽 칩 → 통과면 체크 + 화살표로 열에 들어감 / 거부면 X
  // tries: [칩 글자, 통과?, 새 칸에 들어갈 글자, 맞는 기존 칸 번호]
  var TRY = function (head, cells, tries, slot) {
    var s = R2(98, 2, 58, 16, 'vza2-bxa', 0) + T2(127, 15, head, 'vza2-s vza2-b');
    cells.forEach(function (c, i) { s += R2(98, 18 + 16 * i, 58, 16, 'vza2-bx', 0) + T2(127, 31 + 16 * i, c, 'vza2-s'); });
    var sy = 18 + 16 * cells.length;
    if (slot) s += R2(98, sy, 58, 16, 'vza2-bx vza2-dash', 0);
    tries.forEach(function (t, i) {
      var y = 6 + 34 * i, g = R2(4, y, 46, 22, t[0] ? 'vza2-bx2' : 'vza2-bx vza2-dash', 4) + (t[0] ? T2(27, y + 16, t[0], 'vza2-s vza2-b') : '');
      g += t[1] ? CK(62, y + 11) + AR(72, 95, y + 11, 'vza2-la', 'vza2-ac') : XX(62, y + 11);
      if (t[2]) g += R2(98, sy, 58, 16, 'vza2-bxo', 0) + T2(127, sy + 13, t[2], 'vza2-s vza2-b');
      if (t[3] != null) g += R2(98, 18 + 16 * t[3], 58, 16, 'vza2-bxo', 0) + T2(127, 31 + 16 * t[3], cells[t[3]], 'vza2-s vza2-b');
      s += GA('vza2-t-p' + (i + 1), g);
    });
    return s;
  };
  var LK = function (x, y) { return R2(x - 4, y, 8, 7, 'vza2-bxa', 1.5) + P2('M' + (x - 2.5) + ' ' + y + ' V' + (y - 2) + ' A2.5 2.5 0 0 1 ' + (x + 2.5) + ' ' + (y - 2) + ' V' + y, 'vza2-t-lk'); };
  var CY2 = function (cx, cy, cls) {
    cls = cls || 'vza2-bx2';
    return '<path d="M' + (cx - 12) + ' ' + cy + ' V' + (cy + 18) + ' A12 4 0 0 0 ' + (cx + 12) + ' ' + (cy + 18) + ' V' + cy + '" class="' + cls + '"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="4" class="' + cls + '"/>';
  };
  var USR = C2(16, 24, 7, 'vza2-bx') + '<path d="M4 48 Q16 30 28 48 Z" class="vza2-bx"/>';
  var SRV = function (x, y, cls) { return R2(x, y, 28, 28, cls || 'vza2-bx', 3) + P2('M' + (x + 6) + ' ' + (y + 9) + ' H' + (x + 22) + ' M' + (x + 6) + ' ' + (y + 18) + ' H' + (x + 22), 'vza2-lm'); };
  var TL = {};

  // 절차형 SQL 네 종류
  TL.proc = MS('CALL 로 부르면 여러 작업을 차례로 처리', R2(2, 24, 46, 24, 'vza2-bx2', 5) + T2(25, 41, 'CALL', 'vza2-s vza2-b') + AR(50, 72, 36) +
    [0, 1, 2].map(function (i) { return R2(76, 5 + 21 * i, 80, 18, 'vza2-bx', 3) + R2(76, 5 + 21 * i, 80, 18, 'vza2-bxa vza2-t-' + 'abc'.charAt(i), 3) + T2(116, 19 + 21 * i, '작업 ' + (i + 1), 'vza2-s'); }).join(''));
  TL.func = MS('값을 넣으면 값 하나를 돌려줌', CEL(2, 24, 40, '가격', 'vza2-bx', 22) + AR(44, 62, 35) + R2(63, 16, 40, 38, 'vza2-bxa', 8) + T2(83, 40, '함수', 'vza2-s vza2-b') +
    AR(105, 120, 35) + GA('vza2-t-b', R2(121, 24, 36, 22, 'vza2-bxo', 4) + T2(139, 40, '값', 'vza2-s vza2-b') + T2(139, 64, '하나', 'vza2-s vza2-b vza2-okf')));
  TL.trig = MS('INSERT 이벤트가 일어나면 트리거가 자동으로 실행되어 다른 표를 고침', R2(2, 8, 54, 22, 'vza2-bx2', 4) + T2(29, 24, 'INSERT', 'vza2-s vza2-b') + T2(29, 50, '이벤트', 'vza2-s vza2-mu') + AR(58, 71, 19) +
    R2(73, 6, 48, 26, 'vza2-bx', 3) + R2(73, 6, 48, 26, 'vza2-bxa vza2-t-a', 3) + T2(97, 24, '주문', 'vza2-s') +
    GA('vza2-t-b', '<polygon points="140,4 130,22 138,22 133,36 150,15 142,15 147,4" class="vza2-ac"/>' + T2(140, 54, '자동', 'vza2-s vza2-b vza2-ac') + P2('M97 34 V38', 'vza2-la') + AH(97, 45, 'd', 'vza2-ac')) +
    R2(73, 46, 48, 22, 'vza2-bx', 3) + R2(73, 46, 48, 22, 'vza2-bxa vza2-t-c', 3) + T2(97, 62, '재고', 'vza2-s'));
  TL.evt = MS('시계가 돌며 정해진 주기마다 자동 실행', C2(24, 32, 20, 'vza2-bx') + '<path d="M24 32 V17" class="vza2-la vza2-t-rt" style="transform-origin:24px 32px"/>' + C2(24, 32, 3, 'vza2-ac') +
    T2(104, 20, 'EVERY 1 DAY', 'vza2-s vza2-b vza2-ac') + P2('M54 40 H156', 'vza2-lm') +
    [0, 1, 2, 3].map(function (d) { var x = 66 + 28 * d; return C2(x, 40, 5, 'vza2-ac vza2-t-fl').replace('/>', ' style="animation-delay:' + (1.5 * d) + 's"/>') + T2(x, 62, (d + 1) + '일', 'vza2-s vza2-mu'); }).join(''));
  TL.plsql = MS('오류가 나면 EXCEPTION 부분으로 넘어가 처리', R2(4, 2, 108, 66, 'vza2-bx', 5) + P2('M12 13 H86 M12 25 H76', 'vza2-lm') + P2('M12 37 H82', 'vza2-lb') + C2(91, 37, 5, 'vza2-bd vza2-t-a') +
    R2(9, 45, 98, 19, 'vza2-bx2', 4) + R2(9, 45, 98, 19, 'vza2-bxa vza2-t-b', 4) + T2(58, 59, 'EXCEPTION', 'vza2-s vza2-b') +
    GA('vza2-t-b', P2('M97 37 Q150 42 116 55', 'vza2-la') + AH(110, 55, 'l', 'vza2-ac')));
  TL.mysql = MS('오류가 나면 HANDLER 가 처리: CONTINUE 는 다음 줄로 계속, EXIT 는 블록 끝', P2('M8 10 H58 M8 34 H58 M8 46 H58', 'vza2-lm') + P2('M8 22 H58', 'vza2-lb') + AR(62, 83, 22, 'vza2-lb', 'vza2-bd') +
    R2(85, 12, 72, 20, 'vza2-bxa', 4) + T2(121, 27, 'HANDLER', 'vza2-s vza2-b') +
    GA('vza2-t-p1', P2('M100 32 Q92 42 68 35', 'vza2-la') + AH(60, 34, 'l', 'vza2-ac') + T2(36, 64, 'CONTINUE', 'vza2-s vza2-b vza2-ac')) +
    GA('vza2-t-p2', P2('M140 32 V44', 'vza2-l2') + AH(140, 51, 'd', 'vza2-c2') + T2(140, 65, 'EXIT', 'vza2-s vza2-b vza2-c2')));

  // SQL 분류
  TL.ddl = MS('표의 틀을 만들고 열을 더함', GA('vza2-t-a', R2(20, 4, 88, 16, 'vza2-bxa', 0) + R2(20, 20, 88, 44, 'vza2-bx', 0) + P2('M64 4 V64', 'vza2-lm')) +
    GA('vza2-t-b', R2(110, 4, 34, 60, 'vza2-bx2 vza2-dash', 0) + T2(127, 40, '+', 'vza2-b vza2-c2')));
  var DMR = function (y, cls) { return R2(14, y, 132, 15, cls, 0) + P2('M58 ' + y + ' V' + (y + 15) + ' M102 ' + y + ' V' + (y + 15), 'vza2-lm'); };
  TL.dml = MS('행의 값을 바꾸고, 지우고, 새 행을 넣음', DMR(2, 'vza2-bxa') + DMR(17, 'vza2-bx') + R2(58, 17, 44, 15, 'vza2-bxo vza2-t-a', 0) +
    GA('vza2-t-fo', DMR(32, 'vza2-t-bxb')) + MVG('vza2-t-m3', -150, 0, DMR(47, 'vza2-bx2')));
  TL.dcl = MS('DB 가 사용자에게 권한 열쇠를 줌', cyl(24, 20) + C2(136, 18, 9, 'vza2-bx') + '<path d="M120 52 Q136 26 152 52 Z" class="vza2-bx"/>' +
    MVG('vza2-t-mv', -80, 0, C2(100, 40, 6, 'vza2-la') + P2('M106 40 H118 M114 40 V46 M118 40 V46', 'vza2-la')) + T2(70, 65, 'GRANT', 'vza2-s vza2-b vza2-ac'));
  var DRA = T2(36, 14, 'DROP', 'vza2-s vza2-b vza2-bd'), DRB = R2(96, 18, 56, 32, 'vza2-bx', 4) + T2(124, 39, 'B', 'vza2-b') + P2('M94 34 H74', 'vza2-lm') + AH(66, 34, 'l', 'vza2-mu') + T2(80, 28, '참조', 'vza2-s vza2-mu');
  TL.cas = MS('A 를 지우면 A 를 참조하는 B 까지 삭제', DRA + GA('vza2-t-fo', R2(8, 18, 56, 32, 'vza2-bx', 4) + T2(36, 39, 'A', 'vza2-b')) + GA('vza2-t-f2', DRB) + T2(80, 65, '둘 다 삭제', 'vza2-s vza2-b vza2-bd vza2-t-c'));
  TL.res = MS('A 를 참조하는 B 가 있어 A 삭제를 거부', DRA + R2(8, 18, 56, 32, 'vza2-bx', 4) + T2(36, 39, 'A', 'vza2-b') + DRB + P2('M22 20 L50 48 M50 20 L22 48', 'vza2-lb vza2-t-b') + T2(36, 65, '거부', 'vza2-s vza2-b vza2-bd vza2-t-b'));
  TL.alter = MS('표에 열이 하나 더 생김: 구조 변경', MT(20, 4, 3, 4, 30, 15) + GA('vza2-t-b', R2(112, 4, 30, 15, 'vza2-bx2', 0) + R2(112, 19, 30, 45, 'vza2-bx2 vza2-dash', 0) + T2(127, 46, '+', 'vza2-b vza2-c2')));
  TL.upd = MS('칸 하나의 값이 1 에서 2 로 바뀜: 값 변경', MT(14, 4, 3, 4, 44, 15) + R2(58, 34, 44, 15, 'vza2-bxo vza2-t-b', 0) + T2(80, 46, '1', 'vza2-s vza2-b vza2-t-o') + T2(80, 46, '2', 'vza2-s vza2-b vza2-okf vza2-t-b'));

  // SELECT 조건 · 집계 · 정렬
  TL.agg = MS('여러 행의 값이 집계 함수로 하나가 됨', COL(10, 30, ['2', '3', '5']) + AR(44, 104, 34) + T2(72, 26, 'SUM', 'vza2-s vza2-b vza2-c2') + GA('vza2-t-b', R2(108, 23, 46, 22, 'vza2-bx2', 4) + T2(131, 39, '10', 'vza2-s vza2-b')));
  TL.like = MS("LIKE '김%' 는 김으로 시작하는 행만 고름", R2(4, 24, 58, 22, 'vza2-bxa', 4) + T2(33, 40, "'김%'", 'vza2-s vza2-b') + COL(96, 56, ['김민', '이준', '김서']) +
    GA('vza2-t-a', LKN(62, 35, 94, 14, 'vza2-la') + R2(96, 6, 56, 16, 'vza2-bxo', 3) + T2(124, 18, '김민', 'vza2-s vza2-b')) +
    GA('vza2-t-b', LKN(62, 35, 94, 54, 'vza2-la') + R2(96, 46, 56, 16, 'vza2-bxo', 3) + T2(124, 58, '김서', 'vza2-s vza2-b')));
  TL.ord = MS('막대가 작은 것부터 큰 순서로 자리를 바꿈: 오름차순', P2('M10 62 H150', 'vza2-lm') + T2(10, 14, 'ASC', 'vza2-s vza2-b vza2-ac', 'start') +
    MVG('vza2-t-mv', 80, 0, R2(30, 48, 26, 14, 'vza2-bxa', 2)) + MVG('vza2-t-mv', -40, 0, R2(70, 34, 26, 28, 'vza2-bxa', 2)) + MVG('vza2-t-mv', -40, 0, R2(110, 18, 26, 44, 'vza2-bxa', 2)));
  TL.set = MS('두 집합을 합치거나 겹친 부분만 고름', GA('vza2-t-p1', '<circle cx="64" cy="35" r="26" class="vza2-bxa"/><circle cx="96" cy="35" r="26" class="vza2-bxa"/>') +
    '<path d="M80 14.5 A26 26 0 0 1 80 55.5 A26 26 0 0 1 80 14.5 Z" class="vza2-bx2 vza2-t-p2"/>' + '<circle cx="64" cy="35" r="26" class="vza2-lm"/><circle cx="96" cy="35" r="26" class="vza2-lm"/>');
  TL.jEq = MS('두 표에서 값이 같은 행끼리 이음', JA(['1', '2', '3']) + JB(['2', '3', '4']) + JL(1, 0, 'vza2-la vza2-t-a') + JL(2, 1, 'vza2-la vza2-t-b') + T2(78, 18, '=', 'vza2-b vza2-ac'));

  // 윈도우 함수
  var L4 = function (x, w) { return [5, 20, 35, 50].map(function (y, i) { return R2(x, y, w, 13, i < 2 ? 'vza2-bxa' : 'vza2-bx2', 2); }).join(''); };
  TL.grp = MS('네 행이 그룹마다 한 행으로 줄어듦', L4(6, 48) + AR(60, 82, 34) + GA('vza2-t-b', R2(90, 12, 62, 15, 'vza2-bxa', 2) + R2(90, 42, 62, 15, 'vza2-bx2', 2)));
  TL.win = MS('네 행이 그대로 남고 행마다 순위가 붙음', L4(6, 48) + AR(60, 82, 34) + L4(88, 40) +
    [5, 20, 35, 50].map(function (y, i) { return GA('vza2-i' + (20 + 10 * i), R2(132, y, 22, 13, 'vza2-bxo', 2) + T2(143, y + 11, String(i % 2 + 1), 'vza2-s vza2-b')); }).join(''));
  TL.cum = MS('계단처럼 값이 쌓이는 누적 합계', P2('M12 62 H150', 'vza2-lm') +
    [0, 1, 2, 3].map(function (i) { return GA('vza2-i' + (20 + 10 * i), R2(22 + 32 * i, 62 - 12 * (i + 1), 24, 12 * (i + 1), 'vza2-bxa', 2)); }).join(''));
  TL.lag = MS('현재 행에서 LAG 는 앞 행, LEAD 는 뒤 행 값을 가져옴', [2, 15, 28, 41, 54].map(function (y) { return R2(50, y, 60, 12, 'vza2-bx', 2); }).join('') + R2(50, 28, 60, 12, 'vza2-bxa', 2) +
    GA('vza2-t-p1', P2('M48 34 Q32 28 46 21', 'vza2-la') + AH(50, 21, 'r', 'vza2-ac') + T2(20, 30, 'LAG', 'vza2-s vza2-b vza2-ac')) +
    GA('vza2-t-p2', P2('M112 34 Q128 40 114 47', 'vza2-l2') + AH(110, 47, 'l', 'vza2-c2') + T2(138, 65, 'LEAD', 'vza2-s vza2-b vza2-c2')));
  TL.ntile = MS('여덟 행을 NTILE(4) 로 네 구간에 나눔', [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return R2(8 + 18 * i, 16, 16, 22, 'vza2-bx', 2) + GA('vza2-t-b', R2(8 + 18 * i, 16, 16, 22, ['vza2-bxa', 'vza2-bx2', 'vza2-bxo', 'vza2-t-bx4'][Math.floor(i / 2)], 2)); }).join('') +
    GA('vza2-t-a', P2('M43 10 V44 M79 10 V44 M115 10 V44', 'vza2-lb vza2-dash')) + T2(80, 62, 'NTILE(4)', 'vza2-s vza2-b vza2-ac'));

  // 제약조건
  TL.pk = MS('기본키 열에 이미 있는 값 2 나 NULL 을 넣으면 거부', TRY('PK', ['1', '2'], [['2', 0], ['NULL', 0]], false));
  TL.uq = MS('UNIQUE 열에 중복 값 2 는 거부, NULL 은 들어감', TRY('UNIQUE', ['1', '2'], [['2', 0], ['NULL', 1, 'NULL']], true));
  TL.nn = MS('빈 값은 거부, 값을 안 주면 기본값이 들어감', TRY('열', ['10'], [['빈 값', 0], ['', 1, '기본값']], true));
  TL.ck = MS('0~100 범위 조건: 80 은 들어가고 150 은 거부', TRY('0~100', ['50', '90'], [['80', 1, '80'], ['150', 0]], true));
  TL.fk = MS('외래키 값 1 은 부모 키에 있어 통과, 9 는 없어서 거부', TRY('부모 키', ['1', '2'], [['1', 1, '', 0], ['9', 0]], false));
  TL.chr = MS('고정 길이: 여덟 칸 중 남는 자리는 공백', [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return R2(8 + 18 * i, 12, 16, 24, 'vza2-bx', 2); }).join('') +
    ['A', '0', '1'].map(function (c, i) { return T2(16 + 18 * i, 29, c, 'vza2-s vza2-b vza2-t-' + 'abc'.charAt(i)); }).join('') +
    GA('vza2-t-c', [3, 4, 5, 6, 7].map(function (i) { return R2(10 + 18 * i, 14, 12, 20, 'vza2-t-pad', 2); }).join('') + T2(106, 56, '공백', 'vza2-s vza2-mu')));
  TL.vch = MS('가변 길이: 글자 수만큼만 칸을 씀', R2(6, 10, 58, 28, 'vza2-ra vza2-t-gx', 4) +
    ['홍', '길', '동'].map(function (c, i) { return GA('vza2-t-' + 'abc'.charAt(i), R2(8 + 18 * i, 12, 16, 24, 'vza2-bx2', 2) + T2(16 + 18 * i, 29, c, 'vza2-s vza2-b')); }).join(''));

  // ACID
  TL.atom = MS('세 단계가 모두 되면 Commit, 중간에 실패하면 모두 되돌려 Rollback', [0, 1, 2].map(function (i) { var x = 4 + 24 * i; return R2(x, 6, 22, 20, 'vza2-bx', 3) + R2(x, 6, 22, 20, 'vza2-bxo vza2-t-' + 'abc'.charAt(i), 3) + R2(x, 40, 22, 20, 'vza2-bx', 3) + (i < 2 ? R2(x, 40, 22, 20, 'vza2-bxo vza2-t-ff', 3) : XX(x + 11, 50, 'vza2-t-b')); }).join('') +
    CK(84, 16, 'vza2-t-c') + T2(96, 21, 'Commit', 'vza2-s vza2-okf', 'start') + XX(84, 50, 'vza2-t-b') + T2(96, 55, 'Rollback', 'vza2-s vza2-bd', 'start'));
  TL.cons = MS('A 에서 B 로 50 을 옮겨도 합계 100 은 그대로', R2(6, 6, 54, 34, 'vza2-bx', 4) + R2(100, 6, 54, 34, 'vza2-bx', 4) + T2(14, 18, 'A', 'vza2-s vza2-mu', 'start') + T2(108, 18, 'B', 'vza2-s vza2-mu', 'start') +
    T2(36, 34, '100', 'vza2-b vza2-t-o') + T2(36, 34, '50', 'vza2-b vza2-t-b') + T2(130, 34, '0', 'vza2-b vza2-t-o') + T2(130, 34, '50', 'vza2-b vza2-t-b') +
    AR(62, 98, 23, 'vza2-la', 'vza2-ac') + T2(80, 62, '합 100 그대로', 'vza2-s vza2-b vza2-okf'));
  TL.iso = MS('T1 실행 중에는 T2 가 끼어들지 못함', R2(30, 6, 124, 22, 'vza2-bxa', 4) + T2(14, 22, 'T1', 'vza2-s vza2-b') + R2(30, 44, 124, 22, 'vza2-bx2', 4) + T2(14, 60, 'T2', 'vza2-s vza2-b') +
    P2('M30 36 H154', 'vza2-lb') + MVG('vza2-t-mv', 0, 14, C2(92, 41, 4, 'vza2-c2')) + XX(108, 41, 'vza2-t-b'));
  TL.dur = MS('Commit 된 결과는 저장되어 장애가 나도 남음', R2(2, 24, 54, 22, 'vza2-bxo', 4) + T2(29, 40, 'Commit', 'vza2-s') + AR(58, 104, 35) + MVG('vza2-t-mv', -56, 0, C2(118, 35, 4, 'vza2-okf')) +
    cyl(128, 22) + GA('vza2-t-b', XX(80, 18) + T2(80, 64, '장애', 'vza2-s vza2-b vza2-bd')) + CK(146, 62, 'vza2-t-c'));

  // 로킹 단위 · 회복
  var G6 = function () { var t = ''; for (var r = 0; r < 2; r++) for (var c = 0; c < 3; c++) t += R2(24 + 30 * c, 18 + 22 * r, 28, 20, 'vza2-bx', 2); return t; };
  TL.lkBig = MS('큰 단위: 표 전체에 잠금 하나, 다른 트랜잭션은 기다림', G6() + R2(20, 14, 96, 50, 'vza2-ra', 6) + LK(68, 4) + MVG('vza2-t-mv', -12, 0, C2(38, 28, 5, 'vza2-ac')) +
    C2(138, 40, 5, 'vza2-c2') + P2('M131 40 H120', 'vza2-lm vza2-dash') + T2(138, 62, '대기', 'vza2-s vza2-b vza2-bd vza2-t-b'));
  TL.lkSmall = MS('작은 단위: 칸마다 잠금, 두 트랜잭션이 다른 칸을 동시에', G6() + GA('vza2-t-a', [0, 1, 2, 3, 4, 5].map(function (i) { return LK(46 + 30 * (i % 3), 21 + 22 * Math.floor(i / 3)); }).join('')) +
    MVG('vza2-t-mv', -16, 0, C2(36, 30, 5, 'vza2-ac')) + MVG('vza2-t-mv', 40, 0, C2(96, 52, 5, 'vza2-c2')));
  TL.cp = MS('장애가 나면 검사점 이후만 회복', P2('M6 40 H154', 'vza2-lm') + R2(62, 34, 78, 12, 'vza2-bxa vza2-t-g2', 2) + P2('M60 40 V10', 'vza2-t-l4') + '<polygon points="60,10 76,15 60,20" class="vza2-t-c4"/>' +
    T2(60, 60, '검사점', 'vza2-s vza2-b vza2-t-c4') + GA('vza2-t-a', XX(142, 40) + T2(142, 60, '장애', 'vza2-s vza2-b vza2-bd')) + T2(104, 26, '이후만', 'vza2-s vza2-b vza2-ac vza2-t-c'));
  TL.shd = MS('현재 페이지 테이블이 장애로 망가지면 그림자 페이지 테이블로 복구', T2(39, 12, '현재', 'vza2-s vza2-b') + T2(121, 12, '그림자', 'vza2-s vza2-b vza2-c2') +
    [0, 1, 2].map(function (i) { return R2(8, 14 + 14 * i, 62, 14, 'vza2-bx', 0) + R2(90, 14 + 14 * i, 62, 14, 'vza2-bx2', 0); }).join('') + R2(8, 28, 62, 14, 'vza2-t-bxb vza2-t-a', 0) +
    XX(39, 63, 'vza2-t-b') + GA('vza2-t-c', R2(88, 12, 66, 46, 'vza2-ro', 4) + P2('M86 64 H58', 'vza2-la') + AH(50, 64, 'l', 'vza2-ac')));

  // 조인 종류
  TL.jNat = MS('이름 같은 열끼리 잇고 같은 열은 한 번만 남김', COL(8, 24, ['', '', ''], 'vza2-bx2') + COL(32, 26, ['1', '2', '3'], 'vza2-bxa') +
    LKN(58, 34, 102, 14, 'vza2-la vza2-t-a') + LKN(58, 54, 102, 34, 'vza2-la vza2-t-a') + GA('vza2-t-f2', COL(102, 26, ['2', '3', '4'], 'vza2-bxa')) + COL(128, 24, ['', '', ''], 'vza2-bx2'));
  TL.jTh = MS('같음이 아닌 비교 조건 (A 가 B 보다 작음) 으로 이음', JA(['1', '2', '3']) + JB(['2', '3', null]) + JL(0, 0, 'vza2-l2 vza2-t-a') + JL(0, 1, 'vza2-l2 vza2-t-b') + JL(1, 1, 'vza2-l2 vza2-t-c') + T2(78, 60, '&lt;', 'vza2-b vza2-c2'));
  TL.jOut = MS('짝 없는 행 1 도 남기고 빈 쪽은 NULL', JA(['1', '2', '3']) + JB([null, '2', '3']) + JL(1, 1, 'vza2-la vza2-t-a') + JL(2, 2, 'vza2-la vza2-t-a') +
    GA('vza2-t-b', LKN(44, 14, 112, 14, 'vza2-lb vza2-dash') + R2(112, 6, 40, 16, 'vza2-t-bxb', 3) + T2(132, 18, 'NULL', 'vza2-s vza2-bd')));
  TL.jCr = MS('조건 없이 모든 짝: 2 행 × 3 행 = 6 줄', CEL(8, 14, 36, '1') + CEL(8, 38, 36, '2') + JB(['a', 'b', 'c']) +
    GA('vza2-t-a', LKN(44, 22, 112, 14, 'vza2-la') + LKN(44, 22, 112, 34, 'vza2-la')) + GA('vza2-t-b', LKN(44, 22, 112, 54, 'vza2-la') + LKN(44, 46, 112, 14, 'vza2-la')) +
    GA('vza2-t-c', LKN(44, 46, 112, 34, 'vza2-la') + LKN(44, 46, 112, 54, 'vza2-la')));
  TL.jSelf = MS('같은 사원 표를 별칭 두 개로 놓고 사원을 관리자와 이음', JA(['민', '준', '서']) + GA('vza2-t-a', COL(112, 40, ['민', '준', '서'], 'vza2-bx vza2-dash')) +
    JL(1, 0, 'vza2-l2 vza2-t-b') + JL(2, 0, 'vza2-l2 vza2-t-c'));
  // 서브쿼리
  var SQO = function (op) { return R2(6, 22, 40, 26, 'vza2-bxa', 4) + T2(26, 40, op, 'vza2-s vza2-b') + R2(104, 4, 52, 62, 'vza2-bx2 vza2-dash', 6); };
  TL.sq1 = MS('서브쿼리 결과 한 행이 = 비교로 들어감', SQO('=') + MVG('vza2-t-mv', 56, 0, R2(54, 25, 40, 20, 'vza2-bx2', 4) + T2(74, 40, '80', 'vza2-s vza2-b')));
  TL.sqN = MS('서브쿼리 결과 여러 행이 IN 으로 들어감', SQO('IN') + ['70', '80', '90'].map(function (v, i) { return MVG('vza2-t-mv', 56, 0, R2(54, 8 + 20 * i, 40, 16, 'vza2-bx2', 4) + T2(74, 21 + 20 * i, v, 'vza2-s vza2-b'), 'animation-delay:' + (0.3 * i).toFixed(1) + 's'); }).join(''));
  var NL3 = function (rx, lx, lab) { return R2(rx, 29, 152 - rx, 14, 'vza2-bxa vza2-t-gx', 3) + P2('M8 36 H152', 'vza2-lm') + C2(40, 36, 5, 'vza2-c2') + C2(72, 36, 5, 'vza2-c2') + C2(104, 36, 5, 'vza2-c2') + T2(lx, 60, lab, 'vza2-s vza2-b vza2-ac') + P2('M' + lx + ' 43 V48', 'vza2-la'); };
  TL.gtAll = MS('세 값 중 최댓값보다 큰 쪽', NL3(108, 104, '최댓값'));
  TL.gtAny = MS('세 값 중 최솟값보다 큰 쪽', NL3(44, 40, '최솟값'));
  TL.exi = MS('서브쿼리 결과가 한 행이라도 있으면 참', R2(14, 8, 84, 54, 'vza2-bx2 vza2-dash', 5) + R2(22, 18, 68, 14, 'vza2-bx vza2-t-a', 2) + CK(124, 32, 'vza2-t-b') + T2(124, 58, '참', 'vza2-s vza2-b vza2-okf vza2-t-b'));

  // 관계대수
  TL.sig = MS('조건에 맞는 행만 고름', MT(20, 4, 3, 4, 40, 15) + GA('vza2-t-a', R2(20, 19, 120, 15, 'vza2-bxo', 0) + R2(20, 49, 120, 15, 'vza2-bxo', 0)) + P2('M144 26 H154 M144 56 H154', 'vza2-ro vza2-t-a'));
  TL.pi = MS('필요한 열만 고름', MT(20, 4, 3, 4, 40, 15) + R2(60, 4, 40, 60, 'vza2-bx2 vza2-t-a', 0) + P2('M80 66 V69', 'vza2-l2'));
  TL.njoin = MS('공통 속성 열을 맞대어 두 표를 붙임', COL(34, 30, ['', '', ''], 'vza2-bx') + COL(64, 30, ['', '', ''], 'vza2-bxa') +
    MVG('vza2-t-mv', 44, 0, COL(64, 30, ['', '', ''], 'vza2-bxa') + COL(94, 30, ['', '', ''], 'vza2-bx2')));
  TL.div = MS('국어와 수학을 둘 다 가진 학번 1, 3 만 남음', [['1', ['국', '수'], 1], ['2', ['국'], 0], ['3', ['국', '수', '영'], 1]].map(function (r, i) {
    var y = 6 + 22 * i;
    return T2(10, y + 14, r[0], 'vza2-s vza2-b') + r[1].map(function (c, j) { return R2(22 + 20 * j, y, 18, 18, 'vza2-bx2', 3) + T2(31 + 20 * j, y + 14, c, 'vza2-s'); }).join('') +
      (r[2] ? CK(96, y + 9, 'vza2-t-b') : XX(96, y + 9, 'vza2-t-b'));
  }).join('') + T2(116, 41, '÷', 'vza2-b vza2-ac') + R2(126, 20, 30, 32, 'vza2-bxa', 4) + T2(141, 34, '국', 'vza2-s') + T2(141, 48, '수', 'vza2-s'));
  var PPL = [24, 60, 96, 132].map(function (x) { return C2(x, 28, 11, 'vza2-bx'); }).join('');
  TL.forall = MS('네 명 모두가 조건을 만족', PPL + [24, 60, 96, 132].map(function (x, i) { return CK(x, 28, 'vza2-i' + (20 + 10 * i)); }).join('') + T2(80, 62, '모두', 'vza2-s vza2-b vza2-ac vza2-i50'));
  TL.exist = MS('한 명이라도 조건을 만족하면 됨', PPL + C2(96, 28, 11, 'vza2-bxo vza2-t-a') + CK(96, 28, 'vza2-t-a') + T2(80, 62, '하나라도', 'vza2-s vza2-b vza2-c2 vza2-t-b'));

  // DB 설계 단계
  TL.dCon = MS('개체 사각형과 관계 마름모로 그린 E-R', R2(6, 22, 40, 26, 'vza2-t-e1', 0) + P2('M46 35 H58', 'vza2-lm') + '<path d="M80 18 L102 35 L80 52 L58 35 Z" class="vza2-bxa vza2-t-a"/>' +
    GA('vza2-t-b', P2('M102 35 H114', 'vza2-lm') + R2(114, 22, 40, 26, 'vza2-t-e1', 0)));
  TL.dLog = MS('정규화: 표 하나를 둘로 나누고 외래키로 이음', MT(8, 10, 2, 3, 32, 14) + MVG('vza2-t-m3', -16, 0, MT(88, 10, 2, 3, 32, 14)) +
    GA('vza2-t-c', P2('M40 54 V62 H112 V60', 'vza2-la') + AH(112, 53, 'u', 'vza2-ac')));
  TL.dPhy = MS('인덱스를 따라 디스크의 저장 위치로 바로 감', C2(30, 14, 6, 'vza2-bxa') + C2(14, 40, 5, 'vza2-bx') + C2(46, 40, 5, 'vza2-bxa') + P2('M26 19 L16 35 M34 19 L44 35', 'vza2-lm') +
    P2('M52 40 H100', 'vza2-la vza2-dash') + cyl(124, 22) + MVG('vza2-t-mv', -64, 0, C2(116, 40, 4, 'vza2-ac')) + T2(30, 64, '인덱스', 'vza2-s vza2-mu'));
  // E-R → 관계형
  TL.eT = MS('개체 하나가 테이블 하나가 됨', R2(8, 20, 48, 30, 'vza2-t-e1', 0) + T2(32, 40, '개체', 'vza2-s') + AR(60, 90, 35) + GA('vza2-t-b', MT(96, 12, 3, 3, 20, 15)));
  TL.e1N = MS('1:N 이면 N 쪽 표에 외래키 열이 생겨 1 쪽을 가리킴', MT(8, 12, 2, 3, 22, 15) + MT(92, 12, 2, 3, 22, 15) + GA('vza2-t-b', R2(136, 12, 22, 45, 'vza2-bx2', 0)) +
    GA('vza2-t-c', P2('M147 10 V5 H30 V6', 'vza2-l2') + AH(30, 12, 'd', 'vza2-c2')) + T2(30, 66, '1', 'vza2-b vza2-ac') + T2(114, 66, 'N', 'vza2-b vza2-ac'));
  TL.eNM = MS('N:M 이면 가운데 교차 테이블이 양쪽 키를 가짐', R2(4, 18, 36, 34, 'vza2-bx', 3) + R2(120, 18, 36, 34, 'vza2-bx', 3) + T2(22, 64, 'N', 'vza2-b vza2-ac') + T2(138, 64, 'M', 'vza2-b vza2-ac') +
    GA('vza2-t-b', R2(60, 18, 20, 34, 'vza2-bxa', 0) + R2(80, 18, 20, 34, 'vza2-bxa', 0)) +
    GA('vza2-t-c', P2('M58 35 H50', 'vza2-la') + AH(42, 35, 'l', 'vza2-ac') + P2('M102 35 H110', 'vza2-la') + AH(118, 35, 'r', 'vza2-ac')));
  // 함수적 종속
  var FKB = CEL(6, 8, 36, 'A', 'vza2-bxa', 22) + CEL(6, 40, 36, 'B', 'vza2-bxa', 22);
  TL.fdFull = MS('키 A 와 B 둘 다 있어야 C 가 정해짐', FKB + CEL(116, 24, 38, 'C', 'vza2-bxo', 22) + LKN(42, 19, 108, 33, 'vza2-la vza2-t-a') + LKN(42, 51, 108, 37, 'vza2-la vza2-t-b') + AH(116, 35, 'r', 'vza2-ac'));
  TL.fdPart = MS('키 일부 A 만으로 D 가 정해짐', FKB + CEL(116, 24, 38, 'D', 'vza2-t-bxb', 22) + LKN(42, 19, 108, 33, 'vza2-lb vza2-t-a') + AH(116, 35, 'r', 'vza2-bd'));
  TL.fdTr = MS('X 가 Y 를, Y 가 Z 를 정하면 X 가 Z 를 정함', CEL(4, 30, 34, 'X', 'vza2-bxa', 22) + CEL(63, 30, 34, 'Y', 'vza2-bx', 22) + CEL(122, 30, 34, 'Z', 'vza2-bx', 22) +
    GA('vza2-t-a', AR(40, 61, 41, 'vza2-la', 'vza2-ac')) + GA('vza2-t-b', AR(99, 120, 41, 'vza2-la', 'vza2-ac')) +
    GA('vza2-t-c', P2('M21 28 Q80 0 136 26', 'vza2-t-l4 vza2-dash') + AH(139, 29, 'd', 'vza2-t-c4')));

  // 분산 DB 투명성
  var SYS = R2(64, 6, 92, 58, 'vza2-lm vza2-dash', 8) + CY2(84, 24) + CY2(110, 24) + CY2(136, 24);
  var UA = USR + AR(32, 60, 34, 'vza2-la', 'vza2-ac');
  TL.tLoc = MS('이름만으로 요청하면 어느 사이트인지 몰라도 찾아감', UA + SYS + MVG('vza2-t-mv', -70, -2, C2(136, 36, 5, 'vza2-ac')));
  TL.tRep = MS('같은 데이터가 세 곳에 복제돼도 하나처럼', UA + SYS + [84, 110, 136].map(function (x, i) { return R2(x - 6, 30, 12, 8, 'vza2-bxa vza2-t-' + 'abc'.charAt(i), 1); }).join(''));
  TL.tCon = MS('두 트랜잭션이 동시에 들어와도 결과는 일관', USR + AR(32, 60, 28, 'vza2-la', 'vza2-ac') + AR(32, 60, 42, 'vza2-l2', 'vza2-c2') + SYS +
    MVG('vza2-t-mv', -44, 0, C2(100, 28, 4, 'vza2-ac')) + MVG('vza2-t-mv', -44, 0, C2(100, 42, 4, 'vza2-c2'), 'animation-delay:.3s') + CK(110, 56, 'vza2-t-c'));
  TL.tFail = MS('한 사이트가 고장 나도 다른 사이트로 처리', UA + SYS + XX(84, 34, 'vza2-t-a') + MVG('vza2-t-m2', -40, 0, C2(110, 36, 5, 'vza2-ac')) + CK(110, 56, 'vza2-t-c'));
  TL.tFrag = MS('한 테이블이 세 조각으로 나뉘어 각 사이트에 저장', UA + SYS + [['vza2-bxa', 76, 10], ['vza2-bx2', 102, 0], ['vza2-bxo', 128, -10]].map(function (p) { return MVG('vza2-t-mv', p[2], -18, R2(p[1], 30, 16, 8, p[0], 1)); }).join(''));
  TL.tMig = MS('데이터가 다른 사이트로 옮겨져도 응용은 그대로', UA + SYS + MVG('vza2-t-m3', -52, 0, R2(130, 30, 12, 8, 'vza2-bxa', 1)) + CK(46, 48));
  // OLAP
  var SB = [[14, 18], [28, 26], [42, 14], [56, 22]];
  TL.rollup = MS('작은 막대 넷이 큰 막대 하나로 요약', P2('M8 62 H152', 'vza2-lm') + GA('vza2-t-fo', SB.map(function (b) { return R2(b[0], 62 - b[1], 12, b[1], 'vza2-bxa', 1); }).join('')) +
    AR(76, 98, 40) + R2(104, 12, 40, 50, 'vza2-bxa vza2-t-b', 2));
  TL.drill = MS('큰 막대 하나가 작은 막대 넷으로 상세화', P2('M8 62 H152', 'vza2-lm') + R2(14, 12, 40, 50, 'vza2-bx2 vza2-t-fo', 2) + AR(62, 84, 40) +
    SB.map(function (b, i) { return R2(b[0] + 82, 62 - b[1], 12, b[1], 'vza2-bx2 vza2-t-' + 'abcc'.charAt(i), 1); }).join(''));
  TL.slice = MS('데이터 큐브에서 한 조각을 잘라 냄', '<path d="M60 24 L76 12 L116 12 L100 24 Z" class="vza2-bx"/><path d="M100 24 L116 12 L116 48 L100 60 Z" class="vza2-bx"/>' + R2(60, 24, 40, 36, 'vza2-bx', 0) +
    P2('M73 24 V60 M87 24 V60', 'vza2-lm') + R2(60, 24, 13, 36, 'vza2-lm vza2-dash', 0) + MVG('vza2-t-m3', 46, 0, R2(14, 24, 13, 36, 'vza2-bx2', 0) + '<path d="M14 24 L30 12 L43 12 L27 24 Z" class="vza2-bx2"/>'));
  TL.pivot = MS('행 축과 열 축을 돌려 바꿈', '<g class="vza2-t-pv" style="transform-origin:72px 35px">' + R2(44, 7, 56, 14, 'vza2-bxa', 0) + R2(44, 21, 14, 42, 'vza2-bx2', 0) + R2(58, 21, 42, 42, 'vza2-bx', 0) + P2('M72 21 V63 M86 21 V63 M58 35 H100 M58 49 H100', 'vza2-lm') + '</g>' +
    P2('M118 14 Q142 35 120 56', 'vza2-la') + AH(114, 56, 'l', 'vza2-ac'));

  // 이중화 · 백업
  var SRA = SRV(100, 4) + SRV(100, 38) + P2('M34 34 L96 18 M34 34 L96 52', 'vza2-lm') + USR;
  TL.actStb = MS('평소엔 한 서버만 서비스, 장애 시 대기 서버가 이어받음', SRA + R2(100, 4, 28, 28, 'vza2-ro', 3) + T2(146, 22, '활동', 'vza2-s vza2-b') + T2(146, 56, '대기', 'vza2-s vza2-mu') +
    GA('vza2-t-p1', MVG('vza2-t-mv', -52, 15, C2(90, 20, 4, 'vza2-ac'))) +
    GA('vza2-t-p2', XX(114, 18) + MVG('vza2-t-m2', -52, -15, C2(90, 50, 4, 'vza2-ac')) + R2(100, 38, 28, 28, 'vza2-ro', 3)));
  TL.actAct = MS('두 서버가 함께 서비스', SRA + R2(100, 4, 28, 28, 'vza2-ro', 3) + R2(100, 38, 28, 28, 'vza2-ro', 3) + T2(146, 22, '활동', 'vza2-s vza2-b') + T2(146, 56, '활동', 'vza2-s vza2-b') +
    MVG('vza2-t-mv', -52, 15, C2(90, 20, 4, 'vza2-ac')) + MVG('vza2-t-mv', -52, -15, C2(90, 50, 4, 'vza2-c2'), 'animation-delay:.4s'));
  var BKT = R2(120, 22, 36, 26, 'vza2-t-bx4', 4) + AR(98, 118, 35, 'vza2-l2', 'vza2-c2') + MVG('vza2-t-m3', -18, 0, R2(124, 31, 12, 8, 'vza2-bx2', 1));
  TL.hot = MS('사용자가 쓰는 중에도 백업 사본을 만듦', USR + AR(32, 62, 34, 'vza2-la', 'vza2-ac') + [0, 1].map(function (i) { return C2(40 + 12 * i, 34, 3, 'vza2-ac vza2-t-fl').replace('/>', ' style="animation-delay:' + (0.75 * i) + 's"/>'); }).join('') + cyl(80, 20) + BKT);
  TL.cold = MS('DB 를 멈춘 뒤 백업 사본을 만듦', USR + P2('M32 34 H62', 'vza2-lm vza2-dash') + XX(47, 34) + cyl(80, 20) + R2(74, 28, 4, 12, 'vza2-bxa', 1) + R2(82, 28, 4, 12, 'vza2-bxa', 1) + BKT);

  // 무결성
  TL.iEnt = MS('기본키에 NULL 이나 있는 값 P01 을 넣으면 거부', TRY('PK', ['P01'], [['NULL', 0], ['P01', 0]], false));
  TL.iRef = MS('외래키 P01 은 상품 표에 있어 통과, P99 는 없어 거부', TRY('상품', ['P01', 'P02'], [['P01', 1, '', 0], ['P99', 0]], false));
  TL.iDom = MS('1~5 범위: 5 는 통과, 6 은 거부', TRY('1~5', ['3'], [['5', 1, '5'], ['6', 0]], true));
  TL.iUsr = MS('업무 규칙 수량 재고 이하: 재고 3 에 2 는 통과, 5 는 거부', TRY('재고', ['3'], [['2', 1], ['5', 0]], false));
  TL.iNul = MS('이름에 값은 통과, 빈 값은 거부', TRY('이름', ['홍'], [['김', 1, '김'], ['빈 값', 0]], true));
  TL.iUnq = MS('이메일 a@x 가 이미 있어 거부, b@x 는 통과', TRY('이메일', ['a@x'], [['a@x', 0], ['b@x', 1, 'b@x']], true));
  TL.iKey = MS('표에는 행을 구별하는 키 열이 꼭 있음', MT(46, 12, 3, 4, 36, 14) + R2(46, 12, 36, 56, 'vza2-ra vza2-t-a', 0) +
    GA('vza2-t-a', C2(14, 34, 6, 'vza2-la') + P2('M20 34 H38 M32 34 V40 M37 34 V40', 'vza2-la')));

  // 반정규화 기법
  var T23 = function (x, cls) { return MT(x, 12, 2, 3, 18, 14, cls); };
  TL.dMerge = MS('두 테이블을 하나로 합침', T23(40) + MVG('vza2-t-mv', 30, 0, T23(76, 'vza2-bx2')));
  TL.dAdd = MS('원래 테이블 옆에 통계 테이블을 더함', MT(8, 10, 3, 4, 18, 13) + GA('vza2-t-a', AR(66, 92, 36)) +
    GA('vza2-t-b', R2(98, 10, 56, 16, 'vza2-bx2', 0) + T2(126, 23, '통계', 'vza2-s vza2-b') + R2(98, 26, 56, 26, 'vza2-bx', 0)));
  TL.dCol = MS('다른 테이블의 칼럼을 복사해 넣어 조인을 줄임', T23(10) + R2(46, 12, 18, 42, 'vza2-bx vza2-dash', 0) + T23(106, 'vza2-bx2') + R2(124, 26, 18, 28, 'vza2-t-bx4', 0) +
    MVG('vza2-t-m3', 78, 0, R2(46, 26, 18, 28, 'vza2-t-bx4', 0)));
  TL.dRel = MS('A 와 C 사이에 바로 가는 관계를 더함', CEL(4, 38, 34, 'A', 'vza2-bx', 22) + CEL(63, 38, 34, 'B', 'vza2-bx', 22) + CEL(122, 38, 34, 'C', 'vza2-bx', 22) +
    P2('M38 49 H63 M97 49 H122', 'vza2-lm') + GA('vza2-t-b', P2('M21 36 Q80 2 139 36', 'vza2-la')));

  // 옵티마이저
  TL.rbo = MS('정해진 우선순위 1 번 규칙으로 실행 계획을 고름', [0, 1, 2].map(function (i) { return R2(8, RY[i], 82, 16, 'vza2-bx', 3) + T2(18, RY[i] + 13, String(i + 1), 'vza2-s vza2-b') + P2('M30 ' + (RY[i] + 8) + ' H82', 'vza2-lm'); }).join('') +
    R2(8, 6, 82, 16, 'vza2-ra vza2-t-a', 3) + GA('vza2-t-b', AR(92, 108, 14, 'vza2-la', 'vza2-ac')) + R2(112, 4, 44, 22, 'vza2-bxa', 4) + T2(134, 20, '계획', 'vza2-s vza2-b'));
  TL.cbo = MS('비용 막대 중 가장 짧은 실행 계획을 고름', [70, 40, 56].map(function (w, i) { return R2(8, RY[i], w, 16, i === 1 ? 'vza2-bxo vza2-t-gx' : 'vza2-bx2 vza2-t-gx', 3); }).join('') +
    GA('vza2-t-b', R2(6, 24, 44, 20, 'vza2-ro', 4) + AR(54, 108, 34, 'vza2-la', 'vza2-ac')) + R2(112, 23, 44, 22, 'vza2-bxa', 4) + T2(134, 39, '계획', 'vza2-s vza2-b'));

  // ---- 1. 절차형 SQL ----
  // 커서: 단계 강조가 DECLARE → OPEN → FETCH → CLOSE 로 이동, FETCH 동안 화살표가 결과 행을 한 행씩 내려감
  var curCss =
    '@keyframes vza2-cd{0%,11%{opacity:1}13%,100%{opacity:0}}' +
    '@keyframes vza2-co{0%,11%{opacity:0}13%,24%{opacity:1}26%,100%{opacity:0}}' +
    '@keyframes vza2-cf{0%,24%{opacity:0}26%,80%{opacity:1}82%,100%{opacity:0}}' +
    '@keyframes vza2-cc{0%,80%{opacity:0}82%,98%{opacity:1}100%{opacity:0}}' +
    '@keyframes vza2-cr{0%,12%{opacity:.12}18%,82%{opacity:1}90%,100%{opacity:.35}}' +
    '@keyframes vza2-cp{0%,25%{opacity:0;transform:translateY(0)}27%,37%{opacity:1;transform:translateY(0)}41%,51%{opacity:1;transform:translateY(26px)}55%,65%{opacity:1;transform:translateY(52px)}69%,80%{opacity:1;transform:translateY(78px)}83%,100%{opacity:0;transform:translateY(78px)}}' +
    AN('vza2-cd') + AN('vza2-co') + AN('vza2-cf') + AN('vza2-cc') + AN('vza2-cr') + AN('vza2-cp');
  var curSvg = (function () {
    var s = '', an = ['vza2-cd', 'vza2-co', 'vza2-cf', 'vza2-cc'], rows = '';
    ['DECLARE', 'OPEN', 'FETCH', 'CLOSE'].forEach(function (n, i) {
      var x = 8 + 88 * i;
      s += R2(x, 10, 80, 30, 'vza2-bx', 15) + R2(x, 10, 80, 30, 'vza2-bxa vza2-ov ' + an[i], 15) + T2(x + 40, 30, n, 'vza2-b');
    });
    s += T2(180, 60, 'SELECT 결과 = 여러 행', 'vza2-s vza2-mu');
    for (var k = 0; k < 4; k++) rows += R2(60, 68 + 26 * k, 240, 24, 'vza2-bx', 4) + T2(180, 85 + 26 * k, '행 ' + (k + 1), 'vza2-s');
    s += G2('vza2-cr', rows);
    s += G2('vza2-cp', R2(57, 66, 246, 28, 'vza2-ra', 5) + '<polygon points="34,72 48,80 34,88" class="vza2-ac"/>' + T2(330, 85, '읽기', 'vza2-s vza2-b vza2-ac'));
    s += T2(180, 192, 'FETCH 한 번 = 한 행 처리', 'vza2-s vza2-mu');
    return SV(360, 200, '커서: DECLARE, OPEN 다음 FETCH 로 결과 행을 한 행씩 읽고 CLOSE', s);
  })();
  // ---- 기출 보강 그림 (COVER_GUIDE) — keyframes 접두사 vza2-cv ----
  // 행(또는 뷰)이 흐려졌다 돌아옴: 멈추면 다 보이는 기본 상태
  var cvCss = '@keyframes vza2-cvr{0%,20%{opacity:1}32%,78%{opacity:.08}90%,100%{opacity:1}}' + AN('vza2-cvr');
  // DELETE(행만) vs DROP(구조까지)
  var cvDelSvg = (function () {
    var s = '';
    [[20, 'DELETE FROM 주문;', '행만 지움 · 구조 남음', true], [200, 'DROP TABLE 주문;', '구조까지 제거', false]].forEach(function (c) {
      var x = c[0], rows = '';
      ['1 · 펜', '2 · 책', '3 · 컵'].forEach(function (t, i) { rows += R2(x, 40 + 24 * i, 140, 24, 'vza2-bx', 0) + T2(x + 70, 57 + 24 * i, t, 'vza2-s'); });
      var head = R2(x, 16, 140, 24, 'vza2-bxa', 0) + T2(x + 70, 33, '번호 · 상품', 'vza2-s vza2-b');
      s += c[3] ? head + R2(x, 40, 140, 72, 'vza2-lm vza2-dash', 0) + G2('vza2-cvr', rows) : G2('vza2-cvr', head + rows);
      s += T2(x + 70, 136, c[1], 'vza2-s vza2-b') + T2(x + 70, 156, c[2], 'vza2-s vza2-b ' + (c[3] ? 'vza2-c2' : 'vza2-bd'));
    });
    return SV(360, 166, 'DELETE 는 행만 지우고 표의 틀은 남지만, DROP 은 표 전체가 사라짐', s);
  })();
  // DROP VIEW … CASCADE: 기대어 만든 뷰까지 함께 사라짐, 기본 테이블은 그대로
  var cvViewSvg = (function () {
    var s = R2(8, 30, 112, 40, 'vza2-bx2', 6) + T2(64, 55, '기본 테이블', 'vza2-s vza2-b') +
      P2('M120 50 H148', 'vza2-lm') + AH(156, 50, 'r', 'vza2-ac') +
      G2('vza2-cvr', R2(158, 30, 90, 40, 'vza2-bxa', 6) + T2(203, 55, 'V_A', 'vza2-b') +
        P2('M248 50 H276', 'vza2-lm') + AH(284, 50, 'r', 'vza2-ac') + R2(286, 30, 90, 40, 'vza2-bxa', 6) + T2(331, 55, 'V_B', 'vza2-b'));
    s += T2(64, 96, '그대로', 'vza2-s vza2-b vza2-c2') + T2(267, 96, 'V_A · V_B 함께 삭제', 'vza2-s vza2-b vza2-bd') + T2(267, 18, 'DROP VIEW V_A CASCADE', 'vza2-s vza2-b');
    return SV(386, 106, 'V_A 를 CASCADE 로 지우면 V_A 에 기대어 만든 V_B 도 함께 지워지고 기본 테이블은 남음', s);
  })();
  // BETWEEN 160 AND 170: 양 끝 포함 (채운 점)
  var cvBtwSvg = (function () {
    var s = P2('M20 44 H340', 'vza2-lm');
    [150, 155, 160, 165, 170, 175, 180].forEach(function (v, i) {
      var x = Math.round(20 + i * 53.33);
      s += P2('M' + x + ' 38 V50', 'vza2-lm') + T2(x, 72, v, 'vza2-s');
    });
    s += P2('M127 44 H233', 'vza2-ra') + C2(127, 44, 7, 'vza2-ac') + C2(233, 44, 7, 'vza2-ac') +
      T2(127, 22, '>= 160', 'vza2-s vza2-b vza2-ac') + T2(233, 22, '&lt;= 170', 'vza2-s vza2-b vza2-ac');
    return SV(360, 82, 'BETWEEN 160 AND 170 은 160 이상 170 이하로 양 끝을 포함', s);
  })();

  V['절차형 SQL (프로시저 · 트리거 · 함수)'] = vz([
    sec('절차형 SQL = SQL + 절차 기능, DBMS 안에서 실행', pills(['<b>+</b> 변수·조건·반복', 'Oracle PL/SQL', 'SQL Server T-SQL', '서버 안 실행 → 네트워크 왕복 ↓'])),
    tsec('네 종류: 어떻게 실행되나', row(2, [
      MB(TL.proc, box(k('프로시저'), '<b>CALL / EXECUTE</b> 로 호출<br>일련의 작업 처리<br>반환값 없어도 됨<br>OUT 매개변수 → 여러 값', 'c1')),
      MB(TL.func, box(k('사용자 정의 함수'), 'SQL 문 안에서 호출<br><code>SELECT 세금(가격)</code><br><b>RETURN 값 하나 반환</b><br>조회·계산용 (DML 변경 X)', 'c2')),
      MB(TL.trig, box(k('트리거'), 'INSERT·UPDATE·DELETE<br><b>이벤트 → 자동 실행</b><br>BEFORE / AFTER<br>행 단위 FOR EACH ROW (NEW·OLD) / 문장 단위<br>무결성 유지·로그 기록', 'c3')),
      MB(TL.evt, box(k('이벤트'), '<b>정해진 시각·주기</b> 자동 (스케줄러)<br><code>CREATE EVENT … ON SCHEDULE EVERY 1 DAY</code> (MySQL)', 'c4'))
    ])),
    sec('블록 구성', aflow([
      box(k('DECLARE'), '선언부: 이름·변수·커서', 'c1', '1'),
      box(k('BEGIN … END'), '실행부: IF·LOOP·WHILE, SQL, COMMIT/ROLLBACK', 'c2', '2'),
      box(k('EXCEPTION'), '예외 처리 (선택)', 'c4', '3')
    ])),
    sec('커서: 여러 행 결과를 한 행씩', fig(curCss, curSvg,
      k('DECLARE') + ' → ' + k('OPEN') + ' → ' + k('FETCH') + ' (한 행씩 반복) → ' + k('CLOSE') + ' · 여러 행 결과를 <b>한 행씩</b> 처리')),
    tsec('오류 처리', row(2, [
      MB(TL.plsql, box('PL/SQL', '<code>EXCEPTION WHEN 오류 THEN …</code>', 'c1')),
      MB(TL.mysql, box('MySQL', '<code>DECLARE CONTINUE|EXIT HANDLER FOR SQLEXCEPTION</code><br>CONTINUE = 처리 후 계속<br>EXIT = 블록 종료', 'c2'))
    ]) + pills(['직접 오류 발생: <b>RAISE</b> / <b>SIGNAL</b>', '처리 안 한 오류 → 블록 중단'])),
    sec('트리거 예: 주문 넣으면 재고 자동 감소', code('CREATE TRIGGER 주문_후 AFTER INSERT ON 주문\nFOR EACH ROW\nBEGIN\n  UPDATE 재고 SET 수량 = 수량 - NEW.수량 WHERE 상품 = NEW.상품;\nEND;') +
      flow([box('주문 INSERT'), box('트리거 자동'), box('재고 수량 − NEW.수량')])),
    trap('트리거는 사용자가 호출 X (이벤트로 자동) · 트리거 안 COMMIT·ROLLBACK 불가 (교재: "DCL 사용 불가") · 값을 <b>반드시 반환</b> = 함수')
  ]);

  // ---- 2. SQL 분류 ----
  V['SQL 분류'] = vz([
    tsec('세 가지 묶음', row(3, [
      MB(TL.ddl, box('DDL 정의', 'CREATE · ALTER · DROP · TRUNCATE', 'c1')),
      MB(TL.dml, box('DML 조작', 'SELECT · INSERT · UPDATE · DELETE', 'c2')),
      MB(TL.dcl, box('DCL 제어', 'GRANT · REVOKE · COMMIT · ROLLBACK · SAVEPOINT', 'c3'))
    ])),
    sec('예문', code("INSERT INTO 학생(학번, 이름) VALUES (1, '홍길동');\nUPDATE 학생 SET 학년 = 2 WHERE 학번 = 1;\nDELETE FROM 학생 WHERE 학번 = 1;\nALTER TABLE 학생 ADD 주소 VARCHAR(50);\nDROP TABLE 학생 CASCADE;\nDROP TABLE 학생 RESTRICT;\nGRANT SELECT ON 학생 TO 김철수 WITH GRANT OPTION;\nREVOKE SELECT ON 학생 FROM 김철수 CASCADE;")),
    tsec('DROP 옵션', vs(MB(TL.cas, box('CASCADE', '참조하는 것까지 삭제', 'ok')), MB(TL.res, box('RESTRICT', '참조되면 삭제 거부', 'bad')))),
    tsec('헷갈리는 짝', vs(MB(TL.alter, box('ALTER (DDL)', '테이블 <b>구조</b> 변경', 'c1')), MB(TL.upd, box('UPDATE (DML)', '<b>값</b> 변경', 'c2'))) +
      vs(box('DELETE', 'DML', 'c2'), box('DROP', 'DDL', 'c1'))),
    sec('WHERE 없는 DELETE ≠ DROP', fig(cvCss, cvDelSvg, '<b>DELETE</b>(DML): 조건 없으면 <b>모든 행</b>만 지움, 테이블 구조는 남음 / <b>DROP</b>(DDL): 구조까지 제거')),
    sec('무엇을 다루나', row(2, [
      box('DDL 이 정의하는 것', k('스키마') + ' · ' + k('도메인') + ' · 테이블 · 뷰 · 인덱스<br>정의 CREATE · 변경 ALTER · 삭제 DROP', 'c1'),
      box('DCL 이 맡는 일', k('보안') + ' · ' + k('무결성') + ' · ' + k('회복') + ' · ' + k('병행 제어') + '<br>(데이터 구조 정의는 DDL)', 'c3')
    ])),
    sec('문법 짝 (키워드 위치)', code("INSERT INTO 표 (열) VALUES (값);\nUPDATE 표 SET 열 = 값 WHERE 조건;\nDELETE FROM 표 WHERE 조건;\nGRANT 권한 ON 표 TO 사용자;\nREVOKE 권한 ON 표 FROM 사용자;\nGRANT CREATE TABLE TO 사용자;  -- 시스템 권한: ON 없음") +
      row(2, [
        box(k('GRANT') + ' … TO', '권한 주기<br><code>WITH GRANT OPTION</code> = 받은 권한을 <b>남에게도 줄 수 있음</b>', 'c3'),
        box(k('REVOKE') + ' … FROM', '권한 회수 (열 이름 바꾸기 아님)', 'c3'),
        box(k('COMMIT'), '작업 결과 <b>확정</b>', 'ok'),
        box(k('ROLLBACK'), '취소 → <b>이전 상태로</b> 되돌림', 'bad')
      ])),
    trap('구조 변경 = ALTER(DDL), 값 변경 = UPDATE(DML). DELETE 는 DML, DROP 은 DDL. 주기 = GRANT … TO, 회수 = REVOKE … FROM')
  ]);

  // ---- 3. SELECT 문 ----
  // 5행 표를 한 줄씩 훑으며 세기: COUNT(*) 는 5, COUNT(전화) 는 NULL 줄을 빼고 4
  var cntCss = '@keyframes vza2-sw{0%,8%{transform:translateY(0)}18%{transform:translateY(22px)}28%{transform:translateY(44px)}38%{transform:translateY(66px)}48%,100%{transform:translateY(88px)}}' +
    AN('vza2-sw', 'transform:translateY(88px)');
  var cntSvg = (function () {
    var s = R2(20, 10, 90, 22, 'vza2-bxa', 0) + R2(110, 10, 90, 22, 'vza2-bxa', 0) + T2(65, 26, '이름', 'vza2-s vza2-b') + T2(155, 26, '전화', 'vza2-s vza2-b');
    ['가', '나', '다', '라', '마'].forEach(function (n, k) {
      var y = 32 + 22 * k;
      s += R2(20, y, 90, 22, 'vza2-bx', 0) + R2(110, y, 90, 22, 'vza2-bx', 0) + T2(65, y + 16, n, 'vza2-s') +
        (k === 2 ? T2(155, y + 16, 'NULL', 'vza2-s vza2-b vza2-bd') : T2(155, y + 16, '있음', 'vza2-s'));
    });
    s += R2(17, 31, 186, 24, 'vza2-ra vza2-sw', 4);
    s += T2(285, 44, 'COUNT(*)', 'vza2-b') + T2(285, 68, '= 5 (행 수)', 'vza2-b vza2-ac vza2-i50');
    s += T2(285, 106, 'COUNT(전화)', 'vza2-b') + T2(285, 130, '= 4', 'vza2-b vza2-c2 vza2-i50') + T2(285, 150, 'NULL 행 제외', 'vza2-s vza2-b vza2-bd vza2-i50');
    return SV(360, 160, '다섯 행 중 전화가 NULL 인 행이 하나: COUNT(*) 는 5, COUNT(전화) 는 4', s);
  })();
  V['SELECT 문'] = vz([
    sec('문법', code('SELECT [DISTINCT] 열, 집계함수\nFROM 테이블\nWHERE 조건\nGROUP BY 열\nHAVING 그룹 조건\nORDER BY 열 [ASC | DESC];')),
    sec('실행 순서 (쓰는 순서와 다름)', aflow([
      box(k('FROM'), '', 'c1', '1'), box(k('WHERE'), '', 'c1', '2'), box(k('GROUP BY'), '', 'c2', '3'),
      box(k('HAVING'), '', 'c2', '4'), box(k('SELECT'), '', 'c3', '5'), box(k('ORDER BY'), '', 'c4', '6')
    ])),
    tsec('조건 · 집계 · 정렬', row(2, [
      MB(TL.agg, box('집계 함수', 'COUNT SUM AVG MAX MIN<br>집계 조건은 <b>HAVING</b> 에', 'c2')),
      MB(TL.like, box('조건 연산', "<code>LIKE '김%'</code>: % 여러 글자, _ 한 글자<br>BETWEEN a AND b · IN (…) · IS NULL", 'c1')),
      MB(TL.ord, box('ORDER BY', '기본값 = <b>ASC</b> (오름차순)', 'c4')),
      MB(TL.set, box('집합', 'UNION (중복 제거) · UNION ALL · INTERSECT · EXCEPT/MINUS', 'c3')),
      MB(TL.jEq, box('조인', 'INNER · LEFT/RIGHT/FULL OUTER · CROSS · SELF', 'c1'))
    ])),
    sec('COUNT 차이', fig(cntCss, cntSvg, 'COUNT(*): NULL 포함 <b>행 수</b> / COUNT(열): 그 열이 <b>NULL 인 행 제외</b>')),
    sec('LEFT OUTER JOIN 행 수', flow([
      box('짝지어진 행 수', '한 행이 여러 번 짝지면 그만큼', 'c1'),
      '<span class="vz-arr">+</span>' + box('짝 없는 왼쪽 행 수', '오른쪽 열은 NULL', 'c4')
    ]).replace('<span class="vz-arr">→</span><span class="vz-arr">+</span>', '<span class="vz-arr">+</span>')),
    sec('BETWEEN = 양 끝 포함', fig('', cvBtwSvg, '<code>' + k('BETWEEN') + ' 160 AND 170</code> = <code>&gt;= 160 AND &lt;= 170</code> · 반드시 <b>AND</b> 로 (OR X)')),
    sec('WHERE · 중복 · 정렬', row(2, [
      box(k('IS NULL') + ' / IS NOT NULL', 'NULL 검사는 이것만<br><code>= NULL</code>, <code>!= NULL</code> X', 'c1'),
      box('논리 연산자', k('AND') + ' · ' + k('OR') + ' · ' + k('NOT') + ' (이 셋뿐)', 'c1'),
      box(k('DISTINCT'), '<b>SELECT 절</b>에 (WHERE X)<br>예) 부서 값 40행 → 종류 3행', 'c2'),
      box(k('DESC'), '큰 것부터 (내림차순)<br>ASC = 작은 것부터 (기본값)', 'c4')
    ])),
    sec('WHERE 안의 서브쿼리 (안쪽 먼저)', row(3, [
      box('<code>= (SELECT …)</code>', '결과 <b>값 하나</b>와 비교', 'c3'),
      box('<code>' + k('IN') + ' (SELECT …)</code>', '결과 <b>목록</b> 안에 있나', 'c3'),
      box('<code>' + k('EXISTS') + ' (SELECT …)</code>', '<b>한 행이라도</b> 있으면 참', 'c3')
    ])),
    trap('NULL 은 = 로 비교 못 함 → IS NULL. DISTINCT 가 없으면 중복 값도 행 수만큼 다 나옴')
  ]);

  // ---- 4. 윈도우 함수 · 그룹 함수 ----
  // ROLLUP/CUBE 묶음 격자: 앞 절반은 ROLLUP 경로를 점이 따라가고 (B) 가 흐려짐, 뒤 절반은 CUBE 로 (B) 까지 켜짐
  var rcCss =
    '@keyframes vza2-rub{0%,45%{opacity:.25}52%,100%{opacity:1}}' +
    '@keyframes vza2-rux{0%,45%{opacity:1}50%,100%{opacity:0}}' +
    '@keyframes vza2-rug{0%,50%{opacity:0}56%,94%{opacity:1}100%{opacity:0}}' +
    '@keyframes vza2-rud{0%{opacity:0;transform:translate(150px,46px)}5%{opacity:.9;transform:translate(150px,46px)}18%{opacity:.9;transform:translate(96px,80px)}28%{opacity:.9;transform:translate(96px,114px)}42%{opacity:.9;transform:translate(150px,148px)}46%,100%{opacity:0;transform:translate(150px,148px)}}' +
    AN('vza2-rub') + AN('vza2-rux') + AN('vza2-rug') + AN('vza2-rud');
  var rcSvg = (function () {
    var s = P2('M150 46 L96 80 M96 114 L150 148', 'vza2-la');
    s += G2('vza2-rub', P2('M210 46 L264 80 M264 114 L210 148', 'vza2-l2 vza2-dash') + R2(246, 80, 84, 34, 'vza2-bx2 vza2-dash', 6) +
      T2(288, 102, '(B)', 'vza2-b') + T2(288, 134, 'CUBE에만', 'vza2-s vza2-b vza2-c2'));
    s += R2(242, 76, 92, 42, 'vza2-r2 vza2-ov vza2-rug', 8);
    s += R2(138, 12, 84, 34, 'vza2-bxa', 6) + T2(180, 34, '(A, B)', 'vza2-b');
    s += R2(30, 80, 84, 34, 'vza2-bxa', 6) + T2(72, 102, '(A)', 'vza2-b');
    s += R2(138, 148, 84, 34, 'vza2-bxa', 6) + T2(180, 170, '() 총계', 'vza2-b');
    s += T2(288, 154, 'ROLLUP엔 없음', 'vza2-s vza2-b vza2-bd vza2-ov vza2-rux');
    s += P2('M16 200 H40', 'vza2-la') + T2(46, 205, 'ROLLUP = 3개 (n+1)', 'vza2-s', 'start');
    s += P2('M196 200 H220', 'vza2-l2 vza2-dash') + T2(226, 205, 'CUBE = 4개 (2ⁿ)', 'vza2-s', 'start');
    s += C2(0, 0, 6, 'vza2-ac vza2-ov vza2-rud');
    return SV(360, 214, 'ROLLUP(A,B)는 (A,B), (A), 총계 세 묶음이고 (B) 소계는 CUBE 에만 있음', s);
  })();
  V['윈도우 함수 · 그룹 함수'] = vz([
    tsec('행 수가 줄어드나?', vs(
      MB(TL.grp, box('GROUP BY', '그룹당 <b>1행</b>으로 줄어듦', 'c2')),
      MB(TL.win, box('윈도우 함수 (OLAP)', '<b>행마다</b> 순위·누계를 붙임<br>원래 행 수 그대로', 'c1'))) +
      pills(['<code>함수() OVER (PARTITION BY 묶을 열 ORDER BY 정렬 열)</code>'])),
    sec('순위 함수: 공동 3등 다음은?', row(3, [
      box(k('RANK'), '<span class="vz2-seq">1,2,3,3,<b>5</b></span><br>공동 순위 뒤 건너뜀', 'c1'),
      box(k('DENSE_RANK'), '<span class="vz2-seq">1,2,3,3,<b>4</b></span><br>안 건너뜀', 'c2'),
      box(k('ROW_NUMBER'), '<span class="vz2-seq">1,2,3,4,5</span><br>고유 번호', 'c3')
    ])),
    tsec('그 밖의 윈도우 함수', row(3, [
      MB(TL.cum, box('집계', 'SUM · AVG · COUNT · MAX · MIN <code>OVER(…)</code> → 누적 합계 등', 'c4')),
      MB(TL.lag, box('행 순서', 'LAG (앞 행 값) · LEAD (뒤 행 값) · FIRST_VALUE · LAST_VALUE', 'c1')),
      MB(TL.ntile, box('비율', 'PERCENT_RANK · CUME_DIST · NTILE(n) (n개 구간) · RATIO_TO_REPORT', 'c2'))
    ])),
    sec('그룹 함수: GROUP BY 확장, 소계·총계 행 추가', fig(rcCss, rcSvg,
      k('ROLLUP(A, B)') + ': (A,B) → (A) → () 총계 · 오른쪽부터 하나씩 뺌 · <b>n+1</b> 개 그룹 · 열 순서가 결과를 바꿈 · (B) 만의 소계 <b>없음</b><br>' +
      k('CUBE(A, B)') + ': <b>모든 조합</b> (A,B) (A) (B) () · <b>2<sup>n</sup></b> 개 그룹') +
      box(k('GROUPING SETS((A),(B))'), '적은 묶음만 따로 집계<br>() 를 안 적으면 총계 없음', 'c3') + pills(['<code>GROUPING(열)</code> = <b>1</b>: 소계·총계로 합쳐진 행', '= 0: 아님'])),
    sec('예문: 순위 + 부서별 누계', code('SELECT 이름, 급여,\n       RANK() OVER (ORDER BY 급여 DESC) AS 순위,\n       SUM(급여) OVER (PARTITION BY 부서 ORDER BY 급여 DESC\n                       ROWS UNBOUNDED PRECEDING) AS 부서누계\nFROM 사원;')),
    trap('GROUP BY 는 그룹당 1행, 윈도우 함수는 <b>원래 행 수 그대로</b>. ROLLUP(A,B) 에 (B) 만의 소계는 없다 — 그건 CUBE')
  ]);

  // ---- 5. 테이블 생성 · 칼럼 속성 ----
  // 세 표: DELETE 는 조건 행만, TRUNCATE 는 모든 행(구조 남음), DROP 은 표 전체가 차례로 사라짐
  var delCss =
    '@keyframes vza2-dl{0%,10%{opacity:1;fill:var(--paper)}16%,24%{opacity:1;fill:var(--bad-soft)}32%,92%{opacity:.15;fill:var(--bad-soft)}100%{opacity:1;fill:var(--paper)}}' +
    '@keyframes vza2-dt{0%,36%{opacity:1;fill:var(--paper)}42%,48%{opacity:1;fill:var(--bad-soft)}56%,92%{opacity:.15;fill:var(--bad-soft)}100%{opacity:1;fill:var(--paper)}}' +
    '@keyframes vza2-dd{0%,62%{opacity:1}74%,92%{opacity:.15}100%{opacity:1}}' +
    '.vza2-anim .vza2-gone{opacity:.15;fill:var(--bad-soft)}' + AN('vza2-dl') + AN('vza2-dt') + AN('vza2-dd', 'opacity:.15');
  var delSvg = (function () {
    var s = '', xs = [10, 130, 250];
    var tbl = function (x, gone) {
      var t = R2(x, 14, 100, 22, 'vza2-bxa', 3) + T2(x + 50, 30, '구조', 'vza2-s vza2-b');
      for (var k = 0; k < 4; k++) t += R2(x, 36 + 16 * k, 100, 16, 'vza2-bx' + (gone(k) ? ' vza2-gone ' + gone(k) : ''), 0);
      return t;
    };
    s += tbl(10, function (k) { return k % 2 ? 'vza2-dl' : ''; });
    s += tbl(130, function () { return 'vza2-dt'; });
    s += G2('vza2-dd', tbl(250, function () { return ''; })) + R2(250, 14, 100, 86, 'vza2-lm vza2-dash', 3);
    [['DELETE', 'DML · 일부 행', '롤백 가능'], ['TRUNCATE', 'DDL · 전체 행', '구조는 남김'], ['DROP', 'DDL · 구조까지', '테이블 제거']].forEach(function (l, i) {
      s += T2(xs[i] + 50, 124, l[0], 'vza2-b') + T2(xs[i] + 50, 143, l[1], 'vza2-s') + T2(xs[i] + 50, 161, l[2], 'vza2-s vza2-mu');
    });
    return SV(360, 170, 'DELETE 는 일부 행, TRUNCATE 는 전체 행을 지우고 구조는 남김, DROP 은 테이블 구조까지 제거', s);
  })();
  V['테이블 생성 · 칼럼 속성'] = vz([
    sec('CREATE TABLE 예', code('CREATE TABLE 수강 (\n  학번  CHAR(8)     NOT NULL,\n  과목  VARCHAR(20) NOT NULL,\n  점수  INT DEFAULT 0 CHECK (점수 BETWEEN 0 AND 100),\n  PRIMARY KEY (학번, 과목),\n  FOREIGN KEY (학번) REFERENCES 학생(학번) ON DELETE CASCADE\n);')),
    tsec('제약조건', row(2, [
      MB(TL.pk, box(k('PRIMARY KEY'), '= UNIQUE + NOT NULL<br>테이블당 하나', 'c1')),
      MB(TL.uq, box(k('UNIQUE'), '중복 불가<br><b>NULL 은 허용</b>', 'c2')),
      MB(TL.nn, box('NOT NULL / DEFAULT', '빈 값 금지 / 값 안 주면 기본값', 'c4')),
      MB(TL.ck, box(k('CHECK'), '조건 만족해야 입력<br>(도메인 무결성)', 'c3')),
      MB(TL.fk, box(k('FOREIGN KEY'), '다른 테이블 기본키 참조<br>(참조 무결성)', 'c1'))
    ])),
    tsec('칼럼 속성 정하기', pills(['데이터 타입·길이', 'NULL 허용 여부', '기본값', '제약조건']) +
      vs(MB(TL.chr, box(k('CHAR(n)'), '<b>고정</b> 길이, 남는 자리 공백<br>코드·주민번호 (길이 일정)', 'c1')),
         MB(TL.vch, box(k('VARCHAR(n)'), '<b>가변</b> 길이<br>이름·주소', 'c2'))) +
      row(2, [
        box('숫자 · 날짜', 'INT · DECIMAL(p,s): 전체 p자리, 소수 s자리<br>DATE · TIMESTAMP', 'c4'),
        box('같은 뜻 = 같은 타입', '테이블 달라도 <b>타입·길이 같게</b><br>(조인·비교 시 형변환 방지)', 'c3'),
        box('<code>CREATE DOMAIN</code>', '값 범위 (타입+기본값+CHECK) 미리 정의해 재사용', 'c1')
      ])),
    sec('지우는 범위', fig(delCss, delSvg,
      '<b>DELETE</b> DML · 조건으로 일부 행 · 롤백 가능 / <b>TRUNCATE</b> DDL · 전체 행 · 구조는 남김 / <b>DROP</b> DDL · 테이블 구조까지 제거')),
    sec('무결성 구현 방법', vs(box('선언적', 'DDL 제약조건', 'c1'), box('절차적', '트리거, 응용 프로그램 코드', 'c2'))),
    sec('처음 만들기 vs 만든 뒤 바꾸기', vs(
      box(k('CREATE TABLE'), '처음 정의: 열·타입 · NOT NULL · PK · CHECK · FK', 'c1'),
      box(k('ALTER TABLE'), '만든 뒤 구조 변경: <code>ADD</code> 열 추가 · 열 타입 변경', 'c2'), '→') +
      trap('열(칸) 추가 = ALTER TABLE … ADD. INSERT 는 <b>행(데이터)</b> 추가'))
  ]);

  // ---- 6. 트랜잭션 ACID ----
  // 두 시간 축: 갱신 분실(T2 갱신이 T1 갱신을 덮음) / 커밋 전 값을 T2 가 읽고 T1 롤백 → T2 도 롤백
  var anoSvg = (function () {
    var s = T2(10, 18, '갱신 분실 <tspan class="vza2-s vza2-mu">Lost Update</tspan>', 'vza2-b vza2-bd', 'start');
    s += T2(24, 49, 'T1', 'vza2-b') + P2('M44 44 H340', 'vza2-lm') + R2(44, 60, 296, 24, 'vza2-bx', 4) + T2(22, 77, '데이터', 'vza2-s vza2-mu') +
      T2(24, 109, 'T2', 'vza2-b') + P2('M44 104 H340', 'vza2-lm');
    s += G2('vza2-i10', C2(120, 44, 5, 'vza2-ac') + P2('M120 49 V54', 'vza2-la') + AH(120, 60, 'd', 'vza2-ac') + T2(120, 36, '갱신', 'vza2-s vza2-b vza2-ac') + T2(175, 77, 'T1 갱신값', 'vza2-s'));
    s += G2('vza2-i40', C2(230, 104, 5, 'vza2-c2') + P2('M230 99 V94', 'vza2-l2') + AH(230, 86, 'u', 'vza2-c2') + T2(230, 124, '갱신', 'vza2-s vza2-b vza2-c2') + T2(285, 77, 'T2 갱신값', 'vza2-s vza2-b'));
    s += G2('vza2-i50', P2('M140 72 H210', 'vza2-lb') + T2(175, 144, 'T1 갱신이 덮여 사라짐', 'vza2-s vza2-b vza2-bd'));
    s += T2(10, 178, '비완료 의존성 → 연쇄 복귀', 'vza2-b vza2-bd', 'start');
    s += T2(24, 209, 'T1', 'vza2-b') + P2('M44 204 H340', 'vza2-lm') + R2(44, 220, 296, 24, 'vza2-bx', 4) + T2(22, 237, '데이터', 'vza2-s vza2-mu') +
      T2(24, 269, 'T2', 'vza2-b') + P2('M44 264 H340', 'vza2-lm');
    s += G2('vza2-i10', C2(100, 204, 5, 'vza2-ac') + P2('M100 209 V214', 'vza2-la') + AH(100, 220, 'd', 'vza2-ac') + T2(100, 196, '갱신 (커밋 전)', 'vza2-s vza2-b vza2-ac') + T2(150, 237, '커밋 전 값', 'vza2-s'));
    s += G2('vza2-i30', P2('M170 244 V250', 'vza2-l2') + AH(170, 258, 'd', 'vza2-c2') + C2(170, 264, 5, 'vza2-c2') + T2(170, 284, '읽음', 'vza2-s vza2-b vza2-c2'));
    s += G2('vza2-i50', P2('M233 197 L247 211 M247 197 L233 211', 'vza2-lb') + T2(254, 209, '롤백', 'vza2-s vza2-b vza2-bd', 'start') + T2(188, 284, '→ 틀린 값', 'vza2-s vza2-b vza2-bd', 'start'));
    s += G2('vza2-i70', P2('M246 214 Q300 232 306 254', 'vza2-lb vza2-dash') + P2('M303 257 L317 271 M317 257 L303 271', 'vza2-lb') + T2(310, 292, '연쇄 롤백', 'vza2-s vza2-b vza2-bd'));
    return SV(360, 300, '갱신 분실: T2 갱신이 T1 갱신을 덮음. 비완료 의존성: T2 가 커밋 전 값을 읽고 T1 이 롤백되면 T2 도 연쇄 롤백', s);
  })();
  V['트랜잭션 ACID'] = vz([
    tsec('ACID', row(2, [
      MB(TL.atom, box('A ' + k('원자성'), 'Atomicity · All or Nothing<br>Commit / Rollback', 'c1')),
      MB(TL.cons, box('C ' + k('일관성'), 'Consistency · 실행 후에도 일관된 상태', 'c2')),
      MB(TL.iso, box('I ' + k('독립성'), 'Isolation · 실행 중에 다른 트랜잭션이 못 끼어듦', 'c3')),
      MB(TL.dur, box('D ' + k('영속성'), 'Durability · 완료 결과는 영구 반영', 'c4'))
    ])),
    sec('트랜잭션 = 하나의 논리적 작업 단위', row(3, [
      box(k('트랜잭션'), '함께 처리돼야 하는 연산 묶음<br>모두 실행 또는 모두 취소', 'c1'),
      box(k('COMMIT'), '성공 → 결과 확정', 'ok'),
      box(k('ROLLBACK'), '실패 → 시작 전으로 원상 복귀', 'bad')
    ]) + link('COMMIT · ROLLBACK 이 함께 원자성(All or Nothing)을 지킴')),
    sec('트랜잭션 상태', flow([box('활동', '실행 중'), box(k('부분 완료'), '마지막 연산 직후 · 아직 DB 반영 전'), box('완료', 'Commit · 확정', 'ok')]) +
      flow([box('실패', '오류로 실행 중단', 'bad'), box(k('철회'), 'Abort · ROLLBACK 까지 한 상태', 'bad')])),
    sec('병행 제어가 없으면', fig('', anoSvg,
      k('갱신 분실') + ' Lost Update: 두 트랜잭션이 같은 값을 고쳐 <b>한쪽 갱신이 덮여 사라짐</b><br>' +
      k('비완료 의존성') + ' Dirty Read: <b>아직 커밋 안 된</b> 값을 읽음 (그 뒤 롤백되면 틀린 값) · ' +
      k('연쇄 복귀') + ' Cascading Rollback: 한 트랜잭션 롤백 → <b>그 값을 읽은 트랜잭션도 줄줄이 롤백</b>') +
      box(k('모순성'), 'Inconsistency · 갱신 중인 값을 섞어 읽어 <b>결과가 서로 안 맞음</b>', 'bad'))
  ]);

  // ---- 7. 병행 제어 · 회복 ----
  // 세 기법: 시각 순서대로 T1→T2 켜짐 / 실행 막대가 다 찬 뒤 끝에서 검증·충돌이면 롤백 / 쓰기는 새 버전, 읽기는 옛 버전
  var ccCss = '@keyframes vza2-ob{0%,8%{transform:scaleX(0)}40%,100%{transform:scaleX(1)}}' + AN('vza2-ob', 'transform-box:fill-box;transform-origin:left center');
  var ccSvg = (function () {
    var s = T2(10, 16, '타임스탬프 순서', 'vza2-b vza2-ac', 'start');
    s += R2(20, 26, 90, 26, 'vza2-bx', 5) + T2(65, 44, 'T1 · 시각 1', 'vza2-s') + R2(130, 26, 90, 26, 'vza2-bx', 5) + T2(175, 44, 'T2 · 시각 2', 'vza2-s') +
      P2('M111 39 H120', 'vza2-lm') + AH(128, 39, 'r', 'vza2-mu');
    s += R2(18, 24, 94, 30, 'vza2-ra vza2-i10', 6) + R2(128, 24, 94, 30, 'vza2-ra vza2-i30', 6);
    s += T2(290, 36, '시각 순서대로 실행', 'vza2-s') + T2(290, 56, '교착상태 없음', 'vza2-s vza2-mu');
    s += T2(10, 92, '낙관적 검증', 'vza2-b vza2-ac', 'start');
    s += R2(20, 102, 180, 24, 'vza2-bx', 4) + R2(20, 102, 180, 24, 'vza2-bxa vza2-ob', 4) + T2(110, 119, '실행 · 검사 없이', 'vza2-s');
    s += G2('vza2-i50', R2(206, 102, 50, 24, 'vza2-bxa', 4) + T2(231, 119, '검증', 'vza2-s vza2-b'));
    s += T2(306, 119, '충돌이면 롤백', 'vza2-s vza2-b vza2-bd vza2-i60');
    s += T2(10, 168, '다중 버전 MVCC', 'vza2-b vza2-ac', 'start');
    s += R2(120, 176, 60, 24, 'vza2-bx', 4) + T2(150, 193, '옛 버전', 'vza2-s') + G2('vza2-i20', R2(190, 176, 60, 24, 'vza2-bx2', 4) + T2(220, 193, '새 버전', 'vza2-s'));
    s += T2(60, 193, '읽기', 'vza2-s vza2-b vza2-ac') + P2('M80 188 H110', 'vza2-la') + AH(118, 188, 'r', 'vza2-ac');
    s += G2('vza2-i20', T2(292, 193, '쓰기', 'vza2-s vza2-b vza2-c2') + P2('M274 188 H260', 'vza2-l2') + AH(252, 188, 'l', 'vza2-c2'));
    s += T2(180, 218, '읽기 · 쓰기가 서로 안 막음', 'vza2-s vza2-mu');
    return SV(360, 226, '타임스탬프 순서, 낙관적 검증, 다중 버전 MVCC 의 동작', s);
  })();
  // 시간 축 두 줄: 즉시 갱신은 쓰기마다 DB 칸이 채워지고, 지연 갱신은 부분 완료 전엔 비어 있음 → 장애 선에서 UNDO 필요/불필요
  var recSvg = (function () {
    var s = '';
    [[0, '즉시 갱신', 'vza2-ac'], [104, '지연 갱신', 'vza2-c2']].forEach(function (L, i) {
      var y = L[0];
      s += T2(10, y + 18, L[1], 'vza2-b ' + L[2], 'start') + P2('M44 ' + (y + 40) + ' H334', 'vza2-lm') + AH(342, y + 40, 'r', 'vza2-mu');
      s += C2(260, y + 40, 6, 'vza2-okf') + T2(260, y + 58, '부분 완료', 'vza2-s');
      s += R2(44, y + 66, 296, 24, 'vza2-bx', 4) + T2(24, y + 83, 'DB', 'vza2-s vza2-b');
      [90, 150].forEach(function (x, j) {
        s += G2('vza2-i' + (j ? 20 : 10), C2(x, y + 40, 5, 'vza2-ac') + T2(x, y + 58, '쓰기', 'vza2-s') + (i === 0 ? R2(x - 10, y + 69, 20, 18, 'vza2-bxa', 3) : ''));
      });
      if (i === 1) s += T2(120, y + 83, '미반영', 'vza2-s vza2-mu') + T2(300, y + 83, '완료 뒤 반영', 'vza2-s vza2-mu');
    });
    s += G2('vza2-i40', P2('M205 24 V196', 'vza2-lb vza2-dash') + T2(205, 214, '장애 발생', 'vza2-s vza2-b vza2-bd'));
    s += G2('vza2-i50', T2(212, 28, '→ UNDO 필요', 'vza2-s vza2-b vza2-bd', 'start') + T2(212, 132, '→ UNDO 불필요', 'vza2-s vza2-b vza2-okf', 'start'));
    return SV(360, 222, '즉시 갱신은 쓰기마다 DB 에 반영돼 장애 시 UNDO 필요, 지연 갱신은 부분 완료까지 미반영이라 UNDO 불필요', s);
  })();
  V['병행 제어 · 회복'] = vz([
    sec('병행 제어의 목적', pills(['DB <b>공유도 ↑</b>', '시스템 <b>활용도 ↑</b>', '응답 시간 ↓', '일관성 유지']) +
      pills(['기법: ' + k('로킹') + ' · ' + k('타임스탬프 순서') + ' (순서를 미리 정함) · 낙관적 검증 · 다중 버전']) +
      trap('공유를 <b>줄이는</b> 것은 목적이 아님. 시분할은 CPU 스케줄링이지 병행 제어 기법이 아님')),
    tsec(k('로킹') + ' 단위 크기에 따라', vs(
      MB(TL.lkBig, box('단위 <b>크면</b>', '병행성 ↓ · 오버헤드 ↓', 'c1')),
      MB(TL.lkSmall, box('단위 <b>작으면</b>', '병행성 ↑ · 오버헤드 ↑', 'c2')))),
    sec('2단계 로킹 (2PL)', flow([box('확장 단계', 'Lock 만', 'c1'), box('축소 단계', 'Unlock 만', 'c2')]) +
      pills(['직렬성 보장', '교착상태 <b>가능</b>'])),
    sec('그 밖의 병행 제어', fig(ccCss, ccSvg,
      k('타임스탬프 순서') + ': 시작 시각(타임스탬프) <b>순서대로</b> 실행 순서 결정 · 잠금 없음 → 교착상태 없음<br>' +
      k('낙관적 검증') + ': 실행 중엔 검사 없이 진행 · <b>끝날 때 검증</b>, 충돌이면 롤백 · 충돌 적을 때 유리<br>' +
      k('다중 버전 MVCC') + ': 값의 <b>여러 버전</b>을 보관 · 읽기는 알맞은 옛 버전 → 읽기·쓰기가 서로 안 막음')),
    sec('회복 기법', flow([box(k('회복') + ' (Recovery)', '장애로 망가진 DB', 'bad'), box('장애 전 정상 상태로', '로그 이용', 'ok')]) +
      pills(['<b>REDO</b> 재실행', '<b>UNDO</b> 취소']) +
      fig('', recSvg, k('즉시 갱신') + ': 쓰는 즉시 DB 반영 · 로그 + <b>REDO / UNDO 둘 다</b><br>' +
        k('지연 갱신') + ': <b>부분 완료까지 미반영</b> → <b>UNDO 불필요</b>, REDO 만') +
      TSTY + row(2, [
        MB(TL.cp, box('검사점 (Checkpoint)', '일정 시점 기록, 그 이후만 회복', 'c4')),
        MB(TL.shd, box('그림자 페이징', '그림자 페이지 테이블로 복구, <b>로그 불필요</b>', 'c2'))
      ]))
  ]);

  // ---- 8. 뷰 · 인덱스 · 카탈로그 ----
  V['뷰 · 인덱스 · 카탈로그'] = vz([
    sec('뷰 (View)', flow([box('기본 테이블'), box('뷰', k('가상 테이블') + ' (유도됨)', 'hl')]) +
      pills(['논리적 독립성', '보안 (필요한 데이터만)', '관리 편함'])),
    sec('뷰 바꾸기 · 제약', flow([box(k('ALTER로 변경 불가'), '', 'bad'), box('DROP'), box('다시 CREATE', '', 'ok')]) +
      pills(['삽입·삭제·갱신 제약', '뷰 위에 또 뷰 가능', '기본 테이블 삭제 → 뷰도 삭제', '물리 저장 X (정의만 카탈로그에)', '독립 <b>인덱스 X</b>'])),
    sec('뷰 지우기: CASCADE vs RESTRICT', fig(cvCss, cvViewSvg, '<code>DROP VIEW V_A ' + k('CASCADE') + '</code> → V_A 에 기대어 만든 <b>V_B 도 함께</b> 삭제 / ' + k('RESTRICT') + ' → 참조하는 뷰가 있으면 <b>거부</b>')),
    sec('인덱스', row(2, [
      box('검색 속도 ↑', '삽입·삭제가 잦으면 오버헤드', 'c1'),
      box('종류', '클러스터드 / 넌클러스터드 · B-트리', 'c2'),
      box('만들기 · 지우기', '사용자가 직접 <code>' + k('CREATE INDEX') + '</code> / <code>' + k('DROP INDEX') + '</code> (ADD·DELETE X)', 'c1'),
      box('B-트리', '분기(Branch) 블록 따라 내려감 · BETWEEN 범위 검색 OK · 테이블 삭제 → 인덱스도 삭제', 'c2')
    ])),
    sec('시스템 카탈로그 (데이터 사전)', row(3, [
      box('무엇', 'DB 객체 정보 담은 시스템 DB · 메타데이터 저장', 'c4'),
      box('갱신', k('DBMS가 자동 갱신'), 'c3'),
      box('사용자', '<b>SELECT (검색) 만</b>', 'bad')
    ]) + link(k('데이터 디렉터리') + ': 실제 데이터에 접근할 위치 정보 관리 (시스템만 접근)'))
  ]);

  // ---- 9. 조인 · 서브쿼리 ----
  V['조인 · 서브쿼리'] = vz([
    tsec('조인 종류', row(3, [
      MB(TL.jEq, box(k('동등 조인') + ' Equi', '<code>=</code> 조건 내부 조인', 'c1')),
      MB(TL.jNat, box(k('자연 조인') + ' Natural', '이름 같은 열끼리 자동 동등 조인, 같은 열 <b>한 번만</b>', 'c1')),
      MB(TL.jTh, box('세타 조인 Non-Equi', '<code>&lt; &gt; BETWEEN</code> 등 = 아닌 조건', 'c2')),
      MB(TL.jOut, box(k('외부 조인'), 'LEFT / RIGHT / FULL<br>짝 없는 행도 남김, 빈 쪽 <b>NULL</b>', 'c3')),
      MB(TL.jCr, box('교차 조인 CROSS', '조건 없는 카티션 곱<br>행 수 = <b>m × n</b>', 'c4')),
      MB(TL.jSelf, box('셀프 조인', '같은 테이블, 별칭 두 개<br>(사원 ↔ 관리자)', 'c2'))
    ])),
    tsec('서브쿼리: 쿼리 안의 쿼리', pills(['괄호로 감쌈', '안쪽이 먼저 실행 (상관 서브쿼리 제외)']) +
      vs(MB(TL.sq1, box('단일 행', '결과 1행 → <code>= &lt; &gt;</code>', 'c1')),
         MB(TL.sqN, box('다중 행', '여러 행 → <code>IN</code> · <code>ANY(SOME)</code> · <code>ALL</code> · <code>EXISTS</code>', 'c2'))) +
      row(3, [
        MB(TL.gtAll, box('<code>&gt; ALL(…)</code>', '<b>최댓값</b>보다 큼', 'c3')),
        MB(TL.gtAny, box('<code>&gt; ANY(…)</code>', '<b>최솟값</b>보다 큼', 'c4')),
        MB(TL.exi, box('<code>EXISTS</code>', '결과 1행이라도 있으면 참', 'c1'))
      ])),
    sec('어디에 넣나', stack([
      ['SELECT', k('스칼라 서브쿼리') + ' (값 하나)'],
      ['FROM', k('인라인 뷰')],
      ['WHERE', '중첩 서브쿼리']
    ]) + box(k('상관 서브쿼리'), '바깥 쿼리 열 참조 → 바깥 행마다 다시 실행', 'hl')),
    tsec('집합 연산자 — 예) 축구부 {민, 준, 서} · 농구부 {서, 윤}', row(2, [
      MB(MS('축구부와 농구부를 합치고 겹친 서는 한 번만', VN('u', '축구', '농구')), box('UNION', '중복 제거 합집합' + ex('민 · 준 · 서 · 윤 → <b>4행</b>'), 'c1')),
      MB(MS('합치되 겹친 부분을 두 번 셈', VN('ua', '축구', '농구')), box('UNION ALL', '중복 포함' + ex('민 · 준 · 서 · 서 · 윤 → <b>5행</b>'), 'c2')),
      MB(MS('둘 다에 있는 겹친 부분만', VN('i', '축구', '농구')), box('INTERSECT', '교집합 (둘 다)' + ex('서 → <b>1행</b>'), 'c3')),
      MB(MS('축구부에서 겹친 부분을 뺀 나머지', VN('d', '축구', '농구')), box('EXCEPT (MINUS)', '차집합 (앞에만)' + ex('축구부 EXCEPT 농구부 → 민 · 준'), 'c4'))
    ]) +
      '<div class="vz-box hl"><div class="vz-h">예시 한 줄로 읽기</div><div class="vz-d"><code>SELECT 이름 FROM 축구부 UNION SELECT 이름 FROM 농구부</code> → 두 동아리 회원을 겹치는 서는 한 번만 넣어 <b>4명</b>.</div></div>' +
      pills(['두 SELECT <b>열 개수·타입 같게</b>', 'ORDER BY 는 맨 끝 한 번']) +
      trap('<b>UNION</b> 은 겹친 행을 <b>한 번</b>만, <b>UNION ALL</b> 은 겹쳐도 <b>그대로</b> 다 (그래서 4행 vs 5행).')),
    trap('여러 행 나오는 서브쿼리에 <code>=</code> → 오류, IN 써야 함. 외부 조인 결과 행 수 ≥ 기준 테이블 행 수'),
    sec('FROM 에 두 테이블: WHERE 로 잇기', code("SELECT 과목 FROM R1, R2\nWHERE R1.학번 = R2.학번      -- 조인 조건\n  AND R1.이름 = '다';         -- 고르는 조건") +
      trap('조인 조건과 고르는 조건은 <b>AND</b> 로. OR 면 다른 행이 섞이고, 조인 조건이 빠지면 모든 조합(카티션 곱)'))
  ]);

  // ---- 10. 관계형 모델 용어 ----
  var relSvg = '<svg class="vz-svg" viewBox="0 0 360 230" role="img" aria-label="릴레이션 그림: 열 수는 차수, 행 수는 카디널리티">' +
    '<text x="190" y="18" text-anchor="middle" style="fill:var(--accent);font-size:14px;font-weight:700">속성(열) 수 = 차수</text>' +
    '<path d="M100 28 H280" style="stroke:var(--accent);stroke-width:2;fill:none"/>' +
    '<path d="M100 24 V32 M280 24 V32" style="stroke:var(--accent);stroke-width:2"/>' +
    '<rect x="100" y="40" width="180" height="150" rx="4" style="fill:var(--paper);stroke:var(--line);stroke-width:1.5"/>' +
    '<rect x="100" y="40" width="180" height="30" style="fill:var(--accent-soft);stroke:var(--line);stroke-width:1.5"/>' +
    '<path d="M160 40 V190 M220 40 V190 M100 110 H280 M100 150 H280" style="stroke:var(--line);stroke-width:1.5"/>' +
    '<text x="130" y="60" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">학번</text>' +
    '<text x="190" y="60" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">이름</text>' +
    '<text x="250" y="60" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">학년</text>' +
    '<rect x="102" y="72" width="176" height="36" rx="3" style="fill:var(--c4-soft)"/>' +
    '<text x="190" y="95" text-anchor="middle" style="fill:var(--ink);font-size:13px">튜플 = 행</text>' +
    '<rect x="222" y="112" width="56" height="76" rx="3" style="fill:var(--c2-soft)"/>' +
    '<text x="250" y="210" text-anchor="middle" style="fill:var(--c2);font-size:13px;font-weight:700">도메인</text>' +
    '<text x="250" y="226" text-anchor="middle" style="fill:var(--muted);font-size:13px">값의 범위</text>' +
    '<path d="M90 72 V190" style="stroke:var(--c4);stroke-width:2;fill:none"/>' +
    '<path d="M86 72 H94 M86 190 H94" style="stroke:var(--c4);stroke-width:2"/>' +
    '<text x="45" y="125" text-anchor="middle" style="fill:var(--c4);font-size:13px;font-weight:700">튜플 수</text>' +
    '<text x="45" y="143" text-anchor="middle" style="fill:var(--c4);font-size:13px;font-weight:700">= 카디널리티</text>' +
    '<text x="130" y="210" text-anchor="middle" style="fill:var(--muted);font-size:13px">표 전체 = 릴레이션</text>' +
    '</svg>';
  V['관계형 모델 용어'] = vz([
    sec('릴레이션 한 장으로 보기', relSvg),
    sec('용어 짝', row(2, [
      box('릴레이션', '테이블', 'c1'),
      box('튜플', '행 (Row) · 튜플 수 = ' + k('카디널리티') + ' (기수)', 'c4'),
      box('속성 (Attribute)', '열 (Column) · 속성 수 = ' + k('차수(Degree)'), 'c1'),
      box('도메인', '한 속성이 가질 수 있는 값의 범위', 'c2')
    ])),
    sec('릴레이션 특징', pills(['튜플 <b>중복 없음</b>', '튜플 사이 <b>순서 없음</b>', '속성 순서 없음', '속성 값 = <b>원자값</b>', '속성 이름은 <b>유일</b>', '삽입·삭제로 시간에 따라 변함'])),
    sec('튜플이 최대 몇 개?', flow([box('도메인 크기', '속성마다 값 개수', 'c1'), box('모두 곱함', '예) 3 × 2 × 2 = 12', 'hl')]) +
      link(k('최대 튜플 수') + ' = 각 속성 도메인 크기의 곱 (더하기 X)')),
    trap('차수 = 열 개수, 카디널리티 = 행 개수. 자주 반대로 냄')
  ]);

  // ---- 11. 관계대수 · 관계해석 ----
  V['관계대수 · 관계해석'] = vz([
    sec('두 언어', vs(
      box('관계대수', k('절차적') + '<br><b>어떻게</b> 구하는지', 'c1'),
      box('관계해석', k('비절차적') + '<br><b>무엇</b>을 원하는지<br>프레디킷 해석 기반 · Codd 제안', 'c2'))),
    tsec('순수 관계 연산자', row(4, [
      MB(TL.sig, box('<span class="vz2-sym">' + k('σ') + '</span> Select', '행 (조건) 선택' + ex('<code>σ 학과=\'컴공\'(학생)</code> → 하나·세찬 <b>2행</b>'), 'c1')),
      MB(TL.pi, box('<span class="vz2-sym">' + k('π') + '</span> Project', '열 (속성) 선택' + ex('<code>π 이름(학생)</code> → 이름 <b>열만</b> 3개'), 'c2')),
      MB(TL.njoin, box('<span class="vz2-sym">' + k('⋈') + '</span> Join', '공통 속성으로 결합' + ex('<code>학생 ⋈ 수강</code> 학번이 같은 행끼리 붙임 → 6행'), 'c3')),
      MB(TL.div, box('<span class="vz2-sym">' + k('÷') + '</span> Division', '모두 포함하는 것' + ex('<code>수강 ÷ 과목{국어,수학}</code> → 둘 다 들은 학번 1, 3'), 'c4'))
    ])),
    sec('예시 표로 읽기 (위 예의 재료)',
      '<div class="vz2-tbw">' +
      tb('학생', ['<u>학번</u>', '이름', '학과'], [['1', '하나', '컴공'], ['2', '두리', '경영'], ['3', '세찬', '컴공']], [0, 2]) +
      tb('수강', ['학번', '과목'], [['1', '국어'], ['1', '수학'], ['2', '국어'], ['3', '국어'], ['3', '수학'], ['3', '영어']]) +
      '</div>' +
      '<div class="vz-d">초록 행 = <code>σ 학과=\'컴공\'</code> 결과. ÷ 는 국어·수학을 <b>둘 다</b> 가진 학번만: 1(국어·수학), 3(국어·수학·영어). 2는 수학이 없어 빠짐.</div>' +
      trap('σ 는 <b>행</b>(가로)을 고르고, π 는 <b>열</b>(세로)을 고른다. 시그마 = 조건, 파이 = 속성 이름.')),
    tsec('일반 집합 연산자 — 예) R = {사과, 배, 감}, S = {배, 귤}', row(4, [
      MB(MS('R 과 S 를 모두 합침', VN('u', 'R', 'S')), box('<span class="vz2-sym">∪</span>', '합집합' + ex('R ∪ S = {사과, 배, 감, 귤}'))),
      MB(MS('R 과 S 에 둘 다 있는 부분', VN('i', 'R', 'S')), box('<span class="vz2-sym">∩</span>', '교집합' + ex('R ∩ S = {배}'))),
      MB(MS('R 에서 S 와 겹친 부분을 뺌', VN('d', 'R', 'S')), box('<span class="vz2-sym">−</span>', '차집합' + ex('R − S = {사과, 감}'))),
      MB(TL.jCr, box('<span class="vz2-sym">×</span>', '교차곱<br>차수 <b>더함</b>, 카디널리티 <b>곱함</b>' + ex('2열·3행 × 4열·5행 → <b>6열 · 15행</b>'), 'hl'))
    ]) + trap('× 는 열(차수)은 <b>더하고</b> 행(카디널리티)은 <b>곱한다</b>. 2+4 = 6열, 3×5 = 15행.')),
    tsec('관계해석 기호', row(2, [
      MB(TL.forall, box('<span class="vz2-sym">∀</span> 전칭 정량자', '모든 것' + ex('<code>∀x</code> &quot;<b>모든</b> 학생이 …&quot;'), 'c1')),
      MB(TL.exist, box('<span class="vz2-sym">∃</span> 존재 정량자', '하나라도' + ex('<code>∃x</code> &quot;<b>적어도 한</b> 학생이 …&quot;'), 'c2'))
    ])),
    sec('관계대수식 → SQL', row(3, [
      box('<span class="vz2-sym">π</span> 열', '→ <b>SELECT</b> 열', 'c1'),
      box('<span class="vz2-sym">σ</span> 조건', '→ <b>WHERE</b> 조건', 'c2'),
      box('( 릴레이션 )', '→ <b>FROM</b> 릴레이션', 'c3')
    ]) + code("π 이름 (σ 학과='컴공' (학생))\n= SELECT 이름 FROM 학생 WHERE 학과 = '컴공';")),
    trap('순수 관계 = σ π ⋈ ÷ / 일반 집합 = ∪ ∩ − × (차집합·교차곱은 일반 집합). Fork 같은 연산은 없음')
  ]);

  // ---- 12. 스키마 3단계 · 독립성 ----
  V['스키마 3단계 · 독립성'] = vz([
    sec('위 = 사용자 쪽, 아래 = 저장 장치 쪽', stack([
      ['외부', '<b>외부 스키마</b> · 사용자·프로그래머 관점 · 서브 스키마 · <b>여러 개</b>'],
      ['', link('↕ ' + k('논리적 독립성') + ': 개념이 바뀌어도 외부(응용) 영향 없음')],
      ['개념', '<b>개념 스키마</b> · 조직 전체 관점 · 전체 논리 구조 · <b>하나만</b> · 접근 권한·무결성 포함', 'hl'],
      ['', link('↕ ' + k('물리적 독립성') + ': 내부가 바뀌어도 개념 영향 없음')],
      ['내부', '<b>내부 스키마</b> · 물리적 저장 장치 관점 · 레코드 형식 · 인덱스']
    ])),
    sec('DBMS 필수 기능', row(3, [box('정의', 'Definition', 'c1'), box('조작', 'Manipulation', 'c2'), box('제어', 'Control', 'c3')]))
  ]);

  // ---- 13. DB 설계 순서 ----
  var erSvg = '<svg class="vz-svg" viewBox="0 0 360 190" role="img" aria-label="E-R 기호">' +
    '<rect x="20" y="15" width="90" height="40" style="fill:var(--paper);stroke:var(--c1);stroke-width:2"/>' +
    '<text x="65" y="78" text-anchor="middle" style="fill:var(--ink);font-size:14px;font-weight:700">사각형 = 개체</text>' +
    '<path d="M180 10 L225 35 L180 60 L135 35 Z" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2.5"/>' +
    '<text x="180" y="78" text-anchor="middle" style="fill:var(--accent);font-size:14px;font-weight:700">마름모 = 관계</text>' +
    '<ellipse cx="295" cy="35" rx="45" ry="20" style="fill:var(--paper);stroke:var(--c3);stroke-width:2"/>' +
    '<text x="295" y="78" text-anchor="middle" style="fill:var(--ink);font-size:14px;font-weight:700">타원 = 속성</text>' +
    '<ellipse cx="65" cy="130" rx="45" ry="20" style="fill:var(--paper);stroke:var(--c3);stroke-width:2"/>' +
    '<ellipse cx="65" cy="130" rx="38" ry="14" style="fill:none;stroke:var(--c3);stroke-width:2"/>' +
    '<text x="65" y="172" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">이중 타원 = 다중값</text>' +
    '<ellipse cx="180" cy="130" rx="45" ry="20" style="fill:var(--paper);stroke:var(--c3);stroke-width:2"/>' +
    '<text x="180" y="135" text-anchor="middle" style="fill:var(--ink);font-size:13px;text-decoration:underline">학번</text>' +
    '<path d="M162 139 H198" style="stroke:var(--ink);stroke-width:1.5"/>' +
    '<text x="180" y="172" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">밑줄 = 기본키</text>' +
    '<path d="M255 130 H335" style="stroke:var(--ink);stroke-width:2"/>' +
    '<text x="295" y="172" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">선 = 연결</text>' +
    '</svg>';
  V['DB 설계 순서'] = vz([
    sec('설계 순서', aflow([box('요구 분석', '', '', '1'), box('개념적 설계', '', 'c1', '2'), box('논리적 설계', '', 'c2', '3'), box('물리적 설계', '', 'c3', '4'), box('구현', '', '', '5')])),
    tsec('단계별 할 일', row(3, [
      MB(TL.dCon, box('개념적', k('E-R 다이어그램') + '<br>DBMS 독립적<br>' + k('트랜잭션 모델링'), 'c1')),
      MB(TL.dLog, box('논리적', '특정(목표) DBMS 모델(관계형)로 변환·매핑<br>' + k('정규화') + '<br>테이블 스키마 설계<br>' + k('트랜잭션 인터페이스 설계') + '<br>스키마 평가·정제', 'c2')),
      MB(TL.dPhy, box('물리적', '저장 구조·' + k('인덱스') + '·접근 경로<br>' + k('저장 레코드 양식') + ' (타입·값 분포·접근 빈도)<br>' + k('레코드 집중') + ' 분석·설계<br>응답시간·저장공간·트랜잭션 처리량', 'c3'))
    ])),
    sec('E-R 기호', erSvg),
    sec('E-R 예시 한 장으로 읽기',
      '<div class="vz-box hl">' +
      '<svg class="vz-svg" viewBox="0 0 340 160" role="img" aria-label="학생-수강-과목 E-R 예시">' +
      '<line x1="38" y1="46" x2="38" y2="90" style="stroke:var(--ink);stroke-width:1.5"/>' +
      '<line x1="118" y1="46" x2="66" y2="90" style="stroke:var(--ink);stroke-width:1.5"/>' +
      '<line x1="200" y1="46" x2="76" y2="90" style="stroke:var(--ink);stroke-width:1.5"/>' +
      '<ellipse cx="38" cy="30" rx="32" ry="16" style="fill:var(--paper);stroke:var(--c3);stroke-width:2"/>' +
      '<text x="38" y="35" text-anchor="middle" style="fill:var(--ink);font-size:13px">학번</text><path d="M24 38 H52" style="stroke:var(--ink);stroke-width:1.5"/>' +
      '<ellipse cx="118" cy="30" rx="32" ry="16" style="fill:var(--paper);stroke:var(--c3);stroke-width:2"/>' +
      '<text x="118" y="35" text-anchor="middle" style="fill:var(--ink);font-size:13px">이름</text>' +
      '<ellipse cx="210" cy="30" rx="48" ry="18" style="fill:var(--paper);stroke:var(--c3);stroke-width:2"/>' +
      '<ellipse cx="210" cy="30" rx="41" ry="12" style="fill:none;stroke:var(--c3);stroke-width:2"/>' +
      '<text x="210" y="35" text-anchor="middle" style="fill:var(--ink);font-size:13px">자격증</text>' +
      '<rect x="10" y="90" width="70" height="34" style="fill:var(--paper);stroke:var(--c1);stroke-width:2"/>' +
      '<text x="45" y="112" text-anchor="middle" style="fill:var(--ink);font-size:14px;font-weight:700">학생</text>' +
      '<line x1="80" y1="107" x2="130" y2="107" style="stroke:var(--ink);stroke-width:2"/>' +
      '<path d="M130 107 L170 85 L210 107 L170 129 Z" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2.5"/>' +
      '<text x="170" y="112" text-anchor="middle" style="fill:var(--ink);font-size:14px;font-weight:700">수강</text>' +
      '<line x1="210" y1="107" x2="260" y2="107" style="stroke:var(--ink);stroke-width:2"/>' +
      '<rect x="260" y="90" width="70" height="34" style="fill:var(--paper);stroke:var(--c1);stroke-width:2"/>' +
      '<text x="295" y="112" text-anchor="middle" style="fill:var(--ink);font-size:14px;font-weight:700">과목</text>' +
      '<text x="105" y="100" text-anchor="middle" style="fill:var(--accent);font-size:14px;font-weight:700">N</text>' +
      '<text x="235" y="100" text-anchor="middle" style="fill:var(--accent);font-size:14px;font-weight:700">M</text>' +
      '<text x="45" y="148" text-anchor="middle" style="fill:var(--muted);font-size:13px">개체</text>' +
      '<text x="170" y="148" text-anchor="middle" style="fill:var(--muted);font-size:13px">관계</text>' +
      '<text x="295" y="148" text-anchor="middle" style="fill:var(--muted);font-size:13px">개체</text>' +
      '</svg>' +
      '<div class="vz-d">학생은 학번(<b>밑줄</b> = 기본키)·이름을 가지고, 자격증은 <b>여러 개</b>일 수 있어 이중 타원. 학생 N명이 과목 M개를 수강 = <b>N:M</b>.</div></div>' +
      trap('<b>이중 타원</b> = 값이 여러 개(자격증), <b>밑줄</b> = 하나로 구별하는 기본키(학번). 둘을 바꿔 내는 문제 주의.')),
    sec('데이터 모델 구성', pills([k('구조'), k('연산'), k('제약 조건')]))
  ]);

  // ---- 14. 데이터 모델 · 품질 검증 ----
  var icoTable = '<span class="vz-ico"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="22" height="18" rx="2"/><path d="M3 11h22M3 17h22M11 5v18"/></svg></span>';
  var icoTree = '<span class="vz-ico"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="14" cy="5" r="3"/><circle cx="6" cy="22" r="3"/><circle cx="22" cy="22" r="3"/><path d="M14 8v5M6 19v-6h16v6"/></svg></span>';
  var icoNet = '<span class="vz-ico"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="22" cy="6" r="3"/><circle cx="6" cy="22" r="3"/><circle cx="22" cy="22" r="3"/><path d="M9 6h10M6 9v10M9 22h10M22 9v10M8 8l12 12M20 8L8 20"/></svg></span>';
  var lineSolid = '<span class="vz-ico"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="3"><path d="M2 14h24"/></svg></span>';
  var lineDash = '<span class="vz-ico"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 3"><path d="M2 14h24"/></svg></span>';
  var ih = function (ico, h, d, c) { return '<div class="vz-box ' + (c || '') + '"><div class="vz-ih">' + ico + '<div class="vz-h">' + h + '</div></div>' + (d ? '<div class="vz-d">' + d + '</div>' : '') + '</div>'; };
  V['데이터 모델 · 품질 검증'] = vz([
    sec('데이터 모델 = 현실 → DB 설계도', vs(
      box('구성 요소', k('개체 · 속성 · 관계'), 'c1'),
      box('표시 요소', k('구조 · 연산 · 제약 조건'), 'c2'), '+') +
      row(3, [
        box('구조', '개체·관계의 논리적 구조', 'c2'),
        box(k('연산'), '실제 값을 처리하는 작업 (삽입·삭제·검색)', 'c2'),
        box('제약 조건', '값이 지켜야 할 규칙', 'c2')
      ]) + trap('출력 구조는 표시 요소가 아님')),
    sec('E-R 다이어그램 기호', pills(['사각형 = <b>개체</b>', '마름모 = <b>관계</b>', '타원 = <b>속성</b>', '선 = <b>연결</b>']) +
      trap('삼각형·오각형 기호는 없음. 데이터 중심 ' + k('정보공학 방법론') + ' 은 DB 설계를 <b>E-R 다이어그램</b>으로 표현')),
    sec('단계', flow([
      box('개념적', '현실 → 추상<br><b>E-R 모델</b> · DBMS 독립', 'c1'),
      box('논리적', '특정 DBMS 모델로<br>키·속성·관계 · <b>정규화</b>', 'c2'),
      box('물리적', '테이블·칼럼 타입<br>인덱스·저장 구조', 'c3')
    ])),
    sec('논리적 데이터 모델 종류', row(3, [
      ih(icoTable, k('관계형'), '2차원 테이블<br>1:1 · 1:N · N:M 모두', 'c1'),
      ih(icoTree, k('계층형'), '트리 · 부모-자식 1:N<br><b>N:M 직접 표현 불가</b>', 'bad'),
      ih(icoNet, k('네트워크형'), '망형 · CODASYL<br>그래프 · 오너-멤버 · N:M', 'c3')
    ])),
    tsec('E-R → 관계형 변환', row(3, [
      MB(TL.eT, box('개체', '→ 테이블', 'c1')),
      MB(TL.e1N, box('1:N', '→ N 쪽에 외래키', 'c2')),
      MB(TL.eNM, box(k('N:M → 별도 교차 테이블'), '양쪽 기본키를 외래키로', 'hl'))
    ])),
    sec('식별 vs 비식별', vs(
      ih(lineSolid, '식별 관계 (실선)', '부모 키 = 자식 <b>기본키의 일부</b>', 'c1'),
      ih(lineDash, '비식별 관계 (점선)', '부모 키 = 자식 일반 속성', 'c2'))),
    sec('모델 품질 검증 기준 — "정완준 최일활"', row(3, [
      box(k('정확성'), '요구사항·업무 규칙 정확히', 'c1', '정'),
      box(k('완전성'), '빠짐없이', 'c1', '완'),
      box(k('준거성'), '표준·규칙·법규 준수', 'c2', '준'),
      box(k('최신성'), '현재 업무 반영', 'c2', '최'),
      box(k('일관성'), '여러 곳 같은 데이터가 같게', 'c3', '일'),
      box(k('활용성'), '이해 쉽고 변화에 유연', 'c3', '활')
    ]))
  ]);

  // ---- 15. 함수적 종속 ----
  V['함수적 종속'] = vz([
    sec('X → Y : X 값이 Y 값을 결정', flow([box('X', '결정자', 'c1'), box('Y', '종속자', 'c2')]) +
      link('예) <code>회원ID → 이름</code> 회원ID 를 알면 이름이 <b>하나로</b> 정해진다 (반대로 이름 → 회원ID 는 아님: 동명이인)')),
    tsec('종속 세 가지', row(3, [
      MB(TL.fdFull, box('완전 함수 종속', '기본키 <b>전체</b>에 종속' + ex('<code>(주문번호, 상품코드) → 수량</code> 둘 다 알아야 수량이 정해짐'), 'ok')),
      MB(TL.fdPart, box('부분 함수 종속', '기본키 <b>일부</b>에만 종속<br>(복합키일 때 생김)' + ex('<code>상품코드 → 상품명</code> 주문번호 없이도 정해짐'), 'bad')),
      MB(TL.fdTr, box('이행 함수 종속', 'X → Y, Y → Z 이면 X → Z' + ex('<code>도서번호 → 출판사코드 → 출판사명</code>'), 'c4'))
    ]) + flow([box('X'), box('Y'), box('Z')]) + link('그래서 X → Z (이행)')),
    sec('Armstrong 공리', pills(['<b>반사</b>', '<b>증가</b>', '<b>이행</b>', '+ 결합', '+ 분해', '+ 의사이행']))
  ]);

  // ---- 16. 정규화 ----
  V['정규화'] = vz([
    sec('목적: 중복 최소화 · 이상(Anomaly) 제거', pills(['삽입 이상', '삭제 이상', '갱신 이상'])),
    sec('단계마다 하나씩 없앤다 — "도부이결다조"', stack([
      ['1NF', '모든 속성 값이 ' + k('원자값') + ' <small>(도)</small>'],
      ['2NF', k('부분 함수 종속') + ' 제거 → 완전 함수 종속 <small>(부)</small>'],
      ['3NF', k('이행 함수 종속') + ' 제거 · A→B, B→C 이면 A→C <small>(이)</small>'],
      ['BCNF', k('결정자') + '가 모두 후보키 <small>(결)</small>', 'hl'],
      ['4NF', k('다치 종속') + ' 제거 · 한 값에 여러 값, A→→B <small>(다)</small>'],
      ['5NF', k('조인 종속') + ' 제거 · 쪼갠 뒤 조인해야 원래 표 복원 <small>(조)</small>']
    ])),
    sec('2NF 읽기', aflow([
      box('키 (A,B)', '(A,B)→C 완전<br>A→D', 'c1'),
      box(k('A→D 가 부분 종속'), 'D 는 키 일부(A)에만', 'bad'),
      box('(A,D) 떼어 냄', '→ 2NF', 'ok')
    ]) +
      '<div class="vz-box hl"><div class="vz-h">예시로 읽기 — 2NF</div>' +
      '<div class="vz2-tbw">' + tb('주문상세 (키 = 주문번호+상품코드)', ['<u>주문번호</u>', '<u>상품코드</u>', '수량', '상품명'], [['101', 'P1', '2', '연필'], ['102', 'P1', '5', '연필']]) + '</div>' +
      '<div class="vz-d"><code>(주문번호, 상품코드) → 수량</code> 완전 · <code>상품코드 → 상품명</code> <b>부분</b> → &quot;연필&quot;이 주문마다 반복됨.<br>' +
      '쪼개기: <b>주문상세(<u>주문번호, 상품코드</u>, 수량)</b> + <b>상품(<u>상품코드</u>, 상품명)</b> = 2NF</div></div>'),
    sec('3NF 읽기 — 이행 종속 떼기',
      '<div class="vz-box hl"><div class="vz-h">예시로 읽기 — 3NF</div>' +
      '<div class="vz-d"><b>도서(<u>도서번호</u>, 출판사코드, 출판사명)</b>: <code>도서번호 → 출판사코드 → 출판사명</code> = <b>이행</b>.<br>' +
      '쪼개기: <b>도서(<u>도서번호</u>, 출판사코드)</b> + <b>출판사(<u>출판사코드</u>, 출판사명)</b> = 3NF</div></div>' +
      trap('키의 <b>일부</b>가 결정하면 부분 종속(2NF 에서 제거), 키가 <b>아닌 속성</b>이 결정하면 이행 종속(3NF 에서 제거).')),
    sec('BCNF 예', aflow([
      box('(학생, 과목, 교수)', '키 (학생, 과목)<br>교수 → 과목', 'c1'),
      box('결정자 교수', '후보키 아님', 'bad'),
      box('분해', '(교수, 과목) · (학생, 교수)', 'ok')
    ])),
    sec('반대 방향', box('반정규화', '성능 위해 의도적 중복 허용<br>테이블 통합·분할 · 중복 속성 추가 · 집계 테이블', 'c4')),
    sec('언제 · 무엇을', row(2, [
      box('언제?', k('논리적 설계') + ' 단계 (개념적 설계 이전 X)', 'c2'),
      box('얻는 것', '중복 ↓ · 이상 방지 · 구조 안정 · 불일치 위험 ↓ · 삽입 시 재구성 ↓', 'ok'),
      box(k('이상(Anomaly)'), '중복 때문에 바꿀 때 생기는 곤란<br><b>삽입 · 삭제 · 갱신</b> 세 가지뿐', 'bad'),
      box('5NF', k('조인 종속') + ' 중 <b>후보키를 통하지 않는</b> 것 제거 → 모든 조인 종속이 후보키로만 성립', 'c1')
    ]) + trap('검색 이상 · 종속 이상은 없음 (검색은 데이터를 안 바꿈)'))
  ]);

  // ---- 17. 분산 DB · 기타 ----
  // 네 장면: 빵과 우유가 같이 켜짐 / 시간 축에서 노트북 뒤 가방 / 점이 이름 붙은 통(스팸·정상)으로 떨어짐 / 흩어진 점이 이름 없이 두 무리로 모임
  var minCss = '@keyframes vza2-gt{0%,10%{transform:translate(var(--dx),var(--dy))}40%,100%{transform:translate(0,0)}}' + AN('vza2-gt');
  var mv = function (x, y, dx, dy, cls) { return '<circle cx="' + x + '" cy="' + y + '" r="6" class="' + cls + ' vza2-gt" style="--dx:' + dx + 'px;--dy:' + dy + 'px"/>'; };
  var minSvg = (function () {
    var s = T2(10, 18, '연관 규칙', 'vza2-b vza2-ac', 'start');
    s += R2(14, 34, 64, 30, 'vza2-bx2', 5) + T2(46, 54, '빵', 'vza2-s vza2-b') + G2('vza2-i30', R2(104, 34, 64, 30, 'vza2-bx2', 5) + T2(136, 54, '우유', 'vza2-s vza2-b') +
      P2('M80 49 H94', 'vza2-l2') + AH(102, 49, 'r', 'vza2-c2'));
    s += T2(90, 90, '함께 일어나는 항목', 'vza2-s vza2-mu');
    s += T2(190, 18, '순차 패턴', 'vza2-b vza2-ac', 'start');
    s += P2('M196 76 H338', 'vza2-lm') + AH(346, 76, 'r', 'vza2-mu');
    s += G2('vza2-i10', R2(196, 34, 64, 30, 'vza2-bx2', 5) + T2(228, 54, '노트북', 'vza2-s vza2-b') + C2(228, 76, 4, 'vza2-c2'));
    s += G2('vza2-i40', R2(282, 34, 64, 30, 'vza2-bx2', 5) + T2(314, 54, '가방', 'vza2-s vza2-b') + C2(314, 76, 4, 'vza2-c2'));
    s += T2(270, 96, '연관 + 시간 순서', 'vza2-s vza2-mu');
    s += T2(10, 136, '분류 · 지도 학습', 'vza2-b vza2-ac', 'start');
    s += R2(14, 180, 70, 34, 'vza2-bx', 5) + T2(49, 202, '스팸', 'vza2-s vza2-b vza2-bd') + R2(100, 180, 70, 34, 'vza2-bxo', 5) + T2(135, 202, '정상', 'vza2-s vza2-b');
    s += mv(30, 172, 62, -20, 'vza2-bd') + mv(150, 172, -58, -20, 'vza2-okf');
    s += T2(92, 234, '정해진 범주로 나눔', 'vza2-s vza2-mu');
    s += T2(190, 136, '군집 · 비지도', 'vza2-b vza2-ac', 'start');
    [[212, 176, 60, -14], [228, 194, 70, 10], [238, 172, 30, 22], [218, 206, 90, -30], [296, 178, -60, 20], [312, 196, -24, -30], [322, 172, -84, 6], [300, 206, -40, -22]].forEach(function (p) { s += mv(p[0], p[1], p[2], p[3], 'vza2-c2'); });
    s += G2('vza2-i40', '<ellipse cx="225" cy="189" rx="28" ry="26" class="vza2-lm vza2-dash"/><ellipse cx="309" cy="189" rx="28" ry="26" class="vza2-lm vza2-dash"/>');
    s += T2(268, 234, '범주 없이 비슷한 것끼리', 'vza2-s vza2-mu');
    return SV(360, 244, '연관 규칙, 순차 패턴, 분류(정해진 범주), 군집(범주 없이 비슷한 것끼리)', s);
  })();
  V['분산 DB · 기타'] = vz([
    tsec('분산 DB 투명성: 여러 곳에 흩어져도 하나처럼', row(2, [
      MB(TL.tLoc, box(k('위치'), '어느 사이트에 있는지 몰라도 <b>논리 이름</b>으로 접근', 'c1')),
      MB(TL.tRep, box(k('중복(복제)'), '여러 곳에 복제돼 있어도 <b>하나처럼</b> 사용', 'c2')),
      MB(TL.tCon, box(k('병행'), '여러 트랜잭션이 동시에 돌아도 결과 일관', 'c3')),
      MB(TL.tFail, box(k('장애'), '일부 사이트·통신 장애에도 트랜잭션 정확히 처리', 'c4')),
      MB(TL.tFrag, box('분할', '한 테이블이 여러 조각으로 나뉘어 저장돼도 모름', 'c1')),
      MB(TL.tMig, box('이주', '데이터가 다른 곳으로 옮겨져도 응용 영향 없음', 'c2'))
    ])),
    sec('파티셔닝', pills(['범위 Range', '해시 Hash', '리스트 List', '조합 Composite'])),
    tsec('OLAP 연산', row(4, [
      MB(TL.rollup, box('Roll-up', '요약', 'c1')), MB(TL.drill, box('Drill-down', '상세', 'c2')),
      MB(TL.slice, box('Slice &amp; Dice', '자르기', 'c3')), MB(TL.pivot, box('Pivot', '축 회전', 'c4'))
    ])),
    sec('데이터 마이닝: 대량 데이터에서 숨은 규칙 찾기', fig(minCss, minSvg,
      k('연관 규칙') + ': 함께 일어나는 항목 (빵 사면 우유도 삼) · ' + k('순차 패턴') + ': 연관 + <b>시간 순서</b> (노트북 산 뒤 가방 삼)<br>' +
      k('분류') + ': <b>정해진 범주</b>로 나눔, 지도 학습 (스팸 / 정상) · ' + k('군집') + ': 범주 없이 <b>비슷한 것끼리</b> 묶음, 비지도') + trap('분류 = 정답 범주가 미리 있음, 군집 = 없음')),
    sec('그 밖', row(2, [
      box('삽입 이상 예', '학생 정보 없이 과목을 넣을 수 없음', 'bad'),
      box('CRUD 매트릭스', '프로세스 × 테이블의 Create · Read · Update · Delete 관계 표', 'c1')
    ])),
    sec('분산 DB 구성 · 특징', row(3, [
      box(k('분산 처리기'), '지역마다 있는 컴퓨터', 'c1'),
      box(k('분산 데이터베이스'), '지역별로 나뉜 DB', 'c2'),
      box(k('통신 네트워크'), '사이트를 잇는 망 (효율 설계)', 'c3')
    ]) + vs(box('장점', '물리적으로 흩어져도 논리적으로 하나 · 지역 처리', 'ok'), box('단점', '설계 어려움 · 개발·처리 비용 ↑', 'bad')) +
      trap('투명성은 <b>보장</b>해야 하는 목표 (빼는 것 X). 매체 접근 투명성 같은 것은 없음'))
  ]);

  // ---- 18. DB 이중화 · 암호화 · 접근제어 ----
  // Eager: 트랜잭션 막대가 차는 동안 점이 함께 복제 DB 로 / Lazy: 막대가 끝난 뒤 출발, 그 사이 복제 DB 빨간 테두리(불일치)
  var repCss =
    '@keyframes vza2-eb{0%,8%{transform:scaleX(0)}48%,100%{transform:scaleX(1)}}' +
    '@keyframes vza2-ed{0%,8%{transform:translateX(0)}48%,100%{transform:translateX(250px)}}' +
    '@keyframes vza2-ld{0%,52%{transform:translateX(0)}78%,100%{transform:translateX(250px)}}' +
    '@keyframes vza2-lr{0%,48%{opacity:0}52%,76%{opacity:1}80%,100%{opacity:0}}' +
    AN('vza2-eb', 'transform-box:fill-box;transform-origin:left center') + AN('vza2-ed', 'transform:translateX(250px)') +
    AN('vza2-ld', 'transform:translateX(250px)') + AN('vza2-lr');
  var repSvg = (function () {
    var s = '';
    [[0, 'Eager', ' 실행 즉시 모든 복제 DB 반영', 'vza2-ed', 'vza2-ac'], [100, 'Lazy', ' 끝난 뒤 따로 전달', 'vza2-ld', 'vza2-c2']].forEach(function (L, i) {
      var y = L[0];
      s += T2(10, y + 16, L[1] + '<tspan class="vza2-s vza2-mu">' + L[2] + '</tspan>', 'vza2-b ' + L[4], 'start');
      s += cyl(36, y + 30) + cyl(324, y + 30) + T2(36, y + 82, '원본', 'vza2-s') + T2(324, y + 82, '복제', 'vza2-s');
      s += R2(80, y + 26, 200, 18, 'vza2-bx', 4) + R2(80, y + 26, 200, 18, 'vza2-bxa vza2-eb', 4) + T2(180, y + 40, '트랜잭션', 'vza2-s vza2-b');
      s += P2('M52 ' + (y + 58) + ' H308', 'vza2-lm vza2-dash') + C2(54, y + 58, 6, L[4] + ' ' + L[3]);
      if (i) s += R2(302, y + 20, 44, 46, 'vza2-rb vza2-ov vza2-lr', 6) + T2(180, y + 82, '빠르지만 잠깐 불일치', 'vza2-s vza2-b vza2-bd');
    });
    return SV(360, 190, 'Eager 는 트랜잭션 실행 중 즉시 복제 DB 에 반영, Lazy 는 끝난 뒤 따로 전달해 잠깐 불일치', s);
  })();
  // 단방향 해시는 화살표가 한쪽으로만(되돌리기 X), 양방향은 암호문 → 원문으로 다시 돌아옴
  var encSvg = (function () {
    var s = T2(10, 16, '비밀번호 → 단방향 해시 (+솔트)', 'vza2-b vza2-ac', 'start');
    s += R2(14, 28, 96, 30, 'vza2-bx', 5) + T2(62, 48, '비밀번호', 'vza2-s') + R2(236, 28, 110, 30, 'vza2-bxa', 5) + T2(291, 48, '해시값', 'vza2-s vza2-b');
    s += G2('vza2-i10', P2('M112 43 H226', 'vza2-la') + AH(234, 43, 'r', 'vza2-ac') + T2(172, 37, '해시', 'vza2-s vza2-ac'));
    s += G2('vza2-i30', P2('M234 66 Q172 86 112 66', 'vza2-lb vza2-dash') + P2('M164 70 L180 86 M180 70 L164 86', 'vza2-lb') + T2(172, 102, '복호화 불필요', 'vza2-s vza2-b vza2-bd'));
    s += T2(10, 132, '주민번호·계좌번호 → 양방향 (대칭키)', 'vza2-b vza2-c2', 'start');
    s += R2(14, 144, 96, 30, 'vza2-bx', 5) + T2(62, 164, '원문', 'vza2-s') + R2(236, 144, 110, 30, 'vza2-bx2', 5) + T2(291, 164, '암호문', 'vza2-s vza2-b');
    s += G2('vza2-i10', P2('M112 159 H226', 'vza2-l2') + AH(234, 159, 'r', 'vza2-c2') + T2(172, 153, '암호화', 'vza2-s vza2-c2'));
    s += G2('vza2-i40', P2('M236 182 Q172 202 116 182', 'vza2-l2') + AH(110, 180, 'l', 'vza2-c2') + T2(172, 212, '다시 읽음 (복호화)', 'vza2-s vza2-b vza2-c2'));
    return SV(360, 220, '비밀번호는 되돌릴 필요 없는 단방향 해시, 주민번호·계좌번호는 다시 읽어야 해서 양방향 대칭키 암호화', s);
  })();
  V['DB 이중화 · 암호화 · 접근제어'] = vz([
    sec('DB 이중화 (Replication): 같은 DB 여러 곳', pills(['장애 나도 서비스 계속', '부하 분산'])),
    sec('언제 반영?', fig(repCss, repSvg,
      k('Eager') + ': 트랜잭션 실행 <b>즉시</b> 모든 복제 DB 반영 / ' + k('Lazy') + ': 트랜잭션 끝난 뒤 따로 전달 · 빠르지만 잠깐 불일치')),
    tsec('몇 대가 서비스?', vs(
      MB(TL.actStb, box(k('활동-대기'), 'Active-Standby<br>한 DB 만 서비스, 장애 시 대기 DB 이어받음<br>구성 단순', 'c2')),
      MB(TL.actAct, box(k('활동-활동'), 'Active-Active<br>둘 다 서비스, 처리율 높음<br>구성·동기화 복잡', 'c3'))) +
      box('DB 클러스터링 (서버)', '여러 서버를 하나처럼 · 고가용성 (장애 대비) / 병렬 처리 (성능)', 'c1')),
    sec('DB 암호화: 어디서 암호화하나', stack([
      ['응용', k('API 방식') + ' · 응용에서 모듈 호출 · DB 서버 부하 X · <b>응용 수정 필요</b>'],
      ['DB 서버', k('플러그인 방식') + ' · 서버에 모듈 설치 · 응용 수정 최소 · DB 서버 부하'],
      ['커널', k('TDE') + ' · DBMS 커널이 저장 시 자동 암·복호화 · <b>응용 수정 없음</b>', 'hl'],
      ['혼합', '하이브리드 = API + 플러그인']
    ])),
    sec('무엇으로 암호화?', fig('', encSvg,
      '비밀번호: 복호화 불필요 → <b>단방향 해시</b> (+솔트) / 주민번호·계좌번호: 다시 읽어야 함 → 양방향 (대칭키)')),
    sec('DB 접근제어', pills(['<code>GRANT/REVOKE</code> (DAC 방식)', '필요한 열만 <b>뷰</b>', '권한 묶음 ' + k('역할(ROLE)'), '접근 기록 <b>감사(Audit)</b>']) +
      code('CREATE ROLE 조회자;\nGRANT SELECT ON 학생 TO 조회자;\nGRANT 조회자 TO 김철수;   -- 역할 기반(RBAC)') +
      aflow([box('권한 SELECT'), box('역할 조회자'), box('김철수')]) +
      link('DAC·MAC·RBAC 정책 → \'접근 통제\' 차시 · DAS·NAS·SAN → \'저장 · 가용성 · 백업\' 차시'))
  ]);

  // ---- 19. 파티셔닝 · 클러스터링 · 사이징 ----
  // 파티션 나누기: 행(점)이 규칙에 맞는 조각으로 들어감. 해시는 세 점이 세 조각에 고르게
  var parCss = '@keyframes vza2-mv{0%,10%{transform:translateX(0);opacity:1}40%,90%{transform:translateX(var(--dx));opacity:1}100%{transform:translateX(var(--dx));opacity:0}}' +
    AN('vza2-mv', 'transform:translateX(var(--dx))');
  var parSvg = (function () {
    var s = '', bx = [181, 251, 321];
    var rows = [['범위 Range', '5월', ['1~4월', '5~8월', '9~12월'], [1]], ['해시 Hash', '행들', ['h = 0', 'h = 1', 'h = 2'], [0, 1, 2]], ['리스트 List', '부산', ['서울', '부산', '광주'], [1]]];
    rows.forEach(function (r, i) {
      var y = 64 * i;
      s += T2(10, y + 16, r[0], 'vza2-b vza2-ac', 'start') + R2(10, y + 26, 70, 26, 'vza2-bx2', 5) + T2(45, y + 44, r[1], 'vza2-s vza2-b');
      r[2].forEach(function (b, j) { s += R2(bx[j] - 31, y + 25, 62, 28, r[3].indexOf(j) >= 0 ? 'vza2-bxa' : 'vza2-bx', 5) + T2(bx[j], y + 44, b, 'vza2-s'); });
      s += P2('M84 ' + (y + 39) + ' H140', 'vza2-lm vza2-dash');
      r[3].forEach(function (j, q) {
        s += C2(90, y + 39, 6, 'vza2-ac vza2-mv', '') .replace('/>', ' style="--dx:' + (bx[j] - 90) + 'px;animation-delay:' + (q * 0.6).toFixed(1) + 's"/>');
      });
    });
    return SV(360, 186, '범위는 구간, 해시는 해시 함수로 고르게, 리스트는 지정 값 목록으로 행을 파티션에 나눔', s);
  })();
  // 메모리 칸 8개: 시간 = 같은 칸이 거듭 깜빡 / 공간 = 한 칸 뒤 이웃 칸 / 순차 = 왼쪽부터 차례로 물결
  var locCss =
    '@keyframes vza2-tb{0%,6%{opacity:.15}10%,20%{opacity:1}26%,36%{opacity:.15}40%,50%{opacity:1}56%,66%{opacity:.15}70%,92%{opacity:1}100%{opacity:.15}}' +
    '@keyframes vza2-wv{0%,55%,100%{opacity:.15}15%,35%{opacity:1}}' + AN('vza2-tb') + AN('vza2-wv', '', '4s');
  var locSvg = (function () {
    var s = '';
    [['시간 지역성', '최근 쓴 것을 곧 또'], ['공간 지역성', '쓴 주소 근처를 곧'], ['순차 지역성', '순서대로 이어서']].forEach(function (r, i) {
      var y = 68 * i;
      s += T2(10, y + 27, r[0], 'vza2-b', 'start');
      for (var k = 0; k < 8; k++) {
        var x = 104 + 30 * k;
        s += R2(x, y + 8, 28, 28, 'vza2-bx', 4);
        if (i === 0 && k === 2) s += R2(x, y + 8, 28, 28, 'vza2-bxa vza2-tb', 4);
        if (i === 1 && k === 4) s += R2(x, y + 8, 28, 28, 'vza2-bxa vza2-i10', 4);
        if (i === 1 && (k === 3 || k === 5)) s += R2(x, y + 8, 28, 28, 'vza2-bx2 vza2-i30', 4);
        if (i === 2) s += R2(x, y + 8, 28, 28, 'vza2-bxa vza2-wv', 4, ' style="animation-delay:' + (k * 0.35).toFixed(2) + 's"');
      }
      s += T2(223, y + 56, r[1], 'vza2-s vza2-mu');
    });
    return SV(360, 204, '시간 지역성은 같은 칸을 곧 또, 공간 지역성은 근처 칸, 순차 지역성은 순서대로 이어서 사용', s);
  })();
  V['파티셔닝 · 클러스터링 · 사이징'] = vz([
    sec('파티셔닝: 큰 테이블을 조각으로', fig(parCss, parSvg,
      k('범위') + ' Range: 날짜·숫자 구간 · ' + k('해시') + ' Hash: 해시 함수로 고르게 · ' + k('리스트') + ' List: 지정 값 목록 (지역 코드) · ' +
      k('조합') + ' Composite: 두 방식 결합') + vs(
      box('장점', '필요한 파티션만 읽어 빠름<br>일부 장애가 전체로 안 번짐<br>파티션 단위 백업·관리', 'ok'),
      box('단점', '파티션 넘나드는 조인 비용 ↑<br>관리 복잡', 'bad')) +
      pills(['병렬 DB 수평 분할: ' + k('라운드 로빈') + ' (차례로 돌아가며) · 범위 · 해시']) +
      trap('유닛 분할 · 예측 분할 같은 방식은 없음')),
    sec('클러스터링: 같은 키 값 → 같은 데이터 블록', flow([box('함께 조회되는 데이터'), box('같은 블록에 모음'), box('디스크 I/O ↓', '', 'ok')]) +
      vs(box('유리', '조회·범위 검색 많을 때', 'ok'), box('불리', '<b>입력·수정·삭제 잦으면</b> (재배치 부담)', 'bad')) +
      box('클러스터드 인덱스', '데이터 물리 순서 = 인덱스 순서 · 테이블당 1개', 'c1')),
    sec('테이블 저장 사이징', box('공식', '평균 행 길이 × (초기 건수 + 증가 건수 × 보관 기간) + 여유 공간', 'hl') +
      flow([box('250 바이트', '행 길이', 'c1'), box('40만 + 10만 × 3년', '= 70만 건', 'c2'), box('약 <b>175MB</b>', '250 × 70만 (인덱스 별도)', 'ok')])),
    sec('데이터 지역화 (Locality): 자주·함께 쓰는 것을 가까이', fig(locCss, locSvg,
      k('시간') + ' 지역성: 최근 쓴 것을 곧 또 (반복문 변수, 카운터) · ' + k('공간') + ' 지역성: 쓴 주소 근처를 곧 (배열 순회) · ' +
      k('순차') + ' 지역성: 순서대로 이어서 (분기 없는 명령 실행)') + link('이용: 클러스터링 · 파티셔닝 · 캐시 · 분산 DB 지역 배치')),
    sec('DB 백업', pills(['전체 · 차등 · 증분 (\'저장 · 가용성 · 백업\' 차시)', '+ <b>트랜잭션 로그 백업</b>']) +
      TSTY + vs(MB(TL.hot, box(k('핫(온라인) 백업'), '운영 중', 'c4')), MB(TL.cold, box(k('콜드(오프라인) 백업'), 'DB 멈추고', 'c1'))))
  ]);

  // ---- 20. 무결성 제약 조건 ----
  // 부모 행 삭제 → 자식 행에 일어나는 일 네 칸: 같이 지워짐 / 10 → NULL / 10 → 기본값 / 삭제 거부
  var refCss = '@keyframes vza2-o40{0%,40%{opacity:1}46%,94%{opacity:0}100%{opacity:1}}' + AN('vza2-o40', 'opacity:0');
  var refSvg = (function () {
    var s = '';
    [['CASCADE', '같이 삭제', 'cas'], ['SET NULL', 'NULL 로', 'NULL'], ['SET DEFAULT', '기본값으로', '기본값'], ['RESTRICT', '거부', 'res']].forEach(function (o, i) {
      var x = 180 * (i % 2), y = 108 * Math.floor(i / 2);
      s += T2(x + 10, y + 18, o[0], 'vza2-b vza2-ac', 'start');
      s += R2(x + 10, y + 28, 100, 26, 'vza2-bx', 4) + T2(x + 60, y + 46, '부모 키 10', 'vza2-s');
      s += P2('M' + (x + 60) + ' ' + (y + 56) + ' V' + (y + 62), 'vza2-lm') + AH(x + 60, y + 54, 'u', 'vza2-mu');
      s += R2(x + 10, y + 64, 100, 26, 'vza2-bx', 4) + T2(x + 40, y + 82, '자식 FK', 'vza2-s');
      if (o[2] === 'cas' || o[2] === 'res') s += T2(x + 92, y + 82, '10', 'vza2-s vza2-b');
      else s += T2(x + 92, y + 82, '10', 'vza2-s vza2-b vza2-o40') + T2(x + 88, y + 82, o[2], 'vza2-s vza2-b vza2-c2 vza2-i40');
      if (o[2] === 'res') s += R2(x + 7, y + 25, 106, 32, 'vza2-rb vza2-dash vza2-i20', 6) + T2(x + 142, y + 46, '삭제', 'vza2-s vza2-mu vza2-i20') + T2(x + 142, y + 66, '거부', 'vza2-b vza2-bd vza2-i40');
      else s += P2('M' + (x + 14) + ' ' + (y + 41) + ' H' + (x + 106), 'vza2-lb vza2-i20') + T2(x + 142, y + 66, o[1], 'vza2-s vza2-b vza2-bd vza2-i40');
      if (o[2] === 'cas') s += P2('M' + (x + 14) + ' ' + (y + 77) + ' H' + (x + 106), 'vza2-lb vza2-i40');
    });
    return SV(360, 206, '부모 행 삭제 시 CASCADE 는 자식도 삭제, SET NULL 은 NULL, SET DEFAULT 는 기본값, RESTRICT 는 삭제 거부', s);
  })();
  V['무결성 제약 조건'] = vz([
    tsec('핵심 세 가지', row(3, [
      MB(TL.iEnt, box(k('개체 무결성'), '기본키 NULL·중복 불가' + ex('상품코드에 <code>NULL</code>, 또는 있는 <code>P01</code> 을 또 넣기 → 거부'), 'c1')),
      MB(TL.iRef, box(k('참조 무결성'), '외래키 = NULL 이거나 참조 릴레이션 기본키 값' + ex('주문.상품코드 = <code>P99</code> (상품 표에 없음) → 거부'), 'c2')),
      MB(TL.iDom, box(k('도메인 무결성'), '속성 값은 정의된 도메인 범위 안' + ex('별점 = <code>6</code> (1~5만 허용) → 거부'), 'c3'))
    ]) + row(2, [
      MB(TL.iUsr, box('사용자 정의 무결성', '사용자가 정한 <b>업무 규칙</b>을 만족' + ex('주문 수량은 재고 이하'), 'c4')),
      MB(TL.iNul, box('NULL 무결성', '정해진 속성은 <b>NULL 불가</b>' + ex('<code>이름 NOT NULL</code> 에 빈 값 → 거부'), 'c4')),
      MB(TL.iUnq, box('고유 무결성', '정해진 속성 값은 <b>서로 달라야</b> (UNIQUE)' + ex('<code>이메일 UNIQUE</code> 에 같은 주소 두 번 → 거부'), 'c4')),
      MB(TL.iKey, box('키 무결성', '릴레이션에 <b>키가 하나 이상</b> 있어야' + ex('상품 표엔 상품코드 같은 키가 꼭 있음'), 'c4'))
    ]) +
      '<div class="vz-box hl"><div class="vz-h">예시 한 줄로 읽기</div><div class="vz-d">상품(<u>상품코드</u>) · 주문(번호, 상품코드 FK, 별점 1~5) 에 주문 <code>(P01, 별점 5)</code> → 통과, <code>(P99, 별점 3)</code> → <b>참조</b> 위반, <code>(P01, 별점 6)</code> → <b>도메인</b> 위반.</div></div>' +
      trap('외래키에 <b>NULL</b> 은 허용(아직 안 정함), <b>없는 값</b>만 거부. 기본키에 NULL 이면 <b>개체</b> 무결성 위반.')),
    sec('참조 무결성 옵션 (부모 삭제·변경 시)', fig(refCss, refSvg,
      '부모 행을 지울 때 (변경도 같음): <b>CASCADE</b> 같이 삭제·변경 · <b>SET NULL</b> NULL 로 · <b>SET DEFAULT</b> 기본값으로 · <b>RESTRICT</b> 거부')),
    sec('무결성 vs 보안', vs(box(k('무결성'), '데이터를 <b>정확·일관</b>하게 (대상: 도메인·키·종속성)', 'c1'), box(k('보안'), '<b>허가받지 않은 사용자</b>의 접근·갱신 막기', 'c3')))
  ]);

  // ---- 21. 키 ----
  V['키 (Key)'] = vz([
    sec('조건이 늘수록 안쪽으로', '<div class="vz2-nest"><div class="vz2-t">' + k('슈퍼키') + ' <small>유일성만 (최소성 X)</small></div>' +
      '<div class="vz2-nest in"><div class="vz2-t">' + k('후보키') + ' <small>유일성 + 최소성</small></div>' +
      row(2, [box(k('기본키'), '후보키 중 선택<br>NULL 불가, 중복 불가', 'c1'), box('대체키', '기본키 뺀 나머지 후보키', 'c2')]) +
      '</div></div>'),
    sec('다른 릴레이션과 연결', flow([box(k('외래키'), '', 'c4'), box('다른 릴레이션의 기본키', '참조', 'c1')])),
    trap('기본키 = NULL·중복 불가, 튜플 구별, 외래키가 참조. 하지만 <b>검색에 꼭 필요하지는 않음</b> (아무 열로나 검색 가능)')
  ]);

  // ---- 22. 반정규화 기법 ----
  // 왼쪽 표는 가로로 잘려 아래 행 묶음이 내려가고, 오른쪽 표는 세로로 잘려 오른쪽 열 묶음이 옆으로 벌어짐
  var splCss =
    '@keyframes vza2-hs{0%,15%{transform:translateY(0)}30%,88%{transform:translateY(12px)}100%{transform:translateY(0)}}' +
    '@keyframes vza2-vs{0%,15%{transform:translateX(0)}30%,88%{transform:translateX(12px)}100%{transform:translateX(0)}}' +
    AN('vza2-hs', 'transform:translateY(12px)') + AN('vza2-vs', 'transform:translateX(12px)');
  var splSvg = (function () {
    var cw = 32.5, s = '';
    var cells = function (x0, c0, c1, r0, r1) {
      var t = '';
      for (var r = r0; r < r1; r++) for (var c = c0; c < c1; c++) t += R2(x0 + cw * c, 30 + 18 * r, cw, 18, r === 0 ? 'vza2-bxa' : 'vza2-bx', 0);
      return t;
    };
    s += T2(85, 16, '수평 분할 · 행 단위', 'vza2-s vza2-b') + cells(20, 0, 4, 0, 3) + G2('vza2-hs', cells(20, 0, 4, 3, 5)) + P2('M12 90 H158', 'vza2-lb vza2-dash');
    s += T2(85, 152, '예: 연도별', 'vza2-s vza2-mu');
    s += T2(281, 16, '수직 분할 · 열 단위', 'vza2-s vza2-b') + cells(210, 0, 2, 0, 5) + G2('vza2-vs', cells(210, 2, 4, 0, 5)) + P2('M281 22 V128', 'vza2-lb vza2-dash');
    s += T2(242, 152, '자주 쓰는 열', 'vza2-s vza2-mu') + T2(321, 152, '아닌 열', 'vza2-s vza2-mu');
    return SV(360, 162, '수평 분할은 행 단위로, 수직 분할은 열 단위로 테이블을 나눔', s);
  })();
  V['반정규화 기법'] = vz([
    sec('반정규화 (Denormalization, 역정규화)', vs(
      box('얻는 것', '<b>조회 성능·편의</b><br>정규화 모델을 의도적으로 통합·중복·분리', 'ok'),
      box('대가', '<b>일관성·무결성 저하</b><br>저장 공간 ↑ · 입력·수정 복잡', 'bad'))),
    tsec('기법 분류', row(2, [
      MB(TL.dMerge, box('테이블 병합', '1:1 관계 · 1:N 관계 · 슈퍼/서브타입 통합', 'c1')),
      MB(TL.dAdd, box('테이블 추가', '<b>중복</b> · <b>통계</b>(집계) · <b>이력</b> · <b>부분</b>(자주 쓰는 열만) · 진행 테이블', 'c3')),
      MB(TL.dCol, box('칼럼 반정규화', '<b>중복 칼럼</b> (조인 ↓) · <b>파생 칼럼</b> (계산값 저장) · 이력 칼럼 · PK 에 의한 칼럼 · 오작동 대비 칼럼', 'c4')),
      MB(TL.dRel, box('관계 반정규화', '<b>중복 관계</b> 추가 (조인 경로 단축)', 'c1'))
    ])),
    sec('테이블 분할: 어느 방향으로 자르나', fig(splCss, splSvg,
      k('수평 분할') + ': 행 단위 (예: 연도별) · ' + k('수직 분할') + ': 열 단위 (자주 쓰는 열과 아닌 열 분리)')),
    sec('적용 순서', aflow([
      box('대상 조사', '', '', '1'),
      box('다른 방법 먼저', '뷰 · 클러스터링 · 인덱스 · 응용 로직', 'hl', '2'),
      box('반정규화 적용', '', '', '3')
    ])),
    sec('정규화 vs 반정규화', vs(
      box('정규화', '목적: 중복·이상 제거, 무결성<br>테이블 나눔 → 조인 ↑', 'c1'),
      box('반정규화', '목적: 조회 성능<br>합치거나 중복 → 조인 ↓', 'c4'))),
    trap('인덱스 추가·뷰·클러스터링은 반정규화가 <b>아니라 그 전에 검토하는 대안</b>')
  ]);

  // ---- 23. 물리 모델 품질 · CRUD · 튜닝 ----
  // 조인 방식: NL = 바깥 행마다 안쪽을 훑음 / Sort Merge = 정렬된 두 줄을 나란히 한 칸씩 / Hash = 해시 표를 만든 뒤 찾아 들어감
  var jnCss =
    '@keyframes vza2-no{0%,4%{transform:translateY(0)}33%{transform:translateY(0)}36%,66%{transform:translateY(26px)}69%,100%{transform:translateY(52px)}}' +
    '@keyframes vza2-ni{0%{transform:translateX(0)}30%{transform:translateX(120px)}33.3%{transform:translateX(0)}63%{transform:translateX(120px)}66.6%{transform:translateX(0)}96%,100%{transform:translateX(120px)}}' +
    '@keyframes vza2-sm{0%,10%{transform:translateX(0)}35%{transform:translateX(40px)}60%,100%{transform:translateX(80px)}}' +
    AN('vza2-no', 'transform:translateY(52px)', '6s') + AN('vza2-ni', 'transform:translateX(120px)', '6s') + AN('vza2-sm', 'transform:translateX(80px)');
  var jnSvg = (function () {
    var s = T2(10, 16, 'NL', 'vza2-b vza2-ac', 'start') + T2(350, 16, '바깥 행마다 안쪽을 훑음', 'vza2-s vza2-mu', 'end');
    for (var k = 0; k < 3; k++) s += R2(14, 26 + 26 * k, 60, 24, 'vza2-bx2', 3) + T2(44, 43 + 26 * k, '바깥 ' + (k + 1), 'vza2-s');
    for (k = 0; k < 5; k++) s += R2(150 + 30 * k, 26, 28, 24, 'vza2-bx', 3);
    s += T2(222, 70, '안쪽 테이블', 'vza2-s vza2-mu');
    s += R2(12, 24, 64, 28, 'vza2-ra vza2-no', 5) + R2(148, 24, 32, 28, 'vza2-ra vza2-ni', 5);
    var y = 118;
    s += T2(10, y, 'Sort Merge', 'vza2-b vza2-ac', 'start') + T2(350, y, '정렬 후 나란히 병합', 'vza2-s vza2-mu', 'end');
    [['1', '3', '5'], ['1', '4', '5']].forEach(function (r, j) {
      r.forEach(function (v, q) { s += R2(120 + 40 * q, y + 10 + 30 * j, 36, 24, j ? 'vza2-bx2' : 'vza2-bx', 3) + T2(138 + 40 * q, y + 27 + 30 * j, v, 'vza2-s vza2-b'); });
      s += T2(60, y + 27 + 30 * j, j ? 'B (정렬됨)' : 'A (정렬됨)', 'vza2-s');
    });
    s += R2(117, y + 7, 42, 60, 'vza2-ra vza2-sm', 6);
    y = 210;
    s += T2(10, y, 'Hash', 'vza2-b vza2-ac', 'start') + T2(350, y, '해시 표 만든 뒤 찾기', 'vza2-s vza2-mu', 'end');
    s += G2('vza2-i10', R2(14, y + 10, 140, 40, 'vza2-bx', 5) + T2(84, y + 66, '① 해시 표 만들기', 'vza2-s'));
    for (k = 0; k < 4; k++) s += R2(22 + 33 * k, y + 18, 27, 24, 'vza2-bxa vza2-i' + (10 + 10 * k), 3);
    s += R2(240, y + 18, 60, 24, 'vza2-bx2', 3) + T2(270, y + 35, '찾을 행', 'vza2-s');
    s += G2('vza2-i50', P2('M238 ' + (y + 30) + ' Q200 ' + (y + 8) + ' 160 ' + (y + 26), 'vza2-la') + AH(152, y + 30, 'l', 'vza2-ac') + T2(270, y + 66, '② 같은 칸 찾기', 'vza2-s'));
    return SV(360, 286, 'NL 은 바깥 행마다 안쪽을 훑고, Sort Merge 는 정렬된 두 줄을 병합, Hash 는 해시 표를 만든 뒤 찾음', s);
  })();
  var ieSvg = '<svg class="vz-svg" viewBox="0 0 360 80" role="img" aria-label="IE 표기: 까마귀발 다, 막대 1 필수, 원 0 선택">' +
    '<path d="M20 30 H90 M70 30 L90 14 M70 30 L90 46" style="stroke:var(--ink);stroke-width:2.5;fill:none"/>' +
    '<text x="55" y="70" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">까마귀발 = 多(N)</text>' +
    '<path d="M140 30 H220 M200 16 V44" style="stroke:var(--ink);stroke-width:2.5;fill:none"/>' +
    '<text x="180" y="70" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">| = 1·필수</text>' +
    '<path d="M265 30 H322" style="stroke:var(--ink);stroke-width:2.5;fill:none"/>' +
    '<circle cx="330" cy="30" r="8" style="fill:var(--paper);stroke:var(--ink);stroke-width:2.5"/>' +
    '<text x="300" y="70" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">○ = 0·선택</text>' +
    '</svg>';
  var g = function (cls, t) { return '<span class="' + cls + '">' + t + '</span>'; };
  var crud = '<div class="vz2-grid">' +
    g('h', '') + g('h', '회원') + g('h', '주문') + g('h miss', '상품') +
    g('r', '회원 가입') + g('c', 'C') + g('', '') + g('', '') +
    g('r', '주문 등록') + g('c', 'R') + g('c', 'C') + g('c', 'R') +
    g('r', '주문 취소') + g('', '') + g('c', 'D') + g('', '') +
    '</div>';
  V['물리 모델 품질 · CRUD · 튜닝'] = vz([
    sec('물리 모델 품질 기준 (논리 모델과 같은 6개)', pills(['정확성', '완전성', '준거성', '최신성', '일관성', '활용성']) +
      link('테이블·칼럼·인덱스에 적용') +
      pills(['명명 규칙', '타입·길이 통일', '키·인덱스 적절성', '반정규화 근거'])),
    sec('물리 E-R 다이어그램', aflow([box('논리 ERD', '엔터티·속성', 'c1'), box('물리 ERD', '테이블·칼럼·<b>데이터 타입·PK/FK·인덱스</b>', 'c2')]) +
      link('IE (까마귀발) 표기') + ieSvg),
    sec('CRUD 분석: 프로세스(행) × 테이블(열)', crud +
      pills(['테이블마다 <b>C 하나 이상</b>?', 'R 있나?', '아무도 안 쓰는 테이블?', '테이블 안 쓰는 프로세스?']) +
      '<div class="vz-trap"><span>위 표의 <b>상품</b>은 C 가 없음 → 누락 (만드는 프로세스 없음)</span></div>' +
      link('트랜잭션 분석 · 인덱스 설계의 근거')),
    tsec('SQL 성능 튜닝: 옵티마이저', vs(
      MB(TL.rbo, box(k('규칙 기반'), 'RBO · 정해진 우선순위', 'c1')),
      MB(TL.cbo, box(k('비용 기반'), 'CBO · 통계로 비용 가장 적은 실행 계획', 'c2'))) +
      pills(['실행 계획 확인 <code>EXPLAIN</code>', '힌트로 유도'])),
    sec('인덱스를 못 쓰는 조건 (피하기)', row(3, [
      box('열에 함수·연산', '<code>SUBSTR(이름,1,1)</code>', 'bad'),
      box('앞쪽 와일드카드', "<code>LIKE '%수'</code>", 'bad'),
      box('묵시적 형변환', '', 'bad')
    ]) + pills(['<code>SELECT *</code> 대신 필요한 열만', '부분 범위 처리'])),
    sec('조인 방식', fig(jnCss, jnSvg,
      k('NL') + ' Nested Loop: 적은 결과·인덱스 · ' + k('Sort Merge') + ': 정렬 후 병합 · ' + k('Hash') + ': 대량 데이터 동등 조인'))
  ]);

  // ---- 24. 데이터 전환 기술 · 계획 ----
  // 6번 레코드 찾기: 순차 = 1번부터 한 칸씩 / 색인 순차 = 인덱스로 근처(5번) 간 뒤 한 칸 / 직접 = 해싱으로 바로 6번 (빈 칸 = 공간 낭비)
  var filCss =
    '@keyframes vza2-sc{0%,6%{transform:translateX(0)}14%{transform:translateX(30px)}22%{transform:translateX(60px)}30%{transform:translateX(90px)}38%{transform:translateX(120px)}46%,100%{transform:translateX(150px)}}' +
    '@keyframes vza2-ix{0%,24%{opacity:0;transform:translateX(0)}28%,36%{opacity:1;transform:translateX(0)}44%,100%{opacity:1;transform:translateX(30px)}}' +
    AN('vza2-sc', 'transform:translateX(150px)') + AN('vza2-ix', 'transform:translateX(30px)');
  var filSvg = (function () {
    var s = '', rows = [['순차 파일', '입력 순서대로 · 검색 느림', '1번부터'], ['색인 순차 파일', '인덱스 + 순차·직접 둘 다', '인덱스'], ['직접 파일', '주소 계산 → 바로 · 빠름', '해싱']];
    rows.forEach(function (r, i) {
      var y = 80 * i;
      s += T2(10, y + 16, r[0], 'vza2-b vza2-ac', 'start') + T2(350, y + 16, r[1], 'vza2-s vza2-mu', 'end');
      s += R2(10, y + 26, 82, 24, 'vza2-bx2', 4) + T2(51, y + 43, r[2], 'vza2-s vza2-b');
      for (var k = 0; k < 8; k++) {
        var x = 104 + 30 * k, empty = i === 2 && (k === 1 || k === 3 || k === 6);
        s += R2(x, y + 26, 28, 24, empty ? 'vza2-bx vza2-dash' : (k === 5 ? 'vza2-bxo' : 'vza2-bx'), 3) + T2(x + 14, y + 43, empty ? '빈' : String(k + 1), 'vza2-s vza2-mu');
      }
      if (i === 0) s += R2(102, y + 24, 32, 28, 'vza2-ra vza2-sc', 5);
      if (i === 1) s += G2('vza2-i10', P2('M51 ' + (y + 51) + ' Q145 ' + (y + 78) + ' 238 ' + (y + 58), 'vza2-la') + AH(238, y + 51, 'u', 'vza2-ac')) + R2(222, y + 24, 32, 28, 'vza2-ra vza2-ix', 5);
      if (i === 2) s += G2('vza2-i20', P2('M51 ' + (y + 51) + ' Q160 ' + (y + 80) + ' 268 ' + (y + 58), 'vza2-la') + AH(268, y + 51, 'u', 'vza2-ac') + R2(252, y + 24, 32, 28, 'vza2-ra', 5));
    });
    return SV(360, 240, '6번 레코드 찾기: 순차 파일은 처음부터 차례로, 색인 순차 파일은 인덱스로 근처에 간 뒤 순차로, 직접 파일은 해싱 주소로 바로', s);
  })();
  V['데이터 전환 기술 · 계획'] = vz([
    sec('데이터 전환 (Migration, 이행)', flow([box('AS-IS', '기존 시스템', 'c4'), box('TO-BE', '새 시스템', 'c1')])),
    sec('초기 데이터 구축: 운영 전 코드·기준 정보·기존 업무 데이터 적재', aflow([
      box('범위 정의', '', '', '1'), box('원천 분석', '', '', '2'), box('매핑', '', '', '3'), box('전환', '', '', '4'), box('검증', '', '', '5')
    ])),
    sec(k('ETL') + ' — DW 구축의 핵심', aflow([
      box('E 추출', 'Extraction · 원천에서 꺼냄', 'c1'),
      box('T 변환', 'Transformation · 정제·코드 변환·형식 통일·중복 제거·통합', 'c2'),
      box('L 적재', 'Loading · 목표 DB·DW 에 넣음', 'c3')
    ]) + link('적재한 뒤 목표 시스템에서 변환하면 <b>ELT</b>')),
    sec('파일 처리 기술 (파일 편성)', fig(filCss, filSvg,
      k('순차 파일') + ': 입력 순서대로 저장 · 일괄 처리·저장 효율 좋음 · 검색 느림<br>' +
      k('색인 순차 파일') + ' (ISAM · VSAM): 키 순서 + 인덱스 · <b>순차·직접(랜덤) 둘 다</b><br>' +
      k('직접 파일') + ': 해싱으로 주소 계산 → 바로 접근 · 빠름 · 공간 낭비 가능') + aflow([box('원천', '', 'c4'), box('Unload', 'CSV·고정 길이 파일'), box('Load', '목표 DB', 'c1')])),
    sec('전환 수행 계획서', pills(['범위·대상', '일정', '조직·역할', '전환 방법·절차', '위험 대응·<b>롤백</b> 계획', '검증 방안']) +
      box(k('리허설'), '실제 전환 전 소요 시간·문제 미리 확인', 'hl')),
    sec('체크리스트: 단계별 점검표', aflow([
      box('전환 전', '원천 백업 · 데이터 동결 · 전환 프로그램 준비', 'c1'),
      box('전환 중', '건수 · 오류 로그', 'c2'),
      box('전환 후', '검증 · 업무 확인', 'c3')
    ]))
  ]);

  // ---- 25. 데이터 검증 · 정제 ----
  // 오류 하나의 상태: 강조 테두리가 Open → Assigned → Fixed → Closed 로 이동. Deferred·Classified 는 따로 (어디서 갈라지는지는 카드에 없어 선을 긋지 않음)
  var errCss =
    '@keyframes vza2-q1{0%,23%{opacity:1}25%,100%{opacity:0}}' +
    '@keyframes vza2-q2{0%,23%{opacity:0}25%,48%{opacity:1}50%,100%{opacity:0}}' +
    '@keyframes vza2-q3{0%,48%{opacity:0}50%,73%{opacity:1}75%,100%{opacity:0}}' +
    '@keyframes vza2-q4{0%,73%{opacity:0}75%,98%{opacity:1}100%{opacity:0}}' +
    AN('vza2-q1') + AN('vza2-q2') + AN('vza2-q3') + AN('vza2-q4');
  var errSvg = (function () {
    var s = '';
    [['Open', '보고'], ['Assigned', '배정'], ['Fixed', '수정'], ['Closed', '확인 종료']].forEach(function (q, i) {
      var x = 4 + 90 * i;
      s += R2(x, 12, 78, 50, i === 3 ? 'vza2-bxo' : 'vza2-bx', 6) + R2(x - 2, 10, 82, 54, (i === 3 ? 'vza2-ro' : 'vza2-ra') + ' vza2-ov vza2-q' + (i + 1), 8) +
        T2(x + 39, 34, q[0], 'vza2-b') + T2(x + 39, 53, q[1], 'vza2-s');
      if (i < 3) s += P2('M' + (x + 79) + ' 37 H' + (x + 85), 'vza2-lm') + AH(x + 91, 37, 'r', 'vza2-mu');
    });
    s += T2(180, 86, '그 밖의 상태', 'vza2-s vza2-mu');
    s += R2(24, 94, 146, 44, 'vza2-bx vza2-dash', 6) + T2(97, 113, 'Deferred', 'vza2-b') + T2(97, 131, '연기', 'vza2-s');
    s += R2(190, 94, 146, 44, 'vza2-bx vza2-dash', 6) + T2(263, 113, 'Classified', 'vza2-b') + T2(263, 131, '오류 아님 판정', 'vza2-s');
    return SV(360, 146, '오류 처리 상태: Open, Assigned, Fixed, Closed 순서. 그 밖에 Deferred, Classified', s);
  })();
  V['데이터 검증 · 정제'] = vz([
    sec('데이터 검증: 정확하고 빠짐없나', row(2, [
      box(k('로그 검증'), '추출·전환·적재 단계 <b>건수</b>를 로그로 비교', 'c1'),
      box('기본 항목 검증', '로그 외 정한 항목 (금액 합계 등)', 'c2'),
      box('응용 프로그램 검증', '새 시스템 프로그램으로 조회', 'c3'),
      box('응용 데이터 검증', '미리 정한 <b>업무 규칙</b>에 맞나', 'c4'),
      box('값 검증', '숫자 합계·코드 값 등 <b>값 자체</b> 일치', 'c1')
    ])),
    sec('검증 단계', aflow([box('추출', '', '', '1'), box('전환', '', '', '2'), box('DB 적재', '', '', '3'), box('적재 후', '', '', '4'), box('전환 완료 후', '통합 검증', 'hl', '5')])),
    sec('데이터 품질 분석: 원천·목적 정합성', box('프로파일링', '오류 후보 찾기', 'c2') +
      pills(['값 분포', 'NULL 비율', '형식 패턴', '범위', '중복'])),
    sec('오류 데이터 측정', aflow([box('정상·오류 건수 세기', '', 'c1'), box('오류 목록', '', 'c2'), box('원인·<b>심각도</b> 분류', '상 · 중 · 하', 'c4')]) +
      box('오류율', '= 오류 건수 ÷ 전체 건수', 'hl')),
    sec('오류 처리 상태', fig(errCss, errSvg,
      'Open(보고) → Assigned(배정) → Fixed(수정) → Closed(확인 종료) / Deferred(연기), Classified(오류 아님 판정)')),
    sec('데이터 정제: 오류 고쳐 품질 ↑', vs(
      box('원천 데이터 수정', '', 'c1'),
      box('전환 프로그램(규칙) 수정', '', 'c2'), '또는') + link('→ 다시 전환')),
    sec('전체 흐름', aflow([box('품질 분석', '', '', '1'), box('오류 데이터 측정', '', '', '2'), box('정제', '', '', '3'), box('재전환 · 검증', '', 'ok', '4')]))
  ]);
})();
