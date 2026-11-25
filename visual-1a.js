(function () {
  window.CardVisual = window.CardVisual || {};
  var V = window.CardVisual;

  /* ---- 작은 조립 도우미 ---- */
  function K(t) { return '<span class="k">' + t + '</span>'; }
  function box(h, d, cls, n) {
    return '<div class="vz-box' + (cls ? ' ' + cls : '') + '">' + (n != null ? '<span class="vz-n">' + n + '</span>' : '') +
      '<div class="vz-h">' + h + '</div>' + (d ? '<div class="vz-d">' + d + '</div>' : '') + '</div>';
  }
  function sec(cap, inner) { return '<div class="vz-sec">' + (cap ? '<div class="vz-cap">' + cap + '</div>' : '') + inner + '</div>'; }
  function row(c, items) { return '<div class="vz-row ' + c + '">' + items.join('') + '</div>'; }
  function flow(items, arr) { return '<div class="vz-flow">' + items.join('<span class="vz-arr">' + (arr || '→') + '</span>') + '</div>'; }
  function pills(items) { return '<div class="vz-pills">' + items.map(function (p) { return '<span class="vz-pill">' + p + '</span>'; }).join('') + '</div>'; }
  function vs(a, b, x) { return '<div class="vz-vs">' + a + '<span class="vz-x">' + (x || 'vs') + '</span>' + b + '</div>'; }
  function trap(t) { return '<div class="vz-trap"><span>' + t + '</span></div>'; }
  function layer(lv, body, hl) { return '<div class="vz-layer' + (hl ? ' hl' : '') + '"><span class="vz-lv">' + lv + '</span><div>' + body + '</div></div>'; }
  function stack(items) { return '<div class="vz-stack">' + items.join('') + '</div>'; }
  function wrap(inner) { return ST + '<div class="vz">' + inner + '</div>'; }

  /* 강조 이동 키프레임 vza1a-h2 ~ vza1a-h8 : n 단계면 주기의 1/n 동안 켜짐 */
  var HK = '';
  (function () {
    for (var n = 2; n <= 8; n++) {
      var f = 100 / n;
      HK += '@keyframes vza1a-h' + n + '{0%{opacity:0}' + (f * 0.15).toFixed(1) + '%{opacity:1}' + (f * 0.85).toFixed(1) + '%{opacity:1}' + f.toFixed(1) + '%{opacity:0}100%{opacity:0}}';
    }
  })();

  /* 글자 칸 → 칸마다 미니 그림 (vza1a-t-*) : 기본 상태 = 완성된 그림 */
  var TT = (function () {
    var s = '@keyframes vza1a-t-mv{0%{transform:translate(0,0);opacity:0}10%{opacity:1}70%{transform:translate(var(--dx),var(--dy));opacity:1}85%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}' +
      '@keyframes vza1a-t-rt{0%{transform:translate(0,0);opacity:0}8%{transform:translate(0,0);opacity:1}42%,58%{transform:translate(var(--dx),var(--dy));opacity:1}92%{transform:translate(0,0);opacity:1}100%{transform:translate(0,0);opacity:0}}' +
      '@keyframes vza1a-t-hop{0%,8%{transform:translate(0,0);opacity:0}14%,25%{transform:translate(0,0);opacity:1}38%,55%{transform:translate(var(--dx),var(--dy))}68%,90%{transform:translate(var(--ex),var(--ey));opacity:1}96%,100%{transform:translate(var(--ex),var(--ey));opacity:0}}' +
      '@keyframes vza1a-t-sw{0%,30%{transform:translate(0,0)}50%,85%{transform:translate(var(--dx),var(--dy))}100%{transform:translate(0,0)}}' +
      '@keyframes vza1a-t-in{0%,20%{transform:translate(var(--dx),var(--dy))}45%,90%{transform:translate(0,0)}100%{transform:translate(var(--dx),var(--dy))}}' +
      '@keyframes vza1a-t-ta{0%,45%{opacity:1}50%,95%{opacity:0}100%{opacity:1}}' +
      '@keyframes vza1a-t-tb{0%,45%{opacity:0}50%,95%{opacity:1}100%{opacity:0}}' +
      '@keyframes vza1a-t-blk{0%,100%{opacity:1}50%{opacity:.25}}' +
      '@keyframes vza1a-t-gone{0%,30%{opacity:1}50%,85%{opacity:.15}100%{opacity:1}}' +
      '@keyframes vza1a-t-spin{to{transform:rotate(360deg)}}' +
      '@keyframes vza1a-t-shk{0%,55%,100%{transform:translate(0,0)}60%,70%,80%{transform:translate(-3px,0)}65%,75%{transform:translate(3px,0)}}' +
      '@keyframes vza1a-t-shr{0%,25%{transform:scale(1)}50%,85%{transform:scale(.5)}100%{transform:scale(1)}}' +
      '@keyframes vza1a-t-det{0%{transform:translate(0,0);opacity:0}6%{transform:translate(0,0);opacity:1}30%{transform:translate(34px,-24px)}60%{transform:translate(86px,-24px)}85%{transform:translate(120px,0);opacity:1}100%{transform:translate(120px,0);opacity:0}}';
    [2, 3, 4, 5].forEach(function (n) {
      for (var i = 0; i < n; i++) {
        var a = r1(4 + i * 66 / n), b = r1(a + 8), on = r1(i * 100 / n), w = 100 / n;
        s += '@keyframes vza1a-t-a' + n + i + '{0%,' + a + '%{opacity:0}' + b + '%,90%{opacity:1}100%{opacity:0}}';
        s += '@keyframes vza1a-t-o' + n + i + '{0%' + (on > 0 ? ',' + on + '%' : '') + '{opacity:0}' + r1(on + w * 0.15) + '%,' + r1(on + w * 0.85) + '%{opacity:1}' + r1(on + w) + '%,100%{opacity:0}}';
      }
    });
    return s + '.vz1a-tsc{width:100%;max-width:220px;height:auto;display:block;margin:0 auto 4px}' +
      '@media (prefers-reduced-motion:reduce){.vza1a-t-dot{display:none}}';
  })();

  var ST = '<style>' +
    '.vz1a-f{font-family:var(--f-mono);font-size:.875rem;font-weight:700;text-align:center;padding:8px 10px;border-radius:6px;background:var(--accent-soft);color:var(--ink);overflow-wrap:anywhere}' +
    '.vz1a-rel{display:grid;grid-template-columns:84px 1fr;gap:6px 10px;align-items:center;font-size:.8125rem}' +
    '.vz1a-rel svg{width:84px;height:24px;display:block}' +
    '.vz1a-rel b{font-size:.875rem}' +
    '.vz1a-ex{display:block;color:var(--muted);font-size:.875rem;overflow-wrap:anywhere}' +
    '.vz1a-ex code{color:var(--ink)}' +
    '.vz1a-big{font-family:var(--f-mono);font-size:1.25rem;font-weight:700;color:var(--accent);line-height:1}' +
    '.vz1a-msg{display:flex;border:1.5px solid var(--line);border-radius:6px;overflow:hidden;font-size:.8125rem;text-align:center}' +
    '.vz1a-msg > div{padding:6px 4px;flex:1;min-width:0}' +
    '.vz1a-msg > div + div{border-left:1.5px solid var(--line)}' +
    '.vz1a-topo{display:block;width:100%;max-width:150px;height:56px;margin:2px 0}' +
    '.vz1a-pre{margin:0;font-size:.8125rem;overflow-x:auto;white-space:pre-wrap;overflow-wrap:anywhere;background:var(--paper);border:1px solid var(--line);border-radius:6px;padding:6px 8px}' +
    '.vz1a-cap{font-size:.8125rem;color:var(--muted);text-align:center;line-height:1.5}' +
    '.vz1a-arch > *{min-width:180px !important}' +
    '.vz1a-mini{width:100%;max-width:200px;height:auto;display:block;margin:2px auto 4px}' +
    /* 움직이는 그림 (vza1a-) : 기본 상태 = 완성된 그림 */
    '.vza1a-s1{animation:vza1a-s1 7s ease-in-out infinite}.vza1a-s2{animation:vza1a-s2 7s ease-in-out infinite}' +
    '.vza1a-s3{animation:vza1a-s3 7s ease-in-out infinite}.vza1a-s4{animation:vza1a-s4 7s ease-in-out infinite}' +
    '@keyframes vza1a-s1{0%{opacity:.12}8%,92%{opacity:1}100%{opacity:.12}}' +
    '@keyframes vza1a-s2{0%,22%{opacity:.12}30%,92%{opacity:1}100%{opacity:.12}}' +
    '@keyframes vza1a-s3{0%,44%{opacity:.12}52%,92%{opacity:1}100%{opacity:.12}}' +
    '@keyframes vza1a-s4{0%,66%{opacity:.12}74%,92%{opacity:1}100%{opacity:.12}}' +
    '.vza1a-mv{animation:vza1a-mv var(--t,5s) ease-in-out var(--d,0s) infinite}' +
    '@keyframes vza1a-mv{0%{transform:translate(0,0);opacity:0}10%{opacity:1}70%{transform:translate(var(--dx),var(--dy));opacity:1}85%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}' +
    '.vza1a-rt{animation:vza1a-rt var(--t,6s) ease-in-out var(--d,0s) infinite}' +
    '@keyframes vza1a-rt{0%{transform:translate(0,0);opacity:0}8%{transform:translate(0,0);opacity:1}42%,58%{transform:translate(var(--dx),var(--dy));opacity:1}92%{transform:translate(0,0);opacity:1}100%{transform:translate(0,0);opacity:0}}' +
    '.vza1a-lay{animation:vza1a-lay 6s ease-in-out infinite}' +
    '@keyframes vza1a-lay{0%,6%{transform:translate(0,0)}16%,22%{transform:translate(0,28px)}33%,39%{transform:translate(0,56px)}50%,56%{transform:translate(0,84px)}67%,73%{transform:translate(0,56px)}83%,89%{transform:translate(0,28px)}100%{transform:translate(0,0)}}' +
    '.vza1a-relay{animation:vza1a-relay 6s ease-in-out infinite}' +
    '@keyframes vza1a-relay{0%{transform:translate(0,0);opacity:0}6%{transform:translate(0,0);opacity:1}35%,55%{transform:translate(var(--dx),0)}88%{transform:translate(var(--ex),0);opacity:1}100%{transform:translate(var(--ex),0);opacity:0}}' +
    '.vza1a-fill{transform-box:fill-box;transform-origin:left center;animation:vza1a-fill 7s ease-in-out infinite}' +
    '@keyframes vza1a-fill{0%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}}' +
    '.vza1a-cover{transform-box:fill-box;transform-origin:right center;transform:scaleX(0);animation:vza1a-cover 7s linear infinite}' +
    '@keyframes vza1a-cover{0%{transform:scaleX(1)}75%,100%{transform:scaleX(0)}}' +
    '.vza1a-draw{stroke-dasharray:1;stroke-dashoffset:0;animation:vza1a-draw 6s ease-in-out infinite}' +
    '@keyframes vza1a-draw{0%{stroke-dashoffset:1}60%,100%{stroke-dashoffset:0}}' +
    '.vz1a-sc{width:100%;max-width:200px;height:auto;display:block;margin:0 auto 4px}' +
    '.vza1a-spin{animation:vza1a-spin var(--t,6s) linear infinite}' +
    '@keyframes vza1a-spin{to{transform:rotate(360deg)}}' +
    '.vza1a-tilt{animation:vza1a-tilt 6s ease-in-out infinite}' +
    '@keyframes vza1a-tilt{0%,8%{transform:rotate(0deg)}45%,100%{transform:rotate(-6deg)}}' +
    '.vza1a-mv2{animation:vza1a-mv2 var(--t,8s) ease-in-out var(--d,0s) infinite}' +
    '@keyframes vza1a-mv2{0%{transform:translate(0,0);opacity:0}5%{opacity:1}35%{transform:translate(var(--dx),var(--dy));opacity:1}42%,100%{transform:translate(var(--dx),var(--dy));opacity:0}}' +
    '.vza1a-sw{animation:vza1a-sw 6s ease-in-out infinite}' +
    '@keyframes vza1a-sw{0%,25%{transform:translate(0,0)}55%,100%{transform:translate(var(--dx),0)}}' +
    '.vza1a-swing{animation:vza1a-swing 5s ease-in-out infinite}' +
    '@keyframes vza1a-swing{0%,100%{transform:rotate(-60deg)}50%{transform:rotate(40deg)}}' +
    '.vza1a-gone{animation:vza1a-gone 6s ease-in-out infinite}' +
    '@keyframes vza1a-gone{0%,25%{opacity:1}55%,100%{opacity:.15}}' +
    '.vza1a-blk{animation:vza1a-blk 4s ease-in-out var(--d,0s) infinite}' +
    '@keyframes vza1a-blk{0%,100%{opacity:1}50%{opacity:.2}}' +
    HK + TT +
    '@media (prefers-reduced-motion:reduce){.vza1a-anim,.vza1a-anim *{animation:none !important}.vza1a-dot{display:none}}' +
    '</style>';

  /* SVG 색은 style 로 (CSS 변수) */
  var SI = 'style="stroke:var(--ink);stroke-width:2;fill:none"';
  var SD = 'style="stroke:var(--ink);stroke-width:2;fill:none;stroke-dasharray:5 4"';
  var FP = 'style="stroke:var(--ink);stroke-width:2;fill:var(--paper)"';
  var FI = 'style="stroke:var(--ink);stroke-width:2;fill:var(--ink)"';
  var TX = 'style="fill:var(--ink);font-size:13px"';
  var TM = 'style="fill:var(--muted);font-size:13px"';
  function relSvg(body) { return '<svg viewBox="0 0 84 24" aria-hidden="true">' + body + '</svg>'; }

  /* ---- 움직이는 그림 도우미 ---- */
  var TB = 'style="fill:var(--ink);font-size:13px;font-weight:700"';
  function asvg(w, h, label, body, cls) {
    return '<svg class="' + (cls || 'vz-svg') + ' vza1a-anim" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + body + '</svg>';
  }
  function cap(t) { return '<div class="vz1a-cap">' + t + '</div>'; }
  function tx(x, y, t, st, anchor) { return '<text x="' + x + '" y="' + y + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + ' ' + (st || TX) + '>' + t + '</text>'; }
  function rc(x, y, w, h, fill, stroke, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" style="fill:var(--' + fill + ');stroke:var(--' + stroke + ');stroke-width:2' + (extra || '') + '"/>';
  }
  function ln(x1, y1, x2, y2, st) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" ' + (st || SI) + '/>'; }
  function g(cls, body) { return '<g class="' + cls + '">' + body + '</g>'; }
  /* 움직이는 점: kind = mv(한 번 이동) | rt(갔다 옴) */
  function mdot(kind, cx, cy, dx, dy, d, t, col) {
    return '<circle class="vza1a-dot vza1a-' + kind + '" cx="' + cx + '" cy="' + cy + '" r="5" style="fill:var(--' + (col || 'accent') + ');--dx:' + dx + 'px;--dy:' + dy + 'px;--d:' + (d || 0) + 's;--t:' + (t || 5) + 's"/>';
  }
  function srv(x, y, w, h, col) {
    return rc(x, y, w, h, 'paper', col) + ln(x + 6, y + h / 3, x + w - 6, y + h / 3, 'style="stroke:var(--' + col + ');stroke-width:2"') +
      ln(x + 6, y + 2 * h / 3, x + w - 6, y + 2 * h / 3, 'style="stroke:var(--' + col + ');stroke-width:2"');
  }
  function pc(x, y) {
    return '<rect x="' + x + '" y="' + y + '" width="36" height="24" rx="3" ' + FP + '/>' + ln(x + 18, y + 24, x + 18, y + 30) + ln(x + 8, y + 30, x + 28, y + 30);
  }
  /* 가중 평균 상자: (a + 4×b + c) / 6 */
  function wts(a, b, c, res) {
    var s = '', xs = [8, 62, 116, 170, 224, 278];
    xs.forEach(function (x, i) {
      var t = i === 0 ? a : i === 5 ? c : b, f = i === 0 ? 'c2' : i === 5 ? 'c4' : 'accent';
      s += g('vza1a-s' + (i === 0 ? 1 : i === 5 ? 3 : 2), rc(x, 8, 48, 40, f + '-soft', f) + tx(x + 24, 33, t, TB, 'middle'));
    });
    s += tx(143, 64, '× 4', TM, 'middle');
    s += g('vza1a-s4', '<path d="M8 72 V78 H326 V72" ' + SI + '/>' + tx(167, 98, '÷ 6 = ' + res, TB, 'middle'));
    return asvg(340, 106, '가중 평균 그림', s);
  }
  /* CASE 위치: 개발 순서 위 앞·뒤·전체 */
  function caseSvg(code) {
    var s = '';
    [['요구분석', 15], ['설계', 95], [code, 175], ['테스트', 255]].forEach(function (b) { s += rc(b[1], 34, 75, 30, 'paper', 'line') + tx(b[1] + 37.5, 54, b[0], TX, 'middle'); });
    s += g('vza1a-s1', '<path d="M15 30 V24 H170 V30" style="stroke:var(--c1);stroke-width:3;fill:none"/>' + tx(92, 16, '상위 CASE · 앞', TB, 'middle'));
    s += g('vza1a-s2', '<path d="M175 30 V24 H330 V30" style="stroke:var(--c2);stroke-width:3;fill:none"/>' + tx(252, 16, '하위 CASE · 뒤', TB, 'middle'));
    s += g('vza1a-s3', '<path d="M15 68 V74 H330 V68" style="stroke:var(--c3);stroke-width:3;fill:none"/>' + tx(172, 92, '통합 CASE · 전체', TB, 'middle'));
    s += tx(330, 112, '개발 순서 →', TM, 'end');
    return asvg(340, 118, 'CASE 도구가 맡는 단계', s);
  }

  /* ---- 2차: 흐름·구조 그림 도우미 ---- */
  function r1(v) { return Math.round(v * 10) / 10; }
  function ar(x1, y1, x2, y2, col, w) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, hx = x2 - ux * 8, hy = y2 - uy * 8;
    var st = 'style="stroke:var(--' + (col || 'ink') + ');stroke-width:' + (w || 2) + ';fill:none"';
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" ' + st + '/>' +
      '<path d="M' + r1(hx - uy * 5) + ' ' + r1(hy + ux * 5) + ' L' + r1(x2) + ' ' + r1(y2) + ' L' + r1(hx + uy * 5) + ' ' + r1(hy - ux * 5) + '" ' + st + '/>';
  }
  /* 강조 이동: n 단계 중 i 번째, 주기 T 초 (기본 상태 = 강조 없음, 그림은 완성) */
  function hlS(n, i, T) { return 'opacity:0;animation:vza1a-h' + n + ' ' + T + 's ease-in-out ' + r1(i * T / n) + 's infinite'; }
  function hlr(x, y, w, h, n, i, T) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:3;' + hlS(n, i, T) + '"/>';
  }
  function cir(cx, cy, r, f, st) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" style="fill:var(--' + (f || 'paper') + ');stroke:var(--' + (st || 'ink') + ');stroke-width:2"/>'; }
  function dt(cx, cy, r, c) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r || 4) + '" style="fill:var(--' + (c || 'accent') + ')"/>'; }
  function spinG(cx, cy, body, t) { return '<g transform="translate(' + cx + ',' + cy + ')"><g class="vza1a-spin" style="--t:' + (t || 6) + 's">' + body + '</g></g>'; }
  /* 움직이는 묶음: k = mv | rt | mv2(두 번에 한 번) — 움직임 끄면 숨김 */
  function mvg(dx, dy, d, t, body, k) { return '<g class="vza1a-dot vza1a-' + (k || 'mv') + '" style="--dx:' + dx + 'px;--dy:' + dy + 'px;--d:' + (d || 0) + 's;--t:' + (t || 5) + 's">' + body + '</g>'; }
  function sc(body, vb) { return '<svg class="vz1a-sc vza1a-anim" viewBox="0 0 ' + (vb || '160 60') + '" aria-hidden="true">' + body + '</svg>'; }
  function mt(h, d, body, cls, vb) {
    return '<div class="vz-box' + (cls ? ' ' + cls : '') + '">' + sc(body, vb) + '<div class="vz-h">' + h + '</div>' + (d ? '<div class="vz-d">' + d + '</div>' : '') + '</div>';
  }
  /* 단계 흐름 SVG: items = [[라벨('|'=줄바꿈), 보조, 테두리색]], 한 줄 per 개, 넘치면 ㄹ자로 꺾임. 강조가 단계를 따라 이동 */
  function steps(items, o) {
    o = o || {};
    var n = items.length, c = Math.min(n, o.per || 4), rows = Math.ceil(n / c), gap = 20, vg = 24;
    var w = (340 - 16 - gap * (c - 1)) / c, nl = 0, P = [], s = '', i;
    items.forEach(function (it) { var k = it[0].split('|').length + (it[1] ? it[1].split('|').length : 0); if (k > nl) nl = k; });
    var h = o.h || (nl * 17 + 14), T = o.t || Math.min(8, Math.max(4, Math.round(n * 1.3)));
    for (i = 0; i < n; i++) { var rw = Math.floor(i / c), cl = i % c; if (rw % 2) cl = c - 1 - cl; P.push([8 + cl * (w + gap), 4 + rw * (h + vg), rw]); }
    for (i = 0; i < n - 1; i++) {
      var a = P[i], b = P[i + 1];
      if (a[2] === b[2]) s += b[0] > a[0] ? ar(a[0] + w + 2, a[1] + h / 2, b[0] - 2, b[1] + h / 2) : ar(a[0] - 2, a[1] + h / 2, b[0] + w + 2, b[1] + h / 2);
      else s += ar(a[0] + w / 2, a[1] + h + 2, b[0] + w / 2, b[1] - 2);
    }
    items.forEach(function (it, i) {
      var x = r1(P[i][0]), y = P[i][1], L = it[0].split('|'), S = it[1] ? it[1].split('|') : [], ty = y + h / 2 - (L.length + S.length) * 17 / 2 + 13;
      s += rc(x, y, r1(w), h, 'paper', it[2] || 'line') + hlr(x, y, r1(w), h, n, i, T);
      L.forEach(function (t) { s += tx(r1(x + w / 2), r1(ty), t, TB, 'middle'); ty += 17; });
      S.forEach(function (t) { s += tx(r1(x + w / 2), r1(ty), t, TM, 'middle'); ty += 17; });
    });
    var H = 8 + rows * h + (rows - 1) * vg;
    if (o.loop) {
      var f = P[0], l = P[n - 1], fx = r1(f[0] + w / 2), lx = r1(l[0] + w / 2);
      s += '<path d="M' + lx + ' ' + (l[1] + h + 2) + ' V' + (H + 10) + ' H' + fx + '" style="stroke:var(--accent);stroke-width:2;fill:none;stroke-dasharray:5 4"/>' +
        ar(fx, H + 10, fx, f[1] + h + 3, 'accent') + tx(170, H + 28, o.loop, TM, 'middle');
      H += 34;
    }
    return asvg(340, H, o.label || '단계 흐름', s);
  }
  /* 사다리(아래 = 낮은 단계): items 낮은 → 높은 [번호, 이름] */
  function lad(items, label) {
    var n = items.length, rh = 30, H = n * rh + 10, T = Math.min(8, Math.round(n * 1.3)), s = '';
    items.forEach(function (it, i) {
      var y = H - 6 - (i + 1) * rh, w = r1(150 + i * (170 / (n - 1))), top = i === n - 1;
      s += rc(8, y + 2, w, rh - 4, top ? 'accent-soft' : 'paper', top ? 'accent' : 'line') + hlr(8, y + 2, w, rh - 4, n, i, T) +
        tx(26, y + 21, it[0], TB, 'middle') + tx(46, y + 21, it[1], TX);
    });
    return asvg(340, H, label, s);
  }
  /* 두 모듈 사이로 무엇이 건너가나 (결합도) */
  function cpl(body, mv) {
    return rc(4, 14, 46, 34, 'paper', 'ink') + tx(27, 36, 'A', TB, 'middle') + rc(110, 14, 46, 34, 'paper', 'ink') + tx(133, 36, 'B', TB, 'middle') + body + (mv || '');
  }
  /* 숫자 칸 (코드 오류) */
  function dg(x, y, t, c) { return rc(x, y, 24, 26, c ? c + '-soft' : 'paper', c || 'ink') + tx(x + 12, y + 18, t, TB, 'middle'); }

  /* ---- 글자 칸 미니 그림 도우미 (vza1a-t-*) ---- */
  /* 차례로 나타나 머묾 (n 단계 중 i) */
  function tA(n, i, T, b) { return '<g style="animation:vza1a-t-a' + n + i + ' ' + T + 's ease-in-out infinite">' + b + '</g>'; }
  /* 강조가 n 칸 중 i 번째일 때만 켜짐 (기본 = 꺼짐) */
  function tO(n, i, T, b) { return '<g style="opacity:0;animation:vza1a-t-o' + n + i + ' ' + T + 's ease-in-out infinite">' + b + '</g>'; }
  function tK(k, T, b, ex) { return '<g style="animation:vza1a-t-' + k + ' ' + T + 's ease-in-out infinite' + (ex || '') + '">' + b + '</g>'; }
  /* 움직이는 점·묶음 (움직임 끄면 숨김) */
  function tM(k, dx, dy, d, T, b, ex) {
    return '<g class="vza1a-t-dot" style="--dx:' + dx + 'px;--dy:' + dy + 'px' + (ex || '') + ';animation:vza1a-t-' + k + ' ' + T + 's ease-in-out ' + (d || 0) + 's infinite backwards">' + b + '</g>';
  }
  /* 제자리 ↔ (dx,dy) : sw = 갔다가 돌아옴(기본 = 제자리), in = (dx,dy)에서 제자리로 들어옴 */
  function tW(k, dx, dy, T, b) { return '<g style="--dx:' + dx + 'px;--dy:' + dy + 'px;animation:vza1a-t-' + k + ' ' + T + 's ease-in-out infinite">' + b + '</g>'; }
  function tt(n, d, body, cls, lab, num) {
    return '<div class="vz-box' + (cls ? ' ' + cls : '') + '">' + (num != null ? '<span class="vz-n">' + num + '</span>' : '') +
      '<svg class="vz1a-tsc vza1a-anim" viewBox="0 0 160 70" role="img" aria-label="' + lab + '">' + body + '</svg>' +
      '<div class="vz-h">' + n + '</div>' + (d ? '<div class="vz-d">' + d + '</div>' : '') + '</div>';
  }
  function cyl(x, y, w, h, c) {
    var st = 'style="fill:var(--paper);stroke:var(--' + (c || 'ink') + ');stroke-width:2"';
    return '<path d="M' + x + ' ' + (y + 4) + ' V' + (y + h - 4) + ' A' + (w / 2) + ' 4 0 0 0 ' + (x + w) + ' ' + (y + h - 4) + ' V' + (y + 4) + '" ' + st + '/>' +
      '<ellipse cx="' + (x + w / 2) + '" cy="' + (y + 4) + '" rx="' + (w / 2) + '" ry="4" ' + st + '/>';
  }
  function lk(x, y, c) {
    return '<path d="M' + (x + 3) + ' ' + (y + 7) + ' V' + (y + 4) + ' A4 4 0 0 1 ' + (x + 11) + ' ' + (y + 4) + ' V' + (y + 7) + '" style="fill:none;stroke:var(--' + (c || 'ok') + ');stroke-width:2"/>' +
      '<rect x="' + x + '" y="' + (y + 7) + '" width="14" height="10" rx="2" style="fill:var(--' + (c || 'ok') + ')"/>';
  }
  function ckm(x, y, c) { return '<path d="M' + x + ' ' + y + ' l4 4 l8 -9" style="fill:none;stroke:var(--' + (c || 'ok') + ');stroke-width:3"/>'; }
  function xm(x, y) { return '<path d="M' + (x - 5) + ' ' + (y - 5) + ' l10 10 M' + (x + 5) + ' ' + (y - 5) + ' l-10 10" style="fill:none;stroke:var(--bad);stroke-width:3"/>'; }
  /* 위험 = 길 위 바위 */
  var RK = '<path d="M68 54 L74 38 L84 32 L94 40 L96 54 Z" style="fill:var(--bad-soft);stroke:var(--bad);stroke-width:2"/>';
  /* 정보 은닉: 속(자물쇠)으로 곧장 가면 벽에 막히고, 인터페이스(왼쪽 구멍)로만 들어감 */
  function hideSc() {
    return rc(48, 6, 106, 58, 'paper', 'ink') + rc(84, 20, 58, 30, 'surface', 'line') + lk(106, 25, 'ink') +
      rc(42, 26, 14, 18, 'accent-soft', 'accent') + tx(22, 66, '접근', TM, 'middle') +
      ln(56, 35, 82, 35, SD) +
      tK('ta', 6, tM('rt', 30, 0, 0, 3, dt(12, 35, 5))) +
      tK('tb', 6, ln(8, 6, 44, 14, 'style="stroke:var(--bad);stroke-width:2;stroke-dasharray:4 3"') + xm(48, 15), ';opacity:0');
  }

  /* 1 ─ 애자일 */
  V['애자일 (Agile)'] = wrap(
    sec('애자일 선언 — 왼쪽(무거운 쪽)을 오른쪽보다 중시',
      asvg(340, 204, '애자일 선언 저울 네 개',
        [['개인과 상호작용', '프로세스·도구'], ['작동하는 소프트웨어', '문서'], ['고객 협업', '계약'], ['변화 대응', '계획']].map(function (p, i) {
          var y = 4 + i * 50;
          return tx(14, y + 14, p[0], TB) + tx(326, y + 14, p[1], TM, 'end') +
            '<g transform="translate(170,' + (y + 32) + ')"><g class="vza1a-tilt" transform="rotate(-6)">' +
            '<line x1="-140" y1="0" x2="140" y2="0" style="stroke:var(--ink);stroke-width:3"/>' +
            '<circle cx="-128" cy="-10" r="9" style="fill:var(--ok)"/><circle cx="130" cy="-5" r="4" style="fill:var(--muted)"/></g></g>' +
            '<path d="M163 ' + (y + 44) + ' L170 ' + (y + 33) + ' L177 ' + (y + 44) + ' Z" ' + FI + '/>';
        }).join('')) +
      cap('저울이 왼쪽으로 기움: 개인과 상호작용 &gt; 프로세스·도구 · 작동하는 소프트웨어 &gt; 문서 · 고객 협업 &gt; 계약 · 변화 대응 &gt; 계획') +
      pills(['고객과 소통', '변화에 유연'])) +
    sec(K('XP') + ' (eXtreme Programming)',
      '<div class="vz-cap">5가치</div>' + pills([K('용기'), K('단순성'), K('의사소통'), K('피드백'), K('존중')]) +
      '<div class="vz-cap">실천</div>' + pills(['짝 프로그래밍', 'TDD', '지속적 통합', '리팩토링', '작은 릴리즈'])) +
    sec(K('스크럼'),
      row('c3', [box('PO', '제품 책임자 · 백로그 우선순위 결정', 'c1'), box('SM', '스크럼 마스터 · 팀 조력자, 장애 제거', 'c2'), box('개발팀', '', 'c3')]) +
      asvg(340, 138, '스크럼 흐름: 백로그에서 스프린트, 리뷰·회고로',
        [0, 1, 2, 3, 4, 5].map(function (i) { return rc(10, 12 + i * 13, 56, 9, i < 3 ? 'accent-soft' : 'paper', i < 3 ? 'accent' : 'line'); }).join('') +
        tx(38, 112, '제품', TX, 'middle') + tx(38, 128, '백로그', TX, 'middle') + ar(70, 40, 90, 40) +
        [0, 1, 2].map(function (i) { return g('vza1a-s' + (i + 1), rc(96, 12 + i * 13, 52, 9, 'accent-soft', 'accent')); }).join('') +
        tx(122, 112, '스프린트', TX, 'middle') + tx(122, 128, '백로그', TX, 'middle') + ar(152, 40, 176, 40) +
        '<circle cx="218" cy="52" r="38" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>' +
        tx(218, 52, '스프린트', TB, 'middle') + tx(218, 70, '2~4주', TM, 'middle') +
        spinG(218, 52, '<circle cx="38" cy="0" r="5" style="fill:var(--accent)"/>', 7) +
        cir(218, 14, 10, 'paper', 'c4') + spinG(218, 14, '<circle cx="10" cy="0" r="3" style="fill:var(--c4)"/>', 3.5) +
        tx(218, 112, '일일 스크럼', TX, 'middle') + tx(218, 128, '15분', TM, 'middle') + ar(260, 40, 282, 40) +
        rc(286, 22, 46, 36, 'paper', 'ink') + '<path d="M300 40 L306 46 L318 33" style="stroke:var(--ok);stroke-width:3;fill:none"/>' +
        tx(309, 112, '리뷰·', TX, 'middle') + tx(309, 128, '회고', TX, 'middle')) +
      cap('큰 고리 = 스프린트(보통 2~4주) 한 바퀴, 작은 고리 = 매일 도는 일일 스크럼(15분)') +
      row('c2', [box('일일 스크럼', '15분', 'c4'), mt('번다운 차트', '남은 작업량을 시간 흐름으로 표시',
        ln(20, 6, 20, 54) + ln(20, 54, 152, 54) + ln(20, 10, 150, 52, SD) +
        '<path class="vza1a-draw" pathLength="1" d="M20 10 L56 18 L90 34 L120 40 L148 52" style="stroke:var(--accent);stroke-width:3;fill:none"/>' +
        tx(26, 22, '남은 일', TM) + tx(150, 46, '시간', TM, 'end'), 'c4')])) +
    sec('기타 애자일', row('c2', [
      tt('칸반', '작업 시각화',
        ['할일', '진행', '완료'].map(function (t, i) { var x = 4 + i * 52; return rc(x, 4, 48, 62, 'paper', 'line') + tx(x + 24, 20, t, TM, 'middle'); }).join('') +
        rc(60, 28, 36, 14, 'c2-soft', 'c2') + rc(112, 28, 36, 14, 'ok-soft', 'ok') + rc(10, 28, 36, 14, 'paper', 'ink') +
        tM('hop', 52, 0, 0, 6, rc(10, 46, 36, 14, 'accent-soft', 'accent'), ';--ex:104px;--ey:0px'),
        '', '할일, 진행, 완료 칸 사이를 작업 카드가 옮겨 가는 보드'),
      tt('린', '낭비 제거',
        [0, 1, 2, 3, 4].map(function (i) {
          var x = 8 + i * 30, w = i === 1 || i === 3;
          return w ? tK('gone', 6, rc(x, 24, 24, 24, 'bad-soft', 'bad') + xm(x + 12, 36)) : rc(x, 24, 24, 24, 'ok-soft', 'ok');
        }).join('') + tx(80, 64, '낭비 칸이 흐려짐', TM, 'middle'),
        '', '일 사이의 낭비 칸이 지워짐'),
      tt('FDD', '기능 중심',
        [8, 28, 48].map(function (y, i) { return rc(30, y, 14, 14, 'paper', 'ink') + tx(54, y + 12, '기능 ' + (i + 1), TX) + tA(3, i, 6, ckm(32, y + 7)); }).join(''),
        '', '기능 목록이 하나씩 완료 표시됨'),
      tt('크리스탈', '규모·중요도 따라 방법 고름, 사람 중심',
        [[2, 'c2'], [4, 'c4'], [6, 'bad']].map(function (p, i) {
          var x0 = 6 + i * 52, s = '';
          for (var k = 0; k < p[0]; k++) s += dt(x0 + 10 + (k % 3) * 12, 10 + Math.floor(k / 3) * 11, 4, 'ink');
          return s + '<path d="M' + (x0 + 22) + ' 32 L' + (x0 + 32) + ' 44 L' + (x0 + 22) + ' 56 L' + (x0 + 12) + ' 44 Z" style="fill:var(--' + p[1] + '-soft);stroke:var(--' + p[1] + ');stroke-width:2"/>' +
            tO(3, i, 6, '<rect x="' + x0 + '" y="2" width="44" height="58" rx="4" style="fill:none;stroke:var(--accent);stroke-width:3"/>');
        }).join('') + tx(80, 69, '사람 수 → 방법', TM, 'middle'),
        '', '팀 규모가 커질수록 다른 색의 방법을 고름')
    ])) +
    trap('폭포수·나선형은 애자일 아님. 애자일 = 문서보다 실행 가능한 SW')
  );

  /* 2 ─ 요구사항 공학 */
  V['요구사항 공학'] = wrap(
    sec('요구사항 두 종류', vs(
      mt('기능', '<b>무엇을</b> 하나<br>입출력, 처리',
        ar(6, 30, 50, 30) + rc(52, 14, 56, 32, 'accent-soft', 'accent') + tx(80, 35, '처리', TX, 'middle') + ar(110, 30, 154, 30) +
        mvg(140, 0, 0, 4, dt(10, 30, 5)), 'c1'),
      mt('비기능', '<b>어떻게</b><br>성능·보안·품질·제약',
        '<path d="M22 52 A34 34 0 0 1 90 52" style="stroke:var(--ink);stroke-width:3;fill:none"/>' +
        '<g transform="translate(56,52)"><g class="vza1a-swing" transform="rotate(40)">' + ln(0, 0, 0, -28, 'style="stroke:var(--c2);stroke-width:3"') + '</g></g>' + dt(56, 52, 4, 'ink') +
        rc(112, 30, 34, 24, 'paper', 'ink') + '<path d="M118 30 V22 A11 11 0 0 1 140 22 V30" style="stroke:var(--ink);stroke-width:3;fill:none"/>', 'c2'))) +
    sec('개발 프로세스 (순서)', steps([['도출'], ['분석'], ['명세'], ['확인|(검증)']], { label: '도출, 분석, 명세, 확인 순서' }) +
      cap(K('도출') + ' → ' + K('분석') + ' → ' + K('명세') + ' → ' + K('확인(검증)') + ' — 강조가 차례로 이동')) +
    sec('단계별 도구·기법', row('c2', [
      box('1 도출', '인터뷰 · 브레인스토밍 · 설문 · 프로토타이핑 · 유스케이스 · 워크숍', 'c1'),
      box('2 분석 도구', K('DFD') + ' 자료 흐름도 · ' + K('DD') + ' 자료사전 · 소단위 명세서(Mini-Spec) · ERD 개체-관계 · STD 상태전이도', 'c2'),
      box('3 명세', '<b>정형</b>: 수학적, Z, VDM, Petri-net<br><b>비정형</b>: 자연어, 다이어그램', 'c3'),
      box('4 확인', '요구사항 검토(동료검토 · 워크스루 · <b>인스펙션</b>) · 프로토타이핑 · 테스트 설계', 'c4')
    ]))
  );

  /* 3 ─ 구조적 분석 도구 */
  V['구조적 분석 도구'] = wrap(
    sec('DFD (자료 흐름도) 기호 4개',
      '<svg class="vz-svg" viewBox="0 0 340 150" role="img" aria-label="DFD 기호">' +
      '<circle cx="50" cy="45" r="28" ' + FP + '/><text x="50" y="108" text-anchor="middle" ' + TX + '>프로세스</text><text x="50" y="126" text-anchor="middle" ' + TM + '>원</text>' +
      '<line x1="100" y1="45" x2="150" y2="45" ' + SI + '/><path d="M142 38 L154 45 L142 52" ' + SI + '/><text x="127" y="108" text-anchor="middle" ' + TX + '>자료흐름</text><text x="127" y="126" text-anchor="middle" ' + TM + '>화살표</text>' +
      '<line x1="176" y1="30" x2="240" y2="30" ' + SI + '/><line x1="176" y1="60" x2="240" y2="60" ' + SI + '/><text x="208" y="108" text-anchor="middle" ' + TX + '>자료저장소</text><text x="208" y="126" text-anchor="middle" ' + TM + '>평행선</text>' +
      '<rect x="264" y="22" width="64" height="46" ' + FP + '/><text x="296" y="108" text-anchor="middle" ' + TX + '>단말</text><text x="296" y="126" text-anchor="middle" ' + TM + '>사각형</text>' +
      '</svg>' +
      row('c2', [
        box('프로세스 ○', '처리·변환 · 예) <code>(수강 처리)</code> 신청서를 받아 기록'),
        box('자료흐름 →', '오가는 데이터 · 예) <code>신청서</code> <code>수강 내역</code>'),
        box('자료저장소 ═', '쌓아 두는 곳 · 예) <code>수강 DB</code> <code>학생 파일</code>'),
        box('단말 □', '시스템 밖 사람·기관 · 예) <code>학생</code> <code>교수</code>')
      ])) +
    sec('DFD 예시 한 장으로 읽기',
      '<div class="vz-box hl">' +
      '<svg class="vz-svg" viewBox="0 0 340 104" role="img" aria-label="수강 신청 DFD 예시">' +
      '<rect x="6" y="30" width="62" height="36" ' + FP + '/><text x="37" y="53" text-anchor="middle" ' + TX + '>학생</text>' +
      '<line x1="68" y1="48" x2="114" y2="48" ' + SI + '/><path d="M106 42 L115 48 L106 54" ' + SI + '/><text x="90" y="38" text-anchor="middle" ' + TX + '>신청서</text>' +
      '<circle cx="150" cy="48" r="34" ' + FP + '/><text x="150" y="44" text-anchor="middle" ' + TX + '>수강</text><text x="150" y="62" text-anchor="middle" ' + TX + '>처리</text>' +
      '<line x1="184" y1="48" x2="236" y2="48" ' + SI + '/><path d="M228 42 L237 48 L228 54" ' + SI + '/><text x="210" y="38" text-anchor="middle" ' + TX + '>내역</text>' +
      '<line x1="242" y1="32" x2="334" y2="32" ' + SI + '/><line x1="242" y1="64" x2="334" y2="64" ' + SI + '/><text x="288" y="53" text-anchor="middle" ' + TX + '>수강 DB</text>' +
      '<text x="37" y="98" text-anchor="middle" ' + TM + '>단말</text><text x="150" y="98" text-anchor="middle" ' + TM + '>프로세스</text><text x="288" y="98" text-anchor="middle" ' + TM + '>자료저장소</text>' +
      '<text x="90" y="72" text-anchor="middle" ' + TM + '>흐름</text><text x="210" y="72" text-anchor="middle" ' + TM + '>흐름</text>' +
      '</svg>' +
      '<div class="vz-d">학생(밖)이 신청서를 보내면 → 수강 처리가 받아서 → 수강 내역을 수강 DB에 쌓는다.</div></div>' +
      trap('<b>단말(사각형)</b>은 시스템 <b>밖</b>의 사람·기관, <b>자료저장소(평행선)</b>는 시스템 <b>안</b>에 쌓인 파일·DB.')) +
    sec('자료사전(DD) 기호', row('c3', [
      box('<code>=</code>', '정의 · 예) <code>주문 = …</code> "주문은 …로 이루어진다"'),
      box('<code>+</code>', '연결(구성) · 예) <code>이름 + 전화번호</code> 둘 다 있음'),
      box('<code>[ | ]</code>', K('선택') + ' · 예) <code>[카드 | 현금]</code> 둘 중 하나만', 'hl'),
      box('<code>{ }</code>', K('반복') + ' · 예) <code>{상품}</code> 상품이 여러 개', 'hl'),
      box('<code>( )</code>', K('생략') + ' 가능 · 예) <code>(요청사항)</code> 없어도 됨', 'hl'),
      box('<code>* *</code>', '주석 · 예) <code>*주문 1건*</code> 설명일 뿐, 데이터 아님')
    ])) +
    sec('예시 한 줄로 읽기',
      '<div class="vz-box hl"><div class="vz-h" style="font-family:var(--f-mono);overflow-wrap:anywhere">주문 = 주문번호 + 고객명 + {상품} + [카드 | 현금] + (요청사항) *주문 1건*</div>' +
      '<div class="vz-d">주문은 → 주문번호와 고객명이 <b>꼭</b> 있고, 상품은 <b>여러 개</b>, 결제는 카드·현금 중 <b>하나</b>, 요청사항은 <b>없어도 된다</b>. 끝의 *…* 는 설명(주석).</div></div>' +
      '<div class="vz-trap"><span><code>{ }</code> 는 반복, <code>( )</code> 는 생략 — 중괄호 = 많이(반복), 소괄호 = 없어도(생략)로 외우기.</span></div>') +
    sec('HIPO — 하향식 설계 도구 (위에서 아래로 점점 자세히)',
      asvg(340, 246, 'HIPO 세 도표',
        g('vza1a-s1',
          tx(8, 16, '① 가시적 도표', TB) + tx(112, 16, '전체 기능 계층(트리) · 목차', TM) +
          ln(170, 50, 70, 66) + ln(170, 50, 170, 66) + ln(170, 50, 270, 66) +
          rc(130, 24, 80, 26, 'accent-soft', 'accent') + tx(170, 42, '전체 기능', TX, 'middle') +
          rc(30, 66, 80, 26, 'paper', 'ink') + tx(70, 84, '기능 1', TX, 'middle') +
          rc(130, 66, 80, 26, 'c2-soft', 'c2') + tx(170, 84, '기능 2', TX, 'middle') +
          rc(230, 66, 80, 26, 'paper', 'ink') + tx(270, 84, '기능 3', TX, 'middle')) +
        g('vza1a-s2',
          tx(8, 118, '② 총체적 도표', TB) + tx(112, 118, '기능 2의 입력·처리·출력 개괄', TM) +
          rc(10, 128, 90, 30, 'paper', 'c2') + tx(55, 148, '입력', TX, 'middle') +
          rc(125, 128, 90, 30, 'c2-soft', 'c2') + tx(170, 148, '처리', TX, 'middle') +
          rc(240, 128, 90, 30, 'paper', 'c2') + tx(285, 148, '출력', TX, 'middle') +
          ln(100, 143, 123, 143) + '<path d="M116 137 L124 143 L116 149" ' + SI + '/>' +
          ln(215, 143, 238, 143) + '<path d="M231 137 L239 143 L231 149" ' + SI + '/>') +
        g('vza1a-s3',
          tx(8, 210, '③ 세부적 도표', TB) + tx(8, 228, '총체적 도표를 상세히', TM) +
          ln(125, 158, 200, 192, SD) + ln(215, 158, 330, 192, SD) +
          rc(200, 192, 130, 48, 'paper', 'c3') +
          '<rect x="212" y="202" width="100" height="6" style="fill:var(--line)"/><rect x="212" y="214" width="80" height="6" style="fill:var(--line)"/><rect x="212" y="226" width="94" height="6" style="fill:var(--line)"/>')) +
      cap('가시적(트리 목차) → 총체적(입력·처리·출력) → 세부적(상세) 차례로 나타남'))
  );

  /* 4 ─ UML 구성요소 */
  V['UML 구성요소'] = wrap(
    sec('UML = 3가지로 구성', row('c3', [box(K('사물'), 'Things', 'c1'), box(K('관계'), 'Relationships', 'c2'), box(K('다이어그램'), '', 'c3')])) +
    sec('사물 4종', row('c2', [
      tt('구조 사물', '정적 요소 · 클래스, 유스케이스, 컴포넌트',
        tA(3, 0, 6, rc(4, 10, 44, 48, 'paper', 'ink') + ln(4, 28, 48, 28) + ln(10, 40, 40, 40, 'style="stroke:var(--line);stroke-width:2"') + ln(10, 48, 34, 48, 'style="stroke:var(--line);stroke-width:2"')) +
        tA(3, 1, 6, '<ellipse cx="80" cy="34" rx="24" ry="14" ' + FP + '/>') +
        tA(3, 2, 6, rc(116, 14, 40, 40, 'paper', 'ink') + rc(110, 22, 12, 7, 'paper', 'ink') + rc(110, 38, 12, 7, 'paper', 'ink')),
        '', '클래스 상자, 유스케이스 타원, 컴포넌트 상자가 차례로 놓임'),
      tt('행동 사물', '동작 · 상호작용, 상태 머신',
        '<rect x="6" y="20" width="50" height="30" rx="12" ' + FP + '/>' + tx(31, 40, 'A', TB, 'middle') +
        '<rect x="104" y="20" width="50" height="30" rx="12" ' + FP + '/>' + tx(129, 40, 'B', TB, 'middle') + ar(58, 35, 102, 35) +
        tO(2, 0, 6, '<rect x="6" y="20" width="50" height="30" rx="12" style="fill:none;stroke:var(--accent);stroke-width:3"/>') +
        tO(2, 1, 6, '<rect x="104" y="20" width="50" height="30" rx="12" style="fill:none;stroke:var(--accent);stroke-width:3"/>') +
        tM('mv', 36, 0, 1.5, 6, dt(62, 35, 5)),
        '', '상태 A 에서 B 로 바뀌는 움직임'),
      tt('그룹 사물', '요소 묶음 · 패키지',
        '<path d="M22 12 H62 V20 H140 V64 H22 Z" style="fill:var(--c2-soft);stroke:var(--c2);stroke-width:2"/>' +
        [0, 1, 2].map(function (i) { return tA(3, i, 6, rc(34 + i * 34, 32, 26, 20, 'paper', 'ink')); }).join(''),
        '', '패키지 폴더 안으로 요소들이 묶임'),
      tt('주해 사물', '부가 설명 · 노트',
        rc(6, 22, 40, 26, 'paper', 'ink') + ln(46, 35, 78, 35, SD) +
        '<path d="M78 8 H132 L146 22 V62 H78 Z" style="fill:var(--paper);stroke:var(--ink);stroke-width:2"/><path d="M132 8 V22 H146" ' + SI + '/>' +
        [0, 1, 2].map(function (i) { return tA(3, i, 6, '<rect x="86" y="' + (28 + i * 11) + '" width="' + [48, 40, 30][i] + '" height="5" style="fill:var(--muted)"/>'); }).join(''),
        '', '귀 접힌 노트가 점선으로 요소에 붙어 설명을 담음')
    ])) +
    sec('관계 6종 — 표기',
      '<div class="vz1a-rel">' +
      relSvg('<line x1="4" y1="12" x2="80" y2="12" ' + SI + '/>') + '<div><b>연관</b> 서로 관련 · 실선<span class="vz1a-ex">예) <code>학생 — 강의</code> 학생이 강의를 들음</span></div>' +
      relSvg('<line x1="4" y1="12" x2="60" y2="12" ' + SI + '/><path d="M60 12 L70 6 L80 12 L70 18 Z" ' + FP + '/>') + '<div><b>집합</b> 전체-부분, 부분 독립 · 빈 마름모<span class="vz1a-ex">예) <code>강의실 ◇— 의자</code> 강의실 없애도 의자는 남음</span></div>' +
      relSvg('<line x1="4" y1="12" x2="60" y2="12" ' + SI + '/><path d="M60 12 L70 6 L80 12 L70 18 Z" ' + FI + '/>') + '<div><b>포함</b> 전체-부분, 생명주기 같이 · 채운 마름모<span class="vz1a-ex">예) <code>집 ◆— 방</code> 집 없애면 방도 없어짐</span></div>' +
      relSvg('<line x1="4" y1="12" x2="66" y2="12" ' + SI + '/><path d="M66 4 L80 12 L66 20 Z" ' + FP + '/>') + '<div><b>' + K('일반화') + '</b> 상속(is-a) · 빈 삼각형 화살표<span class="vz1a-ex">예) <code>개 —▷ 동물</code> 개는 동물이다(is-a)</span></div>' +
      relSvg('<line x1="4" y1="12" x2="78" y2="12" ' + SD + '/><path d="M68 5 L80 12 L68 19" ' + SI + '/>') + '<div><b>의존</b> 짧은 시간 사용 · 점선 화살표<span class="vz1a-ex">예) <code>주문 ⇢ 결제</code> 결제를 매개변수로 잠깐 씀</span></div>' +
      relSvg('<line x1="4" y1="12" x2="66" y2="12" ' + SD + '/><path d="M66 4 L80 12 L66 20 Z" ' + FP + '/>') + '<div><b>실체화</b> 인터페이스 구현 · 점선 + 빈 삼각형<span class="vz1a-ex">예) <code>새 ⇢▷ &lt;&lt;interface&gt;&gt; 날수있다</code> 새가 &quot;날기&quot; 약속을 구현</span></div>' +
      '</div>' +
      '<div class="vz-box hl"><div class="vz-h">예시 한 줄로 읽기</div><div class="vz-d" style="overflow-wrap:anywhere"><code>주문 ◆— 주문항목</code> 주문을 지우면 항목도 같이 지워진다(<b>포함</b>). <code>팀 ◇— 선수</code> 팀이 해체돼도 선수는 남는다(<b>집합</b>).</div></div>' +
      trap('빈 마름모 ◇ = <b>집합</b>(부분이 혼자 살아남음), 채운 마름모 ◆ = <b>포함</b>(같이 죽음). 마름모는 <b>전체</b> 쪽에 붙는다.')) +
    sec('스테레오타입 — UML 기본 요소 밖의 새 의미를 붙이는 확장 표기', '<div class="vz1a-f">&lt;&lt;interface&gt;&gt; 처럼 &lt;&lt; &gt;&gt; 길러멧</div>')
  );

  /* 5 ─ UML 다이어그램 */
  V['UML 다이어그램'] = wrap(
    sec('두 묶음', vs(
      box('구조적 (정적)', pills([K('클래스'), '객체', '컴포넌트', K('배치'), '복합 구조', K('패키지')]), 'c1'),
      box('행위적 (동적)', pills([K('유스케이스'), K('시퀀스'), '커뮤니케이션', K('상태'), K('활동'), '상호작용 개요', '타이밍']), 'c2'))) +
    sec('시퀀스 — 메시지를 시간 순서로',
      '<svg class="vz-svg vza1a-anim" viewBox="0 0 320 170" role="img" aria-label="시퀀스 다이어그램">' +
      '<rect x="30" y="6" width="90" height="28" rx="4" ' + FP + '/><text x="75" y="25" text-anchor="middle" ' + TX + '>객체 A</text>' +
      '<rect x="200" y="6" width="90" height="28" rx="4" ' + FP + '/><text x="245" y="25" text-anchor="middle" ' + TX + '>객체 B</text>' +
      '<line x1="75" y1="34" x2="75" y2="160" ' + SD + '/><line x1="245" y1="34" x2="245" y2="160" ' + SD + '/>' +
      '<rect x="238" y="58" width="14" height="60" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>' +
      '<line x1="75" y1="62" x2="236" y2="62" ' + SI + '/><path d="M226 56 L237 62 L226 68" ' + SI + '/><text x="150" y="55" text-anchor="middle" ' + TX + '>메시지</text>' +
      '<line x1="238" y1="112" x2="78" y2="112" ' + SD + '/><path d="M88 106 L77 112 L88 118" ' + SI + '/>' +
      '<text x="170" y="140" text-anchor="middle" ' + TM + '>실행(활성화)</text>' +
      '<text x="10" y="160" ' + TM + '>시간 ↓</text>' +
      mdot('mv', 80, 62, 150, 0, 0, 6) + mdot('mv', 232, 112, -150, 0, 3, 6, 'c4') +
      '</svg>' + cap('점 = 메시지가 A → B 로 가고, 실행이 끝나면 점선으로 돌아옴 (위에서 아래 = 시간 순서)') +
      pills(['액터', '객체', '생명선(점선)', '실행(활성화)', '메시지'])) +
    sec('유스케이스 관계 — 점이 건너가는 횟수 차이', vs(
      mt(K('포함(include)'), '<b>반드시</b> 실행',
        '<ellipse cx="34" cy="30" rx="28" ry="15" ' + FP + '/><ellipse cx="126" cy="30" rx="28" ry="15" style="fill:var(--ok-soft);stroke:var(--ok);stroke-width:2"/>' +
        ln(62, 30, 96, 30, SD) + '<path d="M88 24 L97 30 L88 36" ' + SI + '/>' + mvg(34, 0, 0, 4, dt(62, 30, 5, 'ok')), 'ok'),
      mt(K('확장(extend)'), '<b>조건</b>에 따라 실행',
        '<ellipse cx="34" cy="30" rx="28" ry="15" ' + FP + '/><ellipse cx="126" cy="30" rx="28" ry="15" style="fill:var(--c4-soft);stroke:var(--c4);stroke-width:2"/>' +
        ln(62, 30, 96, 30, SD) + '<path d="M71 24 L62 30 L71 36" ' + SI + '/>' + '<path d="M80 6 L88 14 L80 22 L72 14 Z" style="fill:var(--paper);stroke:var(--c4);stroke-width:2"/>' + tx(80, 19, '?', TB, 'middle') +
        mvg(-34, 0, 0, 8, dt(96, 30, 5, 'c4'), 'mv2'), 'c4')) +
      cap('왼쪽 = 기본 유스케이스. 화살표 방향: 포함은 기본 → 포함 UC, 확장은 <b>확장 UC → 기본</b> (반대)') +
      row('c3', [
        box(K('포함'), '예) <code>출금하기 ⇢ &lt;&lt;include&gt;&gt; 비밀번호 확인</code> 출금할 때마다 <b>항상</b> 확인', 'ok'),
        box(K('확장'), '예) <code>영수증 출력 ⇢ &lt;&lt;extend&gt;&gt; 출금하기</code> 원할 때<b>만</b> 출력', 'c4'),
        box('일반화', '예) <code>지문 로그인 —▷ 로그인</code> 지문 로그인은 로그인의 한 종류')
      ]) +
      '<div class="vz-box hl"><div class="vz-h">예시 한 줄로 읽기 (ATM)</div><div class="vz-d" style="overflow-wrap:anywhere">출금하기는 비밀번호 확인을 <b>반드시</b> 끌어 쓴다(포함, 화살표 출금 → 확인). 영수증 출력은 <b>고객이 원하면</b> 출금하기에 끼어든다(확장, 화살표 영수증 → 출금).</div></div>' +
      trap('화살표 방향: include 는 <b>기본 → 포함</b>, extend 는 <b>확장 → 기본</b>. &quot;항상&quot;이면 포함, &quot;~할 때만&quot;이면 확장.')) +
    sec('상태 vs 활동', vs(
      mt('상태', '객체의 상태 변화(이벤트)',
        cir(30, 30, 18) + cir(130, 30, 18) +
        '<circle cx="30" cy="30" r="18" style="fill:var(--c2-soft);stroke:var(--c2);stroke-width:3;' + hlS(2, 0, 5) + '"/>' +
        '<circle cx="130" cy="30" r="18" style="fill:var(--c2-soft);stroke:var(--c2);stroke-width:3;' + hlS(2, 1, 5) + '"/>' +
        ar(50, 22, 110, 22) + ar(110, 40, 50, 40) + tx(80, 16, '이벤트', TM, 'middle'), 'c2'),
      mt('활동', '처리 흐름 순서',
        dt(10, 30, 6, 'ink') + ar(16, 30, 26, 30) + rc(28, 18, 40, 24, 'paper', 'ink') + ar(68, 30, 84, 30) + rc(86, 18, 40, 24, 'paper', 'ink') + ar(126, 30, 140, 30) +
        cir(150, 30, 7) + dt(150, 30, 4, 'ink') + mvg(128, 0, 0, 5, dt(14, 30, 4)), 'c2'), '')) +
    trap('시퀀스·상태·활동 = <b>행위</b> / 패키지·배치·컴포넌트 = <b>구조</b>')
  );

  /* 6 ─ 요구 분석 자동화 · 관리 도구 */
  V['요구 분석 자동화 · 관리 도구'] = wrap(
    sec('요구사항 분석 기법 5', pills(['요구사항 분류', K('개념 모델링'), '요구사항 할당', K('요구사항 협상'), '정형 분석'])) +
    sec('분석 자동화 도구 (CASE)',
      pills(['표준 표기로 분석 모델', K('일관성·완전성 검사'), '문서 자동 작성', '변경 영향 추적']) +
      caseSvg('코드 생성') +
      cap('상위 CASE = 앞 단계(요구분석·설계) · 하위 CASE = 뒤 단계(코드 생성·테스트) · 통합 CASE = 전체')) +
    sec('대표 도구 4', row('c2', [
      box(K('SADT'), '<b>SoftTech</b>사 · 구조적 분석·설계 · 블록 다이어그램 기능 모델링', 'c1'),
      box(K('SREM'), '<b>TRW</b>사 · 실시간 처리 요구 명세 · RSL(언어) + REVS(분석기)', 'c2'),
      box(K('PSL/PSA'), '<b>미시간대학</b> · PSL 문제 기술 언어 + PSA 분석기', 'c3'),
      box('TAGS', '시스템 공학 방법 응용 자동 접근 · 개발 주기 전 과정', 'c4')
    ])) +
    sec('요구사항 관리 도구',
      pills(['저장·분류', K('변경 이력(버전)'), '영향 분석', K('추적성')]) +
      '<div class="vz-cap">요구사항 추적표(RTM)로 연결</div>' +
      asvg(340, 64, '요구사항, 설계, 테스트가 양방향으로 추적됨',
        rc(8, 14, 92, 34, 'accent-soft', 'accent') + tx(54, 36, '요구사항', TB, 'middle') +
        rc(124, 14, 92, 34, 'paper', 'ink') + tx(170, 36, '설계', TB, 'middle') +
        rc(240, 14, 92, 34, 'paper', 'ink') + tx(286, 36, '테스트', TB, 'middle') +
        ar(102, 24, 122, 24) + ar(122, 40, 102, 40) + ar(218, 24, 238, 24) + ar(238, 40, 218, 40) +
        mdot('rt', 54, 56, 232, 0, 0, 6) + '<line x1="54" y1="56" x2="286" y2="56" style="stroke:var(--line);stroke-width:2;stroke-dasharray:3 4"/>') +
      cap('점이 요구사항 → 테스트 → 다시 요구사항으로 오감 = 앞뒤 어느 쪽으로도 추적 (↔)') +
      pills(['예: IBM DOORS', 'Jama'])) +
    trap('SREM = TRW, SADT = SoftTech. 상위 CASE = 앞(분석·설계), 하위 = 뒤(구현·테스트)')
  );

  /* 7 ─ UI 표준 · 지침 · 감성공학 */
  V['UI 표준 · 지침 · 감성공학'] = wrap(
    sec('표준 vs 지침', vs(
      box(K('UI 표준'), '전체 시스템 <b>공통</b> 규칙<br>화면 구성·이동, 용어·아이콘<br>→ 일관성 확보', 'c1'),
      box(K('UI 지침'), '개발 중 <b>꼭 지킬 세부 조건</b><br>UI 요구사항·구현 제약', 'c2'))) +
    sec('UI 요구사항 확인 순서', steps([['목표 정의'], ['활동 사항|정의'], ['UI 요구사항|작성']], { label: 'UI 요구사항 확인 순서' }) +
      cap(K('목표 정의') + ' → ' + K('활동 사항 정의') + ' → ' + K('UI 요구사항 작성'))) +
    sec('웹 접근성 4원칙 (KWCAG)', row('c4', [box(K('인식의 용이성')), box(K('운용의 용이성')), box(K('이해의 용이성')), box(K('견고성'))])) +
    sec('감성공학 — 감성을 설계로',
      steps([['감성', '느낌·이미지', 'c4'], ['측정·분석'], ['제품 설계', '요소로 반영', 'accent']], { label: '감성을 측정·분석해 설계에 반영' }) +
      row('c3', [
        box('1류', '감성 어휘(형용사) 조사 → 디자인 요소 연결', 'c1'),
        box('2류', '개인 생활 방식·문화 등 감성 차이 고려', 'c2'),
        box('3류', '어휘 대신 공학적 모델(수학·컴퓨터)로 변환', 'c3')
      ])) +
    sec('UX(사용자 경험) 특징', pills([K('주관성'), K('정황성') + '(상황 의존)', K('총체성')])) +
    trap('표준 = 모두 같은 규칙, 지침 = 지킬 조건·제약. 와이어프레임·스토리보드는 표준 아닌 UI 설계 <b>도구</b>')
  );

  /* 8 ─ UI 설계 */
  V['UI 설계'] = wrap(
    sec('UI 설계 원칙 4', row('c2', [box(K('직관성'), '누구나 쉽게 이해·사용'), box(K('유효성'), '사용자 목적을 정확히 달성'), box(K('학습성'), '누구나 쉽게 배움'), box(K('유연성'), '요구 최대 수용, 실수 최소화')])) +
    sec('UI 종류', row('c3', [
      tt('CLI', '명령어',
        '<rect x="10" y="8" width="140" height="54" rx="4" style="fill:var(--ink)"/>' +
        '<text x="20" y="30" style="fill:var(--paper);font-size:13px;font-family:var(--f-mono)">&gt; ls</text>' +
        tA(2, 1, 6, '<text x="20" y="50" style="fill:var(--paper);font-size:13px;font-family:var(--f-mono)">a.txt</text>') +
        tK('blk', 2, '<rect x="58" y="20" width="8" height="13" style="fill:var(--paper)"/>'),
        '', '검은 화면에 명령어를 글자로 쳐서 결과를 받음'),
      tt('GUI', '그래픽',
        rc(10, 6, 140, 58, 'paper', 'ink') + '<rect x="11" y="7" width="138" height="10" style="fill:var(--surface)"/>' +
        rc(24, 28, 26, 22, 'paper', 'c1') + rc(67, 28, 26, 22, 'accent-soft', 'accent') + rc(110, 28, 26, 22, 'c2-soft', 'c2') +
        tM('rt', -50, -14, 0, 5, '<path d="M128 52 L128 66 L132 62 L136 69 L139 68 L135 61 L140 61 Z" style="fill:var(--ink);stroke:var(--paper);stroke-width:1"/>'),
        '', '마우스 화살표가 아이콘을 눌러 조작'),
      tt('NUI', '몸짓·말, 터치',
        rc(58, 4, 44, 62, 'paper', 'ink') + '<rect x="64" y="12" width="32" height="44" style="fill:var(--surface)"/>' +
        [0, 1].map(function (i) { return tO(2, i, 4, '<path d="M' + (40 - i * 8) + ' ' + (26 - i * 4) + ' q-6 9 0 ' + (18 + i * 8) + '" style="fill:none;stroke:var(--c4);stroke-width:2"/>'); }).join('') +
        tM('mv', 22, 0, 0, 4, '<circle cx="68" cy="36" r="7" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>'),
        'hl', '손가락으로 화면을 밀고 말로도 조작'),
      tt('VUI', '음성',
        rc(26, 16, 16, 28, 'paper', 'ink') + '<path d="M20 36 a14 14 0 0 0 28 0" ' + SI + '/>' + ln(34, 50, 34, 60) + ln(26, 60, 42, 60) +
        [0, 1, 2].map(function (i) { return tO(3, i, 6, '<path d="M' + (60 + i * 12) + ' ' + (22 - i * 4) + ' q8 ' + (12 + i * 4) + ' 0 ' + (24 + i * 8) + '" style="fill:none;stroke:var(--c4);stroke-width:3"/>'); }).join('') +
        rc(110, 20, 40, 32, 'paper', 'ink') + tA(3, 2, 6, ckm(122, 36)),
        '', '마이크에 말한 소리가 기기에 닿아 실행'),
      tt('OUI', '유기적, 사물 자체가 입출력',
        '<path d="M20 50 C18 22 56 10 80 20 C104 30 140 18 142 44 C144 62 40 68 20 50 Z" style="fill:var(--surface);stroke:var(--ink);stroke-width:2"/>' +
        [[52, 40], [82, 34], [114, 42]].map(function (p, i) { return tA(3, i, 6, '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" style="fill:var(--accent)"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" style="fill:none;stroke:var(--accent);stroke-width:1.5"/>'); }).join(''),
        '', '굽은 물건 표면 자체가 눌리고 빛나며 입출력이 됨')
    ])) +
    sec('UI 설계 도구',
      asvg(340, 124, '와이어프레임에 설명과 페이지 흐름을 더하면 스토리보드',
        tx(54, 16, '와이어프레임', TB, 'middle') +
        rc(14, 24, 80, 86, 'paper', 'ink') + rc(22, 32, 64, 12, 'surface', 'line') + rc(22, 50, 30, 30, 'surface', 'line') + rc(56, 50, 30, 30, 'surface', 'line') + rc(22, 86, 64, 14, 'surface', 'line') +
        tx(116, 72, '+', TB, 'middle') +
        tx(240, 16, '스토리보드', TB, 'middle') +
        g('vza1a-s1', rc(140, 24, 80, 86, 'paper', 'c2') + rc(148, 32, 64, 12, 'surface', 'line') + rc(148, 50, 30, 30, 'surface', 'line') + rc(182, 50, 30, 30, 'surface', 'line') + rc(148, 86, 64, 14, 'surface', 'line')) +
        g('vza1a-s2', [34, 46, 58].map(function (y) { return ln(228, y, 270, y, 'style="stroke:var(--c2);stroke-width:3"'); }).join('') + tx(250, 80, '설명', TM, 'middle')) +
        g('vza1a-s3', ar(276, 66, 296, 66, 'c2') + rc(300, 40, 32, 52, 'paper', 'c2') + tx(316, 108, '다음', TM, 'middle'))) +
      cap('와이어프레임(화면 레이아웃 뼈대) + 콘텐츠 설명 · 페이지 흐름 = 스토리보드 (<b>최종 산출물</b>)') +
      vs(mt('프로토타입', '<b>동적</b> 효과 시뮬레이션',
          rc(46, 4, 68, 52, 'paper', 'c3') + '<rect x="58" y="30" width="44" height="16" rx="4" style="fill:var(--c3)"/>' +
          '<rect x="52" y="10" width="56" height="14" rx="2" style="fill:var(--c2-soft);' + hlS(2, 1, 5) + '"/>' +
          '<path class="vza1a-dot vza1a-rt" d="M120 54 L120 40 L124 44 L128 38 L131 40 L127 46 L132 48 Z" style="fill:var(--ink);--dx:-30px;--dy:-12px;--t:5s"/>', 'c3'),
        mt('목업', '실물 비슷한 <b>정적</b> 모형',
          rc(46, 4, 68, 52, 'paper', 'c4') + '<rect x="58" y="30" width="44" height="16" rx="4" style="fill:var(--c4)"/>' + rc(52, 10, 56, 14, 'surface', 'line'), 'c4'))) +
    sec('UI 품질 요구 (ISO 9126 기반)', pills(['기능성', '신뢰성', '사용성', '효율성', '유지보수성', '이식성']))
  );

  /* 9 ─ 설계 기본 원리 · 아키텍처 */
  V['설계 기본 원리 · 아키텍처'] = wrap(
    sec('설계 원리 4', row('c2', [
      tt(K('모듈화'), '기능 단위(모듈)로 나눔 → 복잡도↓ 재사용↑',
        tW('sw', -10, 0, 6, rc(14, 18, 44, 34, 'paper', 'c1') + tx(36, 40, 'A', TB, 'middle')) +
        rc(58, 18, 44, 34, 'paper', 'c1') + tx(80, 40, 'B', TB, 'middle') +
        tW('sw', 10, 0, 6, rc(102, 18, 44, 34, 'paper', 'c1') + tx(124, 40, 'C', TB, 'middle')),
        'c1', '한 덩어리가 기능 단위 모듈 A, B, C 로 나뉨'),
      tt(K('추상화'), '과정(기능) · 데이터 · 제어',
        [['기능', 6], ['데이터', 56], ['제어', 108]].map(function (p) {
          var x = p[1];
          return rc(x, 8, 46, 36, 'paper', 'c2') + tK('gone', 6, [14, 22, 30].map(function (y) { return '<rect x="' + (x + 6) + '" y="' + (8 + y - 8) + '" width="34" height="3" style="fill:var(--line)"/>'; }).join('')) +
            tx(x + 23, 64, p[0], TX, 'middle');
        }).join(''),
        'c2', '기능, 데이터, 제어 상자의 세부 줄이 흐려지고 핵심만 남음'),
      tt(K('단계적 분해'), 'Niklaus Wirth · 하향식',
        rc(60, 4, 40, 16, 'c3', 'c3') +
        tA(3, 1, 6, ln(80, 20, 40, 28) + ln(80, 20, 120, 28) + rc(20, 28, 40, 14, 'paper', 'c3') + rc(100, 28, 40, 14, 'paper', 'c3')) +
        tA(3, 2, 6, ln(40, 42, 20, 52) + ln(40, 42, 60, 52) + ln(120, 42, 100, 52) + ln(120, 42, 140, 52) +
          [8, 48, 88, 128].map(function (x) { return rc(x, 52, 24, 12, 'paper', 'c3'); }).join('')),
        'c3', '위 큰 기능이 아래로 내려가며 점점 잘게 나뉨'),
      tt(K('정보 은닉'), '다른 모듈 접근 못하게 숨김 → 변경 영향 최소화', hideSc(),
        'c4', '속은 자물쇠로 막히고 정해진 구멍으로만 접근')
    ])) +
    sec('아키텍처 패턴 — 누가 누구와 주고받나', row('c3 vz1a-arch', [
      box('계층화(Layered)', asvg(160, 116, '계층화',
        [8, 36, 64, 92].map(function (y, i) { return rc(20, y, 120, 20, 'paper', 'ink') + tx(72, y + 15, '계층 ' + (i + 1), TM, 'middle'); }).join('') +
        '<circle class="vza1a-dot vza1a-lay" cx="122" cy="18" r="5" style="fill:var(--accent)"/>', 'vz1a-mini') +
        'OSI 7계층처럼 마주보는 두 계층만 상호작용'),
      box('클라이언트-서버', asvg(160, 124, '클라이언트-서버',
        ln(80, 54, 28, 86, SD) + ln(80, 54, 80, 86, SD) + ln(80, 54, 132, 86, SD) +
        srv(58, 6, 44, 48, 'accent') + tx(108, 34, '서버', TM) +
        pc(10, 86) + pc(62, 86) + pc(114, 86) +
        mdot('rt', 28, 86, 52, -32, 0, 4.5) + mdot('rt', 80, 86, 0, -32, 1.5, 4.5) + mdot('rt', 132, 86, -52, -32, 3, 4.5), 'vz1a-mini') +
        '하나의 서버 + 다수 클라이언트 (요청 → 응답)'),
      box('마스터-슬레이브', asvg(160, 124, '마스터-슬레이브',
        ln(80, 36, 28, 84, SD) + ln(80, 36, 80, 84, SD) + ln(80, 36, 132, 84, SD) +
        rc(45, 6, 70, 30, 'accent-soft', 'accent') + tx(80, 26, '마스터', TB, 'middle') +
        rc(6, 84, 44, 22, 'paper', 'c4') + rc(58, 84, 44, 22, 'paper', 'c4') + rc(110, 84, 44, 22, 'paper', 'c4') +
        tx(80, 122, '슬레이브', TM, 'middle') +
        mdot('rt', 80, 36, -52, 48, 0, 5, 'c4') + mdot('rt', 80, 36, 0, 48, 0, 5, 'c4') + mdot('rt', 80, 36, 52, 48, 0, 5, 'c4'), 'vz1a-mini') +
        '마스터가 작업 분할 → 슬레이브가 처리 후 반환')
    ])) +
    sec('그 밖의 패턴', row('c2', [
      tt(K('파이프-필터'), '데이터 스트림 단계별 처리 (UNIX 쉘)',
        '<rect x="4" y="28" width="152" height="14" rx="7" style="fill:var(--surface);stroke:var(--line);stroke-width:2"/>' +
        bx(40, 18, 30, 34, 'accent-soft', 'accent', '1') + bx(94, 18, 30, 34, 'accent-soft', 'accent', '2') +
        tM('mv', 132, 0, 0, 5, '<rect x="6" y="30" width="10" height="10" rx="2" style="fill:var(--c4)"/>'),
        'hl', '데이터가 파이프를 따라 필터 1, 2 를 차례로 통과'),
      tt(K('MVC'), '모델(데이터) · 뷰(화면) · 컨트롤러(입력 처리) 분리',
        bx(8, 42, 40, 24, 'paper', 'c4', 'C') + bx(60, 4, 40, 24, 'paper', 'c2', 'M') + bx(112, 42, 40, 24, 'paper', 'c3', 'V') +
        ar(36, 40, 62, 30) + ar(98, 30, 124, 40) + ar(110, 54, 50, 54, 'muted') +
        tO(3, 0, 6, rc(8, 42, 40, 24, 'accent-soft', 'accent') + tx(28, 59, 'C', TB, 'middle')) +
        tO(3, 1, 6, rc(60, 4, 40, 24, 'accent-soft', 'accent') + tx(80, 21, 'M', TB, 'middle')) +
        tO(3, 2, 6, rc(112, 42, 40, 24, 'accent-soft', 'accent') + tx(132, 59, 'V', TB, 'middle')),
        'hl', '입력은 컨트롤러가 받아 모델 데이터를 바꾸고 뷰 화면에 보임'),
      box('브로커 · P2P · 이벤트-버스 · 블랙보드', '중개 · 대등 · 채널 구독 · 공유 지식')
    ])) +
    sec('파이프-필터 흐름',
      asvg(340, 76, '데이터가 필터 1, 필터 2 를 거쳐 결과가 됨',
        '<rect x="8" y="24" width="324" height="16" rx="8" style="fill:var(--surface);stroke:var(--line);stroke-width:2"/>' +
        rc(94, 12, 62, 40, 'accent-soft', 'accent') + tx(125, 37, '필터 1', TB, 'middle') +
        rc(186, 12, 62, 40, 'accent-soft', 'accent') + tx(217, 37, '필터 2', TB, 'middle') +
        tx(40, 68, '데이터', TX, 'middle') + tx(300, 68, '결과', TX, 'middle') +
        '<rect class="vza1a-dot vza1a-mv" x="14" y="27" width="10" height="10" rx="2" style="fill:var(--c4);--dx:300px;--dy:0px;--t:6s"/>') +
      cap('데이터(네모)가 파이프를 따라 필터를 하나씩 통과 → 결과 (UNIX 쉘의 | 처럼)'))
  );

  /* 10 ─ 코드 설계 · 공통 모듈 */
  V['코드 설계 · 공통 모듈'] = wrap(
    sec('코드 기능', pills(['<b>식별</b>', '<b>분류</b>', '<b>배열</b>', '+ 표준화', '+ 간소화'])) +
    sec('코드 종류 7', row('c3', [
      tt('순차', '순서대로 일련번호',
        [0, 1, 2, 3].map(function (i) { return tA(4, i, 6, bx(6 + i * 38, 22, 32, 26, 'paper', 'ink', String(i + 1))); }).join(''),
        '', '1, 2, 3, 4 번호가 차례로 붙음'),
      tt('블록', '공통성끼리 블록 → 일련번호',
        rc(4, 6, 74, 58, 'c2-soft', 'c2') + rc(82, 6, 74, 58, 'c4-soft', 'c4') +
        [['101', 10, 16], ['102', 10, 40], ['201', 88, 16], ['202', 88, 40]].map(function (p, i) { return tA(4, i, 6, bx(p[1], p[2], 62, 20, 'paper', 'ink', p[0])); }).join(''),
        '', '같은 성격끼리 블록을 나누고 블록 안에서 번호'),
      tt('10진', '0~9 10진 분할 (도서 분류)',
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) { return rc(5 + d * 15, 6, 15, 22, d === 3 ? 'accent-soft' : 'paper', d === 3 ? 'accent' : 'line') + tx(12.5 + d * 15, 22, String(d), TX, 'middle'); }).join('') +
        tA(2, 1, 6, ln(57, 28, 40, 40, SD) + ln(57, 28, 120, 40, SD) + rc(40, 40, 80, 22, 'accent-soft', 'accent') + tx(80, 56, '30 ~ 39', TB, 'middle')),
        '', '0~9 열 칸 중 하나가 다시 열 칸으로 나뉨'),
      tt('그룹 분류', '대·중·소 분류',
        tA(3, 0, 6, rc(4, 4, 152, 62, 'surface', 'c1') + tx(12, 20, '대', TB)) +
        tA(3, 1, 6, rc(34, 12, 114, 48, 'c2-soft', 'c2') + tx(42, 28, '중', TB)) +
        tA(3, 2, 6, rc(66, 22, 74, 30, 'accent-soft', 'accent') + tx(103, 42, '소', TB, 'middle')),
        '', '대 안에 중, 중 안에 소 분류가 차례로'),
      tt('연상', '명칭 연상 문자·숫자 (TV-40)',
        rc(10, 10, 56, 38, 'paper', 'ink') + '<rect x="16" y="16" width="44" height="26" style="fill:var(--surface)"/>' + ln(28, 48, 22, 58) + ln(48, 48, 54, 58) +
        tA(2, 1, 6, ar(72, 30, 92, 30) + bx(94, 18, 60, 24, 'accent-soft', 'accent', 'TV-40')),
        '', 'TV 를 보면 떠오르는 코드 TV-40'),
      tt('표의 숫자', '길이·무게 등 실제 수치',
        rc(20, 38, 120, 20, 'c2-soft', 'c2') + ln(20, 22, 20, 34, SD) + ln(140, 22, 140, 34, SD) +
        tA(2, 1, 6, ar(80, 26, 22, 26) + ar(80, 26, 138, 26) + '<rect x="62" y="16" width="36" height="16" style="fill:var(--surface)"/>' + tx(80, 29, '120', TB, 'middle')),
        '', '물건의 실제 길이 수치가 그대로 코드가 됨'),
      tt('합성', '2개 이상 조합 (항공편 KE-711)',
        tW('in', -14, 0, 6, bx(20, 22, 50, 26, 'c2-soft', 'c2', 'KE')) + tx(80, 40, '-', TB, 'middle') +
        tW('in', 14, 0, 6, bx(90, 22, 50, 26, 'c4-soft', 'c4', '711')),
        '', 'KE 와 711 두 코드가 붙어 KE-711')
    ]) + cap('그림 속 101·30~39·120 은 설명용 예시')) +
    sec('코드 오류 — 1234 를 옮겨 적을 때 생기는 일', row('c3', (function () {
      var X = [18, 46, 74, 102, 130];
      function d4(skip) { return ['1', '2', '3', '4'].map(function (t, i) { return skip && skip.indexOf(i) >= 0 ? '' : dg(X[i], 4, t); }).join(''); }
      function swp(i, j, a, b) {
        var d = X[j] - X[i];
        return '<g class="vza1a-sw" transform="translate(' + d + ',0)" style="--dx:' + d + 'px">' + dg(X[i], 4, a, 'c4') + '</g>' +
          '<g class="vza1a-sw" transform="translate(' + (-d) + ',0)" style="--dx:' + (-d) + 'px">' + dg(X[j], 4, b, 'c4') + '</g>';
      }
      var VB = '160 34';
      return [
        mt('필사(사본)', '한 자리를 잘못 기록 (예: 3 → 8)', d4() + g('vza1a-s2', dg(X[2], 4, '8', 'bad')), '', VB),
        mt('전위', 'Transposition · 좌우 자리 바뀜<br><code>1234 → 1243</code>', d4([2, 3]) + swp(2, 3, '3', '4'), 'hl', VB),
        mt('이중', '전위 오류가 2개 이상 (2143)', swp(0, 1, '1', '2') + swp(2, 3, '3', '4'), '', VB),
        mt('생략', '한 자리 빠뜨림', d4([3]) + '<g class="vza1a-gone" style="opacity:.15">' + dg(X[3], 4, '4', 'bad') + '</g>', '', VB),
        mt('추가', '한 자리 더 붙음', d4() + g('vza1a-s2', dg(X[4], 4, '5', 'bad')), '', VB),
        mt('임의', '두 가지 이상 오류 결합', d4([2, 3]) + swp(2, 3, '3', '4') + g('vza1a-s3', dg(X[4], 4, '5', 'bad')), '', VB)
      ];
    })()) + cap('필사·생략·추가의 바뀐 숫자는 설명용 예시')) +
    sec('공통 모듈 재사용 범위 — 점점 넓어짐',
      asvg(340, 150, '함수·객체, 컴포넌트, 애플리케이션 순으로 넓어지는 재사용 범위',
        g('vza1a-s3', '<rect x="8" y="6" width="324" height="138" rx="10" style="fill:var(--surface);stroke:var(--c4);stroke-width:2"/>' + tx(20, 26, '③ 애플리케이션', TB)) +
        g('vza1a-s2', '<rect x="40" y="36" width="230" height="98" rx="8" style="fill:var(--c2-soft);stroke:var(--c2);stroke-width:2"/>' + tx(52, 56, '② 컴포넌트', TB)) +
        g('vza1a-s1', '<rect x="72" y="68" width="150" height="54" rx="6" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>' + tx(147, 100, '① 함수·객체', TB, 'middle'))) +
      cap('함수·객체 → 컴포넌트 → 애플리케이션 순으로 안에서 밖으로 차례로 나타남')) +
    sec('CASE — 개발 과정 자동화 도구', caseSvg('코드') + cap('상위 = 요구분석·설계 · 하위 = 코드·테스트 · 통합 = 전체'))
  );

  /* 11 ─ 결합도 · 응집도 */
  V['결합도 · 응집도'] = wrap(
    sec('좋은 설계',
      asvg(340, 120, '모듈 안은 똘똘 뭉치고 모듈 사이 연결은 하나뿐',
        [[12, 'A'], [208, 'B']].map(function (m) {
          var x = m[0];
          return '<rect x="' + x + '" y="10" width="120" height="84" rx="12" style="fill:var(--ok-soft);stroke:var(--ok);stroke-width:2"/>' +
            tx(x + 60, 112, '모듈 ' + m[1], TB, 'middle') +
            [[40, 36], [80, 36], [40, 68], [80, 68]].map(function (p) { return cir(x + p[0], p[1], 10, 'paper', 'ok'); }).join('') +
            ln(x + 50, 36, x + 70, 36, 'style="stroke:var(--ok);stroke-width:3"') + ln(x + 50, 68, x + 70, 68, 'style="stroke:var(--ok);stroke-width:3"') +
            ln(x + 40, 46, x + 40, 58, 'style="stroke:var(--ok);stroke-width:3"') + ln(x + 80, 46, x + 80, 58, 'style="stroke:var(--ok);stroke-width:3"');
        }).join('') +
        ln(132, 52, 208, 52, SD) + tx(170, 44, '선 하나', TM, 'middle') + mdot('rt', 136, 52, 68, 0, 0, 5)) +
      cap('모듈 안 요소는 굵게 엮임 = 응집도 ' + K('높게') + ' · 모듈 사이는 가는 선 하나 = 결합도 ' + K('낮게'))) +
    sec('결합도 — A 에서 B 로 무엇이 건너가나 (약함·좋음 1 → 강함·나쁨 6)',
      '<div class="vz-meter"><span>좋음</span><i style="--w:100%;background:linear-gradient(90deg,var(--ok),var(--bad))"></i></div>' +
      row('c3', [
        mt('1 자료', '값만 전달<span class="vz1a-ex">예) <code>area(3, 4)</code> 숫자 두 개만</span>', cpl(ar(52, 31, 106, 31), mvg(46, 0, 0, 4, dt(56, 31, 5, 'ok'))), 'ok'),
        mt('2 스탬프', '자료구조(배열·레코드)<span class="vz1a-ex">예) <code>printLabel(회원)</code> 이름만 쓰는데 레코드 통째로</span>', cpl(ar(52, 31, 106, 31), mvg(40, 0, 0, 4, '<rect x="54" y="24" width="24" height="12" style="fill:var(--c2-soft);stroke:var(--c2);stroke-width:2"/>' + ln(62, 24, 62, 36, 'style="stroke:var(--c2);stroke-width:2"') + ln(70, 24, 70, 36, 'style="stroke:var(--c2);stroke-width:2"'))), ''),
        mt('3 제어', '제어 신호(플래그)<span class="vz1a-ex">예) <code>sort(list, 1)</code> 1 = &quot;내림차순으로 해라&quot;</span>', cpl(ar(52, 31, 106, 31), mvg(44, 0, 0, 4, ln(60, 38, 60, 20, SI) + '<path d="M60 20 L74 25 L60 30 Z" style="fill:var(--c4)"/>')), ''),
        mt('4 외부', '외부 선언 변수 참조<span class="vz1a-ex">예) <code>extern int limit;</code> 밖에서 선언한 변수를 씀</span>', cpl(rc(64, 2, 32, 14, 'c4-soft', 'c4') + ln(50, 20, 64, 10, SD) + ln(110, 20, 96, 10, SD) + tx(80, 55, '외부 선언', TM, 'middle')) + g('vza1a-blk', dt(80, 9, 3, 'c4')), ''),
        mt('5 공통', '전역 변수 공유<span class="vz1a-ex">예) 전역 <code>total</code> 을 A·B 가 같이 고침</span>', cpl(rc(60, 22, 40, 20, 'bad-soft', 'bad') + tx(80, 37, '전역', TM, 'middle') + ln(50, 32, 60, 32, 'style="stroke:var(--bad);stroke-width:3"') + ln(100, 32, 110, 32, 'style="stroke:var(--bad);stroke-width:3"')) + g('vza1a-blk', '<rect x="60" y="22" width="40" height="20" rx="4" style="fill:none;stroke:var(--bad);stroke-width:3"/>'), ''),
        mt('6 내용', '다른 모듈 내부 직접 참조<span class="vz1a-ex">예) A 가 B 안의 지역 변수를 직접 바꿈</span>', cpl(rc(122, 22, 24, 18, 'bad-soft', 'bad') + ar(30, 31, 124, 31, 'bad', 3)) + mvg(80, 0, 0, 4, dt(36, 31, 5, 'bad')), 'bad')
      ]) +
      cap('자료 &lt; 스탬프 &lt; 제어 &lt; 외부 &lt; 공통 &lt; 내용 — 6 내용은 화살표가 B 의 속까지 뚫고 들어감') +
      '<div class="vz-box hl"><div class="vz-h">예시 한 줄로 읽기</div><div class="vz-d" style="overflow-wrap:anywhere"><code>printLabel(회원)</code> 은 이름 하나만 쓰는데 회원 레코드를 통째로 받는다 → <b>스탬프</b>. <code>printLabel(이름)</code> 으로 값만 넘기면 → <b>자료</b> (더 좋음).</div></div>' +
      trap('<b>외부</b> = <code>extern</code> 으로 밖에서 선언한 변수 하나를 참조, <b>공통</b> = 전역 데이터 영역을 여러 모듈이 함께 씀. 외부가 공통보다 약함(좋음).')) +
    sec('응집도 — 강함(좋음) → 약함(나쁨)',
      '<div class="vz-meter"><span>좋음</span><i style="--w:100%;background:linear-gradient(90deg,var(--ok),var(--bad))"></i></div>' +
      row('c2', [
        tt('기능', '모든 요소가 한 기능만<span class="vz1a-ex">예) <code>평균구하기()</code> 평균만 계산</span>',
          rc(2, 2, 156, 66, 'paper', 'ok') + [12, 30, 48].map(function (y) { return rc(10, y, 22, 12, 'ok-soft', 'ok') + ln(32, y + 6, 98, 35, 'style="stroke:var(--line);stroke-width:2"'); }).join('') +
          bx(100, 22, 50, 26, 'ok-soft', 'ok', '평균') +
          tM('mv', 66, 17, 0, 5, dt(32, 18, 4, 'ok')) + tM('mv', 66, -1, 0, 5, dt(32, 36, 4, 'ok')) + tM('mv', 66, -19, 0, 5, dt(32, 54, 4, 'ok')),
          'ok', '모든 요소가 한 목표(평균)로 모임', 1),
        tt('순차', '출력 → 다음 입력<span class="vz1a-ex">예) <code>읽기</code> 결과가 바로 <code>정렬</code> 의 입력</span>',
          rc(2, 2, 156, 66, 'paper', 'line') + bx(8, 24, 40, 24, 'paper', 'ink', '읽기') + ar(48, 36, 58, 36) + bx(60, 24, 40, 24, 'paper', 'ink', '정렬') + ar(100, 36, 110, 36) + bx(112, 24, 40, 24, 'paper', 'ink', '출력') +
          tM('hop', 52, 0, 0, 6, '<rect x="22" y="52" width="12" height="10" rx="2" style="fill:var(--accent)"/>', ';--ex:104px;--ey:0px'),
          '', '앞 단계의 결과(네모)가 다음 단계로 건너감', 2),
        tt('교환(통신)', '같은 입력·출력 사용<span class="vz1a-ex">예) 같은 회원 정보로 주소 라벨 출력 + 포인트 조회</span>',
          rc(2, 2, 156, 66, 'paper', 'line') + cyl(58, 6, 44, 28, 'c2') + tx(80, 28, '회원', TX, 'middle') +
          ln(66, 34, 34, 44) + ln(94, 34, 126, 44) + bx(8, 44, 52, 20, 'paper', 'ink', '라벨') + bx(100, 44, 52, 20, 'paper', 'ink', '조회') +
          tM('mv', -28, 14, 0, 5, dt(64, 36, 4, 'c2')) + tM('mv', 28, 14, 0, 5, dt(96, 36, 4, 'c2')),
          '', '같은 회원 정보가 두 일에 동시에 쓰임', 3),
        tt('절차', '순차적으로 수행<span class="vz1a-ex">예) <code>로그인 확인</code> 다음 <code>메뉴 표시</code> 순서만 지킴</span>',
          rc(2, 2, 156, 66, 'paper', 'line') + bx(10, 22, 58, 26, 'paper', 'ink', '로그인') + ar(70, 35, 90, 35, 'muted') + bx(92, 22, 58, 26, 'paper', 'ink', '메뉴') +
          tO(2, 0, 5, rc(10, 22, 58, 26, 'accent-soft', 'accent') + tx(39, 40, '로그인', TB, 'middle')) +
          tO(2, 1, 5, rc(92, 22, 58, 26, 'accent-soft', 'accent') + tx(121, 40, '메뉴', TB, 'middle')) + tx(80, 64, '순서만', TM, 'middle'),
          '', '차례만 지키고 넘어가는 데이터는 없음', 4),
        tt('시간', '같은 시기(초기화)<span class="vz1a-ex">예) <code>종료()</code> 에 파일 닫기·로그 저장·화면 끄기</span>',
          rc(2, 2, 156, 66, 'paper', 'line') + cir(28, 35, 18) + '<g transform="translate(28,35)"><g style="animation:vza1a-t-spin 4s linear infinite">' + ln(0, 0, 0, -13, 'style="stroke:var(--ink);stroke-width:2"') + '</g></g>' +
          tK('blk', 4, [['파일', 6], ['로그', 26], ['화면', 46]].map(function (p) { return bx(76, p[1], 60, 18, 'accent-soft', 'accent', p[0]); }).join('')),
          '', '시계가 그 시점이 되면 관련 없는 세 일이 한꺼번에', 5),
        tt('논리', '유사한 성격<span class="vz1a-ex">예) <code>입력(종류)</code> 하나가 키보드/파일/네트워크를 switch</span>',
          rc(2, 2, 156, 66, 'paper', 'line') + bx(6, 24, 44, 22, 'paper', 'ink', '종류') +
          [['키보드', 5], ['파일', 26], ['네트워크', 47]].map(function (p, i) {
            return ln(50, 35, 90, p[1] + 9, 'style="stroke:var(--line);stroke-width:2"') + bx(90, p[1], 64, 18, 'paper', 'ink', p[0]) +
              tO(3, i, 6, ln(50, 35, 90, p[1] + 9, 'style="stroke:var(--accent);stroke-width:3"') + rc(90, p[1], 64, 18, 'accent-soft', 'accent') + tx(122, p[1] + 14, p[0], TB, 'middle'));
          }).join(''),
          '', '종류 값에 따라 비슷한 일 셋 중 하나만 고름', 6),
        tt('우연', '관련 없음<span class="vz1a-ex">예) <code>유틸</code> 에 날짜 바꾸기 + 메일 보내기 + 원주율</span>',
          rc(2, 2, 156, 66, 'paper', 'bad') +
          [['날짜', 12, 10, 0], ['메일', 92, 18, 1.3], ['π', 50, 44, 2.6]].map(function (p) {
            return '<g style="animation:vza1a-t-shk 4s ease-in-out ' + p[3] + 's infinite">' + bx(p[1], p[2], 50, 20, 'bad-soft', 'bad', p[0]) + '</g>';
          }).join(''),
          'bad', '서로 관련 없는 것들이 한 모듈에 흩어져 있음', 7)
      ]) +
      cap('기능 &gt; 순차 &gt; 교환 &gt; 절차 &gt; 시간 &gt; 논리 &gt; 우연') +
      '<div class="vz-box hl"><div class="vz-h">예시 한 줄로 읽기</div><div class="vz-d" style="overflow-wrap:anywhere"><code>읽기 → 정렬 → 출력</code> 을 앞 결과를 넘기며 이어 하면 <b>순차</b>. 같은 순서로 하지만 앞 결과를 안 넘기면 <b>절차</b>.</div></div>' +
      trap('<b>순차</b> = 앞 단계 <b>출력</b>이 다음 <b>입력</b>(데이터가 넘어감), <b>절차</b> = 순서만 지킴(데이터는 안 넘어감).')) +
    sec('팬인 · 팬아웃',
      '<svg class="vz-svg vza1a-anim" viewBox="0 0 320 200" role="img" aria-label="팬인 팬아웃">' +
      '<rect x="20" y="8" width="70" height="30" rx="4" ' + FP + '/><rect x="125" y="8" width="70" height="30" rx="4" ' + FP + '/><rect x="230" y="8" width="70" height="30" rx="4" ' + FP + '/>' +
      '<text x="160" y="58" text-anchor="middle" ' + TM + '>상위 모듈 3 → 팬인 3</text>' +
      '<line x1="55" y1="38" x2="140" y2="86" ' + SI + '/><line x1="160" y1="38" x2="160" y2="86" ' + SI + '/><line x1="265" y1="38" x2="180" y2="86" ' + SI + '/>' +
      '<rect x="115" y="86" width="90" height="32" rx="4" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/><text x="160" y="107" text-anchor="middle" ' + TX + '>나</text>' +
      '<line x1="145" y1="118" x2="95" y2="160" ' + SI + '/><line x1="175" y1="118" x2="225" y2="160" ' + SI + '/>' +
      '<rect x="60" y="160" width="70" height="30" rx="4" ' + FP + '/><rect x="190" y="160" width="70" height="30" rx="4" ' + FP + '/>' +
      '<text x="160" y="146" text-anchor="middle" ' + TM + '>팬아웃 2</text>' +
      mdot('mv', 55, 38, 85, 48, 0, 5) + mdot('mv', 160, 38, 0, 48, 0, 5) + mdot('mv', 265, 38, -85, 48, 0, 5) +
      mdot('mv', 145, 118, -50, 42, 2.5, 5, 'c4') + mdot('mv', 175, 118, 50, 42, 2.5, 5, 'c4') +
      '</svg>' + cap('점 = 호출. 위 3개가 나를 부름(팬인 3), 내가 아래 2개를 부름(팬아웃 2)') +
      row('c2', [box('팬인(Fan-in)', '나를 호출하는 상위 수 → <b>높게</b>', 'ok'), box('팬아웃(Fan-out)', '내가 호출하는 하위 수 → <b>낮게</b>', 'c4')]))
  );

  /* 12 ─ 객체지향 */
  V['객체지향'] = wrap(
    sec('특징 5', row('c2', [
      tt(K('캡슐화'), '데이터 + 연산을 하나로 묶음',
        tW('in', -14, 0, 6, '<path d="M80 16 H40 A19 19 0 0 0 40 54 H80 Z" style="fill:var(--c2-soft);stroke:var(--c2);stroke-width:2"/>' + tx(52, 40, '데이터', TX, 'middle')) +
        tW('in', 14, 0, 6, '<path d="M80 16 H120 A19 19 0 0 1 120 54 H80 Z" style="fill:var(--c4-soft);stroke:var(--c4);stroke-width:2"/>' + tx(106, 40, '연산', TX, 'middle')),
        '', '데이터 반쪽과 연산 반쪽이 붙어 캡슐 하나가 됨'),
      tt(K('상속'), '상위 클래스 속성·연산 물려받음',
        rc(44, 2, 72, 24, 'paper', 'ink') + tx(30, 19, '부모', TM, 'middle') + dt(64, 14, 5, 'c2') + dt(80, 14, 5, 'c4') +
        rc(44, 44, 72, 24, 'paper', 'ink') + tx(30, 61, '자식', TM, 'middle') + dt(64, 56, 5, 'c2') + dt(80, 56, 5, 'c4') + dt(98, 56, 5, 'accent') +
        ln(134, 44, 134, 30) + '<path d="M128 32 L134 22 L140 32 Z" ' + FP + '/>' + ln(116, 56, 134, 56) + ln(134, 56, 134, 44) +
        tM('mv', 0, 42, 0, 5, dt(64, 14, 5, 'c2') + dt(80, 14, 5, 'c4')),
        '', '부모의 두 점(속성·연산)이 자식에게 내려가고 자식은 하나를 더 가짐'),
      tt(K('다형성'), '같은 메시지에 객체마다 다르게 응답',
        bx(4, 24, 46, 22, 'accent-soft', 'accent', '소리') + ln(50, 35, 66, 15) + ln(50, 35, 66, 55) +
        bx(66, 4, 50, 22, 'paper', 'ink', '개') + bx(66, 44, 50, 22, 'paper', 'ink', '고양이') +
        tA(2, 1, 6, tx(122, 20, '멍', TB) + tx(122, 60, '야옹', TB)) +
        tM('mv', 16, -20, 0, 6, dt(50, 35, 4)) + tM('mv', 16, 20, 0, 6, dt(50, 35, 4)),
        '', '같은 소리 메시지에 개는 멍, 고양이는 야옹'),
      tt(K('추상화'), '공통 핵심만 뽑아 단순화',
        rc(20, 4, 120, 62, 'paper', 'ink') + tx(80, 18, '학생', TB, 'middle') + ln(20, 24, 140, 24) +
        tx(30, 42, '이름', TB) + tx(30, 60, '학번', TB) +
        tK('gone', 6, tx(82, 42, '키', TM) + tx(82, 60, '취미', TM) + tx(112, 42, '혈액형', TM)),
        '', '필요한 이름·학번만 남고 나머지 정보는 흐려짐'),
      tt(K('정보 은닉'), '내부 숨기고 인터페이스로만 접근', hideSc(), '', '속은 자물쇠로 막히고 정해진 구멍으로만 접근')
    ])) +
    sec('용어', row('c3', [
      tt('클래스', '같은 속성·연산 객체 집합',
        '<rect x="40" y="6" width="80" height="58" rx="4" style="fill:none;stroke:var(--c1);stroke-width:2;stroke-dasharray:5 4"/>' + tx(80, 22, '학생', TB, 'middle') +
        tA(2, 0, 6, tx(52, 42, '이름: ?', TM)) + tA(2, 1, 6, tx(52, 58, '학번: ?', TM)),
        'c1', '값이 비어 있는 점선 틀'),
      tt('인스턴스', '클래스에 속한 객체',
        '<rect x="4" y="18" width="40" height="34" rx="4" style="fill:none;stroke:var(--c1);stroke-width:2;stroke-dasharray:5 4"/>' +
        [0, 1, 2].map(function (i) { return tA(3, i, 6, ln(44, 35, 62, 12 + i * 23, 'style="stroke:var(--line);stroke-width:2"') + rc(62, 4 + i * 23, 90, 18, 'c2-soft', 'c2') + tx(107, 18 + i * 23, ['김', '이', '박'][i] + ' · 1' + i, TX, 'middle')); }).join(''),
        'c2', '틀 하나에서 값이 채워진 객체가 여러 개 찍혀 나옴'),
      tt('메시지', '객체에 보내는 명령',
        cir(24, 35, 18, 'paper', 'ink') + tx(24, 40, 'A', TB, 'middle') + cir(136, 35, 18, 'paper', 'ink') + tx(136, 40, 'B', TB, 'middle') + ln(42, 35, 118, 35, SD) +
        tO(2, 1, 5, '<circle cx="136" cy="35" r="18" style="fill:none;stroke:var(--c3);stroke-width:4"/>') +
        tM('mv', 58, 0, 0, 5, rc(44, 27, 20, 16, 'paper', 'c3') + '<path d="M44 27 L54 36 L64 27" style="fill:none;stroke:var(--c3);stroke-width:2"/>'),
        'c3', 'A 가 봉투(명령)를 B 에게 보내면 B 가 움직임')
    ])) +
    sec('오버로딩 vs 오버라이딩', vs(
      mt('오버로딩', '같은 이름, <b>매개변수 다름</b>',
        rc(20, 2, 120, 56, 'paper', 'c1') +
        '<rect x="30" y="10" width="100" height="20" rx="3" style="fill:var(--accent-soft);' + hlS(2, 0, 5) + '"/>' +
        '<rect x="30" y="32" width="100" height="20" rx="3" style="fill:var(--accent-soft);' + hlS(2, 1, 5) + '"/>' +
        tx(80, 24, 'f(x)', TB, 'middle') + tx(80, 46, 'f(x, y)', TB, 'middle'), 'c1'),
      mt('오버라이딩', '상속받은 메서드 <b>재정의</b>',
        rc(10, 4, 60, 28, 'paper', 'ink') + tx(40, 23, 'f()', TB, 'middle') + tx(40, 52, '부모', TM, 'middle') + ar(72, 18, 88, 18) +
        rc(90, 4, 60, 28, 'paper', 'c2') + tx(120, 23, 'f()', TM, 'middle') +
        g('vza1a-s2', rc(90, 4, 60, 28, 'c2-soft', 'c2') + tx(120, 23, 'f() 새로', TB, 'middle')) + tx(120, 52, '자식', TM, 'middle'), 'c2'))) +
    sec(K('럼바우(Rumbaugh, OMT)') + ' — "객동기" 그림 세 장',
      flow([
        box('객체', '객체 다이어그램<br>무엇이 있나', 'c1', 1),
        box('동적', '<b>상태</b> 다이어그램<br>언제 바뀌나', 'c2', 2),
        box('기능', '<b>DFD</b> 자료 흐름도<br>무엇을 하나', 'c3', 3)
      ])) +
    sec('다른 분석 방법론', row('c2', [
      box('부치(Booch)', '미시적·거시적 개발 프로세스<br>현미경 + 망원경'),
      box('제이콥슨(Jacobson)', K('유스케이스') + ' 강조<br>"사용자가 무엇을?"부터', 'hl'),
      box('코드-요든(Coad-Yourdon)', 'E-R 다이어그램 사용<br>데이터 설계도로 객체'),
      box('워프스-브록(Wirfs-Brock)', '분석·설계 구분 없음<br>고객 명세서 평가부터')
    ]))
  );

  /* 13 ─ SOLID */
  /* 원칙마다 미니 그림 (vza1a-t-*) */
  var SOLSC = {
    S: ['책임 둘이 붙은 클래스가 두 클래스로 나뉨',
      tW('in', 6, 0, 6, bx(8, 18, 66, 34, 'paper', 'c1', '가입')) + tW('in', -6, 0, 6, bx(86, 18, 66, 34, 'paper', 'c1', '보고서'))],
    O: ['기존 계산 클래스는 잠근 채 새 쿠폰 클래스만 끼워 넣음',
      bx(6, 20, 60, 30, 'paper', 'ink', '계산') + lk(52, 2, 'ink') + ln(66, 35, 90, 35, SD) +
      tW('in', 40, 0, 6, bx(90, 22, 64, 26, 'ok-soft', 'ok', '쿠폰'))],
    L: ['자식이 부모 자리에 들어가도 그대로 돌아감',
      '<rect x="88" y="16" width="66" height="40" rx="4" style="fill:none;stroke:var(--c3);stroke-width:2;stroke-dasharray:5 4"/>' + tx(121, 12, '부모 자리', TM, 'middle') +
      tW('in', -80, 0, 6, bx(92, 20, 58, 32, 'paper', 'c3', '자식')) + tA(2, 1, 6, ckm(20, 40))],
    I: ['큰 인터페이스가 둘로 나뉘고 프린터는 인쇄에만 연결',
      bx(4, 25, 54, 20, 'paper', 'ink', '프린터') + ln(58, 35, 96, 19, 'style="stroke:var(--ok);stroke-width:2"') +
      tW('in', 0, 5, 6, bx(96, 8, 60, 22, 'ok-soft', 'ok', '인쇄')) + tW('in', 0, -5, 6, bx(96, 40, 60, 22, 'paper', 'line', '팩스'))],
    D: ['주문은 저장소 인터페이스만 알고 MySQL 을 직접 부르지 않음',
      bx(4, 4, 50, 22, 'paper', 'ink', '주문') + ar(54, 15, 94, 15) +
      '<rect x="96" y="4" width="60" height="22" rx="4" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2;stroke-dasharray:5 3"/>' + tx(126, 20, '저장소', TB, 'middle') +
      bx(96, 46, 60, 20, 'paper', 'c1', 'MySQL') + ln(126, 46, 126, 34, SD) + '<path d="M120 36 L126 27 L132 36 Z" ' + FP + '/>' +
      tK('blk', 4, ln(40, 26, 94, 52, 'style="stroke:var(--bad);stroke-width:2;stroke-dasharray:4 3"') + xm(66, 39)) +
      tM('mv', 36, 0, 0, 4, dt(56, 15, 4))]
  };
  function sol(l, en, ko, d, c) {
    var p = SOLSC[l];
    return '<div class="vz-box ' + c + '"><div class="vz-ih"><span class="vz1a-big">' + l + '</span><div class="vz-h">' + en + ' ' + ko + '</div></div>' +
      (p ? '<svg class="vz1a-tsc vza1a-anim" viewBox="0 0 160 70" role="img" aria-label="' + p[0] + '">' + p[1] + '</svg>' : '') +
      '<div class="vz-d">' + d + '</div></div>';
  }
  V['객체지향 설계 원칙 SOLID'] = wrap(
    sec('S · O · L · I · D', row('c2', [
      sol('S', 'SRP', '단일 책임', '클래스는 책임 하나만<span class="vz1a-ex">예) <code>회원</code> 이 가입 처리 + 엑셀 보고서까지 → 위반, 둘로 나눔</span>', 'c1'),
      sol('O', 'OCP', '개방-폐쇄', '확장엔 열림, 변경엔 닫힘<span class="vz1a-ex">예) <code>쿠폰할인</code> 클래스만 새로 추가, 기존 <code>계산()</code> 은 안 고침</span>', 'c2'),
      sol('L', 'LSP', '리스코프 치환', '자식이 부모를 대체 가능<span class="vz1a-ex">예) <code>정사각형</code> 을 <code>직사각형</code> 자리에 넣고 가로만 바꿨더니 세로도 바뀜 → 위반</span>', 'c3'),
      sol('I', 'ISP', '인터페이스 분리', '안 쓰는 인터페이스에 의존 X<span class="vz1a-ex">예) 단순 프린터가 <code>복합기</code> 의 <code>팩스()</code> 까지 구현해야 함 → 위반, 나눔</span>', 'c4'),
      sol('D', 'DIP', '의존 역전', '구체 말고 추상(인터페이스)에 의존<span class="vz1a-ex">예) <code>주문서비스</code> → <code>저장소</code> 인터페이스 (<code>MySQL저장소</code> 직접 X)</span>', 'c1')
    ]) +
      '<div class="vz-box hl"><div class="vz-h">예시 한 줄로 읽기 (결제)</div><div class="vz-d" style="overflow-wrap:anywhere"><code>주문</code> 은 <code>결제</code> 인터페이스만 안다(<b>D</b>). 새 결제수단은 <code>페이결제</code> 클래스 하나 추가로 끝, 주문 코드는 그대로(<b>O</b>).</div></div>' +
      trap('<b>LSP</b> = 자식을 부모 자리에 넣었더니 <b>깨지면</b> 위반, <b>ISP</b> = 안 쓰는 메서드를 <b>억지로 구현</b>하면 위반.'))
  );

  /* 14 ─ GoF : 23칸 모두 작은 움직이는 그림 (vza1a-gof-*) — 기본 상태 = 완성된 그림 */
  var GS = (function () {
    var s = '<style>' +
      '.vz1a-gof > *{min-width:210px !important}' +
      '.vz1a-gof .vz1a-sc{max-width:240px}' +
      '@keyframes vza1a-gof-ta{0%,45%{opacity:1}50%,95%{opacity:0}100%{opacity:1}}' +
      '@keyframes vza1a-gof-tb{0%,45%{opacity:0}50%,95%{opacity:1}100%{opacity:0}}' +
      '@keyframes vza1a-gof-da{0%,45%{opacity:1}50%,95%{opacity:.2}100%{opacity:1}}' +
      '@keyframes vza1a-gof-db{0%,45%{opacity:.2}50%,95%{opacity:1}100%{opacity:.2}}' +
      '@keyframes vza1a-gof-m3{0%,35%{opacity:1}40%,83%{opacity:0}88%,100%{opacity:1}}' +
      '@keyframes vza1a-gof-m7{0%,35%{opacity:0}40%,83%{opacity:1}88%,100%{opacity:0}}' +
      '@keyframes vza1a-gof-lit{0%,33%{opacity:0}38%,75%{opacity:1}82%,100%{opacity:0}}' +
      '@keyframes vza1a-gof-ping{0%{opacity:0}4%{opacity:1}16%,100%{opacity:0}}' +
      '@keyframes vza1a-gof-hop{0%{transform:translate(0,0);opacity:0}4%,25%{transform:translate(0,0);opacity:1}33%,58%{transform:translate(var(--dx),0)}66%,94%{transform:translate(var(--ex),0);opacity:1}100%{transform:translate(var(--ex),0);opacity:0}}' +
      '@keyframes vza1a-gof-sw{0%,35%{transform:translate(0,0)}50%,85%{transform:translate(var(--ax),var(--ay))}100%{transform:translate(0,0)}}' +
      '@keyframes vza1a-gof-st{from{transform:translateX(0)}to{transform:translateX(var(--sx))}}';
    [2, 3, 4, 6].forEach(function (n) {
      for (var i = 0; i < n; i++) {
        var a = r1(4 + i * 66 / n), b = r1(a + 9);
        s += '@keyframes vza1a-gof-a' + n + i + '{0%,' + a + '%{opacity:0;transform:translate(var(--fx,0px),var(--fy,0px))}' + b + '%,90%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--fx,0px),var(--fy,0px))}}';
      }
    });
    return s + '@media (prefers-reduced-motion:reduce){.vza1a-anim,.vza1a-anim *{animation:none !important}}</style>';
  })();
  /* 차례로 나타나기 (n 단계 중 i, 주기 T, fx/fy 에서 날아옴) */
  function gA(n, i, T, body, fx, fy) {
    return '<g style="animation:vza1a-gof-a' + n + i + ' ' + T + 's ease-in-out infinite;--fx:' + (fx || 0) + 'px;--fy:' + (fy || 0) + 'px">' + body + '</g>';
  }
  /* 켜졌다 꺼짐 (keyframe 이름, 주기, 기본 투명도) */
  function gK(k, T, body, op) { return '<g style="animation:vza1a-gof-' + k + ' ' + T + 's ease-in-out infinite' + (op != null ? ';opacity:' + op : '') + '">' + body + '</g>'; }
  /* 테두리 강조 고리 (채움 없음, n 단계 중 i) */
  function hlo(x, y, w, h, n, i, T, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 5) + '" style="fill:none;stroke:var(--accent);stroke-width:3;' + hlS(n, i, T) + '"/>';
  }
  function hlc(cx, cy, r, n, i, T) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" style="fill:none;stroke:var(--accent);stroke-width:3;' + hlS(n, i, T) + '"/>'; }
  function bx(x, y, w, h, f, s, t, st, dash) {
    return rc(x, y, w, h, f, s, dash ? ';stroke-dasharray:4 3' : '') + (t ? tx(x + w / 2, y + h / 2 + 5, t, st || TB, 'middle') : '');
  }
  var TS = 'style="fill:var(--muted);font-size:13px"';
  var LM = 'style="stroke:var(--muted);stroke-width:1.5;fill:none;stroke-dasharray:3 3"';
  function tok(cx, cy, c) { return '<circle cx="' + cx + '" cy="' + cy + '" r="4" style="fill:var(--' + (c || 'accent') + ')"/>'; }
  function gt(n, d, body, hl, lab) {
    return '<div class="vz-box' + (hl ? ' hl' : '') + '">' +
      '<svg class="vz1a-sc vza1a-anim" viewBox="0 0 160 70" role="img" aria-label="' + lab + '">' + body + '</svg>' +
      '<div class="vz-h">' + n + '</div>' + (d ? '<div class="vz-d">' + d + '</div>' : '') + '</div>';
  }
  function shp(k, x, y, c) {
    var st = 'style="fill:var(--' + c + ');stroke:var(--' + c + ');stroke-width:2"';
    if (k === 0) return '<rect x="' + x + '" y="' + y + '" width="16" height="16" rx="2" ' + st + '/>';
    if (k === 1) return '<path d="M' + (x + 8) + ' ' + y + ' L' + (x + 16) + ' ' + (y + 16) + ' L' + x + ' ' + (y + 16) + ' Z" ' + st + '/>';
    return '<circle cx="' + (x + 8) + '" cy="' + (y + 8) + '" r="8" ' + st + '/>';
  }

  /* 생성 */
  var gAF = (function () {
    var s = '';
    [['A공장', 'c2', 6], ['B공장', 'c4', 40]].forEach(function (r, ri) {
      var y = r[2];
      s += bx(2, y, 50, 24, 'paper', r[1], r[0]) + ar(55, y + 12, 72, y + 12);
      s += '<rect x="76" y="' + (y - 2) + '" width="80" height="28" rx="5" ' + LM + '/>';
      for (var k = 0; k < 3; k++) s += gA(6, ri * 3 + k, 7, shp(k, 82 + k * 24, y + 4, r[1]), -24, 0);
    });
    return s;
  })();
  var gBU = (function () {
    var L = [
      ['<rect x="18" y="54" width="64" height="11" rx="5" style="fill:var(--c3)"/>', '1 빵', 65],
      ['<rect x="16" y="41" width="68" height="10" rx="4" style="fill:var(--bad)"/>', '2 패티', 51],
      ['<path d="M14 36 Q24 28 34 36 Q44 28 54 36 Q64 28 74 36 Q80 30 86 36 Z" style="fill:var(--ok)"/>', '3 채소', 37],
      ['<path d="M18 25 Q50 2 82 25 Z" style="fill:var(--c3)"/>', '4 빵', 22]
    ], s = '';
    L.forEach(function (l, i) { s += gA(4, i, 6, l[0] + tx(96, l[2], l[1]), 0, -16); });
    return s;
  })();
  var gFM =
    hlo(0, 2, 160, 30, 2, 0, 6) + hlo(0, 38, 160, 30, 2, 1, 6) +
    bx(4, 5, 54, 24, 'paper', 'c1', '서울점') + bx(4, 41, 54, 24, 'paper', 'c4', '부산점') +
    ar(62, 17, 96, 17) + ar(62, 53, 96, 53) +
    '<circle cx="110" cy="17" r="9" style="fill:var(--c1)"/>' + '<rect x="101" y="44" width="18" height="18" rx="2" style="fill:var(--c4)"/>' +
    tx(124, 22, '피자A') + tx(124, 58, '피자B') +
    mvg(30, 0, 0, 6, tok(64, 17), 'mv2') + mvg(30, 0, 3, 6, tok(64, 53), 'mv2');
  var gPR = (function () {
    var inner = function (x) { return '<circle cx="' + (x + 13) + '" cy="29" r="6" style="fill:var(--c2)"/><rect x="' + (x + 22) + '" y="34" width="12" height="12" rx="2" style="fill:var(--c4)"/>'; };
    return tx(4, 12, 'clone()', TS) +
      bx(6, 16, 40, 38, 'c2-soft', 'c2') + inner(6) + tx(26, 68, '원본', TS, 'middle') +
      gA(2, 0, 6, bx(62, 16, 40, 38, 'paper', 'c2', '', '', 1) + inner(62), -56, 0) +
      gA(2, 1, 6, bx(114, 16, 40, 38, 'paper', 'c2', '', '', 1) + inner(114), -108, 0) +
      tx(108, 68, '복제본', TS, 'middle');
  })();
  var gSI =
    bx(2, 2, 26, 18, 'paper', 'line', 'A') + bx(2, 26, 26, 18, 'paper', 'line', 'B') + bx(2, 50, 26, 18, 'paper', 'line', 'C') +
    ar(30, 11, 88, 26) + ar(30, 35, 88, 35) + ar(30, 59, 88, 44) +
    bx(92, 10, 64, 50, 'accent-soft', 'accent') + tx(124, 32, '인스턴스', TB, 'middle') + tx(124, 50, '딱 1개', TX, 'middle') +
    mvg(54, 13, 0, 6, tok(32, 12), 'mv2') + mvg(54, 0, 0.8, 6, tok(32, 35), 'mv2') + mvg(54, -13, 1.6, 6, tok(32, 58), 'mv2');

  /* 구조 */
  var gAD =
    bx(2, 14, 40, 34, 'paper', 'c1') + cir(22, 31, 8, 'surface', 'c1') +
    bx(60, 14, 40, 34, 'accent-soft', 'accent') + '<rect x="64" y="26" width="10" height="10" style="fill:var(--c4)"/>' + ar(76, 31, 85, 31, 'accent') + '<circle cx="92" cy="31" r="5" style="fill:var(--c1)"/>' +
    bx(118, 14, 40, 34, 'paper', 'c4') + '<rect x="131" y="24" width="14" height="14" style="fill:var(--c4)"/>' +
    ar(116, 31, 103, 31) + ar(58, 31, 45, 31) +
    tx(22, 66, '사용자', TS, 'middle') + tx(80, 66, '어댑터', TB, 'middle') + tx(138, 66, '기존', TS, 'middle') +
    mvg(-42, 0, 0, 6, '<rect x="106" y="27" width="8" height="8" style="fill:var(--c4)"/>', 'mv2') +
    mvg(-14, 0, 2.4, 6, tok(56, 31, 'c1'), 'mv2');
  var gBR = (function () {
    var s = tx(26, 12, '추상', TB, 'middle') + tx(80, 12, '다리', TS, 'middle') + tx(134, 12, '구현', TB, 'middle'), P = [[28, 28], [28, 56], [56, 28], [56, 56]];
    P.forEach(function (p) { s += ln(50, p[0], 110, p[1], LM); });
    P.forEach(function (p, i) { s += '<line x1="50" y1="' + p[0] + '" x2="110" y2="' + p[1] + '" style="stroke:var(--accent);stroke-width:3;' + hlS(4, i, 8) + '"/>'; });
    return s + bx(2, 18, 48, 20, 'paper', 'c1', '기본') + bx(2, 46, 48, 20, 'paper', 'c1', '고급') +
      bx(110, 18, 48, 20, 'paper', 'c2', 'TV') + bx(110, 46, 48, 20, 'paper', 'c2', '라디오');
  })();
  var gCO =
    ln(80, 20, 42, 26) + ln(80, 20, 124, 26) + ln(42, 44, 20, 50) + ln(42, 44, 64, 50) +
    bx(60, 2, 40, 18, 'accent-soft', 'accent', '폴더') + bx(22, 26, 40, 18, 'paper', 'c1', '폴더') + bx(104, 26, 40, 18, 'paper', 'c2', '파일') +
    bx(2, 50, 36, 18, 'paper', 'c2', '파일') + bx(46, 50, 36, 18, 'paper', 'c2', '파일') +
    hlo(58, 0, 44, 22, 3, 0, 6) + hlo(20, 24, 44, 22, 3, 1, 6) + hlo(102, 24, 44, 22, 3, 1, 6) +
    hlo(0, 48, 40, 21, 3, 2, 6) + hlo(44, 48, 40, 21, 3, 2, 6);
  var gDE =
    gA(3, 2, 6, rc(2, 4, 156, 62, 'paper', 'c4') + tx(8, 40, '+시럽', TB)) +
    gA(3, 1, 6, rc(50, 12, 106, 46, 'paper', 'c2') + tx(56, 40, '+우유', TB)) +
    gA(3, 0, 6, bx(100, 20, 52, 30, 'accent-soft', 'accent', '커피'));
  var gFA =
    bx(2, 22, 34, 26, 'paper', 'line', '고객') + ar(38, 35, 50, 35) +
    bx(52, 6, 36, 58, 'accent-soft', 'accent', '창구') +
    ln(88, 35, 110, 11) + ln(88, 35, 110, 35) + ln(88, 35, 110, 59) +
    bx(110, 2, 48, 18, 'paper', 'c2', '결제', TX) + bx(110, 26, 48, 18, 'paper', 'c2', '배송', TX) + bx(110, 50, 48, 18, 'paper', 'c2', '재고', TX) +
    mvg(14, 0, 0, 6, tok(36, 35), 'mv2') +
    mvg(20, -24, 2.2, 6, tok(90, 35), 'mv2') + mvg(20, 0, 2.2, 6, tok(90, 35), 'mv2') + mvg(20, 24, 2.2, 6, tok(90, 35), 'mv2');
  var gFL = (function () {
    var s = '', X = [8, 38, 68, 98, 128];
    X.forEach(function (x) { s += ln(x + 11, 22, 80, 46, LM); });
    X.forEach(function (x, i) { s += '<line x1="' + (x + 11) + '" y1="22" x2="80" y2="46" style="stroke:var(--accent);stroke-width:2.5;' + hlS(5, i, 5) + '"/>'; });
    X.forEach(function (x) { s += bx(x, 2, 22, 20, 'paper', 'line', 'a'); });
    return s + bx(40, 46, 80, 22, 'accent-soft', 'accent', 'a 모양 1개', TX);
  })();
  var gPX =
    bx(2, 20, 36, 30, 'paper', 'line', '고객') + ar(40, 35, 60, 35) +
    bx(62, 20, 36, 30, 'accent-soft', 'accent', '대리', TB, 1) + ar(100, 35, 120, 35) +
    bx(122, 20, 36, 30, 'paper', 'c2', '실제') + tx(80, 66, '대신 받음', TS, 'middle') +
    hlo(60, 18, 40, 34, 2, 0, 6) + hlo(120, 18, 40, 34, 2, 1, 6) +
    mvg(16, 0, 0, 6, tok(42, 35), 'mv2') + mvg(16, 0, 3, 6, tok(102, 35), 'mv2');

  /* 행위 */
  var gCH =
    bx(2, 12, 44, 26, 'paper', 'line', '1번') + bx(58, 12, 44, 26, 'paper', 'line', '2번') + bx(114, 12, 44, 26, 'paper', 'ok', '3번') +
    ar(47, 25, 56, 25) + ar(103, 25, 112, 25) +
    tx(24, 58, '넘김', TS, 'middle') + tx(80, 58, '넘김', TS, 'middle') + tx(136, 58, '처리', 'style="fill:var(--ok);font-size:13px;font-weight:700"', 'middle') +
    hlo(0, 10, 48, 30, 3, 0, 6) + hlo(56, 10, 48, 30, 3, 1, 6) + hlo(112, 10, 48, 30, 3, 2, 6) +
    '<circle class="vza1a-dot" cx="24" cy="5" r="4" style="fill:var(--accent);--dx:56px;--ex:112px;animation:vza1a-gof-hop 6s ease-in-out infinite"/>';
  var gCM =
    bx(2, 10, 36, 30, 'paper', 'line', '손님') + ar(40, 25, 54, 25) +
    gA(3, 0, 6, rc(64, 6, 36, 22, 'paper', 'c2')) + gA(3, 1, 6, rc(61, 12, 36, 22, 'paper', 'c2')) +
    gA(3, 2, 6, bx(58, 18, 36, 22, 'c2-soft', 'c2', '주문')) +
    ar(102, 25, 120, 25) + bx(122, 10, 36, 30, 'paper', 'line', '주방') +
    tx(80, 64, '실행 · 취소 · 기록', TS, 'middle') +
    mvg(14, 0, 0, 6, '<rect x="38" y="20" width="10" height="8" rx="1" style="fill:var(--c2)"/>', 'mv2') +
    mvg(16, 0, 3, 6, '<rect x="100" y="20" width="10" height="8" rx="1" style="fill:var(--c2)"/>', 'mv2');
  var gIN = (function () {
    var N = [[104, 12, '+'], [78, 38, '1'], [130, 38, '×'], [114, 59, '2'], [146, 59, '3']], s = '';
    s += ln(104, 12, 78, 38) + ln(104, 12, 130, 38) + ln(130, 38, 114, 59) + ln(130, 38, 146, 59);
    N.forEach(function (n, i) { s += cir(n[0], n[1], 10, i === 0 || i === 2 ? 'accent-soft' : 'paper', i === 0 || i === 2 ? 'accent' : 'ink') + tx(n[0], n[1] + 5, n[2], TB, 'middle'); });
    s += hlc(114, 59, 13, 3, 0, 6) + hlc(146, 59, 13, 3, 0, 6) + hlc(130, 38, 13, 3, 1, 6) + hlc(104, 12, 13, 3, 2, 6) + hlc(78, 38, 13, 3, 2, 6);
    return s + tx(4, 28, '1+2×3', TB) + gA(2, 0, 6, tx(143, 22, '=6', 'style="fill:var(--accent);font-size:13px;font-weight:700"')) +
      gA(2, 1, 6, tx(4, 54, '= 7', 'style="fill:var(--accent);font-size:15px;font-weight:700"'));
  })();
  var gIT = (function () {
    var s = rc(4, 21, 152, 33, 'surface', 'muted', ';stroke-dasharray:4 3');
    'ABCDE'.split('').forEach(function (c, i) { var x = 10 + i * 28; s += bx(x, 26, 24, 22, 'paper', 'line', c); });
    for (var i = 0; i < 5; i++) s += hlo(8 + i * 28, 24, 28, 26, 5, i, 5, 4);
    return s + '<path d="M16 11 L28 11 L22 20 Z" style="fill:var(--accent);--sx:140px;animation:vza1a-gof-st 5s steps(5,end) infinite"/>' +
      tx(80, 68, 'next() 로 한 칸씩', TB, 'middle');
  })();
  var gME =
    ln(32, 11, 54, 28) + ln(128, 11, 106, 28) + ln(32, 59, 54, 42) + ln(128, 59, 106, 42) +
    bx(2, 2, 30, 18, 'paper', 'line', 'A') + bx(128, 2, 30, 18, 'paper', 'line', 'B') + bx(2, 50, 30, 18, 'paper', 'line', 'C') + bx(128, 50, 30, 18, 'paper', 'line', 'D') +
    bx(52, 24, 56, 22, 'accent-soft', 'accent', '중재자') +
    mvg(22, 17, 0, 6, tok(32, 11), 'mv2') + mvg(22, 17, 2.2, 6, tok(106, 42), 'mv2');
  var gMM =
    tx(28, 12, '원본', TS, 'middle') + tx(132, 12, '스냅샷', TS, 'middle') +
    bx(4, 18, 48, 34, 'paper', 'c1') +
    gK('m3', 6, tx(28, 42, '3', 'style="fill:var(--ink);font-size:18px;font-weight:700"', 'middle')) +
    gK('m7', 6, tx(28, 42, '7', 'style="fill:var(--bad);font-size:18px;font-weight:700"', 'middle'), 0) +
    bx(108, 18, 48, 34, 'accent-soft', 'accent', '', '', 1) + tx(132, 42, '3', 'style="fill:var(--accent);font-size:18px;font-weight:700"', 'middle') +
    ar(56, 28, 104, 28, 'accent') + ar(104, 44, 56, 44, 'c1') +
    tx(80, 67, '저장 → 복원(Undo)', TS, 'middle') +
    mvg(40, 0, 0, 6, tok(60, 28), 'mv2') + mvg(-40, 0, 3, 6, tok(100, 44, 'c1'), 'mv2');
  var gOB =
    ln(50, 35, 106, 11) + ln(50, 35, 106, 35) + ln(50, 35, 106, 59) +
    bx(4, 20, 46, 30, 'accent-soft', 'accent', '주제') +
    gK('ping', 6, '<rect x="1" y="17" width="52" height="36" rx="6" style="fill:none;stroke:var(--accent);stroke-width:3"/>', 0) +
    bx(106, 2, 50, 18, 'paper', 'line', '구독자', TX) + bx(106, 26, 50, 18, 'paper', 'line', '구독자', TX) + bx(106, 50, 50, 18, 'paper', 'line', '구독자', TX) +
    gK('lit', 6, '<rect x="104" y="0" width="54" height="22" rx="5" style="fill:none;stroke:var(--accent);stroke-width:3"/><rect x="104" y="24" width="54" height="22" rx="5" style="fill:none;stroke:var(--accent);stroke-width:3"/><rect x="104" y="48" width="54" height="22" rx="5" style="fill:none;stroke:var(--accent);stroke-width:3"/>', 0) +
    mvg(52, -24, 0, 6, tok(54, 35), 'mv2') + mvg(52, 0, 0, 6, tok(54, 35), 'mv2') + mvg(52, 24, 0, 6, tok(54, 35), 'mv2');
  var gST =
    bx(4, 8, 26, 58, 'paper', 'ink') +
    gK('da', 6, '<circle cx="17" cy="24" r="8" style="fill:var(--bad)"/>') + gK('db', 6, '<circle cx="17" cy="51" r="8" style="fill:var(--ok)"/>') +
    tx(40, 20, 'go()', TS) + ar(36, 30, 92, 30) + tx(40, 48, 'go()', TS) + ar(36, 58, 92, 58) +
    bx(96, 14, 60, 24, 'paper', 'bad', '정지') + bx(96, 42, 60, 24, 'paper', 'ok', '출발') +
    hlo(94, 12, 64, 28, 2, 0, 6) + hlo(94, 40, 64, 28, 2, 1, 6);
  var gSR =
    bx(4, 10, 96, 56, 'paper', 'c1') + tx(10, 44, '길찾기', TB) +
    rc(56, 26, 40, 28, 'surface', 'muted', ';stroke-dasharray:4 3') +
    '<g style="--ax:60px;--ay:-26px;animation:vza1a-gof-sw 6s ease-in-out infinite">' + bx(58, 28, 36, 24, 'c2-soft', 'c2', '최단') + '</g>' +
    '<g style="--ax:-60px;--ay:-14px;animation:vza1a-gof-sw 6s ease-in-out infinite">' + bx(118, 42, 36, 24, 'c4-soft', 'c4', '무료') + '</g>' +
    tx(136, 14, '교체', TS, 'middle');
  var gTM =
    bx(4, 2, 112, 20, 'paper', 'c1') + tx(10, 17, '1 물 끓이기') +
    bx(4, 25, 112, 20, 'accent-soft', 'accent', '', '', 1) +
    gK('ta', 6, tx(10, 40, '2 커피 타기')) + gK('tb', 6, tx(10, 40, '2 차 우리기'), 0) +
    bx(4, 48, 112, 20, 'paper', 'c1') + tx(10, 63, '3 컵에 따르기') +
    tx(122, 17, '상위', TS) + tx(122, 63, '상위', TS) +
    gK('ta', 6, tx(122, 40, '하위A', 'style="fill:var(--accent);font-size:13px;font-weight:700"')) +
    gK('tb', 6, tx(122, 40, '하위B', 'style="fill:var(--accent);font-size:13px;font-weight:700"'), 0);
  var gVI =
    cir(30, 52, 12, 'c2-soft', 'c2') + rc(68, 40, 24, 24, 'c4-soft', 'c4') +
    '<path d="M130 40 L143 64 L117 64 Z" style="fill:var(--paper);stroke:var(--c1);stroke-width:2"/>' +
    hlo(14, 36, 32, 32, 3, 0, 6) + hlo(64, 36, 32, 32, 3, 1, 6) + hlo(114, 36, 32, 32, 3, 2, 6) +
    '<g style="--sx:150px;animation:vza1a-gof-st 6s steps(3,end) infinite">' + bx(8, 2, 44, 20, 'accent-soft', 'accent', '방문자') + ar(30, 23, 30, 34, 'accent') + '</g>';

  V['GoF 디자인 패턴 (23개)'] = wrap(GS +
    sec(K('생성') + ' 5', row('c2 vz1a-gof', [
      gt('Abstract Factory', '관련 객체 <b>묶음</b> 한 번에 (가구 세트)', gAF, 0, '공장마다 같은 색 세트를 한 번에 만듦'),
      gt('Builder', '단계별 조립 (햄버거 쌓기)', gBU, 0, '빵 패티 채소 빵을 한 단계씩 쌓음'),
      gt('Factory Method', '=<b>Virtual Constructor</b> · 하위 클래스가 결정 (지점별 피자)', gFM, 0, '서울점과 부산점이 각자 다른 피자를 만듦'),
      gt('Prototype', '원본 <b>복제</b> (도장 찍기)', gPR, 0, '원본을 clone 해서 똑같은 복제본을 찍음'),
      gt('Singleton', '인스턴스 하나만', gSI, 1, '여러 요청이 모두 하나의 인스턴스로 감')
    ])) +
    sec(K('구조') + ' 7 · 암기 ABCDFFP', row('c2 vz1a-gof', [
      gt('Adapter', '호환 안 되는 인터페이스 연결', gAD, 0, '기존의 네모 모양을 어댑터가 사용자가 원하는 동그라미로 바꿈'),
      gt('Bridge', '구현과 추상 분리', gBR, 0, '추상 쪽과 구현 쪽을 다리로 잇고 어느 조합이든 바꿔 끼움'),
      gt('Composite', '트리 구조(부분-전체)', gCO, 0, '폴더 안의 폴더와 파일까지 호출이 내려감'),
      gt('Decorator', '기능 동적 추가', gDE, 0, '커피를 우유 시럽 층이 차례로 감쌈'),
      gt('Facade', '복잡한 서브시스템에 단순 창구', gFA, 0, '고객은 창구 하나에만 말하고 창구가 결제 배송 재고에 전달'),
      gt('Flyweight', '같은 부분 <b>공유</b> → 메모리 절약 (글자 모양)', gFL, 0, '글자 a 다섯 개가 a 모양 객체 하나를 같이 씀'),
      gt('Proxy', '대리자', gPX, 0, '고객의 요청을 대리가 대신 받아 실제 객체로 넘김')
    ])) +
    sec(K('행위') + ' 11', row('c2 vz1a-gof', [
      gt('Chain of Responsibility', '처리될 때까지 <b>다음 객체로</b> (민원 창구)', gCH, 0, '요청이 1번 2번을 넘겨 3번에서 처리됨'),
      gt('Command', '요청을 <b>객체로 포장</b> (주문서 → 실행·취소·기록)', gCM, 0, '손님 요청이 주문서로 쌓였다가 주방에서 실행됨'),
      gt('Interpreter', '문법 규칙을 클래스로 해석 (번역기)', gIN, 0, '1+2×3 문법 트리를 아래부터 계산해 7'),
      gt('Iterator', '구조 몰라도 <b>순서대로 접근</b> (채널 다음)', gIT, 0, '안을 몰라도 next 로 A부터 E까지 한 칸씩 이동'),
      gt('Mediator', '<b>중재자</b>가 통신 (관제탑)', gME, 0, 'A의 말이 중재자를 거쳐 D로 감'),
      gt('Memento', '이전 상태 복원 (Undo)', gMM, 0, '상태 3을 스냅샷에 저장, 7로 바뀐 뒤 3으로 복원'),
      gt('Observer', '상태 변화를 다른 객체에 알림', gOB, 1, '주제가 바뀌면 구독자 모두에게 알림이 감'),
      gt('State', '<b>상태에 따라</b> 행동 변화 (신호등)', gST, 0, '같은 go 요청이 빨강이면 정지 초록이면 출발'),
      gt('Strategy', '알고리즘 교체', gSR, 0, '길찾기에 최단 알고리즘을 빼고 무료 알고리즘을 끼움'),
      gt('Template Method', '상위 = 골격, 하위 = 세부', gTM, 0, '1과 3단계는 상위가 고정, 2단계만 하위가 채움'),
      gt('Visitor', '처리 기능 분리', gVI, 0, '방문자가 원 네모 세모를 차례로 방문하며 처리')
    ])) +
    '<div class="vz-meter"><span>생성 5</span><i style="--w:22%"></i><span>구조 7</span><i style="--w:30%"></i><span>행위 11</span><i style="--w:48%"></i></div>'
  );

  /* 15 ─ 인터페이스 요구사항 검증 */
  V['인터페이스 요구사항 검증'] = wrap(
    sec('내부 vs 외부 — 경계선 안이냐 밖이냐',
      asvg(340, 128, '같은 조직 안 연결은 내부, 경계 밖 기관과의 연결은 외부',
        '<rect x="6" y="20" width="214" height="80" rx="8" style="fill:var(--surface);stroke:var(--c1);stroke-width:2;stroke-dasharray:6 4"/>' +
        tx(14, 14, '같은 조직', TB) + tx(272, 14, '다른 기관', TB, 'middle') +
        srv(22, 36, 44, 48, 'c1') + srv(150, 36, 44, 48, 'c1') + srv(250, 36, 44, 48, 'c2') +
        ln(66, 60, 150, 60, 'style="stroke:var(--c1);stroke-width:3"') + ln(194, 60, 250, 60, 'style="stroke:var(--c2);stroke-width:3"') +
        mdot('rt', 70, 60, 76, 0, 0, 5, 'c1') + mdot('rt', 198, 60, 48, 0, 2.5, 5, 'c2') +
        tx(108, 120, '내부: 시스템·모듈 사이', TX, 'middle') + tx(272, 120, '외부: 연계', TX, 'middle')) +
      cap('내부 = 같은 조직 안 시스템·모듈 사이 · 외부 = 다른 기관·외부 시스템과 연계 (점선 = 조직 경계)')) +
    sec('인터페이스 요구사항 =', vs(box('기능적', '연계 기능, 송수신 데이터', 'c1'), box('비기능적', '성능, 보안, 제약', 'c2'), '+')) +
    sec('명세 항목', pills(['인터페이스 이름', '송신·수신 시스템', '연계 방식', '송수신 데이터', '처리 주기', '제약 사항'])) +
    sec('대상 식별',
      asvg(340, 92, '송신 시스템, 중계 서버, 수신 시스템',
        ln(70, 34, 143, 34) + '<path d="M135 28 L144 34 L135 40" ' + SI + '/>' +
        ln(195, 34, 268, 34) + '<path d="M260 28 L269 34 L260 40" ' + SI + '/>' +
        srv(20, 8, 50, 52, 'c1') + srv(145, 8, 50, 52, 'c4') + srv(270, 8, 50, 52, 'c2') +
        tx(45, 82, '송신 시스템', TX, 'middle') + tx(170, 82, '중계 서버', TX, 'middle') + tx(295, 82, '수신 시스템', TX, 'middle') +
        '<rect class="vza1a-dot vza1a-relay" x="66" y="28" width="12" height="12" rx="2" style="fill:var(--accent);--dx:92px;--ex:192px"/>') +
      cap('데이터(네모)가 송신 → 중계 서버 → 수신으로 건너감') +
      pills(['송수신 데이터: 표준 항목', '업무 데이터', '공통 코드'])) +
    sec('검증 절차', steps([['검토 계획|수립'], ['검토 및|오류 수정'], ['베이스라인|설정']], { label: '인터페이스 요구사항 검증 절차' })) +
    sec('검증 방법', pills(['요구사항 검토: ' + K('동료 검토') + ' · ' + K('워크스루') + ' · ' + K('인스펙션'), '프로토타이핑', '테스트 설계', 'CASE 도구'])) +
    sec('검증 항목 7', pills([K('완전성'), K('일관성'), K('명확성'), '기능성', '검증 가능성', '추적 가능성', '변경 용이성'])) +
    sec('인터페이스 설계서', row('c2', [box('송수신 흐름', '정적·동적 모형'), box('상세 기능 명세', '인터페이스별')])) +
    trap('워크스루 = 미리 배포 후 짧은 회의 / <b>인스펙션</b> = 작성자 외 전문가, 가장 공식적')
  );

  /* 16 ─ 인터페이스 · 미들웨어 */
  function topo(body) { return '<svg class="vz1a-topo vza1a-anim" viewBox="0 0 150 56" aria-hidden="true">' + body + '</svg>'; }
  var nd = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" ' + FP + '/>'; };
  V['인터페이스 · 미들웨어'] = wrap(
    sec('EAI 구축 유형 4', row('c2', [
      box(K('Point-to-Point'), topo('<line x1="20" y1="14" x2="130" y2="42" ' + SI + '/><line x1="20" y1="42" x2="130" y2="14" ' + SI + '/><line x1="20" y1="14" x2="130" y2="14" ' + SI + '/><line x1="20" y1="42" x2="130" y2="42" ' + SI + '/>' + nd(20, 14) + nd(20, 42) + nd(130, 14) + nd(130, 42) + mdot('rt', 20, 14, 110, 28, 0, 5) + mdot('rt', 20, 42, 110, 0, 2.5, 5, 'c4')) + '1:1 직접', 'c1'),
      box(K('Hub &amp; Spoke'), topo('<line x1="75" y1="28" x2="20" y2="10" ' + SI + '/><line x1="75" y1="28" x2="20" y2="46" ' + SI + '/><line x1="75" y1="28" x2="130" y2="10" ' + SI + '/><line x1="75" y1="28" x2="130" y2="46" ' + SI + '/>' + nd(20, 10) + nd(20, 46) + nd(130, 10) + nd(130, 46) + '<rect x="63" y="18" width="24" height="20" style="fill:var(--accent);stroke:var(--accent)"/>' + mdot('mv', 20, 10, 55, 18, 0, 5, 'c4') + mdot('mv', 75, 28, 55, 18, 2.5, 5, 'c4')) + '허브 중앙 · 허브 장애 = 전체 영향', 'c2'),
      box(K('Message Bus'), topo('<line x1="6" y1="28" x2="144" y2="28" style="stroke:var(--accent);stroke-width:5"/><line x1="30" y1="10" x2="30" y2="28" ' + SI + '/><line x1="75" y1="10" x2="75" y2="28" ' + SI + '/><line x1="120" y1="10" x2="120" y2="28" ' + SI + '/><line x1="52" y1="28" x2="52" y2="46" ' + SI + '/><line x1="98" y1="28" x2="98" y2="46" ' + SI + '/>' + nd(30, 10) + nd(75, 10) + nd(120, 10) + nd(52, 46) + nd(98, 46) + mdot('mv', 10, 28, 130, 0, 0, 5, 'c4')) + 'ESB 방식 · 버스 → 확장성 좋음', 'c3'),
      box(K('Hybrid'), topo('<line x1="40" y1="28" x2="110" y2="28" style="stroke:var(--accent);stroke-width:5"/>' +
        '<line x1="30" y1="28" x2="8" y2="10" ' + SI + '/><line x1="30" y1="28" x2="8" y2="46" ' + SI + '/><line x1="120" y1="28" x2="142" y2="10" ' + SI + '/><line x1="120" y1="28" x2="142" y2="46" ' + SI + '/>' +
        nd(8, 10) + nd(8, 46) + nd(142, 10) + nd(142, 46) +
        '<rect x="20" y="19" width="20" height="18" style="fill:var(--c2);stroke:var(--c2)"/><rect x="110" y="19" width="20" height="18" style="fill:var(--c2);stroke:var(--c2)"/>' +
        mdot('mv', 8, 10, 22, 18, 0, 6, 'c4') + mdot('mv', 40, 28, 70, 0, 1.5, 6, 'c4') + mdot('mv', 120, 28, 22, 18, 3, 6, 'c4')) +
        '그룹 안은 Hub &amp; Spoke, 그룹 사이는 Message Bus', 'c4')
    ])) +
    sec('ESB',
      asvg(340, 90, '앱들이 하나의 공유 버스에 꽂혀 버스로 주고받음',
        rc(8, 36, 324, 18, 'accent-soft', 'accent') + tx(170, 50, 'ESB 버스', TB, 'middle') +
        [24, 256].map(function (x, i) { return ln(x + 30, 26, x + 30, 36) + bx(x, 4, 60, 22, 'paper', 'ink', '앱 ' + 'AC'.charAt(i)); }).join('') +
        tW('sw', 0, -9, 6, ln(170, 26, 170, 36, 'style="stroke:var(--c4);stroke-width:2"') + bx(140, 4, 60, 22, 'c4-soft', 'c4', '앱 B')) +
        [82, 198].map(function (x, i) { return ln(x + 30, 54, x + 30, 66) + bx(x, 66, 60, 22, 'paper', 'ink', '앱 ' + 'DE'.charAt(i)); }).join('') +
        tM('mv', 250, 0, 0, 6, dt(42, 45, 5, 'c4'))) +
      cap('모든 앱이 가운데 버스 하나에 꽂힘(<b>버스 중심</b>) · 앱 B 가 빠졌다 다시 꽂혀도 다른 앱은 그대로(<b>느슨한 결합</b>)') +
      pills(['애플리케이션 간 표준 기반 통합', '버스 중심', '느슨한 결합'])) +
    sec('미들웨어 종류', row('c3', [
      tt('DB 미들웨어', '앱과 DB 연결 · ODBC',
        bx(4, 24, 34, 24, 'paper', 'ink', '앱') + ln(38, 36, 56, 36) + bx(56, 22, 48, 28, 'accent-soft', 'accent', 'ODBC') + ln(104, 36, 118, 36) +
        cyl(118, 14, 38, 44, 'c2') + tx(137, 46, 'DB', TB, 'middle') + tM('rt', 88, 0, 0, 5, dt(42, 36, 5)),
        '', '앱의 요청이 ODBC 를 거쳐 DB 로 갔다가 돌아옴'),
      tt('RPC', '원격 프로시저 호출',
        bx(4, 24, 40, 24, 'paper', 'ink', 'A') + ln(44, 36, 112, 36, SD) + tx(78, 26, 'f( )', TB, 'middle') +
        srv(112, 6, 44, 44, 'c2') + tx(134, 66, '원격', TM, 'middle') +
        tM('rt', 62, 0, 0, 5, dt(48, 36, 5)),
        'hl', '내 프로그램이 멀리 있는 서버의 함수를 부르고 결과를 받음'),
      tt('MOM', '메시지 기반, <b>비동기</b>',
        bx(4, 24, 38, 24, 'paper', 'ink', '송신') + ln(42, 36, 56, 36) + rc(56, 24, 48, 24, 'paper', 'c4') +
        ln(72, 24, 72, 48, 'style="stroke:var(--c4);stroke-width:2"') + ln(88, 24, 88, 48, 'style="stroke:var(--c4);stroke-width:2"') + tx(80, 18, '큐', TM, 'middle') +
        [0, 1, 2].map(function (i) { return tA(3, i, 6, '<rect x="' + (59 + i * 16) + '" y="28" width="10" height="16" rx="2" style="fill:var(--c4)"/>'); }).join('') +
        ln(104, 36, 118, 36) + bx(118, 24, 38, 24, 'paper', 'ink', '수신') + tx(80, 64, '안 기다림', TM, 'middle') +
        tM('mv', 30, 0, 0, 2, dt(30, 36, 4, 'c4')) + tM('mv', 30, 0, 4, 6, dt(100, 36, 4, 'c4')),
        'hl', '송신은 메시지를 큐에 넣고 바로 다음 일, 수신은 나중에 꺼냄'),
      tt('TP-Monitor', '트랜잭션 처리 감시 · 은행·항공',
        [6, 28, 50].map(function (y) { return rc(4, y, 26, 14, 'paper', 'ink') + ln(30, y + 7, 56, 35, 'style="stroke:var(--line);stroke-width:2"'); }).join('') +
        bx(56, 20, 48, 30, 'accent-soft', 'accent', 'TP') + ln(104, 35, 120, 35) + cyl(120, 14, 36, 42, 'c2') +
        tM('mv', 26, 22, 0, 6, dt(30, 13, 4, 'c4')) + tM('mv', 26, 0, 1, 6, dt(30, 35, 4, 'c4')) + tM('mv', 26, -22, 2, 6, dt(30, 57, 4, 'c4')) +
        tO(3, 2, 6, ckm(132, 34)),
        'hl', '여러 단말의 거래가 TP 모니터를 거쳐 하나씩 처리됨'),
      tt('ORB', '객체 간 원격 호출 중개 · CORBA',
        cir(20, 35, 15, 'paper', 'c1') + tx(20, 40, 'A', TB, 'middle') + cir(140, 35, 15, 'c2-soft', 'c2') + tx(140, 40, 'B', TB, 'middle') +
        ln(35, 35, 50, 35) + ln(110, 35, 125, 35) + bx(50, 25, 60, 20, 'paper', 'c4', 'ORB') + tx(80, 64, '중개', TM, 'middle') +
        tM('hop', 60, 0, 0, 6, dt(20, 18, 5), ';--ex:120px;--ey:0px') + ln(20, 18, 140, 18, 'style="stroke:var(--line);stroke-width:2;stroke-dasharray:3 4"'),
        '', '객체 A 의 호출을 ORB 가 받아 다른 곳의 객체 B 에 전달'),
      tt('WAS', '동적 웹 콘텐츠 · Tomcat, WebLogic',
        rc(4, 8, 66, 54, 'paper', 'ink') + '<rect x="5" y="9" width="64" height="9" style="fill:var(--surface)"/>' +
        tK('ta', 6, [26, 36, 46].map(function (y, i) { return '<rect x="12" y="' + y + '" width="' + [46, 34, 40][i] + '" height="5" style="fill:var(--line)"/>'; }).join('')) +
        tK('tb', 6, [0, 1, 2].map(function (i) { return '<rect x="' + (14 + i * 16) + '" y="' + (54 - [12, 24, 18][i]) + '" width="10" height="' + [12, 24, 18][i] + '" style="fill:var(--accent)"/>'; }).join(''), ';opacity:0') +
        ln(70, 35, 112, 35, SD) + srv(112, 6, 44, 44, 'c2') + tx(134, 66, 'WAS', TB, 'middle') +
        tM('rt', 40, 0, 0, 3, dt(72, 35, 5)),
        'hl', '요청마다 WAS 가 화면 내용을 새로 만들어 브라우저에 보냄')
    ])) +
    sec('인터페이스 보안 (영역별)',
      asvg(340, 112, '데이터가 네트워크, 애플리케이션, DB 영역을 지날 때마다 자물쇠가 채워짐',
        [['NET', 'IPSec · SSL · S-HTTP'], ['APP', '시큐어 코딩'], ['DB', '암호화']].map(function (r, i) {
          var y = 4 + i * 36;
          return rc(8, y, 324, 32, 'surface', 'line') + tx(18, y + 21, r[0], TB) + tx(326, y + 21, r[1], TM, 'end') +
            tA(3, i, 7, lk(112, y + 7));
        }).join('') +
        tM('mv', 0, 72, 0, 7, rc(64, 12, 30, 16, 'accent-soft', 'accent') + '<path d="M64 12 L79 21 L94 12" style="fill:none;stroke:var(--accent);stroke-width:2"/>')) +
      cap('데이터(봉투)가 위에서 아래로 내려가며 영역마다 자물쇠가 채워짐 (NET → APP → DB)') +
      stack([
      layer('NET', '네트워크: IPSec · SSL · S-HTTP'),
      layer('APP', '애플리케이션: 시큐어 코딩'),
      layer('DB', 'DB: 암호화')
    ]))
  );

  /* 17 ─ 인터페이스 송수신 · 명세화 */
  V['인터페이스 송수신 · 명세화'] = wrap(
    sec('연계 방식', vs(
      mt(K('직접') + ' 연계', pills(['DB Link', 'DB Connection', 'API/Open API', 'JDBC', '화면 링크']) + '<span>+ 구현 단순·빠름</span><span>- 결합도 높음, 보안 약함</span>',
        srv(8, 8, 36, 44, 'c1') + srv(116, 8, 36, 44, 'c1') + ln(44, 30, 116, 30, 'style="stroke:var(--c1);stroke-width:4"') +
        mvg(64, 0, 0, 3, dt(48, 30, 5)), 'c1'),
      mt(K('간접') + ' 연계', pills(['연계 솔루션 <b>EAI</b>', '<b>ESB</b>', '소켓', '웹 서비스']) + '<span>+ 이기종 통합, 변경 유연</span><span>- 구성 복잡, 성능 저하 가능</span>',
        srv(4, 8, 32, 44, 'c2') + srv(124, 8, 32, 44, 'c2') + rc(56, 16, 48, 28, 'c2-soft', 'c2') + tx(80, 35, 'EAI', TB, 'middle') +
        ln(36, 30, 56, 30, SI) + ln(104, 30, 124, 30, SI) +
        mvg(16, 0, 0, 6, dt(40, 30, 5)) + mvg(16, 0, 3, 6, dt(108, 30, 5)), 'c2'))) +
    sec('송수신 방식 ① 언제 보내나 — 실시간 vs 배치',
      asvg(340, 162, '실시간과 배치 전송 시점',
        tx(8, 16, '실시간', TB) + tx(62, 16, '발생 즉시 보냄', TM) +
        ln(20, 62, 318, 62) + '<path d="M310 56 L319 62 L310 68" ' + SI + '/>' + tx(330, 80, '시간 →', TM, 'end') +
        [70, 130, 190, 250].map(function (x, i) {
          return g('vza1a-s' + (i + 1), ln(x, 56, x, 30, 'style="stroke:var(--c3);stroke-width:3"') +
            '<path d="M' + (x - 6) + ' 38 L' + x + ' 28 L' + (x + 6) + ' 38" style="stroke:var(--c3);stroke-width:3;fill:none"/>' +
            '<circle cx="' + x + '" cy="62" r="6" style="fill:var(--c3)"/>');
        }).join('') +
        tx(8, 98, '배치', TB) + tx(48, 98, '모아서 정해진 주기에 보냄', TM) +
        ln(20, 142, 318, 142) + '<path d="M310 136 L319 142 L310 148" ' + SI + '/>' + tx(330, 160, '시간 →', TM, 'end') +
        ln(250, 108, 250, 150, SD) + tx(258, 124, '주기', TM) +
        [70, 130, 190].map(function (x, i) { return g('vza1a-s' + (i + 1), '<circle cx="' + x + '" cy="142" r="6" style="fill:var(--c4)"/>'); }).join('') +
        g('vza1a-s4', ln(250, 136, 250, 110, 'style="stroke:var(--c4);stroke-width:5"') +
          '<path d="M241 120 L250 106 L259 120" style="stroke:var(--c4);stroke-width:4;fill:none"/>')) +
      cap('점 = 데이터 발생, 위 화살표 = 전송. 실시간은 하나씩 바로, 배치는 주기에 한꺼번에')) +
    sec('송수신 방식 ② 응답을 기다리나 — 동기 vs 비동기',
      asvg(340, 146, '동기와 비동기 처리 순서',
        tx(8, 16, '동기', TB) + tx(44, 16, '응답 올 때까지 기다림', TM) +
        g('vza1a-s1', rc(8, 26, 60, 28, 'accent-soft', 'accent') + tx(38, 45, '요청', TX, 'middle')) +
        g('vza1a-s2', rc(72, 26, 122, 28, 'bad-soft', 'bad', ';stroke-dasharray:5 4') + tx(133, 45, '기다림', TX, 'middle')) +
        g('vza1a-s3', ln(198, 20, 198, 60, 'style="stroke:var(--ink);stroke-width:2"') + tx(198, 76, '응답', TM, 'middle') +
          rc(204, 26, 110, 28, 'ok-soft', 'ok') + tx(259, 45, '다음 처리', TX, 'middle')) +
        tx(8, 98, '비동기', TB) + tx(58, 98, '안 기다리고 다음 처리', TM) +
        g('vza1a-s1', rc(8, 108, 60, 28, 'accent-soft', 'accent') + tx(38, 127, '요청', TX, 'middle')) +
        g('vza1a-s2', rc(72, 108, 110, 28, 'ok-soft', 'ok') + tx(127, 127, '다음 처리', TX, 'middle')) +
        g('vza1a-s3', ln(198, 102, 198, 142, 'style="stroke:var(--ink);stroke-width:2"') + tx(206, 127, '응답', TM)) +
        tx(332, 76, '시간 →', TM, 'end')) +
      cap('같은 시점에 응답이 와도 비동기는 그 전에 이미 다음 처리를 함')) +
    sec('데이터 명세화 — 항목마다', pills(['이름', '타입', '길이', '필수 여부', '코드값'])) +
    sec('전문 구성 — 앞에서 뒤로 헤더 · 데이터 · 테일',
      asvg(340, 70, '전문은 헤더, 데이터, 테일 순서',
        g('vza1a-s1', rc(8, 8, 96, 44, 'c2-soft', 'c2') + tx(56, 28, '헤더', TB, 'middle') + tx(56, 45, '공통부', TM, 'middle')) +
        g('vza1a-s2', rc(104, 8, 132, 44, 'paper', 'ink') + tx(170, 28, '데이터', TB, 'middle') + tx(170, 45, '개별부', TM, 'middle')) +
        g('vza1a-s3', rc(236, 8, 96, 44, 'c4-soft', 'c4') + tx(284, 28, '테일', TB, 'middle') + tx(284, 45, '종료부', TM, 'middle')) +
        ar(20, 62, 320, 62, 'muted')) +
      cap(K('헤더') + '(공통부) → ' + K('데이터') + '(개별부) → ' + K('테일') + '(종료부) 순서로 붙음')) +
    sec('오류 처리방안 명세화',
      '<div class="vz-cap">오류 유형</div>' + pills(['연결 실패', '송신 실패', '데이터 형식·값 오류', '수신 처리 실패']) +
      steps([['오류 코드·', '메시지 정의', 'bad'], ['처리', '재전송 · 롤백|오류 로그 기록|관리자 알림', 'ok']], { per: 2, label: '오류 코드 정의 후 처리' })) +
    trap('DB Link·API·JDBC = <b>직접</b> / EAI·ESB·소켓·웹 서비스 = <b>간접</b>')
  );

  /* 18 ─ 소프트웨어 생명주기 모델 */
  V['소프트웨어 생명주기 모델'] = wrap(
    sec('모델 4', row('c2', [
      tt(K('폭포수'), '가장 오래된 고전 · 순차 진행 · 되돌아가기 어려움 · 산출물 명확',
        [0, 1, 2, 3].map(function (i) { return rc(6 + i * 36, 6 + i * 16, 40, 12, 'paper', 'c1') + (i < 3 ? ar(40 + i * 36, 18 + i * 16, 40 + i * 36, 22 + i * 16 + 4, 'c1') : ''); }).join('') +
        tM('mv', 108, 48, 0, 5, dt(26, 12, 5)),
        'c1', '점이 계단을 따라 아래로만 내려감'),
      tt(K('프로토타입'), '견본(시제품)으로 고객 요구 확인 · 요구 불명확할 때',
        rc(8, 12, 54, 42, 'paper', 'c2') + '<rect x="16" y="20" width="38" height="8" style="fill:var(--c2-soft)"/><rect x="16" y="34" width="24" height="12" rx="3" style="fill:var(--c2)"/>' +
        tx(35, 68, '견본', TM, 'middle') + ln(62, 33, 112, 33, SD) +
        cir(132, 20, 9) + '<path d="M116 54 Q132 30 148 54 Z" ' + FP + '/>' + tx(132, 68, '고객', TM, 'middle') +
        tM('rt', 46, 0, 0, 5, dt(66, 33, 5)) + tA(2, 1, 5, ckm(140, 6)),
        'c2', '견본을 고객에게 보여 주고 확인을 받음'),
      tt(K('나선형') + '(Spiral)', 'Boehm · 반복 · <b>위험 분석</b> 중점 · 대규모 시스템',
        '<path d="M60 35 a5 5 0 0 1 10 0 a11 11 0 0 1 -22 0 a18 18 0 0 1 36 0 a25 25 0 0 1 -50 0 a31 31 0 0 1 62 0" style="stroke:var(--c3);stroke-width:2;fill:none"/>' +
        '<g transform="translate(65,35)"><g style="animation:vza1a-t-spin 5s linear infinite"><circle cx="24" cy="0" r="5" style="fill:var(--accent)"/></g></g>' +
        tK('blk', 2.5, '<path d="M130 14 L148 46 L112 46 Z" style="fill:var(--bad-soft);stroke:var(--bad);stroke-width:2"/>' + tx(130, 42, '!', TB, 'middle')) + tx(130, 64, '위험', TM, 'middle'),
        'c3', '한 바퀴씩 돌 때마다 위험을 먼저 따짐'),
      tt('반복적', '일부분씩 반복 개발 (증분형, 진화형)',
        [0, 1, 2].map(function (i) { return tA(3, i, 6, bx(12 + i * 46, 24, 44, 30, i === 2 ? 'c4-soft' : 'paper', 'c4', String(i + 1))); }).join('') +
        '<path d="M30 20 Q80 -4 130 20" style="fill:none;stroke:var(--c4);stroke-width:2;stroke-dasharray:4 3"/>' + '<path d="M122 14 L131 21 L120 24" style="fill:none;stroke:var(--c4);stroke-width:2"/>',
        'c4', '조각 1, 2, 3 이 한 번씩 더해짐')
    ])) +
    sec('폭포수 순서 (한 방향, 아래로만 흐름)',
      asvg(340, 202, '폭포수 7단계 계단',
        ['타당성 검토', '계획', '요구분석', '설계', '구현', '시험', '유지보수'].map(function (t, i) {
          var x = 8 + i * 38, y = 4 + i * 28;
          return rc(x, y, 96, 24, 'paper', 'c1') + hlr(x, y, 96, 24, 7, i, 7) + tx(x + 48, y + 17, (i + 1) + ' ' + t, TB, 'middle') +
            (i < 6 ? ar(x + 102, y + 12, x + 102, y + 27, 'c1') : '');
        }).join('')) +
      cap('강조가 1 → 7 로 계단을 내려감. 거꾸로 올라가는 화살표 없음 = 되돌아가기 어려움')) +
    sec('나선형 4단계 (돌고 또 돎)',
      asvg(340, 206, '나선형 모델 4 단계를 시계 방향으로 반복',
        [['M170 100 L100 100 A70 70 0 0 1 170 30 Z', 'c1'], ['M170 100 L170 30 A70 70 0 0 1 240 100 Z', 'bad'], ['M170 100 L240 100 A70 70 0 0 1 170 170 Z', 'c3'], ['M170 100 L170 170 A70 70 0 0 1 100 100 Z', 'c4']].map(function (q, i) {
          return '<path d="' + q[0] + '" style="fill:var(--paper);stroke:var(--' + q[1] + ');stroke-width:2"/>' +
            '<path d="' + q[0] + '" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:3;' + hlS(4, i, 6) + '"/>';
        }).join('') +
        '<path class="vza1a-draw" pathLength="1" d="M170 100 a8 8 0 0 1 16 0 a16 16 0 0 1 -32 0 a28 28 0 0 1 56 0 a40 40 0 0 1 -80 0 a52 52 0 0 1 104 0" style="stroke:var(--ink);stroke-width:2;fill:none"/>' +
        spinG(170, 100, '<circle cx="-70" cy="0" r="7" style="fill:var(--accent)"/>', 6) +
        tx(8, 20, '1 계획 및 정의', TB) + tx(332, 20, '2 위험 분석', TB, 'end') + tx(332, 196, '3 공학적 개발', TB, 'end') + tx(8, 196, '4 고객 평가', TB)) +
      cap(K('계획 및 정의') + ' → ' + K('위험 분석') + ' → ' + K('공학적 개발') + ' → ' + K('고객 평가') + ' → 다시 1로 반복 (돌수록 나선이 커짐)'))
  );

  /* 19 ─ 프로세스 성숙도 · 방법론 */
  V['프로세스 성숙도 · 방법론'] = wrap(
    sec('CMMI 5단계 — 아래에서 위로 올라감',
      lad([['1', '초기'], ['2', '관리'], ['3', '정의'], ['4', '정량적 관리'], ['5', '최적화']], 'CMMI 1 초기에서 5 최적화까지')) +
    sec('SPICE (ISO/IEC 15504) 6단계 0~5',
      lad([['0', '불완전'], ['1', '수행'], ['2', '관리'], ['3', '확립'], ['4', '예측'], ['5', '최적화']], 'SPICE 0 불완전에서 5 최적화까지')) +
    sec('방법론', row('c3', [
      tt('구조적', 'DFD 자료 흐름도 중심',
        ar(6, 35, 52, 35) + cir(80, 35, 24) + tx(80, 40, '처리', TX, 'middle') + ar(104, 35, 130, 35) + ln(134, 22, 156, 22) + ln(134, 48, 156, 48) +
        tM('mv', 134, 0, 0, 5, dt(8, 35, 5)),
        '', '자료가 처리(원)를 지나 저장소로 흘러감'),
      tt('정보공학', '데이터 중심, ERD',
        bx(4, 22, 44, 26, 'paper', 'ink', '학생') + bx(112, 22, 44, 26, 'paper', 'ink', '강의') + ln(48, 35, 58, 35) + ln(102, 35, 112, 35) +
        '<path d="M80 18 L102 35 L80 52 L58 35 Z" ' + FP + '/>' + tx(80, 40, '수강', TX, 'middle') +
        tO(2, 0, 6, rc(4, 22, 44, 26, 'accent-soft', 'accent') + tx(26, 40, '학생', TB, 'middle')) +
        tO(2, 1, 6, rc(112, 22, 44, 26, 'accent-soft', 'accent') + tx(134, 40, '강의', TB, 'middle')),
        '', '개체(네모)와 관계(마름모)로 데이터부터 그림'),
      tt('객체지향', '객체 단위 · 재사용',
        cir(26, 35, 20, 'paper', 'c2') + tx(26, 40, '객체', TX, 'middle') + cir(134, 35, 20, 'paper', 'c2') + tx(134, 40, '객체', TX, 'middle') + ln(46, 35, 114, 35, SD) +
        tM('rt', 60, 0, 0, 5, dt(50, 35, 5)),
        '', '객체끼리 메시지를 주고받음'),
      tt('CBD', '컴포넌트 기반',
        rc(6, 22, 44, 26, 'paper', 'ink') + rc(110, 22, 44, 26, 'paper', 'ink') + rc(50, 30, 6, 10, 'paper', 'ink') + rc(104, 30, 6, 10, 'paper', 'ink') +
        tW('in', 0, -24, 6, bx(58, 22, 44, 26, 'accent-soft', 'accent', '부품')),
        '', '부품 컴포넌트가 빈자리에 끼워짐'),
      tt('애자일', '변화 대응 · 반복',
        '<circle cx="80" cy="35" r="24" style="fill:none;stroke:var(--line);stroke-width:3"/>' + '<path d="M98 16 L104 22 L96 26" style="fill:none;stroke:var(--ink);stroke-width:2"/>' +
        '<g transform="translate(80,35)"><g style="animation:vza1a-t-spin 4s linear infinite"><circle cx="24" cy="0" r="6" style="fill:var(--accent)"/></g></g>' + tx(80, 40, '반복', TX, 'middle'),
        '', '짧은 주기를 계속 돎'),
      tt('제품 계열', '제품군 공통 기능 정의 · 임베디드 SW',
        bx(10, 48, 140, 18, 'c2-soft', 'c2', '공통') +
        [0, 1, 2].map(function (i) { return tA(3, i, 6, rc(14 + i * 46, 8 + i * 6, 40, 38 - i * 6, ['paper', 'accent-soft', 'c4-soft'][i], ['ink', 'accent', 'c4'][i])); }).join(''),
        '', '공통 기능 위에 서로 다른 제품이 하나씩 올라감')
    ])) +
    sec('테일러링 — 표준 방법론을 프로젝트에 맞게 수정', vs(box('내부 기준', '목표 · 요구사항 · 구성원 능력', 'c1'), box('외부 기준', '법적 제약 · 표준 품질', 'c2'))) +
    sec('프레임워크', pills(['Spring (Java)', '<b>전자정부 프레임워크</b> (한국 공공)', '.NET']))
  );

  /* 20 ─ 비용 산정 기법 */
  V['비용 산정 기법'] = wrap(
    sec('두 방향', vs(
      mt('하향식', '전문가 감정 · <b>델파이</b>(전문가 + 조정자)',
        g('vza1a-s1', rc(30, 2, 100, 18, 'accent-soft', 'c1') + tx(80, 16, '전체', TB, 'middle')) +
        g('vza1a-s2', ar(50, 22, 26, 38) + ar(80, 22, 80, 38) + ar(110, 22, 134, 38)) +
        g('vza1a-s3', rc(6, 40, 40, 16, 'paper', 'c1') + rc(60, 40, 40, 16, 'paper', 'c1') + rc(114, 40, 40, 16, 'paper', 'c1')), 'c1'),
      mt('상향식', 'LOC · 단계별 인원수(Effort per Task)',
        g('vza1a-s1', rc(6, 40, 40, 16, 'paper', 'c2') + rc(60, 40, 40, 16, 'paper', 'c2') + rc(114, 40, 40, 16, 'paper', 'c2')) +
        g('vza1a-s2', ar(26, 38, 50, 22) + ar(80, 38, 80, 22) + ar(134, 38, 110, 22)) +
        g('vza1a-s3', rc(30, 2, 100, 18, 'c2-soft', 'c2') + tx(80, 16, '합계', TB, 'middle')), 'c2'))) +
    sec(K('LOC') + ' 예측치', '<div class="vz1a-f">' + K('(낙관치 + 4×기대치 + 비관치) / 6') + '</div>' +
      wts('낙관', '기대', '비관', '예측치') + cap('기대치는 네 칸(4배), 낙관치·비관치는 한 칸씩 → 여섯 칸을 6으로 나눔')) +
    sec('계산 사슬 — 노력을 먼저 구한 뒤 기간·비용',
      steps([['노력(인월)', 'LOC ÷ 1인 월평균 생산 라인', 'c1'], ['개발 기간', '노력 ÷ 투입 인원', 'c2'], ['개발 비용', '노력 × 단위 비용', 'c3']], { per: 1, label: '노력, 개발 기간, 개발 비용 계산 순서' })) +
    sec('예제', '<pre class="vz1a-pre"><code>50,000 라인, 개발자 10명, 1인 월 200라인</code></pre>' +
      asvg(340, 156, '250 인월을 10명이 나누면 25개월',
        tx(170, 16, '노력 = 50,000 / 200 = 250 인월', TB, 'middle') +
        '<rect class="vza1a-fill" x="48" y="26" width="275" height="90" style="fill:var(--accent-soft)"/>' +
        (function () {
          var s = '', i;
          for (i = 1; i < 25; i++) s += ln(48 + i * 11, 26, 48 + i * 11, 116, 'style="stroke:var(--line);stroke-width:1"');
          for (i = 1; i < 10; i++) s += ln(48, 26 + i * 9, 323, 26 + i * 9, 'style="stroke:var(--line);stroke-width:1"');
          return s;
        })() +
        '<rect x="48" y="26" width="275" height="90" style="fill:none;stroke:var(--accent);stroke-width:2"/>' +
        tx(42, 75, '10명', TB, 'end') +
        tx(185, 134, '기간 = 250 / 10 = 25 개월', TB, 'middle') + tx(185, 151, '한 칸 = 1인월 · 가로 25칸 = 25개월', TM, 'middle')) +
      cap('250칸(인월)을 10명이 한 줄씩 나눠 채우면 가로로 25개월'))
  );

  /* 21 ─ 수학적 산정 모델 */
  V['수학적 산정 모델'] = wrap(
    sec(K('COCOMO') + ' — Boehm · <b>LOC 기반</b>',
      asvg(340, 150, 'COCOMO 세 유형의 규모(라인 수) 막대',
        [['조직형 Organic', '5만 라인 이하', 45, 'c1'], ['반분리형 Semi-detached', '30만 라인 이하', 270, 'c2'], ['내장형 Embedded', '30만 라인 이상', 300, 'c4']].map(function (r, i) {
          var y = 4 + i * 48;
          return tx(8, y + 14, r[0], TB) + tx(332, y + 14, r[1], TM, 'end') +
            '<rect x="8" y="' + (y + 22) + '" width="324" height="14" rx="4" style="fill:var(--surface);stroke:var(--line);stroke-width:1"/>' +
            '<rect class="vza1a-fill" x="8" y="' + (y + 22) + '" width="' + r[2] + '" height="14" rx="4" style="fill:var(--' + r[3] + ')"/>' +
            (i === 2 ? ar(310, y + 29, 334, y + 29, 'c4', 3) : '');
        }).join('')) +
      cap('막대 길이 = 규모(LOC). 조직형 5만 이하 &lt; 반분리형 30만 이하 &lt; 내장형 30만 이상(화살표 = 그 이상)') +
      row('c3', [box('Basic', '규모(LOC)·개발 유형만'), box('Intermediate', '+ 15개 비용 요인'), box('Detailed', '+ 개발 단계별 적용')])) +
    sec(K('Putnam') + ' — 생명주기 전 과정 노력 분포',
      '<svg class="vz-svg vza1a-anim" viewBox="0 0 320 120" role="img" aria-label="Rayleigh-Norden 곡선">' +
      '<line x1="20" y1="96" x2="310" y2="96" ' + SI + '/><line x1="20" y1="96" x2="20" y2="8" ' + SI + '/>' +
      '<path class="vza1a-draw" pathLength="1" d="M20 96 C 60 10, 110 10, 150 40 S 250 92, 305 94" style="stroke:var(--accent);stroke-width:3;fill:none"/>' +
      '<text x="165" y="30" ' + TX + '>Rayleigh-Norden 곡선</text>' +
      '<text x="250" y="114" ' + TM + '>시간</text><text x="26" y="20" ' + TM + '>노력</text>' +
      '</svg>' + cap('시간을 따라 그려지는 곡선 = 생명주기 전 과정의 노력 분포') +
      row('c2', [box('곡선', 'Rayleigh-Norden'), box('자동화 도구', '<b>SLIM</b>', 'hl')])) +
    sec(K('FP') + ' (기능 점수) — Albrecht', row('c2', [box('계산', '기능 수 × 가중치'), box('자동화 도구', '<b>ESTIMACS</b>', 'hl')])) +
    trap('SLIM = Putnam, ESTIMACS = FP. 서로 바꿔 냄')
  );

  /* 22 ─ 일정 관리 */
  V['일정 관리'] = wrap(
    sec(K('PERT') + ' — 불확실한 작업 기간 추정',
      pills(['낙관치', '중간치', '비관치']) +
      '<div class="vz1a-f">예상 시간 = (낙관 + 4×중간 + 비관) / 6</div>' +
      wts('낙관', '중간', '비관', '예상 시간')) +
    sec(K('CPM') + ' (임계 경로)',
      '<svg class="vz-svg vza1a-anim" viewBox="0 0 320 130" role="img" aria-label="임계 경로 그림">' +
      '<path d="M40 65 L140 25 L280 65" style="stroke:var(--bad-soft);stroke-width:4;fill:none"/>' +
      '<path class="vza1a-draw" pathLength="1" d="M40 65 L140 25 L280 65" style="stroke:var(--bad);stroke-width:4;fill:none"/>' +
      '<line x1="40" y1="65" x2="160" y2="105" ' + SI + '/><line x1="160" y1="105" x2="280" y2="65" ' + SI + '/>' +
      '<circle cx="40" cy="65" r="16" ' + FP + '/><circle cx="140" cy="25" r="16" ' + FP + '/><circle cx="160" cy="105" r="16" ' + FP + '/><circle cx="280" cy="65" r="16" ' + FP + '/>' +
      '<text x="40" y="70" text-anchor="middle" ' + TX + '>시작</text><text x="280" y="70" text-anchor="middle" ' + TX + '>끝</text>' +
      '<text x="210" y="28" style="fill:var(--bad);font-size:13px;font-weight:700">가장 긴 경로</text>' +
      '</svg>' + cap('빨간 선이 시작 → 끝으로 그려짐 = 가장 긴 경로가 끝나야 프로젝트가 끝남') +
      row('c2', [box('구성', '노드(작업) + 간선 → 네트워크'), box('임계 경로', '<b>가장 긴 경로</b> = 프로젝트 최소 기간', 'bad')])) +
    sec(K('간트 차트') + ' — 막대 시간선 차트',
      '<svg class="vz-svg vza1a-anim" viewBox="0 0 320 106" role="img" aria-label="간트 차트">' +
      '<rect x="20" y="8" width="110" height="18" rx="3" style="fill:var(--c1)"/>' +
      '<rect x="100" y="36" width="130" height="18" rx="3" style="fill:var(--c2)"/>' +
      '<rect x="200" y="64" width="100" height="18" rx="3" style="fill:var(--c3)"/>' +
      '<rect class="vza1a-cover" x="18" y="4" width="290" height="82" style="fill:var(--surface)"/>' +
      '<line x1="20" y1="90" x2="306" y2="90" ' + SI + '/><path d="M298 84 L307 90 L298 96" ' + SI + '/>' +
      '<text x="306" y="105" text-anchor="end" ' + TM + '>시간 →</text>' +
      '</svg>' + cap('시간이 흐르는 대로 막대가 드러남 — 막대 사이 선(관계)은 없음') +
      row('c2', [box('표시', '막대로 작업 일정', 'ok'), box('약점', '작업 간 관계 표현 약함', 'bad')])) +
    sec('프로젝트 관리 3대 요소 (3P)', row('c3', [box('People'), box('Problem'), box('Process')])) +
    sec('위험 관리',
      steps([['위험 식별'], ['분석·평가'], ['관리 계획'], ['감시·조치']], { label: '위험 관리 4단계' }) +
      '<div class="vz-cap">대응</div>' + row('c2', [
        tt('회피', '원인 제거·계획 변경',
          ln(6, 54, 154, 54, 'style="stroke:var(--line);stroke-width:3"') + RK +
          '<path d="M20 54 L54 30 H106 L140 54" style="fill:none;stroke:var(--ok);stroke-width:2;stroke-dasharray:5 4"/>' +
          '<g class="vza1a-t-dot" style="animation:vza1a-t-det 6s ease-in-out infinite"><circle cx="20" cy="54" r="6" style="fill:var(--accent)"/></g>',
          '', '길 위 위험(바위)을 돌아가는 새 길로 계획을 바꿈'),
        tt('전가', '보험 등 제3자로 넘김',
          bx(4, 22, 44, 28, 'paper', 'ink', '나') + bx(108, 22, 48, 28, 'c2-soft', 'c2', '보험') + ln(48, 36, 108, 36, SD) +
          tM('mv', 70, 0, 0, 5, '<path d="M40 30 L48 16 L56 30 Z" style="fill:var(--bad-soft);stroke:var(--bad);stroke-width:2"/>'),
          '', '위험 덩어리가 나에게서 보험사로 넘어감'),
        tt('완화', '확률·영향 줄임',
          ln(6, 54, 154, 54, 'style="stroke:var(--line);stroke-width:3"') +
          '<g style="transform-box:fill-box;transform-origin:50% 100%;animation:vza1a-t-shr 6s ease-in-out infinite">' + RK + '</g>' +
          tM('mv', 130, 0, 1.5, 6, dt(14, 46, 6)),
          '', '바위가 작아져서 지나갈 때 덜 부딪힘'),
        tt('수용', '대비하고 그대로 감수',
          ln(6, 54, 154, 54, 'style="stroke:var(--line);stroke-width:3"') + RK + rc(52, 34, 14, 20, 'ok-soft', 'ok') + tx(59, 68, '대비', TM, 'middle') +
          tM('mv', 30, 0, 0, 5, dt(14, 46, 6)) + tO(2, 1, 5, '<path d="M54 24 l5 -6 l5 6" style="fill:none;stroke:var(--ok);stroke-width:2"/>'),
          '', '바위는 그대로, 완충재를 두고 부딪힘을 받아들임')
      ]))
  );

  /* ================================================================
     기출 개념 보강 (COVER_GUIDE.md) — quiz-cover-s1a.js 가 묻는 개념을 그림 정리 끝에 덧붙임
     ================================================================ */
  function addV(title, html) {
    var v = V[title];
    if (!v) return;
    var k = v.lastIndexOf('</div>');
    V[title] = v.slice(0, k) + html + v.slice(k);
  }
  var LT = 'style="fill:var(--muted);font-size:13px"';

  /* 애자일 */
  addV('애자일 (Agile)',
    sec('XP · 스크럼 더 보기', row('c2', [
      box(K('공동 코드 소유'), '누구나 어느 코드든 고침'),
      box(K('사용자 스토리'), '고객과 요구를 짧은 이야기로 나눔'),
      box('TDD', '테스트 먼저 → 테스트를 매우 중시'),
      box(K('속도(Velocity)'), '한 스프린트에 처리할 백로그 양 추정')
    ]) + trap('선형 순차 진행(한 단계 끝나야 다음) = 폭포수. XP 는 애자일(구조적 방법론 아님). 하둡·모듈 중심 개발도 애자일 아님')));

  /* 요구사항 공학 */
  addV('요구사항 공학',
    sec('요구 분석 단계', row('c3', [
      box('하는 일', '타당성 조사 · 비용·일정 제약 · 요구 정의·문서화'),
      box('필요 능력', '청취·인터뷰 · 분석·중재 · 관찰·모델 작성'),
      box('현행 시스템 분석', '운영체제 · 네트워크 · DBMS · 플랫폼 성능')
    ]) + vs(box('요구 분석', '개발의 실질적 첫 단계 · 문서는 유지보수에도 쓰임', 'ok'), box('유지보수', '비용 최대 · 사용 중 오류 정리', 'bad')) +
      '<div class="vz-cap">분석이 어려운 까닭</div>' + pills(['지식·표현 차이', '요구가 모호', '요구가 계속 바뀜', '예외가 많아 정리 어려움']) +
      trap('설계 명세서·코딩은 다음 단계 일. 검증을 해도 요구 문제를 모두 찾지는 못함')) +
    sec('모델과 모델링 — 개발 전 과정에서 씀',
      steps([['추상화', '그림으로'], ['이해·소통 ↑', '시스템 유추'], ['분석 모델', '→ 설계 바탕']], { label: '모델이 하는 일' }) +
      pills(['구조적: DFD · DD', '객체지향: UML', '데이터: E-R']) +
      trap('AVL 은 트리(자료구조)라 요구 모델링 다이어그램 아님. 한 모델의 결과는 다른 모델에 영향을 줌')) +
    sec('개발 범위를 정하는 요소', row('c4', [box('기능', '무엇을'), box('성능', '얼마나 빨리'), box('제약 조건', '지킬 제한'), box(K('인터페이스'), '외부 장치·기존 SW 와 연결·절차', 'hl')])));

  /* 구조적 분석 도구 */
  var NS = (function () {
    var s = '';
    /* 순차 */
    s += bx(8, 10, 96, 22, 'paper', 'ink', '문장 1', TX) + bx(8, 32, 96, 22, 'paper', 'ink', '문장 2', TX) + bx(8, 54, 96, 22, 'paper', 'ink', '문장 3', TX);
    /* 선택 */
    s += rc(120, 10, 100, 66, 'paper', 'ink') + '<path d="M120 10 L170 42 L220 10 M120 42 H220 M170 42 V76" ' + SI + '/>' +
      tx(170, 28, '조건?', TB, 'middle') + tx(132, 38, '참', LT) + tx(196, 38, '거짓', LT) + tx(145, 64, 'A', TX, 'middle') + tx(195, 64, 'B', TX, 'middle');
    /* 반복 */
    s += rc(236, 10, 96, 66, 'paper', 'ink') + rc(252, 34, 80, 42, 'surface', 'ink') + tx(284, 27, '반복 조건', TB, 'middle') + tx(292, 60, '본문', TX, 'middle');
    s += hlo(6, 8, 100, 70, 3, 0, 6) + hlo(118, 8, 104, 70, 3, 1, 6) + hlo(234, 8, 100, 70, 3, 2, 6);
    s += tx(56, 98, '순차', TB, 'middle') + tx(170, 98, '선택', TB, 'middle') + tx(284, 98, '반복', TB, 'middle');
    return asvg(340, 106, 'NS 차트 세 구조: 순차, 선택, 반복을 화살표 없이 상자로', s);
  })();
  addV('구조적 분석 도구',
    sec('DFD 가 아닌 것 · DFD 가 못 하는 것',
      vs(box('DFD 기호 4', '프로세스 · 자료흐름 · 저장소 · 단말', 'ok'), box('따로 보완하는 도구', '자료사전(DD) · 소단위 명세서', 'c2')) +
      pills(['DFD = ' + K('버블 차트'), '구조적 분석', '자료 흐름만 그림']) +
      trap('DFD 는 시간 흐름(제어 흐름)을 나타내지 못함. 자료사전은 DFD 구성 요소가 아님')) +
    sec('HIPO 한 줄', cap(K('하향식') + ' 설계 도구 (상향식 X) · 기능과 자료의 관계를 함께 · 보기 쉽고 이해 쉬움')) +
    sec(K('NS 차트') + ' (Nassi-Schneiderman) — 화살표 없이 상자만', NS +
      cap('강조가 순차 → 선택 → 반복 상자를 차례로 짚음. 논리 기술 중심, 조건이 얽힌 곳을 눈으로 구분 쉬움, 코드 변환 쉬움') +
      trap('화살표·GOTO 로 흐름을 잇는 것 = 순서도. NS 차트는 GOTO 를 쓰지 않음')));

  /* UML 구성요소 */
  var CLS = asvg(340, 104, '클래스 상자 세 칸: 이름, 속성, 오퍼레이션',
    rc(60, 6, 130, 92, 'paper', 'ink') + ln(60, 30, 190, 30) + ln(60, 66, 190, 66) +
    tx(125, 23, '학생', TB, 'middle') + tx(70, 46, '- 이름', TX) + tx(70, 61, '- 학번', TX) + tx(70, 86, '+ 수강신청()', TX) +
    hlo(58, 4, 134, 28, 3, 0, 6, 3) + hlo(58, 30, 134, 38, 3, 1, 6, 3) + hlo(58, 66, 134, 34, 3, 2, 6, 3) +
    tx(204, 23, '이름', LT) + tx(204, 54, '속성 (데이터)', LT) + tx(204, 87, '오퍼레이션 (동작)', TB));
  addV('UML 구성요소',
    sec('클래스 상자 — 세 칸', CLS +
      cap('오퍼레이션 = 클래스가 할 수 있는 동작(메서드). UML = 객체지향 시스템을 그리는 표준 ' + K('모델링 언어') + ' (Java·C 같은 프로그래밍 언어 아님)')) +
    sec('의존 · 실체화 뜻 더 보기', row('c2', [
      box(K('의존'), '매개변수로 잠깐 사용 → 상대 명세가 바뀌면 영향 받음'),
      box(K('실체화'), '인터페이스가 정한 오퍼레이션을 클래스가 실제로 구현')
    ])));

  /* UML 다이어그램 */
  var ACT = asvg(340, 110, '사용자 액터와 시스템 액터가 유스케이스와 주고받음',
    cir(40, 22, 9) + ln(40, 31, 40, 58) + ln(24, 42, 56, 42) + ln(40, 58, 28, 76) + ln(40, 58, 52, 76) + tx(40, 98, '사용자 액터', LT, 'middle') +
    '<ellipse cx="170" cy="48" rx="62" ry="24" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>' + tx(170, 53, '주문하기', TB, 'middle') +
    srv(280, 24, 40, 50, 'c2') + tx(300, 98, '시스템 액터', LT, 'middle') +
    ln(62, 48, 106, 48) + ln(234, 48, 278, 48) +
    mdot('rt', 66, 48, 36, 0, 0, 4) + mdot('rt', 274, 48, -36, 0, 1, 4, 'c2'));
  addV('UML 다이어그램',
    sec('세 관점 모델', row('c3', [
      box('기능 모델', '사용자가 보는 기능 → ' + K('유스케이스')),
      box('정적 모델', '클래스·속성·관계 구조 → ' + K('클래스')),
      box('동적 모델', '내부 동작 → 시퀀스·상태·활동')
    ]) + trap('메시지 교환 = 시퀀스, 한 객체의 상태 변화 = 상태 (서로 바꿔 내는 함정). "절차 다이어그램"은 UML 에 없음')) +
    sec('시퀀스 = 동적(행위)', pills(['세로 = 시간', '상호작용 다이어그램의 한 종류', '회귀 메시지(자기 호출)', '제어 블록'])) +
    sec('액터 두 종류 · 유스케이스 관계 4', ACT +
      cap('사람 = 사용자 액터, 데이터를 주고받는 외부(연동) 시스템 = 시스템 액터 (점 = 주고받음)') +
      pills(['연관', '포함', '확장', '일반화']) +
      cap('유스케이스 = 사용자 관점 요구. 액터가 모르는 내부 기능은 유스케이스로 잡지 않음 · "구체화" 관계는 없음')));

  /* 요구 분석 자동화 · 관리 도구 */
  addV('요구 분석 자동화 · 관리 도구',
    sec('CASE 더 보기',
      '<div class="vz-cap">주요 기능</div>' + pills(['그래픽 지원', '생명주기 전 단계 연결', '다양한 개발 모형 지원', '표준화·문서 자동화']) +
      '<div class="vz-cap">효과</div>' + pills(['재사용성 ↑', '품질 ↑', '유지보수 쉬움', '작업자 의사소통 ↑']) +
      '<div class="vz-cap">원천 기술</div>' + pills(['구조적 기법', '프로토타이핑', '자동 프로그래밍', '정보 저장소', '분산 처리']) +
      cap('상위 CASE: 모델 작성·모순·오류 검사·DFD 작성 / 하위 CASE: 소스 코드 생성') +
      trap('언어 번역 = 컴파일러 일. CASE 는 1980년대부터, 구조적·객체지향 모두에 씀. 사용자 교육용 아님. 일괄 처리는 원천 기술 아님')) +
    sec('요구사항 관리 도구가 필요한 까닭', pills(['변경 추적', '변경 영향 평가', '비용 편익 분석']) + cap('기존·신규 시스템 성능 비교는 목적이 아님')));

  /* UI 표준 · 지침 · 감성공학 */
  var ERR = asvg(340, 96, '오류 창: 이해 쉬운 문장, 회복 방법 버튼, 색과 소리',
    rc(10, 6, 200, 84, 'paper', 'bad') + '<g class="vza1a-blk"><circle cx="34" cy="32" r="12" style="fill:var(--bad)"/>' + tx(34, 37, '!', 'style="fill:var(--on-c);font-size:15px;font-weight:700"', 'middle') + '</g>' +
    tx(54, 30, '저장하지 못했어요', TB) + tx(54, 48, '저장 공간이 부족합니다', LT) +
    rc(54, 58, 86, 24, 'accent-soft', 'accent') + tx(97, 75, '다시 시도', TX, 'middle') +
    '<path d="M228 34 l10 -8 v28 l-10 -8 h-8 v-12 z" style="fill:var(--ink)"/>' + '<path class="vza1a-blk" d="M246 28 q8 12 0 24 M254 22 q12 18 0 36" ' + SI + '/>' +
    tx(278, 46, '소리', LT) + tx(220, 84, '색 + 소리도 씀', LT));
  var FB = asvg(340, 60, '진행 막대가 차오르며 상태를 보여 줌',
    tx(10, 20, '업로드 중…', TX) + rc(10, 28, 240, 18, 'paper', 'line') +
    '<rect class="vza1a-fill" x="12" y="30" width="236" height="14" rx="3" style="fill:var(--ok)"/>' + tx(262, 42, '진행 표시', TB));
  addV('UI 표준 · 지침 · 감성공학',
    sec('UI 설계 지침', row('c2', [
      box('사용자 중심', '개발자 중심 X', 'ok'), box('사용성 &gt; 심미성', '보기 좋은 것보다 쓰기 쉬운 것'),
      box('주요 기능', '메인 화면에 노출'), box('다양한 사용자', '직무·연령·성별 수용')
    ])) +
    sec('오류 메시지', ERR + pills(['이해 쉬운 문장', '회복 방법 안내', '소리·색도 활용', '치명 오류는 꼭 알림']) +
      trap('글자로만 전달 · 부정적 결과를 숨김 = 틀린 지침')) +
    sec(K('피드백') + ' — 상태와 명령 결과를 보여 줌', FB + cap('막대가 차오름 = 사용자가 진행 상황을 해석할 수 있음')));

  /* UI 설계 */
  var PICK = (function () {
    var s = tx(10, 18, '라디오 버튼', TB) + tx(10, 34, '하나만', LT);
    [0, 1, 2].forEach(function (i) {
      var y = 52 + i * 22;
      s += cir(20, y, 7) + '<circle cx="20" cy="' + y + '" r="3.5" style="fill:var(--accent);' + hlS(3, i, 6) + '"/>' + tx(34, y + 5, ['남', '여', '응답 안 함'][i], TX);
    });
    s += tx(126, 18, '체크 박스', TB) + tx(126, 34, '여러 개', LT);
    [0, 1, 2].forEach(function (i) {
      var y = 52 + i * 22;
      s += rc(130, y - 7, 14, 14, 'paper', 'ink') + tA(3, i, 6, ckm(132, y - 1)) + tx(152, y + 5, ['독서', '운동', '여행'][i], TX);
    });
    s += tx(236, 18, '토글', TB) + tx(236, 34, '켜기 / 끄기', LT) +
      '<rect x="236" y="44" width="44" height="22" rx="11" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>' +
      tW('sw', 22, 0, 6, '<circle cx="247" cy="55" r="8" style="fill:var(--accent)"/>') +
      tx(236, 90, '텍스트 박스', TB) + rc(236, 96, 96, 20, 'paper', 'ink') + '<line class="vza1a-blk" x1="244" y1="100" x2="244" y2="112" ' + SI + '/>';
    return asvg(340, 122, 'UI 요소: 라디오 버튼은 하나만, 체크 박스는 여러 개, 토글은 켜기 끄기, 텍스트 박스는 글자 입력', s);
  })();
  addV('UI 설계',
    sec('UI 요소 — 몇 개를 고르나', PICK + cap('라디오 점은 늘 하나만 켜짐(옮겨 다님), 체크는 하나씩 쌓임')) +
    sec('UI 특징 · UIDS', row('c2', [
      box('좋은 UI', '오류 최소 · 작업 시간 ' + K('단축') + ' · 구체적 방법 제시 · 사용자 중심'),
      box('UIDS 기능', '입력 검증 · 에러 처리·메시지 · 도움말·프롬프트')
    ]) + trap('UI 는 작업 시간을 줄임(늘리지 않음). 소스 코드 분석·복구는 UIDS 기능 아님. CLI = DOS·Unix 에서 명령 문자열 입력')));

  /* 설계 기본 원리 · 아키텍처 */
  var TD = asvg(340, 120, '하향식은 위에서 아래로, 상향식은 아래에서 위로',
    bx(130, 6, 80, 26, 'accent-soft', 'accent', '메인 기능') +
    bx(70, 50, 70, 26, 'paper', 'ink', '기능 A', TX) + bx(200, 50, 70, 26, 'paper', 'ink', '기능 B', TX) +
    bx(40, 92, 60, 24, 'paper', 'line', '모듈', TX) + bx(110, 92, 60, 24, 'paper', 'line', '모듈', TX) + bx(240, 92, 60, 24, 'paper', 'line', '모듈', TX) +
    ln(170, 32, 105, 50) + ln(170, 32, 235, 50) + ln(105, 76, 70, 92) + ln(105, 76, 140, 92) + ln(235, 76, 270, 92) +
    ar(20, 12, 20, 104, 'c1') + tx(28, 60, '하향', LT) + ar(320, 104, 320, 12, 'c2') + tx(312, 60, '상향', LT, 'end') +
    mdot('mv', 20, 14, 0, 86, 0, 5, 'c1') + mdot('mv', 320, 102, 0, -86, 2.5, 5, 'c2'));
  var SYS = asvg(340, 112, '시스템 5요소: 입력, 처리, 출력, 제어, 피드백',
    bx(10, 40, 80, 30, 'paper', 'ink', '입력') + bx(130, 40, 80, 30, 'accent-soft', 'accent', '처리') + bx(250, 40, 80, 30, 'paper', 'ink', '출력') +
    bx(130, 2, 80, 26, 'c2-soft', 'c2', '제어', TX) + ar(170, 28, 170, 38, 'c2') +
    ar(90, 55, 128, 55) + ar(210, 55, 248, 55) +
    '<path d="M290 70 V92 H50 V72" style="stroke:var(--c4);stroke-width:2;fill:none;stroke-dasharray:5 4"/>' + ar(50, 80, 50, 72, 'c4') + tx(170, 108, '피드백 (출력 → 다시 입력)', LT, 'middle') +
    mdot('mv', 50, 55, 240, 0, 0, 5));
  var MODN = asvg(340, 96, '모듈 수가 늘면 모듈은 작아지고 연결은 늘어남',
    bx(14, 22, 54, 46, 'paper', 'ink', 'A', TX) + bx(94, 22, 54, 46, 'paper', 'ink', 'B', TX) + ln(68, 45, 94, 45, 'style="stroke:var(--accent);stroke-width:2"') +
    tx(81, 88, '모듈 2개 · 선 1개', LT, 'middle') + ar(160, 45, 186, 45) +
    [[196, 12], [236, 12], [276, 12], [196, 56], [236, 56], [276, 56]].map(function (p) { return rc(p[0], p[1], 26, 22, 'paper', 'ink'); }).join('') +
    tK('blk', 4, '<path d="M222 23 H236 M262 23 H276 M222 67 H236 M262 67 H276 M209 34 V56 M249 34 V56 M289 34 V56 M222 34 L236 56 M262 34 L276 56" style="stroke:var(--accent);stroke-width:2;fill:none"/>') +
    tx(250, 92, '작아짐 · 연결(교류) ↑', LT, 'middle'));
  addV('설계 기본 원리 · 아키텍처',
    sec('설계 지침', row('c2', [
      box('결합도 ↓ · 응집도 ↑', '모듈 독립성 ↑', 'ok'), box('모듈 크기 적당', '복잡도·중복 ↓ · 일관성'),
      box('기능 예측 가능', '지나친 제한은 X'), box('이식성 · 유지보수', '계층적 자료 조직 제시')
    ]) + trap('결합도를 강하게·최대로 = 틀린 지침')) +
    sec('설계 단계와 방향',
      vs(box('상위 설계', '아키텍처 · 인터페이스 정의 · UI 설계', 'c1'), box('하위(상세) 설계', K('모듈 설계') + ' · 자료구조 · 알고리즘', 'c2')) + TD +
      row('c2', [
        box(K('하향식'), '메인 기능 → 하위로 분할 · 통합 때 인터페이스 이미 정의 · 낮은 자료구조 세부는 초기에 필요', 'c1'),
        box(K('상향식'), '최하위 모듈부터 만들어 결합·검사 · 인터페이스가 먼저 서야 기능 추가 쉬움', 'c2')
      ])) +
    sec(K('협약(Contract)') + '에 의한 설계', steps([['선행 조건', '호출 전'], ['실행'], ['결과 조건', '호출 후']], { label: '협약에 의한 설계 세 조건' }) + cap('+ 불변 조건 = 언제나 유지 · 클래스 사용 규약을 명세')) +
    sec('시스템 5요소', SYS) +
    sec('아키텍처 설계 과정 · 품질 속성',
      steps([['설계 목표', '설정'], ['시스템 타입', '결정'], ['스타일 적용', '커스터마이즈'], ['서브시스템', '기능|인터페이스'], ['설계 검토']], { label: '아키텍처 설계 과정 다섯 단계', per: 3 }) +
      pills(['가용성', '변경 용이성', '사용성', '성능', '보안성', '시험 용이성']) +
      trap('독립성(Isolation)은 품질 속성 아님. 품질 속성은 이해관계자 요구를 반영해 정함')) +
    sec('패턴 세부', row('c2', [
      box('파이프-필터', '데이터는 ' + K('한 방향') + ' · 필터 지날 때 변환 오버헤드'),
      box('데이터 중심', '공유 저장소로 통신 → 접근자 수정·확장 쉬움'),
      box('마스터-슬레이브', '실시간 시스템 · 마스터 = 연산·통신·조정 · 슬레이브 = 연산·데이터 수집'),
      box('MVC', '뷰↔모델 전달자 = ' + K('컨트롤러') + ' · 여러 뷰가 한 모델 공유')
    ])) +
    sec('모듈', MODN + row('c2', [
      box('모듈 조건', '독립 기능 · 독립 컴파일 · 유일한 이름 · 다른 모듈이 호출 가능'),
      box('모듈화 장점', '인터페이스 단순 · 오류 파급 ↓ · 재사용·유지보수 쉬움')
    ])));

  /* 코드 설계 · 공통 모듈 */
  addV('코드 설계 · 공통 모듈',
    sec('공통 모듈 명세 원칙', pills([K('정확성'), K('명확성') + ' = 한 가지로 해석', K('완전성'), K('일관성'), K('추적성')])) +
    sec('재사용 이점', pills(['생산성 ↑', '품질 ↑', '문서 공유', '비용·기간 ↓']) +
      trap('새 개발 방법론 도입은 오히려 어려움. 재사용 범위에 "더미 코드" 없음')) +
    sec(K('컴포넌트'), row('c2', [tt('컴포넌트', '독립적 재사용 단위 · 인터페이스로만 접근', hideSc(), '', '속으로 바로 가면 막히고 인터페이스 구멍으로만 들어감')])));

  /* 결합도 · 응집도 */
  addV('결합도 · 응집도',
    sec('더 알아 둘 뜻', row('c2', [
      box('제어 결합 — ' + K('권리 전도'), '하위 모듈이 플래그로 상위에 처리를 지시하는 뒤집힘'),
      box('우연적 응집', '관련 없는 기능 모음 · 서로 다른 상위 모듈이 각자 호출')
    ])) +
    sec('결합도 낮추기', pills([K('파문 효과') + '(Ripple Effect) 최소', '인터페이스 정확히', '전역 변수 대신 매개변수', '필요한 자료만']) +
      trap('변수 공유·제어 정보 교류 = 결합도 ↑. 결합도 = 모듈 사이, 응집도 = 모듈 안')));

  /* 객체지향 */
  addV('객체지향',
    sec('용어 더 보기', row('c2', [
      box(K('클래스'), '비슷한 객체의 공통 속성·연산 = 데이터 추상화 단위'),
      box(K('객체'), '상태(속성값) · 동작 · 고유 식별자를 가진 독립된 존재'),
      box(K('메시지'), '객체에 행위를 지시 → 받은 객체가 메서드 실행'),
      box('private / public', '비공개(클래스 안만) / 공개')
    ]) + trap('"객체 = 클래스들의 집합" 은 틀림 → 클래스 = 객체들의 집합')) +
    sec('캡슐화 효과', pills(['인터페이스 단순화', '재사용성 ↑', '변경 시 오류 파급 ↓', '정보 은닉과 밀접']) +
      trap('상위 클래스 것을 물려받음 = 상속 (캡슐화 아님)')) +
    sec('관계 두 가지', vs(box(K('집단화'), '부분-전체 (is-a-part-of) · 바퀴 ⊂ 자동차'), box(K('일반화'), 'is-a · 개 → 동물'))) +
    sec('분석 방법 더 보기',
      '<div class="vz-cap">코드-요든 절차 (E-R 다이어그램 사용)</div>' +
      steps([['객체 식별'], ['구조 식별'], ['주제 정의'], ['속성·관계', '정의'], ['서비스 정의']], { label: '코드-요든 분석 다섯 단계', per: 3 }) +
      cap('럼바우 객체 모델링 = ' + K('정보 모델링') + ' (객체·속성·연산·관계)') +
      vs(box('객체지향 분석', '객체·속성 · 클래스·멤버 · 전체·부분으로 나눔', 'ok'), box('구조적 분석', '기능 중심 · 순차 처리 · 하향식', 'c2'))));

  /* GoF 디자인 패턴 */
  addV('GoF 디자인 패턴 (23개)',
    sec('디자인 패턴이란',
      steps([['자주 생기는', '설계 문제'], ['일반적·반복', '해법 = 패턴'], ['재사용']], { label: '디자인 패턴 흐름' }) +
      '<div class="vz-cap">구성 요소</div>' + pills(['패턴 이름', '문제·배경', '해법', '사례', '결과', '샘플 코드']) +
      '<div class="vz-cap">장점</div>' + pills(['구조 파악 쉬움', '생산성·품질 ↑', '재사용 시간 ↓', '의사소통 원활']) +
      row('c3', [box('생성', '객체 만들기'), box('구조', '클래스·객체 조합'), box('행위', '상호작용·책임 분산')]) +
      trap('객체지향용(절차형 X). 개발 프로세스를 대신하지 않음. 분류는 셋뿐(추상 패턴 없음). Strategy·Visitor·State·Command = 행위')));

  /* 인터페이스 요구사항 검증 */
  addV('인터페이스 요구사항 검증',
    sec('검토 방법 비교', row('c3', [
      box(K('동료 검토'), '작성자가 설명 → 이해관계자가 듣고 결함 찾기'),
      box(K('워크스루'), '미리 배포 → 짧은 회의 · 비공식 · 테스트 케이스로 손으로 따라가 봄'),
      box(K('인스펙션'), '작성자 외 전문가 · 정해진 절차 · 공식')
    ])) +
    sec('정형 기술 검토(FTR) 지침', pills(['의제 제한', '논쟁·반박 제한', '문제 영역 명확히', '참가자 수 제한']) +
      trap('워크스루 ≠ 인스펙션. FTR 참가자 수는 제한함')));

  /* 인터페이스 · 미들웨어 */
  var MW = asvg(340, 96, '서로 다른 두 시스템 사이를 미들웨어가 이어 줌',
    bx(8, 20, 84, 44, 'paper', 'ink', 'OS A') + bx(248, 20, 84, 44, 'paper', 'ink', 'OS B') +
    bx(110, 30, 120, 24, 'accent-soft', 'accent', '미들웨어') + ln(92, 42, 110, 42) + ln(230, 42, 248, 42) +
    mdot('mv', 96, 42, 148, 0, 0, 5) + tx(170, 84, '상대가 어디 있는지 몰라도 됨 (위치 투명성)', LT, 'middle'));
  var FEP = asvg(340, 70, '입력을 FEP 가 먼저 처리해 프로세서에 넘김',
    tx(8, 24, '입력', LT) + ln(8, 34, 80, 34) + ln(8, 46, 80, 46) +
    bx(84, 22, 80, 36, 'c2-soft', 'c2', 'FEP') + ar(164, 40, 214, 40) + bx(218, 22, 90, 36, 'paper', 'ink', '프로세서') +
    mdot('mv', 10, 34, 70, 6, 0, 5, 'c2') + mdot('mv', 168, 40, 44, 0, 2.5, 5) + tx(170, 68, '미리 처리 → 부담 ↓', LT, 'middle'));
  addV('인터페이스 · 미들웨어',
    sec('미들웨어란', MW + pills(['다른 기종·프로토콜 연결', '위치 투명성', '1:1 · 1:N · N:M 연결', '재사용 서비스 제공']) +
      trap('내부 동작은 감춤(사용자가 볼 필요 없음). 사용자-앱 사이만이 아님. 웹 서버는 미들웨어 유형 아님')) +
    sec('더 보기', row('c3', [
      box('MOM', '비동기 · 큐 · 느려도 안정 (즉시 응답 업무 X)'),
      box('Hybrid', '허브 + 버스 혼합 · 병목 ↓ · 한 방식만도 가능'),
      box(K('FEP'), '전위 처리기')
    ]) + FEP + cap('미들웨어 없이 1:1 직접 연결 = Point-to-Point 뿐')));

  /* 인터페이스 송수신 · 명세화 */
  var SR = asvg(340, 104, '송신 시스템이 추출해 보내고 중계 서버를 거쳐 수신 시스템이 반영',
    cyl(10, 10, 40, 40, 'ink') + tx(30, 66, 'DB', LT, 'middle') + ar(52, 30, 70, 30) +
    bx(72, 14, 76, 34, 'paper', 'c1', '송신', TX) + ar(148, 31, 166, 31) +
    bx(168, 14, 70, 34, 'paper', 'line', '중계', TX) + ar(238, 31, 256, 31) +
    bx(258, 14, 76, 34, 'c4-soft', 'c4', '수신', TX) +
    tx(110, 70, '추출 → 연계', LT, 'middle') + tx(110, 86, '테이블 생성', LT, 'middle') + tx(203, 70, '전달', LT, 'middle') + tx(296, 70, '변환 → 반영', LT, 'middle') +
    mvg(186, 0, 0, 6, rc(80, 22, 14, 14, 'accent-soft', 'accent')));
  addV('인터페이스 송수신 · 명세화',
    sec('데이터 형식', vs(box(K('JSON'), '자바스크립트 기반 · {"키": 값} 속성-값 쌍 · 가벼움'), box('XML', '&lt;태그&gt;값&lt;/태그&gt; · 태그로 감쌈'))) +
    sec('송수신 연계 구성', SR + row('c2', [box(K('송신 시스템'), 'DB·파일에서 꺼내 연계 테이블 만들어 보냄'), box(K('소켓'), '포트 할당 → 요청 오면 연결 (간접 연계)')])));

  /* 소프트웨어 생명주기 모델 */
  var VM = (function () {
    var L = [['요구 분석', 8], ['시스템 설계', 38], ['상세 설계', 68]], R = [['인수 테스트', 8], ['시스템 테스트', 38], ['통합 테스트', 68]], s = '';
    L.forEach(function (p, i) { var x = 8 + i * 24; s += bx(x, p[1], 104, 24, 'paper', 'c1', p[0], TX); });
    R.forEach(function (p, i) { var x = 228 - i * 24; s += bx(x, p[1], 104, 24, 'c4-soft', 'c4', p[0], TX); });
    s += bx(118, 98, 104, 24, 'accent-soft', 'accent', '구현', TX);
    [0, 1, 2].forEach(function (i) {
      var y = 20 + i * 30;
      s += '<line x1="' + (112 + i * 24) + '" y1="' + y + '" x2="' + (228 - i * 24) + '" y2="' + y + '" style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 3"/>' +
        '<line x1="' + (112 + i * 24) + '" y1="' + y + '" x2="' + (228 - i * 24) + '" y2="' + y + '" style="stroke:var(--accent);stroke-width:3;' + hlS(4, i, 8) + '"/>';
    });
    s += '<rect x="118" y="98" width="104" height="24" rx="4" style="fill:none;stroke:var(--accent);stroke-width:3;' + hlS(4, 3, 8) + '"/>';
    s += tx(170, 140, '구현 ↔ 단위 테스트', LT, 'middle');
    return asvg(340, 146, 'V 모델: 왼쪽 개발 단계와 오른쪽 테스트 단계가 짝', s);
  })();
  addV('소프트웨어 생명주기 모델',
    sec(K('V 모델') + ' — 폭포수 변형, 검증 중심 (Perry)', VM +
      cap('점선 = 짝지어진 단계(강조가 차례로 짚음). 폭포수 = 산출물 중심, V 모델 = 작업·결과 검증 중심') +
      trap('V 모델도 요구 분석·설계를 거침 (건너뛰지 않음)')) +
    sec('소프트웨어 공학', row('c2', [box('목표', K('최소 비용') + ' · 계획된 일정 안 · 고품질', 'ok'), box('원칙', '품질 높은 개발 · 지속적 검증 · 명확한 기록')]) +
      trap('최대 비용·최대 인력 투입 = 틀림')));

  /* 프로세스 성숙도 · 방법론 */
  addV('프로세스 성숙도 · 방법론',
    sec('옛 CMM 다섯 단계', steps([['초기'], ['반복'], ['정의'], ['관리'], ['최적화']], { label: 'CMM 다섯 단계', per: 5 }) +
      trap('"계획 단계" 는 없음. SPICE 는 0~5 (수준 6·7 없음)')) +
    sec('방법론 더 보기', row('c2', [
      box('구조적', '정형 절차 · DFD · DD · 소단위 명세 · 분할·정복 하향식'),
      box('CBD', '컴포넌트 조립 · 재사용·확장성·생산성 ↑ · 1990년대 이후')
    ]) + '<div class="vz-cap">CBD 단계별 산출물</div>' +
      steps([['분석', '요구사항 정의서 · 유스케이스 명세서'], ['설계', '클래스 설계서'], ['구현', '프로그램 코드'], ['시험', '시험 결과서']], { label: 'CBD 산출물', per: 2 })) +
    sec('SPICE · 테일러링', cap('SPICE = 프로세스 개선·능력 측정 ' + K('국제 표준') + ' (ISO 14001 = 환경경영)') +
      pills(['테일러링 = 프로젝트에 맞게 절차·산출물 조정', '예상 변화 반영', '관리: 사전 위험 제거', '기술: 알맞은 기법·도구'])));

  /* 비용 산정 기법 */
  var MM = (function () {
    var s = '';
    for (var c = 0; c < 5; c++) {
      var cells = '';
      for (var r = 0; r < 3; r++) cells += rc(60 + c * 46, 8 + r * 26, 40, 20, 'accent-soft', 'accent');
      s += tA(5, c, 7, cells);
      s += tx(80 + c * 46, 100, (c + 1) + '월', LT, 'middle');
    }
    for (var r2 = 0; r2 < 3; r2++) s += tx(10, 23 + r2 * 26, (r2 + 1) + '번', LT);
    return asvg(340, 108, '3명이 5개월 일하면 15칸(인월)이 차례로 채워짐', s);
  })();
  addV('비용 산정 기법',
    sec('인월(man-month) 생산성', MM +
      '<div class="vz1a-f">생산성 = LOC ÷ (인원 × 기간)</div>' +
      cap('예) 9,000 라인 ÷ (3명 × 5개월 = 15칸) = 1칸(1인월)당 600 라인') +
      trap('PERT = 일정 관리 기법(비용 산정 아님). LOC 예측치 = 낙관·기대·비관 (모형치 없음)')));

  /* 수학적 산정 모델 */
  addV('수학적 산정 모델',
    sec('더 보기', row('c2', [
      box('COCOMO 결과', '인월(man-month) · 작은 규모 프로젝트 통계 반영'),
      box(K('조직형(Organic)'), '기관 내부 · 중소 규모 · 일괄 처리·과학 계산·업무 처리')
    ]) + '<div class="vz-cap">FP 산정 요소 5</div>' +
      pills(['외부 입력', '외부 출력(보고서)', '외부 조회(질의)', '내부 논리 파일', '외부 인터페이스 파일']) +
      trap('COCOMO 유형은 조직형·반분리형·내장형뿐 (object·dynamic·function, Sequential 없음). PERT 는 일정 관리, 비용 모델 아님. FP 에 클래스 인터페이스 없음')));

  /* 일정 관리 */
  var GB = asvg(340, 76, '간트 막대의 길이는 작업 기간',
    tx(8, 26, '설계', TX) + '<rect class="vza1a-fill" x="60" y="12" width="150" height="20" rx="3" style="fill:var(--c2)"/>' +
    '<path d="M60 44 V52 M210 44 V52 M60 48 H210" ' + SI + '/>' + tx(135, 68, '막대 길이 = 기간 (인원수 아님)', TB, 'middle'));
  addV('일정 관리',
    sec('프로젝트 관리 목표', pills(['주어진 기간 안', '최소 비용', '사용자 만족'])) +
    sec('간트 vs PERT', GB +
      vs(box('간트 차트', '시작·끝 한눈에 · 막대 길이 = ' + K('기간') + ' · 자원 배치 · CPM 에서 만듦'),
        box('PERT', '상호 관련성 · 결정 경로 · 경계 시간 · 자원 할당 (네트워크)'))) +
    sec('위험 분석 · 모니터링', row('c2', [box(K('위험 분석'), '위험을 미리 인식·분석·대비'), box(K('위험 모니터링'), '위험 징후를 계속 지켜봄')]) +
      cap('발생 뒤 조치 = 대응 · WBS = 작업 분해 구조 · CPM = 일정 기법')));
})();
