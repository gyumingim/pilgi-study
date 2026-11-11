// 그림 정리 — 4과목 정보시스템 구축관리 (s4) 22 차시
(function () {
  window.CardVisual = window.CardVisual || {};
  var V = window.CardVisual;

  // ---- 조립 도우미 (결과는 HTML 문자열) ----
  var CSS = '<style>' +
    '.vz4-f{font-family:var(--f-mono);font-weight:700;font-size:1rem;color:var(--accent);text-align:center;padding:4px 0}' +
    '.vz4-big{font-family:var(--f-mono);font-weight:700;font-size:1.25rem;color:var(--accent);line-height:1}' +
    '.vz4-svg{width:100%;max-width:340px;height:auto;display:block;margin:0 auto}' +
    '.vz4-svg text{font-family:var(--f-body);font-size:13px}' +
    '.vz4-sm{font-size:.75rem;color:var(--muted)}' +
    '.vz4-pre{margin:0;font-family:var(--f-mono);font-size:.8125rem;background:var(--paper);border:1px solid var(--line);border-radius:6px;padding:6px 8px;white-space:pre-wrap;word-break:break-all}' +
    '</style>';
  function K(t) { return '<span class="k">' + t + '</span>'; }
  function B(h, d, c) {
    return '<div class="vz-box' + (c ? ' ' + c : '') + '"><div class="vz-h">' + h + '</div>' +
      (d ? '<div class="vz-d">' + d + '</div>' : '') + '</div>';
  }
  function BN(n, h, d, c) {
    return '<div class="vz-box' + (c ? ' ' + c : '') + '"><span class="vz-n">' + n + '</span><div class="vz-h">' + h + '</div>' +
      (d ? '<div class="vz-d">' + d + '</div>' : '') + '</div>';
  }
  function S(cap, inner) { return '<div class="vz-sec"><div class="vz-cap">' + cap + '</div>' + inner + '</div>'; }
  function R(n, a) { return '<div class="vz-row c' + n + '">' + a.join('') + '</div>'; }
  function F(a) { return '<div class="vz-flow">' + a.join('<span class="vz-arr">→</span>') + '</div>'; }
  // 작은 장면이 든 타일 줄: 폰에서는 한 줄에 하나(장면 글자가 작아지지 않게), 넓으면 둘씩
  function RW(a) { return '<div class="vz-row c2">' + a.map(function (x) { return '<div style="flex:1 1 260px;min-width:min(100%,250px);display:grid">' + x + '</div>'; }).join('') + '</div>'; }
  function T(t) { return '<div class="vz-trap"><span>' + t + '</span></div>'; }
  function P(a) { return '<div class="vz-pills">' + a.map(function (x) { return '<span class="vz-pill">' + x + '</span>'; }).join('') + '</div>'; }
  function L(lv, inner, hl) { return '<div class="vz-layer' + (hl ? ' hl' : '') + '"><div class="vz-lv">' + lv + '</div><div>' + inner + '</div></div>'; }
  function ST(a) { return '<div class="vz-stack">' + a.join('') + '</div>'; }
  function VS(a, b, x) { return '<div class="vz-vs">' + a + '<div class="vz-x">' + (x || 'vs') + '</div>' + b + '</div>'; }
  function M(rows) { return '<div class="vz-meter">' + rows.map(function (r) { return '<span>' + r[0] + '</span><i style="--w:' + r[1] + '%"></i>'; }).join('') + '</div>'; }
  function W(inner) { return '<div class="vz">' + CSS + inner + '</div>'; }
  function IH(svg, inner) { return '<div class="vz-ih"><span class="vz-ico">' + svg + '</span><div>' + inner + '</div></div>'; }
  var ST1 = 'style="fill:none;stroke:currentColor;stroke-width:2"';
  var ICO = {
    key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="4" ' + ST1 + '/><path d="M12 12h10M18 12v4M21 12v3" ' + ST1 + '/></svg>',
    keys: '<svg viewBox="0 0 24 24"><circle cx="6" cy="8" r="3" ' + ST1 + '/><path d="M9 8h9M15 8v3" ' + ST1 + '/><circle cx="6" cy="17" r="3" ' + ST1 + '/><path d="M9 17h9M15 17v3" ' + ST1 + '/></svg>',
    hash: '<svg viewBox="0 0 24 24"><path d="M9 3L7 21M17 3l-2 18M4 8h17M3 16h17" ' + ST1 + '/></svg>',
    kv: '<svg viewBox="0 0 24 24"><rect x="2" y="7" width="8" height="10" rx="1" ' + ST1 + '/><rect x="14" y="7" width="8" height="10" rx="1" ' + ST1 + '/><path d="M10 12h4" ' + ST1 + '/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M6 2h9l4 4v16H6z" ' + ST1 + '/><path d="M9 10h7M9 14h7M9 18h4" ' + ST1 + '/></svg>',
    col: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="5" height="18" ' + ST1 + '/><rect x="10" y="3" width="5" height="18" ' + ST1 + '/><rect x="17" y="3" width="4" height="18" ' + ST1 + '/></svg>',
    graph: '<svg viewBox="0 0 24 24"><circle cx="5" cy="6" r="3" ' + ST1 + '/><circle cx="19" cy="6" r="3" ' + ST1 + '/><circle cx="12" cy="19" r="3" ' + ST1 + '/><path d="M8 6h8M6.5 8.6l4 8M17.5 8.6l-4 8" ' + ST1 + '/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2" ' + ST1 + '/><path d="M8 11V7a4 4 0 0 1 8 0v4" ' + ST1 + '/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 5-4 9-8 10-4-1-8-5-8-10V6z" ' + ST1 + '/></svg>',
    bug: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="14" rx="5" ry="7" ' + ST1 + '/><path d="M12 7V3M7 11H3M21 11h-4M7 17H3M21 17h-4" ' + ST1 + '/></svg>'
  };
  // SVG 글자/도형 스타일
  var tx = 'style="fill:var(--ink)"', txm = 'style="fill:var(--muted)"', txa = 'style="fill:var(--accent);font-weight:700"';
  var bxs = 'style="fill:var(--paper);stroke:var(--line);stroke-width:1.5"', bxa = 'style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5"';
  var ln = 'style="stroke:var(--accent);stroke-width:2;fill:none"', lnb = 'style="stroke:var(--bad);stroke-width:2;fill:none;stroke-dasharray:4 3"';

  // ---- 움직이는 그림 도우미 (접두사 vza4-, ANIMVIS_GUIDE.md) ----
  // 움직이는 점(토큰)은 기본 opacity 0 → 움직임을 끄면 사라지고, 나머지 도형은 기본 상태 = 완성된 그림.
  var RM = '@media (prefers-reduced-motion:reduce){.vza4-anim,.vza4-anim *{animation:none !important}}';
  var ACSS = '.vza4-cap{font-size:.8125rem;line-height:1.55;color:var(--ink)}' +
    '.vza4-gy{transform-box:fill-box;transform-origin:50% 100%}.vza4-gx{transform-box:fill-box;transform-origin:0 50%}';
  function AS(css) { return '<style>' + ACSS + css + RM + '</style>'; }
  function SV(w, h, inner, mw) {
    // theme.css 가 .vz-svg 최대 폭을 !important 로 고정하므로 폭 제한은 감싸는 div 로
    return '<div style="max-width:' + (mw || 440) + 'px;width:100%;margin:0 auto"><svg class="vz-svg vza4-anim" viewBox="0 0 ' + w + ' ' + h + '">' + inner + '</svg></div>';
  }
  function CAP(lines) { return '<div class="vza4-cap">' + lines.join('<br>') + '</div>'; }
  function TX(x, y, t, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 14) + '" text-anchor="' + (o.a || 'middle') + '" style="fill:var(--' + (o.c || 'ink') + ')' +
      (o.b ? ';font-weight:700' : '') + '">' + t + '</text>';
  }
  function RC(x, y, w, h, f, s, o) {
    o = o || {};
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx == null ? 4 : o.rx) + '" ' +
      (o.cls ? 'class="' + o.cls + '" ' : '') + 'style="fill:var(--' + f + ');stroke:var(--' + s + ');stroke-width:' + (o.sw || 1.5) +
      (o.dash ? ';stroke-dasharray:' + o.dash : '') + (o.st ? ';' + o.st : '') + '"/>';
  }
  function PA(d, c, o) {
    o = o || {};
    return '<path d="' + d + '" style="fill:none;stroke:var(--' + c + ');stroke-width:' + (o.sw || 2) + (o.dash ? ';stroke-dasharray:' + o.dash : '') + '"/>';
  }
  function AH(x, y, dir, c) { // 화살촉 (x,y = 끝점)
    var p = { r: [-8, -5, -8, 5], l: [8, -5, 8, 5], d: [-5, -8, 5, -8], u: [-5, 8, 5, 8] }[dir];
    return '<path d="M' + x + ' ' + y + 'L' + (x + p[0]) + ' ' + (y + p[1]) + 'L' + (x + p[2]) + ' ' + (y + p[3]) + 'Z" style="fill:var(--' + c + ')"/>';
  }
  function SRV(x, y) { // 서버 = 직사각형 + 선
    return RC(x, y, 44, 30, 'paper', 'ink') + '<path d="M' + (x + 6) + ' ' + (y + 10) + 'h22M' + (x + 6) + ' ' + (y + 20) + 'h22" style="stroke:var(--muted);stroke-width:1.5"/>' +
      '<circle cx="' + (x + 36) + '" cy="' + (y + 10) + '" r="2.5" style="fill:var(--ok)"/>';
  }
  function CYL(x, y, w, h, c) { // 디스크 = 원통
    var rx = w / 2, ry = 5;
    return '<path d="M' + x + ' ' + (y + ry) + 'v' + (h - 2 * ry) + 'a' + rx + ' ' + ry + ' 0 0 0 ' + w + ' 0v-' + (h - 2 * ry) + '" style="fill:var(--paper);stroke:var(--' + c + ');stroke-width:1.5"/>' +
      '<ellipse cx="' + (x + rx) + '" cy="' + (y + ry) + '" rx="' + rx + '" ry="' + ry + '" style="fill:var(--surface);stroke:var(--' + c + ');stroke-width:1.5"/>';
  }
  function PC(x, y) { // PC = 모니터 모양
    return RC(x, y, 30, 20, 'paper', 'ink', { rx: 2 }) + '<path d="M' + (x + 15) + ' ' + (y + 20) + 'v5M' + (x + 7) + ' ' + (y + 25) + 'h16" style="stroke:var(--ink);stroke-width:1.5;fill:none"/>';
  }
  function AN(name, dur, tf) { return 'animation:' + name + ' ' + dur + 's ' + (tf || 'ease') + ' infinite'; }
  // 차례로 나타나기: s% 에 나타나 92% 까지 유지, 100% 에 사라졌다가 다시 (기본 = 보임)
  function kfIn(name, s) {
    return '@keyframes ' + name + '{0%,' + s + '%{opacity:0}' + Math.min(s + 6, 91) + '%,92%{opacity:1}100%{opacity:0}}';
  }
  // 자라기(scaleX/Y): s% → e% 동안 0 → 1 (기본 = 다 자란 상태)
  function kfGrow(name, ax, s, e) {
    return '@keyframes ' + name + '{0%,' + s + '%{transform:scale' + ax + '(0)}' + e + '%,92%{transform:scale' + ax + '(1);opacity:1}100%{transform:scale' + ax + '(1);opacity:0}}';
  }
  // 토큰이 점들을 같은 속도로 지나감 (t0% → t1%), 도착하면 사라짐. 토큰은 (0,0) 에 그리고 기본 opacity 0.
  function kfPath(name, pts, t0, t1) {
    var d = [0], i;
    for (i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    var tot = d[d.length - 1] || 1, f = function (v) { return Math.round(v * 100) / 100; };
    var tr = function (p) { return 'transform:translate(' + p[0] + 'px,' + p[1] + 'px)'; };
    var s = '@keyframes ' + name + '{0%,' + t0 + '%{' + tr(pts[0]) + ';opacity:0}' + f(t0 + 1) + '%{opacity:1}';
    for (i = 1; i < pts.length - 1; i++) s += f(t0 + (t1 - t0) * d[i] / tot) + '%{' + tr(pts[i]) + '}';
    return s + t1 + '%{' + tr(pts[pts.length - 1]) + ';opacity:1}' + f(Math.min(t1 + 3, 100)) + '%,100%{' + tr(pts[pts.length - 1]) + ';opacity:0}}';
  }
  function TOK(name, dur, shape) { return '<g style="opacity:0;' + AN(name, dur, 'linear') + '">' + shape + '</g>'; }
  var DOT = '<circle r="5" style="fill:var(--accent)"/>';
  // 순서 흐름: 강조 테두리가 단계를 따라 이동 (단계당 1.4초, 글자는 늘 보임)
  function FA(a) {
    var n = a.length, d = (n * 1.4).toFixed(1), p = Math.round(1000 / n) / 10, nm = 'vza4-fa' + n;
    var css = '@keyframes ' + nm + '{0%{box-shadow:0 0 0 0 var(--accent)}3%,' + (p - 3).toFixed(1) + '%{box-shadow:0 0 0 3px var(--accent)}' + p + '%,100%{box-shadow:0 0 0 0 var(--accent)}}';
    return '<style>' + css + RM + '</style><div class="vz-flow vza4-anim">' + a.map(function (b, i) {
      return '<div style="border-radius:7px;display:flex;animation:' + nm + ' ' + d + 's linear ' + (i * 1.4).toFixed(1) + 's infinite">' + b + '</div>';
    }).join('<span class="vz-arr">→</span>') + '</div>';
  }
  // 목록 항목 안 작은 장면 (viewBox 폭 160)
  function MINI(h, inner, css) { return (css ? '<style>' + css + RM + '</style>' : '') + SV(160, h, inner, 210); }
  function MAN(x, y, c) { // 사람 = 머리 + 몸
    return '<circle cx="' + x + '" cy="' + (y - 10) + '" r="6" style="fill:var(--paper);stroke:var(--' + c + ');stroke-width:1.8"/>' +
      '<path d="M' + (x - 9) + ' ' + (y + 8) + 'q9 -14 18 0" style="fill:var(--paper);stroke:var(--' + c + ');stroke-width:1.8"/>';
  }
  function G(name, dur, inner, tf) { return '<g style="' + AN(name, dur, tf) + '">' + inner + '</g>'; }
  var MONO = 'font-family:var(--f-mono)';
  function TM(x, y, t, c, a) { return '<text x="' + x + '" y="' + y + '" font-size="13" text-anchor="' + (a || 'start') + '" style="fill:var(--' + (c || 'ink') + ');' + MONO + '">' + t + '</text>'; }

  // ---- 스토리지 연결 구조 DAS / NAS / SAN (5·6 차시 공용) ----
  var DOC = '<path d="M-6 -8h8l4 4v12h-12z" style="fill:var(--paper);stroke:var(--accent);stroke-width:1.5"/><path d="M-3 -1h6M-3 3h6" style="stroke:var(--accent);stroke-width:1.2"/>';
  var BLK = '<rect x="-5" y="-5" width="10" height="10" style="fill:var(--c4);stroke:var(--paper);stroke-width:1"/>';
  var storSvg = (function () {
    var s = '', D = 6, k = '';
    // 행 제목 + 구분선
    [['DAS', 0], ['NAS', 120], ['SAN', 240]].forEach(function (r) { s += TX(30, r[1] + 56, r[0], { s: 17, b: 1, c: 'accent' }); });
    s += PA('M4 120H356M4 240H356', 'line', { sw: 1, dash: '4 4' });
    // DAS: 서버 ─ 케이블 ─ 디스크
    s += SRV(80, 30) + TX(102, 82, '서버') + PA('M124 45H252', 'ink', { sw: 3 }) + TX(188, 36, '직접 연결 (케이블)', { s: 13, c: 'muted' }) +
      CYL(256, 20, 44, 50, 'ink') + TX(278, 90, '디스크') + TX(188, 108, '서버 전용', { s: 13, c: 'muted' });
    k += kfPath('vza4-st0', [[126, 45], [250, 45]], 5, 40);
    // NAS: PC 여러 대 → LAN → NAS 상자 (파일 단위)
    var y0 = 120;
    [6, 36, 66].forEach(function (dy, i) {
      s += PC(68, y0 + dy) + PA('M98 ' + (y0 + dy + 10) + 'H140', 'ink');
      k += kfPath('vza4-st' + (i + 1), [[100, y0 + dy + 10], [140, y0 + dy + 10], [140, y0 + 46], [230, y0 + 46]], 4 + i * 22, 30 + i * 22);
    });
    s += PA('M140 ' + (y0 + 12) + 'V' + (y0 + 80), 'ink', { sw: 3 }) + TX(140, y0 + 98, 'LAN', { s: 13, c: 'muted' }) + TX(83, y0 + 112, 'PC 여러 대', { s: 13, c: 'muted' }) +
      PA('M140 ' + (y0 + 46) + 'H236', 'ink') + RC(236, y0 + 20, 76, 52, 'accent-soft', 'accent', { rx: 6 }) +
      TX(274, y0 + 44, 'NAS', { s: 15, b: 1 }) + TX(274, y0 + 63, '파일 공유', { s: 13 }) + TX(274, y0 + 94, '파일 단위', { s: 13, c: 'muted' });
    // SAN: 서버들 → 광채널 스위치 → 저장장치 묶음 (블록 단위)
    y0 = 240;
    s += SRV(68, y0 + 14) + SRV(68, y0 + 56) + TX(90, y0 + 106, '서버들', { s: 13, c: 'muted' }) +
      PA('M112 ' + (y0 + 29) + 'L160 ' + (y0 + 42) + 'M112 ' + (y0 + 71) + 'L160 ' + (y0 + 58), 'ink') +
      RC(160, y0 + 30, 50, 40, 'c4-soft', 'c4', { rx: 5 }) + PA('M170 ' + (y0 + 40) + 'L200 ' + (y0 + 60) + 'M200 ' + (y0 + 40) + 'L170 ' + (y0 + 60), 'c4') +
      TX(185, y0 + 88, '광채널 스위치', { s: 13 }) + PA('M210 ' + (y0 + 50) + 'H246', 'c4', { sw: 3 }) +
      RC(246, y0 + 14, 104, 62, 'surface', 'line', { rx: 6, dash: '4 3' }) + CYL(254, y0 + 26, 26, 40, 'c4') + CYL(285, y0 + 26, 26, 40, 'c4') + CYL(316, y0 + 26, 26, 40, 'c4') +
      TX(298, y0 + 94, '저장장치 묶음', { s: 13 }) + TX(220, y0 + 113, '전용 고속망 · 블록 단위', { s: 13, c: 'muted' });
    k += kfPath('vza4-st4', [[114, y0 + 29], [162, y0 + 42], [185, y0 + 50], [250, y0 + 50]], 8, 40) +
      kfPath('vza4-st5', [[114, y0 + 71], [162, y0 + 58], [185, y0 + 50], [250, y0 + 50]], 50, 82);
    s += TOK('vza4-st0', D, DOT) + TOK('vza4-st1', D, DOC) + TOK('vza4-st2', D, DOC) + TOK('vza4-st3', D, DOC) + TOK('vza4-st4', D, BLK) + TOK('vza4-st5', D, BLK);
    return AS(k) + SV(360, 360, s, 420);
  })();

  // ========== 1 ==========
  // 처리 위치: 기기 → 엣지(바로 옆) → 포그(사이) → 클라우드(멀리). 같은 속도의 점이 가까운 곳에 먼저 닿음.
  var edgeSvg = (function () {
    var s = '', k = '', y = 50, D = 7, st = 4, sp = 60 / 224;
    var node = [[66, 56, '엣지', '바로 옆', 2], [160, 56, '포그', '사이', 2], [272, 80, '클라우드', '멀리 중앙', 18]];
    s += PA('M40 ' + y + 'H272', 'muted', { sw: 1.5, dash: '3 4' }) + RC(10, 38, 30, 24, 'paper', 'ink', { rx: 3 }) +
      '<circle cx="25" cy="50" r="4" style="fill:var(--ink)"/>' + TX(25, 84, '기기', { s: 13, c: 'muted' });
    node.forEach(function (n, i) {
      var d = n[0] - 4 - 44, arr = st + d * sp;
      k += kfPath('vza4-eg' + i, [[44, y], [n[0] - 4, y]], st, Math.round(arr * 10) / 10) + kfIn('vza4-eh' + i, Math.round(arr + 1));
      s += RC(n[0], 34, n[1], 32, i < 2 ? 'c4-soft' : 'surface', i < 2 ? 'c4' : 'line', { rx: n[4] }) +
        '<g style="' + AN('vza4-eh' + i, D) + '">' + RC(n[0] - 3, 31, n[1] + 6, 38, 'surface', 'accent', { rx: n[4] + 2, sw: 2.5, st: 'fill-opacity:0' }) + '</g>' +
        TX(n[0] + n[1] / 2, 55, n[2], { s: i < 2 ? 15 : 14, b: 1 }) + TX(n[0] + n[1] / 2, 84, n[3], { s: 13, c: 'muted' });
    });
    s += PA('M44 102H340', 'muted', { sw: 1 }) + AH(348, 102, 'r', 'muted') + TX(196, 120, '멀수록 지연 ↑', { s: 13, c: 'muted' });
    [0, 1, 2].forEach(function (i) { s += TOK('vza4-eg' + i, D, DOT); });
    return AS(k) + SV(360, 126, s, 420);
  })();
  V['클라우드 · 네트워크 신기술'] = W(
    S('클라우드 서비스 (위로 갈수록 완성품)', ST([
      L('SaaS', '<b>' + K('SaaS') + '</b> · 완성된 소프트웨어', true),
      L('PaaS', '<b>' + K('PaaS') + '</b> · 개발 플랫폼'),
      L('IaaS', '<b>' + K('IaaS') + '</b> · 인프라: 서버·스토리지')
    ])) +
    S('네트워크를 소프트웨어로', VS(
      B(K('SDN'), 'SW로 네트워크 제어<br>제어부 ↔ 전달부 분리', 'c1'),
      B('NFV', '네트워크 장비 기능 가상화', 'c2'), '·')) +
    S('근거리 · IoT 망', R(3, [
      B('메시 네트워크', '대규모 디바이스 연결<br>차세대 이동통신·홈네트워킹', 'c3'),
      B('피코넷', '블루투스·UWB로<br>여러 기기 작은 망', 'c3'),
      B('지그비', '저전력 근거리', 'c3'),
      B('NFC', '10cm 근거리', 'c3'),
      B('MQTT', 'IoT 경량 메시지<br>발행-구독', 'c3')
    ])) +
    S('어디서 처리하나 (가까울수록 빠름 · 점은 같은 속도)', edgeSvg + CAP([
      '<b>' + K('엣지 컴퓨팅') + '</b> 기기 바로 옆 (센서·단말·기지국) → 지연 최소',
      '<b>' + K('포그 컴퓨팅') + '</b> 기기와 클라우드 <b>사이</b> (게이트웨이·라우터·지역 서버) · 시스코 제안',
      '클라우드: 멀리 있는 중앙 데이터센터'
    ]) +
      '<div class="vz-trap">포그 = 클라우드를 땅 가까이 내린 "안개" (네트워크 중간 계층)</div>') +
    S('서버리스: 서버 관리는 맡기고 함수만', FA([
      B('함수 코드만 올림', 'FaaS · 예: AWS Lambda'),
      B('요청이 올 때만 실행', '평소엔 대기'),
      B('쓴 만큼만 과금', '서버 준비·관리 X', 'hl')]) +
      '<div class="vz-trap">' + K('서버리스') + '도 서버는 있다 — 관리를 클라우드 사업자가 대신할 뿐</div>') +
    S('가상화 · 운영', R(2, [
      B(K('컨테이너'), 'Docker · 앱+실행환경 묶음<br>OS 커널 공유 → VM보다 가벼움'), B('오케스트레이션', '쿠버네티스<br>컨테이너 배포·확장·관리')
    ]) + B('하이퍼바이저', '가상 머신을 만들고 실행하는 SW<br>Type1 = 네이티브 · Type2 = 호스트', 'hl')) +
    S('기타 망 기술', R(3, [
      B('WDM', '파장 분할 다중화<br>빛 파장을 나눠 광섬유 1가닥에 여러 신호'),
      B('BcN', '광대역 통합망<br>통신·방송·인터넷을 하나로'),
      B('와이선 (Wi-SUN)', '스마트 그리드·원격 검침용<br>저전력·장거리 무선 (802.15.4g)')
    ]) + T('와이선 = Wi-SUN, 같은 기술의 한글·영문 이름'))
  );

  // ========== 2 ==========
  // 스위칭 3방식: 같은 속도로 프레임을 읽어 들어가는데, 읽는 양이 적을수록 먼저 '전달'
  var swSvg = (function () {
    var s = '', k = '', D = 6, X0 = 8, FW = 270, sp = 60 / FW;
    var rows = [['Store-and-Forward', '전체 저장 → 오류 검사', FW], ['Fragment-Free', '앞 64바이트', 92], ['Cut-Through', 'MAC만 · 가장 빠름', 50]];
    rows.forEach(function (r, i) {
      var y0 = 4 + i * 70, e = Math.round(4 + r[2] * sp);
      k += kfGrow('vza4-sw' + i, 'X', 4, e) + kfIn('vza4-sf' + i, e + 1);
      s += TX(X0, y0 + 16, r[0], { s: 14, b: 1, a: 'start' }) + TX(352, y0 + 16, r[1], { s: 13, c: i === 2 ? 'accent' : 'muted', a: 'end' }) +
        RC(X0, y0 + 26, FW, 24, 'paper', 'line', { rx: 3 }) +
        '<g class="vza4-gx" style="' + AN('vza4-sw' + i, D, 'linear') + '">' + RC(X0, y0 + 26, r[2], 24, 'accent-soft', 'accent', { rx: 3, sw: 2 }) + '</g>' +
        PA('M' + (X0 + 50) + ' ' + (y0 + 26) + 'v24', 'line', { sw: 1.5 }) + PA('M' + (X0 + 92) + ' ' + (y0 + 22) + 'v32', 'muted', { sw: 1.5, dash: '3 3' }) +
        TX(X0 + 25, y0 + 43, 'MAC', { s: 13, b: 1 }) + TX(X0 + 181, y0 + 43, '… 데이터 …', { s: 13, c: 'muted' }) +
        '<g style="' + AN('vza4-sf' + i, D) + '">' + TX(X0 + FW + 6, y0 + 43, '전달', { s: 14, b: 1, c: 'accent', a: 'start' }) + PA('M316 ' + (y0 + 38) + 'H346', 'accent') + AH(352, y0 + 38, 'r', 'accent') + '</g>';
    });
    s += TX(X0 + 92, 214, '↑ 64바이트 지점', { s: 13, c: 'muted' });
    return AS(k) + SV(360, 220, s, 420);
  })();
  V['네트워크 장비 · L2~L7 스위치'] = W(
    S('계층 사다리: 장비 · 판단 기준', ST([
      L('상위', B('게이트웨이', '다른 프로토콜 망 연결<br>(프로토콜 변환)')),
      L('7', B(K('L7 스위치'), '<b>URL·쿠키·내용</b> 기준 분산<br>콘텐츠 필터링', 'c4'), true),
      L('4', B(K('L4 스위치'), 'TCP/UDP <b>포트 번호</b>로<br>서버 부하 분산(로드밸런싱)', 'c4'), true),
      L('3', R(2, [B(K('라우터'), '<b>IP 주소</b> → 최적 경로<br>브로드캐스트 도메인 분리', 'c3'),
        B('L3 스위치', '라우팅을 하드웨어로 빠르게', 'c3')])),
      L('2', B(K('브리지 · L2 스위치'), '<b>MAC 주소</b> 테이블로 프레임 전달<br>충돌 도메인 분리', 'c2')),
      L('1', B('리피터 · 허브', '신호 재생·증폭<br>받은 신호 → 모든 포트 (충돌 도메인 하나)', 'c1'))
    ])) +
    S('계층 설계 (위 → 아래)', ST([
      L('코어', '<b>' + K('백본 스위치') + '</b> · 중심에서 하위 스위치·라우터를 묶음, 대용량 고성능', true),
      L('분배', '<b>분배 계층</b> · 액세스 스위치를 묶고 VLAN 간 라우팅·정책 적용'),
      L('액세스', '<b>액세스 계층</b> · 사용자 단말이 직접 연결')
    ])) +
    S('스위칭 방식 3가지 · 프레임을 어디까지 읽고 보내나 (같은 속도로 읽음)', swSvg + CAP([
      '<b>Store-and-Forward</b> 프레임 <b>전체</b> 저장 → 오류 검사 → 전달',
      '<b>Fragment-Free</b> 앞 <b>64바이트</b> 확인 → 전달',
      '<b>Cut-Through</b> 목적지 <b>MAC만</b> 보고 바로 전달 → <b>가장 빠름</b>'
    ])) +
    S('VLAN', F([B('VLAN', '물리 위치 무관<br>스위치에서 논리적 LAN 분할', 'c2'), B('브로드캐스트 도메인 분리', '', 'ok')])) +
    S('장비 트렌드', P(['<b>SD-WAN</b> SW로 WAN 회선 제어', '5G <b>네트워크 슬라이싱</b> 한 물리망 → 용도별 가상망', '<b>Wi-Fi 6</b> 802.11ax', '<b>Wi-Fi 7</b> 802.11be'])) +
    T('L2 스위치는 브로드캐스트 도메인을 못 나눔 → 라우터나 VLAN 필요. 부하 분산 = L4(포트) · L7(내용).')
  );

  // ========== 3 ==========
  // 맵리듀스: 큰 작업 → 조각으로 나눠 서버 3대 → 결과를 모아 합침
  var mrSvg = (function () {
    var s = '', k = '', D = 7, ys = [36, 80, 124];
    s += TX(150, 14, '맵 (Map)', { s: 14, b: 1, c: 'c2' }) + TX(260, 14, '리듀스 (Reduce)', { s: 14, b: 1, c: 'c4' }) +
      RC(8, 58, 62, 44, 'accent-soft', 'accent', { rx: 6 }) + TX(39, 85, '큰 작업', { s: 14, b: 1 });
    ys.forEach(function (y, i) {
      s += PA('M70 80L120 ' + y, 'line') + PA('M180 ' + y + 'L226 80', 'line') + RC(120, y - 14, 60, 28, 'c2-soft', 'c2', { rx: 4 }) +
        '<g style="' + AN('vza4-mh', D) + '">' + RC(117, y - 17, 66, 34, 'surface', 'c2', { rx: 6, sw: 2.5, st: 'fill-opacity:0' }) + '</g>' +
        TX(150, y + 5, '서버 ' + (i + 1), { s: 13 });
      k += kfPath('vza4-ma' + i, [[72, 80], [118, y]], 4, 20) + kfPath('vza4-mb' + i, [[182, y], [224, 80]], 42, 56);
    });
    k += kfIn('vza4-mh', 20) + kfIn('vza4-mr', 60);
    s += RC(226, 58, 68, 44, 'c4-soft', 'c4', { rx: 6 }) + TX(260, 85, '합침', { s: 14, b: 1 }) + PA('M294 80H300', 'ink') + AH(306, 80, 'r', 'ink') +
      '<g style="' + AN('vza4-mr', D) + '">' + RC(306, 66, 48, 28, 'ok-soft', 'ok', { rx: 4 }) + TX(330, 85, '결과', { s: 13, b: 1 }) + '</g>';
    [0, 1, 2].forEach(function (i) { s += TOK('vza4-ma' + i, D, BLK) + TOK('vza4-mb' + i, D, BLK); });
    return AS(k) + SV(360, 146, s, 420);
  })();
  V['데이터 · 소프트웨어 신기술'] = W(
    S('빅데이터 3V (+2)', P(['<b>V</b>olume', '<b>V</b>elocity', '<b>V</b>ariety', '+ Veracity', '+ Value'])) +
    S('하둡 · 블록체인', R(2, [
      B(K('하둡'), '오픈소스 분산 처리 플랫폼<br>= HDFS(분산 파일) + <b>맵리듀스</b>', 'c1'),
      B(K('블록체인'), 'P2P 분산 원장<br><b>스마트 계약</b>: 조건 맞으면 계약 자동 실행', 'c2')
    ]) + mrSvg + CAP(['<b>맵리듀스</b>: 큰 작업을 나눠(<b>Map</b>) 여러 서버가 처리 → 결과를 모아 합침(<b>Reduce</b>)']) +'<div class="vz-flow">' + B('RDB', '') + '<span class="vz-arr">↔</span>' + B('스쿱(Sqoop)', '양방향 전송') + '<span class="vz-arr">↔</span>' + B('하둡', '') + '</div>') +
    S('현실 → 가상', FA([B('현실 사물', ''), B('<b>디지털 트윈</b>', '가상 공간에 복제', 'hl'), B('시뮬레이션', '')])) +
    S('조합해서 새로 만들기', FA([B('웹 서비스 + API', ''), B('<b>매시업</b>', '', 'hl'), B('새 서비스', '')])) +
    S('구조 · 의미', R(3, [
      B('SOA', '서비스 지향', 'c3'),
      B('<b>MSA</b>', '마이크로서비스<br>작은 독립 서비스 조합', 'c3'),
      B('시맨틱 웹 · 온톨로지', '시맨틱 웹 = 컴퓨터가 <b>의미</b>를 이해하는 웹<br>온톨로지 = 개념 관계 표현 (그 기반)', 'c4')
    ])) +
    S('AI · 가상세계 · 개발 문화', P(['텐서플로 (구글 머신러닝 라이브러리)', '<b>딥러닝</b> 여러 층 인공신경망이 특징을 스스로 학습', '<b>메타버스</b> 사회·경제 활동을 하는 3차원 가상 세계', 'DevOps (개발+운영 협업)']) +
      FA([B('CI 지속적 통합', '코드를 자주 합치며<br>자동 빌드·테스트'), B('CD 지속적 배포', '검증된 코드를<br>자동으로 배포', 'hl')]))
  );

  // ========== 4 ==========
  V['SW 개발보안 정책'] = W(
    S('무엇 · 왜', B(K('SW 개발보안'), '개발 단계부터 보안약점 제거 → 안전한 SW', 'hl') +
      M([['개발 단계 제거', 25], ['운영 중 패치', 90]]) + '<div class="vz4-sm">비용: 개발 단계에서 없애는 쪽이 적다</div>') +
    S('근거', F([B('행정안전부', '「행정기관 및 공공기관 정보시스템 구축·운영 지침」'), B('<b>감리 대상 정보화사업</b>', '개발보안 적용 의무', 'hl')])) +
    S('적용 범위', R(3, [
      B('새로 개발하는 SW', '소스코드 전체', 'ok'),
      B('유지보수', '<b>변경되는</b> 소스코드', 'ok'),
      B('상용 SW', '제외', 'bad')
    ])) +
    S('관계자 · 역할', R(3, [
      B('행정안전부', '정책 수립·총괄<br>지침·가이드 마련', 'c1'),
      B(K('KISA') + ' 한국인터넷진흥원', '가이드 보급, 기술 지원·교육<br>진단원 양성', 'c1'),
      B('발주기관', '개발보안 요구·검사', 'c2'),
      B('사업자', '개발보안 적용<br>보안약점 제거', 'c2'),
      B('감리법인', '개발보안 적용 여부 점검', 'c3')
    ])) +
    S('단계별 기준', R(2, [
      B('<b>설계 단계</b> · 보안 요구항목 20개', '4분류: 입력데이터 검증 및 표현 · 보안기능 · 에러처리 · <b>세션통제</b>', 'c4'),
      B('<b>구현 단계</b> · 보안약점 7유형', '입력검증 · 보안기능 · 시간및상태 · 에러처리 · 코드오류 · 캡슐화 · API오용', 'c4')
    ])) +
    S('보안약점 vs 취약점', VS(
      B('<b>보안약점</b> weakness', '<b>CWE</b> · 소스코드의 결함', 'c2'),
      B('<b>취약점</b> vulnerability', '<b>CVE</b> · 실제로 공격에 쓰일 수 있는 약점', 'bad'), '⊃')) +
    S('SW 개발 트렌드', R(3, [
      B('<b>DevSecOps</b>', 'DevOps + 보안 통합'),
      B('<b>SBOM</b>', 'SW 구성 요소 명세서<br>오픈소스 공급망 관리'),
      B('로우코드·노코드', '코드 거의 없이 화면 조립 개발')
    ])) +
    T('\'세션통제\'는 설계 단계 분류에만 있다. 구현 7유형 = 입력검증·보안기능·시간및상태·에러처리·코드오류·캡슐화·API오용.')
  );

  // ========== 5 ==========
  function srv(x, y, lab, on) {
    return '<rect x="' + x + '" y="' + y + '" width="44" height="26" rx="4" ' + (on ? bxa : bxs) + '/>' +
      '<text x="' + (x + 22) + '" y="' + (y + 18) + '" text-anchor="middle" ' + (on ? txa : txm) + '>' + lab + '</text>';
  }
  var haSvg = function (kind) {
    var s = '<svg class="vz4-svg" viewBox="0 0 120 70" style="max-width:150px">';
    if (kind === 1) s += srv(6, 6, '운영', 1) + srv(70, 6, '대기', 0) + '<path d="M50 19h18" ' + lnb + '/><text x="60" y="56" text-anchor="middle" ' + txm + '>장애 → 대기가 인계</text>';
    if (kind === 2) s += srv(6, 6, '업무A', 1) + srv(70, 6, '업무B', 1) + '<path d="M50 14h18M68 24h-18" ' + ln + '/><text x="60" y="56" text-anchor="middle" ' + txm + '>장애 → 상대 업무도</text>';
    if (kind === 3) s += srv(6, 2, '같은일', 1) + srv(70, 2, '같은일', 1) + '<rect x="30" y="40" width="60" height="20" rx="4" ' + bxs + '/><text x="60" y="55" text-anchor="middle" ' + tx + '>공유 디스크</text><path d="M28 28l10 12M92 28l-10 12" ' + ln + '/>';
    return s + '</svg>';
  };
  // 가용성: 가동(MTBF) · 수리(MTTR) 구간이 시간 순서대로 이어짐
  var mtbfSvg = (function () {
    var s = '', k = '', y = 40, H = 24;
    var seg = [[8, 120, 1], [128, 32, 0], [160, 120, 1], [280, 32, 0], [312, 40, 1]];
    seg.forEach(function (g, i) {
      var up = g[2], st = 6 + i * 15;
      k += kfGrow('vza4-mt' + i, 'X', st, st + 13);
      s += '<g class="vza4-gx" style="' + AN('vza4-mt' + i, 8, 'linear') + '">' + RC(g[0], y, g[1], H, up ? 'ok-soft' : 'bad-soft', up ? 'ok' : 'bad', { rx: 2 }) +
        (g[1] >= 32 ? TX(g[0] + g[1] / 2, y + 17, up ? '가동' : '수리', { s: 13 }) : '') + '</g>';
    });
    s += PA('M8 30V26H128V30M160 30V26H280V30', 'ok', { sw: 1.5 }) + TX(68, 20, 'MTBF', { s: 14, b: 1, c: 'ok' }) + TX(220, 20, 'MTBF', { s: 14, b: 1, c: 'ok' }) +
      PA('M128 74V78H160V74M280 74V78H312V74', 'bad', { sw: 1.5 }) + TX(144, 96, 'MTTR', { s: 14, b: 1, c: 'bad' }) + TX(296, 96, 'MTTR', { s: 14, b: 1, c: 'bad' }) +
      PA('M8 108H340', 'muted', { sw: 1 }) + AH(350, 108, 'r', 'muted') + TX(350, 100, '시간', { s: 13, c: 'muted', a: 'end' }) +
      TX(180, 136, '가용성 = MTBF / (MTBF + MTTR)', { s: 16, b: 1, c: 'accent' });
    return AS(k) + SV(360, 148, s, 420);
  })();
  V['서버 장비 운영 · Secure OS'] = W(
    S('Secure OS', F([B('기존 OS <b>커널</b>', '+ 보안 기능'), B(K('Secure OS'), '해킹·권한 남용 차단', 'hl')]) +
      P(['식별·인증', '<b>강제적 접근통제(MAC)</b>', '임의적 접근통제(DAC)', '감사 기록']) + R(3, [
        B('객체 재사용 보호', '쓰던 메모리·디스크를 넘기기 전<br>이전 내용 삭제', 'c3'),
        B('완전한 중재', '모든 접근을 매번 검사', 'c3'),
        B('신뢰 경로', '사용자 ↔ 보안 커널<br>위조 불가 통신 경로', 'c3')
      ])) +
    S('참조 모니터 (접근할 때마다 중재)', F([B('주체', ''), B(K('참조 모니터'), '구현 = 보안 커널', 'hl'), B('객체', '')]) +
      R(3, [B('변조 불가', '격리', 'c1'), B('우회 불가', '항상 호출', 'c1'), B('검증 가능', '', 'c1')])) +
    S('HA 클러스터 3가지', R(3, [
      B(K('Hot Standby'), 'Active-Standby<br>한 대 운영, 한 대 대기' + haSvg(1), 'c2'),
      B(K('상호 인수'), 'Mutual Takeover<br>두 대가 각자 업무' + haSvg(2), 'c2'),
      B(K('동시 접근'), 'Concurrent Access<br>여러 대가 같은 업무 동시' + haSvg(3), 'c2')
    ])) +
    S('장애 전환', FA([B('하트비트', '서로 살아 있나 감시'), B('장애', '', 'bad'), B('<b>Failover</b>', '전환'), B('복구', '', 'ok'), B('Failback', '복귀')])) +
    S('가용성 공식 · 시간 축 (가동 → 고장·수리 → 가동 …)', mtbfSvg + CAP([
      '<b>MTBF</b> 평균 고장 간격 (잘 돌아가는 구간) · <b>MTTR</b> 평균 수리 시간 (멈춘 구간)'
    ])) +
    S('스토리지 접근 · 누가 어디에 붙나 (점 = 데이터)', storSvg + CAP([
      '<b>' + K('DAS') + '</b> 서버 전용 직접 연결',
      '<b>' + K('NAS') + '</b> 이더넷으로 <b>파일</b> 단위 공유 (NFS, SMB)',
      '<b>' + K('SAN') + '</b> 광채널·iSCSI 전용망으로 <b>블록</b> 단위 접근'
    ])) +
    S('서버 형태 · 트렌드', P(['랙 서버', '<b>블레이드 서버</b> 얇은 서버를 섀시에, 전원·냉각 공유', '서버 가상화', '<b>HCI</b> 컴퓨팅·스토리지·네트워크를 SW로 통합', 'SDDC SW 정의 데이터센터'])) +
    T('가용성↑ = MTTR(수리 시간)↓. 평소 대기만 하는 서버 있음 = Hot Standby, 둘 다 일함 = 상호 인수.'),
    true
  );

  // ========== 6 ==========
  function disks(cells) { // cells: [[label, isParity], ...] per disk column (array of arrays)
    var w = 34, s = '<svg class="vz4-svg" viewBox="0 0 ' + (cells.length * (w + 6)) + ' 62" style="max-width:' + (cells.length * 40) + 'px">';
    cells.forEach(function (col, i) {
      var x = i * (w + 6) + 2;
      s += '<rect x="' + x + '" y="2" width="' + w + '" height="58" rx="6" ' + bxs + '/>';
      col.forEach(function (c, j) {
        s += '<text x="' + (x + w / 2) + '" y="' + (20 + j * 18) + '" text-anchor="middle" ' + (c[1] ? txa : tx) + '>' + c[0] + '</text>';
      });
    });
    return s + '</svg>';
  }
  // 백업: 월~금 칸. 월 = 전체(큰 상자), 증분 = 그날 것만, 차등 = 월 이후 누적. 칸이 요일 순서로 채워짐.
  var bkSvg = (function () {
    var s = '', k = '', U = 14, FULL = 72, days = ['월', '화', '수', '목', '금'];
    var cx = function (i) { return 92 + 60 * i; };
    days.forEach(function (d, i) {
      s += TX(cx(i), 18, d, { s: 15, b: 1 });
      k += kfGrow('vza4-bk' + i, 'Y', 4 + 16 * i, 12 + 16 * i) + kfIn('vza4-bl' + i, 12 + 16 * i);
    });
    var row = function (base, title, c, cum) {
      var r = TX(6, base - 84, title, { s: 14, b: 1, a: 'start', c: c }) + PA('M66 ' + base + 'H358', 'line', { sw: 1.5 });
      days.forEach(function (d, i) {
        var g = '';
        if (i === 0) {
          g = RC(cx(0) - 18, base - FULL, 36, FULL, 'accent-soft', 'c1', { rx: 3 }) + TX(cx(0), base - 30, '전체', { s: 14, b: 1 });
        } else {
          var n = cum ? i : 1;
          for (var j = 0; j < n; j++) g += RC(cx(i) - 18, base - U * (j + 1), 36, U, c + '-soft', c, { rx: 2 });
          r += '<g style="' + AN('vza4-bl' + i, 8) + '">' + TX(cx(i), base - U * n - 6, cum ? (i === 1 ? '화' : '화~' + d) : d, { s: 13, c: 'muted' }) + '</g>';
        }
        r += '<g class="vza4-gy" style="' + AN('vza4-bk' + i, 8) + '">' + g + '</g>';
      });
      return r;
    };
    s += row(124, '증분 · 마지막 백업 이후', 'c2', false) + row(246, '차등 · 마지막 전체 백업 이후', 'c4', true);
    return AS(k) + SV(360, 256, s, 420);
  })();
  // RTO / RPO: 시간 축 위 마지막 백업 · 장애 · 복구 완료
  var rtoSvg = (function () {
    var s = '', k = '', y = 70, D = 7;
    k += kfIn('vza4-rt0', 4) + kfIn('vza4-rt1', 20) + kfIn('vza4-rt2', 34) + kfIn('vza4-rt3', 52) + kfIn('vza4-rt4', 66);
    var g = function (i, inner) { return '<g style="' + AN('vza4-rt' + i, D) + '">' + inner + '</g>'; };
    s += PA('M8 ' + y + 'H344', 'muted') + AH(352, y, 'r', 'muted') + TX(352, y + 22, '시간', { s: 13, c: 'muted', a: 'end' });
    s += g(2, RC(70, y - 8, 130, 16, 'bad-soft', 'bad', { rx: 2, sw: 1 }) + PA('M194 ' + (y + 32) + 'H78', 'bad', { sw: 2.5 }) + AH(70, y + 32, 'l', 'bad') +
      TX(135, y + 54, 'RPO', { s: 15, b: 1, c: 'bad' }) + TX(135, y + 72, '목표 복구 시점', { s: 13 }) + TX(135, y + 90, '데이터 손실 허용', { s: 13, c: 'muted' }));
    s += g(4, RC(200, y - 8, 110, 16, 'c4-soft', 'c4', { rx: 2, sw: 1 }) + PA('M206 ' + (y + 32) + 'H302', 'c4', { sw: 2.5 }) + AH(310, y + 32, 'r', 'c4') +
      TX(255, y + 54, 'RTO', { s: 15, b: 1, c: 'c4' }) + TX(255, y + 72, '목표 복구 시간', { s: 13 }) + TX(255, y + 90, '서비스 중단 허용', { s: 13, c: 'muted' }));
    s += g(0, '<circle cx="70" cy="' + y + '" r="7" style="fill:var(--accent)"/>' + TX(70, y - 22, '마지막 백업', { s: 14, b: 1 })) +
      g(1, '<circle cx="200" cy="' + y + '" r="7" style="fill:var(--bad)"/>' + TX(200, y - 22, '장애 발생', { s: 14, b: 1, c: 'bad' })) +
      g(3, '<circle cx="310" cy="' + y + '" r="7" style="fill:var(--ok)"/>' + TX(310, y - 22, '복구 완료', { s: 14, b: 1, c: 'ok' }));
    return AS(k) + SV(360, 170, s, 420);
  })();
  V['저장 · 가용성 · 백업'] = W(
    S('RAID', R(3, [
      BN('RAID 0', K('스트라이핑'), '분산 저장 · 중복 없음<br>장애 대비 X' + disks([[['A1'], ['A3']], [['A2'], ['A4']]]), 'bad'),
      BN('RAID 1', K('미러링'), '같은 데이터를 두 디스크에' + disks([[['A'], ['B']], [['A'], ['B']]]), 'c1'),
      BN('RAID 3 / 4', '패리티 전용 디스크', '3 = 바이트 · 4 = 블록 단위' + disks([[['A1'], ['B1']], [['A2'], ['B2']], [['P', 1], ['P', 1]]]), 'c2'),
      BN('RAID 5', K('패리티 분산'), '최소 3개' + disks([[['A1'], ['P', 1]], [['A2'], ['B1']], [['P', 1], ['B2']]]), 'c3'),
      BN('RAID 6', '이중 패리티', '디스크 2개 장애까지', 'c4')
    ])) +
    S('스토리지 · 누가 어디에 붙나 (점 = 데이터)', storSvg + CAP([
      '<b>' + K('DAS') + '</b> 서버에 직접 연결',
      '<b>' + K('NAS') + '</b> 네트워크로 <b>파일</b> 공유',
      '<b>' + K('SAN') + '</b> 전용 고속망 · 광채널 (<b>블록</b> 단위)'
    ])) +
    S('백업 종류 · 월요일 전체 백업 뒤 매일 얼마나 백업하나', bkSvg + CAP([
      '전체 = 모두 백업 (월)',
      '<b>' + K('증분') + '</b> = <b>마지막 백업</b> 이후 변경분 → 매일 그날 바뀐 만큼만 (작게)',
      '<b>' + K('차등') + '</b> = <b>마지막 전체 백업</b> 이후 변경분 → 월 이후 누적 (점점 커짐)'
    ])) +
    S('복구 목표 · 시간 축', rtoSvg + CAP([
      '<b>' + K('RPO') + '</b> 목표 복구 <b>시점</b> = 장애 → 마지막 백업 (뒤쪽, 데이터 손실 허용 구간)',
      '<b>' + K('RTO') + '</b> 목표 복구 <b>시간</b> = 장애 → 복구 완료 (앞쪽, 서비스 중단 허용 시간)'
    ])) +
    S('HA (고가용성)', P(['Hot Standby', '상호 인수', '동시 접근'])),
    true
  );

  // ========== 7 ==========
  var capSvg = '<svg class="vz4-svg" viewBox="0 0 300 150" style="max-width:300px">' +
    '<path d="M150 22L40 128H260Z" ' + ln + '/>' +
    '<circle cx="150" cy="22" r="18" ' + bxa + '/><text x="150" y="27" text-anchor="middle" ' + txa + '>C</text>' +
    '<circle cx="40" cy="128" r="18" ' + bxa + '/><text x="40" y="133" text-anchor="middle" ' + txa + '>A</text>' +
    '<circle cx="260" cy="128" r="18" ' + bxa + '/><text x="260" y="133" text-anchor="middle" ' + txa + '>P</text>' +
    '<text x="196" y="30" ' + tx + '>일관성</text><text x="66" y="112" ' + tx + '>가용성</text><text x="186" y="112" ' + tx + '>분할 내성</text>' +
    '<text x="150" y="82" text-anchor="middle" ' + txm + '>셋 동시에 모두 X</text></svg>';
  V['DB 기술 트렌드 · NoSQL'] = W(
    S('NoSQL', B(K('NoSQL'), '고정 스키마 없음 · 대용량 · <b>수평 확장(Scale-out)</b>', 'hl') +
      VS(B('ACID', '(대신)', ''), B('<b>BASE</b>', 'Basically Available · Soft state · Eventually consistent', 'c2'), '→')) +
    S('NoSQL 4유형', R(2, [
      B(IH(ICO.kv, '키-값'), '키 하나에 값 하나<br>Redis, DynamoDB', 'c1'),
      B(IH(ICO.doc, '문서'), 'JSON 같은 문서 단위<br>MongoDB', 'c2'),
      B(IH(ICO.col, '컬럼 패밀리'), '열 묶음 단위<br>Cassandra, HBase', 'c3'),
      B(IH(ICO.graph, '그래프'), '노드·관계(간선)<br>Neo4j', 'c4')
    ])) +
    S(K('CAP 이론') + ' · 분산 DB', capSvg + '<div class="vz4-sm" style="text-align:center">네트워크 분할(P) 시 → C 와 A 중 선택</div>') +
    S('분석용 저장소', R(3, [
      B(K('데이터 웨어하우스'), '의사결정용 통합 DB', 'c1'),
      B('<b>데이터 마트</b>', '부서별 작은 웨어하우스', 'c1'),
      B('<b>데이터 레이크</b>', '원시 데이터를 형식 그대로', 'c1')
    ]) + P(['주제 지향', '통합', '시계열', '<b>비휘발</b> 읽기 위주, 갱신 거의 없음'])) +
    S('ETL', FA([B('추출', 'Extract'), B('변환', 'Transform'), B('적재', 'Load')])) +
    S('그 밖에', R(2, [
      B('인메모리 DB', '주기억장치에 저장 → 빠름'),
      B('<b>NewSQL</b>', 'RDB의 ACID + NoSQL의 확장성', 'hl')
    ])) +
    T('NoSQL = \'최종적\' 일관성(Eventually consistent), 즉시 일관성 아님. OLAP 연산·데이터 마이닝은 2과목 \'분산 DB · 기타\' 참고.'),
    true
  );

  // ========== 8 ==========
  V['DB 관리기능 · 데이터 표준화'] = W(
    S('DB 관리(DBA) 기능', P(['백업·복구', '성능 모니터링·튜닝', '보안(계정·권한)', '용량·공간 관리', '장애 관리', '데이터 이관(마이그레이션)'])) +
    S('백업 나누기', R(2, [
      VS(B('<b>온라인(Hot)</b>', '운영 중 백업', 'ok'), B('<b>오프라인(Cold)</b>', 'DB 중지 후', 'c2')),
      VS(B('논리 백업', 'SQL · export', 'c3'), B('물리 백업', '데이터 파일 복사', 'c4'))
    ])) +
    S('데이터 표준화', F([B(K('데이터 표준화'), '명칭·정의·형식·규칙 통일', 'hl'), B('효과', '일관성·품질↑<br>의사소통 명확 · 통합 쉬움', 'ok')])) +
    S('표준 대상 (단어를 조합 → 용어)', F([
      B(K('표준 단어'), '최소 의미 단위<br>예: 고객 · 번호', 'c1'),
      B(K('표준 용어'), '단어 <b>조합</b><br>예: 고객번호', 'c2')
    ]) + R(2, [
      B(K('표준 도메인'), '데이터 타입·길이 묶음<br>예: 번호 = VARCHAR(20)', 'c3'),
      B('표준 코드', '코드값 통일<br>예: 성별코드 M / F', 'c4')
    ])) +
    S('표준화 절차', FA([BN(1, '요구사항 수집', ''), BN(2, '표준 정의', ''), BN(3, '표준 확정', ''), BN(4, '표준 관리', '')])) +
    S('메타데이터 · 품질', R(3, [
      B('<b>메타데이터</b>', '데이터에 대한 데이터<br>이름·형식·출처'),
      B('<b>데이터 사전</b>', '메타데이터 저장소'),
      B('데이터 품질관리', '정확성·일관성·완전성 점검')
    ])) +
    T('표준 용어 = 표준 단어를 조합 (반대 아님). 길이·형식 묶음 = \'도메인\'.')
  );

  // ========== 9 ==========
  V['시큐어 코딩 · Secure SDLC'] = W(
    S('Secure SDLC 방법론', R(3, [
      B('<b>CLASP</b>', 'OWASP<br>개발 초기 보안 강화<br>활동·역할 중심', 'c4'),
      B('<b>MS-SDL</b>', '마이크로소프트<br>단계마다 보안 활동', 'c4'),
      B('<b>Seven Touchpoints</b>', '검증된 보안 모범 사례 7가지를<br>개발 단계에 통합', 'c4')
    ])) +
    S('SW 보안약점 7유형', R(2, [
      BN(1, '입력 데이터 검증 및 표현', 'SQL 삽입, XSS', 'c1'),
      BN(2, '보안 기능', '인증·권한·암호화', 'c1'),
      BN(3, '시간 및 상태', '경쟁 조건, 무한 루프', 'c2'),
      BN(4, '에러 처리', '에러 메시지 정보 노출', 'c2'),
      BN(5, '코드 오류', '널 포인터, 자원 미해제', 'c3'),
      BN(6, '캡슐화', '디버그 코드, 잘못된 세션', 'c3'),
      BN(7, 'API 오용', '취약한 API(gets 등), DNS lookup 의존', 'c4')
    ])) +
    S('관리 체계', VS(B('<b>ISMS-P</b>', '정보보호 및 개인정보보호 관리체계 · 한국', 'c1'), B('ISO/IEC 27001', '국제', 'c2')))
  );

  // ========== 10 ==========
  var intOv = (function () { // 정수형 오버플로: 최댓값에서 +1 하면 음수로 뒤집힘 (계기판이 한 바퀴)
    var s = PA('M10 40H150', 'muted', { sw: 1.5 }) + TX(14, 60, '음수', { s: 13, c: 'bad', a: 'start' }) + TX(146, 60, '최댓값', { s: 13, c: 'ok', a: 'end' }) +
      PA('M80 34V46', 'muted', { sw: 1.5 }) + TX(80, 60, '0', { s: 13, c: 'muted' }) + PA('M146 26Q80 -6 14 26', 'bad', { sw: 1.8, dash: '4 3' }) + AH(12, 30, 'd', 'bad') +
      TX(80, 78, '+1 → 반대쪽 끝', { s: 13, b: 1, c: 'bad' });
    var k = kfPath('vza4-io', [[90, 40], [146, 40], [146, 26], [80, 8], [14, 26], [14, 40]], 4, 80);
    return MINI(84, s + TOK('vza4-io', 6, '<circle r="5" style="fill:var(--accent)"/>'), k);
  })();
  function fix(bad, good) { return F([B(bad, '', 'bad'), B('', good, 'ok')]); }
  V['입력 검증 · 보안기능 약점'] = W(
    S(K('입력데이터 검증 및 표현') + ' · 입력을 검증 안 해서 생김', ST([
      fix('SQL 삽입', '<b>PreparedStatement</b>(바인딩 변수) → 입력은 값으로만'),
      fix('크로스사이트 스크립트(XSS)', '&lt; &gt; 등 HTML 특수문자 치환 (출력 인코딩)'),
      fix('운영체제 명령어 삽입', '허용 목록(화이트리스트) 값만'),
      fix('경로 조작 및 자원 삽입', '../ 같은 경로 문자 필터링'),
      fix('위험한 형식 파일 업로드', '확장자·크기 제한, 실행 권한 제거')
    ])) +
    S('같은 유형의 그 밖의 약점', P(['오픈 리다이렉트 (신뢰되지 않는 URL 자동 접속)', '<b>CSRF</b> 사용자 모르게 공격자가 의도한 요청 전송', '<b>SSRF</b> 서버가 내부 자원을 대신 요청', '메모리 버퍼 오버플로']) + RW([
      B('HTTP 응답 분할', '입력에 CR·LF(줄바꿈)<br>→ 응답을 쪼개 악성 응답 삽입', 'c2'),
      B('정수형 오버플로', intOv + '정수 범위 초과로 값이 뒤바뀜<br>예: 최댓값+1 → 음수', 'c2'),
      B('포맷 스트링 삽입', 'printf 형식 문자열에 %x·%n 입력<br>→ 메모리 읽기·변조', 'c2')
    ])) +
    S('검증 원칙', VS(B('클라이언트 검증', '우회 가능', 'bad'), B('<b>서버 측</b> 검증', '허용 목록 우선', 'ok'))) +
    S(K('보안기능') + ' · 인증·접근제어·기밀성·권한 관리를 잘못 구현', R(2, [
      B(IH(ICO.lock, '인증 · 인가'), '적절한 인증 없는 중요 기능 허용<br>부적절한 인가<br>중요 자원 권한 설정 오류', 'c1'),
      B(IH(ICO.key, '암호'), '취약한 암호 알고리즘 (DES, MD5 등)<br>충분하지 않은 키 길이<br>적절하지 않은 난수', 'c2'),
      B(IH(ICO.doc, '중요정보'), '<b>평문</b> 저장·전송<br><b>하드코드된</b> 비밀번호·암호키', 'c3'),
      B(IH(ICO.hash, '해시 · 시도'), '솔트 없는 일방향 해시<br>반복된 인증 시도 제한 부재', 'c4')
    ])) +
    T('CSRF·SSRF도 \'입력데이터 검증 및 표현\' 유형. 비밀번호를 코드에 박아 두기 = \'보안기능\' 약점.')
  );

  // ========== 11 ==========
  var ciaSvg = '<svg class="vz4-svg" viewBox="0 0 300 140" style="max-width:300px">' +
    '<path d="M150 24L46 116H254Z" ' + ln + '/>' +
    '<circle cx="150" cy="24" r="18" ' + bxa + '/><text x="150" y="29" text-anchor="middle" ' + txa + '>C</text>' +
    '<circle cx="46" cy="116" r="18" ' + bxa + '/><text x="46" y="121" text-anchor="middle" ' + txa + '>I</text>' +
    '<circle cx="254" cy="116" r="18" ' + bxa + '/><text x="254" y="121" text-anchor="middle" ' + txa + '>A</text>' +
    '<text x="176" y="30" ' + tx + '>기밀성</text><text x="72" y="104" ' + tx + '>무결성</text><text x="186" y="104" ' + tx + '>가용성</text></svg>';
  V['정보보안 3요소'] = W(
    S('3요소 C · I · A', ciaSvg + R(3, [
      B(K('기밀성'), 'Confidentiality<br>인가된 사용자만 <b>접근</b>', 'c1'),
      B(K('무결성'), 'Integrity<br>인가된 사용자만 <b>수정</b>', 'c2'),
      B(K('가용성'), 'Availability<br>필요할 때 언제든 <b>사용</b>', 'c3')
    ]) + P(['+ 인증 (Authentication)', '+ 부인 방지 (Non-repudiation)'])) +
    S('AAA', R(3, [
      B('Authentication', '인증', 'c4'), B('Authorization', '권한 부여', 'c4'), B('Accounting', '계정 관리·기록', 'c4')
    ])) +
    S('인증 유형 4가지', R(4, [
      B('지식', '비밀번호, PIN'), B('소유', 'OTP, 스마트카드'), B('존재/생체', '지문, 홍채'), B('행위', '서명, 음성')
    ])) +
    S('한 번에 · 티켓으로', R(2, [
      B('<b>SSO</b>', '한 번 로그인 → 여러 시스템 이용', 'hl'),
      B('<b>Kerberos</b>', '대칭키 기반 티켓 인증', 'hl')
    ])),
    true
  );

  // ========== 12 ==========
  // ---- 유형별 약점 미니 장면 ----
  var weakErr = MINI(80, RC(8, 6, 144, 68, 'paper', 'bad', { rx: 4 }) + RC(8, 6, 144, 16, 'bad-soft', 'bad', { rx: 4 }) + TX(16, 19, '오류', { s: 13, b: 1, c: 'bad', a: 'start' }) +
    G('vza4-we1', 6, TM(16, 42, 'SQLException', 'bad')) + G('vza4-we2', 6, TM(16, 62, 'at line 42', 'bad')) +
    G('vza4-we3', 6, TX(136, 52, '!', { s: 18, b: 1, c: 'bad' })),
    kfIn('vza4-we1', 15) + kfIn('vza4-we2', 35) + kfIn('vza4-we3', 55));
  var weakSes = MINI(84, MAN(20, 40, 'bad') + MAN(80, 40, 'ink') + RC(116, 18, 40, 34, 'paper', 'ink', { rx: 4 }) + TX(136, 40, '서버', { s: 13 }) +
    TX(20, 74, '공격자', { s: 13, c: 'bad' }) + TX(80, 74, '피해자', { s: 13 }) + TX(136, 74, '같은 ID', { s: 13, c: 'bad' }) +
    G('vza4-ws3', 6, PA('M24 22Q78 -4 134 16', 'bad', { sw: 2, dash: '4 3' })) +
    TOK('vza4-ws1', 6, RC(-14, -8, 28, 16, 'c2-soft', 'c2', { rx: 3 }) + TM(0, 4, 'ID7', 'ink', 'middle')) +
    TOK('vza4-ws2', 6, RC(-14, -8, 28, 16, 'c2-soft', 'c2', { rx: 3 }) + TM(0, 4, 'ID7', 'ink', 'middle')),
    kfPath('vza4-ws1', [[26, 34], [70, 34]], 5, 30) + kfPath('vza4-ws2', [[90, 34], [116, 34]], 40, 58) + kfIn('vza4-ws3', 66));
  var weakCode = MINI(80, // 자원 미해제 = 계속 새는 수도꼭지 · 널 포인터 = 빈 곳을 가리킴
    PA('M8 18H44V30', 'ink', { sw: 5 }) + RC(36, 12, 16, 10, 'ink', 'ink', { rx: 2 }) +
    [0, 1, 2].map(function (i) { return TOK('vza4-wd' + i, 3, '<circle r="3.5" style="fill:var(--c4)"/>'); }).join('') +
    RC(28, 50, 34, 9, 'c4-soft', 'c4', { rx: 2 }) + TX(40, 78, '자원 미해제', { s: 13, a: 'middle' }) +
    TM(84, 22, 'p') + PA('M96 18H126', 'ink') + AH(132, 18, 'r', 'ink') + RC(134, 8, 22, 20, 'surface', 'muted', { dash: '3 2' }) +
    G('vza4-wn', 3, TX(145, 50, '×', { s: 20, b: 1, c: 'bad' })) + TM(120, 62, 'null', 'muted', 'middle') + TX(120, 78, '널 포인터', { s: 13 }),
    [0, 1, 2].map(function (i) { return kfPath('vza4-wd' + i, [[44, 34], [44, 48]], i * 30, i * 30 + 25); }).join('') + kfIn('vza4-wn', 40));
  var weakEnc = MINI(80, // 남은 디버그 코드 = 배포본에 남은 뒷문
    PA('M14 34L58 10L102 34', 'ink') + RC(20, 34, 76, 38, 'paper', 'ink', { rx: 2 }) + TX(58, 58, '배포본', { s: 13 }) +
    RC(100, 44, 16, 28, 'surface', 'bad') + RC(100, 44, 16, 28, 'bad-soft', 'bad', { st: 'transform-box:fill-box;transform-origin:0 50%;' + AN('vza4-wdbg', 5) }) +
    TX(122, 54, '디버그', { s: 13, c: 'bad', a: 'start' }) + TX(122, 70, '뒷문', { s: 13, c: 'bad', a: 'start' }),
    '@keyframes vza4-wdbg{0%,30%{transform:scaleX(1)}50%,80%{transform:scaleX(.2)}100%{transform:scaleX(1)}}');
  var weakApi = (function () { // gets: 칸보다 긴 입력이 넘침
    var s = '', k = '', i;
    for (i = 0; i < 4; i++) s += RC(10 + i * 22, 22, 22, 24, 'paper', 'ink', { rx: 0 });
    s += RC(98, 22, 54, 24, 'bad-soft', 'bad', { rx: 0, dash: '3 2' }) + TX(54, 16, '버퍼 4칸', { s: 13, c: 'muted' }) + TX(125, 16, '넘침', { s: 13, c: 'bad' });
    for (i = 0; i < 6; i++) { k += kfIn('vza4-wa' + i, 8 + i * 11); s += G('vza4-wa' + i, 6, TM(15 + i * 22, 39, 'A', i < 4 ? 'ink' : 'bad')); }
    return MINI(80, s + TM(80, 72, 'gets(buf)', 'ink', 'middle'), k);
  })();
  var weakTime = MINI(84, PA('M8 50H146', 'muted') + AH(152, 50, 'r', 'muted') +
    '<circle cx="34" cy="50" r="5" style="fill:var(--ok)"/><circle cx="122" cy="50" r="5" style="fill:var(--bad)"/>' +
    TX(34, 74, '검사', { s: 13, b: 1 }) + TX(122, 74, '사용', { s: 13, b: 1 }) +
    G('vza4-wt1', 6, PA('M24 16h16l5 5v14h-21z', 'ok', { sw: 1.8 }) + TX(34, 12, '정상', { s: 13, c: 'ok' })) +
    G('vza4-wt2', 6, PA('M68 16h16l5 5v14h-21z', 'bad', { sw: 1.8 }) + TX(78, 12, '바뀜', { s: 13, c: 'bad' })) +
    G('vza4-wt3', 6, PA('M112 16h16l5 5v14h-21z', 'bad', { sw: 1.8 }) + TX(122, 32, '!', { s: 14, b: 1, c: 'bad' })),
    kfIn('vza4-wt1', 5) + kfIn('vza4-wt2', 30) + kfIn('vza4-wt3', 55));
  // 에러처리 대책: 오류 하나 → 사용자에겐 간단히, 로그엔 자세히
  var errSplit = (function () {
    var s = '', k = '', D = 6;
    s += RC(8, 38, 84, 34, 'bad-soft', 'bad', { rx: 6 }) + TX(50, 60, '오류 발생', { s: 14, b: 1 }) +
      PA('M92 50L150 26M92 60L150 84', 'line') +
      RC(152, 6, 200, 40, 'ok-soft', 'ok', { rx: 6 }) + TX(162, 24, '사용자 화면', { s: 13, b: 1, a: 'start' }) + TX(162, 40, '"잠시 후 다시 시도"', { s: 13, a: 'start' }) +
      RC(152, 64, 200, 44, 'paper', 'ok', { rx: 6 }) + TX(162, 80, '로그 (관리자만)', { s: 13, b: 1, a: 'start' }) + TM(162, 99, 'SQL… line 42…', 'muted');
    k += kfPath('vza4-es1', [[94, 50], [148, 28]], 8, 40) + kfPath('vza4-es2', [[94, 60], [148, 84]], 8, 40);
    s += TOK('vza4-es1', D, DOT) + TOK('vza4-es2', D, BLK);
    return AS(k) + SV(360, 112, s, 420);
  })();
  V['에러처리 · 세션통제 · 코드 약점'] = W(
    S('유형별 대표 보안약점 · 이런 모습으로 생긴다', RW([
      B(K('에러처리'), weakErr + '<b>오류 메시지 정보 노출</b> (스택 추적·DB 정보)<br>오류 상황 대응 부재<br>부적절한 예외 처리', 'c1'),
      B(K('세션통제') + ' <span class="vz4-sm">(설계 단계)</span>', weakSes + '불충분한 세션 관리:<br>예측 가능한 세션 ID · <b>세션 고정</b>(공격자가 정한 ID로 로그인) · 만료 시간 없음', 'c2'),
      B(K('코드오류'), weakCode + '<b>널 포인터</b> 역참조 · <b>부적절한 자원 해제</b><br>해제된 자원 사용 · 초기화 안 된 변수<br>신뢰할 수 없는 데이터 역직렬화', 'c3'),
      B(K('캡슐화'), weakEnc + '잘못된 세션에 의한 데이터 정보 노출<br><b>남은 디버그 코드</b><br>Public 메소드가 Private 배열 반환<br>Private 배열에 Public 데이터 할당', 'c4'),
      B(K('API 오용'), weakApi + 'DNS lookup에 의존한 보안 결정<br><b>취약한 API</b> 사용 (gets, strcpy 등)', 'c1'),
      B('시간 및 상태', weakTime + '<b>검사 시점·사용 시점(TOCTOU)</b> 경쟁 조건<br>종료되지 않는 반복문·재귀', 'c2')
    ])) +
    S('에러처리 대책 · 같은 오류를 둘로 나눔', errSplit + VS(B('사용자', '간단한 안내만', 'ok'), B('로그', '상세 내용', 'ok'), '·') + P(['예외는 구체적으로 잡아 처리'])) +
    S('세션통제 대책 · 차례대로', FA([B('안전한 난수', '세션 ID 생성', 'ok'), B('<b>로그인 성공</b>', '세션 ID <b>재발급</b> (세션 고정 방지)', 'hl'), B('무활동 일정 시간', '만료', 'ok'), B('로그아웃', '세션 파기', 'ok')]) +
      P(['쿠키 속성 <b>Secure</b>', '<b>HttpOnly</b>'])) +
    T('\'잘못된 세션에 의한 데이터 정보 노출\'(멀티스레드 공유 변수로 남의 정보가 보임) = 세션통제 아님, <b>캡슐화</b>.'),
    true
  );

  // ========== 13 ==========
  // 키 개수: 6명 — 대칭키는 두 사람마다 선(키) 1개씩 15개, 비대칭키는 사람마다 2개씩 12개 (하나씩 늘어남)
  var keySvg = (function () {
    var s = '', k = '', D = 9, N = 6, R0 = 56, cy = 100, L = 'ABCDEF';
    var pos = function (cx, i) { var a = (-90 + 60 * i) * Math.PI / 180; return [Math.round(cx + R0 * Math.cos(a)), Math.round(cy + R0 * Math.sin(a)), Math.cos(a), Math.sin(a)]; };
    var node = function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.5"/>' + TX(p[0], p[1] + 5, L[i], { s: 13, b: 1 }); };
    var key = function (x, y, c) { return '<g transform="translate(' + x + ' ' + y + ')"><circle r="3.5" style="fill:none;stroke:var(--' + c + ');stroke-width:2"/><path d="M3.5 0h7M8 0v3" style="stroke:var(--' + c + ');stroke-width:2"/></g>'; };
    var n = 0, i, j;
    for (i = 0; i < N; i++) for (j = i + 1; j < N; j++) {
      var a = pos(90, i), b = pos(90, j);
      k += kfIn('vza4-kc' + n, 4 + n * 4);
      s += '<g style="' + AN('vza4-kc' + n, D) + '">' + PA('M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1], 'c1', { sw: 1.5 }) + '</g>';
      n++;
    }
    for (i = 0; i < N; i++) {
      var p = pos(90, i), q = pos(270, i), ox = q[0] + 24, oy = q[1];
      s += node(p, i) + node(q, i);
      k += kfIn('vza4-kp' + i, 4 + i * 10);
      s += '<g style="' + AN('vza4-kp' + i, D) + '">' + key(ox - 8, oy - 6, 'c2') + key(ox - 8, oy + 6, 'bad') + '</g>';
    }
    s += TX(90, 18, '대칭키', { s: 15, b: 1, c: 'c1' }) + TX(270, 18, '비대칭키', { s: 15, b: 1, c: 'c2' }) +
      TX(90, 192, '6×5/2 = 15개', { s: 15, b: 1 }) + TX(270, 192, '2×6 = 12개', { s: 15, b: 1 }) +
      TX(90, 210, 'n(n−1)/2', { s: 13, c: 'muted' }) + TX(270, 210, '2n · 공개키+개인키', { s: 13, c: 'muted' });
    return AS(k) + SV(360, 216, s, 420);
  })();
  V['암호화 알고리즘'] = W(
    S('3가지 구분', R(3, [
      B(IH(ICO.key, K('대칭키')), '개인키 · 비밀키<br>암·복호화 키 <b>같음</b><br>빠름 · 키 분배 어려움<br>키 개수 <b>n(n−1)/2</b>', 'c1'),
      B(IH(ICO.keys, K('비대칭키')), '공개키<br>공개키로 암호화 → 개인키로 복호화<br>느림<br>키 개수 <b>2n</b>', 'c2'),
      B(IH(ICO.hash, K('해시')), '단방향<br>복호화 불가<br>무결성 검증', 'c3')
    ]) + M([['대칭키 속도', 90], ['비대칭키 속도', 30]])) +
    S('키 개수 · 예: 6명이 서로 비밀 통신', keySvg + CAP([
      '<b>' + K('대칭키') + '</b> 두 사람마다 키 1개 (선 1개 = 키 1개) → <b>n(n−1)/2</b>',
      '<b>' + K('비대칭키') + '</b> 한 사람마다 공개키 + 개인키 한 쌍 → <b>2n</b>'
    ])) +
    S('대칭키 종류', R(2, [
      B('블록', '<b>DES</b> 64비트 블록 · 56비트 키<br>3DES<br><b>AES</b> 128비트 블록 · 128/192/256 키<br>SEED·ARIA (한국) · IDEA', 'c1'),
      B('스트림', 'RC4, LFSR', 'c1')
    ])) +
    S('비대칭키 · 해시 종류', R(2, [
      B('비대칭키', '<b>RSA</b> 큰 수 소인수분해<br>ECC 타원곡선<br>ElGamal·DSA 이산대수', 'c2'),
      B('해시', 'MD5 · SHA-1 · SHA-256<br>HAS-160 · HAVAL', 'c3')
    ])) +
    S('전자서명 (부인 방지)', F([B('송신자', '자기 <b>개인키</b>로 서명', 'c2'), B('수신자', '송신자 <b>공개키</b>로 검증', 'c2'), B('부인 방지', '', 'ok')])) +
    S('솔트 (Salt)', F([B('비밀번호 + 솔트', '해시 전에 붙이는 임의 값'), B('해시', ''), B('같은 비밀번호도', '다른 해시값', 'ok')]))
  );

  // ========== 14 ==========
  // DoS 미니 장면
  var dosPod = (function () {
    var s = RC(8, 16, 120, 26, 'bad-soft', 'bad', { rx: 3 }) + TX(68, 34, '큰 ICMP 패킷', { s: 13, b: 1 }) + PA('M64 10V48', 'ink', { sw: 1.5, dash: '3 2' }) +
      TX(64, 8, '허용 크기', { s: 13, c: 'muted' }) + RC(34, 56, 100, 24, 'paper', 'ink', { rx: 4 }) + TX(84, 73, '서버 재조합', { s: 13 }), k = '';
    [28, 68, 108].forEach(function (x, i) { k += kfPath('vza4-dp' + i, [[x, 42], [84, 58]], 10 + i * 14, 34 + i * 14); s += TOK('vza4-dp' + i, 6, BLK); });
    k += kfIn('vza4-dpx', 70);
    s += G('vza4-dpx', 6, RC(32, 54, 104, 28, 'surface', 'bad', { rx: 5, sw: 2.5, st: 'fill-opacity:0' }) + TX(148, 74, '!', { s: 18, b: 1, c: 'bad' }));
    return MINI(84, s, k);
  })();
  var dosSyn = (function () {
    var s = MAN(16, 46, 'bad') + RC(108, 6, 48, 72, 'paper', 'ink', { rx: 4 }) + TX(60, 24, 'SYN →', { s: 13, b: 1 }) + TX(60, 76, 'ACK ×', { s: 13, b: 1, c: 'bad' }), k = '';
    for (var i = 0; i < 4; i++) {
      s += RC(114, 12 + i * 16, 36, 12, 'surface', 'line', { rx: 2 }) + G('vza4-dsq' + i, 7, RC(114, 12 + i * 16, 36, 12, 'bad-soft', 'bad', { rx: 2 }));
      k += kfPath('vza4-dsy' + i, [[30, 44], [106, 18 + i * 16]], 4 + i * 18, 18 + i * 18) + kfIn('vza4-dsq' + i, 19 + i * 18);
      s += TOK('vza4-dsy' + i, 7, DOT);
    }
    return MINI(84, s, k) + '<div class="vz4-sm" style="text-align:center">대기 큐가 가득</div>';
  })();
  var dosSmurf = (function () {
    var s = '', k = '', ys = [8, 34, 60];
    s += MAN(14, 44, 'bad') + PA('M24 40H50', 'bad') + '<circle cx="62" cy="40" r="12" style="fill:var(--c4-soft);stroke:var(--c4);stroke-width:1.5"/>' +
      TX(62, 80, '브로드캐스트', { s: 13, c: 'c4' }) + TX(40, 12, '위조', { s: 13, c: 'bad' });
    ys.forEach(function (y, i) {
      s += PA('M74 40L96 ' + (y + 10), 'line', { sw: 1.5 }) + PC(96, y) + PA('M126 ' + (y + 10) + 'L140 40', 'bad', { sw: 1.5 });
      k += kfPath('vza4-dm' + i, [[74, 40], [96, y + 10]], 22, 34) + kfPath('vza4-dn' + i, [[126, y + 10], [140, 40]], 44 + i * 4, 58 + i * 4);
      s += TOK('vza4-dm' + i, 6, DOT) + TOK('vza4-dn' + i, 6, '<circle r="4" style="fill:var(--bad)"/>');
    });
    k += kfPath('vza4-dma', [[26, 40], [50, 40]], 4, 18) + kfIn('vza4-dmv', 64);
    s += TOK('vza4-dma', 6, DOT) + MAN(148, 46, 'ink') + G('vza4-dmv', 6, '<circle cx="148" cy="40" r="13" style="fill:none;stroke:var(--bad);stroke-width:2.5"/>');
    return MINI(84, s, k) + '<div class="vz4-sm" style="text-align:center">응답이 전부 피해자에게 (메아리)</div>';
  })();
  var dosLand = (function () {
    var s = RC(50, 30, 60, 28, 'paper', 'ink', { rx: 4 }) + TX(80, 49, '서버', { s: 13 }) +
      PA('M110 44C150 44 150 8 80 10C10 8 10 44 46 44', 'bad', { sw: 1.8, dash: '4 3' }) + AH(50, 44, 'r', 'bad') +
      TX(80, 78, '출발지 = 목적지', { s: 13, b: 1, c: 'bad' });
    var k = kfPath('vza4-dl', [[110, 44], [138, 30], [120, 12], [80, 10], [40, 12], [22, 30], [48, 44]], 2, 95);
    return MINI(84, s + TOK('vza4-dl', 4, '<circle r="4.5" style="fill:var(--bad)"/>'), k);
  })();
  var dosTear = MINI(84, RC(8, 14, 80, 22, 'c2-soft', 'c2', { rx: 2 }) + TX(48, 30, '조각 1', { s: 13 }) +
    '<g style="' + AN('vza4-dt', 6) + '">' + RC(64, 44, 80, 22, 'c4-soft', 'c4', { rx: 2 }) + TX(104, 60, '조각 2', { s: 13 }) + '</g>' +
    G('vza4-dtx', 6, RC(64, 14, 24, 52, 'bad-soft', 'bad', { rx: 2, st: 'fill-opacity:.6' }) + TX(76, 82, '겹침 → 오류', { s: 13, b: 1, c: 'bad' })) +
    TX(130, 30, 'Offset', { s: 13, c: 'muted' }),
    '@keyframes vza4-dt{0%,10%{transform:translateX(16px)}40%,100%{transform:translateX(0)}}' + kfIn('vza4-dtx', 44));
  var dosGet = (function () {
    var s = RC(116, 14, 40, 56, 'paper', 'ink', { rx: 4 }) + TX(136, 46, '웹', { s: 13 }), k = '';
    [10, 34, 58].forEach(function (y) { s += PC(8, y - 2); });
    for (var i = 0; i < 6; i++) {
      var y = [10, 34, 58][i % 3] + 8;
      k += kfPath('vza4-dg' + i, [[40, y], [114, 42]], i * 13, i * 13 + 22);
      s += TOK('vza4-dg' + i, 5, '<text x="0" y="4" font-size="13" text-anchor="middle" style="fill:var(--bad);font-weight:700">GET</text>');
    }
    return MINI(84, s + TX(136, 82, '서버', { s: 13, c: 'muted' }), k);
  })();
  V['서비스 거부(DoS) 공격'] = W(
    S('DoS 공격 · 장면과 비유로 외우기', RW([
      B(K('Ping of Death'), dosPod + '허용 크기 넘는 ICMP 패킷 → 분할 패킷 재조합 부담<br>비유: <b>너무 큰 ping 조각</b>', 'c1'),
      B(K('SYN Flooding'), dosSyn + '3-way handshake 악용: SYN(연결 요청)만, ACK(확인 응답) 안 보냄 → 대기 큐 가득<br>비유: 전화만 걸고 말 안 하기', 'c2'),
      B(K('Smurf'), dosSmurf + '출발지를 피해자로 위조한 ICMP를 <b>브로드캐스트</b><br>비유: <b>메아리 폭탄</b>', 'c3'),
      B(K('Land'), dosLand + '출발지 IP = 목적지 IP 위조 → 자신에게 무한 응답<br>비유: <b>보낸·받는 주소가 같은 편지</b>', 'c4'),
      B(K('Teardrop'), dosTear + '단편화 패킷 <b>Offset 값 조작</b> → 재조합 오류<br>비유: <b>조각 번호가 엉킨 퍼즐</b>', 'c1'),
      B('HTTP GET Flooding', dosGet + '대량 GET 요청', 'c2')
    ]) + '<div class="vz4-sm">ICMP = 인터넷 제어 메시지 (ping이 쓰는 것)</div>') +
    S('<b>DDoS</b> 구성', F([B('공격자', '', 'bad'), B('마스터', '핸들러'), B('에이전트', '좀비'), B('피해자', '', 'hl')]) +
      P(['Trinoo', 'TFN', 'TFN2K', 'Stacheldraht'])),
    true
  );

  // ========== 15 ==========
  var hijSvg = (function () { // 세션 하이재킹: 오가는 세션 ID를 가로채 공격자가 대신 씀
    var s = MAN(16, 40, 'ink') + RC(116, 18, 40, 34, 'paper', 'ink', { rx: 4 }) + TX(136, 40, '서버', { s: 13 }) + PA('M28 34H114', 'line') +
      MAN(72, 76, 'bad') + G('vza4-hj2', 6, PA('M80 66L120 52', 'bad', { dash: '4 3' }) + TX(118, 76, '대신 접속', { s: 13, c: 'bad' })), k = '';
    k += kfPath('vza4-hj0', [[30, 34], [112, 34]], 4, 30) + kfPath('vza4-hj1', [[72, 34], [72, 58]], 32, 46) + kfIn('vza4-hj2', 50);
    s += TOK('vza4-hj0', 6, RC(-12, -7, 24, 14, 'c2-soft', 'c2', { rx: 3 })) + TOK('vza4-hj1', 6, RC(-12, -7, 24, 14, 'bad-soft', 'bad', { rx: 3 }));
    return MINI(84, s + TX(72, 22, '세션 ID', { s: 13, c: 'c2' }), k);
  })();
  var csrfSvg = (function () { // CSRF: 로그인된 사용자의 브라우저가 모르게 요청을 보냄
    var s = RC(4, 14, 44, 40, 'bad-soft', 'bad', { rx: 4 }) + TX(26, 32, '악성', { s: 13, c: 'bad' }) + TX(26, 48, '글', { s: 13, c: 'bad' }) +
      MAN(80, 42, 'ink') + TX(80, 76, '로그인 상태', { s: 13 }) + RC(116, 14, 40, 40, 'paper', 'ink', { rx: 4 }) + TX(136, 38, '서버', { s: 13 }) +
      PA('M48 34H68M92 34H114', 'line'), k = '';
    k += kfPath('vza4-cf0', [[48, 34], [68, 34]], 5, 22) + kfPath('vza4-cf1', [[92, 34], [114, 34]], 30, 50) + kfIn('vza4-cf2', 54);
    s += TOK('vza4-cf0', 6, DOT) + TOK('vza4-cf1', 6, '<circle r="5" style="fill:var(--bad)"/>') +
      G('vza4-cf2', 6, TX(136, 72, '요청 실행', { s: 13, b: 1, c: 'bad' }));
    return MINI(84, s, k);
  })();
  var scanSvg = (function () { // 포트 스캔: 포트를 하나씩 두드려 열린 곳 찾기
    var s = MAN(14, 46, 'bad') + RC(48, 8, 108, 66, 'paper', 'ink', { rx: 4 }), k = '', open = [0, 1, 0, 1];
    open.forEach(function (o, i) {
      var y = 14 + i * 15;
      s += RC(120, y, 30, 11, 'surface', 'line', { rx: 2 });
      if (o) { s += G('vza4-ps' + i, 6, RC(120, y, 30, 11, 'ok-soft', 'ok', { rx: 2 }) + TX(114, y + 10, '열림', { s: 13, c: 'ok', a: 'end' })); k += kfIn('vza4-ps' + i, 10 + i * 20); }
    });
    k += kfPath('vza4-psd', [[28, 40], [118, 19], [118, 34], [118, 49], [118, 64]], 2, 82);
    return MINI(84, s + TOK('vza4-psd', 6, '<circle r="4" style="fill:var(--bad)"/>'), k);
  })();
  var canSvg = (function () { // 스택가드: 버퍼가 넘쳐 카나리 값이 바뀌면 중단
    var s = '', k = '', D = 7;
    s += RC(40, 14, 130, 34, 'paper', 'ink', { rx: 0 }) + RC(40, 48, 130, 28, 'c4-soft', 'c4', { rx: 0 }) + RC(40, 76, 130, 84, 'paper', 'ink', { rx: 0 }) +
      '<g class="vza4-gy" style="' + AN('vza4-cn0', D, 'linear') + '">' + RC(42, 40, 126, 120, 'bad-soft', 'bad', { rx: 0, sw: 0, st: 'fill-opacity:.75' }) + '</g>' +
      TX(105, 36, '복귀 주소', { s: 14, b: 1 }) + TX(105, 67, '카나리 값', { s: 14, b: 1, c: 'c4' }) + TX(105, 124, '버퍼', { s: 14, b: 1 }) +
      PA('M186 150V100', 'bad') + AH(186, 94, 'u', 'bad') + TX(196, 140, '할당 범위', { s: 13, a: 'start' }) + TX(196, 156, '넘는 입력', { s: 13, a: 'start' }) +
      G('vza4-cn1', D, RC(38, 46, 134, 32, 'surface', 'bad', { rx: 0, sw: 3, st: 'fill-opacity:0' }) + TX(196, 58, '카나리 바뀜', { s: 14, b: 1, c: 'bad', a: 'start' }) +
        TX(196, 78, '→ 실행 중단', { s: 14, b: 1, c: 'bad', a: 'start' }));
    k += kfGrow('vza4-cn0', 'Y', 4, 50) + kfIn('vza4-cn1', 40);
    return AS(k) + SV(360, 166, s, 400);
  })();
  V['네트워크 · 웹 공격'] = W(
    S('엿보기 · 위장 · 가로채기', RW([
      B(K('스니핑'), '패킷을 몰래 엿봄<br>(수동적)', 'c1'),
      B(K('스푸핑'), '위장: IP · ARP(MAC 위조) · DNS', 'c1'),
      B('세션 하이재킹', hijSvg + '세션을 가로챔', 'c1')
    ])) +
    S('웹 공격', RW([
      B(K('SQL 삽입'), '입력란에 SQL 코드 → DB 조작', 'c2'),
      B(K('XSS'), '게시글에 악성 스크립트 → 열람자 브라우저에서 실행', 'c2'),
      B(K('CSRF'), csrfSvg + '사용자 의지와 무관하게 공격자가 의도한 요청 전송', 'c2')
    ])) +
    S('메모리 공격 · 방어 (스택가드: 넘치면 카나리가 먼저 바뀜)', canSvg + CAP(['<b>' + K('버퍼 오버플로') + '</b> 할당 범위 넘는 입력 → 방어 3가지']) + R(3, [
      B('스택가드', '복귀 주소 앞 <b>카나리</b> 값<br>바뀌면 중단', 'ok'),
      B('스택쉴드', '복귀 주소를 별도 스택에 복사<br>함수 끝에서 비교', 'ok'),
      B('<b>ASLR</b>', '메모리 주소 무작위화', 'ok')
    ])) +
    S('스캔 · 비밀번호 깨기', RW([
      B('포트 스캔', scanSvg + '열린 포트·서비스 탐색', 'c3'),
      B('무작위 대입', 'Brute Force · 모든 조합 시도', 'c3'),
      B('사전 공격', '자주 쓰는 단어 목록 대입', 'c3'),
      B('레인보우 테이블', '미리 계산한 해시→평문 표로 역추적<br>방어: <b>솔트</b>', 'c3')
    ]))
  );

  // ========== 16 ==========
  var ransom = MINI(80, PA('M14 14h26l8 8v34h-34z', 'ink', { sw: 1.8 }) + TX(31, 42, '파일', { s: 13 }) + PA('M54 36H76', 'line') + AH(82, 36, 'r', 'line') +
    G('vza4-rs1', 6, RC(88, 26, 26, 22, 'bad-soft', 'bad', { rx: 3 }) + PA('M94 26v-6a7 7 0 0 1 14 0v6', 'bad')) +
    G('vza4-rs2', 6, TX(138, 42, '₩?', { s: 16, b: 1, c: 'bad' })) + TX(80, 74, '암호화 → 금전 요구', { s: 13, c: 'bad' }),
    kfIn('vza4-rs1', 20) + kfIn('vza4-rs2', 50));
  var backdoor = (function () { // 정문은 인증, 뒷문은 인증 없이 통과
    var s = RC(100, 10, 56, 62, 'paper', 'ink', { rx: 3 }) + TX(128, 44, '시스템', { s: 13 }) + RC(84, 18, 16, 20, 'ok-soft', 'ok', { rx: 2 }) + TX(60, 22, '정문:인증', { s: 13, c: 'ok' }) +
      RC(140, 56, 16, 16, 'bad-soft', 'bad', { rx: 2 }) + TX(60, 72, '뒷문:우회', { s: 13, c: 'bad' }) + MAN(14, 50, 'bad') + PA('M24 50Q90 92 140 66', 'bad', { dash: '4 3' });
    var k = kfPath('vza4-bd', [[24, 50], [60, 70], [100, 74], [140, 66]], 6, 60);
    return MINI(80, s + TOK('vza4-bd', 6, '<circle r="4.5" style="fill:var(--bad)"/>'), k);
  })();
  var zeroDay = MINI(84, PA('M8 44H146', 'muted') + AH(152, 44, 'r', 'muted') +
    '<circle cx="24" cy="44" r="5" style="fill:var(--c4)"/>' + TX(24, 70, '취약점', { s: 13 }) +
    G('vza4-zd1', 6, '<circle cx="74" cy="44" r="6" style="fill:var(--bad)"/>' + TX(74, 26, '공격', { s: 13, b: 1, c: 'bad' })) +
    G('vza4-zd2', 6, '<circle cx="128" cy="44" r="5" style="fill:var(--ok)"/>' + TX(128, 70, '패치', { s: 13, c: 'ok' })) +
    TX(76, 84 - 2, '패치 전', { s: 13, c: 'muted' }),
    kfIn('vza4-zd1', 25) + kfIn('vza4-zd2', 55));
  var botnet = (function () { // C&C 서버 → 좀비 PC들 → 공격 대상
    var s = RC(56, 4, 48, 24, 'bad-soft', 'bad', { rx: 4 }) + TX(80, 21, 'C&amp;C', { s: 13, b: 1 }), k = '';
    [14, 66, 118].forEach(function (x, i) {
      s += PA('M80 28L' + (x + 15) + ' 40', 'bad', { sw: 1.5, dash: '3 2' }) + PC(x, 40) + PA('M' + (x + 15) + ' 66L80 78', 'line', { sw: 1.5 });
      k += kfPath('vza4-bn' + i, [[80, 28], [x + 15, 40]], 4, 24) + kfPath('vza4-bm' + i, [[x + 15, 66], [80, 78]], 40, 60);
      s += TOK('vza4-bn' + i, 6, '<circle r="4" style="fill:var(--bad)"/>') + TOK('vza4-bm' + i, 6, DOT);
    });
    return MINI(92, s + TX(80, 90, '좀비 PC → 공격', { s: 13, c: 'muted' }), k);
  })();
  V['악성코드 · 사회공학'] = W(
    S('스스로 퍼지나?', R(3, [
      B(K('웜'), '스스로 복제·전파', 'c1'),
      B('바이러스', '다른 파일에 기생', 'c2'),
      B(K('트로이 목마'), '정상 프로그램 위장<br>자기 복제 <b>X</b>', 'bad')
    ])) +
    S('목적 · 통로', RW([
      B(K('랜섬웨어'), ransom + '파일 암호화 → 금전 요구', 'c3'),
      B('백도어 (트랩도어)', backdoor + '인증 우회 통로', 'c3'),
      B(K('APT'), '특정 대상 · 지능적·지속적 공격', 'c4'),
      B('<b>제로데이</b>', zeroDay + '패치 전 취약점 공격', 'c4')
    ])) +
    S('속이기 (피싱 계열)', R(3, [
      B('피싱', '가짜 사이트·메일'), B('<b>파밍</b>', 'DNS 변조 → 정상 주소에서 가짜 사이트', 'hl'),
      B('<b>스미싱</b>', '문자'), B('스피어 피싱', '특정인'), B('큐싱', 'QR코드')
    ])) +
    S('그 밖에', RW([
      B('루트킷', '관리자 권한 획득 후<br>침입 흔적·악성코드 숨김', 'c1'),
      B('봇넷', botnet + '감염된 좀비 PC 무리<br>C&amp;C 서버가 원격 조종 (DDoS·스팸)', 'c1')
    ]) + P(['키로거 키 입력 탈취', '스턱스넷 산업제어시스템', '타이포스쿼팅 오타 도메인', '워터링 홀 자주 가는 사이트 감염'])) +
    S('사회공학', B('사회공학', '사람의 심리를 이용해 정보 획득', 'c2'))
  );

  // ========== 17 ==========
  var radSvg = (function () { // 패킷 중 암호화되는 부분 (자물쇠 색이 덮는 곳)
    var s = '', k = '';
    s += TX(8, 18, 'RADIUS · UDP', { s: 14, b: 1, a: 'start', c: 'c1' }) + RC(8, 26, 344, 26, 'paper', 'line', { rx: 3 }) + PA('M70 26v26M200 26v26M290 26v26', 'line', { sw: 1.5 }) +
      TX(39, 44, '헤더', { s: 13, c: 'muted' }) + TX(135, 44, '… 평문 …', { s: 13, c: 'muted' }) + TX(321, 44, '…', { s: 13, c: 'muted' }) +
      '<g class="vza4-gx" style="' + AN('vza4-rd0', 6, 'linear') + '">' + RC(200, 26, 90, 26, 'c2-soft', 'c2', { rx: 0, sw: 2 }) + '</g>' + TX(245, 44, '비밀번호', { s: 13, b: 1 });
    s += TX(8, 80, 'TACACS+ · TCP', { s: 14, b: 1, a: 'start', c: 'c2' }) + RC(8, 88, 344, 26, 'paper', 'line', { rx: 3 }) + PA('M70 88v26', 'line', { sw: 1.5 }) +
      TX(39, 106, '헤더', { s: 13, c: 'muted' }) +
      '<g class="vza4-gx" style="' + AN('vza4-rd1', 6, 'linear') + '">' + RC(70, 88, 282, 26, 'c2-soft', 'c2', { rx: 0, sw: 2 }) + '</g>' + TX(211, 106, '패킷 본문 전체', { s: 13, b: 1 });
    k += kfGrow('vza4-rd0', 'X', 6, 22) + kfGrow('vza4-rd1', 'X', 6, 60);
    return AS(k) + SV(360, 120, s, 420);
  })();
  var tcpwTok = '<style>' + kfPath('vza4-tw', [[160, 16], [160, 59], [160, 107], [160, 176]], 4, 70) + RM + '</style>';
  var tcpw = '<svg class="vz4-svg vza4-anim" viewBox="0 0 320 196" style="max-width:320px">' +
    '<rect x="100" y="2" width="120" height="28" rx="6" ' + bxs + '/><text x="160" y="21" text-anchor="middle" ' + tx + '>접속 요청</text>' +
    '<path d="M160 30v14" ' + ln + '/>' +
    '<rect x="70" y="44" width="180" height="30" rx="6" ' + bxa + '/><text x="160" y="64" text-anchor="middle" ' + tx + '>① hosts.allow 맞음?</text>' +
    '<path d="M250 59h22v14" ' + ln + '/><text x="262" y="52" text-anchor="middle" ' + txa + '>예</text>' +
    '<rect x="252" y="74" width="62" height="26" rx="6" style="fill:var(--ok-soft);stroke:var(--ok);stroke-width:1.5"/><text x="283" y="92" text-anchor="middle" ' + tx + '>허용</text>' +
    '<path d="M160 74v18" ' + ln + '/><text x="176" y="88" ' + txm + '>아니오</text>' +
    '<rect x="70" y="92" width="180" height="30" rx="6" ' + bxa + '/><text x="160" y="112" text-anchor="middle" ' + tx + '>② hosts.deny 맞음?</text>' +
    '<path d="M250 107h22v24" ' + ln + '/><text x="262" y="100" text-anchor="middle" ' + txa + '>예</text>' +
    '<rect x="252" y="132" width="62" height="26" rx="6" style="fill:var(--bad-soft);stroke:var(--bad);stroke-width:1.5"/><text x="283" y="150" text-anchor="middle" ' + tx + '>거부</text>' +
    '<path d="M160 122v40" ' + ln + '/><text x="176" y="146" ' + txm + '>아니오 (둘 다 없음)</text>' +
    '<rect x="110" y="162" width="100" height="28" rx="6" style="fill:var(--ok-soft);stroke:var(--ok);stroke-width:1.5"/><text x="160" y="181" text-anchor="middle" ' + tx + '>허용</text>' +
    TOK('vza4-tw', 6, DOT) + '</svg>';
  V['서버 인증 · 서버 접근통제'] = W(
    S('접근 4단계 · 차례대로', FA([BN(1, '식별', 'ID 제시'), BN(2, '인증', '신원 확인'), BN(3, '인가', '권한 부여'), BN(4, '책임 추적', '기록')])) +
    S('서버 인증 방식', R(3, [
      B('비밀번호', '복잡도 · 변경 주기<br>실패 시 잠금'),
      B('OTP', '한 번만 쓰는<br>일회용 비밀번호'),
      B('인증서', 'PKI'),
      B('<b>SSH 키 인증</b>', '공개키를 서버에 등록<br>개인키로 로그인', 'c2'),
      B(K('다중 요소 인증(MFA)'), '서로 <b>다른 유형</b> 2가지 이상', 'hl')
    ])) +
    S('인증 프로토콜', R(2, [
      B(K('RADIUS'), '원격 접속 AAA · <b>UDP</b><br>비밀번호만 암호화', 'c1'),
      B(K('TACACS+'), 'AAA · <b>TCP</b><br>패킷 본문 전체 암호화', 'c2'),
      B('Kerberos', '대칭키 기반 티켓 인증', 'c3'),
      B('LDAP', '디렉터리(사용자 정보) 조회·인증', 'c4')
    ]) + radSvg + CAP(['색칠된 곳 = 암호화되는 부분 · <b>RADIUS</b> 비밀번호만 · <b>TACACS+</b> 패킷 본문 전체'])) +
    S(K('TCP Wrapper') + ' · 판정 순서 (점 = 두 파일 모두 해당 없는 요청)', tcpwTok + tcpw) +
    S('서버 설정으로 막기', P(['root 원격 접속 제한 (SSH PermitRootLogin no)', 'su → wheel 그룹만', '<b>PAM</b> 플러그형 인증 모듈 · 프로그램 수정 없이 인증 방식 교체', '로그인 실패 임계값 잠금'])) +
    S('서버 접근제어 솔루션', R(2, [B('<b>게이트웨이(프록시)</b> 방식', '서버 앞 중계 장비를<br>거쳐야만 접속'), B('<b>에이전트</b> 방식', '각 서버에<br>통제 SW 설치')]) +
      P(['접속 경로 일원화', '명령어 통제', '작업 기록'])) +
    T('비밀번호 + PIN = 둘 다 \'지식\' → 다중 요소 아님. RADIUS = UDP, TACACS+ = TCP.'),
    true
  );

  // ========== 18 ==========
  // 보안 모델 그림: 주체 기준 위(상위 등급)·아래(하위 등급) 화살표, 점선 = 금지
  function modelSvg(upLab, downLab) {
    var r = function (y, lab, a) { return '<rect x="6" y="' + y + '" width="80" height="24" rx="5" ' + (a ? bxa : bxs) + '/><text x="46" y="' + (y + 17) + '" text-anchor="middle" ' + tx + '>' + lab + '</text>'; };
    return '<svg class="vz4-svg" viewBox="0 0 176 128" style="max-width:190px">' +
      r(2, '상위 등급') + r(52, '주체', 1) + r(102, '하위 등급') +
      '<path d="M46 52V26" ' + lnb + '/><text x="54" y="44" style="fill:var(--bad)">No ' + upLab + ' Up</text>' +
      '<path d="M46 76V102" ' + lnb + '/><text x="54" y="94" style="fill:var(--bad)">No ' + downLab + ' Down</text></svg>';
  }
  var blpSvg = modelSvg('Read', 'Write');
  var bibaSvg = modelSvg('Write', 'Read');
  V['접근 통제'] = W(
    S('접근 통제 정책 3가지', R(3, [
      B(K('DAC') + ' 임의적', '기준: 사용자 <b>신원</b><br>결정: 데이터 소유자', 'c1'),
      B(K('MAC') + ' 강제적', '기준: 주체·객체의 <b>보안 등급</b><br>결정: 시스템(관리자)', 'c2'),
      B(K('RBAC') + ' 역할 기반', '기준: 사용자의 <b>역할(직무)</b><br>결정: 중앙 관리자', 'c3')
    ])) +
    S('보안 모델 (점선 = 금지)', VS(
      B(K('벨-라파듈라'), '<b>기밀성</b> · No Read Up, No Write Down' + blpSvg, 'c1'),
      B(K('비바'), '<b>무결성</b> · No Read Down, No Write Up' + bibaSvg, 'c2'), '반대') + R(2, [
      B('클락-윌슨', '무결성 · 상업용', 'c3'),
      B('만리장성 (브루어-내시)', '이해 충돌 방지', 'c4')
    ])),
    true
  );

  // ========== 19 ==========
  V['보안 아키텍처 · 프레임워크'] = W(
    S('보안 아키텍처', B(K('보안 아키텍처'), '보안 요구(기밀성·무결성·가용성)를 만족하게 보호대책을 체계적으로 배치한 구조', 'hl')) +
    S('보호대책 3분류', R(3, [
      B('<b>관리적</b>', '정책 · 조직 · 교육', 'c1'),
      B('<b>물리적</b>', '출입 통제 · CCTV · 항온항습', 'c2'),
      B('<b>기술적</b>', '방화벽 · 암호화 · 접근통제', 'c3')
    ])) +
    S('설계 원칙', R(2, [
      B('<b>다층 방어</b>', 'Defense in Depth · 여러 겹 방어', 'c4'),
      B('최소 권한', '업무에 꼭 필요한 권한만', 'c4'),
      B('<b>DMZ</b>', '외부 공개 서버를 내부망과 떼어 둔 완충 구역', 'c4'),
      B('망 분리', '업무망 ↔ 인터넷망<br>물리·논리적으로 나눔', 'c4'),
      B('<b>제로 트러스트</b>', '내부라도 믿지 않고 항상 검증', 'c4')
    ]) + F([B('외부', ''), B('DMZ', '공개 서버', 'hl'), B('내부망', '')])) +
    S('관리체계 · 지침 (조직)', R(2, [
      B(K('ISO/IEC 27001'), '정보보안 관리체계(ISMS) 국제 표준 · 인증 기준<br>지속적 개선 (PDCA)', 'c1'),
      B('ISO/IEC 27002', '보안 통제 실무 지침<br>(27001 통제 항목 상세)', 'c1'),
      B(K('ISMS-P'), '한국 정보보호 및 개인정보보호 관리체계 인증<br>ISMS 80개 / ISMS-P 101개<br>(2023 개정 전 102개)', 'c2'),
      B('NIST CSF', '미국 · 식별 · 보호 · 탐지 · 대응 · 복구<br>(2.0에서 거버넌스 추가)', 'c3')
    ])) +
    S('제품 평가', R(2, [
      B(K('CC') + ' (ISO/IEC 15408)', '보안 <b>제품</b> 평가 국제 공통 기준<br>보증 등급 EAL1 ~ EAL7', 'hl'),
      B('TCSEC · ITSEC', 'CC 이전 평가 기준<br>미국 오렌지북 · 유럽', 'c4')
    ])) +
    T('ISO 27001·ISMS-P = 조직의 관리체계 인증, CC = 제품 평가. CC = ISO/IEC 15408.')
  );

  // ========== 20 ==========
  V['로그 분석 (리눅스 · 윈도)'] = W(
    S('첫 글자로 구별: u · w · b', R(2, [
      B('<span class="vz4-big">u</span> ' + K('utmp'), '/var/run/utmp<br><b>현재</b> 로그인 중인 사용자<br>명령: who, w, users', 'c1'),
      B('<span class="vz4-big">w</span> ' + K('wtmp'), '/var/log/wtmp<br>로그인·로그아웃·재부팅 <b>이력</b><br>명령: last', 'c2'),
      B('<span class="vz4-big">b</span> ' + K('btmp'), '/var/log/btmp<br>로그인 <b>실패</b> 기록<br>명령: lastb', 'bad'),
      B(K('lastlog'), '사용자별 <b>마지막</b> 로그인 시각·장소<br>명령: lastlog', 'c3')
    ]) + '<div class="vz-box hl"><div class="vz-d">위 4개 = <b>바이너리</b> 파일 → cat 대신 전용 명령으로</div></div>') +
    S('텍스트 · 기타 로그', R(2, [
      B('secure (auth.log)', '인증 관련: SSH 로그인, su, sudo<br>보기: 텍스트', 'c4'),
      B('messages (syslog)', '시스템 전반 메시지<br>보기: 텍스트', 'c4'),
      B('dmesg', '부팅 때 커널 메시지<br>명령: dmesg', 'c4'),
      B('xferlog / sulog / pacct', 'FTP 전송 / su 사용 / 사용자 명령 실행 기록<br>명령: — / — / lastcomm', 'c4')
    ])) +
    S(K('syslog') + ' · 로그를 모으는 데몬 (rsyslogd)', '<div class="vz4-sm">설정 파일 /etc/rsyslog.conf</div><pre class="vz4-pre"><code>facility.priority 저장위치</code></pre>' +
      '<div class="vz4-sm">심각도 (높은 순)</div>' +
      M([['emerg', 100], ['alert', 88], ['crit', 76], ['err', 64], ['warning', 52], ['notice', 40], ['info', 28], ['debug', 16]])) +
    S('윈도: <b>이벤트 뷰어</b>', R(3, [B('응용 프로그램', ''), B('<b>보안</b>', '로그인 성공·실패 감사', 'hl'), B('시스템', '')])) +
    T('지금 접속자 = utmp(who), 과거 이력 = wtmp(last), 실패 = btmp(lastb).'),
    true
  );

  // ========== 21 ==========
  V['보안 솔루션'] = W(
    S('경계 · 탐지 · 차단', F([
      B(IH(ICO.shield, K('방화벽')), '내·외부 네트워크 사이 접근 통제<br>패킷 필터링 · 애플리케이션 게이트웨이', 'c1'),
      B(K('IDS'), '침입 <b>탐지</b>', 'c2'),
      B(K('IPS'), '탐지 + <b>차단</b>', 'c3')
    ]) + R(2, [
      B('IDS 탐지 방식', '오용 탐지 = 시그니처<br>이상 탐지 = 통계적 평균과 비교', 'c2'),
      B('IDS 설치 위치', 'HIDS (호스트) · NIDS (네트워크)', 'c2')
    ])) +
    S('VPN · 공중망에서 가상 사설망', ST([
      L('3계층', '<b>IPSec</b>'),
      L('웹', '<b>SSL</b>'),
      L('2계층', '<b>PPTP · L2TP</b>')
    ])) +
    S('그 밖의 솔루션', R(3, [
      B('NAC', '네트워크 접속 단말 인증·통제', 'c4'),
      B('ESM / SIEM', '보안 장비 로그 통합 관리·분석', 'c4'),
      B('DLP', '내부 정보 유출 방지', 'c4'),
      B('WAF', '웹 애플리케이션 방화벽<br>SQL 삽입, XSS 차단', 'c4'),
      B('UTM', '방화벽 + IDS + IPS + VPN 등 통합', 'hl'),
      B('허니팟', '침입자를 유인하는 가짜 시스템', 'c4')
    ])),
    true
  );

  // ========== 22 ==========
  V['취약점 분석 · 위험 관리'] = W(
    S('취약점 분석·평가', B(K('취약점 분석·평가'), '자산의 약점 찾기 → 위험도 매기기 → 보완책', 'hl') +
      '<div class="vz4-sm">주요정보통신기반시설: 「정보통신기반 보호법」에 따라 정기 수행</div>' +
      FA([BN(1, '계획 수립', ''), BN(2, '대상(자산) 선정', ''), BN(3, '취약점 분석', ''), BN(4, '위험 평가', ''), BN(5, '보호대책 수립', '')])) +
    S('점검 영역', P(['관리적', '물리적', '기술적']) +
      '<div class="vz4-sm">Unix 서버 기술 점검 5가지</div>' + P(['<b>계정 관리</b>', '<b>파일·디렉터리 관리</b>', '<b>서비스 관리</b>', '<b>패치 관리</b>', '<b>로그 관리</b>'])) +
    S('점검 방법', R(3, [
      B('자동 진단 도구', '취약점 스캐너: Nessus, OpenVAS', 'c1'),
      B('수동 점검', '체크리스트', 'c1'),
      B('<b>모의 해킹</b>', '침투 테스트', 'c1')
    ]) + VS(B('<b>정적 분석</b>', '소스코드를 실행 없이 검사', 'c2'), B('<b>동적 분석</b>', '실행하며 검사', 'c3'))) +
    S('번호 · 분류 · 점수', R(3, [
      B(K('CVE'), '공개된 취약점마다 고유 번호<br>예: CVE-2021-44228', 'c4'),
      B(K('CWE'), 'SW 보안약점 <b>유형</b> 분류 목록', 'c4'),
      B(K('CVSS'), '취약점 심각도 점수<br>0.0 ~ 10.0', 'c4')
    ]) + M([['0.0', 1], ['10.0', 100]])) +
    S('위험 공식', '<div class="vz-box hl"><div class="vz4-f">위험 = 자산 가치 × 위협 × 취약성</div></div>') +
    S('위험 대응 4가지', R(4, [
      B('<b>감소</b>', '대책 적용', 'c1'),
      B('<b>회피</b>', '그 업무를 안 함', 'c2'),
      B('<b>전가</b>', '보험 · 외주', 'c3'),
      B('<b>수용</b>', '그대로 감수', 'c4')
    ])) +
    T('보험 가입 = 위험 \'전가\'. 대책 비용 > 손실 → \'수용\'. CVE = 개별 취약점 번호, CWE = 약점 종류.'),
    true
  );
})();
