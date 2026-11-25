/* 3과목(프로그래밍 언어 활용) 그림 정리 — 카드 글을 그림으로 */
(function () {
  window.CardVisual = window.CardVisual || {};
  var CV = window.CardVisual;

  var STY = '<style>' +
    '.vz3-evs{display:flex;flex-direction:column;gap:4px}' +
    '.vz3-ev{display:flex;flex-wrap:wrap;gap:3px 8px;align-items:center;font-size:.8125rem;padding:4px 8px;border:1px solid var(--line);border-radius:6px;background:var(--paper);min-width:0}' +
    '.vz3-ev code{font-family:var(--f-mono);font-size:.8125rem;overflow-wrap:anywhere}' +
    '.vz3-ev > b{font-family:var(--f-mono);color:var(--accent)}' +
    '.vz3-ev > em{font-style:normal;color:var(--muted);font-size:.75rem}' +
    '.vz3-cells{display:flex;flex-wrap:wrap;padding-left:1.5px}' +
    '.vz3-cell{display:flex;flex-direction:column;align-items:center;min-width:2.3rem;border:1.5px solid var(--line);margin-left:-1.5px;background:var(--paper)}' +
    '.vz3-cell b{font-family:var(--f-mono);padding:3px 6px}' +
    '.vz3-cell i{font-style:normal;font-size:.6875rem;color:var(--muted);border-top:1px solid var(--line);width:100%;text-align:center;padding:1px 2px}' +
    '.vz3-cell.hl{background:var(--accent-soft);border-color:var(--accent)}' +
    '.vz3-pre{margin:0;max-width:100%;overflow-x:auto;white-space:pre-wrap;overflow-wrap:anywhere;font-size:.8125rem;line-height:1.45;padding:8px 10px;border:1px solid var(--line);border-radius:6px;background:var(--paper)}' +
    '.vz3-pre code{font-family:var(--f-mono)}' +
    '.vz3-acc{display:grid;grid-template-columns:5.6rem repeat(4,1fr);gap:3px;font-size:.8125rem;text-align:center}' +
    '.vz3-acc > span{padding:4px 2px;border-radius:4px;background:var(--paper);border:1px solid var(--line)}' +
    '.vz3-acc > .o{background:var(--ok-soft);color:var(--ok);font-weight:700}' +
    '.vz3-acc > .x{background:var(--bad-soft);color:var(--bad);font-weight:700}' +
    '.vz3-acc > .t{font-family:var(--f-mono);text-align:left;font-weight:700}' +
    '.vz3-acc > .hd{background:none;border:0;color:var(--muted);font-size:.75rem}' +
    '.vz3-big{font-family:var(--f-mono);font-size:1.25rem;font-weight:700;color:var(--accent)}' +
    ASTY() +
    '</style>';

  /* ===== 움직이는 그림(vza3-) : 끝 상태 = 기본 상태, 움직임 줄이기 설정이면 정지 ===== */
  function r1(n) { return Math.round(n * 10) / 10; }
  function ASTY() {
    var s = '@media (max-width:520px){.vz-row > .vza3-mbox{flex-basis:100%}}.vza3-cap{font-size:.8125rem;color:var(--muted);line-height:1.5;text-align:center}' +
      '.vza3-hl,.vza3-out,.vza3-flash,.vza3-pulse{opacity:0}' +
      '.vza3-dash{stroke-dasharray:6 6;animation:vza3-dash 4s linear infinite}@keyframes vza3-dash{from{stroke-dashoffset:48}to{stroke-dashoffset:0}}' +
      '.vza3-sweep{animation:vza3-sweep 6s linear infinite}@keyframes vza3-sweep{from{transform:translateX(0)}to{transform:translateX(var(--sx))}}' +
      '.vza3-flash{animation:vza3-flash 6s linear infinite}@keyframes vza3-flash{0%,10%{opacity:1}22%,100%{opacity:0}}' +
      '.vza3-mv{animation:vza3-mv 7s ease-in-out infinite}@keyframes vza3-mv{0%,25%{transform:translate(var(--dx,0px),var(--dy,0px))}60%,100%{transform:translate(0,0)}}' +
      '.vza3-out{animation:vza3-out 7s ease-in-out infinite}@keyframes vza3-out{0%,45%{opacity:1}58%,100%{opacity:0}}' +
      '.vza3-in2{animation:vza3-in2 7s ease-in-out infinite}@keyframes vza3-in2{0%,50%{opacity:0}62%,100%{opacity:1}}' +
      '.vza3-late{animation:vza3-late 7s ease-in-out infinite}@keyframes vza3-late{0%,62%{opacity:0}75%,100%{opacity:1}}' +
      '.vza3-scan{animation:vza3-scan 6s ease-in-out infinite}@keyframes vza3-scan{0%,100%{transform:translateY(0)}50%{transform:translateY(var(--sy))}}' +
      '.vza3-shoot{animation:vza3-shoot 4s linear infinite}@keyframes vza3-shoot{0%{transform:translateX(0);opacity:0}10%{opacity:1}65%{transform:translateX(var(--sx));opacity:1}75%,100%{transform:translateX(var(--sx));opacity:0}}' +
      '.vza3-cmd{animation:vza3-cmd 6s ease-in-out infinite}@keyframes vza3-cmd{0%{transform:translateX(0);opacity:0}10%{transform:translateX(0);opacity:1}35%,55%{transform:translateX(-50px)}80%,92%{transform:translateX(-80px);opacity:1}100%{transform:translateX(-80px);opacity:0}}' +
      '.vza3-pulse{animation:vza3-pulse 6s ease-in-out infinite}@keyframes vza3-pulse{0%,33%,66%,100%{opacity:0}12%,45%,78%{opacity:1}}' +
      '.vza3-step{animation:vza3-step 8s steps(8,end) infinite}@keyframes vza3-step{from{transform:translateX(0)}to{transform:translateX(272px)}}';
    // a{n}-{k}: n단계 중 k번째로 나타나 끝까지 남음 / h{n}-{k}: k번째 구간에만 강조
    for (var n = 3; n <= 7; n++) for (var k = 1; k <= n; k++) {
      var id = n + '-' + k, a = r1((k - 1) / n * 70), b = r1((k - 1) / n * 100), e = r1(k / n * 100), d = Math.min(8, Math.max(4, n * 1.5));
      s += '.vza3-a' + id + '{animation:vza3-a' + id + ' 7s ease-out infinite}@keyframes vza3-a' + id + '{0%' + (a > 0 ? ',' + a + '%' : '') + '{opacity:0}' + r1(a + 6) + '%,100%{opacity:1}}';
      s += '.vza3-h' + id + '{animation:vza3-h' + id + ' ' + d + 's linear infinite}@keyframes vza3-h' + id + '{0%,' + b + '%,' + e + '%,100%{opacity:0}' + r1(b + 2) + '%,' + r1(e - 2) + '%{opacity:1}}';
      // HTML 흐름 상자: k번째 상자 테두리 강조
      s += '.vza3-fs' + n + ' > div:nth-of-type(' + k + '){animation:vza3-f' + id + ' ' + d + 's linear infinite}@keyframes vza3-f' + id + '{0%,' + b + '%,' + e + '%,100%{box-shadow:none}' + r1(b + 2) + '%,' + r1(e - 2) + '%{box-shadow:0 0 0 2.5px var(--accent)}}';
    }
    return s + '@media (prefers-reduced-motion:reduce){ .vza3-anim, .vza3-anim * { animation:none !important } .vza3-anim .vza3-dot{display:none} }';
  }
  function cv(n) { return n === 'none' ? 'none' : 'var(--' + n + ')'; }
  function SV(w, h, label, inner) { return '<svg class="vz-svg vza3-anim" style="max-width:' + Math.round(w * 1.3) + 'px" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + inner + '</svg>'; }
  function TX(x, y, s, o) {
    o = o || {};
    var a = o.a === 's' ? 'start' : o.a === 'e' ? 'end' : 'middle', st = (o.m ? 'font-family:var(--f-mono);' : '') + (o.st || '');
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 14) + '" text-anchor="' + a + '" fill="' + cv(o.c || 'ink') + '"' + (o.w ? ' font-weight="700"' : '') +
      (o.cls ? ' class="' + o.cls + '"' : '') + (st ? ' style="' + st + '"' : '') + '>' + s + '</text>';
  }
  function SA(o) { return (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + (o.st ? ' style="' + o.st + '"' : ''); }
  function RC(x, y, w, h, o) { o = o || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx == null ? 5 : o.rx) + '" fill="' + cv(o.f || 'paper') + '" stroke="' + cv(o.k || 'line') + '" stroke-width="' + (o.sw || 1.5) + '"' + SA(o) + '/>'; }
  function CI(x, y, r, o) { o = o || {}; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + cv(o.f || 'paper') + '" stroke="' + cv(o.k || 'line') + '" stroke-width="' + (o.sw || 1.5) + '"' + SA(o) + '/>'; }
  function LN(x1, y1, x2, y2, c, o) { o = o || {}; return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + cv(c || 'line') + '" stroke-width="' + (o.sw || 1.5) + '"' + SA(o) + '/>'; }
  function AR(x1, y1, x2, y2, c, o) {
    o = o || {};
    var a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - 9 * Math.cos(a), by = y2 - 9 * Math.sin(a), W = 4.5;
    var p = [x2, y2, bx + W * Math.sin(a), by - W * Math.cos(a), bx - W * Math.sin(a), by + W * Math.cos(a)].map(r1);
    return '<g' + (o.cls ? ' class="' + o.cls + '"' : '') + (o.st ? ' style="' + o.st + '"' : '') + '>' +
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + r1(bx) + '" y2="' + r1(by) + '" stroke="' + cv(c) + '" stroke-width="' + (o.sw || 2) + '"' + (o.flow ? ' class="vza3-dash"' : o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>' +
      '<polygon points="' + p[0] + ',' + p[1] + ' ' + p[2] + ',' + p[3] + ' ' + p[4] + ',' + p[5] + '" fill="' + cv(c) + '"/></g>';
  }
  function G(cls, inner, st) { return '<g class="' + cls + '"' + (st ? ' style="' + st + '"' : '') + '>' + inner + '</g>'; }
  function CAP(s) { return '<div class="vza3-cap">' + s + '</div>'; }

  function K(s) { return '<span class="k">' + s + '</span>'; }
  function B(h, d, c) { return '<div class="vz-box ' + (c || '') + '"><div class="vz-h">' + h + '</div>' + (d ? '<div class="vz-d">' + d + '</div>' : '') + '</div>'; }
  function S(cap, inner) { return '<div class="vz-sec"><div class="vz-cap">' + cap + '</div>' + inner + '</div>'; }
  function R(n) { return '<div class="vz-row c' + n + '">' + [].slice.call(arguments, 1).join('') + '</div>'; }
  function F() { return '<div class="vz-flow">' + [].slice.call(arguments).join('<span class="vz-arr">→</span>') + '</div>'; }
  function FX(sep) { return '<div class="vz-flow">' + [].slice.call(arguments, 1).join('<span class="vz-arr">' + sep + '</span>') + '</div>'; }
  function P(a) { return '<div class="vz-pills">' + a.map(function (x) { return '<span class="vz-pill">' + x + '</span>'; }).join('') + '</div>'; }
  function T(s) { return '<div class="vz-trap"><span>' + s + '</span></div>'; }
  function L(lv, inner, hl) { return '<div class="vz-layer' + (hl ? ' hl' : '') + '"><span class="vz-lv">' + lv + '</span><div>' + inner + '</div></div>'; }
  function ST() { return '<div class="vz-stack">' + [].slice.call(arguments).join('') + '</div>'; }
  function VS(a, b, x) { return '<div class="vz-vs">' + a + '<span class="vz-x">' + (x || 'vs') + '</span>' + b + '</div>'; }
  function M(rows) { return '<div class="vz-meter">' + rows.map(function (r) { return '<span>' + r[0] + '</span><i style="--w:' + r[1] + '%"></i>'; }).join('') + '</div>'; }
  function C(code) { return '<pre class="vz3-pre"><code>' + code + '</code></pre>'; }
  function E(rows) { return '<div class="vz3-evs">' + rows.map(function (r) { return '<div class="vz3-ev"><code>' + r[0] + '</code><span class="vz-arr">→</span><b>' + r[1] + '</b>' + (r[2] ? '<em>' + r[2] + '</em>' : '') + '</div>'; }).join('') + '</div>'; }
  function CELLS(a) { return '<div class="vz3-cells">' + a.map(function (c) { return '<div class="vz3-cell' + (c[2] ? ' hl' : '') + '"><b>' + c[0] + '</b><i>' + c[1] + '</i></div>'; }).join('') + '</div>'; }
  function V() { return '<div class="vz">' + STY + [].slice.call(arguments).join('') + '</div>'; }
  function ICO(svg) { return '<span class="vz-ico"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8">' + svg + '</svg></span>'; }
  function IB(ico, h, d, c) { return '<div class="vz-box ' + (c || '') + '"><div class="vz-ih">' + ico + '<div class="vz-h">' + h + '</div></div>' + (d ? '<div class="vz-d">' + d + '</div>' : '') + '</div>'; }

  /* ===== 움직이는 그림 정의 ===== */
  // 작은 장면 타일: 위에 미니 SVG(160×72), 아래 제목·설명
  function MINI(inner, h, d, c, vh) { return '<div class="vz-box vza3-mbox ' + (c || '') + '"><svg class="vz-svg vza3-anim" style="max-width:220px" viewBox="0 0 160 ' + (vh || 72) + '" role="img" aria-label="' + h.replace(/<[^>]+>/g, '') + '">' + inner + '</svg><div class="vz-h">' + h + '</div>' + (d ? '<div class="vz-d">' + d + '</div>' : '') + '</div>'; }

  var cronSvg = (function () {
    var xs = [8, 66, 124, 182, 240], hd = ['분', '시', '일', '월', '요일'], v1 = ['0', '2', '*', '*', '*'], v2 = ['*/10', '*', '*', '*', '*'], o = '';
    xs.forEach(function (x, i) {
      o += RC(x, 8, 54, 26, { f: 'accent-soft', k: 'accent' }) + TX(x + 27, 26, hd[i], { w: 1 }) +
        RC(x, 38, 54, 28, { k: 'c1' }) + TX(x + 27, 57, v1[i], { m: 1, s: 15, w: 1 }) +
        RC(x, 70, 54, 28, { k: 'c2' }) + TX(x + 27, 89, v2[i], { m: 1, s: 15, w: 1 });
    });
    o += RC(298, 8, 94, 26, { f: 'accent-soft', k: 'accent' }) + TX(345, 26, '명령', { w: 1 }) +
      RC(298, 38, 94, 28, { k: 'c1' }) + TX(345, 57, 'backup.sh', { m: 1, s: 13 }) +
      RC(298, 70, 94, 28, { k: 'c2' }) + TX(345, 89, 'check.sh', { m: 1, s: 13 });
    o += LN(20, 150, 380, 150, 'muted', { sw: 2 }) + TX(20, 124, '10분마다', { a: 's', s: 13, w: 1, c: 'c2' });
    for (var m = 0; m <= 180; m += 10) {
      var x = 20 + 2 * m;
      o += LN(x, 142, x, 150, 'c2', { sw: 2 }) + CI(x, 137, 3.5, { f: 'c2', k: 'c2', cls: 'vza3-flash', st: 'animation-delay:' + r1((x - 20) / 360 * 6) + 's' });
    }
    o += LN(260, 118, 260, 150, 'c1', { sw: 3 }) + TX(260, 110, '매일 02:00', { s: 13, w: 1, c: 'c1' }) + CI(260, 118, 6, { f: 'c1', k: 'c1', cls: 'vza3-flash', st: 'animation-delay:4s' });
    [['00:00', 20], ['01:00', 140], ['02:00', 260], ['03:00', 380]].forEach(function (t) { o += TX(t[1], 168, t[0], { s: 13, c: 'muted', m: 1 }); });
    o += LN(20, 128, 20, 158, 'accent', { sw: 2, cls: 'vza3-sweep vza3-dot', st: '--sx:360px' }) + TX(200, 190, '시간 축은 00:00~03:00 구간만', { s: 13, c: 'muted' });
    return SV(400, 198, 'crontab 다섯 칸과 실행 시각', o);
  })();

  var anaSvg = SV(400, 200, '정적 분석과 동적 분석',
    LN(200, 8, 200, 194, 'line', { dash: '4 4' }) +
    TX(100, 20, '정적 분석', { w: 1, c: 'c1', s: 15 }) + RC(55, 30, 90, 80, { rx: 4 }) +
    [44, 55, 66, 77, 88, 99].map(function (y, i) { return LN(65, y, i % 2 ? 120 : 132, y, i === 3 ? 'bad' : 'muted', { sw: i === 3 ? 3 : 2 }); }).join('') +
    G('vza3-scan', CI(98, 46, 13, { f: 'none', k: 'c1', sw: 2.5 }) + LN(107, 55, 117, 65, 'c1', { sw: 3 }), '--sy:44px') +
    TX(100, 134, '실행 X · 소스 코드 검사', { s: 13 }) + TX(100, 154, '코드 리뷰 · 분석 도구', { s: 13, c: 'muted' }) +
    TX(300, 20, '동적 분석', { w: 1, c: 'c2', s: 15 }) +
    RC(268, 40, 70, 60, { rx: 8, k: 'c2', f: 'c2-soft', sw: 2 }) + TX(303, 75, '실행 중', { s: 13, w: 1 }) +
    AR(212, 70, 264, 70, 'muted') + TX(232, 58, '입력', { s: 13, c: 'muted' }) +
    AR(342, 70, 392, 70, 'c2') + TX(368, 58, '응답', { s: 13, c: 'c2' }) +
    [0, 1.33, 2.66].map(function (d, i) { return CI(214, 70 + (i - 1) * 4, 3.5, { f: 'c4', k: 'c4', cls: 'vza3-shoot vza3-dot', st: '--sx:46px;animation-delay:' + d + 's' }); }).join('') +
    TX(300, 134, '실행하며 입력·응답 관찰', { s: 13 }) + TX(300, 154, '모의 해킹 · 퍼징', { s: 13, c: 'muted' }) +
    TX(300, 174, '퍼징 = 무작위·비정상', { s: 13, c: 'muted' }) + TX(300, 194, '입력을 대량 주입', { s: 13, c: 'muted' }));

  var scopeSvg = SV(400, 178, '전역 변수와 지역 변수 범위',
    RC(4, 4, 392, 170, { rx: 10, k: 'c1', sw: 2 }) + TX(16, 25, '전역 · 함수 밖', { a: 's', w: 1, c: 'c1' }) +
    RC(16, 36, 120, 34, { k: 'c1', f: 'surface' }) + TX(76, 58, '전역 x', { m: 1, w: 1 }) +
    RC(16, 96, 120, 66, { rx: 8, f: 'surface' }) + TX(76, 116, '다른 함수', { s: 13, c: 'muted' }) + TX(76, 150, 'x 사용', { m: 1 }) +
    G('vza3-a3-1', AR(76, 134, 76, 73, 'c1', { flow: 1 }) + TX(84, 89, '어디서나', { a: 's', s: 13, w: 1, c: 'c1' })) +
    RC(156, 36, 228, 126, { rx: 8, k: 'accent', f: 'accent-soft', sw: 2 }) + TX(168, 57, '지역 · 블록 안', { a: 's', w: 1, c: 'accent' }) +
    RC(168, 68, 110, 32, { k: 'accent', f: 'surface', sw: 2 }) + TX(223, 89, '지역 x', { m: 1, w: 1 }) + TX(223, 150, 'x 사용', { m: 1 }) +
    G('vza3-a3-2', AR(185, 140, 139, 64, 'muted', { dash: '4 4', sw: 1.5 }) + LN(156, 98, 168, 110, 'bad', { sw: 2.5 }) + LN(168, 98, 156, 110, 'bad', { sw: 2.5 })) +
    G('vza3-a3-3', AR(223, 136, 223, 103, 'accent', { flow: 1 }) + TX(236, 124, '지역 우선', { a: 's', w: 1, c: 'accent' })));

  var dequeSvg = SV(400, 184, '데크 · Scroll · Shelf', [['데크', '양쪽 삽입·삭제', 1, 1, 1, 1], ['Scroll', '입력 제한', 0, 1, 1, 1], ['Shelf', '출력 제한', 1, 1, 1, 0]].map(function (r, i) {
    var y = 32 + i * 60, o = TX(8, y - 2, r[0], { a: 's', w: 1, s: 15 }) + TX(8, y + 16, r[1], { a: 's', s: 13, c: 'muted' });
    for (var j = 0; j < 4; j++) o += RC(150 + j * 30, y - 13, 30, 26, { rx: 0, f: 'surface' });
    if (r[2]) o += AR(114, y - 7, 146, y - 7, 'c2', { flow: 1 }) + TX(130, y - 14, '삽입', { s: 13, w: 1, c: 'c2' });
    if (r[3]) o += AR(146, y + 7, 114, y + 7, 'c4', { flow: 1 }) + TX(130, y + 24, '삭제', { s: 13, w: 1, c: 'c4' });
    if (r[4]) o += AR(306, y - 7, 274, y - 7, 'c2', { flow: 1 }) + TX(290, y - 14, '삽입', { s: 13, w: 1, c: 'c2' });
    if (r[5]) o += AR(274, y + 7, 306, y + 7, 'c4', { flow: 1 }) + TX(290, y + 24, '삭제', { s: 13, w: 1, c: 'c4' });
    return o;
  }).join(''));

  function NODE(x, y, t, nul, k) { return RC(x, y, 36, 30, { rx: 0, k: k || 'c1', f: 'surface', sw: 2 }) + RC(x + 36, y, 22, 30, { rx: 0, k: k || 'c1', sw: 2 }) + TX(x + 18, y + 21, t, { m: 1, w: 1, s: 15 }) + (nul ? LN(x + 38, y + 28, x + 56, y + 2, 'muted', { sw: 2 }) : CI(x + 47, y + 15, 3, { f: 'ink', k: 'ink' })); }
  var listSvg = SV(400, 152, '연결 리스트 삽입',
    NODE(8, 28, 'A') + NODE(170, 28, 'B') + NODE(330, 28, 'C', 1) +
    AR(55, 43, 168, 43, 'muted', { cls: 'vza3-out' }) + AR(217, 43, 328, 43, 'c1') +
    G('vza3-a4-1', NODE(89, 98, 'N', 0, 'accent') + TX(118, 146, '새 노드', { s: 13, w: 1, c: 'accent' })) +
    AR(140, 113, 190, 61, 'accent', { cls: 'vza3-a4-2' }) + AR(55, 47, 100, 96, 'accent', { cls: 'vza3-a4-4' }) +
    TX(290, 100, '포인터 2개만', { s: 13, c: 'muted' }) + TX(290, 118, '바꾸면 삽입', { s: 13, c: 'muted' }));

  var lvSvg = SV(400, 176, '이진 트리 깊이별 최대 노드 수', (function () {
    var L = [[[130, 24]], [[70, 74], [190, 74]], [[40, 124], [100, 124], [160, 124], [220, 124]]], o = '';
    L.forEach(function (lv, d) {
      var g = '';
      lv.forEach(function (p, i) { if (d) { var q = L[d - 1][i >> 1]; g += LN(q[0], q[1] + 14, p[0], p[1] - 14, 'muted', { sw: 2 }); } g += CI(p[0], p[1], 14, { f: 'accent-soft', k: 'accent', sw: 2 }); });
      o += G('vza3-a4-' + (d + 1), g + TX(266, lv[0][1] + 5, '깊이 ' + (d + 1) + ' : ' + lv.length + '개', { a: 's', s: 15 }));
    });
    return o + G('vza3-a4-4', TX(200, 166, '1 + 2 + 4 = 7 = 2³ − 1', { s: 16, w: 1, c: 'accent' }));
  })());

  var postSvg = (function () {
    var r = '((A*(B+C))-D)', map = [0, 1, 2, 9, 3, 4, 7, 5, 6, 8, 12, 10, 11], o = '';
    function col(ch) { return '+-*'.indexOf(ch) >= 0 ? 'accent' : '()'.indexOf(ch) >= 0 ? 'muted' : 'ink'; }
    function X(i) { return 104 + i * 24; }
    o += TX(8, 44, '1 괄호', { a: 's', w: 1, c: 'muted' }) + TX(8, 96, '2 이동', { a: 's', w: 1, c: 'muted' }) + TX(8, 148, '3 제거', { a: 's', w: 1, c: 'muted' }) +
      LN(92, 64, 412, 64, 'line', { dash: '3 4' }) + LN(92, 116, 412, 116, 'line', { dash: '3 4' });
    r.split('').forEach(function (ch, i) {
      o += TX(X(i), 44, ch, { m: 1, s: 19, w: 1, c: col(ch) }) +
        TX(X(map[i]), 96, ch, { m: 1, s: 19, w: 1, c: col(ch), cls: 'vza3-mv', st: '--dx:' + (i - map[i]) * 24 + 'px' });
    });
    'ABC+*D-'.split('').forEach(function (ch, i) { o += TX(X(i + 3), 148, ch, { m: 1, s: 19, w: 1, c: col(ch), cls: 'vza3-late' }); });
    return SV(420, 162, '중위식을 후위식으로: 연산자가 괄호 오른쪽으로 이동', o);
  })();

  var qSvg = (function () {
    function cells(y, hl) { var o = ''; [10, 20, 30].forEach(function (v, i) { o += RC(150 + i * 50, y, 50, 34, { rx: 0, f: 'surface', k: hl && !i ? 'accent' : 'line', sw: hl && !i ? 2.5 : 1.5 }); if (!(hl && !i)) o += TX(175 + i * 50, y + 23, v, { m: 1, s: 16, w: 1 }); }); return o; }
    function ptr(x, y) { return AR(x, y + 34, x, y + 4, 'accent') + TX(x, y + 50, 'q', { m: 1, w: 1, s: 15, c: 'accent' }); }
    function side(y, a) { return a.map(function (t, i) { return TX(312, y + i * 18, t, { a: 's', s: 13, c: 'muted' }); }).join(''); }
    return SV(400, 222, '*q++ 와 (*q)++ 차이',
      TX(8, 30, '*q++', { a: 's', m: 1, w: 1, s: 17 }) + TX(8, 54, '출력 10', { a: 's', w: 1, c: 'c1' }) + TX(8, 76, '→ *q = 20', { a: 's', m: 1 }) +
      cells(10) + G('vza3-mv', ptr(225, 44), '--dx:-50px') + side(24, ['값 쓰고', '포인터가', '다음 칸']) +
      LN(0, 112, 400, 112, 'line', { dash: '4 4' }) +
      TX(8, 148, '(*q)++', { a: 's', m: 1, w: 1, s: 17 }) + TX(8, 172, '출력 10', { a: 's', w: 1, c: 'c1' }) + TX(8, 194, '→ b[0] = 11', { a: 's', m: 1 }) +
      cells(128, 1) + TX(175, 151, '10', { m: 1, s: 16, w: 1, cls: 'vza3-out' }) + TX(175, 151, '11', { m: 1, s: 16, w: 1, c: 'accent', cls: 'vza3-in2' }) +
      ptr(175, 162) + side(142, ['값 쓰고', '값이', '증가']));
  })();

  var chainSvg = (function () {
    var xs = [7, 111, 215, 319], it = [[0, 0, '원시 코드', 0], [1, 0, '컴파일러', 1], [2, 0, '목적 코드', 0], [3, 0, '링커', 1], [3, 1, '실행 파일', 0], [2, 1, '로더', 1], [1, 1, '메모리', 2]], o = '';
    o += AR(81, 38, 109, 38, 'muted') + AR(185, 38, 213, 38, 'muted') + AR(289, 38, 317, 38, 'muted') + AR(356, 60, 356, 94, 'muted') + AR(319, 118, 291, 118, 'muted') + AR(215, 118, 187, 118, 'muted');
    it.forEach(function (t, i) {
      var x = xs[t[0]], y = t[1] ? 96 : 16;
      o += RC(x, y, 74, 44, t[3] === 1 ? { rx: 14, k: 'c1', f: 'accent-soft', sw: 2 } : t[3] === 2 ? { rx: 4, k: 'c3', f: 'surface', sw: 2 } : { rx: 3 }) +
        TX(x + 37, y + 27, t[2], { w: t[3] === 1 ? 1 : 0 }) +
        RC(x - 3, y - 3, 80, 50, { rx: 8, f: 'none', k: 'accent', sw: 3, cls: 'vza3-hl vza3-h7-' + (i + 1) });
    });
    return SV(400, 146, '원시 코드에서 메모리까지', o);
  })();

  var batchSvg = (function () {
    var x0 = 118, x1 = 392, W = x1 - x0, o = '';
    function run(x, y, k) { return RC(x - 11, y - 8, 22, 16, { rx: 3, k: k, f: 'surface', sw: 2 }) + RC(x - 11, y - 8, 22, 16, { rx: 3, k: k, f: k, cls: 'vza3-flash', st: 'animation-delay:' + r1((x - x0) / W * 6) + 's' }); }
    [['정기', 'c1', 40], ['이벤트', 'c2', 96], ['온디맨드', 'c3', 152]].forEach(function (r) { o += TX(8, r[2] + 5, r[0], { a: 's', w: 1, s: 15, c: r[1] }) + LN(x0, r[2], x1, r[2], 'line', { sw: 2 }); });
    o += TX(255, 20, '정한 시점 (매일·매월)', { s: 13, c: 'muted' });
    [150, 215, 280, 345].forEach(function (x) { o += run(x, 40, 'c1'); });
    o += '<polygon points="200,86 209,102 191,102" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>' + TX(200, 78, '조건 발생', { s: 13, w: 1, c: 'c2' }) + run(236, 96, 'c2');
    o += CI(290, 136, 5, { f: 'c3', k: 'c3' }) + '<path d="M281 152q9-14 18 0" fill="none" stroke="var(--c3)" stroke-width="2.5"/>' + TX(290, 124, '사용자 요청', { s: 13, w: 1, c: 'c3' }) + run(324, 152, 'c3');
    o += LN(x0, 26, x0, 164, 'accent', { sw: 2, cls: 'vza3-sweep vza3-dot', st: '--sx:' + W + 'px' });
    return SV(400, 170, '배치 세 가지가 실행되는 때', o);
  })();

  var libSvg = (function () {
    var o = G('vza3-a3-3', RC(4, 4, 392, 162, { rx: 10, k: 'accent', f: 'accent-soft', sw: 2 }) + TX(16, 26, '라이브러리', { a: 's', w: 1, c: 'accent', s: 15 }) + TX(104, 26, '자주 쓰는 함수·클래스 모음', { a: 's', s: 13, c: 'muted' }));
    [16, 206].forEach(function (px, pi) {
      o += G('vza3-a3-2', RC(px, 38, 178, 118, { rx: 8, k: 'c2', f: 'surface', sw: 2 }) + TX(px + 12, 58, '패키지', { a: 's', w: 1, c: 'c2' }) + TX(px + 66, 58, '모듈 묶음', { a: 's', s: 13, c: 'muted' }));
      var m = '';
      [0, 1, 2].forEach(function (j) { var x = px + 12 + j * 56; m += '<path d="M' + x + ' 68h34l10 10v44h-44z" fill="var(--paper)" stroke="var(--c1)" stroke-width="1.5"/>' + TX(x + 22, 102, '모듈', { s: 13 }); });
      if (!pi) m += TX(px + 12, 146, '모듈 = 파일 하나', { a: 's', s: 13, w: 1, c: 'c1' });
      o += G('vza3-a3-1', m);
    });
    return SV(400, 170, '모듈 · 패키지 · 라이브러리 포함 관계', o);
  })();

  var pfSvg = (function () {
    var s = '[  2.50][ab   ][0042]', o = '', W = 19, x0 = 10, grp = [[1, 6, '%6.2f', '2.5'], [9, 5, '%-5s', '"ab"'], [16, 4, '%04d', '42']];
    function gi(i) { for (var g = 0; g < 3; g++) if (i >= grp[g][0] && i < grp[g][0] + grp[g][1]) return g; return -1; }
    s.split('').forEach(function (ch, i) {
      var g = gi(i), pad = (g === 0 && i < 3) || (g === 1 && i >= 11), zero = g === 2 && i < 18;
      var cell = RC(x0 + i * W, 34, W, 32, { rx: 0, f: pad ? 'c2-soft' : zero ? 'c4-soft' : 'surface', k: g < 0 ? 'line' : 'muted', sw: 1 }) + (ch === ' ' ? '' : TX(x0 + i * W + W / 2, 56, ch, { m: 1, s: 17, w: 1, c: g < 0 ? 'muted' : 'ink' }));
      o += g < 0 ? cell : G('vza3-a3-' + (g + 1), cell);
    });
    grp.forEach(function (g, k) {
      var x = x0 + g[0] * W, w = g[1] * W, c = r1(x + w / 2);
      o += G('vza3-a3-' + (k + 1), TX(c, 24, g[3], { s: 13, c: 'muted', m: 1 }) + '<path d="M' + (x + 2) + ' 72v6h' + (w - 4) + 'v-6" fill="none" stroke="var(--accent)" stroke-width="1.5"/>' +
        TX(c, 96, g[2], { m: 1, w: 1, s: 15, c: 'accent' }) + TX(c, 114, g[1] + '칸', { s: 13, c: 'muted' }));
    });
    return SV(420, 122, 'printf 서식 폭', o);
  })();

  var unixSvg = SV(400, 196, 'UNIX 구조: 커널 · 쉘 · 유틸리티',
    CI(130, 100, 90, { k: 'c3', sw: 2 }) + CI(130, 100, 62, { f: 'surface', k: 'c2', sw: 2 }) + CI(130, 100, 34, { f: 'accent-soft', k: 'c1', sw: 2 }) +
    TX(130, 28, '유틸리티', { w: 1, c: 'c3' }) + TX(130, 58, '쉘', { w: 1, c: 'c2' }) + TX(130, 108, '커널', { w: 1, s: 16, c: 'c1' }) +
    TX(238, 76, '명령', { s: 13, c: 'muted' }) + AR(250, 88, 226, 88, 'muted', { sw: 1.5 }) + CI(226, 88, 5, { f: 'accent', k: 'accent', cls: 'vza3-cmd vza3-dot' }) +
    TX(262, 40, '유틸리티', { a: 's', w: 1, c: 'c3' }) +
    TX(262, 100, '쉘', { a: 's', w: 1, c: 'c2' }) + TX(262, 118, '명령어 해석기', { a: 's', s: 13 }) +
    TX(262, 156, '커널', { a: 's', w: 1, c: 'c1' }) + TX(262, 174, '프로세스·메모리 관리', { a: 's', s: 13 }));

  var locSvg = (function () {
    function row(y) { var s = ''; for (var i = 0; i < 8; i++) s += RC(120 + i * 34, y, 34, 30, { rx: 0, f: 'surface', sw: 1 }) + TX(137 + i * 34, y + 20, i, { m: 1, s: 13, c: 'muted' }); return s; }
    return SV(400, 166, '시간 구역성과 공간 구역성',
      TX(8, 50, '시간 구역성', { a: 's', w: 1, c: 'c1' }) + row(30) +
      '<path d="M196 28C188 6 222 6 214 26" fill="none" stroke="var(--c1)" stroke-width="2"/><polygon points="214,31 209,22 218,23" fill="var(--c1)"/>' +
      RC(188, 30, 34, 30, { rx: 0, f: 'none', k: 'accent', sw: 3, cls: 'vza3-pulse' }) +
      TX(120, 80, '반복문 · 스택 · 카운팅', { a: 's', s: 13, c: 'muted' }) +
      TX(8, 130, '공간 구역성', { a: 's', w: 1, c: 'c2' }) + row(110) +
      RC(120, 110, 34, 30, { rx: 0, f: 'none', k: 'accent', sw: 3, cls: 'vza3-step' }) +
      TX(120, 160, '배열 순회 · 순차 코드', { a: 's', s: 13, c: 'muted' }));
  })();

  var semSvg = (function () {
    var X = [4, 136, 268], o = '';
    function sbox(x, tok, zero) { return RC(x + 10, 50, 44, 34, { k: 'accent', f: 'surface', sw: 2 }) + TX(x + 32, 102, 'S', { m: 1, w: 1, c: 'accent' }) + (tok ? CI(x + 32, 67, 8, { f: 'ok', k: 'ok' }) : '') + (zero ? TX(x + 32, 73, '0', { m: 1, w: 1, s: 16, c: 'bad' }) : ''); }
    function proc(x, y, t, wait) { return CI(x, y, 15, { f: wait ? 'paper' : 'c2-soft', k: wait ? 'bad' : 'c2', sw: 2, dash: wait ? '4 3' : '' }) + TX(x, y + 5, t, { s: 13, w: 1 }); }
    X.forEach(function (x, i) { o += RC(x, 6, 124, 160, { rx: 8 }); });
    o += TX(68, 28, 'P 연산', { w: 1, c: 'c1' }) + sbox(4) + AR(58, 67, 86, 67, 'ok') + proc(104, 67, 'P1') + CI(104, 44, 6, { f: 'ok', k: 'ok' }) + TX(68, 130, 'S 감소', { w: 1 }) + TX(68, 150, '자원 얻기', { s: 13, c: 'muted' });
    o += TX(200, 28, 'P 연산 · S = 0', { w: 1, c: 'bad' }) + sbox(136, 0, 1) + AR(220, 67, 194, 67, 'bad', { dash: '4 3' }) + proc(236, 67, 'P2', 1) + TX(200, 130, '없으면 대기', { w: 1, c: 'bad' });
    o += TX(332, 28, 'V 연산', { w: 1, c: 'c2' }) + sbox(268, 1) + proc(368, 50, 'P1') + AR(352, 54, 326, 62, 'ok') + proc(368, 102, 'P2') + AR(324, 82, 352, 98, 'c2') + TX(332, 130, 'S 증가 · 깨움', { w: 1 }) + TX(332, 150, '반납', { s: 13, c: 'muted' });
    X.forEach(function (x, i) { o += RC(x, 6, 124, 160, { rx: 8, f: 'none', k: 'accent', sw: 3, cls: 'vza3-hl vza3-h3-' + (i + 1) }); });
    return SV(400, 172, '세마포어 P · V 연산', o);
  })();

  var clsSvg = (function () {
    function X(v) { return r1(16 + v * 1.4); }
    var C = [['A', 0, 128, 'accent-soft', 'accent', '0 ~ 127 · 대규모 (/8)'], ['B', 128, 192, 'c2-soft', 'c2', '128 ~ 191 · 중규모 (/16)'], ['C', 192, 224, 'c4-soft', 'c4', '192 ~ 223 · 소규모 (/24)'], ['D', 224, 240, 'ok-soft', 'ok', '224 ~ 239 · 멀티캐스트'], ['E', 240, 256, 'bad-soft', 'bad', '240 ~ 255 · 실험용']], o = '';
    C.forEach(function (c, i) {
      o += G('vza3-a5-' + (i + 1), RC(X(c[1]), 30, r1(X(c[2]) - X(c[1])), 32, { rx: 0, f: c[3], k: c[4] }) + TX(r1((X(c[1]) + X(c[2])) / 2), 52, c[0], { w: 1, s: 16, c: c[4] }) +
        RC(16, 96 + i * 20, 14, 14, { rx: 2, f: c[3], k: c[4] }) + TX(38, 108 + i * 20, '<tspan font-weight="700">' + c[0] + '</tspan> ' + c[5], { a: 's' }));
    });
    [[0, 80], [128, 80], [192, 80], [224, 80], [240, 22], [256, 80]].forEach(function (b) { o += TX(X(b[0]), b[1], b[0] === 256 ? 255 : b[0], { s: 13, m: 1, c: 'muted' }); });
    return SV(400, 196, 'IPv4 클래스별 첫 옥텟 범위', o);
  })();

  // 단계 흐름: 강조가 상자를 차례로 따라감 (HTML 흐름 상자용)
  function FA() { var a = [].slice.call(arguments); return '<div class="vz-flow vza3-anim vza3-fs' + a.length + '">' + a.join('<span class="vz-arr">→</span>') + '</div>'; }
  function DBC(x, y, w, h, k) { return '<path d="M' + x + ' ' + y + 'v' + h + 'a' + (w / 2) + ' 6 0 0 0 ' + w + ' 0v-' + h + '" fill="var(--surface)" stroke="var(--' + k + ')" stroke-width="2"/><ellipse cx="' + (x + w / 2) + '" cy="' + y + '" rx="' + (w / 2) + '" ry="6" fill="var(--paper)" stroke="var(--' + k + ')" stroke-width="2"/>'; }
  function DOC(x, y, w, h, k) { return '<path d="M' + x + ' ' + y + 'h' + (w - 7) + 'l7 7v' + (h - 7) + 'h-' + w + 'z" fill="var(--paper)" stroke="var(--' + (k || 'muted') + ')" stroke-width="1.5"/>'; }
  function XM(x, y, c) { return LN(x - 6, y - 6, x + 6, y + 6, c || 'bad', { sw: 2.5 }) + LN(x + 6, y - 6, x - 6, y + 6, c || 'bad', { sw: 2.5 }); }
  function PC(x, y, t, o) { o = o || {}; return CI(x, y, 13, { f: o.f || 'c2-soft', k: o.k || 'c2', sw: 2, dash: o.dash }) + TX(x, y + 5, t, { s: 13, w: 1 }); }
  function RS(x, y, t, k) { return RC(x - 13, y - 13, 26, 26, { rx: 3, k: k || 'c4', f: 'c4-soft', sw: 2 }) + TX(x, y + 5, t, { s: 13, w: 1 }); }

  /* 2: 약점 장면 */
  var mSql = RC(4, 20, 92, 28, { f: 'surface' }) + TX(50, 39, "' OR 1=1", { m: 1, s: 13, w: 1, c: 'bad' }) + AR(98, 34, 120, 34, 'bad', { flow: 1 }) + DBC(124, 22, 32, 28, 'bad') + RC(120, 12, 40, 46, { rx: 6, f: 'none', k: 'bad', sw: 2.5, cls: 'vza3-pulse' }) + TX(80, 68, '입력이 명령으로', { s: 13, c: 'muted' });
  var mXss = RC(4, 8, 152, 32, { f: 'surface' }) + TX(80, 30, '&lt;script&gt;', { m: 1, s: 14, w: 1, c: 'bad', cls: 'vza3-out' }) + TX(80, 30, '&amp;lt;script&amp;gt;', { m: 1, s: 13, w: 1, c: 'ok', cls: 'vza3-in2' }) + TX(80, 62, '글자로만 보이게 변환', { s: 13, c: 'muted' });
  var mPath = RC(30, 6, 100, 22, { k: 'bad', f: 'bad-soft' }) + TX(80, 22, '상위 폴더', { s: 13, w: 1, c: 'bad' }) + RC(30, 46, 100, 22, { f: 'surface' }) + TX(80, 62, '허용 폴더', { s: 13 }) + AR(80, 46, 80, 29, 'bad', { flow: 1 }) + TX(108, 42, '../', { m: 1, s: 13, w: 1, c: 'bad' }) + XM(54, 37);
  var mUp = RC(84, 4, 72, 64, { rx: 6, k: 'c3', f: 'surface', sw: 2 }) + TX(120, 20, '서버', { s: 13, c: 'muted' }) + G('vza3-mv', DOC(96, 30, 20, 26, 'bad') + TX(138, 48, '.jsp', { m: 1, s: 13, w: 1, c: 'bad' }), '--dx:-88px') + XM(106, 43, 'ok') + TX(40, 66, '실행 X', { s: 13, w: 1, c: 'ok' });
  var mErr = RC(4, 6, 104, 46, { f: 'surface' }) + G('vza3-out', TX(56, 25, 'SQL error', { m: 1, s: 13, c: 'bad', w: 1 }) + TX(56, 43, 'at line 42', { m: 1, s: 13, c: 'bad' })) + TX(56, 34, '오류 발생', { s: 14, w: 1, c: 'ok', cls: 'vza3-in2' }) + AR(108, 28, 128, 28, 'muted', { flow: 1 }) + DOC(130, 12, 26, 34) + TX(143, 64, '로그', { s: 13, w: 1 });

  var restSvg = SV(400, 118, 'REST 요청과 응답',
    RC(6, 30, 84, 50, { rx: 8, k: 'c1', f: 'surface', sw: 2 }) + TX(48, 60, '클라이언트', { s: 13, w: 1 }) +
    RC(310, 30, 84, 50, { rx: 8, k: 'c2', f: 'surface', sw: 2 }) + TX(352, 60, '서버', { s: 13, w: 1 }) +
    G('vza3-a3-1', AR(94, 42, 306, 42, 'c1', { flow: 1 }) + TX(200, 34, '<tspan fill="var(--c2)">GET</tspan> <tspan fill="var(--c1)">/items/7</tspan>', { m: 1, w: 1 })) +
    G('vza3-a3-2', AR(306, 70, 94, 70, 'c3', { flow: 1 }) + TX(200, 90, '200 OK · <tspan fill="var(--c3)">{ JSON }</tspan>', { m: 1, w: 1 })) +
    TX(200, 108, '자원 URI + 행위 HTTP 메서드 + 표현 JSON·XML', { s: 13, c: 'muted' }));

  /* 3: 형 변환 */
  var mAuto = RC(84, 14, 68, 44, { rx: 6, k: 'c1', f: 'surface', sw: 2 }) + TX(118, 70, '큰 형', { s: 13, w: 1 }) + G('vza3-mv', RC(100, 26, 36, 22, { rx: 4, k: 'c1', f: 'c2-soft' }) + TX(118, 42, '작은', { s: 13 }), '--dx:-88px');
  var mCast = TX(40, 34, '3.9', { m: 1, s: 16, w: 1 }) + AR(60, 29, 84, 29, 'c4') + TX(72, 18, '(int)', { m: 1, s: 13, c: 'c4' }) + TX(104, 34, '3', { m: 1, s: 16, w: 1, c: 'c4' }) +
    G('vza3-out', TX(124, 34, '.9', { m: 1, s: 16, w: 1, c: 'bad' })) + TX(124, 62, '.9 버림', { s: 13, c: 'bad', w: 1, cls: 'vza3-in2' });

  /* 4: 선형 vs 비선형 */
  var mLin = [20, 60, 100, 140].map(function (x, i) { return (i ? LN(x - 27, 36, x - 13, 36, 'muted', { sw: 2 }) : '') + CI(x, 36, 13, { f: 'accent-soft', k: 'c1', sw: 2 }) + CI(x, 36, 13, { f: 'none', k: 'accent', sw: 3.5, cls: 'vza3-hl vza3-h4-' + (i + 1) }); }).join('') + TX(80, 66, '한 줄로 하나씩', { s: 13, c: 'muted' });
  var mNon = LN(80, 18, 44, 48, 'muted', { sw: 2 }) + LN(80, 18, 116, 48, 'muted', { sw: 2 }) + LN(44, 48, 116, 48, 'c2', { sw: 2, dash: '4 3' }) +
    [[80, 18, 1], [44, 48, 2], [116, 48, 2]].map(function (p) { return CI(p[0], p[1], 12, { f: 'c2-soft', k: 'c2', sw: 2 }) + CI(p[0], p[1], 12, { f: 'none', k: 'accent', sw: 3.5, cls: 'vza3-hl vza3-h3-' + p[2] }); }).join('') + TX(80, 70, '갈래 · 여러 연결', { s: 13, c: 'muted' });

  /* 12: extends vs implements */
  var mExt = RC(8, 6, 60, 24, { k: 'c1', f: 'surface' }) + TX(38, 23, '부모', { s: 13 }) + RC(92, 6, 60, 24, { k: 'line', f: 'surface', dash: '4 3' }) + TX(122, 23, '부모2', { s: 13, c: 'muted' }) +
    RC(50, 46, 60, 24, { k: 'c1', f: 'c2-soft', sw: 2 }) + TX(80, 63, '자식', { s: 13, w: 1 }) + AR(70, 46, 46, 32, 'c1', { flow: 1 }) + LN(90, 46, 112, 32, 'muted', { dash: '3 3' }) + XM(101, 39);
  var mImp = RC(8, 6, 60, 24, { k: 'c2', f: 'surface', dash: '4 3' }) + TX(38, 23, 'I1', { s: 13, m: 1 }) + RC(92, 6, 60, 24, { k: 'c2', f: 'surface', dash: '4 3' }) + TX(122, 23, 'I2', { s: 13, m: 1 }) +
    RC(50, 46, 60, 24, { k: 'c2', f: 'c2-soft', sw: 2 }) + TX(80, 63, '클래스', { s: 13, w: 1 }) + AR(70, 46, 46, 32, 'c2', { flow: 1 }) + AR(90, 46, 114, 32, 'c2', { flow: 1 });

  /* 20: 비선점 vs 선점 (시간 막대) */
  function BAR(x, w, t, k, cls) { return G(cls, RC(x, 28, w, 24, { rx: 3, k: k, f: k === 'c1' ? 'accent-soft' : 'c2-soft', sw: 2 }) + TX(x + w / 2, 45, t, { s: 13, w: 1 })); }
  var mNp = LN(4, 52, 156, 52, 'muted') + BAR(6, 90, 'P1', 'c1', 'vza3-a3-1') + BAR(96, 58, 'P2', 'c2', 'vza3-a3-2') + TX(50, 18, 'P2 도착', { s: 13, c: 'c2' }) + AR(50, 20, 50, 27, 'c2', { sw: 1.5 }) + TX(80, 70, '끝날 때까지 안 뺏김', { s: 13, c: 'muted' });
  var mPr = LN(4, 52, 156, 52, 'muted') + BAR(6, 44, 'P1', 'c1', 'vza3-a3-1') + BAR(50, 56, 'P2', 'c2', 'vza3-a3-2') + BAR(106, 48, 'P1', 'c1', 'vza3-a3-3') + TX(50, 18, 'P2 도착', { s: 13, c: 'c2' }) + AR(50, 20, 50, 27, 'c2', { sw: 1.5 }) + TX(80, 70, '중간에 CPU 뺏음', { s: 13, c: 'muted' });

  /* 21: 교착 4조건 */
  var mMx = PC(24, 34, 'P1') + LN(37, 34, 67, 34, 'c4', { sw: 2.5 }) + RS(80, 34, 'R') + PC(136, 34, 'P2', { f: 'paper', k: 'bad', dash: '4 3' }) + AR(123, 34, 96, 34, 'bad', { flow: 1 }) + XM(110, 22) + TX(80, 66, '한 번에 하나만', { s: 13, c: 'muted' });
  var mHw = RS(22, 34, 'R1') + LN(35, 34, 67, 34, 'c4', { sw: 2.5 }) + PC(80, 34, 'P') + AR(93, 34, 123, 34, 'bad', { flow: 1 }) + RS(138, 34, 'R2', 'bad') + TX(80, 66, '쥔 채 기다림', { s: 13, c: 'muted' });
  var mNp2 = PC(24, 34, 'P1') + LN(37, 34, 67, 34, 'c4', { sw: 2.5 }) + RS(80, 34, 'R') + PC(136, 34, 'P2') + AR(123, 34, 96, 34, 'bad', { flow: 1 }) + XM(110, 22) + TX(80, 66, '강제로 못 뺏음', { s: 13, c: 'muted' });
  var mCy = PC(30, 36, 'P1') + PC(130, 36, 'P2') +
    '<path d="M42 28Q80 0 118 28" fill="none" stroke="var(--bad)" stroke-width="2" class="vza3-dash"/><polygon points="120,30 109,27 114,21" fill="var(--bad)"/>' +
    '<path d="M118 44Q80 72 42 44" fill="none" stroke="var(--bad)" stroke-width="2" class="vza3-dash"/><polygon points="40,42 51,45 46,51" fill="var(--bad)"/>' + TX(80, 40, '원', { s: 13, c: 'bad', w: 1 });

  /* 26: IPv4 vs IPv6 길이, NAT */
  var ipLenSvg = SV(400, 102, 'IPv4 32비트와 IPv6 128비트 길이 비교', (function () {
    var o = TX(8, 30, 'IPv4', { a: 's', w: 1, c: 'c1' }), u = 2.6;
    for (var i = 0; i < 4; i++) o += G('vza3-a5-1', RC(60 + i * 8 * u, 16, 8 * u, 20, { rx: 0, k: 'c1', f: 'accent-soft' }));
    o += TX(60 + 32 * u + 8, 31, '32비트', { a: 's', s: 13, w: 1, c: 'c1' }) + TX(8, 72, 'IPv6', { a: 's', w: 1, c: 'c2' });
    for (var j = 0; j < 8; j++) o += G('vza3-a5-' + (j < 2 ? 2 : j < 4 ? 3 : j < 6 ? 4 : 5), RC(60 + j * 16 * u, 58, 16 * u, 20, { rx: 0, k: 'c2', f: 'c2-soft' }));
    return o + TX(394, 96, '128비트 = 4배', { a: 'e', s: 13, w: 1, c: 'c2' });
  })());
  var natSvg = SV(400, 132, 'NAT: 사설 IP와 공인 IP 변환',
    [20, 56, 92].map(function (y) { return RC(8, y - 12, 44, 24, { rx: 4, k: 'c1', f: 'surface' }) + TX(30, y + 5, 'PC', { s: 13 }) + AR(54, y, 156, 60, 'c1', { flow: 1, sw: 1.5 }); }).join('') +
    RC(160, 40, 80, 40, { rx: 8, k: 'accent', f: 'accent-soft', sw: 2 }) + TX(200, 66, 'NAT', { w: 1, s: 15 }) +
    AR(244, 54, 330, 54, 'c2', { flow: 1 }) + AR(330, 68, 244, 68, 'c2', { flow: 1 }) +
    RC(334, 40, 60, 40, { rx: 20, k: 'c2', f: 'surface', sw: 2 }) + TX(364, 66, '인터넷', { s: 13 }) +
    TX(30, 126, '사설 IP', { s: 13, w: 1, c: 'c1' }) + TX(287, 96, '공인 IP', { s: 13, w: 1, c: 'c2' }) + TX(287, 46, '⇄', { s: 14, c: 'muted' }));

  /* 27: TCP vs UDP, 주소·제어 */
  function ENDS(o) { return LN(14, 6, 14, 70, 'muted', { sw: 2 }) + LN(146, 6, 146, 70, 'muted', { sw: 2 }) + TX(14, 84, 'A', { s: 13, w: 1 }) + TX(146, 84, 'B', { s: 13, w: 1 }) + o; }
  var mTcp = ENDS(G('vza3-a3-1', AR(16, 12, 144, 26, 'c1') + TX(80, 14, '데이터 1', { s: 13 })) + G('vza3-a3-2', AR(144, 34, 16, 48, 'ok') + TX(80, 36, 'ACK', { s: 13, c: 'ok', w: 1 })) + G('vza3-a3-3', AR(16, 54, 144, 68, 'c1') + TX(80, 56, '데이터 2', { s: 13 })));
  var mUdp = ENDS(G('vza3-a3-1', AR(16, 12, 144, 22, 'c2')) + G('vza3-a3-2', LN(16, 34, 96, 41, 'c2', { sw: 2, dash: '4 3' }) + XM(104, 42)) + G('vza3-a3-3', AR(16, 56, 144, 66, 'c2')) + TX(80, 84, '확인 없이 계속', { s: 13, c: 'muted' }));
  function MAP2(a, b, k) { return RC(4, 18, 52, 30, { rx: 5, k: k, f: 'surface', sw: 2 }) + TX(30, 38, a, { m: 1, s: 13, w: 1 }) + AR(60, 33, 100, 33, k, { flow: 1 }) + RC(104, 18, 52, 30, { rx: 5, k: k, f: 'surface', sw: 2 }) + TX(130, 38, b, { m: 1, s: 13, w: 1 }); }
  var mPing = TX(20, 40, 'A', { w: 1 }) + TX(140, 40, 'B', { w: 1 }) + AR(30, 26, 130, 26, 'c4', { flow: 1 }) + AR(130, 46, 30, 46, 'c4', { flow: 1 }) + TX(80, 20, 'ping', { m: 1, s: 13, c: 'c4' });
  var mIgmp = PC(20, 36, 'S', { f: 'c4-soft', k: 'c4' }) + '<ellipse cx="118" cy="36" rx="38" ry="32" fill="none" stroke="var(--c4)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
    [[110, 14], [132, 36], [110, 58]].map(function (p) { return AR(34, 36, p[0] - 9, p[1], 'c4', { flow: 1, sw: 1.5 }) + CI(p[0], p[1], 7, { f: 'c4-soft', k: 'c4' }); }).join('') + TX(146, 72, '그룹', { s: 13, c: 'c4', w: 1, a: 'e' });

  /* ===== 글자 칸 → 미니 장면 (vza3-t-) ===== */
  // TRIP: 점(inner, pts[0] 에 그림)이 꺾은선 pts 를 따라 이동. 구간 시간 = 길이에 비례. 움직임 멈춤 = 출발점.
  var TN = 0;
  function TRIP(pts, dur, inner) {
    var n = 'vza3-t-p' + (++TN), L = [0], t = 0, i, kf, x0 = pts[0][0], y0 = pts[0][1];
    for (i = 1; i < pts.length; i++) { t += Math.sqrt(Math.pow(pts[i][0] - pts[i - 1][0], 2) + Math.pow(pts[i][1] - pts[i - 1][1], 2)); L.push(t); }
    function at(p, q, op) { return r1(p) + '%{transform:translate(' + r1(q[0] - x0) + 'px,' + r1(q[1] - y0) + 'px);opacity:' + op + '}'; }
    kf = at(0, pts[0], 0) + at(4, pts[0], 1);
    for (i = 1; i < pts.length; i++) kf += at(4 + L[i] / t * 80, pts[i], 1);
    kf += at(94, pts[pts.length - 1], 1) + at(100, pts[pts.length - 1], 0);
    return '<style>.' + n + '{animation:' + n + ' ' + dur + 's linear infinite}@keyframes ' + n + '{' + kf + '}</style>' + G(n, inner);
  }
  function DOT(p, k) { return CI(p[0], p[1], 4, { f: k || 'accent', k: k || 'accent' }); }

  /* 1: Spring · 라이브러리 vs 프레임워크 */
  var tDi = RC(6, 8, 64, 56, { rx: 6, f: 'none', k: 'c1', dash: '4 3' }) + TX(38, 24, '컨테이너', { s: 13, w: 1, c: 'c1' }) +
    RC(92, 8, 62, 56, { rx: 6, k: 'c2', f: 'surface', sw: 2 }) + TX(123, 24, 'A', { m: 1, w: 1, s: 14 }) + RC(106, 32, 34, 24, { rx: 3, f: 'paper', k: 'line', dash: '3 3' }) +
    G('vza3-mv', RC(106, 32, 34, 24, { rx: 3, f: 'accent-soft', k: 'accent', sw: 2 }) + TX(123, 49, 'B', { m: 1, w: 1, s: 14 }), '--dx:-85px') + AR(72, 44, 90, 44, 'accent', { cls: 'vza3-late' });
  var tAop = [60, 92, 124].map(function (x) { return RC(x, 6, 28, 58, { rx: 3, k: 'muted', f: 'surface' }); }).join('') +
    G('vza3-a3-2', RC(8, 16, 146, 16, { rx: 3, f: 'accent-soft', k: 'accent' }) + TX(12, 29, '로깅', { a: 's', s: 13, w: 1, c: 'accent' })) +
    G('vza3-a3-3', RC(8, 40, 146, 16, { rx: 3, f: 'c4-soft', k: 'c4' }) + TX(12, 53, '보안', { a: 's', s: 13, w: 1, c: 'c4' })) + TX(106, 77, '핵심 로직', { s: 13, c: 'muted' });
  function CALL(top, bot, up, k) {
    var a = up ? [[80, 52], [80, 30]] : [[80, 30], [80, 52]];
    return RC(30, 4, 100, 26, { rx: 5, k: up ? 'accent' : 'c1', f: 'surface', sw: 2 }) + TX(80, 22, top, { s: 13, w: 1 }) +
      RC(30, 54, 100, 26, { rx: 5, k: up ? 'c1' : 'accent', f: 'surface', sw: 2 }) + TX(80, 72, bot, { s: 13, w: 1 }) +
      AR(a[0][0], a[0][1], a[1][0], a[1][1], k) + TX(90, 46, '호출', { a: 's', s: 13, w: 1, c: k }) + TRIP(a, 4, DOT(a[0], k));
  }
  var tLib = CALL('내 코드', '라이브러리', 0, 'c1'), tFw = CALL('내 코드', '프레임워크', 1, 'accent');

  /* 2: DAO · DTO · VO */
  var tDao = RC(8, 20, 52, 30, { rx: 5, k: 'c1', f: 'surface', sw: 2 }) + TX(34, 40, 'DAO', { m: 1, w: 1, s: 13 }) + DBC(112, 18, 36, 30, 'c1') + TX(130, 64, 'DB', { s: 13, c: 'muted' }) +
    AR(62, 28, 108, 28, 'c1', { flow: 1 }) + AR(108, 44, 62, 44, 'c1', { flow: 1 });
  function ENV(x, y) { return RC(x, y, 24, 16, { rx: 2, f: 'c2-soft', k: 'c2', sw: 2 }) + '<path d="M' + x + ' ' + y + 'l12 9l12-9" fill="none" stroke="var(--c2)" stroke-width="1.5"/>'; }
  var tDto = RC(4, 14, 40, 40, { rx: 5, k: 'muted', f: 'surface' }) + TX(24, 39, '계층', { s: 13 }) + RC(116, 14, 40, 40, { rx: 5, k: 'muted', f: 'surface' }) + TX(136, 39, '계층', { s: 13 }) +
    LN(46, 34, 114, 34, 'line', { dash: '3 3' }) + TRIP([[50, 26], [86, 26]], 4, ENV(50, 26)) + TX(80, 68, 'DTO 에 담아 전달', { s: 13, c: 'muted' });
  var tVo = RC(30, 12, 50, 34, { rx: 5, k: 'c3', f: 'surface', sw: 2 }) + TX(55, 35, '7', { m: 1, w: 1, s: 16 }) +
    RC(88, 26, 16, 14, { rx: 2, f: 'c3', k: 'c3' }) + '<path d="M91 26v-5a5 5 0 0 1 10 0v5" fill="none" stroke="var(--c3)" stroke-width="2"/>' +
    TX(140, 34, '= 9', { m: 1, w: 1, s: 13, c: 'bad' }) + AR(124, 30, 108, 30, 'bad', { dash: '3 3' }) + G('vza3-late', XM(116, 46)) + TX(70, 66, '읽기만', { s: 13, c: 'muted' });

  /* 3: 증감 */
  function VBOX(x, nm) { return RC(x, 16, 40, 30, { rx: 4, f: 'surface', k: 'muted' }) + TX(x + 20, 64, nm, { m: 1, s: 13, c: 'muted' }); }
  var tPost = VBOX(16, 'x') + VBOX(104, 'y') + TX(36, 37, '5', { m: 1, w: 1, s: 16, cls: 'vza3-out' }) + TX(36, 37, '6', { m: 1, w: 1, s: 16, c: 'c1', cls: 'vza3-in2' }) + TX(36, 11, '+1', { m: 1, s: 13, w: 1, c: 'c1', cls: 'vza3-in2' }) +
    G('vza3-a4-2', AR(58, 31, 102, 31, 'c1') + TX(80, 24, '먼저 씀', { s: 13, c: 'c1' }) + TX(124, 37, '5', { m: 1, w: 1, s: 16, c: 'c1' }));
  var tPre = VBOX(16, 'x') + VBOX(104, 'z') + TX(36, 37, '6', { m: 1, w: 1, s: 16, cls: 'vza3-out' }) + TX(36, 37, '7', { m: 1, w: 1, s: 16, c: 'c2', cls: 'vza3-in2' }) + TX(36, 11, '+1', { m: 1, s: 13, w: 1, c: 'c2', cls: 'vza3-in2' }) +
    G('vza3-late', AR(58, 31, 102, 31, 'c2') + TX(80, 24, '그다음 씀', { s: 13, c: 'c2' }) + TX(124, 37, '7', { m: 1, w: 1, s: 16, c: 'c2' }));

  /* 10: 컴파일러 vs 인터프리터 */
  function SRC() { return DOC(6, 6, 38, 52, 'muted') + [18, 28, 38, 48].map(function (y) { return LN(12, y, 38, y, 'muted', { sw: 2 }); }).join(''); }
  var tComp = SRC() + G('vza3-a3-1', RC(2, 2, 46, 60, { rx: 4, f: 'none', k: 'accent', sw: 2.5 })) + G('vza3-a3-2', AR(48, 32, 60, 32, 'c1') + RC(62, 18, 56, 28, { rx: 4, k: 'c1', f: 'accent-soft', sw: 2 }) + TX(90, 37, '목적 코드', { s: 13, w: 1 })) +
    G('vza3-a3-3', AR(120, 32, 132, 32, 'c1') + TX(147, 37, '실행', { s: 13, w: 1, c: 'c1' }));
  var tInt = SRC() + [18, 28, 38, 48].map(function (y, i) { return LN(12, y, 38, y, 'accent', { sw: 4, cls: 'vza3-hl vza3-h4-' + (i + 1) }) + G('vza3-a4-' + (i + 1), LN(124, y, 152, y, 'c2', { sw: 2.5 })); }).join('') +
    AR(48, 32, 62, 32, 'c2') + RC(64, 18, 44, 28, { rx: 14, k: 'c2', f: 'c2-soft', sw: 2 }) + TX(86, 37, '해석', { s: 13, w: 1 }) + AR(110, 32, 122, 32, 'c2');

  /* 13: Python 자료형 */
  function PCELL(x, y, v, o) { o = o || {}; return RC(x, y, 28, 26, { rx: 0, f: o.f || 'surface', k: o.k || 'line', sw: o.sw }) + TX(x + 14, y + 18, v, { m: 1, w: 1, s: 14, c: o.c }); }
  var tList = PCELL(14, 26, '1') + PCELL(42, 26, '2') + PCELL(70, 26, '3') + G('vza3-late', PCELL(98, 26, '4', { f: 'c2-soft', k: 'c1', sw: 2 }) + TX(112, 16, 'append', { m: 1, s: 13, c: 'c1' })) + [0, 1, 2, 3].map(function (i) { return TX(28 + i * 28, 70, i, { m: 1, s: 13, c: 'muted' }); }).join('');
  var tTup = PCELL(14, 30, '1') + PCELL(42, 30, '2') + PCELL(70, 30, '3') + TX(56, 14, '9', { m: 1, w: 1, s: 14, c: 'bad' }) + AR(56, 17, 56, 29, 'bad', { dash: '3 3' }) + G('vza3-late', XM(70, 20)) +
    RC(118, 36, 18, 16, { rx: 2, f: 'bad', k: 'bad' }) + '<path d="M121 36v-6a6 6 0 0 1 12 0v6" fill="none" stroke="var(--bad)" stroke-width="2"/>';
  var tDict = [['a', '1', 14], ['b', '2', 44]].map(function (r, i) {
    var g = RC(24, r[2], 34, 24, { rx: 4, k: 'c3', f: 'surface', sw: 2 }) + TX(41, r[2] + 17, "'" + r[0] + "'", { m: 1, w: 1, s: 13 }) + RC(102, r[2], 34, 24, { rx: 4, k: 'line', f: 'surface' }) + TX(119, r[2] + 17, r[1], { m: 1, w: 1, s: 14 });
    return g + (i ? G('vza3-a3-2', AR(60, r[2] + 12, 100, r[2] + 12, 'c3')) + RC(100, r[2] - 2, 38, 28, { rx: 5, f: 'none', k: 'accent', sw: 2.5, cls: 'vza3-a3-3' }) + RC(22, r[2] - 2, 38, 28, { rx: 5, f: 'none', k: 'accent', sw: 2.5, cls: 'vza3-a3-1' }) : LN(60, r[2] + 12, 100, r[2] + 12, 'muted', { dash: '3 3' }));
  }).join('');
  var tSet = '<ellipse cx="62" cy="38" rx="52" ry="30" fill="var(--paper)" stroke="var(--c4)" stroke-width="2"/>' + TX(36, 30, '3', { m: 1, w: 1, s: 15 }) + TX(80, 26, '1', { m: 1, w: 1, s: 15 }) + TX(62, 56, '2', { m: 1, w: 1, s: 15 }) +
    TX(144, 30, '2', { m: 1, w: 1, s: 15, c: 'c4' }) + AR(136, 34, 116, 40, 'c4', { dash: '3 3' }) + G('vza3-late', XM(144, 50) + TX(144, 72, '중복', { s: 13, w: 1, c: 'bad' }));

  /* 17: PCB · 문맥 교환 · 스레드 */
  var tPcb = DOC(36, 4, 88, 66, 'c3') + ['상태', '번호', '우선순위', '레지스터'].map(function (t, i) { var y = 8 + i * 15; return RC(40, y, 78, 14, { rx: 2, f: 'accent-soft', k: 'accent', cls: 'vza3-hl vza3-h4-' + (i + 1) }) + TX(80, y + 12, t, { s: 13 }); }).join('');
  var tCtx = RC(60, 20, 40, 30, { rx: 4, k: 'c3', f: 'surface', sw: 2 }) + TX(80, 40, 'CPU', { m: 1, s: 13, w: 1 }) + PC(18, 35, 'P1') + PC(142, 35, 'P2', { f: 'c4-soft', k: 'c4' }) +
    G('vza3-a3-1', AR(58, 30, 33, 30, 'c3') + TX(40, 14, '저장', { s: 13, w: 1, c: 'c3' })) + G('vza3-a3-2', AR(127, 40, 102, 40, 'c4') + TX(118, 64, '복원', { s: 13, w: 1, c: 'c4' }));
  var tThr = RC(4, 4, 152, 62, { rx: 8, k: 'c3', f: 'surface', sw: 2 }) + RC(14, 12, 132, 18, { rx: 3, f: 'c4-soft', k: 'c4' }) + TX(80, 26, '공유 자원', { s: 13, w: 1 }) +
    [44, 80, 116].map(function (x) { return '<path d="M' + x + ' 34q6 7 0 14t0 14" fill="none" stroke="var(--accent)" stroke-width="2.5" class="vza3-dash"/>'; }).join('');

  /* 18: 기억장치 — 사용 중 = 회색 칸, 빈 공간 = 점선 칸, 프로세스 = 주황 칸 */
  var MH = [[20, 30, '20K'], [64, 18, '12K'], [96, 45, '30K']];
  function MBAR(y) { return [[6, 14], [50, 14], [82, 14], [141, 13]].map(function (u) { return RC(u[0], y, u[1], 20, { rx: 0, f: 'surface', k: 'muted' }); }).join(''); }
  function FIT(t, k) {
    var o = TX(4, 15, '10K 요청', { a: 's', s: 13, w: 1, c: 'accent' }) + MBAR(26), hx = MH[t][0] + 1;
    MH.forEach(function (h, i) { o += RC(h[0], 26, h[1], 20, { rx: 0, f: 'paper', k: i === t ? k : 'line', sw: i === t ? 2.5 : 1.5, dash: i === t ? '' : '3 3' }) + TX(h[0] + h[1] / 2, 64, h[2], { s: 13, w: i === t ? 1 : 0, c: i === t ? k : 'muted' }); });
    return o + G('vza3-mv', RC(hx, 28, 15, 16, { rx: 2, f: 'accent-soft', k: 'accent', sw: 2 }), '--dx:' + (72 - hx) + 'px;--dy:-24px');
  }
  var fIn = TX(80, 12, '할당 공간', { s: 13, c: 'muted' }) + RC(14, 20, 132, 26, { rx: 0, f: 'paper', k: 'muted', sw: 2 }) + RC(14, 20, 88, 26, { rx: 0, f: 'accent-soft', k: 'accent' }) + TX(58, 38, '프로세스', { s: 13 }) +
    RC(102, 20, 44, 26, { rx: 0, f: 'bad-soft', k: 'bad', cls: 'vza3-pulse' }) + TX(124, 64, '남음', { s: 13, w: 1, c: 'bad' });
  var fEx = RC(65, 4, 30, 18, { rx: 2, f: 'accent-soft', k: 'accent', sw: 2 }) + TX(80, 18, '12K', { s: 13, w: 1 }) +
    RC(6, 36, 148, 18, { rx: 0, f: 'surface', k: 'muted' }) + RC(36, 36, 20, 18, { rx: 0, f: 'paper', k: 'c4', dash: '3 3' }) + RC(104, 36, 15, 18, { rx: 0, f: 'paper', k: 'c4', dash: '3 3' }) +
    TX(46, 70, '8K', { s: 13, c: 'c4', w: 1 }) + TX(112, 70, '6K', { s: 13, c: 'c4', w: 1 }) + AR(80, 24, 80, 34, 'bad', { dash: '3 3' }) + G('vza3-late', XM(80, 45));
  var fMerge = RC(6, 26, 148, 20, { rx: 0, f: 'surface', k: 'muted' }) + RC(40, 26, 80, 20, { rx: 0, f: 'paper', k: 'ok', sw: 2, dash: '3 3' }) + LN(80, 26, 80, 46, 'muted', { sw: 2, cls: 'vza3-out' }) +
    AR(44, 14, 72, 14, 'ok') + AR(116, 14, 88, 14, 'ok') + G('vza3-out', TX(60, 64, '4K', { s: 13, c: 'muted' }) + TX(100, 64, '4K', { s: 13, c: 'muted' })) + TX(80, 64, '8K', { s: 13, w: 1, c: 'ok', cls: 'vza3-in2' });
  var fComp = RC(6, 26, 148, 20, { rx: 0, f: 'paper', k: 'line', dash: '3 3' }) + [[6, 0], [36, 20], [66, 50]].map(function (b) { return G('vza3-mv', RC(b[0], 26, 30, 20, { rx: 0, f: 'surface', k: 'muted' }), '--dx:' + b[1] + 'px'); }).join('') +
    RC(96, 26, 58, 20, { rx: 0, f: 'none', k: 'ok', sw: 2.5, cls: 'vza3-late' }) + TX(125, 64, '빈 공간', { s: 13, w: 1, c: 'ok' }) + AR(76, 14, 30, 14, 'ok', { flow: 1 });
  var fBud = G('vza3-a3-1', RC(20, 4, 120, 18, { rx: 0, f: 'paper', k: 'ok' }) + TX(80, 18, '64', { s: 13, m: 1, w: 1 })) +
    G('vza3-a3-2', RC(20, 27, 60, 18, { rx: 0, f: 'paper', k: 'ok' }) + TX(50, 41, '32', { s: 13, m: 1, w: 1 }) + RC(80, 27, 60, 18, { rx: 0, f: 'paper', k: 'ok' }) + TX(110, 41, '32', { s: 13, m: 1, w: 1 })) +
    G('vza3-a3-3', RC(20, 50, 30, 18, { rx: 0, f: 'accent-soft', k: 'accent', sw: 2 }) + TX(35, 64, '16', { s: 13, m: 1, w: 1 }) + RC(50, 50, 30, 18, { rx: 0, f: 'paper', k: 'ok' }) + TX(65, 64, '16', { s: 13, m: 1, w: 1 }) + RC(80, 50, 60, 18, { rx: 0, f: 'paper', k: 'ok' }) + TX(110, 64, '32', { s: 13, m: 1, w: 1 }));
  var vPg = (function () {
    var top = [8, 42, 76, 110], bot = [76, 8, 110, 42], o = RC(6, 40, 148, 18, { rx: 0, f: 'surface', k: 'muted' });
    top.forEach(function (x) { o += RC(x, 6, 30, 18, { rx: 0, f: 'paper', k: 'c2', dash: '3 3' }); });
    top.forEach(function (x, i) {
      var b = bot[i], g = i < 3 ? RC(b, 40, 30, 18, { rx: 0, f: 'c2-soft', k: 'c2' }) : RC(b, 40, 30, 18, { rx: 0, f: 'paper', k: 'c2' }) + RC(b, 40, 18, 18, { rx: 0, f: 'c2-soft', k: 'c2' }) + RC(b + 18, 40, 12, 18, { rx: 0, f: 'bad-soft', k: 'bad', cls: 'vza3-pulse' });
      o += G('vza3-mv', g + TX(b + 15, 54, 'P' + i, { s: 13, m: 1, w: 1 }), '--dx:' + (x - b) + 'px;--dy:-34px');
    });
    return o + TX(57, 74, '남음', { s: 13, w: 1, c: 'bad' });
  })();
  var vSg = (function () {
    var S = [['코드', 44, 8, 48], ['데이터', 52, 54, 100], ['스택', 34, 108, 6]], o = RC(6, 40, 148, 18, { rx: 0, f: 'surface', k: 'muted' });
    S.forEach(function (s) { o += RC(s[2], 6, s[1], 18, { rx: 0, f: 'paper', k: 'c3', dash: '3 3' }); });
    S.forEach(function (s) { o += G('vza3-mv', RC(s[3], 40, s[1], 18, { rx: 0, f: 'surface', k: 'c3', sw: 2 }) + TX(s[3] + s[1] / 2, 54, s[0], { s: 13, w: 1 }), '--dx:' + (s[2] - s[3]) + 'px;--dy:-34px'); });
    return o + RC(40, 40, 8, 18, { rx: 0, f: 'bad-soft', k: 'bad', cls: 'vza3-pulse' }) + RC(92, 40, 8, 18, { rx: 0, f: 'bad-soft', k: 'bad', cls: 'vza3-pulse' }) + TX(44, 74, '틈', { s: 13, w: 1, c: 'bad' }) + TX(96, 74, '틈', { s: 13, w: 1, c: 'bad' });
  })();

  /* 19: 페이지 교체 — 프레임 3칸, 새 페이지 4 가 들어오며 빨간 칸이 나감. 아래 줄 = 고르는 기준 */
  function PRF(pages, vic, row, head, ex) {
    var o = RC(128, 14, 28, 28, { rx: 3, f: 'accent-soft', k: 'accent', sw: 2 }) + TX(142, 33, '4', { m: 1, w: 1, s: 15, c: 'accent' }) + AR(124, 28, 104, 28, 'accent', { flow: 1 });
    pages.forEach(function (p, i) {
      var x = 6 + i * 32, v = i === vic;
      o += RC(x, 14, 28, 28, { rx: 3, f: 'surface', k: v ? 'bad' : 'line', sw: v ? 2.5 : 1.5 }) +
        (v ? TX(x + 14, 33, p, { m: 1, w: 1, s: 15, cls: 'vza3-out' }) + TX(x + 14, 33, '4', { m: 1, w: 1, s: 15, c: 'accent', cls: 'vza3-in2' }) : TX(x + 14, 33, p, { m: 1, w: 1, s: 15 }));
      if (row) o += typeof row[i] === 'function' ? row[i](x + 14) : TX(x + 14, 60, row[i], { s: 13, w: v ? 1 : 0, c: v ? 'bad' : 'muted' });
    });
    return o + (head ? TX(6, 76, head, { a: 's', s: 13, c: 'muted' }) : '') + (ex || '');
  }
  var P3 = ['1', '2', '3'];
  var rFifo = PRF(P3, 0, ['1번', '2번', '3번'], '들어온 순서'),
    rOpt = PRF(P3, 2, null, '3 = 가장 늦게 다시 씀', TX(6, 60, '다음 참조 2 1 2 <tspan fill="var(--bad)" font-weight="700">3</tspan>', { a: 's', s: 13, m: 1 })),
    rLru = PRF(P3, 0, ['9분', '1분', '3분'], '마지막 사용 (몇 분 전)'),
    rLfu = PRF(P3, 2, ['2회', '4회', '1회'], '사용 횟수'),
    rNur = PRF(P3, 1, ['11', '00', '10'], '참조 · 변형 비트'),
    rScr = PRF(P3, 1, [function (cx) { return TX(cx, 60, '1', { s: 13, m: 1, c: 'muted', cls: 'vza3-out' }) + TX(cx, 60, '0', { s: 13, m: 1, w: 1, c: 'ok', cls: 'vza3-in2' }); }, '0', '1'], '참조 비트 · 왼쪽이 먼저 옴');

  /* 21: 교착 해결 */
  var ARC_T = '<path d="M42 28Q80 0 118 28" fill="none" stroke="var(--bad)" stroke-width="2" class="vza3-dash"/><polygon points="120,30 109,27 114,21" fill="var(--bad)"/>',
    ARC_B = '<path d="M118 44Q80 72 42 44" fill="none" stroke="var(--bad)" stroke-width="2"/><polygon points="40,42 51,45 46,51" fill="var(--bad)"/>';
  var dPrev = PC(30, 36, 'P1') + PC(130, 36, 'P2') + ARC_T + G('vza3-out', ARC_B) + G('vza3-in2', XM(80, 58, 'ok') + TX(80, 40, '끊음', { s: 13, w: 1, c: 'ok' }));
  var dAvoid = PC(20, 30, 'P') + G('vza3-a3-1', AR(34, 30, 52, 30, 'muted')) + '<polygon points="80,12 106,30 80,48 54,30" fill="var(--paper)" stroke="var(--c1)" stroke-width="2"/>' + TX(80, 35, '안전?', { s: 13, w: 1 }) +
    G('vza3-a3-2', '<path d="M74 54l5 5l9-10" fill="none" stroke="var(--ok)" stroke-width="2.5"/>' + AR(107, 30, 124, 30, 'ok')) + G('vza3-a3-3', RS(140, 30, 'R', 'ok')) + TX(80, 74, '안전할 때만 할당', { s: 13, c: 'muted' });
  var dDet = PC(24, 18, 'P1') + RS(136, 18, 'R1') + PC(136, 56, 'P2') + RS(24, 56, 'R2') +
    AR(38, 18, 121, 18, 'bad') + AR(136, 32, 136, 42, 'bad') + AR(122, 56, 39, 56, 'bad') + AR(24, 42, 24, 33, 'bad') +
    G('vza3-sweep', CI(52, 37, 8, { f: 'none', k: 'accent', sw: 2.5 }) + LN(58, 43, 64, 49, 'accent', { sw: 3 }), '--sx:52px');
  var dRec = PC(30, 36, 'P1') + PC(130, 36, 'P2', { f: 'paper', k: 'bad', dash: '4 3' }) + G('vza3-out', PC(130, 36, 'P2')) + ARC_T + G('vza3-out', ARC_B) + G('vza3-in2', XM(130, 36) + TX(130, 68, '종료', { s: 13, w: 1, c: 'bad' }));

  /* 22: 디스크 — 위 가로줄 = 트랙(왼쪽 0 · 오른쪽 끝), 점 = 요청, 아래로 갈수록 나중에 처리 */
  function DISK(seq, k, jump) {
    function X(v) { return r1(10 + v * 1.4); }
    var p = seq.map(function (v, i) { return [X(v), 26 + i * 8]; }), o = LN(10, 16, 150, 16, 'muted', { sw: 2 }) + LN(10, 9, 10, 23, 'ink', { sw: 2 }) + LN(150, 9, 150, 23, 'ink', { sw: 2 });
    [20, 40, 80, 90].forEach(function (v) { o += LN(X(v), 20, X(v), 76, 'line', { sw: 1, dash: '2 3' }) + CI(X(v), 16, 3.5, { f: 'c4', k: 'c4' }); });
    for (var i = 1; i < p.length; i++) o += LN(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], i - 1 === jump ? 'muted' : k, { sw: 2, dash: i - 1 === jump ? '3 3' : '' });
    p.forEach(function (q, j) { if (j) o += CI(q[0], q[1], 2.5, { f: k, k: k }); });
    o += LN(X(50), 16, X(50), 26, 'accent', { sw: 1.5 }) + CI(p[0][0], p[0][1], 4, { f: 'paper', k: 'accent', sw: 2 });
    return o + TRIP(p, 7, DOT(p[0]));
  }

  /* 24: 망 형태 — 주황 점 = 데이터 */
  function ND(p, k) { return CI(p[0], p[1], 6, { f: (k || 'c2') + '-soft', k: k || 'c2', sw: 2 }); }
  var nStar = (function () { var q = [[24, 12], [136, 12], [24, 60], [136, 60]]; return q.map(function (p) { return LN(80, 36, p[0], p[1], 'muted', { sw: 2 }); }).join('') + q.map(function (p) { return ND(p); }).join('') + CI(80, 36, 10, { f: 'accent-soft', k: 'accent', sw: 2.5 }) + TRIP([q[0], [80, 36], q[3]], 5, DOT(q[0])); })();
  var nBus = LN(8, 50, 152, 50, 'muted', { sw: 3 }) + [30, 80, 130].map(function (x) { return LN(x, 24, x, 50, 'muted', { sw: 2 }) + ND([x, 18]); }).join('') + TRIP([[80, 18], [80, 50], [150, 50]], 5, DOT([80, 18])) + TRIP([[80, 18], [80, 50], [10, 50]], 5, DOT([80, 18]));
  var nRing = CI(80, 36, 26, { f: 'none', k: 'muted', sw: 2 }) + [[80, 10], [106, 36], [80, 62], [54, 36]].map(function (p) { return ND(p); }).join('') +
    '<style>.vza3-t-spin{transform-origin:80px 36px;animation:vza3-t-spin 6s linear infinite}@keyframes vza3-t-spin{to{transform:rotate(360deg)}}</style>' + G('vza3-t-spin', DOT([80, 10]));
  var nTree = (function () { var R = [80, 10], A = [44, 36], B = [116, 36], L = [[24, 62], [64, 62], [96, 62], [136, 62]]; return LN(80, 10, 44, 36, 'muted', { sw: 2 }) + LN(80, 10, 116, 36, 'muted', { sw: 2 }) + [[A, L[0]], [A, L[1]], [B, L[2]], [B, L[3]]].map(function (e) { return LN(e[0][0], e[0][1], e[1][0], e[1][1], 'muted', { sw: 2 }); }).join('') + [R, A, B].concat(L).map(function (p) { return ND(p); }).join('') + TRIP([L[0], A, R, B, L[3]], 6, DOT(L[0])); })();
  var nMesh = (function () { var q = [[30, 14], [130, 14], [30, 58], [130, 58]], e = [[0, 1], [2, 3], [0, 2], [1, 3], [0, 3], [1, 2]], o = ''; e.forEach(function (p) { o += LN(q[p[0]][0], q[p[0]][1], q[p[1]][0], q[p[1]][1], 'muted', { sw: 2 }); }); e.forEach(function (p, i) { o += LN(q[p[0]][0], q[p[0]][1], q[p[1]][0], q[p[1]][1], 'accent', { sw: 3.5, cls: 'vza3-hl vza3-h6-' + (i + 1) }); }); return o + q.map(function (p) { return ND(p); }).join(''); })();

  /* 27: 라우팅 — 점선 타원 = 자율 시스템(AS) */
  function RT(p) { return RC(p[0] - 9, p[1] - 7, 18, 14, { rx: 3, f: 'surface', k: 'c3', sw: 2 }); }
  var tIgp = '<ellipse cx="80" cy="36" rx="74" ry="32" fill="none" stroke="var(--c1)" stroke-width="2" stroke-dasharray="5 4"/>' + TX(80, 62, 'AS', { s: 13, w: 1, c: 'c1' }) +
    LN(36, 42, 80, 20, 'muted', { sw: 2 }) + LN(80, 20, 124, 42, 'muted', { sw: 2 }) + LN(36, 42, 124, 42, 'muted', { sw: 2 }) + [[36, 42], [80, 20], [124, 42]].map(RT).join('') + TRIP([[36, 42], [80, 20], [124, 42]], 5, DOT([36, 42]));
  var tEgp = '<ellipse cx="38" cy="36" rx="34" ry="30" fill="none" stroke="var(--c2)" stroke-width="2" stroke-dasharray="5 4"/><ellipse cx="122" cy="36" rx="34" ry="30" fill="none" stroke="var(--c2)" stroke-width="2" stroke-dasharray="5 4"/>' +
    TX(38, 56, 'AS 1', { s: 13, w: 1, c: 'c2' }) + TX(122, 56, 'AS 2', { s: 13, w: 1, c: 'c2' }) + LN(56, 32, 104, 32, 'c2', { sw: 2.5 }) + RT([48, 32]) + RT([112, 32]) + TRIP([[48, 32], [112, 32]], 4, DOT([48, 32]));

  /* 23: 쉘 따옴표 */
  var tDq = TX(80, 20, '"hi $name"', { m: 1, w: 1, s: 14 }) + AR(80, 26, 80, 40, 'muted') + TX(62, 60, 'hi', { m: 1, w: 1, s: 15, a: 'e' }) +
    TX(70, 60, '$name', { m: 1, s: 15, a: 's', c: 'muted', cls: 'vza3-out' }) + TX(70, 60, 'kim', { m: 1, w: 1, s: 15, a: 's', c: 'c1', cls: 'vza3-in2' });
  var tSq = TX(80, 20, "'hi $name'", { m: 1, w: 1, s: 14 }) + AR(80, 26, 80, 40, 'muted') + TX(80, 60, 'hi $name', { m: 1, w: 1, s: 15, c: 'c2' });

  /* 1 */
  CV['개발환경 · 서버 프레임워크 · 배치'] = V(
    S('개발환경 구축 = 목표 시스템 분석 → HW·SW 도구 선택 → 설치·설정',
      R(3,
        B('하드웨어', '클라이언트(PC·모바일)<br>서버: ' + K('웹서버') + ' · ' + K('WAS') + ' · ' + K('DB서버') + ' · 파일서버', 'c1'),
        B('시스템 SW', '운영체제 · JVM · 웹서버·WAS SW · DBMS', 'c2'),
        B('개발 SW', '요구사항 관리 · 설계·모델링 · 구현(<b>IDE</b>) · 테스트 · 형상 관리 · <b>빌드 도구</b>', 'c3'))),
    S('IDE · 형상 관리', P(['IDE: Eclipse', 'IntelliJ', 'Visual Studio', 'VS Code', '형상: Git', 'SVN'])),
    S('빌드 도구',
      R(4,
        B('Ant', '오래된 Java 빌드<br>XML(build.xml)<br>규칙 적어 자유<br>의존성 관리 약함', 'c4'),
        B(K('Maven'), 'pom.xml<br><b>의존성 자동 관리</b><br>중앙 저장소', 'hl'),
        B(K('Gradle'), 'Groovy·Kotlin 스크립트<br>빠른 증분 빌드<br>안드로이드 기본', 'hl'),
        B('Jenkins', '<b>CI</b>(지속적 통합) 서버<br>빌드·테스트·배포 자동 반복', 'c2'))),
    S('프레임워크 = 자주 쓰는 구조를 미리 만든 ' + K('반제품') + ' 골격',
      P([K('모듈화'), K('재사용성'), K('확장성'), K('제어의 역흐름(IoC)')]) +
      R(3,
        B('Spring', 'Java · 전자정부 표준프레임워크 기반', 'hl'),
        B('Django · Flask', 'Python', 'c1'),
        B('Express', 'Node.js', 'c1'),
        B('Ruby on Rails', 'Ruby', 'c1'),
        B('Laravel · CodeIgniter', 'PHP', 'c1'),
        B('ASP.NET', 'C#', 'c1')) +
      P(['대부분 <b>MVC</b> 구조: Model · View · Controller'])),
    S('Spring 핵심',
      R(2,
        MINI(tDi, K('DI') + ' 의존성 주입', '쓸 객체를 직접 new 하지 않고 컨테이너가 넣어 줌', 'c1', 70),
        MINI(tAop, '<b>AOP</b> 관점 지향', '로깅·보안·트랜잭션 등 공통 기능을 핵심 로직에서 떼어 모듈화', 'c2', 82)) +
      P(['<b>POJO</b> 평범한 자바 객체', 'IoC 컨테이너'])),
    S('배치 스케줄러',
      R(3,
        B(K('Spring Batch'), '대용량 처리 · Job·Step', 'c3'),
        B(K('Quartz'), 'Java 스케줄러 · Job·Trigger', 'c3'),
        B(K('cron'), '리눅스 crontab', 'c3')) +
      cronSvg +
      CAP('crontab 형식 = 분 · 시 · 일 · 월 · 요일 · 명령 — <code>0 2 * * *</code> 매일 02:00 · <code>*/10 * * * *</code> 10분마다')),
    S('라이브러리 vs 프레임워크',
      VS(MINI(tLib, '라이브러리', '<b>내 코드가</b> 라이브러리를 호출', 'c1', 84), MINI(tFw, '프레임워크', '<b>프레임워크가 내 코드를</b> 호출 = 제어의 역흐름', 'hl', 84))) +
    T('호출 방향이 반대다: 라이브러리는 내가 부르고, 프레임워크는 나를 부른다')
  );

  /* 2 */
  CV['서버 보안 취약점 · API'] = V(
    S('보안 취약성 식별 = 코드·실행 단계에서 약점 찾아 제거 (7유형은 4과목 시큐어 코딩)',
      anaSvg + CAP(K('정적 분석') + ' = 실행 X · ' + K('동적 분석') + ' = 실행하며 관찰 · <b>퍼징</b>') +
      R(3, B('OWASP Top 10', '웹 취약점 10대', 'c3'), B('CWE', '약점 분류 목록', 'c3'), B('CVE', '공개 취약점 고유 번호', 'c3'))),
    S('약점 → 대책',
      R(2,
        MINI(mSql, 'SQL 삽입', '입력값 검증 · ' + K('PreparedStatement') + '(바인딩 변수)', 'bad', 78),
        MINI(mXss, 'XSS', '&lt; &gt; 등 HTML 특수문자 변환(인코딩) · 스크립트 필터링', 'bad'),
        MINI(mPath, '경로 조작 · OS 명령 삽입', '../ 경로 문자 제거 · 허용 목록(화이트리스트)', 'bad'),
        MINI(mUp, '위험한 파일 업로드', '확장자·크기 제한 · 실행 권한 제거', 'bad'),
        MINI(mErr, '에러 메시지 노출', '사용자: 일반 메시지만 · 상세: 로그로', 'bad'))),
    S('API = 다른 프로그램이 기능을 쓰게 정한 <b>호출 규칙</b>',
      P(['Windows API', 'Java API', 'Web API', '<b>Open API</b>(공개 · <b>API 키</b> 인증)'])),
    S('REST API (서버가 상태 기억 X = <b>Stateless</b>)',
      restSvg +
      P(['<b>GET</b> 조회', '<b>POST</b> 생성', '<b>PUT</b> 전체 수정', '<b>PATCH</b> 일부 수정', '<b>DELETE</b> 삭제']) +
      R(4,
        B('2xx 성공', '200 OK · 201 Created', 'ok'),
        B('3xx 이동', '', 'c1'),
        B('4xx 클라이언트 오류', '400 · 401 인증 필요 · 403 금지 · <b>404 없음</b>', 'c4'),
        B('5xx 서버 오류', '500', 'bad'))),
    S('서버 구현 객체',
      R(3, MINI(tDao, K('DAO'), 'DB 접근 전담', 'c1', 70), MINI(tDto, K('DTO'), '계층 간 데이터 전달 · getter·setter', 'c2', 74), MINI(tVo, K('VO'), '값 자체 · 읽기 전용', 'c3', 72)))
  );

  /* 3 */
  CV['데이터 타입 · 변수'] = V(
    S('기본 타입 (단위: 바이트)',
      R(3,
        B('C', '정수 short 2 · <b>int 4</b> · long<br>실수 float 4 · <b>double 8</b><br>문자 <b>char 1</b><br>논리: 전통적으로 없음 (0 거짓, 나머지 참) · C99부터 _Bool·stdbool.h', 'c1'),
        B('Java', '정수 byte 1 · short 2 · int 4 · <b>long 8</b><br>실수 float 4 · double 8<br>문자 <b>char 2</b> (유니코드)<br>논리 boolean (true/false)', 'c2'),
        B('Python', '정수 int (크기 제한 없음)<br>실수 float<br>문자 str (1개도 문자열)<br>논리 bool (True/False)', 'c3')) +
      M([['Java byte', 12.5], ['short', 25], ['int', 50], ['long', 100]]) +
      P(['Java 기본형 8개 외(String · 배열 · 클래스) = <b>참조형</b>'])),
    S('형 변환',
      VS(MINI(mAuto, '자동 (묵시적)', '작은 형 → 큰 형', 'c1', 78), MINI(mCast, '강제 (명시적)', '(int)3.9 → 3 · 소수점 <b>버림</b>', 'c4', 78)) +
      E([['int i = 7 / 2', '3'], ['double x = 7 / 2', '3.0', '정수끼리 먼저 나눔'], ['double y = 7 / 2.0', '3.5'], ["char ch = 'A' + 2", "'C'", '코드값 67']])),
    S('변수 이름 규칙',
      VS(B('가능', '영문자 · 숫자 · 밑줄(_)<br>Java는 $ 도 허용<br>대소문자 구분: sum ≠ Sum<span class="vz-ex">예) <code>_tmp</code> <code>score1</code> <code>Score</code> · Java <code>$price</code></span>', 'ok'),
         B('불가', K('숫자로 시작 불가') + '<br><b>예약어</b>(int, class, if…)<br>공백<span class="vz-ex">예) <code>1st</code> 숫자 시작 · <code>for</code> 예약어 · <code>my age</code> 공백</span>', 'bad')) +
      '<div class="vz-box hl"><div class="vz-h">예시 한 줄로 읽기</div><div class="vz-d"><code>int score = 1, Score = 2;</code> 는 <b>서로 다른 변수 두 개</b> (대소문자 구분). <code>int 1st = 1;</code> 은 컴파일 오류.</div></div>' +
      T('밑줄 <code>_</code> 은 <b>첫 글자</b>부터 가능(<code>_tmp</code>), 숫자는 <b>둘째 글자부터</b>만. <code>$</code> 는 Java 는 되고 C 표준엔 없음.')),
    S('범위', scopeSvg + CAP('전역 = 함수 밖 · 어디서나 / 지역 = 블록 안 · 이름이 같으면 <b>지역 우선</b>')),
    S('C 기억 클래스',
      R(4, B('auto', '기본 지역', 'c1'), B('register', 'CPU 레지스터', 'c1'), B(K('static'), '값을 프로그램 끝까지 유지', 'hl'), B('extern', '다른 파일의 전역', 'c1')) +
      C('void f(void) { static int c = 0; int d = 0; c++; d++; printf("%d %d\\n", c, d); }') +
      F(B('f() 1회', '1 1'), B('2회', '2 1'), B('3회', '3 1', 'hl')) +
      P(['c(static) 누적', 'd(지역) 매번 0부터'])),
    S('상수', P(['C: const · #define', 'Java: final', 'Python: 대문자 이름 관례']))
  );

  /* 4 */
  CV['자료구조 분류'] = V(
    S('분류',
      VS(MINI(mLin, '선형', K('배열') + ' · ' + K('스택') + ' · ' + K('큐') + ' · ' + K('데크') + ' · ' + K('연결 리스트'), 'c1', 78),
         MINI(mNon, '비선형', K('트리') + ' · ' + K('그래프'), 'c2', 78))),
    S('스택 · 큐 · 데크',
      R(2,
        B('스택 = ' + K('LIFO'), '한쪽 입구 · 삽입 Push · 삭제 Pop<br>응용: 재귀 호출, 후위 표기 계산, 서브루틴 복귀 주소, 인터럽트 처리, DFS', 'c1'),
        B('큐 = ' + K('FIFO'), '뒤(Rear) 삽입 → 앞(Front) 삭제<br>응용: 작업 스케줄링, BFS', 'c2')) +
      dequeSvg + CAP('데크 = 양쪽 끝 삽입·삭제 · 입력 제한 = <b>Scroll</b> · 출력 제한 = <b>Shelf</b>') +
      F(B('Push', '맨 위에 넣기'), B('[ C | B | A ]', '위 ← 아래'), B('Pop', 'C부터 나옴')) +
      F(B('Rear 삽입', ''), B('[ C B A ]', ''), B('Front 삭제', 'A부터 나옴'))),
    S('연결 리스트', listSvg + P(['삽입·삭제 쉬움', '포인터 공간 필요', '탐색 느림'])),
    T('스택 출력 순서: A,B,C,D 순 입력에서 <b>D,A,…</b> 처럼 먼저 들어간 것이 위의 것보다 먼저 나오는 경우는 불가능')
  );

  /* 5 */
  var tree = '<svg class="vz-svg" style="max-width:300px" viewBox="0 0 300 180" role="img" aria-label="이진 트리 A B C D E F">' +
    '<g stroke="var(--muted)" stroke-width="2"><line x1="150" y1="28" x2="90" y2="82"/><line x1="150" y1="28" x2="210" y2="82"/><line x1="90" y1="82" x2="50" y2="146"/><line x1="90" y1="82" x2="130" y2="146"/><line x1="210" y1="82" x2="250" y2="146"/></g>' +
    [['A', 150, 28], ['B', 90, 82], ['C', 210, 82], ['D', 50, 146], ['E', 130, 146], ['F', 250, 146]].map(function (n) {
      return '<circle cx="' + n[1] + '" cy="' + n[2] + '" r="18" style="fill:var(--accent-soft);stroke:var(--accent)" stroke-width="2"/><text x="' + n[1] + '" y="' + (n[2] + 6) + '" text-anchor="middle" font-size="17" font-weight="700" style="fill:var(--ink)">' + n[0] + '</text>';
    }).join('') + '</svg>';
  CV['트리 · 그래프'] = V(
    S('용어 · 공식',
      R(2,
        B('차수(Degree)', '노드의 자식 수 · 트리의 차수 = 가장 큰 차수', 'c1'),
        B('단말 노드(Leaf)', '자식 없는 노드', 'c1'),
        B('최대 간선', '무방향 ' + K('n(n−1)/2') + ' · 방향 ' + K('n(n−1)'), 'hl')) +
      lvSvg + CAP('이진 트리 깊이 k 최대 노드 = ' + K('2<sup>k</sup> − 1') + ' (그림은 k = 3)') +
      R(2, B('최소 신장 트리', 'Kruskal · Prim', 'c2'), B('최단 경로', 'Dijkstra', 'c2'))),
    S('이진 트리 순회 (Root 위치로 구분)',
      tree +
      ST(
        L('전위', '<b>Preorder</b> ' + K('Root → Left → Right') + '<br><span class="vz3-big">A B D E C F</span>'),
        L('중위', '<b>Inorder</b> ' + K('Left → Root → Right') + '<br><span class="vz3-big">D B E A C F</span>'),
        L('후위', '<b>Postorder</b> ' + K('Left → Right → Root') + '<br><span class="vz3-big">D E B F C A</span>')))
  );

  /* 6 */
  CV['수식 표기법 변환'] = V(
    S('세 가지 표기 (연산자 위치)',
      R(3, B('중위 Infix', '<span class="vz3-big">A+B</span>', 'c1'), B('전위 Prefix', '<span class="vz3-big">+AB</span>', 'c2'), B('후위 Postfix', '<span class="vz3-big">AB+</span>', 'c3'))),
    S('중위 → 후위 3단계',
      FA(B('1 괄호', '연산 우선순위대로'), B('2 이동', '연산자를 괄호 오른쪽 끝으로'), B('3 제거', '괄호 지우기'))),
    S('예: A * (B + C) − D',
      postSvg + CAP('A * (B + C) - D → ((A * (B + C)) - D) → 후위 <b>A B C + * D -</b>') +
      P(['전위: <b>- * A + B C D</b>'])),
    S('후위 → 중위: 피연산자 두 개 뒤 연산자를 만나면 그 사이에',
      F(B('3 4 + 2 *', ''), B('(3+4)*2', ''), B('<span class="vz3-big">14</span>', '', 'hl')))
  );

  /* 7 */
  CV['연산자 우선순위 (C · Java)'] = V(
    S('위가 먼저 (1 → 9)',
      ST(
        L('1', '<b>단항</b> <code>! ~ ++ -- sizeof (형변환)</code><span class="vz-ex">예) <code>!0 + 1</code> → <b>2 (!0 = 1 먼저)</b></span>', true),
        L('2', '<b>산술</b> <code>* / %</code> → <code>+ -</code><span class="vz-ex">예) <code>2 + 3 * 4</code> → <b>14</b></span>'),
        L('3', '<b>시프트</b> <code>&lt;&lt; &gt;&gt;</code><span class="vz-ex">예) <code>2 &lt;&lt; 1 + 1</code> → <b>8 (2 &lt;&lt; 2)</b></span>'),
        L('4', '<b>관계</b> <code>&lt; &lt;= &gt; &gt;=</code> → <code>== !=</code><span class="vz-ex">예) <code>3 &lt; 5 == 1</code> → <b>1 (참 == 1)</b></span>'),
        L('5', '<b>비트</b> <code>&amp;</code> → <code>^</code> → <code>|</code><span class="vz-ex">예) <code>6 &amp; 3 | 8</code> → <b>10 (2 | 8)</b></span>'),
        L('6', '<b>논리</b> <code>&amp;&amp;</code> → <code>||</code><span class="vz-ex">예) <code>1 || 0 &amp;&amp; 0</code> → <b>1 (&amp;&amp; 먼저)</b></span>'),
        L('7', '<b>조건</b> <code>? :</code><span class="vz-ex">예) <code>x &gt; 0 ? 1 : -1</code> → <b>x=-4 면 -1</b></span>'),
        L('8', '<b>대입</b> <code>= += -= *= …</code><span class="vz-ex">예) <code>a = 1; a += 2 * 3</code> → <b>a = 7</b></span>'),
        L('9', '<b>순서</b> <code>,</code><span class="vz-ex">예) <code>a = (b = 1, b + 5)</code> → <b>a = 6 (오른쪽 값)</b></span>'))),
    S('암기', P(['<b>단</b>', '<b>산</b>', '<b>시</b>', '<b>관</b>', '<b>비</b>', '<b>논</b>', '<b>조</b>', '<b>대</b>', '<b>순</b>'])),
    S('예시 한 줄로 읽기',
      E([['5 + 3 * 2 &gt; 10 &amp;&amp; 1', '1', '3*2=6 → 5+6=11 → 11&gt;10 참 → 참 &amp;&amp; 1'], ['6 - 2 &gt;&gt; 1', '2', '산술 먼저: 4 &gt;&gt; 1'], ['a = b = 3', 'a=3, b=3', '대입은 오른쪽부터']]) +
      T('<code>x &amp; 1 == 0</code> (x = 6) 은 <b>==</b> 가 먼저 → <code>6 &amp; (1==0)</code> = <b>0</b>. 짝수 검사는 <code>(x &amp; 1) == 0</code> 처럼 괄호.'))
  );

  /* 8 */
  CV['비트 · 증감 연산'] = V(
    S('a = 5 (0101), b = 3 (0011)',
      E([['a &amp; b', '1', '0001'], ['a | b', '7', '0111'], ['a ^ b', '6', '0110 · 다르면 1'], ['~a', '-6', '-(a+1)'], ['a &lt;&lt; 1', '10', '×2'], ['a &gt;&gt; 1', '2', '÷2']])),
    S('증감 (int x = 5 에서 차례로)',
      VS(MINI(tPost, '후위 y = x++', '쓰고 증가 → <b>y = 5</b>, x = 6', 'c1'), MINI(tPre, '전위 z = ++x', '증가하고 씀 → <b>z = 7</b>, x = 7', 'c2'))),
    S('정수 나눗셈', E([['7 / 2', '3', '정수 나눗셈'], ['7 % 2', '1', '나머지']]))
  );

  /* 9 */
  CV['C 포인터 · 배열 · 문자열'] = V(
    S('int a[] = {10,20,30,40}; int *p = a;',
      CELLS([['10', 'p', 1], ['20', 'p+1'], ['30', 'p+2'], ['40', 'p+3']]) +
      E([['*p', '10'], ['*(p+2)', '30'], ['p[1]', '20'], ['*p + 1', '11', '값 + 1']])),
    S('char s[] = "KOREA";',
      CELLS([['K', '0'], ['O', '1'], ['R', '2', 1], ['E', '3'], ['A', '4'], ['\\0', '널']]) +
      E([['s[2]  %c', 'R'], ['s + 2  %s', 'REA'], ['sizeof(s)', '6', '널 문자 포함'], ['strcpy(s,"KO"); strcat(s,"REA")', '"KOREA"'], ['strlen(s)', '5', '널 제외']])),
    S('2차원 int m[2][3] · int (*mp)[3] = m (배열 포인터: 한 칸 = 한 행)',
      CELLS([['1', '0행'], ['2', ''], ['3', ''], ['4', '1행'], ['5', 'm[1][1]', 1], ['6', '']]) +
      E([['*(*(mp+1)+1)', '5', 'mp+1 = 1행, +1 = 1열']])),
    S('b[] = {10,20,30}, q = b',
      qSvg + CAP('<b>*q++</b> → 10, 값 쓰고 <b>포인터</b>가 다음 칸 · <b>(*q)++</b> → 10, 값 쓰고 <b>값</b>이 증가')),
    S('함수 · 구조체',
      C('void swap(int *x, int *y) { int t = *x; *x = *y; *y = t; }') +
      F(B('swap(&amp;x, &amp;y)', 'x=1, y=2'), B('x=2, y=1', '주소를 넘겨야 원본 변경', 'hl')) +
      P(['struct st { char name[10]; int age; }; struct st *sp;', '<b>sp-&gt;age == (*sp).age</b>'])),
    S('서식 문자', P(['<b>%d</b> 정수', '<b>%c</b> 문자', '<b>%s</b> 문자열', '<b>%f</b> 실수', '<b>%o</b> 8진', '<b>%x</b> 16진']) +
      E([['printf("%d", 2027)', '2027', '정수 그대로'], ['printf("%c", 66)', 'B', '아스키 66 = B'], ['printf("%s", "SEOUL")', 'SEOUL', '문자열'],
         ['printf("%f", 2.5)', '2.500000', '소수 6자리가 기본'], ['printf("%.2f", 2.71828)', '2.72', '소수 2자리, 반올림'],
         ['printf("%o", 16)', '20', '8진수'], ['printf("%x", 26)', '1a', '16진수 (%X 면 1A)'], ['printf("%5d", 123)', '__123', '5칸 오른쪽 맞춤, _ = 공백']])),
    S('예시 한 줄로 읽기',
      '<div class="vz-box hl"><div class="vz-h" style="font-family:var(--f-mono);overflow-wrap:anywhere">printf("%c%d반 %.1f점", 66, 3, 87.46);</div>' +
      '<div class="vz-d">%c ← 66 = <b>B</b>, %d ← <b>3</b>, %.1f ← 87.46 을 소수 1자리로 = <b>87.5</b> → 출력 <code>B3반 87.5점</code> (서식과 값은 <b>왼쪽부터 차례로</b> 짝)</div></div>' +
      T('<b>%o</b> = 8진(octal), <b>%x</b> = 16진(hex). 같은 16 이라도 %o 는 <b>20</b>, %x 는 <b>10</b>.')),
    T('switch 에서 <b>break 없으면</b> 아래 case 까지 계속 실행 (fall-through)')
  );

  /* 10 */
  CV['언어 특성 · 번역 방식'] = V(
    S('번역 방식',
      VS(MINI(tComp, '컴파일러', '전체를 한 번에<br>목적 코드 <b>만듦</b><br>실행 <b>빠름</b><br>C, C++, FORTRAN, COBOL', 'c1', 64),
         MINI(tInt, '인터프리터', '한 줄씩 해석하며 실행<br>목적 코드 안 만듦<br>실행 느림 (수정·디버깅 편함)<br>Python, JavaScript, BASIC, 쉘', 'c2', 64))),
    S('Java', F(B('소스', ''), B('컴파일', ''), B(K('바이트코드'), '.class'), B('<b>JVM</b> 실행', '인터프리터 + JIT 컴파일', 'hl'))),
    S('실행 파일이 되기까지',
      chainSvg),
    S('프로그래밍 방식',
      R(2,
        B('절차적', '명령을 순서대로 · 함수(프로시저) 단위 · 구조적(순차·선택·반복) · <b>하향식</b><br>실행 빠름 / 큰 프로그램 유지보수 어려움', 'c1'),
        B('객체지향', '데이터 + 기능 = 객체<br>' + K('캡슐화') + ' · ' + K('상속') + ' · ' + K('다형성') + ' · ' + K('추상화') + ' · ' + K('정보 은닉') + '<br>재사용·유지보수 쉬움', 'c2'),
        B('스크립트', '소스를 인터프리터가 그대로 실행<br>서버 측: PHP, JSP, ASP, Python<br>클라이언트 측: <b>JavaScript</b><br>쉘: Bash', 'c3'),
        B('선언형', '"어떻게" 대신 "<b>무엇을</b>"<br>함수형 LISP, Haskell · 논리형 Prolog<br>SQL · HTML 도 선언형', 'c4'))),
    T('명령형 = 절차적 + 객체지향 (선언형의 반대). JavaScript 는 Java 와 다른 언어, 클래스 대신 <b>프로토타입</b>으로 상속하는 스크립트 언어')
  );

  /* 11 */
  CV['언어 분류 · 라이브러리'] = V(
    S('언어 분류',
      R(4,
        B('절차적', 'C · FORTRAN · COBOL · ALGOL', 'c1'),
        B('객체지향', 'Java · C++ · C# · Smalltalk', 'c2'),
        B('스크립트', 'JavaScript · PHP · Python · Perl · Bash (인터프리터)', 'c3'),
        B('선언형', '함수형 LISP · Haskell<br>논리형 Prolog', 'c4'))),
    S('라이브러리 = 표준 + 외부 · C 헤더',
      P(['<b>stdio.h</b> 입출력', '<b>stdlib.h</b> 메모리·변환', '<b>string.h</b> 문자열', '<b>math.h</b> 수학', '<b>time.h</b>'])),
    S('배치 프로그램',
      batchSvg + CAP(K('이벤트') + ' 배치 = 정한 조건이 생기면 자동 실행 · ' + K('온디맨드') + ' 배치 = 사용자가 요청할 때 실행 · ' + K('정기') + ' 배치 = 정한 시점(매일·매월)에 실행') +
      P(['필수: 대용량', '자동화', '견고성', '안정성·신뢰성', '성능'])),
    S('변수명 표기법',
      R(4, B('카멜', 'myName', 'c1'), B('파스칼', 'MyName', 'c2'), B('스네이크', 'my_name', 'c3'), B('헝가리안', 'strName', 'c4')))
  );

  /* 12 */
  CV['Java 핵심'] = V(
    S('접근 제어자 (넓음 → 좁음)',
      '<div class="vz3-acc">' +
      '<span class="hd"></span><span class="hd">같은 클래스</span><span class="hd">같은 패키지</span><span class="hd">하위 클래스</span><span class="hd">전체</span>' +
      '<span class="t">public</span><span class="o">O</span><span class="o">O</span><span class="o">O</span><span class="o">O</span>' +
      '<span class="t">protected</span><span class="o">O</span><span class="o">O</span><span class="o">O</span><span class="x">X</span>' +
      '<span class="t">default</span><span class="o">O</span><span class="o">O</span><span class="x">X</span><span class="x">X</span>' +
      '<span class="t">private</span><span class="o">O</span><span class="x">X</span><span class="x">X</span><span class="x">X</span>' +
      '</div>'),
    S('오버라이딩: 실제 객체 기준',
      C('class A { void f() { System.out.print("A"); } }\nclass B extends A { void f() { System.out.print("B"); } }') +
      E([['A obj = new B(); obj.f();', 'B', '실제 객체 = B']])),
    S('키워드',
      R(2,
        VS(MINI(mExt, 'extends', '클래스 상속 · <b>단일</b>', 'c1'), MINI(mImp, 'implements', '인터페이스 구현 · <b>다중</b> 가능', 'c2')),
        VS(B('abstract', '추상 클래스 · 객체 생성 불가', 'c3'), B('final', '상속·재정의 금지', 'c4'))) +
      R(3, B('static', '객체 없이 사용 · 모든 객체가 공유', 'c1'), B('this', '자기 자신', 'c2'), B('super', '부모', 'c2'))),
    S('예외', F(B('try', ''), B('catch', ''), B('finally', '<b>항상</b> 실행', 'hl')))
  );

  /* 13 */
  CV['Python 핵심'] = V(
    S('a = [1, 2, 3, 4, 5]',
      CELLS([['1', '0 / -5'], ['2', '1 / -4'], ['3', '2 / -3'], ['4', '3 / -2', 1], ['5', '4 / -1']]) +
      E([['a[1:4]', '[2, 3, 4]', '끝 인덱스 미포함'], ['a[::-1]', '[5, 4, 3, 2, 1]'], ['a[-2]', '4'], ['a[::2]', '[1, 3, 5]'], ['list(range(1, 10, 3))', '[1, 4, 7]']])),
    S('연산',
      E([['7 // 2', '3', '몫'], ['7 / 2', '3.5'], ['2 ** 3', '8', '거듭제곱'], ['"abc" * 2', "'abcabc'"]])),
    S('자료형',
      R(4,
        MINI(tList, '리스트 <code>[ ]</code>', '변경 가능 · 순서 O<br>append, insert, remove, pop, extend, sort, reverse', 'c1', 76),
        MINI(tTup, '튜플 <code>( )</code>', '<b>변경 불가</b>', 'bad', 62),
        MINI(tDict, '딕셔너리 <code>{k: v}</code>', '키-값', 'c3', 74),
        MINI(tSet, '세트 <code>{ }</code>', '중복 X · 순서 X<br>add, update, remove', 'c4', 78)))
  );

  /* 14 */
  CV['표준 라이브러리 · 함수 원형'] = V(
    S('라이브러리 = 자주 쓰는 함수·클래스 모음', libSvg + CAP('모듈(파일 하나) &lt; 패키지(모듈 묶음) &lt; 라이브러리')),
    S('C 헤더',
      R(2,
        B('stdio.h', 'printf, scanf, fopen, fclose, getchar, puts', 'c1'),
        B('stdlib.h', 'malloc, free, <b>atoi</b>(문자열→정수), rand, exit', 'c2'),
        B('string.h', '<b>strlen</b>(길이, 널 제외), strcpy(복사), strcat(이어붙임), strcmp(비교, 같으면 0)', 'c3'),
        B('math.h', 'sqrt, pow, fabs, ceil(올림), floor(내림)', 'c4'))),
    S('Java 패키지',
      R(4, B('java.lang', 'String, Math, System · <b>import 없이 자동</b>', 'hl'), B('java.util', 'Scanner, ArrayList, HashMap', 'c1'), B('java.io', '파일 입출력', 'c1'), B('java.net', '네트워크', 'c1'))),
    S('Python',
      P(['import math', 'from math import sqrt', 'import numpy as np']) +
      P(['표준: math', 'random', 'datetime', 'os', 'sys', 're(정규식)', 'json'])),
    S('C 함수 원형(프로토타입) = 쓰기 전에 ' + K('반환형·이름·매개변수 형') + '만 미리 선언',
      P(['몸체 없이 ; 로 끝', '헤더 파일 = 원형 모음']) +
      C('#include &lt;stdio.h&gt;\nint add(int a, int b);     // 원형 (int add(int, int); 도 가능)\nint main(void) { printf("%d", add(3, 4)); }   // 7\nint add(int a, int b) { return a + b; }       // 정의는 아래에')),
    T('"프로토타입" 3가지 뜻: C 함수 원형 / 견본을 빨리 만들어 요구사항 확인하는 <b>시제품</b> / JavaScript <b>prototype</b> 객체 상속')
  );

  /* 15 */
  CV['입출력 · 예외 처리'] = V(
    S('입출력',
      R(3,
        B('C', '출력 printf, puts, putchar<br>입력 scanf("%d", <b>&amp;a</b>), getchar, fgets', 'c1'),
        B('Java', '출력 System.out.print / println / printf<br>입력 Scanner sc = new Scanner(System.in); sc.nextInt()', 'c2'),
        B('Python', '출력 print(값, sep=\' \', end=\'\\n\')<br>입력 input() → 항상 <b>문자열</b> · int(input())', 'c3')) +
      pfSvg + CAP('<code>printf("[%6.2f][%-5s][%04d]", 2.5, "ab", 42)</code> → <code>[&nbsp;&nbsp;2.50][ab&nbsp;&nbsp;&nbsp;][0042]</code> · 칠한 칸 = 채운 빈칸·0') +
      E([['print("a", "b", sep="-", end="!")', 'a-b!']])),
    S('파일',
      P(['C fopen("a.txt", "r")', '<b>r</b> 읽기', '<b>w</b> 쓰기(덮어씀)', '<b>a</b> 추가']) +
      P(['Python <b>with open(...) as f:</b> → 블록 끝나면 자동 닫힘'])),
    S('예외 처리 = 실행 중 예외(0으로 나누기, 범위 밖 인덱스 등)를 잡아 멈추지 않게',
      P(['C: 예외 구문 없음 → 반환값으로 확인']) +
      R(2,
        B('Java', 'try – catch – finally<br><b>throw</b> 예외 발생시킴<br><b>throws</b> 호출한 쪽에 떠넘김 선언', 'c2'),
        B('Python', 'try – except – else – finally · <b>raise</b><br>ZeroDivisionError, ValueError, IndexError, KeyError, TypeError', 'c3')) +
      VS(B('Checked', '컴파일 때 처리 강제<br>IOException, SQLException', 'c1'),
         B('Unchecked', 'RuntimeException 계열<br>NullPointer, ArrayIndexOutOfBounds, Arithmetic, NumberFormat', 'c4'))),
    S('Python try 흐름',
      F(B('try', 'r = a // b'), B('except', '예외 시 → "E", return -1', 'bad'), B('finally', '<b>항상</b> "F"', 'hl')) +
      F(B('try', ''), B('else', '예외 없을 때만 → "O", return r', 'ok'), B('finally', '"F"', 'hl')) +
      E([['print(div(7, 2))', 'OF3'], ['print(div(1, 0))', 'EF-1']]))
  );

  /* 16 */
  CV['운영체제 종류 · 환경변수'] = V(
    S('운영체제 종류',
      R(2,
        B('Windows (MS)', 'GUI · 선점형 멀티태스킹 · <b>PnP</b>(자동 장치 인식) · 개인용 중심', 'c1'),
        B('UNIX (AT&amp;T 벨 연구소)', '대부분 ' + K('C 언어') + ' → 이식성 높음 · <b>다중 사용자·다중 작업</b> · 트리 구조 파일 시스템 · 서버용', 'c2'),
        B('Linux (리누스 토르발스)', 'UNIX 호환 · ' + K('오픈 소스') + '<br>배포판 Ubuntu, Debian, Red Hat, Rocky', 'c3'),
        B('그 밖', 'macOS: UNIX(BSD) 기반<br><b>Android</b>: 리눅스 커널, 오픈 소스<br>iOS: 애플, 폐쇄형', 'c4'))),
    S('운영 방식 발달',
      FA(B('1세대', '일괄 처리'), B('2세대', '다중 프로그래밍 · 다중 처리 · 시분할 · 실시간'), B('3세대', '다중 모드'), B('4세대', '분산 처리'))),
    S('환경변수 = ' + K('이름=값') + ' 설정 · 부모 → <b>자식 프로세스로 물려짐</b>',
      VS(B('Linux / UNIX', 'PATH, HOME, USER, SHELL, PWD, LANG<br>보기: echo $PATH · env · printenv · set<br>설정: export NAME=값<br>영구: ~/.bashrc, /etc/profile<br>PATH 구분자 콜론 <b>:</b>', 'c2'),
         B('Windows', 'PATH, USERPROFILE, TEMP, SystemRoot<br>보기: echo %PATH% · set<br>설정: set(현재 창)<br>영구: setx<br>PATH 구분자 세미콜론 <b>;</b>', 'c1')) +
      P([K('PATH') + ' = 실행 파일을 찾아보는 폴더 목록', 'Java 개발: JAVA_HOME', 'CLASSPATH'])),
    T('<code>export</code> 없이 만든 쉘 변수는 자식 프로세스에 전달 안 됨. env/printenv = 환경변수만, set = 쉘 변수까지')
  );

  /* 17 */
  CV['운영체제 · 프로세스'] = V(
    S('OS 목적 (성능 평가 기준)', R(4, B(K('처리 능력 향상'), 'Throughput · 일정 시간 처리량', 'c1'), B(K('반환 시간 단축'), 'Turnaround · 의뢰 → 결과까지', 'c1'), B(K('사용 가능도 향상'), 'Availability · 필요할 때 바로 사용', 'c1'), B(K('신뢰도 향상'), 'Reliability · 오류 없이 정확히', 'c1'))),
    S('프로세스 상태 전이',
      '<div class="vz-flow">' + B('생성', '') + '<span class="vz-arr">→</span>' + B('준비', '', 'c2') + '<span class="vz-arr">⇄</span>' + B('실행', '', 'c1') + '<span class="vz-arr">→</span>' + B('종료', '') + '</div>' +
      R(2, B('준비 → 실행', K('디스패치'), 'c2'), B('실행 → 준비', '타이머 런아웃 (할당 시간 만료)', 'c1')) +
      FA(B('실행', '', 'c1'), B('대기', 'Block', 'c4'), B('준비', 'Wake-up', 'c2'))),
    S('관련 용어',
      R(3,
        MINI(tPcb, 'PCB', '프로세스 정보: 상태, 고유 번호, 우선순위, CPU 레지스터, 메모리 정보', 'c3', 74),
        MINI(tCtx, '문맥 교환', 'Context Switching · 프로세스 바뀔 때 상태 저장·복원', 'c3', 70),
        MINI(tThr, '스레드', '프로세스 안 실행 단위 · 자원 공유 · 경량 프로세스', 'c3', 70))),
    S('운영체제 종류 · UNIX 구조',
      P(['Windows', 'UNIX', 'Linux', 'MacOS', 'Android', 'iOS']) +
      unixSvg + CAP('UNIX = 커널 + 쉘 + 유틸리티 · 명령은 쉘이 해석해 커널로'))
  );

  /* 18 */
  CV['기억장치 관리'] = V(
    S('배치 전략 (빈 공간 중 어디에?)',
      R(3,
        MINI(FIT(0, 'c1'), K('최초 적합'), 'First Fit · 처음 맞는 곳', 'c1', 70),
        MINI(FIT(1, 'c2'), K('최적 적합'), 'Best Fit · 단편화 가장 작게', 'c2', 70),
        MINI(FIT(2, 'c4'), K('최악 적합'), 'Worst Fit · 단편화 가장 크게', 'c4', 70)) +
      CAP('빈 공간 20K · 12K · 30K 에 10K 를 넣을 때 (점선 칸 = 빈 공간)')),
    S('단편화',
      VS(MINI(fIn, '내부', '할당 공간이 남음', 'c1'), MINI(fEx, '외부', '공간이 작아 할당 못함', 'c4', 76)) +
      R(3, MINI(fMerge, '통합', '이웃한 빈 공간을 하나로', 'ok'), MINI(fComp, '압축', '흩어진 빈 공간을 한쪽으로 모음 (쓰레기 수집)', 'ok'), MINI(fBud, '버디 시스템', '2의 거듭제곱 크기로 쪼개 할당', 'ok'))),
    S('가상기억장치',
      VS(MINI(vPg, '<b>페이징</b>', '고정 크기 → 내부 단편화', 'c2', 80), MINI(vSg, '<b>세그멘테이션</b>', '가변 크기 → 외부 단편화', 'c3', 80))),
    S('페이지 크기가 작으면',
      R(4, B('단편화 ↓', '', 'ok'), B('페이지 맵 테이블 ↑', '', 'bad'), B('입출력 횟수 ↑', '', 'bad'), B('필요한 내용만 적재', '', 'ok'))),
    S('스래싱 · 구역성',
      B(K('스래싱'), '페이지 교체에 시간을 더 쓰는 현상', 'bad') +
      R(2, B('워킹 셋', '일정 시간 자주 참조하는 페이지 집합을 메모리에 유지', 'ok'), B('PFF', '페이지 부재 빈도 보고 프레임 수 늘리고 줄임', 'ok')) +
      locSvg + CAP('시간 구역성: 반복문 · 스택 · 카운팅 / 공간 구역성: 배열 순회 · 순차 코드'))
  );

  /* 19 */
  CV['페이지 교체 알고리즘'] = V(
    S('무엇을 내보낼까',
      R(3,
        MINI(rFifo, K('FIFO'), '가장 먼저 들어온 페이지', 'c1', 80),
        MINI(rOpt, K('OPT'), '앞으로 가장 오래 안 쓸 페이지 · 이론상 최적, 실현 어려움 · Belady', 'hl', 80),
        MINI(rLru, K('LRU'), '가장 오랫동안 <b>사용 안 한</b>', 'c2', 80),
        MINI(rLfu, K('LFU'), '사용 <b>빈도</b> 가장 적은', 'c2', 80),
        MINI(rNur, 'NUR', '최근 사용 안 한 · 참조 비트·변형 비트', 'c3', 80),
        MINI(rScr, 'SCR (2차 기회)', 'FIFO 보완', 'c3', 80)) +
      CAP('프레임 3칸에 새 페이지 4 가 들어올 때 빨간 칸이 나감 · 아래 줄 = 고르는 기준')),
    S('LRU 예: 참조열 1 2 3 1 4 2, 프레임 3개',
      R(3,
        B('1 → [1]', '부재', 'bad'),
        B('2 → [1 2]', '부재', 'bad'),
        B('3 → [1 2 3]', '부재', 'bad'),
        B('1 → [1 2 3]', '적중', 'ok'),
        B('4 → [1 4 3]', '부재 · 2가 가장 오래 안 씀', 'bad'),
        B('2 → [1 4 2]', '부재 · 3 교체', 'bad')) +
      P(['페이지 부재 <b>5회</b>'])),
    T('Belady 둘: <b>OPT</b> = Belady가 제안한 <b>최적</b> 교체 / <b>Belady 이상 현상</b> = <b>FIFO</b>에서 프레임을 늘려도 부재가 오히려 늘 수 있음')
  );

  /* 20 */
  CV['CPU 스케줄링'] = V(
    S('비선점 vs 선점',
      VS(MINI(mNp, '비선점', K('FCFS') + '(FIFO) 도착 순<br>' + K('SJF') + ' 실행 시간 짧은 것 먼저<br>' + K('HRN') + ' SJF의 기아 보완<br>우선순위 · 기한부', 'c1', 78),
         MINI(mPr, '선점', K('RR') + ' 시간 할당량 돌아가며<br>' + K('SRT') + ' 남은 시간 짧은 것 (선점형 SJF)<br>다단계 큐(MLQ)<br>다단계 피드백 큐(MLFQ)', 'c2', 78))),
    S('HRN 우선순위',
      B(K('(대기 시간 + 서비스 시간) / 서비스 시간'), '값이 <b>클수록</b> 먼저', 'hl')),
    S('반환 시간', FX('=', B('반환 시간', ''), B('종료 시각 − 도착 시각', ''), B('대기 시간 + 실행 시간', ''))),
    S('에이징(Aging)', FA(B('오래 기다림', ''), B('우선순위 올림', ''), B('<b>기아(무한 연기)</b> 방지', '', 'ok')))
  );

  /* 21 */
  CV['교착상태 (Deadlock)'] = V(
    S('발생 4조건 (모두 충족해야 발생)',
      R(4, MINI(mMx, K('상호 배제'), '자원을 한 번에 한 프로세스만', 'bad'), MINI(mHw, K('점유와 대기'), '자원 쥔 채 다른 자원 기다림', 'bad'), MINI(mNp2, K('비선점'), '남의 자원 강제로 못 뺏음', 'bad'), MINI(mCy, K('환형 대기'), '서로의 자원을 원 모양으로 기다림', 'bad'))),
    S('해결 방법',
      R(4,
        MINI(dPrev, '예방', '4조건 중 하나를 부정', 'c1'),
        MINI(dAvoid, '회피', '안전 상태 유지 → ' + K('은행원 알고리즘') + '(Dijkstra)', 'hl', 80),
        MINI(dDet, '발견', '자원 할당 그래프로 탐지', 'c3', 72),
        MINI(dRec, '회복', '프로세스 종료 · 자원 선점', 'c4', 74))),
    S('상호 배제 구현',
      P(['데커 · 피터슨: 두 프로세스용 SW 기법', '램포트 빵집: 번호표 · n개 프로세스']) +
      semSvg + CAP(K('세마포어') + ' = 정수 S를 P·V로만 다룸 · <b>P</b> 얻기: S 감소, 없으면 대기 · <b>V</b> 반납: S 증가, 대기 프로세스 깨움') +
      B('모니터', '공유 자원 + 접근 프로시저를 묶어 한 번에 하나만 진입', 'c2'))
  );

  /* 22 */
  CV['디스크 스케줄링 · 파일'] = V(
    S('디스크 스케줄링',
      R(3,
        MINI(DISK([50, 80, 20, 90, 40], 'c1'), 'FCFS', '요청 순 · 총 이동 210', 'c1', 80),
        MINI(DISK([50, 40, 20, 80, 90], 'c2'), K('SSTF'), '현재 위치에서 탐색 거리 가장 짧은 것 · 총 이동 100', 'c2', 80),
        MINI(DISK([50, 80, 90, 100, 40, 20], 'c3'), K('SCAN'), '한 방향 끝까지 이동하며 처리 (엘리베이터) · 총 이동 130', 'c3', 80),
        MINI(DISK([50, 80, 90, 100, 0, 20, 40], 'c3', 3), 'C-SCAN', '한 방향만 처리 후 처음으로 · 총 이동 190 (복귀 100 포함)', 'c3', 80),
        MINI(DISK([50, 80, 90, 40, 20], 'c4'), 'LOOK', 'SCAN 이지만 마지막 요청까지만 · 총 이동 110', 'c4', 80)) +
      CAP('헤드는 50 에서 출발 · 요청 도착 순 80 · 20 · 90 · 40 · 아래로 갈수록 나중 · 점선 = 처리 없이 돌아감 · SCAN 계열은 오른쪽부터')),
    S('RAID 및 파일 구조', P(['순차', '색인 순차(ISAM)', '직접(해싱)'])),
    S('UNIX/Linux 명령',
      E([['ls -l', '목록', '권한·크기까지'], ['cp memo.txt copy.txt', '복사', 'memo 는 그대로, copy 가 생김'], ['mv copy.txt docs/', '이동', 'docs 폴더 안으로'], ['mv memo.txt note.txt', '이름변경', '같은 폴더면 이름만 바뀜'], ['rm note.txt', '삭제'],
        ['chmod 640 a.txt', '권한', 'rw- r-- ---'], ['chown kim a.txt', '소유자', 'kim 으로'], ['ps -ef', '프로세스', '실행 중인 것 전부'], ['kill -9 1234', '종료', '1234번 강제 종료'],
        ['cat log.txt', '내용 보기'], ['grep error log.txt', '문자열 검색', 'error 있는 줄만'], ['pwd', '현재 경로'], ['fork()', '프로세스 생성', '명령어가 아니라 시스템 호출']]) +
      T('<b>cp</b> 는 원본이 <b>남고</b>, <b>mv</b> 는 원본이 <b>사라짐</b>(이동). mv 는 이름 바꾸기에도 씀.')),
    S('chmod 754 file → ' + K('rwx r-x r--') + ' (r=4, w=2, x=1)',
      R(3,
        B('<span class="vz3-big">7</span> 소유자', 'rwx = 4+2+1', 'c1'),
        B('<span class="vz3-big">5</span> 그룹', 'r-x = 4+1', 'c2'),
        B('<span class="vz3-big">4</span> 기타', 'r-- = 4', 'c3')))
  );

  /* 23 */
  CV['쉘 스크립트 (Bash)'] = V(
    S('쉘 = 명령을 해석해 커널에 전달하는 ' + K('명령어 해석기'),
      P(['sh(본 쉘)', '<b>bash</b>', 'csh', 'ksh', 'zsh']) +
      FA(B('#!/bin/bash', '첫 줄 셔뱅'), B('chmod +x a.sh', ''), B('./a.sh', '실행')) + P(['주석 #'])),
    S('따옴표',
      P(['name="kim"  (= 앞뒤 공백 금지)']) +
      VS(MINI(tDq, '큰따옴표 "hi $name"', '→ <b>hi kim</b> (변수 치환)', 'c1', 68), MINI(tSq, "작은따옴표 'hi $name'", '→ <b>hi $name</b> (그대로)', 'c2', 68))),
    S('예제 코드',
      C('if [ "$1" -gt 5 ]; then echo "big"\nelif [ "$1" -eq 5 ]; then echo "five"\nelse echo "small"; fi\nsum=0\nfor i in 1 2 3 4; do sum=$((sum + i)); done\necho "sum=$sum"           # sum=10\necho "$# $1"              # 인자 개수, 첫 인자\ncase "$2" in start) echo S;; stop) echo T;; *) echo U;; esac') +
      F(B('./a.sh 7 stop', ''), B('big', '7 &gt; 5'), B('sum=10', ''), B('2 7', '$# $1'), B('T', 'stop', 'hl'))),
    S('특수 변수',
      P(['예) <code>./run.sh lee 3 go</code> 로 실행하면']) +
      R(3, B('$0', '스크립트 이름 · 예) <code>./run.sh</code>', 'c1'), B('$1~$9', '인자 · 예) $1=<code>lee</code> $2=<code>3</code> $3=<code>go</code>', 'c1'), B('$#', '인자 개수 · 예) <code>3</code> ($0 은 안 셈)', 'c1'), B('$@', '모든 인자 · 예) <code>lee 3 go</code>', 'c1'), B('$?', '직전 명령 종료 상태 · <b>0 = 성공</b> · 예) 없는 파일을 ls 한 뒤 <code>echo $?</code> → <code>2</code> 같은 0 아닌 값 (실패)', 'hl'))),
    S('비교',
      P(['<b>-eq</b> 같음', '<b>-ne</b> 다름', '<b>-gt</b> 큼', '<b>-ge</b> 크거나 같음', '<b>-lt</b> 작음', '<b>-le</b>']) +
      P(['문자열 <b>=</b> <b>!=</b>', '<b>-z</b> 빈 문자열', '<b>-f</b> 파일 있음', '<b>-d</b> 디렉터리 있음']) +
      E([['[ 4 -lt 9 ]', '참', '4 &lt; 9 · $? = 0'], ['[ "a" = "b" ]', '거짓', '문자열 다름 · $? = 1'], ['[ -z "" ]', '참', '빈 문자열']])),
    S('예시 한 줄로 읽기',
      '<div class="vz-box hl"><div class="vz-h" style="font-family:var(--f-mono);overflow-wrap:anywhere">./run.sh lee 3 go  →  echo "$# $3"</div>' +
      '<div class="vz-d">$# = 인자 개수 <b>3</b>, $3 = 세 번째 인자 <b>go</b> → 출력 <code>3 go</code>. 스크립트 이름 ./run.sh 는 <b>$0</b> 이라 개수에 안 들어감.</div></div>' +
      T('<b>$#</b> 는 개수(숫자 하나), <b>$@</b> 는 인자 전체 목록. <b>$?</b> 는 0 이 <b>성공</b> (참 = 1 이 아님).')),
    S('끝맺음 · 기타',
      P(['if … <b>fi</b>', 'case … <b>esac</b>', 'for/while … do … <b>done</b>']) +
      P(['산술 <b>$((a+b))</b>', '명령 치환 <b>$(date)</b>', '파이프 <b>|</b>', '<b>&gt;</b> 덮어쓰기', '<b>&gt;&gt;</b> 추가'])),
    T('<code>[ $a -gt 5 ]</code> 대괄호 안쪽에 공백 필수. 숫자 비교에 <code>&gt;</code> 를 쓰면 리다이렉션이 된다')
  );

  /* 24 */
  CV['인터넷 구성 · 웹서버 · WAS'] = V(
    S('인터넷 = ' + K('TCP/IP') + ' 로 전 세계 네트워크 연결 · 시작은 미 국방성 <b>ARPANET</b>',
      R(4, B('호스트', '클라이언트 · 서버', 'c1'), B('<b>라우터</b>', '경로 선택', 'c2'), B('<b>게이트웨이</b>', '서로 다른 네트워크·프로토콜 연결', 'c3'), B('ISP', '인터넷 서비스 제공자', 'c4'))),
    S('DNS · URL',
      FA(B('www.example.co.kr', '도메인 이름'), B(K('DNS'), '변환', 'hl'), B('IP 주소', '')) +
      FX(' ', B('https://', '프로토콜'), B('shop.kr', '호스트'), B(':443', '포트'), B('/item', '경로'), B('?id=7', '쿼리'))),
    S('규모 (인트라넷 = 기업 내부용 인터넷)', M([['LAN 건물', 25], ['MAN 도시', 60], ['WAN 국가·대륙', 100]])),
    S('망 형태',
      R(3,
        MINI(nStar, '성형 Star', '중앙 노드에 모두 연결 · 중앙 고장 = 전체 마비', 'c1'),
        MINI(nBus, '버스 Bus', '한 회선에 여러 노드 · 노드 추가 쉬움', 'c1'),
        MINI(nRing, '링 Ring', '고리 모양, 이웃과 연결', 'c1'),
        MINI(nTree, '계층 Tree', '트리 모양으로 분산', 'c1'),
        MINI(nMesh, '망형 Mesh', '모든 노드끼리 연결 · 회선 ' + K('n(n−1)/2') + ' · 노드당 포트 n−1 · 신뢰성 높음', 'hl'))),
    S('웹서버 vs WAS',
      VS(B('웹서버', 'HTTP 요청 → ' + K('정적 콘텐츠') + '(HTML, 이미지, CSS)<br><b>Apache HTTP Server, Nginx, IIS</b>(Microsoft)', 'c1'),
         B('WAS', 'DB 조회·업무 로직 → ' + K('동적 콘텐츠') + '<br><b>Tomcat</b>, JEUS, WebLogic, WebSphere, JBoss(WildFly)', 'c2')) +
      FA(B('브라우저', ''), B('웹서버', '정적', 'c1'), B('WAS', '동적', 'c2'), B('DB서버', '', 'c3'))),
    T('Apache(웹서버) ↔ Tomcat(WAS) 바꿔 묻기 잦음. 웹서버와 WAS를 나누면 부하 분산·보안에 유리')
  );

  /* 25 */
  CV['OSI 7계층 · 장비'] = V(
    S('위 = 사용자 쪽, 아래 = 전선 쪽',
      ST(
        L('7', '<b>응용</b> · 사용자 서비스<br>HTTP, FTP, SMTP, DNS, Telnet'),
        L('6', '<b>표현</b> · 코드 변환, 암호화, 압축<br>JPEG, MPEG'),
        L('5', '<b>세션</b> · 대화 제어, 동기점'),
        L('4', '<b>전송</b> · 종단 간 신뢰성, 흐름 제어<br>' + K('TCP') + ', ' + K('UDP'), true),
        L('3', '<b>네트워크</b> · 경로 설정(라우팅)<br>' + K('라우터') + ', IP, ICMP(오류·제어 메시지), ARP(IP→MAC)', true),
        L('2', '<b>데이터 링크</b> · 오류·흐름 제어, 프레임 (끝에 FCS = 오류 검출)<br>' + K('스위치') + ', ' + K('브리지') + ', HDLC(비트 단위 링크 제어), PPP(점대점)', true),
        L('1', '<b>물리</b> · 전기적 신호<br>' + K('허브') + ', ' + K('리피터'), true))),
    S('데이터 단위',
      F(B('비트', '1'), B('프레임', '2'), B('패킷', '3'), B('세그먼트', '4'), B('메시지', '5~7'))),
    S('TCP/IP 4계층 (아래 → 위)',
      F(B('네트워크 액세스', '', 'c1'), B('인터넷', '', 'c2'), B('전송', '', 'c3'), B('응용', '', 'c4')))
  );

  /* 26 */
  CV['IP 주소 · 서브네팅'] = V(
    S('IPv4 vs IPv6',
      ipLenSvg +
      VS(B('IPv4', K('32비트') + '<br>8비트 × 4부분 · 10진수', 'c1'),
         B('IPv6', K('128비트') + '<br>16비트 × 8부분 · 16진수(콜론)<br>유니캐스트 · 멀티캐스트 · <b>애니캐스트</b> (브로드캐스트 없음)<br>보안·QoS 강화 · 자동 설정', 'c2'))),
    S('IPv4 클래스 (첫 옥텟)',
      clsSvg),
    S('서브네팅 예: 192.168.1.0/26',
      F(B('/26', '마스크 255.255.255.192'), B('서브넷', '2² = 4개'), B('각 주소', '2⁶ = 64개'), B('사용 가능 호스트', '64 − 2 = <b>62개</b>', 'hl')) +
      P(['−2 = 네트워크·브로드캐스트 제외', '첫 서브넷 .0 ~ .63 (브로드캐스트 .63)'])),
    S('블록 크기 표 — 마지막 옥텟 기준 (블록 = 2^(32−n))',
      R(3, B('/25', '블록 <b>128</b> · 마스크 .128 · 호스트 126'), B('/26', '블록 <b>64</b> · 마스크 .192 · 호스트 62'), B('/27', '블록 <b>32</b> · 마스크 .224 · 호스트 30', 'hl'),
        B('/28', '블록 <b>16</b> · 마스크 .240 · 호스트 14'), B('/29', '블록 <b>8</b> · 마스크 .248 · 호스트 6'), B('/30', '블록 <b>4</b> · 마스크 .252 · 호스트 2')) +
      CAP('/ 숫자가 1 커질 때마다 블록은 <b>반으로</b>. 마스크 끝 = 256 − 블록')),
    S('예시로 읽기 — 172.16.5.140/27 은 어느 구간?',
      F(B('/27', '블록 32'), B('32 배수로 자르기', '.0 · .32 · .64 · .96 · <b>.128</b> · .160 …'), B('140 은 128~159', '', 'hl')) +
      R(3, B('네트워크', '<code>172.16.5.128</code>', 'c1'), B('브로드캐스트', '<code>172.16.5.159</code>', 'c2'), B('호스트', '.129 ~ .158 · <b>30개</b>', 'ok')) +
      T('브로드캐스트는 <b>다음 구간 시작 − 1</b> (160 − 1 = 159). 블록 크기 32 를 그대로 호스트 수로 쓰면 틀림 (32 − 2 = 30).')),
    S('NAT', natSvg + CAP('사설 IP ⇄ 공인 IP'))
  );

  /* 27 */
  CV['프로토콜 · 포트'] = V(
    S('TCP vs UDP',
      VS(MINI(mTcp, K('TCP'), '연결형 · 신뢰성 · 순서·흐름·오류 제어', 'c1', 90), MINI(mUdp, K('UDP'), '비연결형 · 빠름 · 신뢰성 낮음 · 실시간 스트리밍, DNS', 'c2', 90)) +
      FA(B('SYN', '연결 요청'), B('SYN+ACK', '요청 확인'), B('ACK', '확인', 'hl')) +
      P(['TCP 3-way handshake'])),
    S('주소 · 제어',
      R(2,
        MINI(MAP2('IP', 'MAC', 'c3'), K('ARP') + ' 주소 결정', 'IP → MAC', 'c3', 60),
        MINI(MAP2('MAC', 'IP', 'c3'), K('RARP') + ' 역 주소 결정', 'MAC → IP', 'c3', 60),
        MINI(mPing, 'ICMP 인터넷 제어 메시지', '오류·제어 메시지 (ping)', 'c4'),
        MINI(mIgmp, 'IGMP', '멀티캐스트 그룹', 'c4', 80))),
    S('포트',
      P(['<b>20/21</b> FTP', '<b>22</b> SSH', '<b>23</b> Telnet', '<b>25</b> SMTP', '<b>53</b> DNS', '<b>69</b> TFTP', '<b>80</b> HTTP', '<b>110</b> POP3', '<b>143</b> IMAP', '<b>443</b> HTTPS'])),
    S('라우팅',
      VS(MINI(tIgp, '내부 IGP', '<b>RIP</b> 거리 벡터 · 홉 수 최대 15<br><b>OSPF</b> 링크 상태 · 다익스트라', 'c1'), MINI(tEgp, '외부 EGP', '<b>BGP</b> 서로 다른 자율 시스템(AS) 사이 · 경로 벡터', 'c2')))
  );

  /* 28 */
  CV['DB서버 · 패키지 관리'] = V(
    S('DB서버 = DBMS 설치 · 데이터 저장·조회 요청 처리',
      R(3,
        B('Oracle <b>1521</b>', '상용 · 대형 시스템', 'c1'),
        B('MS-SQL Server <b>1433</b>', 'Microsoft 상용', 'c1'),
        B('MySQL <b>3306</b>', '오픈 소스 (현재 Oracle 소유)', 'c2'),
        B('MariaDB <b>3306</b>', 'MySQL 에서 갈라진 오픈 소스', 'c2'),
        B('PostgreSQL <b>5432</b>', '오픈 소스 객체-관계형', 'c2'),
        B('SQLite —', '서버 없이 <b>파일 하나</b> (임베디드·모바일)', 'c3'))),
    S('NoSQL · 연결 표준',
      R(3, B('MongoDB', '문서', 'c4'), B('Redis', '키-값 · 메모리', 'c4'), B('Cassandra', '컬럼', 'c4')) +
      VS(B('<b>ODBC</b>', '언어 무관', 'c1'), B('<b>JDBC</b>', 'Java', 'c2'))),
    S('DBMS 선정 고려', P([K('가용성'), K('성능'), K('상호 호환성'), K('기술 지원'), K('구입 비용')])),
    S('패키지 = 프로그램 + 필요한 파일·설정 묶은 설치 단위',
      P(['<b>패키지 관리자</b>: 설치 · 업데이트 · 삭제', K('의존성 자동 해결')]) +
      R(3,
        B('Debian·Ubuntu', '<b>apt</b> (dpkg, .deb)<br>sudo apt install nginx', 'c1'),
        B('Red Hat·CentOS·Rocky', '<b>yum / dnf</b> (rpm, .rpm)', 'c1'),
        B('Python', '<b>pip</b> (PyPI)<br>pip install requests', 'c2'),
        B('Node.js', '<b>npm</b> (package.json)', 'c2'),
        B('Java', 'Maven, Gradle (중앙 저장소)', 'c2'))),
    T('"패키지" 여러 뜻: 설치 패키지 / Java·Python 코드 묶음(package, import) / 1과목 "패키징"(배포용 제품화)')
  );
  /* ===== 기출 개념 보강 (quiz-cover-s3.js 쪽지가 묻는 개념을 그림 정리 끝에 덧붙임) ===== */
  function ADD(t, html) { if (CV[t]) CV[t] = CV[t].replace(/<\/div>$/, function () { return html + '</div>'; }); }

  ADD('개발환경 · 서버 프레임워크 · 배치',
    S('배치 프로그램 필수 요소 5',
      R(3,
        B(K('대용량 데이터'), '많은 데이터를 한꺼번에', 'c1'),
        B(K('자동화'), '심각한 오류 외엔 사람 개입 X', 'c1'),
        B(K('견고성'), '잘못된 데이터·예외에도 중단 X', 'c1'),
        B(K('안정성'), '언제 무슨 문제인지 추적', 'c1'),
        B(K('성능'), '정해진 시간 안에 끝냄 · 다른 앱 방해 X', 'hl')) +
      T('"시간 안에 완료 · 남 방해 X" 는 <b>성능</b>. 무결성은 이 5개에 없다')) +
    S('DBMS 고를 때 따지는 것',
      P([K('가용성'), K('성능'), K('상호 호환성'), K('기술 지원'), K('구입 비용')]) +
      T('네트워크 구성도는 DBMS 선정 기준이 아니다')));

  ADD('서버 보안 취약점 · API',
    S('보안 단체 · 목록',
      R(3,
        B(K('OWASP'), '웹 보안 취약점을 연구하는 오픈소스 프로젝트 · Top 10 발표', 'hl'),
        B('CVE', '공개 취약점마다 붙는 번호', 'c3'),
        B('CWE', '약점 종류 분류', 'c3'))));

  ADD('데이터 타입 · 변수',
    S('이름 함정 (C)',
      E([['int unit-price;', '오류', '- 는 빼기 연산자'], ['int short;', '오류', '예약어'], ['int short2;', '가능', '예약어 + 글자는 다른 이름'], ['int True;', '가능', 'C 예약어는 소문자, 대소문자 구분']])) +
    S('문자 하나 vs 여러 글자 (Java)',
      VS(B("char c = 'A';", '<b>문자 1개</b> · 2바이트', 'c1'), B('String s = "ABC";', '<b>여러 글자</b> · 참조형', 'c2'))));

  ADD('자료구조 분류',
    S('스택 포인터 · 오류',
      R(3,
        B(K('Top') + ' 하나', '스택은 포인터 1개로 관리', 'c1'),
        B(K('오버플로'), '꽉 찬 스택에 Push', 'bad'),
        B(K('언더플로'), '빈 스택에서 Pop', 'bad')) +
      T('Front·Rear 포인터 2개 = <b>큐</b>. 선택 정렬은 스택과 무관 (BFS 는 큐)')) +
    S('push · pop 따라가기 (입력 A B C D)',
      E([['push A, push B, pop', 'B', '남음 [A]'], ['push C, pop', 'C', '남음 [A]'], ['pop', 'A', '빈 스택'], ['push D, pop', 'D', '출력 B C A D']])));

  /* DFS 방문 순서: 번호가 방문 차례대로 켜짐 */
  var gN = { A: [130, 22], B: [70, 62], C: [190, 62], D: [36, 106], E: [104, 106], F: [190, 106], G: [104, 146] };
  var gE = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'F'], ['E', 'G']];
  var gO = ['A', 'B', 'D', 'E', 'G', 'C', 'F'];
  var dfsSvg = SV(240, 170, 'A 에서 DFS 방문 순서',
    gE.map(function (e) { return LN(gN[e[0]][0], gN[e[0]][1], gN[e[1]][0], gN[e[1]][1], 'muted', { sw: 2 }); }).join('') +
    Object.keys(gN).map(function (k) { return CI(gN[k][0], gN[k][1], 14, { f: 'surface', k: 'c1', sw: 2 }) + TX(gN[k][0], gN[k][1] + 5, k, { s: 14, w: 1 }); }).join('') +
    gO.map(function (k, i) { var p = gN[k]; return G('vza3-a7-' + (i + 1), CI(p[0] + 19, p[1] - 12, 9, { f: 'accent', k: 'accent' }) + TX(p[0] + 19, p[1] - 7, String(i + 1), { s: 13, w: 1, c: 'on-c' })); }).join(''));
  ADD('트리 · 그래프',
    S('트리 vs 그래프',
      VS(B(K('트리'), '<b>사이클 없음</b> · 계층 구조 (비선형)', 'c1'), B('그래프', '사이클 있어도 됨 · 일반 연결', 'c2'))) +
    S('그래프 탐색 (A 에서 출발, 알파벳 빠른 쪽 먼저)',
      dfsSvg + CAP('번호 = ' + K('DFS') + ' 방문 차례 · 막히면 되돌아감') +
      E([['DFS 깊이 우선 · 스택', 'A B D E G C F'], ['BFS 너비 우선 · 큐', 'A B C D E F G', '가까운 것부터']])) +
    S('탐색 트리의 최악',
      R(2,
        B(K('이진 탐색 트리'), '한쪽으로 치우치면 최악 <b>O(n)</b>', 'bad'),
        B('AVL · 레드-블랙 · 2-3', '균형 유지 → 최악도 O(log n)', 'ok')) +
      T('수식 트리도 순회는 같다: 전위 = 연산자 먼저 → (A*(B+C))−D 의 전위는 − * A + B C D')));

  ADD('수식 표기법 변환',
    S('전위 → 후위',
      FX('→', B('전위', '* + A B / C D', 'c1'), B('중위로 되돌림', '(A + B) * (C / D)', 'c2'), B('후위', 'A B + C D / *', 'hl')) +
      T('바로 바꾸지 말고 중위식을 거치면 실수가 적다')));

  ADD('연산자 우선순위 (C · Java)',
    S('연산자 종류 구분',
      R(3,
        B('산술', '+ − * / % 만', 'c1'),
        B('대입 =', '값을 넣음 · 우선순위 거의 꼴찌', 'c2'),
        B('비교 ==', '같은지 검사', 'c3')) +
      E([['a &amp;&amp; b', '둘 다 참 → 1'], ['a || b', '하나라도 참 → 1', '둘 다 거짓 → 0'], ['k = (i > j) ? i - j : i + j', 'i=4, j=11 → 15', '거짓이면 콜론 뒤']])));

  ADD('비트 · 증감 연산',
    S('비트 연산자와 헷갈리는 것',
      P(['비트: <b>&amp; | ^ ~ &lt;&lt; &gt;&gt;</b>', '<b>? :</b> = 조건 연산자 (비트 아님)']) +
      E([['b = 1 → b &lt;&lt; 2 &gt;= 3', '1', '시프트(4)가 비교보다 먼저'], ['3 > 1 + 1', '1', '산술 먼저 · 참 = 1']])));

  ADD('C 포인터 · 배열 · 문자열',
    S('배열 초기화 · 주소 계산',
      CELLS([['4', 'b[0]', 1], ['7', 'b[1]', 1], ['0', 'b[2]'], ['0', 'b[3]'], ['0', 'b[4]'], ['0', 'b[5]']]) +
      CAP('int b[6] = {4, 7}; → 나머지는 <b>0</b>') +
      E([['&amp;a[3]  (a[0] 주소 200, int 4바이트)', '212', '200 + 3 × 4'], ['a + 1', '204', '한 칸 = 4바이트'], ['&amp;a[4] − &amp;a[1]', '3', '포인터 빼기 = 칸 수']])) +
    S('참 · 거짓은 1 · 0',
      E([['6 > 2 * 3', '0', '6 > 6 거짓'], ['6 &amp;&amp; 2', '1', '0 아닌 값 = 참'], ['!2', '0'], ['6 | 9', '15', '비트 OR 0110 | 1001']])) +
    S('반복 · 문자 · 구조체',
      E([['for (i = 1; ; i += 3) if (i > 10) break;', 'i = 13', '조건 빈 for = 무한, break 로 탈출'], ["printf(\"%d\", 'C' + 1)", '68', '%c 면 D'], ['strcat("COKE", "R")', 'COKER', '뒤에 이어 붙임'], ['struct T t; t.v[1]', '멤버 접근', '구조체 키워드 = struct']])));

  ADD('언어 특성 · 번역 방식',
    S('PHP 기호',
      E([['===', '값 + 자료형 같음'], ['&lt;&gt;', '같지 않음', '!= 와 같음'], ['@', '오류 메시지 숨김'], ['#', '주석', '연산자 아님']])) +
    S('언어 고를 때 따지는 것',
      P([K('시스템 특성'), K('사용자 요구'), K('컴파일러 가용성'), K('개발자 경험')]) +
      T('컴파일러의 "독창성" 은 기준이 아니다')));

  ADD('언어 분류 · 라이브러리',
    S('라이브러리 = 표준 + 외부',
      VS(B(K('표준 라이브러리'), '언어에 <b>기본 포함</b>', 'c1'), B(K('외부 라이브러리'), '<b>따로 설치</b> (pip, npm…)', 'c2')) +
      CAP('모듈 = 파일 하나 · 패키지 = 모듈을 모은 폴더 · 도움말·설치 파일·예제 제공')) +
    T('COBOL = 컴파일 언어(스크립트 아님) · JavaScript = <b>프로토타입</b> 기반 객체지향 스크립트'));

  ADD('Java 핵심',
    S('자주 나오는 함정',
      R(2,
        B('접근 제어자 4개', 'public · protected · default · private<br><b>package · internal 은 아님</b>', 'c1'),
        B(K('가비지 컬렉터'), '참조 잃은 힙 객체를 자동 제거', 'c2'),
        B('while (n)', 'n 이 int 면 <b>컴파일 오류</b><br>조건은 boolean 만 (C 와 다름)', 'bad'),
        B('do { } while', '조건과 상관없이 <b>한 번은</b> 실행', 'c3'))) +
    S('문자열 + 는 왼쪽부터',
      E([['"x=" + 3 + 2', '"x=32"', '문자열 뒤 + 는 이어 붙이기'], ['"x=" + (3 + 2)', '"x=5"', '괄호 먼저 더함']])) +
    S('배열을 앞에서부터 바꾸면',
      CELLS([['0', 'a[0]'], ['2', 'a[1]'], ['6', 'a[2]', 1], ['12', 'a[3]', 1]]) +
      CAP('{0, 2, 4, 6} 에 a[i] += a[i−1] → 바뀐 값이 다음 칸 계산에 쓰임 · 피보나치도 같은 방식')));

  ADD('Python 핵심',
    S('반복 제어',
      E([['while True:', '무한 반복'], ['continue', '아래를 건너뛰고 처음으로'], ['break', '반복 끝'], ['print(i)', '한 번에 한 줄', '끝에 줄바꿈 기본']])) +
    S('함수 · 클래스 · 딕셔너리',
      E([['range(n + 1)', '0 ~ n', 'n 포함'], ['self.a = a', '객체에 값 저장'], ["d['x']", '키로 값 꺼냄'], ["lst[0] == 'k'", "문자열 'k'", '변수 k 와 무관']])) +
    S('언어 · 문법',
      P(['귀도 반 로섬', '인터프리터 · 객체지향 스크립트', '<b>elif</b> (else if 아님)', '이름: 영문·숫자·_ · <b>공백 X</b> · 숫자 시작 X'])));

  ADD('표준 라이브러리 · 함수 원형',
    S('stdlib.h 변환 함수',
      E([['atoi("12")', '12', '문자열 → 정수'], ['atof("1.5")', '1.5', '문자열 → 실수'], ['itoa(12, buf, 10)', '"12"', '정수 → 문자열 (비표준)']]) +
      T('strcmp = 비교 (같으면 0) · 이어 붙이기는 strcat')));

  ADD('입출력 · 예외 처리',
    S('오류 vs 예외',
      VS(B('컴파일 오류', '문법 오류 (세미콜론 빠짐 등)<br>실행 전에 걸림 · <b>예외 아님</b>', 'c4'), B(K('예외'), '<b>실행 중</b> 오류<br>배열 범위 초과 · 없는 파일', 'bad')) +
      T('Java 출력 메서드는 print · println · printf 셋뿐 (printline 없음)')));

  ADD('운영체제 종류 · 환경변수',
    S('명령 한눈에',
      E([['echo $HOME', '값 출력'], ['env · printenv', '환경변수 목록'], ['export (인자 없이)', '내보낸 변수 목록'], ['setenv NAME 값', '설정', 'csh 계열'], ['uname -a', '커널 버전 등 시스템 정보']]) +
      T('export 는 출력 명령이 아니라 "자식에게도 물려줄 환경변수로 만들기"')));

  ADD('운영체제 · 프로세스',
    S('운영체제 구성',
      VS(B('제어 프로그램', K('감시') + ' · ' + K('작업 제어') + ' · ' + K('데이터 관리'), 'c1'), B('처리 프로그램', '언어 번역(컴파일러·어셈블러) · 서비스 · 문제 처리', 'c2')) +
      R(2,
        B('커널', '프로세스 생성·종료 · 기억장치 할당·회수 · 파일 시스템 · 입출력', 'c3'),
        B('쉘', '명령어 해석 · 쉘 프로그래밍 · 사용자 환경 설정 (인터페이스)', 'c4'))) +
    S('스레드 종류',
      R(2,
        B('사용자 수준 스레드', '커널 모드 전환 X → <b>오버헤드 적음</b><br>시스템 호출 시 프로세스 전체 대기', 'c1'),
        B('커널 수준 스레드', '운영체제가 관리', 'c2')) +
      T('프로세스 ⊃ 스레드 (여러 개 가능). 상태: 생성 · 준비 · 실행 · 대기 · 종료')));

  ADD('기억장치 관리',
    S('세그먼트 주소 변환',
      F(B('논리 주소', '(1, 90)', 'c1'), B('세그먼트 1', '시작 2500 · 길이 120', 'c2'), B('물리 주소', '2500 + 90 = <b>2590</b>', 'hl')) +
      T('변위가 길이 이상이면 주소 오류. 최악 적합 = 들어가는 곳 중 가장 큰 빈 곳')));

  ADD('페이지 교체 알고리즘',
    S('FIFO 프레임 끝 상태 (참조 3 1 3 2 5 1 4)',
      E([['3 1 3 2', '[3 1 2]', '3 은 적중'], ['5', '[5 1 2]', '가장 먼저 온 3 나감'], ['1', '[5 1 2]', '적중'], ['4', '[5 4 2]', '다음으로 먼저 온 1 나감']]) +
      T('교체 알고리즘: FIFO · OPT · LRU · LFU · NUR · SCR. SSTF 는 디스크 스케줄링')));

  ADD('디스크 스케줄링 · 파일',
    S('파일 관리 함정',
      R(3,
        B('파일 디스크립터 (FCB)', '시스템이 관리 · 열면 주기억장치로<br><b>사용자 직접 참조 X</b>', 'c1'),
        B(K('umask'), '기본 666(파일)에서 뺄 권한<br>640 이면 umask 026', 'c2'),
        B('NTFS vs FAT', 'NTFS = 보안·대용량·안정성 ↑<br>FAT = 보안 약함', 'c3'))));

  ADD('쉘 스크립트 (Bash)',
    S('until = 조건이 참이 될 때까지',
      E([['n=1; until [ $n -gt 4 ]; do echo -n "$n "; n=$((n*2)); done', '1 2 4', '8 이 되면 멈춤']]) +
      T('bash 제어문: if · case · for · while · until (repeat 없음). 자원 관리는 커널, 쉘은 해석만')));

  ADD('인터넷 구성 · 웹서버 · WAS',
    T('<b>JVM</b> 은 바이트코드 실행기일 뿐 WAS 가 아니다 (WAS: Tomcat · JEUS · WebLogic · WebSphere · JBoss)'));

  ADD('OSI 7계층 · 장비',
    S('같은 "오류·흐름 제어" 라도',
      VS(B('2 데이터 링크', K('인접 노드') + ' 사이 · 링크 설정·유지·종료 · 프레임', 'c1'), B('4 전송', K('종단 간') + '(단말 사이) · 오류 복구 · TCP', 'c2')) +
      CAP('3 네트워크 = 논리 주소(IP)로 목적지까지 경로 · 2계층 프로토콜: HDLC · PPP · <b>LLC</b>')) +
    S('매체 접근 제어',
      R(2,
        B(K('CSMA/CD'), 'IEEE 802.3 유선 이더넷 · 충돌 <b>감지</b>', 'c1'),
        B(K('CSMA/CA'), 'IEEE 802.11 무선 LAN · 충돌 <b>회피</b>', 'c2')) +
      CAP('토큰 버스 802.4 · 토큰 링 802.5')));

  ADD('IP 주소 · 서브네팅',
    S('IPv6 헤더',
      P(['기본 헤더 <b>40바이트 고정</b>', '확장 헤더 (인증·보안)', '패킷 크기 고정 아님']) ) +
    S('n번째 서브넷 찾기 (subnet-zero = 0 부터 셈)',
      E([['192.168.5.0 → 6개 이상', '/27 · 블록 32', '2³ = 8개'], ['5번째 서브넷', '.128 ~ .159', '(5 − 1) × 32 = 128'], ['3번째의 5번째 사용 IP', '.69', '.64 는 네트워크 주소라 .65 부터']])));

  ADD('프로토콜 · 포트',
    S('헤더 숫자',
      R(2,
        B('TCP', '기본 헤더 <b>20</b> · 최대 60바이트<br>순서 번호 = 바이트마다 · 윈도우 16비트(65,535)', 'c1'),
        B('IP', '비연결 · Best Effort · 단편화<br><b>헤더 체크섬만</b> · TTL · Total Length = 헤더 포함', 'c2'))) +
    S('오류 제어 ARQ',
      R(2,
        B('Stop-and-Wait', '1개 보내고 ACK 기다림', 'c3'),
        B('Go-Back-N', '오류 난 것부터 뒤 전부 재전송', 'c3'),
        B('Selective-Repeat', '오류 난 것만 재전송', 'c3'),
        B('Sliding Window', 'ACK 없이 여러 개 연속 전송', 'c4'))) +
    T('RIP = AS 내부 IGP · 벨만-포드 / OSPF = 링크 상태 · 다익스트라 / AS 사이 EGP = BGP'));
})();
