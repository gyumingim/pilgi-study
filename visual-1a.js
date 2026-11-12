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
    '.vz1a-pre{margin:0;font-size:.8125rem;overflow-x:auto;background:var(--paper);border:1px solid var(--line);border-radius:6px;padding:6px 8px}' +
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
    HK +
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
    sec('기타 애자일', row('c4', [box('칸반', '작업 시각화'), box('린', '낭비 제거'), box('FDD', '기능 중심'), box('크리스탈', '규모·중요도 따라 방법 고름, 사람 중심')])) +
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
    sec('사물 4종', row('c2', [box('구조 사물', '정적 요소 · 클래스, 유스케이스, 컴포넌트'), box('행동 사물', '동작 · 상호작용, 상태 머신'), box('그룹 사물', '요소 묶음 · 패키지'), box('주해 사물', '부가 설명 · 노트')])) +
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
      box('CLI', '명령어'), box('GUI', '그래픽'), box('NUI', '몸짓·말, 터치', 'hl'),
      box('VUI', '음성'), box('OUI', '유기적, 사물 자체가 입출력')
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
      box(K('모듈화'), '기능 단위(모듈)로 나눔 → 복잡도↓ 재사용↑', 'c1'),
      box(K('추상화'), '과정(기능) · 데이터 · 제어', 'c2'),
      box(K('단계적 분해'), 'Niklaus Wirth · 하향식', 'c3'),
      box(K('정보 은닉'), '다른 모듈 접근 못하게 숨김 → 변경 영향 최소화', 'c4')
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
      box(K('파이프-필터'), '데이터 스트림 단계별 처리 (UNIX 쉘)', 'hl'),
      box(K('MVC'), '모델(데이터) · 뷰(화면) · 컨트롤러(입력 처리) 분리', 'hl'),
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
      box('순차', '순서대로 일련번호'),
      box('블록', '공통성끼리 블록 → 일련번호'),
      box('10진', '0~9 10진 분할 (도서 분류)'),
      box('그룹 분류', '대·중·소 분류'),
      box('연상', '명칭 연상 문자·숫자 (TV-40)'),
      box('표의 숫자', '길이·무게 등 실제 수치'),
      box('합성', '2개 이상 조합 (항공편 KE-711)')
    ])) +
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
        box('기능', '모든 요소가 한 기능만<span class="vz1a-ex">예) <code>평균구하기()</code> 평균만 계산</span>', 'ok', 1),
        box('순차', '출력 → 다음 입력<span class="vz1a-ex">예) <code>읽기</code> 결과가 바로 <code>정렬</code> 의 입력</span>', '', 2),
        box('교환(통신)', '같은 입력·출력 사용<span class="vz1a-ex">예) 같은 회원 정보로 주소 라벨 출력 + 포인트 조회</span>', '', 3),
        box('절차', '순차적으로 수행<span class="vz1a-ex">예) <code>로그인 확인</code> 다음 <code>메뉴 표시</code> 순서만 지킴</span>', '', 4),
        box('시간', '같은 시기(초기화)<span class="vz1a-ex">예) <code>종료()</code> 에 파일 닫기·로그 저장·화면 끄기</span>', '', 5),
        box('논리', '유사한 성격<span class="vz1a-ex">예) <code>입력(종류)</code> 하나가 키보드/파일/네트워크를 switch</span>', '', 6),
        box('우연', '관련 없음<span class="vz1a-ex">예) <code>유틸</code> 에 날짜 바꾸기 + 메일 보내기 + 원주율</span>', 'bad', 7)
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
    sec('특징 5', row('c2', [box(K('캡슐화'), '데이터 + 연산을 하나로 묶음'), box(K('상속'), '상위 클래스 속성·연산 물려받음'), box(K('다형성'), '같은 메시지에 객체마다 다르게 응답'), box(K('추상화'), '공통 핵심만 뽑아 단순화'), box(K('정보 은닉'), '내부 숨기고 인터페이스로만 접근')])) +
    sec('용어', row('c3', [box('클래스', '같은 속성·연산 객체 집합', 'c1'), box('인스턴스', '클래스에 속한 객체', 'c2'), box('메시지', '객체에 보내는 명령', 'c3')])) +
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
  function sol(l, en, ko, d, c) {
    return '<div class="vz-box ' + c + '"><div class="vz-ih"><span class="vz1a-big">' + l + '</span><div class="vz-h">' + en + ' ' + ko + '</div></div><div class="vz-d">' + d + '</div></div>';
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

  /* 14 ─ GoF */
  function gp(n, d, hl) { return box(n, d, hl ? 'hl' : ''); }
  V['GoF 디자인 패턴 (23개)'] = wrap(
    sec(K('생성') + ' 5', row('c2', [
      gp('Abstract Factory', '관련 객체 <b>묶음</b> 한 번에 (가구 세트)'),
      gp('Builder', '단계별 조립 (햄버거 쌓기)'),
      gp('Factory Method', '=<b>Virtual Constructor</b> · 하위 클래스가 결정 (지점별 피자)'),
      gp('Prototype', '원본 <b>복제</b> (도장 찍기)'),
      gp('Singleton', '인스턴스 하나만', 1)
    ])) +
    sec(K('구조') + ' 7 · 암기 ABCDFFP', row('c2', [
      gp('Adapter', '호환 안 되는 인터페이스 연결'),
      gp('Bridge', '구현과 추상 분리'),
      gp('Composite', '트리 구조(부분-전체)'),
      gp('Decorator', '기능 동적 추가'),
      gp('Facade', '복잡한 서브시스템에 단순 창구'),
      gp('Flyweight', '같은 부분 <b>공유</b> → 메모리 절약 (글자 모양)'),
      gp('Proxy', '대리자')
    ])) +
    sec(K('행위') + ' 11', row('c2', [
      gp('Chain of Responsibility', '처리될 때까지 <b>다음 객체로</b> (민원 창구)'),
      gp('Command', '요청을 <b>객체로 포장</b> (주문서 → 실행·취소·기록)'),
      gp('Interpreter', '문법 규칙을 클래스로 해석 (번역기)'),
      gp('Iterator', '구조 몰라도 <b>순서대로 접근</b> (채널 다음)'),
      gp('Mediator', '<b>중재자</b>가 통신 (관제탑)'),
      gp('Memento', '이전 상태 복원 (Undo)'),
      gp('Observer', '상태 변화를 다른 객체에 알림', 1),
      gp('State', '<b>상태에 따라</b> 행동 변화 (신호등)'),
      gp('Strategy', '알고리즘 교체'),
      gp('Template Method', '상위 = 골격, 하위 = 세부'),
      gp('Visitor', '처리 기능 분리')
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
    sec('ESB', pills(['애플리케이션 간 표준 기반 통합', '버스 중심', '느슨한 결합'])) +
    sec('미들웨어 종류', row('c3', [
      box('DB 미들웨어', '앱과 DB 연결 · ODBC'),
      box('RPC', '원격 프로시저 호출', 'hl'),
      box('MOM', '메시지 기반, <b>비동기</b>', 'hl'),
      box('TP-Monitor', '트랜잭션 처리 감시 · 은행·항공', 'hl'),
      box('ORB', '객체 간 원격 호출 중개 · CORBA'),
      box('WAS', '동적 웹 콘텐츠 · Tomcat, WebLogic', 'hl')
    ])) +
    sec('인터페이스 보안 (영역별)', stack([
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
      box(K('폭포수'), '가장 오래된 고전 · 순차 진행 · 되돌아가기 어려움 · 산출물 명확', 'c1'),
      box(K('프로토타입'), '견본(시제품)으로 고객 요구 확인 · 요구 불명확할 때', 'c2'),
      box(K('나선형') + '(Spiral)', 'Boehm · 반복 · <b>위험 분석</b> 중점 · 대규모 시스템', 'c3'),
      box('반복적', '일부분씩 반복 개발 (증분형, 진화형)', 'c4')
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
      box('구조적', 'DFD 자료 흐름도 중심'), box('정보공학', '데이터 중심, ERD'), box('객체지향', '객체 단위 · 재사용'),
      box('CBD', '컴포넌트 기반'), box('애자일', '변화 대응 · 반복'), box('제품 계열', '제품군 공통 기능 정의 · 임베디드 SW')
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
      '<div class="vz-cap">대응</div>' + row('c2', [box('회피', '원인 제거·계획 변경'), box('전가', '보험 등 제3자로 넘김'), box('완화', '확률·영향 줄임'), box('수용', '대비하고 그대로 감수')]))
  );
})();
