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

  // ---- 글자 칸 미니 장면 도우미 (접두사 vza4-t-, ANIMVIS_TILES.md) ----
  // 칸 안 장면은 MINI(높이, 그림, keyframes). 같은 섹션 칸끼리: 공격·위험 = bad, 정상·허용 = ok, 데이터 점 = accent.
  function XM(x, y) { return TX(x, y, '×', { s: 20, b: 1, c: 'bad' }); }
  function CK(x, y, c) { return PA('M' + (x - 6) + ' ' + y + 'l4 5l8 -10', c || 'ok', { sw: 2.5 }); }
  function LK(x, y, c, f) { // 자물쇠 (몸통 왼쪽 위 x,y · 14×12)
    return PA('M' + (x + 3) + ' ' + y + 'v-4a4 4 0 0 1 8 0v4', c, { sw: 1.8 }) + RC(x, y, 14, 12, f || 'paper', c, { rx: 2 });
  }
  function KY(x, y, c) { // 열쇠 (고리 중심 x,y)
    return '<circle cx="' + x + '" cy="' + y + '" r="4" style="fill:none;stroke:var(--' + c + ');stroke-width:2"/>' + PA('M' + (x + 4) + ' ' + y + 'h10M' + (x + 11) + ' ' + y + 'v4', c);
  }
  function FL(x, y, c, f) { // 문서 (16×20)
    return '<path d="M' + x + ' ' + y + 'h11l5 5v15h-16z" style="fill:var(--' + (f || 'paper') + ');stroke:var(--' + c + ');stroke-width:1.5"/>';
  }
  function NODE(x, y, r, c, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 6) + '" style="fill:var(--' + (f || 'paper') + ');stroke:var(--' + (c || 'ink') + ');stroke-width:1.5"/>'; }
  var DOTB = '<circle r="4.5" style="fill:var(--bad)"/>', DOTO = '<circle r="4.5" style="fill:var(--ok)"/>';
  // 처음엔 보였다가 e% 에 사라짐 (기본 = 안 보임 → 움직임을 끄면 '끝 상태')
  function kfOut(name, s, e) { return '@keyframes ' + name + '{0%{opacity:0}3%,' + s + '%{opacity:1}' + e + '%,100%{opacity:0}}'; }
  function GO(name, dur, inner) { return '<g style="opacity:0;' + AN(name, dur) + '">' + inner + '</g>'; }
  // 옮겨 가기: 0~s% 제자리 → e% 에 (dx,dy) 만큼 이동 (기본 = 옮긴 뒤)
  function kfMove(name, dx, dy, s, e) {
    return '@keyframes ' + name + '{0%,' + s + '%{transform:translate(' + dx + 'px,' + dy + 'px)}' + e + '%,100%{transform:translate(0,0)}}';
  }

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
  // --- 1차시 칸 장면 ---
  var t1sdn = (function () { // 제어부(컨트롤러)가 규칙을 내려보내고 전달부(스위치)는 전달만
    var s = RC(46, 4, 68, 24, 'accent-soft', 'accent', { rx: 4 }) + TX(80, 21, '제어부', { s: 13, b: 1 }), k = '';
    [14, 65, 116].forEach(function (x, i) {
      s += PA('M80 28L' + (x + 15) + ' 52', 'line', { sw: 1.5, dash: '3 2' }) + RC(x, 52, 30, 16, 'paper', 'ink', { rx: 2 });
      k += kfPath('vza4-t-1s' + i, [[80, 28], [x + 15, 52]], 6 + i * 22, 22 + i * 22);
      s += TOK('vza4-t-1s' + i, 6, DOT);
    });
    return MINI(86, s + TX(80, 82, '전달부 (스위치)', { s: 13, c: 'muted' }), k);
  })();
  var t1nfv = (function () { // 전용 장비 기능 → 범용 서버 위 SW 로
    var s = RC(4, 10, 44, 20, 'surface', 'muted', { rx: 2, dash: '3 2' }) + TX(26, 25, '장비', { s: 13, c: 'muted' }) +
      RC(4, 40, 44, 20, 'surface', 'muted', { rx: 2, dash: '3 2' }) + TX(26, 55, '장비', { s: 13, c: 'muted' }) +
      PA('M54 35H74', 'c2') + AH(80, 35, 'r', 'c2') + RC(84, 4, 72, 62, 'paper', 'ink', { rx: 4 });
    s += G('vza4-t-1n0', 6, RC(92, 12, 56, 18, 'c2-soft', 'c2', { rx: 3 }) + TX(120, 26, 'SW', { s: 13, b: 1 })) +
      G('vza4-t-1n1', 6, RC(92, 38, 56, 18, 'c2-soft', 'c2', { rx: 3 }) + TX(120, 52, 'SW', { s: 13, b: 1 }));
    return MINI(86, s + TX(120, 82, '범용 서버', { s: 13, c: 'muted' }), kfIn('vza4-t-1n0', 20) + kfIn('vza4-t-1n1', 45));
  })();
  var t1mesh = (function () { // 기기끼리 그물처럼 이어져 여러 길로 전달
    var n = [[16, 18], [62, 10], [108, 22], [146, 12], [36, 58], [86, 62], [136, 54]], e = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [3, 6], [4, 5], [5, 6]], s = '';
    e.forEach(function (p) { s += PA('M' + n[p[0]][0] + ' ' + n[p[0]][1] + 'L' + n[p[1]][0] + ' ' + n[p[1]][1], 'line', { sw: 1.5 }); });
    n.forEach(function (p) { s += NODE(p[0], p[1], 6, 'c3'); });
    var k = kfPath('vza4-t-1m', [n[0], n[4], n[5], n[2], n[3]], 4, 80);
    return MINI(70, s + TOK('vza4-t-1m', 6, DOT), k);
  })();
  var t1pico = (function () { // 블루투스 작은 망: 가운데 기기 둘레 몇 대
    var s = '<circle cx="80" cy="38" r="32" style="fill:none;stroke:var(--c3);stroke-width:1.5;stroke-dasharray:4 3"/>' + RC(72, 28, 16, 22, 'paper', 'ink', { rx: 3 }), k = '';
    [[50, 22], [112, 22], [54, 58], [108, 58]].forEach(function (p, i) {
      s += NODE(p[0], p[1], 6, 'ink') + PA('M80 38L' + p[0] + ' ' + p[1], 'line', { sw: 1.2, dash: '2 2' });
      k += kfPath('vza4-t-1p' + i, [[80, 38], p], 8 + i * 18, 20 + i * 18); s += TOK('vza4-t-1p' + i, 6, '<circle r="3.5" style="fill:var(--accent)"/>');
    });
    return MINI(80, s + TX(158, 78, '작은 망', { s: 13, c: 'muted', a: 'end' }), k);
  })();
  var t1zig = (function () { // 저전력: 배터리는 거의 그대로, 가끔 짧게 보냄
    var s = RC(8, 20, 30, 24, 'paper', 'ink', { rx: 3 }) + TX(23, 62, '센서', { s: 13, c: 'muted' }) + PA('M38 32H96', 'line', { sw: 1.5, dash: '3 3' }) +
      RC(98, 20, 30, 24, 'paper', 'ink', { rx: 3 }) + RC(134, 22, 20, 12, 'paper', 'ok', { rx: 2 }) + RC(136, 24, 14, 8, 'ok', 'ok', { rx: 1, sw: 0 }) + PA('M154 26v4', 'ok', { sw: 2 }) +
      TX(144, 50, '전력', { s: 13, c: 'ok' }) + TX(66, 62, '가까이', { s: 13, c: 'muted' });
    var k = kfPath('vza4-t-1z', [[40, 32], [94, 32]], 10, 30);
    return MINI(70, s + TOK('vza4-t-1z', 6, '<circle r="3.5" style="fill:var(--accent)"/>'), k);
  })();
  var t1nfc = (function () { // 10cm 안으로 다가오면 연결
    var s = RC(116, 12, 34, 44, 'paper', 'ink', { rx: 4 }) +
      PA('M84 62H114', 'muted', { sw: 1.5 }) + PA('M84 58v8M114 58v8', 'muted', { sw: 1.5 }) + TX(99, 80, '10cm', { s: 13, b: 1, c: 'c3' }) +
      '<g style="' + AN('vza4-t-1f', 6) + '">' + RC(80, 14, 22, 36, 'paper', 'ink', { rx: 4 }) + '</g>' +
      G('vza4-t-1fo', 6, PA('M106 26q4 6 0 12M110 22q7 10 0 20', 'c3', { sw: 2 }));
    return MINI(84, s, kfMove('vza4-t-1f', -66, 0, 8, 40) + kfIn('vza4-t-1fo', 46));
  })();
  var t1mqtt = (function () { // 발행자 → 브로커 → 구독자들 (작은 메시지)
    var s = RC(4, 26, 38, 22, 'paper', 'ink', { rx: 3 }) + TX(23, 64, '발행', { s: 13, c: 'muted' }) + RC(62, 22, 40, 30, 'c4-soft', 'c4', { rx: 4 }) + TX(82, 68, '브로커', { s: 13, c: 'muted' }) +
      PA('M42 37H62', 'line') + RC(124, 6, 32, 20, 'paper', 'ink', { rx: 3 }) + RC(124, 48, 32, 20, 'paper', 'ink', { rx: 3 }) + PA('M102 32L124 16M102 42L124 58', 'line') +
      TX(140, 42, '구독', { s: 13, c: 'muted' });
    var k = kfPath('vza4-t-1q0', [[42, 37], [62, 37]], 6, 20) + kfPath('vza4-t-1q1', [[102, 32], [124, 16]], 34, 50) + kfPath('vza4-t-1q2', [[102, 42], [124, 58]], 34, 50);
    return MINI(72, s + TOK('vza4-t-1q0', 6, '<circle r="3.5" style="fill:var(--accent)"/>') + TOK('vza4-t-1q1', 6, '<circle r="3.5" style="fill:var(--accent)"/>') + TOK('vza4-t-1q2', 6, '<circle r="3.5" style="fill:var(--accent)"/>'), k);
  })();
  var t1cont = (function () { // VM 은 앱마다 OS, 컨테이너는 OS 커널 하나를 나눠 씀
    var s = TX(38, 12, 'VM', { s: 13, b: 1, c: 'muted' }) + TX(116, 12, '컨테이너', { s: 13, b: 1, c: 'accent' }), k = '';
    [6, 40].forEach(function (x) { s += RC(x, 18, 30, 16, 'paper', 'ink', { rx: 2 }) + TX(x + 15, 31, '앱', { s: 13 }) + RC(x, 36, 30, 20, 'surface', 'muted', { rx: 2 }) + TX(x + 15, 51, 'OS', { s: 13, c: 'muted' }); });
    s += RC(80, 52, 76, 18, 'accent-soft', 'accent', { rx: 2 }) + TX(118, 65, 'OS 커널', { s: 13, b: 1 });
    [82, 108, 134].forEach(function (x, i) { k += kfIn('vza4-t-1c' + i, 10 + i * 14); s += G('vza4-t-1c' + i, 6, RC(x, 30, 22, 18, 'paper', 'ink', { rx: 2 }) + TX(x + 11, 44, '앱', { s: 13 })); });
    return MINI(74, s, k);
  })();
  var t1orch = (function () { // 쿠버네티스가 컨테이너를 서버들에 배포·확장
    var s = RC(36, 2, 88, 20, 'c4-soft', 'c4', { rx: 3 }) + TX(80, 17, '쿠버네티스', { s: 13, b: 1 }), k = '', i;
    [8, 58, 108].forEach(function (x) { s += RC(x, 36, 44, 32, 'paper', 'ink', { rx: 3 }) + PA('M80 22L' + (x + 22) + ' 36', 'line', { sw: 1.2 }); });
    var c = [[12, 0], [62, 1], [112, 2], [30, 3], [80, 4], [130, 5]];
    for (i = 0; i < 6; i++) { k += kfIn('vza4-t-1o' + i, 8 + i * 12); s += G('vza4-t-1o' + i, 7, RC(c[i][0], 44, 16, 16, i < 3 ? 'accent-soft' : 'ok-soft', i < 3 ? 'accent' : 'ok', { rx: 2 })); }
    return MINI(82, s + TX(80, 80, '배포 → 확장', { s: 13, c: 'muted' }), k);
  })();
  var t1hyp = (function () { // Type1 = 하드웨어 바로 위 · Type2 = 호스트 OS 위
    var s = '', k = '';
    var col = function (x, lab, rows) {
      var r = TX(x + 39, 12, lab, { s: 13, b: 1 }), y = 100;
      rows.forEach(function (w) { y -= 18; r += RC(x, y, 78, 16, w[1] ? 'accent-soft' : 'paper', w[1] ? 'accent' : 'line', { rx: 2 }) + TX(x + 39, y + 13, w[0], { s: 13, b: w[1] ? 1 : 0 }); });
      return r;
    };
    s += col(1, 'Type1', [['하드웨어'], ['하이퍼바이저', 1]]) + col(81, 'Type2', [['하드웨어'], ['호스트 OS'], ['하이퍼바이저', 1]]);
    s += G('vza4-t-1h0', 6, RC(1, 46, 78, 16, 'c2-soft', 'c2', { rx: 2 }) + TX(40, 59, 'VM', { s: 13 })) + G('vza4-t-1h1', 6, RC(81, 28, 78, 16, 'c2-soft', 'c2', { rx: 2 }) + TX(120, 41, 'VM', { s: 13 }));
    return MINI(104, s, kfIn('vza4-t-1h0', 20) + kfIn('vza4-t-1h1', 45));
  })();
  var t1wdm = (function () { // 빛 파장 여러 개 → 광섬유 한 가닥
    var s = '', k = '', cs = ['c1', 'c2', 'c4'];
    cs.forEach(function (c, i) {
      var y = 12 + i * 22;
      s += PA('M6 ' + y + 'L56 34', c, { sw: 2 });
      k += kfPath('vza4-t-1w' + i, [[6, y], [56, 34], [154, 34]], 4 + i * 10, 60 + i * 10);
    });
    s += RC(56, 28, 100, 12, 'surface', 'ink', { rx: 6 }) + TX(106, 62, '광섬유 1가닥', { s: 13, c: 'muted' });
    cs.forEach(function (c, i) { s += TOK('vza4-t-1w' + i, 6, '<circle r="4" style="fill:var(--' + c + ')"/>'); });
    return MINI(68, s, k);
  })();
  var t1bcn = (function () { // 통신·방송·인터넷 → 하나의 망
    var s = '', k = '', lab = ['통신', '방송', '인터넷'];
    lab.forEach(function (t, i) {
      var y = 14 + i * 22;
      s += TX(6, y + 5, t, { s: 13, a: 'start' }) + PA('M54 ' + y + 'L84 36', 'line', { sw: 1.5 });
      k += kfPath('vza4-t-1b' + i, [[54, y], [84, 36], [152, 36]], 6 + i * 14, 50 + i * 14);
    });
    s += RC(84, 28, 70, 16, 'accent-soft', 'accent', { rx: 8 }) + TX(119, 62, '하나로', { s: 13, b: 1, c: 'accent' });
    [0, 1, 2].forEach(function (i) { s += TOK('vza4-t-1b' + i, 6, '<circle r="3.5" style="fill:var(--accent)"/>'); });
    return MINI(70, s, k);
  })();
  var t1wisun = (function () { // 계량기들이 멀리까지 저전력 무선으로 검침값 전달
    var s = '', k = '', xs = [8, 62];
    xs.forEach(function (x) { s += RC(x, 26, 24, 26, 'paper', 'ink', { rx: 3 }) + '<circle cx="' + (x + 12) + '" cy="37" r="6" style="fill:none;stroke:var(--muted);stroke-width:1.5"/>'; });
    s += PA('M32 39H62M86 39H124', 'c3', { sw: 1.5, dash: '4 4' }) + RC(124, 24, 32, 30, 'c4-soft', 'c4', { rx: 3 }) + TX(140, 70, '검침', { s: 13, c: 'muted' }) + TX(47, 70, '멀리', { s: 13, c: 'muted' });
    k += kfPath('vza4-t-1u', [[32, 39], [124, 39]], 6, 60);
    return MINI(74, s + TOK('vza4-t-1u', 6, '<circle r="3.5" style="fill:var(--accent)"/>'), k);
  })();
  V['클라우드 · 네트워크 신기술'] = W(
    S('클라우드 서비스 (위로 갈수록 완성품)', ST([
      L('SaaS', '<b>' + K('SaaS') + '</b> · 완성된 소프트웨어', true),
      L('PaaS', '<b>' + K('PaaS') + '</b> · 개발 플랫폼'),
      L('IaaS', '<b>' + K('IaaS') + '</b> · 인프라: 서버·스토리지')
    ])) +
    S('네트워크를 소프트웨어로', RW([
      B(K('SDN'), t1sdn + 'SW로 네트워크 제어<br>제어부 ↔ 전달부 분리', 'c1'),
      B('NFV', t1nfv + '네트워크 장비 기능 가상화', 'c2')])) +
    S('근거리 · IoT 망', RW([
      B('메시 네트워크', t1mesh + '대규모 디바이스 연결<br>차세대 이동통신·홈네트워킹', 'c3'),
      B('피코넷', t1pico + '블루투스·UWB로<br>여러 기기 작은 망', 'c3'),
      B('지그비', t1zig + '저전력 근거리', 'c3'),
      B('NFC', t1nfc + '10cm 근거리', 'c3'),
      B('MQTT', t1mqtt + 'IoT 경량 메시지<br>발행-구독', 'c3')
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
    S('가상화 · 운영', RW([
      B(K('컨테이너'), t1cont + 'Docker · 앱+실행환경 묶음<br>OS 커널 공유 → VM보다 가벼움'), B('오케스트레이션', t1orch + '쿠버네티스<br>컨테이너 배포·확장·관리')
    ]) + B('하이퍼바이저', t1hyp + '가상 머신을 만들고 실행하는 SW<br>Type1 = 네이티브 · Type2 = 호스트', 'hl')) +
    S('기타 망 기술', RW([
      B('WDM', t1wdm + '파장 분할 다중화<br>빛 파장을 나눠 광섬유 1가닥에 여러 신호'),
      B('BcN', t1bcn + '광대역 통합망<br>통신·방송·인터넷을 하나로'),
      B('와이선 (Wi-SUN)', t1wisun + '스마트 그리드·원격 검침용<br>저전력·장거리 무선 (802.15.4g)')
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

  // --- 3차시 칸 장면 ---
  var t3chain = (function () { // 블록이 사슬로 이어지고, 새 블록이 모든 참여자 장부에 똑같이 붙음
    var s = '', k = '';
    [6, 46, 86].forEach(function (x) { s += RC(x, 6, 30, 22, 'c2-soft', 'c2', { rx: 3 }) + PA('M' + (x + 30) + ' 17h10', 'c2', { sw: 2 }); });
    s += G('vza4-t-3c', 7, RC(126, 6, 30, 22, 'accent-soft', 'accent', { rx: 3, sw: 2 }) + TX(141, 22, '새', { s: 13, b: 1 }));
    [16, 66, 116].forEach(function (x, i) {
      s += PC(x, 46);
      k += kfPath('vza4-t-3p' + i, [[141, 28], [x + 15, 50]], 34 + i * 6, 54 + i * 6); s += TOK('vza4-t-3p' + i, 7, '<circle r="3.5" style="fill:var(--accent)"/>');
    });
    return MINI(90, s + TX(80, 86, '모두가 같은 장부', { s: 13, c: 'muted' }), k + kfIn('vza4-t-3c', 14));
  })();
  var t3soa = (function () { // 서비스 단위 부품을 가져다 업무를 조립
    var s = RC(54, 54, 52, 22, 'accent-soft', 'accent', { rx: 3 }) + TX(80, 70, '업무', { s: 13, b: 1 }), k = '';
    [4, 58, 112].forEach(function (x, i) {
      s += RC(x, 6, 44, 22, 'paper', 'c3', { rx: 3 }) + TX(x + 22, 22, '서비스', { s: 13 }) + PA('M' + (x + 22) + ' 28L80 54', 'line', { sw: 1.2 });
      k += kfPath('vza4-t-3s' + i, [[x + 22, 28], [80, 52]], 6 + i * 16, 26 + i * 16); s += TOK('vza4-t-3s' + i, 6, '<circle r="3.5" style="fill:var(--accent)"/>');
    });
    return MINI(80, s, k);
  })();
  var t3msa = (function () { // 하나의 큰 덩어리 → 작은 독립 서비스 여러 개
    var s = GO('vza4-t-3m', 7, RC(20, 8, 120, 52, 'surface', 'muted', { rx: 4, dash: '4 3' }) + TX(80, 39, '한 덩어리', { s: 13, c: 'muted' })), k = kfOut('vza4-t-3m', 24, 32);
    [[8, 8], [84, 8], [8, 38], [84, 38]].forEach(function (p, i) {
      k += kfIn('vza4-t-3n' + i, 36 + i * 8);
      s += G('vza4-t-3n' + i, 7, RC(p[0], p[1], 68, 24, 'paper', 'c3', { rx: 4 }) + TX(p[0] + 34, p[1] + 17, '서비스', { s: 13 }));
    });
    return MINI(68, s, k);
  })();
  var t3sem = (function () { // 개념과 관계를 이어 컴퓨터가 의미를 따라감
    var s = RC(4, 30, 52, 22, 'paper', 'c4', { rx: 11 }) + TX(30, 46, '고양이', { s: 13 }) + RC(104, 6, 52, 22, 'paper', 'c4', { rx: 11 }) + TX(130, 22, '동물', { s: 13 }) +
      RC(104, 54, 52, 22, 'paper', 'c4', { rx: 11 }) + TX(130, 70, '생선', { s: 13 });
    s += G('vza4-t-3e0', 6, PA('M56 36L104 20', 'c4', { sw: 2 }) + TX(78, 20, '이다', { s: 13, c: 'c4' })) +
      G('vza4-t-3e1', 6, PA('M56 46L104 62', 'c4', { sw: 2 }) + TX(78, 74, '먹는다', { s: 13, c: 'c4' }));
    return MINI(80, s, kfIn('vza4-t-3e0', 20) + kfIn('vza4-t-3e1', 45));
  })();
  // --- 4차시 칸 장면 ---
  function codeFile(x, y) { var r = RC(x, y, 64, 56, 'paper', 'ink', { rx: 3 }); for (var i = 0; i < 5; i++) r += PA('M' + (x + 8) + ' ' + (y + 10 + i * 9) + 'h' + (i % 2 ? 36 : 48), 'line', { sw: 2 }); return r; }
  var t4new = (function () { // 새로 개발: 소스코드 전체를 훑음
    var s = codeFile(48, 4) + '<g class="vza4-gy" style="' + AN('vza4-t-4a', 6, 'linear') + '">' + RC(48, 4, 64, 56, 'ok-soft', 'ok', { rx: 3, st: 'fill-opacity:.55' }) + '</g>';
    return MINI(80, s + TX(80, 76, '전체 검사', { s: 13, b: 1, c: 'ok' }), kfGrow('vza4-t-4a', 'Y', 8, 60));
  })();
  var t4fix = (function () { // 유지보수: 바뀐 줄만
    var s = codeFile(48, 4) + G('vza4-t-4b0', 6, RC(52, 18, 56, 8, 'ok-soft', 'ok', { rx: 1 }) + TX(118, 26, '변경', { s: 13, c: 'ok', a: 'start' })) +
      G('vza4-t-4b1', 6, RC(52, 45, 56, 8, 'ok-soft', 'ok', { rx: 1 }) + TX(118, 53, '변경', { s: 13, c: 'ok', a: 'start' }));
    return MINI(80, s + TX(80, 76, '바뀐 부분만', { s: 13, b: 1, c: 'ok' }), kfIn('vza4-t-4b0', 20) + kfIn('vza4-t-4b1', 45));
  })();
  var t4com = (function () { // 상용 SW: 대상에서 빠짐
    var s = RC(54, 10, 52, 46, 'surface', 'muted', { rx: 3 }) + PA('M54 24H106M80 10V24', 'muted', { sw: 1.5 }) + TX(80, 46, '상용', { s: 13, c: 'muted' }) +
      G('vza4-t-4c', 6, XM(122, 42));
    return MINI(80, s + TX(80, 76, '적용 제외', { s: 13, b: 1, c: 'bad' }), kfIn('vza4-t-4c', 30));
  })();
  var t4dso = (function () { // DevOps 순환 고리 위를 보안(자물쇠)이 함께 돎
    var s = PA('M80 36C60 6 14 6 14 36C14 66 60 66 80 36C100 6 146 6 146 36C146 66 100 66 80 36', 'line', { sw: 3 }) + TX(42, 41, 'Dev', { s: 13, b: 1 }) + TX(118, 41, 'Ops', { s: 13, b: 1 }) + LK(73, 62, 'c2', 'c2-soft') + TX(96, 72, '보안', { s: 13, b: 1, c: 'c2', a: 'start' });
    var pts = [[80, 36], [62, 16], [30, 14], [16, 36], [30, 58], [62, 56], [80, 36], [98, 16], [130, 14], [144, 36], [130, 58], [98, 56], [80, 36]];
    return MINI(78, s + TOK('vza4-t-4d', 8, LK(-7, -4, 'c2', 'c2-soft')), kfPath('vza4-t-4d', pts, 2, 95));
  })();
  var t4sbom = (function () { // SW 상자를 열면 들어 있는 부품 목록
    var s = RC(6, 18, 44, 40, 'paper', 'ink', { rx: 3 }) + TX(28, 43, 'SW', { s: 13, b: 1 }) + PA('M54 38H66', 'line') + AH(72, 38, 'r', 'line') + RC(74, 2, 82, 70, 'paper', 'c4', { rx: 3 }), k = '';
    ['라이브러리', '오픈소스', '버전'].forEach(function (t, i) { k += kfIn('vza4-t-4s' + i, 12 + i * 16); s += G('vza4-t-4s' + i, 6, TX(80, 24 + i * 21, '· ' + t, { s: 13, a: 'start' })); });
    return MINI(76, s, k);
  })();
  var t4low = (function () { // 블록을 끌어다 화면에 놓음
    var s = RC(78, 4, 78, 62, 'paper', 'ink', { rx: 3 }) + RC(4, 8, 36, 16, 'c2-soft', 'c2', { rx: 2 }) + RC(4, 30, 36, 16, 'c4-soft', 'c4', { rx: 2 }) + TX(22, 66, '부품', { s: 13, c: 'muted' }) +
      '<g style="' + AN('vza4-t-4l0', 6) + '">' + RC(88, 12, 36, 16, 'c2-soft', 'c2', { rx: 2 }) + '</g><g style="' + AN('vza4-t-4l1', 6) + '">' + RC(108, 40, 36, 16, 'c4-soft', 'c4', { rx: 2 }) + '</g>';
    return MINI(72, s, kfMove('vza4-t-4l0', -84, -4, 6, 30) + kfMove('vza4-t-4l1', -104, -10, 40, 64));
  })();
  // --- 5차시 칸 장면 ---
  var t5reuse = (function () { // 쓰던 메모리의 이전 내용을 지우고 다음 사용자에게
    var s = RC(48, 8, 64, 40, 'paper', 'ink', { rx: 3 }) + GO('vza4-t-5r', 7, TX(80, 33, '이전 내용', { s: 13, c: 'bad' })) + G('vza4-t-5w', 7, TX(80, 33, '(비움)', { s: 13, c: 'muted' })) +
      MAN(16, 40, 'muted') + MAN(144, 40, 'ink') + PA('M112 28H128', 'line') + AH(134, 28, 'r', 'line') + TX(80, 70, '지운 뒤 넘김', { s: 13, b: 1, c: 'c3' });
    return MINI(76, s, kfOut('vza4-t-5r', 30, 40) + kfIn('vza4-t-5w', 44));
  })();
  var t5med = (function () { // 접근할 때마다 검문소를 거침
    var s = MAN(16, 44, 'ink') + PA('M28 36H132', 'line', { sw: 1.5 }) + RC(64, 14, 32, 44, 'accent-soft', 'accent', { rx: 3 }) + TX(80, 41, '검사', { s: 13, b: 1 }) +
      RC(134, 22, 22, 28, 'paper', 'ink', { rx: 2 }) + TX(80, 74, '매번', { s: 13, b: 1, c: 'c3' }), k = '';
    for (var i = 0; i < 3; i++) { k += kfPath('vza4-t-5m' + i, [[30, 36], [64, 36], [96, 36], [132, 36]], 4 + i * 30, 26 + i * 30); s += TOK('vza4-t-5m' + i, 6, DOT); }
    return MINI(80, s, k);
  })();
  var t5path = (function () { // 사용자 ↔ 보안 커널 사이 전용 통로, 끼어들기 차단
    var s = MAN(14, 34, 'ink') + RC(122, 14, 34, 36, 'accent-soft', 'accent', { rx: 3 }) + TX(139, 37, '커널', { s: 13, b: 1 }) +
      PA('M28 26H122M28 42H122', 'c3', { sw: 2 }) + MAN(76, 76, 'bad') + PA('M76 60V48', 'bad', { dash: '3 2' }) + G('vza4-t-5x', 6, XM(94, 66));
    return MINI(84, s + TOK('vza4-t-5p', 6, DOT), kfPath('vza4-t-5p', [[30, 34], [120, 34]], 4, 40) + kfIn('vza4-t-5x', 50));
  })();
  function haBox(x, y, lab, c, f) { return RC(x, y, 52, 26, f || 'paper', c, { rx: 4 }) + TX(x + 26, y + 18, lab, { s: 13 }); }
  var t5hot = (function () { // 운영 서버 장애 → 대기 서버가 넘겨받음
    var s = haBox(10, 10, '운영', 'accent', 'accent-soft') + haBox(98, 10, '대기', 'line') + PA('M62 23H98', 'muted', { sw: 1.5, dash: '3 3' }) +
      G('vza4-t-5h0', 7, XM(36, 58)) + G('vza4-t-5h1', 7, haBox(98, 10, '운영', 'accent', 'accent-soft') + TX(124, 58, '인계', { s: 13, b: 1, c: 'accent' }));
    return MINI(66, s, kfIn('vza4-t-5h0', 30) + kfIn('vza4-t-5h1', 50));
  })();
  var t5mut = (function () { // 둘 다 일하다 한 대 장애 → 남은 쪽이 두 업무
    var s = haBox(10, 10, '업무A', 'accent', 'accent-soft') + haBox(98, 10, '업무B', 'accent', 'accent-soft') + PA('M62 18H98M98 28H62', 'line', { sw: 1.5 }) +
      G('vza4-t-5u0', 7, XM(36, 58)) + '<g style="' + AN('vza4-t-5u1', 7) + '">' + RC(104, 40, 40, 18, 'c2-soft', 'c2', { rx: 3 }) + TX(124, 54, 'A', { s: 13, b: 1 }) + '</g>';
    return MINI(66, s, kfIn('vza4-t-5u0', 30) + kfMove('vza4-t-5u1', -88, 0, 40, 62));
  })();
  var t5con = (function () { // 여러 대가 같은 업무를 동시에, 공유 디스크
    var s = haBox(10, 4, '같은 일', 'accent', 'accent-soft') + haBox(98, 4, '같은 일', 'accent', 'accent-soft') + RC(42, 48, 76, 22, 'paper', 'ink', { rx: 4 }) + TX(80, 64, '공유 디스크', { s: 13 }) +
      PA('M36 30L62 48M124 30L98 48', 'line', { sw: 1.5 });
    var k = kfPath('vza4-t-5c0', [[36, 30], [62, 48]], 10, 30) + kfPath('vza4-t-5c1', [[124, 30], [98, 48]], 10, 30);
    return MINI(74, s + TOK('vza4-t-5c0', 4, DOT) + TOK('vza4-t-5c1', 4, DOT), k);
  })();
  // --- 6차시 RAID: 블록이 차례로 디스크에 써짐 (P = 패리티) ---
  function raidMini(id, cols, fail) {
    var n = cols.length, W0 = 30, gap = 8, x0 = (160 - (n * W0 + (n - 1) * gap)) / 2, s = '', k = '', seen = {};
    cols.forEach(function (col, i) {
      var x = x0 + i * (W0 + gap);
      s += RC(x, 4, W0, 50, 'paper', 'ink', { rx: 5 });
      col.forEach(function (c, j) {
        var nm = 'vza4-t-6' + id + c[2];
        if (!seen[nm]) { k += kfIn(nm, 6 + c[2] * 12); seen[nm] = 1; }
        s += G(nm, 7, RC(x + 3, 8 + j * 22, W0 - 6, 18, c[1] ? 'c4-soft' : 'accent-soft', c[1] ? 'c4' : 'accent', { rx: 2 }) + TX(x + W0 / 2, 22 + j * 22, c[0], { s: 13, b: c[1] ? 1 : 0 }));
      });
    });
    if (fail) {
      k += kfIn('vza4-t-6' + id + 'x', 70);
      s += G('vza4-t-6' + id + 'x', 7, fail.map(function (i) { return XM(x0 + i * (W0 + gap) + W0 / 2, 74); }).join(''));
    }
    return MINI(fail ? 86 : 58, s, k);
  }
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
      B(K('블록체인'), t3chain + 'P2P 분산 원장<br><b>스마트 계약</b>: 조건 맞으면 계약 자동 실행', 'c2')
    ]) + mrSvg + CAP(['<b>맵리듀스</b>: 큰 작업을 나눠(<b>Map</b>) 여러 서버가 처리 → 결과를 모아 합침(<b>Reduce</b>)']) +'<div class="vz-flow">' + B('RDB', '') + '<span class="vz-arr">↔</span>' + B('스쿱(Sqoop)', '양방향 전송') + '<span class="vz-arr">↔</span>' + B('하둡', '') + '</div>') +
    S('현실 → 가상', FA([B('현실 사물', ''), B('<b>디지털 트윈</b>', '가상 공간에 복제', 'hl'), B('시뮬레이션', '')])) +
    S('조합해서 새로 만들기', FA([B('웹 서비스 + API', ''), B('<b>매시업</b>', '', 'hl'), B('새 서비스', '')])) +
    S('구조 · 의미', RW([
      B('SOA', t3soa + '서비스 지향', 'c3'),
      B('<b>MSA</b>', t3msa + '마이크로서비스<br>작은 독립 서비스 조합', 'c3'),
      B('시맨틱 웹 · 온톨로지', t3sem + '시맨틱 웹 = 컴퓨터가 <b>의미</b>를 이해하는 웹<br>온톨로지 = 개념 관계 표현 (그 기반)', 'c4')
    ])) +
    S('AI · 가상세계 · 개발 문화', P(['텐서플로 (구글 머신러닝 라이브러리)', '<b>딥러닝</b> 여러 층 인공신경망이 특징을 스스로 학습', '<b>메타버스</b> 사회·경제 활동을 하는 3차원 가상 세계', 'DevOps (개발+운영 협업)']) +
      FA([B('CI 지속적 통합', '코드를 자주 합치며<br>자동 빌드·테스트'), B('CD 지속적 배포', '검증된 코드를<br>자동으로 배포', 'hl')]))
  );

  // ========== 4 ==========
  V['SW 개발보안 정책'] = W(
    S('무엇 · 왜', B(K('SW 개발보안'), '개발 단계부터 보안약점 제거 → 안전한 SW', 'hl') +
      M([['개발 단계 제거', 25], ['운영 중 패치', 90]]) + '<div class="vz4-sm">비용: 개발 단계에서 없애는 쪽이 적다</div>') +
    S('근거', F([B('행정안전부', '「행정기관 및 공공기관 정보시스템 구축·운영 지침」'), B('<b>감리 대상 정보화사업</b>', '개발보안 적용 의무', 'hl')])) +
    S('적용 범위', RW([
      B('새로 개발하는 SW', t4new + '소스코드 전체', 'ok'),
      B('유지보수', t4fix + '<b>변경되는</b> 소스코드', 'ok'),
      B('상용 SW', t4com + '제외', 'bad')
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
    S('SW 개발 트렌드', RW([
      B('<b>DevSecOps</b>', t4dso + 'DevOps + 보안 통합'),
      B('<b>SBOM</b>', t4sbom + 'SW 구성 요소 명세서<br>오픈소스 공급망 관리'),
      B('로우코드·노코드', t4low + '코드 거의 없이 화면 조립 개발')
    ])) +
    T('\'세션통제\'는 설계 단계 분류에만 있다. 구현 7유형 = 입력검증·보안기능·시간및상태·에러처리·코드오류·캡슐화·API오용.')
  );

  // ========== 5 ==========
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
      P(['식별·인증', '<b>강제적 접근통제(MAC)</b>', '임의적 접근통제(DAC)', '감사 기록']) + RW([
        B('객체 재사용 보호', t5reuse + '쓰던 메모리·디스크를 넘기기 전<br>이전 내용 삭제', 'c3'),
        B('완전한 중재', t5med + '모든 접근을 매번 검사', 'c3'),
        B('신뢰 경로', t5path + '사용자 ↔ 보안 커널<br>위조 불가 통신 경로', 'c3')
      ])) +
    S('참조 모니터 (접근할 때마다 중재)', F([B('주체', ''), B(K('참조 모니터'), '구현 = 보안 커널', 'hl'), B('객체', '')]) +
      R(3, [B('변조 불가', '격리', 'c1'), B('우회 불가', '항상 호출', 'c1'), B('검증 가능', '', 'c1')])) +
    S('HA 클러스터 3가지', RW([
      B(K('Hot Standby'), t5hot + 'Active-Standby<br>한 대 운영, 한 대 대기<br><span class="vz4-sm">장애 → 대기가 인계</span>', 'c2'),
      B(K('상호 인수'), t5mut + 'Mutual Takeover<br>두 대가 각자 업무<br><span class="vz4-sm">장애 → 상대 업무도</span>', 'c2'),
      B(K('동시 접근'), t5con + 'Concurrent Access<br>여러 대가 같은 업무 동시<br><span class="vz4-sm">공유 디스크</span>', 'c2')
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
    S('RAID · 블록이 디스크에 써지는 차례 (P = 패리티)', RW([
      BN('RAID 0', K('스트라이핑'), raidMini('a', [[['A1', 0, 0], ['A3', 0, 2]], [['A2', 0, 1], ['A4', 0, 3]]]) + '분산 저장 · 중복 없음<br>장애 대비 X', 'bad'),
      BN('RAID 1', K('미러링'), raidMini('b', [[['A', 0, 0], ['B', 0, 1]], [['A', 0, 0], ['B', 0, 1]]]) + '같은 데이터를 두 디스크에', 'c1'),
      BN('RAID 3 / 4', '패리티 전용 디스크', raidMini('c', [[['A1', 0, 0], ['B1', 0, 2]], [['A2', 0, 0], ['B2', 0, 2]], [['P', 1, 1], ['P', 1, 3]]]) + '3 = 바이트 · 4 = 블록 단위', 'c2'),
      BN('RAID 5', K('패리티 분산'), raidMini('d', [[['A1', 0, 0], ['P', 1, 3]], [['A2', 0, 0], ['B1', 0, 2]], [['P', 1, 1], ['B2', 0, 2]]]) + '최소 3개', 'c3'),
      BN('RAID 6', '이중 패리티', raidMini('e', [[['A1', 0, 0], ['P', 1, 3]], [['A2', 0, 0], ['Q', 1, 3]], [['P', 1, 1], ['B1', 0, 2]], [['Q', 1, 1], ['B2', 0, 2]]], [0, 2]) + '디스크 2개 장애까지', 'c4')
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

  // --- 7차시 칸 장면 ---
  var t7kv = (function () { // 키로 바로 값을 찾음
    var s = '', i, rows = [['k1', '값'], ['k2', '값'], ['k3', '값']];
    rows.forEach(function (r, j) {
      var y = 4 + j * 22;
      s += RC(20, y, 40, 18, 'paper', 'c1', { rx: 2 }) + TM(40, y + 14, r[0], 'ink', 'middle') + PA('M60 ' + (y + 9) + 'H96', 'line', { sw: 1.5 }) + RC(96, y, 44, 18, 'paper', 'line', { rx: 2 }) + TX(118, y + 14, r[1], { s: 13 });
    });
    s += G('vza4-t-7k', 6, RC(18, 24, 124, 22, 'surface', 'accent', { rx: 3, sw: 2.5, st: 'fill-opacity:0' }));
    return MINI(72, s + TOK('vza4-t-7kd', 6, DOT), kfIn('vza4-t-7k', 20) + kfPath('vza4-t-7kd', [[60, 35], [96, 35]], 24, 40));
  })();
  var t7doc = (function () { // JSON 문서 한 덩어리
    var s = RC(30, 2, 100, 74, 'paper', 'c2', { rx: 3 }), k = '';
    ['{', '  이름: "김",', '  나이: 20', '}'].forEach(function (t, i) { k += kfIn('vza4-t-7d' + i, 6 + i * 12); s += G('vza4-t-7d' + i, 6, TM(38, 18 + i * 17, t.replace(/ /g, ' '), i % 3 ? 'ink' : 'c2')); });
    return MINI(80, s, k);
  })();
  var t7col = (function () { // 열 묶음(패밀리) 단위로 저장
    var s = '', i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) s += RC(14 + i * 34, 16 + j * 16, 32, 14, 'paper', 'line', { rx: 1 });
    s += TX(46, 12, '패밀리 1', { s: 13, c: 'c3' }) + TX(114, 12, '패밀리 2', { s: 13, c: 'c3' }) +
      G('vza4-t-7c0', 6, RC(12, 14, 68, 50, 'surface', 'c3', { rx: 3, sw: 2.5, st: 'fill-opacity:0' })) + G('vza4-t-7c1', 6, RC(80, 14, 68, 50, 'surface', 'c3', { rx: 3, sw: 2.5, st: 'fill-opacity:0' }));
    return MINI(68, s, kfIn('vza4-t-7c0', 15) + kfIn('vza4-t-7c1', 45));
  })();
  var t7graph = (function () { // 노드와 관계(간선)를 따라감
    var n = [[20, 40], [70, 14], [70, 62], [124, 38], [148, 66]], s = '';
    [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]].forEach(function (e) { s += PA('M' + n[e[0]][0] + ' ' + n[e[0]][1] + 'L' + n[e[1]][0] + ' ' + n[e[1]][1], 'c4', { sw: 1.5 }); });
    n.forEach(function (p) { s += NODE(p[0], p[1], 8, 'c4'); });
    return MINI(76, s + TOK('vza4-t-7g', 6, DOT), kfPath('vza4-t-7g', [n[0], n[1], n[3], n[4]], 4, 80));
  })();
  var t7dw = (function () { // 여러 원천 DB → 하나로 통합
    var s = '', k = '';
    [4, 30, 56].forEach(function (y, i) {
      s += CYL(6, y, 22, 20, 'muted') + PA('M30 ' + (y + 10) + 'L100 40', 'line', { sw: 1.2 });
      k += kfPath('vza4-t-7w' + i, [[30, y + 10], [100, 40]], 6 + i * 14, 28 + i * 14); s += TOK('vza4-t-7w' + i, 6, '<circle r="3.5" style="fill:var(--accent)"/>');
    });
    return MINI(80, s + CYL(102, 14, 50, 52, 'c1') + TX(127, 50, '통합', { s: 13, b: 1 }), k);
  })();
  var t7mart = (function () { // 웨어하우스에서 부서별로 작게 떼어 냄
    var s = CYL(6, 14, 50, 52, 'c1') + TX(31, 50, 'DW', { s: 13, b: 1 }), k = '';
    ['영업', '인사'].forEach(function (t, i) {
      var y = 8 + i * 38;
      s += PA('M58 40L96 ' + (y + 12), 'line', { sw: 1.2 }) + G('vza4-t-7m' + i, 6, CYL(98, y, 46, 26, 'c1') + TX(121, y + 21, t, { s: 13 }));
      k += kfIn('vza4-t-7m' + i, 20 + i * 22);
    });
    return MINI(76, s, k);
  })();
  var t7lake = (function () { // 여러 형식 원시 데이터를 그대로 부어 넣음
    var s = PA('M8 50Q28 44 48 50T88 50T128 50T152 50V74H8Z', 'c1', { sw: 1.5 }) + TX(80, 68, '레이크', { s: 13, b: 1, c: 'c1' }) + RC(26, 56, 10, 10, 'c2-soft', 'c2', { rx: 1 }) + '<circle cx="132" cy="62" r="5" style="fill:var(--c4-soft);stroke:var(--c4);stroke-width:1.5"/>', k = '';
    var sh = [RC(-6, -6, 12, 12, 'c2-soft', 'c2', { rx: 1 }), '<circle r="6" style="fill:var(--c4-soft);stroke:var(--c4);stroke-width:1.5"/>', FL(-8, -10, 'muted')];
    [30, 80, 128].forEach(function (x, i) { k += kfPath('vza4-t-7l' + i, [[x, 6], [x, 52]], 6 + i * 18, 30 + i * 18); s += TOK('vza4-t-7l' + i, 6, sh[i]); });
    return MINI(78, s, k);
  })();
  // --- 8차시 칸 장면 ---
  var t8hot = (function () { // 운영 중: 사용자가 계속 쓰는 동안 복사
    var s = MAN(14, 40, 'ink') + CYL(52, 14, 40, 40, 'ok') + TX(72, 70, '운영 중', { s: 13, b: 1, c: 'ok' }) + RC(124, 22, 30, 24, 'paper', 'ink', { rx: 2 }) + PA('M26 32H50M94 34H122', 'line', { sw: 1.5 });
    var k = kfPath('vza4-t-8h0', [[26, 32], [50, 32]], 0, 40) + kfPath('vza4-t-8h1', [[26, 32], [50, 32]], 50, 90) + kfPath('vza4-t-8h2', [[94, 34], [122, 34]], 20, 70);
    return MINI(76, s + TOK('vza4-t-8h0', 4, DOT) + TOK('vza4-t-8h1', 4, DOT) + TOK('vza4-t-8h2', 4, BLK), k);
  })();
  var t8cold = (function () { // 먼저 멈춘 뒤 복사
    var s = CYL(52, 14, 40, 40, 'c2') + G('vza4-t-8c0', 6, RC(64, 26, 5, 16, 'bad', 'bad', { rx: 1, sw: 0 }) + RC(75, 26, 5, 16, 'bad', 'bad', { rx: 1, sw: 0 }) + TX(72, 70, '중지', { s: 13, b: 1, c: 'bad' })) +
      RC(124, 22, 30, 24, 'paper', 'ink', { rx: 2 }) + PA('M94 34H122', 'line', { sw: 1.5 });
    return MINI(76, s + TOK('vza4-t-8c1', 6, BLK), kfIn('vza4-t-8c0', 15) + kfPath('vza4-t-8c1', [[94, 34], [122, 34]], 40, 70));
  })();
  var t8log = (function () { // SQL 문장으로 내보냄
    var s = CYL(6, 14, 34, 40, 'c3') + PA('M42 34H56', 'line') + AH(62, 34, 'r', 'line'), k = '';
    ['CREATE…', 'INSERT…', 'INSERT…'].forEach(function (t, i) { k += kfIn('vza4-t-8l' + i, 15 + i * 16); s += G('vza4-t-8l' + i, 6, TM(66, 20 + i * 18, t, 'c3')); });
    return MINI(68, s, k);
  })();
  var t8phy = (function () { // 데이터 파일을 그대로 복사
    var s = CYL(6, 14, 34, 40, 'c4') + PA('M42 34H56', 'line') + AH(62, 34, 'r', 'line'), k = '';
    [0, 1, 2].forEach(function (i) { k += kfIn('vza4-t-8p' + i, 15 + i * 16); s += G('vza4-t-8p' + i, 6, FL(70 + i * 28, 22, 'c4', 'c4-soft')); });
    return MINI(68, s + TX(108, 62, '파일', { s: 13, c: 'muted' }), k);
  })();
  var t8term = MINI(56, // 단어 둘이 붙어 용어가 됨
    '<g style="' + AN('vza4-t-8t0', 6) + '">' + RC(30, 8, 48, 22, 'c1', 'c1', { rx: 3, st: 'fill-opacity:.15' }) + TX(54, 24, '고객', { s: 13, b: 1 }) + '</g>' +
    '<g style="' + AN('vza4-t-8t1', 6) + '">' + RC(80, 8, 48, 22, 'c1', 'c1', { rx: 3, st: 'fill-opacity:.15' }) + TX(104, 24, '번호', { s: 13, b: 1 }) + '</g>' +
    G('vza4-t-8t2', 6, RC(28, 6, 102, 26, 'surface', 'c2', { rx: 4, sw: 2.5, st: 'fill-opacity:0' }) + TX(80, 50, '= 고객번호', { s: 13, b: 1, c: 'c2' })),
    kfMove('vza4-t-8t0', -24, 0, 6, 36) + kfMove('vza4-t-8t1', 24, 0, 6, 36) + kfIn('vza4-t-8t2', 44));
  var t8dom = (function () { // 여러 '번호' 칼럼이 같은 타입·길이 묶음을 씀
    var s = RC(14, 4, 132, 36, 'c4-soft', 'c4', { rx: 3 }) + TX(80, 19, '번호 도메인', { s: 13, b: 1 }) + TM(80, 35, 'VARCHAR(20)', 'c4', 'middle'), k = '';
    ['고객번호', '주문번호'].forEach(function (t, i) {
      var x = 4 + i * 82;
      s += PA('M80 40L' + (x + 36) + ' 52', 'line', { sw: 1.2 }) + RC(x, 52, 72, 20, 'paper', 'ink', { rx: 2 }) + TX(x + 36, 67, t, { s: 13 });
      k += kfIn('vza4-t-8d' + i, 20 + i * 22); s += G('vza4-t-8d' + i, 6, RC(x - 2, 50, 76, 24, 'surface', 'c4', { rx: 3, sw: 2.5, st: 'fill-opacity:0' }));
    });
    return MINI(78, s, k);
  })();
  // --- 11차시 칸 장면 ---
  var t11c = (function () { // 기밀성: 인가된 사람만 읽음
    var s = FL(72, 18, 'c1') + LK(68, 44, 'c1') + MAN(20, 40, 'ok') + MAN(140, 40, 'bad') + PA('M32 30H64', 'ok', { sw: 1.5 }) + PA('M96 30H128', 'bad', { sw: 1.5, dash: '3 3' }) +
      G('vza4-t-11c0', 6, CK(48, 22)) + G('vza4-t-11c1', 6, XM(112, 24));
    return MINI(64, s, kfIn('vza4-t-11c0', 20) + kfIn('vza4-t-11c1', 50));
  })();
  var t11i = (function () { // 무결성: 몰래 바꾸려 해도 그대로
    var s = RC(56, 12, 48, 30, 'paper', 'c2', { rx: 3 }) + TM(80, 32, '100', 'ink', 'middle') + MAN(140, 40, 'bad') +
      G('vza4-t-11i0', 6, TM(118, 16, '999?', 'bad', 'middle')) + G('vza4-t-11i1', 6, XM(112, 38) + TX(80, 60, '수정 차단', { s: 13, b: 1, c: 'c2' }));
    return MINI(64, s, kfIn('vza4-t-11i0', 15) + kfIn('vza4-t-11i1', 45));
  })();
  var t11a = (function () { // 가용성: 언제 요청해도 응답
    var s = MAN(16, 40, 'ink') + RC(116, 16, 36, 36, 'paper', 'c3', { rx: 3 }) + '<circle cx="144" cy="24" r="3" style="fill:var(--ok)"/>' + PA('M28 30H114M114 42H28', 'line', { sw: 1.2 }), k = '';
    for (var i = 0; i < 3; i++) {
      k += kfPath('vza4-t-11a' + i, [[30, 30], [114, 30]], i * 32, i * 32 + 12) + kfPath('vza4-t-11b' + i, [[114, 42], [30, 42]], i * 32 + 14, i * 32 + 26);
      s += TOK('vza4-t-11a' + i, 6, '<circle r="3.5" style="fill:var(--accent)"/>') + TOK('vza4-t-11b' + i, 6, '<circle r="3.5" style="fill:var(--ok)"/>');
    }
    return MINI(60, s + TX(80, 58, '언제든', { s: 13, b: 1, c: 'c3' }), k);
  })();
  var t11au = MINI(60, // 누구인지 확인
    MAN(24, 36, 'ink') + RC(50, 14, 48, 30, 'paper', 'c4', { rx: 3 }) + '<circle cx="62" cy="26" r="5" style="fill:none;stroke:var(--c4);stroke-width:1.5"/>' + PA('M72 24h18M72 32h14', 'line', { sw: 1.5 }) +
    G('vza4-t-11u', 6, CK(124, 30) + TX(124, 56, '본인 맞음', { s: 13, c: 'ok' })), kfIn('vza4-t-11u', 35));
  var t11az = (function () { // 무엇을 할 수 있나: 방마다 허용·거부
    var s = MAN(16, 44, 'ink') + RC(56, 6, 44, 26, 'paper', 'ok', { rx: 2 }) + TX(78, 24, '읽기', { s: 13 }) + RC(56, 40, 44, 26, 'paper', 'bad', { rx: 2 }) + TX(78, 58, '관리', { s: 13 }) +
      G('vza4-t-11z0', 6, CK(122, 20)) + G('vza4-t-11z1', 6, XM(122, 60));
    return MINI(70, s + PA('M28 36L54 20M28 40L54 52', 'line', { sw: 1.2 }), kfIn('vza4-t-11z0', 20) + kfIn('vza4-t-11z1', 45));
  })();
  var t11ac = (function () { // 한 일을 기록
    var s = RC(40, 4, 80, 60, 'paper', 'c4', { rx: 3 }), k = '';
    ['09:01 로그인', '09:05 조회', '09:20 종료'].forEach(function (t, i) { k += kfIn('vza4-t-11l' + i, 12 + i * 18); s += G('vza4-t-11l' + i, 6, TX(46, 22 + i * 17, t, { s: 13, a: 'start' })); });
    return MINI(68, s, k);
  })();
  var t11kn = (function () { // 지식: 머릿속 비밀번호를 입력
    var s = RC(18, 18, 124, 26, 'paper', 'ink', { rx: 3 }), k = '';
    for (var i = 0; i < 4; i++) { k += kfIn('vza4-t-11k' + i, 10 + i * 14); s += G('vza4-t-11k' + i, 6, '<circle cx="' + (40 + i * 26) + '" cy="31" r="5" style="fill:var(--ink)"/>'); }
    return MINI(60, s + TX(80, 60, '아는 것', { s: 13, c: 'muted' }), k);
  })();
  var t11hv = (function () { // 소유: OTP 기기 숫자가 바뀜
    var s = RC(50, 6, 60, 40, 'paper', 'ink', { rx: 6 }) + RC(56, 12, 48, 20, 'surface', 'line', { rx: 2 }), k = '';
    ['482913', '075564', '913208'].forEach(function (t, i) {
      k += '@keyframes vza4-t-11o' + i + '{0%,' + (i * 33) + '%{opacity:0}' + (i * 33 + 1) + '%,' + (i * 33 + 32) + '%{opacity:1}' + (i * 33 + 33) + '%,100%{opacity:0}}';
      s += '<g style="opacity:' + (i ? 0 : 1) + ';' + AN('vza4-t-11o' + i, 6, 'step-end') + '">' + TM(80, 27, t, 'accent', 'middle') + '</g>';
    });
    return MINI(60, s + TX(80, 60, '가진 것', { s: 13, c: 'muted' }), k);
  })();
  var t11bio = (function () { // 생체: 지문을 훑음
    var s = '', i;
    for (i = 0; i < 4; i++) s += '<ellipse cx="80" cy="26" rx="' + (6 + i * 6) + '" ry="' + (8 + i * 6) + '" style="fill:none;stroke:var(--ink);stroke-width:1.5"/>';
    s += '<g style="' + AN('vza4-t-11s', 4, 'linear') + '">' + PA('M54 2H106', 'accent', { sw: 2.5 }) + '</g>';
    return MINI(60, s + TX(80, 60, '몸', { s: 13, c: 'muted' }), '@keyframes vza4-t-11s{0%{transform:translateY(0)}50%{transform:translateY(46px)}100%{transform:translateY(0)}}');
  })();
  var t11act = MINI(60, // 행위: 서명을 그리는 동작
    PA('M20 40H140', 'line', { sw: 1 }) + '<path d="M24 36C34 8 44 8 44 30S58 44 66 22S84 6 90 30S110 40 120 20L136 30" style="fill:none;stroke:var(--accent);stroke-width:2.5;stroke-dasharray:260;' + AN('vza4-t-11w', 5, 'linear') + '"/>' +
    TX(80, 58, '하는 방식', { s: 13, c: 'muted' }), '@keyframes vza4-t-11w{0%{stroke-dashoffset:260}60%,100%{stroke-dashoffset:0}}');
  var t11sso = (function () { // 한 번 로그인 → 여러 시스템이 차례로 열림
    var s = MAN(16, 44, 'ink') + RC(34, 26, 30, 20, 'accent-soft', 'accent', { rx: 3 }) + TX(49, 62, '1번', { s: 13, b: 1, c: 'accent' }), k = '';
    [6, 30, 54].forEach(function (y, i) {
      s += PA('M64 36L100 ' + (y + 9), 'line', { sw: 1.2 }) + RC(100, y, 54, 18, 'paper', 'line', { rx: 2 }) + G('vza4-t-11so' + i, 6, RC(100, y, 54, 18, 'ok-soft', 'ok', { rx: 2 }) + CK(127, y + 9));
      k += kfIn('vza4-t-11so' + i, 24 + i * 14);
    });
    return MINI(76, s, k);
  })();
  var t11kb = (function () { // 인증 서버에서 티켓을 받아 서버에 제시
    var s = MAN(16, 50, 'ink') + RC(56, 4, 48, 24, 'c4-soft', 'c4', { rx: 3 }) + TX(80, 21, 'KDC', { s: 13, b: 1 }) + RC(118, 40, 38, 28, 'paper', 'ink', { rx: 3 }) + TX(137, 59, '서버', { s: 13 }) +
      PA('M28 40L56 20M28 50H116', 'line', { sw: 1.2 });
    var tk = RC(-10, -6, 20, 12, 'accent-soft', 'accent', { rx: 2 });
    var k = kfPath('vza4-t-11t0', [[56, 22], [30, 40]], 8, 32) + kfPath('vza4-t-11t1', [[32, 50], [116, 50]], 44, 74);
    return MINI(74, s + TOK('vza4-t-11t0', 7, tk) + TOK('vza4-t-11t1', 7, tk) + TX(80, 70, '티켓', { s: 13, c: 'accent' }), k);
  })();
  // --- 13차시 칸 장면 ---
  function msgBox(x, y) { return RC(x, y, 22, 16, 'paper', 'ink', { rx: 2 }) + PA('M' + (x + 4) + ' ' + (y + 6) + 'h14M' + (x + 4) + ' ' + (y + 11) + 'h10', 'muted', { sw: 1.2 }); }
  var t13sym = (function () { // 같은 열쇠로 잠그고 같은 열쇠로 엶
    var s = msgBox(4, 22) + KY(16, 58, 'c1') + KY(126, 58, 'c1') + msgBox(134, 22) + PA('M30 30H128', 'line', { sw: 1.2, dash: '3 3' }) + TX(80, 76, '같은 키', { s: 13, b: 1, c: 'c1' });
    return MINI(80, s + TOK('vza4-t-13a', 6, LK(-7, -6, 'c1')), kfPath('vza4-t-13a', [[36, 30], [124, 30]], 10, 70));
  })();
  var t13asym = (function () { // 공개키로 잠그고 개인키로만 엶
    var s = msgBox(4, 22) + KY(12, 58, 'c2') + KY(124, 58, 'bad') + msgBox(134, 22) + PA('M30 30H128', 'line', { sw: 1.2, dash: '3 3' }) +
      TX(22, 78, '공개키', { s: 13, c: 'c2' }) + TX(136, 78, '개인키', { s: 13, c: 'bad' });
    return MINI(82, s + TOK('vza4-t-13b', 6, LK(-7, -6, 'c2')), kfPath('vza4-t-13b', [[36, 30], [124, 30]], 10, 70));
  })();
  var t13hash = (function () { // 무엇을 넣든 고정 길이 값, 되돌릴 수 없음
    var s = msgBox(4, 14) + PA('M28 22H48', 'line') + AH(54, 22, 'r', 'line') + RC(56, 8, 34, 28, 'paper', 'c3', { rx: 4 }) + TX(73, 27, 'H', { s: 14, b: 1 }) + PA('M90 22H102', 'line') + AH(108, 22, 'r', 'line') +
      G('vza4-t-13h', 6, TM(110, 27, 'a9f3', 'c3')) + PA('M108 52H40', 'bad', { sw: 1.5, dash: '4 3' }) + AH(34, 52, 'l', 'bad') + G('vza4-t-13x', 6, XM(72, 59));
    return MINI(70, s, kfIn('vza4-t-13h', 25) + kfIn('vza4-t-13x', 55));
  })();
  var t13blk = (function () { // 블록: 정해진 크기로 잘라 덩어리째 암호화
    var s = '', k = '';
    for (var i = 0; i < 4; i++) {
      s += RC(8 + i * 37, 14, 34, 24, 'paper', 'c1', { rx: 2 }) + G('vza4-t-13k' + i, 6, RC(8 + i * 37, 14, 34, 24, 'c2-soft', 'c1', { rx: 2 }) + LK(18 + i * 37, 22, 'c1'));
      k += kfIn('vza4-t-13k' + i, 10 + i * 16);
    }
    return MINI(60, s + TX(80, 56, '고정 크기 블록', { s: 13, c: 'muted' }), k);
  })();
  var t13str = (function () { // 스트림: 비트 하나씩 키 흐름과 섞음
    var s = TM(6, 22, '1 0 1 1', 'ink') + TX(80, 26, '⊕', { s: 18, b: 1, c: 'c1' }) + TM(6, 48, '0 1 1 0', 'c1') + TX(36, 64, '키 흐름', { s: 13, c: 'c1' }) +
      PA('M62 22H72M62 44L74 30', 'line', { sw: 1.2 }) + PA('M90 22H102', 'line') + AH(108, 22, 'r', 'line'), k = '';
    '1101'.split('').forEach(function (b, i) { k += kfIn('vza4-t-13s' + i, 10 + i * 16); s += G('vza4-t-13s' + i, 6, TM(112 + i * 11, 26, b, 'accent')); });
    return MINI(70, s, k);
  })();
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
    S('NoSQL 4유형', RW([
      B(IH(ICO.kv, '키-값'), t7kv + '키 하나에 값 하나<br>Redis, DynamoDB', 'c1'),
      B(IH(ICO.doc, '문서'), t7doc + 'JSON 같은 문서 단위<br>MongoDB', 'c2'),
      B(IH(ICO.col, '컬럼 패밀리'), t7col + '열 묶음 단위<br>Cassandra, HBase', 'c3'),
      B(IH(ICO.graph, '그래프'), t7graph + '노드·관계(간선)<br>Neo4j', 'c4')
    ])) +
    S(K('CAP 이론') + ' · 분산 DB', capSvg + '<div class="vz4-sm" style="text-align:center">네트워크 분할(P) 시 → C 와 A 중 선택</div>') +
    S('분석용 저장소', RW([
      B(K('데이터 웨어하우스'), t7dw + '의사결정용 통합 DB', 'c1'),
      B('<b>데이터 마트</b>', t7mart + '부서별 작은 웨어하우스', 'c1'),
      B('<b>데이터 레이크</b>', t7lake + '원시 데이터를 형식 그대로', 'c1')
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
    S('백업 나누기', RW([
      VS(B('<b>온라인(Hot)</b>', t8hot + '운영 중 백업', 'ok'), B('<b>오프라인(Cold)</b>', t8cold + 'DB 중지 후', 'c2')),
      VS(B('논리 백업', t8log + 'SQL · export', 'c3'), B('물리 백업', t8phy + '데이터 파일 복사', 'c4'))
    ])) +
    S('데이터 표준화', F([B(K('데이터 표준화'), '명칭·정의·형식·규칙 통일', 'hl'), B('효과', '일관성·품질↑<br>의사소통 명확 · 통합 쉬움', 'ok')])) +
    S('표준 대상 (단어를 조합 → 용어)', F([
      B(K('표준 단어'), '최소 의미 단위<br>예: 고객 · 번호', 'c1'),
      B(K('표준 용어'), t8term + '단어 <b>조합</b><br>예: 고객번호', 'c2')
    ]) + R(2, [
      B(K('표준 도메인'), t8dom + '데이터 타입·길이 묶음<br>예: 번호 = VARCHAR(20)', 'c3'),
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

  // --- 10차시 칸 장면 ---
  var t10split = (function () { // 입력 속 줄바꿈(CR·LF)이 응답을 둘로 쪼개 가짜 응답이 끼어듦
    var s = RC(30, 4, 100, 26, 'paper', 'ink', { rx: 3 }) + TX(80, 22, '응답', { s: 13 }) + G('vza4-t-10h0', 7, PA('M30 34H118', 'bad', { sw: 2, dash: '4 3' }) + TM(122, 38, 'CRLF', 'bad')) +
      G('vza4-t-10h1', 7, RC(30, 40, 100, 26, 'bad-soft', 'bad', { rx: 3 }) + TX(80, 58, '악성 응답', { s: 13, b: 1, c: 'bad' }));
    return MINI(70, s, kfIn('vza4-t-10h0', 25) + kfIn('vza4-t-10h1', 50));
  })();
  var t10fmt = (function () { // %x 를 넣으면 메모리 값이 흘러나옴
    var s = TM(6, 18, 'printf()', 'ink') + RC(6, 26, 56, 20, 'paper', 'bad', { rx: 2 }) + TM(34, 41, '%x%x', 'bad', 'middle') + PA('M64 36H80', 'line') + AH(86, 36, 'r', 'line') +
      RC(90, 4, 66, 64, 'surface', 'line', { rx: 2 }), k = '';
    ['0x7f…', '0x00…', '0x3a…'].forEach(function (t, i) { k += kfIn('vza4-t-10f' + i, 20 + i * 14); s += G('vza4-t-10f' + i, 6, TM(96, 22 + i * 18, t, 'bad')); });
    return MINI(72, s + TX(34, 64, '메모리', { s: 13, c: 'muted' }), k);
  })();
  // --- 15차시 칸 장면 ---
  var t15sniff = (function () { // 오가는 패킷을 옆에서 몰래 복사해 봄
    var s = PC(4, 10) + PC(126, 10) + PA('M34 20H126', 'line', { sw: 1.5 }) + MAN(80, 66, 'bad') + PA('M80 50V26', 'bad', { sw: 1.2, dash: '3 2' });
    var k = kfPath('vza4-t-15s0', [[36, 20], [124, 20]], 6, 60) + kfPath('vza4-t-15s1', [[80, 20], [80, 46]], 34, 52);
    return MINI(80, s + TOK('vza4-t-15s0', 6, DOT) + TOK('vza4-t-15s1', 6, '<circle r="4" style="fill:var(--bad)"/>') + TX(118, 72, '엿봄', { s: 13, c: 'bad' }), k);
  })();
  var t15spoof = (function () { // 남의 주소를 달고 보냄 → 받는 쪽은 B 로 믿음
    var s = MAN(16, 44, 'bad') + RC(118, 18, 38, 34, 'paper', 'ink', { rx: 3 }) + TX(137, 40, '서버', { s: 13 }) + PA('M28 36H116', 'line', { sw: 1.2 }) +
      G('vza4-t-15p1', 6, TX(137, 72, '"B 구나"', { s: 13, c: 'bad' }));
    var tag = RC(-16, -9, 32, 18, 'bad-soft', 'bad', { rx: 3 }) + TX(0, 4, '나=B', { s: 13, b: 1 });
    return MINI(78, s + TOK('vza4-t-15p0', 6, tag), kfPath('vza4-t-15p0', [[44, 36], [100, 36]], 6, 50) + kfIn('vza4-t-15p1', 55));
  })();
  var t15sql = (function () { // 입력칸의 따옴표가 쿼리 조건을 바꿈
    var s = RC(4, 4, 152, 22, 'paper', 'ink', { rx: 3 }) + TX(10, 20, 'ID', { s: 13, c: 'muted', a: 'start' }) + G('vza4-t-15q0', 7, TM(32, 20, "' OR 1=1 --", 'bad')) +
      TM(6, 46, "WHERE id=''", 'ink') + G('vza4-t-15q1', 7, TM(6, 62, 'OR 1=1', 'bad') + TX(66, 62, '→ 항상 참', { s: 13, b: 1, c: 'bad', a: 'start' }));
    return MINI(70, s, kfIn('vza4-t-15q0', 12) + kfIn('vza4-t-15q1', 44));
  })();
  var t15xss = (function () { // 게시글 속 스크립트가 읽는 사람 브라우저에서 실행
    var s = RC(4, 6, 70, 46, 'paper', 'ink', { rx: 3 }) + TX(39, 22, '게시글', { s: 13 }) + TM(39, 42, '&lt;script&gt;', 'bad', 'middle') +
      PA('M76 30H96', 'line') + AH(102, 30, 'r', 'line') + RC(104, 6, 52, 46, 'paper', 'ink', { rx: 3 }) + RC(104, 6, 52, 10, 'surface', 'ink', { rx: 3 }) + TX(130, 70, '열람자', { s: 13, c: 'muted' }) +
      G('vza4-t-15x', 6, RC(108, 20, 44, 28, 'bad-soft', 'bad', { rx: 2 }) + TX(130, 39, '실행', { s: 13, b: 1, c: 'bad' }));
    return MINI(76, s, kfIn('vza4-t-15x', 40));
  })();
  function stk(x, y, w) { return RC(x, y, w, 18, 'paper', 'ink', { rx: 0 }); }
  var t15guard = MINI(78, // 버퍼가 넘쳐 카나리를 덮으면 중단
    stk(30, 4, 80) + RC(30, 22, 80, 16, 'c4-soft', 'c4', { rx: 0 }) + stk(30, 38, 80) +
    '<g class="vza4-gy" style="' + AN('vza4-t-15g0', 6, 'linear') + '">' + RC(31, 22, 78, 34, 'bad-soft', 'bad', { rx: 0, sw: 0, st: 'fill-opacity:.7' }) + '</g>' +
    TX(70, 17, '복귀 주소', { s: 13 }) + TX(70, 35, '카나리', { s: 13, b: 1, c: 'c4' }) + TX(70, 51, '버퍼', { s: 13 }) +
    G('vza4-t-15g1', 6, TX(80, 74, '바뀜 → 중단', { s: 13, b: 1, c: 'bad' })),
    kfGrow('vza4-t-15g0', 'Y', 6, 40) + kfIn('vza4-t-15g1', 46));
  var t15shield = (function () { // 복귀 주소를 다른 곳에 복사해 두고 끝에서 비교
    var s = stk(6, 10, 64) + TX(38, 23, '복귀 주소', { s: 13 }) + RC(92, 10, 62, 18, 'ok-soft', 'ok', { rx: 0 }) + TX(123, 23, '복사본', { s: 13 }) +
      TX(38, 46, '스택', { s: 13, c: 'muted' }) + TX(123, 46, '별도 스택', { s: 13, c: 'muted' }) + G('vza4-t-15h1', 6, TX(80, 68, '끝에서 비교 =', { s: 13, b: 1, c: 'ok' }));
    return MINI(76, s + TOK('vza4-t-15h0', 6, RC(-12, -7, 24, 14, 'ok-soft', 'ok', { rx: 2 })), kfPath('vza4-t-15h0', [[56, 19], [104, 19]], 6, 30) + kfIn('vza4-t-15h1', 50));
  })();
  var t15aslr = (function () { // 실행할 때마다 메모리 위치가 바뀜
    var s = RC(14, 4, 132, 54, 'paper', 'line', { rx: 3 }), k = '';
    var lab = ['스택', '힙', '코드'], pos = [[[20, 10], [62, 34], [104, 10]], [[104, 34], [20, 34], [62, 10]], [[62, 10], [104, 10], [20, 34]]];
    lab.forEach(function (t, i) {
      var p = pos[0][i];
      k += '@keyframes vza4-t-15a' + i + '{0%,30%{transform:translate(' + (pos[1][i][0] - p[0]) + 'px,' + (pos[1][i][1] - p[1]) + 'px)}36%,64%{transform:translate(' + (pos[2][i][0] - p[0]) + 'px,' + (pos[2][i][1] - p[1]) + 'px)}70%,100%{transform:translate(0,0)}}';
      s += '<g style="' + AN('vza4-t-15a' + i, 7) + '">' + RC(p[0], p[1], 36, 18, i === 0 ? 'c2-soft' : i === 1 ? 'c4-soft' : 'accent-soft', i === 0 ? 'c2' : i === 1 ? 'c4' : 'accent', { rx: 2 }) + TX(p[0] + 18, p[1] + 14, t, { s: 13 }) + '</g>';
    });
    return MINI(76, s + TX(80, 74, '실행마다 무작위', { s: 13, c: 'muted' }), k);
  })();
  var t15brute = (function () { // 모든 조합을 차례로
    var s = RC(30, 8, 100, 26, 'paper', 'ink', { rx: 3 }), k = '', w = ['aaaa', 'aaab', 'aaac', '…', 'zzzz'];
    w.forEach(function (t, i) {
      k += '@keyframes vza4-t-15b' + i + '{0%,' + (i * 20) + '%{opacity:0}' + (i * 20 + 1) + '%,' + (i * 20 + 19) + '%{opacity:1}' + (i * 20 + 20) + '%,100%{opacity:0}}';
      s += '<g style="opacity:' + (i === 4 ? 1 : 0) + ';' + AN('vza4-t-15b' + i, 5, 'step-end') + '">' + TM(80, 26, t, i === 4 ? 'bad' : 'ink', 'middle') + '</g>';
    });
    return MINI(56, s + TX(80, 52, '하나도 빠짐없이', { s: 13, c: 'muted' }), k);
  })();
  var t15dict = (function () { // 자주 쓰는 단어 목록에서 하나씩
    var s = RC(4, 4, 70, 60, 'paper', 'c3', { rx: 3 }) + RC(104, 20, 52, 26, 'paper', 'ink', { rx: 3 }) + PA('M76 33H98', 'line') + AH(104, 33, 'r', 'line'), k = '';
    ['qwerty', '1234', 'love'].forEach(function (t, i) {
      s += TM(10, 22 + i * 18, t, 'ink');
      k += kfIn('vza4-t-15d' + i, 10 + i * 28); s += G('vza4-t-15d' + i, 6, RC(6, 10 + i * 18, 66, 16, 'surface', 'bad', { rx: 2, sw: 1.8, st: 'fill-opacity:0' }));
    });
    return MINI(68, s, k);
  })();
  var t15rain = (function () { // 해시값으로 미리 만든 표를 찾아 평문을 바로 얻음
    var s = TM(6, 20, 'a9f3', 'bad') + PA('M44 16H58', 'line') + AH(64, 16, 'r', 'line') + RC(66, 2, 90, 66, 'paper', 'c3', { rx: 3 }), k = '';
    [['77c1', 'abc'], ['a9f3', 'pass1'], ['0d2e', 'love']].forEach(function (r, i) { s += TM(72, 20 + i * 20, r[0], 'muted') + TM(112, 20 + i * 20, r[1], 'ink'); });
    s += G('vza4-t-15r', 6, RC(68, 26, 86, 18, 'surface', 'bad', { rx: 2, sw: 2, st: 'fill-opacity:0' }) + TX(30, 50, '찾음', { s: 13, b: 1, c: 'bad' }));
    return MINI(72, s, kfIn('vza4-t-15r', 35));
  })();
  // --- 16차시 칸 장면 ---
  var t16worm = (function () { // 혼자서 복제해 다른 PC 로 퍼짐
    var s = '', k = '', xs = [4, 66, 128];
    xs.forEach(function (x, i) { s += PC(x, 16); if (i) s += G('vza4-t-16w' + i, 6, RC(x + 9, 20, 12, 10, 'bad-soft', 'bad', { rx: 2 })); });
    s += RC(13, 20, 12, 10, 'bad-soft', 'bad', { rx: 2 }) + PA('M34 26H66M96 26H128', 'line', { sw: 1.2 });
    k += kfPath('vza4-t-16m0', [[34, 26], [66, 26]], 6, 24) + kfPath('vza4-t-16m1', [[96, 26], [128, 26]], 36, 54) + kfIn('vza4-t-16w1', 25) + kfIn('vza4-t-16w2', 55);
    return MINI(60, s + TOK('vza4-t-16m0', 6, DOTB) + TOK('vza4-t-16m1', 6, DOTB) + TX(80, 58, '스스로 복제', { s: 13, c: 'bad' }), k);
  })();
  var t16virus = MINI(60, // 다른 파일에 달라붙어야 움직임
    FL(56, 12, 'ink') + TX(64, 52, '정상 파일', { s: 13, c: 'muted' }) +
    '<g style="' + AN('vza4-t-16v', 6) + '">' + RC(70, 26, 12, 10, 'bad-soft', 'bad', { rx: 2 }) + '</g>' + G('vza4-t-16v1', 6, TX(100, 36, '기생', { s: 13, b: 1, c: 'bad', a: 'start' })),
    kfMove('vza4-t-16v', 60, 0, 8, 40) + kfIn('vza4-t-16v1', 44));
  var t16troj = MINI(64, // 정상 프로그램처럼 보이는 상자 속 악성코드
    RC(50, 18, 60, 34, 'ok-soft', 'ok', { rx: 3 }) + PA('M80 18V52M50 30H110', 'ok', { sw: 1.5 }) + TX(80, 12, '정상처럼', { s: 13, c: 'ok' }) +
    G('vza4-t-16t', 6, RC(64, 26, 32, 20, 'bad-soft', 'bad', { rx: 3 }) + TX(80, 41, '악성', { s: 13, b: 1, c: 'bad' }) + TX(136, 42, '복제 X', { s: 13, c: 'muted' })),
    kfIn('vza4-t-16t', 40));
  var t16apt = (function () { // 한 대상만 오랫동안 끈질기게
    var s = PA('M8 54H146', 'muted', { sw: 1.2 }) + AH(152, 54, 'r', 'muted') + TX(80, 72, '오랜 기간', { s: 13, c: 'muted' }) + RC(118, 6, 36, 28, 'paper', 'c4', { rx: 3 }) + TX(136, 25, '대상', { s: 13 }) + MAN(16, 36, 'bad'), k = '';
    for (var i = 0; i < 4; i++) {
      var x = 34 + i * 20; s += '<circle cx="' + x + '" cy="54" r="3" style="fill:var(--bad)"/>';
      k += kfPath('vza4-t-16a' + i, [[x, 50], [116, 20]], 4 + i * 20, 18 + i * 20); s += TOK('vza4-t-16a' + i, 8, '<circle r="3.5" style="fill:var(--bad)"/>');
    }
    return MINI(76, s, k);
  })();
  function site(x, y, fake) { return RC(x, y, 40, 30, fake ? 'bad-soft' : 'paper', fake ? 'bad' : 'ink', { rx: 3, dash: fake ? '3 2' : '' }) + RC(x, y, 40, 8, fake ? 'bad-soft' : 'surface', fake ? 'bad' : 'ink', { rx: 3, dash: fake ? '3 2' : '' }) + TX(x + 20, y + 24, fake ? '가짜' : '은행', { s: 13, c: fake ? 'bad' : 'ink' }); }
  var t16phish = (function () { // 가짜 메일의 링크 → 가짜 사이트
    var s = RC(4, 16, 34, 22, 'paper', 'ink', { rx: 2 }) + PA('M4 16l17 12l17 -12', 'ink', { sw: 1.2 }) + PA('M40 27H104', 'line', { sw: 1.2 }) + site(108, 12, 1) + TX(21, 56, '메일', { s: 13, c: 'muted' });
    return MINI(60, s + TOK('vza4-t-16p', 6, DOTB), kfPath('vza4-t-16p', [[40, 27], [104, 27]], 10, 50));
  })();
  var t16pharm = (function () { // 주소는 정상인데 DNS 가 가짜로 보냄
    var s = TM(4, 16, 'bank.kr', 'ok') + RC(58, 24, 40, 24, 'bad-soft', 'bad', { rx: 3 }) + TX(78, 41, 'DNS', { s: 13, b: 1 }) + TX(78, 64, '변조', { s: 13, c: 'bad' }) +
      site(116, 0, 0) + site(116, 38, 1) + PA('M30 22L58 34M98 32L116 16', 'line', { sw: 1.2 }) + PA('M98 40L116 52', 'bad', { sw: 1.8 }) + G('vza4-t-16f1', 6, XM(106, 30));
    return MINI(72, s + TOK('vza4-t-16f0', 6, DOTB), kfPath('vza4-t-16f0', [[30, 22], [58, 34], [98, 40], [116, 52]], 6, 50) + kfIn('vza4-t-16f1', 30));
  })();
  var t16smish = (function () { // 문자 속 링크
    var s = RC(56, 2, 48, 66, 'paper', 'ink', { rx: 6 }) + G('vza4-t-16s', 6, RC(60, 14, 40, 26, 'c2-soft', 'c2', { rx: 4 }) + TX(80, 32, '문자', { s: 13 }) + TM(80, 56, 'http…', 'bad', 'middle'));
    return MINI(72, s, kfIn('vza4-t-16s', 20));
  })();
  var t16spear = (function () { // 여러 사람 중 특정인 한 명만 겨냥
    var s = '', k = '';
    [24, 62, 100, 138].forEach(function (x, i) { s += MAN(x, 56, i === 2 ? 'bad' : 'muted'); });
    s += G('vza4-t-16e', 6, '<circle cx="100" cy="46" r="16" style="fill:none;stroke:var(--bad);stroke-width:2"/>' + PA('M100 26V34M100 58V66M80 46H88M112 46H120', 'bad', { sw: 2 }));
    return MINI(72, s + TX(40, 14, '특정인', { s: 13, b: 1, c: 'bad' }), kfIn('vza4-t-16e', 25));
  })();
  var t16qr = (function () { // QR 코드를 찍으면 악성 주소로
    var s = RC(20, 10, 44, 44, 'paper', 'ink', { rx: 2 }), q = [[24, 14], [46, 14], [24, 36]];
    q.forEach(function (p) { s += RC(p[0], p[1], 14, 14, 'ink', 'ink', { rx: 1, sw: 0 }); });
    s += RC(44, 38, 6, 6, 'ink', 'ink', { rx: 0, sw: 0 }) + RC(52, 46, 6, 6, 'ink', 'ink', { rx: 0, sw: 0 }) + PA('M68 32H96', 'line') + AH(102, 32, 'r', 'line') +
      G('vza4-t-16r', 6, TM(106, 37, 'evil…', 'bad'));
    return MINI(62, s, kfIn('vza4-t-16r', 30));
  })();
  var t16root = (function () { // 관리자 권한을 얻은 뒤 흔적을 숨김
    var s = RC(30, 4, 100, 64, 'paper', 'ink', { rx: 3 }) + TX(80, 18, '목록', { s: 13, c: 'muted' }) + TM(40, 36, 'login', 'ink') +
      RC(38, 42, 84, 18, 'surface', 'bad', { rx: 2, dash: '3 2' }) + GO('vza4-t-16k', 7, TM(42, 56, 'malware', 'bad'));
    return MINI(72, s, kfOut('vza4-t-16k', 30, 40));
  })();
  // --- 17차시 칸 장면 ---
  var t17pw = (function () { // 여러 번 틀리면 잠김
    var s = RC(14, 10, 80, 24, 'paper', 'ink', { rx: 3 }) + TM(54, 27, '****', 'ink', 'middle'), k = '';
    for (var i = 0; i < 3; i++) { k += kfIn('vza4-t-17p' + i, 10 + i * 16); s += G('vza4-t-17p' + i, 6, XM(26 + i * 28, 56)); }
    s += G('vza4-t-17pl', 6, LK(118, 20, 'bad', 'bad-soft') + TX(125, 52, '잠금', { s: 13, b: 1, c: 'bad' }));
    return MINI(64, s, k + kfIn('vza4-t-17pl', 60));
  })();
  var t17cert = MINI(68, // 인증기관(PKI)이 서명한 인증서로 신원 확인
    RC(40, 4, 80, 52, 'paper', 'ink', { rx: 3 }) + TX(80, 22, '인증서', { s: 13, b: 1 }) + PA('M50 32h40M50 42h30', 'line', { sw: 1.5 }) +
    G('vza4-t-17c', 6, '<circle cx="106" cy="44" r="10" style="fill:var(--ok-soft);stroke:var(--ok);stroke-width:1.5"/>' + CK(107, 44)) + TX(80, 68, 'PKI 서명', { s: 13, c: 'muted' }),
    kfIn('vza4-t-17c', 30));
  var t17ssh = (function () { // 서버에 등록된 공개키 ↔ 내 개인키가 짝이면 로그인
    var s = MAN(16, 40, 'ink') + KY(22, 58, 'bad') + RC(108, 10, 48, 50, 'paper', 'ink', { rx: 3 }) + TX(132, 28, '서버', { s: 13 }) + LK(125, 36, 'c2', 'c2-soft') +
      PA('M30 36H106', 'line', { sw: 1.2, dash: '3 3' }) + TX(30, 78, '개인키', { s: 13, c: 'bad' }) + TX(132, 78, '공개키', { s: 13, c: 'c2' }) + G('vza4-t-17s1', 6, CK(72, 26));
    return MINI(82, s + TOK('vza4-t-17s0', 6, RC(-18, -9, 36, 18, 'ok-soft', 'ok', { rx: 3 }) + TX(0, 5, '서명', { s: 13, c: 'ok', b: 1 })), kfPath('vza4-t-17s0', [[34, 36], [104, 36]], 6, 40) + kfIn('vza4-t-17s1', 46));
  })();
  var t17mfa = (function () { // 서로 다른 유형 두 가지를 모두 통과해야 열림
    var s = RC(6, 8, 52, 22, 'paper', 'ink', { rx: 3 }) + TX(32, 24, '지식', { s: 13 }) + RC(6, 40, 52, 22, 'paper', 'ink', { rx: 3 }) + TX(32, 56, '소유', { s: 13 }) +
      PA('M58 19L96 34M58 51L96 36', 'line', { sw: 1.2 }) + LK(104, 30, 'accent') + G('vza4-t-17m0', 6, CK(70, 18)) + G('vza4-t-17m1', 6, CK(70, 60)) +
      G('vza4-t-17m2', 6, LK(104, 30, 'ok', 'ok-soft') + TX(140, 42, '열림', { s: 13, b: 1, c: 'ok', a: 'middle' }));
    return MINI(70, s, kfIn('vza4-t-17m0', 15) + kfIn('vza4-t-17m1', 35) + kfIn('vza4-t-17m2', 55));
  })();
  var t17gw = (function () { // 모든 접속이 중계 장비 한 곳을 거침
    var s = MAN(14, 26, 'ink') + MAN(14, 62, 'ink') + RC(56, 18, 40, 40, 'accent-soft', 'accent', { rx: 3 }) + TX(76, 42, '중계', { s: 13, b: 1 }) + PA('M26 22L56 34M26 58L56 44', 'line', { sw: 1.2 }), k = '';
    [6, 46].forEach(function (y, i) { s += SRV(112, y) + PA('M96 38L112 ' + (y + 15), 'line', { sw: 1.2 }); });
    k += kfPath('vza4-t-17g0', [[26, 22], [56, 34], [96, 38], [112, 21]], 6, 46) + kfPath('vza4-t-17g1', [[26, 58], [56, 44], [96, 38], [112, 61]], 40, 80);
    return MINI(80, s + TOK('vza4-t-17g0', 6, DOT) + TOK('vza4-t-17g1', 6, DOT), k);
  })();
  var t17ag = (function () { // 서버마다 통제 SW 가 설치되어 직접 검사
    var s = MAN(14, 44, 'ink') + PA('M26 36L106 21M26 40L106 61', 'line', { sw: 1.2 }), k = '';
    [6, 46].forEach(function (y, i) {
      s += SRV(112, y) + G('vza4-t-17a' + i, 6, RC(100, y - 4, 16, 14, 'c4-soft', 'c4', { rx: 2 }));
      k += kfIn('vza4-t-17a' + i, 20 + i * 30);
    });
    return MINI(80, s + TX(60, 78, '서버마다 SW', { s: 13, c: 'c4' }), k);
  })();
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
      B('HTTP 응답 분할', t10split + '입력에 CR·LF(줄바꿈)<br>→ 응답을 쪼개 악성 응답 삽입', 'c2'),
      B('정수형 오버플로', intOv + '정수 범위 초과로 값이 뒤바뀜<br>예: 최댓값+1 → 음수', 'c2'),
      B('포맷 스트링 삽입', t10fmt + 'printf 형식 문자열에 %x·%n 입력<br>→ 메모리 읽기·변조', 'c2')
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
    S('3요소 C · I · A', ciaSvg + RW([
      B(K('기밀성'), t11c + 'Confidentiality<br>인가된 사용자만 <b>접근</b>', 'c1'),
      B(K('무결성'), t11i + 'Integrity<br>인가된 사용자만 <b>수정</b>', 'c2'),
      B(K('가용성'), t11a + 'Availability<br>필요할 때 언제든 <b>사용</b>', 'c3')
    ]) + P(['+ 인증 (Authentication)', '+ 부인 방지 (Non-repudiation)'])) +
    S('AAA', RW([
      B('Authentication', t11au + '인증', 'c4'), B('Authorization', t11az + '권한 부여', 'c4'), B('Accounting', t11ac + '계정 관리·기록', 'c4')
    ])) +
    S('인증 유형 4가지', RW([
      B('지식', t11kn + '비밀번호, PIN'), B('소유', t11hv + 'OTP, 스마트카드'), B('존재/생체', t11bio + '지문, 홍채'), B('행위', t11act + '서명, 음성')
    ])) +
    S('한 번에 · 티켓으로', RW([
      B('<b>SSO</b>', t11sso + '한 번 로그인 → 여러 시스템 이용', 'hl'),
      B('<b>Kerberos</b>', t11kb + '대칭키 기반 티켓 인증', 'hl')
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
    S('3가지 구분', RW([
      B(IH(ICO.key, K('대칭키')), t13sym + '개인키 · 비밀키<br>암·복호화 키 <b>같음</b><br>빠름 · 키 분배 어려움<br>키 개수 <b>n(n−1)/2</b>', 'c1'),
      B(IH(ICO.keys, K('비대칭키')), t13asym + '공개키<br>공개키로 암호화 → 개인키로 복호화<br>느림<br>키 개수 <b>2n</b>', 'c2'),
      B(IH(ICO.hash, K('해시')), t13hash + '단방향<br>복호화 불가<br>무결성 검증', 'c3')
    ]) + M([['대칭키 속도', 90], ['비대칭키 속도', 30]])) +
    S('키 개수 · 예: 6명이 서로 비밀 통신', keySvg + CAP([
      '<b>' + K('대칭키') + '</b> 두 사람마다 키 1개 (선 1개 = 키 1개) → <b>n(n−1)/2</b>',
      '<b>' + K('비대칭키') + '</b> 한 사람마다 공개키 + 개인키 한 쌍 → <b>2n</b>'
    ])) +
    S('대칭키 종류', RW([
      B('블록', t13blk + '<b>DES</b> 64비트 블록 · 56비트 키<br>3DES<br><b>AES</b> 128비트 블록 · 128/192/256 키<br>SEED·ARIA (한국) · IDEA', 'c1'),
      B('스트림', t13str + 'RC4, LFSR', 'c1')
    ])) +
    S('비대칭키 · 해시 종류', R(2, [
      B('비대칭키', '<b>RSA</b> 큰 수 소인수분해<br>ECC 타원곡선<br>ElGamal·DSA 이산대수', 'c2'),
      B('해시', 'MD5 · SHA-1 · SHA-256<br>HAS-160 · HAVAL', 'c3')
    ])) +
    S('전자서명 (부인 방지)', FA([B('송신자', '자기 <b>개인키</b>로 서명', 'c2'), B('수신자', '송신자 <b>공개키</b>로 검증', 'c2'), B('부인 방지', '', 'ok')])) +
    S('솔트 (Salt)', FA([B('비밀번호 + 솔트', '해시 전에 붙이는 임의 값'), B('해시', ''), B('같은 비밀번호도', '다른 해시값', 'ok')]))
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
    S('<b>DDoS</b> 구성', FA([B('공격자', '', 'bad'), B('마스터', '핸들러'), B('에이전트', '좀비'), B('피해자', '', 'hl')]) +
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
      B(K('스니핑'), t15sniff + '패킷을 몰래 엿봄<br>(수동적)', 'c1'),
      B(K('스푸핑'), t15spoof + '위장: IP · ARP(MAC 위조) · DNS', 'c1'),
      B('세션 하이재킹', hijSvg + '세션을 가로챔', 'c1')
    ])) +
    S('웹 공격', RW([
      B(K('SQL 삽입'), t15sql + '입력란에 SQL 코드 → DB 조작', 'c2'),
      B(K('XSS'), t15xss + '게시글에 악성 스크립트 → 열람자 브라우저에서 실행', 'c2'),
      B(K('CSRF'), csrfSvg + '사용자 의지와 무관하게 공격자가 의도한 요청 전송', 'c2')
    ])) +
    S('메모리 공격 · 방어 (스택가드: 넘치면 카나리가 먼저 바뀜)', canSvg + CAP(['<b>' + K('버퍼 오버플로') + '</b> 할당 범위 넘는 입력 → 방어 3가지']) + RW([
      B('스택가드', t15guard + '복귀 주소 앞 <b>카나리</b> 값<br>바뀌면 중단', 'ok'),
      B('스택쉴드', t15shield + '복귀 주소를 별도 스택에 복사<br>함수 끝에서 비교', 'ok'),
      B('<b>ASLR</b>', t15aslr + '메모리 주소 무작위화', 'ok')
    ])) +
    S('스캔 · 비밀번호 깨기', RW([
      B('포트 스캔', scanSvg + '열린 포트·서비스 탐색', 'c3'),
      B('무작위 대입', t15brute + 'Brute Force · 모든 조합 시도', 'c3'),
      B('사전 공격', t15dict + '자주 쓰는 단어 목록 대입', 'c3'),
      B('레인보우 테이블', t15rain + '미리 계산한 해시→평문 표로 역추적<br>방어: <b>솔트</b>', 'c3')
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
    S('스스로 퍼지나?', RW([
      B(K('웜'), t16worm + '스스로 복제·전파', 'c1'),
      B('바이러스', t16virus + '다른 파일에 기생', 'c2'),
      B(K('트로이 목마'), t16troj + '정상 프로그램 위장<br>자기 복제 <b>X</b>', 'bad')
    ])) +
    S('목적 · 통로', RW([
      B(K('랜섬웨어'), ransom + '파일 암호화 → 금전 요구', 'c3'),
      B('백도어 (트랩도어)', backdoor + '인증 우회 통로', 'c3'),
      B(K('APT'), t16apt + '특정 대상 · 지능적·지속적 공격', 'c4'),
      B('<b>제로데이</b>', zeroDay + '패치 전 취약점 공격', 'c4')
    ])) +
    S('속이기 (피싱 계열)', RW([
      B('피싱', t16phish + '가짜 사이트·메일'), B('<b>파밍</b>', t16pharm + 'DNS 변조 → 정상 주소에서 가짜 사이트', 'hl'),
      B('<b>스미싱</b>', t16smish + '문자'), B('스피어 피싱', t16spear + '특정인'), B('큐싱', t16qr + 'QR코드')
    ])) +
    S('그 밖에', RW([
      B('루트킷', t16root + '관리자 권한 획득 후<br>침입 흔적·악성코드 숨김', 'c1'),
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
    S('서버 인증 방식', RW([
      B('비밀번호', t17pw + '복잡도 · 변경 주기<br>실패 시 잠금'),
      B('OTP', t11hv + '한 번만 쓰는<br>일회용 비밀번호'),
      B('인증서', t17cert + 'PKI'),
      B('<b>SSH 키 인증</b>', t17ssh + '공개키를 서버에 등록<br>개인키로 로그인', 'c2'),
      B(K('다중 요소 인증(MFA)'), t17mfa + '서로 <b>다른 유형</b> 2가지 이상', 'hl')
    ])) +
    S('인증 프로토콜', R(2, [
      B(K('RADIUS'), '원격 접속 AAA · <b>UDP</b><br>비밀번호만 암호화', 'c1'),
      B(K('TACACS+'), 'AAA · <b>TCP</b><br>패킷 본문 전체 암호화', 'c2'),
      B('Kerberos', '대칭키 기반 티켓 인증', 'c3'),
      B('LDAP', '디렉터리(사용자 정보) 조회·인증', 'c4')
    ]) + radSvg + CAP(['색칠된 곳 = 암호화되는 부분 · <b>RADIUS</b> 비밀번호만 · <b>TACACS+</b> 패킷 본문 전체'])) +
    S(K('TCP Wrapper') + ' · 판정 순서 (점 = 두 파일 모두 해당 없는 요청)', tcpwTok + tcpw) +
    S('서버 설정으로 막기', P(['root 원격 접속 제한 (SSH PermitRootLogin no)', 'su → wheel 그룹만', '<b>PAM</b> 플러그형 인증 모듈 · 프로그램 수정 없이 인증 방식 교체', '로그인 실패 임계값 잠금'])) +
    S('서버 접근제어 솔루션', RW([B('<b>게이트웨이(프록시)</b> 방식', t17gw + '서버 앞 중계 장비를<br>거쳐야만 접속'), B('<b>에이전트</b> 방식', t17ag + '각 서버에<br>통제 SW 설치')]) +
      P(['접속 경로 일원화', '명령어 통제', '작업 기록'])) +
    T('비밀번호 + PIN = 둘 다 \'지식\' → 다중 요소 아님. RADIUS = UDP, TACACS+ = TCP.'),
    true
  );

  // --- 18차시 칸 장면 ---
  var t18dac = (function () { // 데이터 주인이 직접 누구에게 줄지 정함
    var s = MAN(20, 40, 'c1') + FL(12, 50, 'c1') + TX(20, 14, '소유자', { s: 13, b: 1, c: 'c1' }) + MAN(140, 40, 'ink') + PA('M34 32H124', 'line', { sw: 1.2, dash: '3 3' }) +
      G('vza4-t-18d1', 6, CK(140, 66));
    return MINI(76, s + TOK('vza4-t-18d0', 6, KY(-7, 0, 'c1')), kfPath('vza4-t-18d0', [[40, 32], [120, 32]], 8, 44) + kfIn('vza4-t-18d1', 50));
  })();
  var t18mac = (function () { // 주체 등급과 객체 등급을 시스템이 비교
    var s = MAN(20, 40, 'ink') + RC(4, 50, 32, 18, 'c2-soft', 'c2', { rx: 2 }) + TX(20, 64, '2급', { s: 13, b: 1 }) +
      FL(132, 16, 'ink') + RC(124, 50, 32, 18, 'bad-soft', 'bad', { rx: 2 }) + TX(140, 64, '1급', { s: 13, b: 1 }) +
      RC(58, 18, 44, 28, 'accent-soft', 'accent', { rx: 3 }) + TX(80, 37, '시스템', { s: 13, b: 1 }) + PA('M36 32H58M102 32H124', 'line', { sw: 1.2 }) +
      G('vza4-t-18m', 6, XM(80, 70));
    return MINI(80, s, kfIn('vza4-t-18m', 40));
  })();
  var t18rbac = (function () { // 사용자 → 역할 → 권한
    var s = MAN(16, 40, 'ink') + RC(52, 22, 52, 24, 'c2-soft', 'c3', { rx: 12 }) + TX(78, 39, '회계', { s: 13, b: 1 }) + PA('M28 34H52', 'line', { sw: 1.2 }), k = '';
    ['조회', '결재'].forEach(function (t, i) {
      var y = 8 + i * 34;
      s += PA('M104 34L120 ' + (y + 10), 'line', { sw: 1.2 }) + G('vza4-t-18r' + i, 6, RC(120, y, 38, 20, 'ok-soft', 'ok', { rx: 2 }) + TX(139, y + 15, t, { s: 13 }));
      k += kfIn('vza4-t-18r' + i, 25 + i * 18);
    });
    return MINI(70, s + TX(78, 64, '역할', { s: 13, c: 'muted' }), k);
  })();
  // --- 19차시 칸 장면 ---
  var t19deep = (function () { // 여러 겹: 한 겹을 뚫어도 다음 겹이 막음
    var s = MAN(12, 42, 'bad') + RC(124, 24, 32, 24, 'accent-soft', 'accent', { rx: 3 }), k = '';
    [48, 74, 100].forEach(function (x) { s += RC(x, 6, 8, 60, 'c4-soft', 'c4', { rx: 2 }); });
    s += G('vza4-t-19d1', 6, XM(78, 30));
    return MINI(70, s + TOK('vza4-t-19d0', 6, DOTB), kfPath('vza4-t-19d0', [[24, 36], [64, 36], [70, 36]], 6, 40) + kfIn('vza4-t-19d1', 44));
  })();
  var t19least = (function () { // 필요한 열쇠 하나만
    var s = MAN(16, 40, 'ink'), k = '';
    [['업무', 'ok'], ['인사', 'muted'], ['재무', 'muted']].forEach(function (r, i) {
      var y = 4 + i * 22;
      s += RC(96, y, 60, 18, 'paper', r[1] === 'ok' ? 'ok' : 'line', { rx: 2 }) + TX(126, y + 14, r[0], { s: 13, c: r[1] === 'ok' ? 'ink' : 'muted' });
    });
    s += G('vza4-t-19l', 6, KY(52, 13, 'ok') + PA('M70 13H94', 'ok', { sw: 1.5 }));
    return MINI(70, s, kfIn('vza4-t-19l', 25));
  })();
  var t19dmz = (function () { // 외부는 DMZ 공개 서버까지만
    var s = RC(56, 4, 48, 62, 'c4-soft', 'c4', { rx: 3, dash: '4 3' }) + TX(80, 18, 'DMZ', { s: 13, b: 1 }) + SRV(58, 26) + RC(116, 4, 40, 62, 'paper', 'ink', { rx: 3 }) + TX(136, 40, '내부', { s: 13 }) +
      MAN(16, 40, 'ink') + TX(16, 66, '외부', { s: 13, c: 'muted' });
    var k = kfPath('vza4-t-19z0', [[28, 40], [58, 40]], 6, 30) + kfPath('vza4-t-19z1', [[28, 48], [92, 58], [108, 58]], 44, 70) + kfIn('vza4-t-19z2', 72);
    return MINI(70, s + TOK('vza4-t-19z0', 6, DOT) + TOK('vza4-t-19z1', 6, DOTB) + G('vza4-t-19z2', 6, XM(110, 62)), k);
  })();
  var t19sep = MINI(78, // 업무망과 인터넷망이 끊겨 있음
    RC(4, 8, 64, 46, 'paper', 'ok', { rx: 3 }) + TX(36, 36, '업무망', { s: 13, b: 1 }) + RC(92, 8, 64, 46, 'paper', 'c2', { rx: 3 }) + TX(124, 36, '인터넷망', { s: 13, b: 1 }) +
    PA('M74 6V58M86 6V58', 'bad', { sw: 2, dash: '4 3' }) + TOK('vza4-t-19s', 6, DOTB) + G('vza4-t-19x', 6, XM(80, 70)),
    kfPath('vza4-t-19s', [[120, 30], [90, 30]], 10, 40) + kfIn('vza4-t-19x', 42));
  var t19zero = (function () { // 안쪽 사용자라도 요청마다 검증
    var s = RC(4, 4, 152, 62, 'surface', 'line', { rx: 4, dash: '4 3' }) + TX(14, 20, '내부', { s: 13, c: 'muted', a: 'start' }) + MAN(26, 50, 'ink') +
      RC(64, 28, 28, 28, 'accent-soft', 'accent', { rx: 3 }) + TX(78, 47, '검증', { s: 13, b: 1 }) + RC(118, 28, 30, 28, 'paper', 'ink', { rx: 2 }) + PA('M38 42H64M92 42H118', 'line', { sw: 1.2 }), k = '';
    for (var i = 0; i < 2; i++) { k += kfPath('vza4-t-19t' + i, [[40, 42], [64, 42], [92, 42], [116, 42]], 4 + i * 44, 34 + i * 44); s += TOK('vza4-t-19t' + i, 6, DOT); }
    return MINI(70, s, k);
  })();
  // --- 20차시 칸 장면 ---
  var t20u = (function () { // 지금 접속 중인 사람
    var s = '', k = '';
    [30, 80, 130].forEach(function (x, i) { s += MAN(x, 36, 'ink'); if (i < 2) { s += G('vza4-t-20u' + i, 6, '<circle cx="' + (x + 10) + '" cy="22" r="4" style="fill:var(--ok)"/>'); k += kfIn('vza4-t-20u' + i, 15 + i * 20); } });
    return MINI(66, s + TX(80, 62, '지금 접속 중', { s: 13, c: 'c1' }), k);
  })();
  var t20w = (function () { // 로그인·로그아웃 이력이 쌓임
    var s = RC(30, 2, 100, 62, 'paper', 'c2', { rx: 3 }), k = '';
    ['로그인 09:00', '로그아웃 12:10', '재부팅 13:00'].forEach(function (t, i) { k += kfIn('vza4-t-20w' + i, 12 + i * 18); s += G('vza4-t-20w' + i, 6, TX(38, 20 + i * 18, t, { s: 13, a: 'start' })); });
    return MINI(68, s, k);
  })();
  var t20b = (function () { // 실패만 모아 둠
    var s = RC(30, 2, 100, 62, 'paper', 'bad', { rx: 3 }), k = '';
    for (var i = 0; i < 3; i++) { k += kfIn('vza4-t-20b' + i, 12 + i * 18); s += G('vza4-t-20b' + i, 6, XM(46, 24 + i * 18) + TX(60, 20 + i * 18, '실패', { s: 13, a: 'start', c: 'bad' })); }
    return MINI(68, s, k);
  })();
  var t20last = (function () { // 사용자별 마지막 한 번만 (덮어씀)
    var s = RC(10, 12, 50, 24, 'paper', 'ink', { rx: 3 }) + TX(35, 29, 'kim', { s: 13 }) + PA('M60 24H76', 'line') + RC(78, 12, 74, 24, 'paper', 'c3', { rx: 3 });
    s += GO('vza4-t-20l0', 6, TM(115, 29, '05-01', 'muted', 'middle')) + G('vza4-t-20l1', 6, TM(115, 29, '05-03', 'c3', 'middle'));
    return MINI(56, s + TX(115, 52, '마지막만', { s: 13, c: 'c3' }), kfOut('vza4-t-20l0', 30, 36) + kfIn('vza4-t-20l1', 38));
  })();
  // --- 21차시 칸 장면 ---
  var t21fw = (function () { // 규칙에 맞는 것만 통과
    var s = RC(72, 4, 16, 64, 'c4-soft', 'c1', { rx: 2 }) + TX(30, 66, '외부', { s: 13, c: 'muted' }) + TX(130, 66, '내부', { s: 13, c: 'muted' });
    var k = kfPath('vza4-t-21f0', [[10, 22], [150, 22]], 4, 44) + kfPath('vza4-t-21f1', [[10, 46], [68, 46], [40, 46]], 50, 80) + kfIn('vza4-t-21f2', 66);
    return MINI(74, s + TOK('vza4-t-21f0', 6, DOT) + TOK('vza4-t-21f1', 6, DOTB) + G('vza4-t-21f2', 6, XM(80, 52)), k);
  })();
  var t21ids = (function () { // 통과는 시키되 경보
    var s = PA('M10 36H150', 'line', { sw: 1.2 }) + RC(64, 6, 32, 20, 'c2-soft', 'c2', { rx: 3 }) + TX(80, 21, 'IDS', { s: 13, b: 1 }) + PA('M80 26V34', 'c2', { sw: 1.5 }) +
      G('vza4-t-21i1', 6, TX(80, 62, '경보!', { s: 13, b: 1, c: 'bad' }));
    return MINI(68, s + TOK('vza4-t-21i0', 6, DOTB), kfPath('vza4-t-21i0', [[12, 36], [148, 36]], 4, 70) + kfIn('vza4-t-21i1', 34));
  })();
  var t21ips = (function () { // 탐지하고 그 자리에서 막음
    var s = PA('M10 36H150', 'line', { sw: 1.2 }) + RC(72, 16, 20, 40, 'c2-soft', 'c3', { rx: 3 }) + TX(82, 72, 'IPS', { s: 13, b: 1 });
    return MINI(76, s + TOK('vza4-t-21p0', 6, DOTB) + G('vza4-t-21p1', 6, XM(58, 32)), kfPath('vza4-t-21p0', [[12, 36], [68, 36]], 4, 36) + kfIn('vza4-t-21p1', 40));
  })();
  var t21how = (function () { // 오용 = 알려진 패턴과 같음 · 이상 = 평소 평균에서 벗어남
    var s = TX(38, 12, '오용', { s: 13, b: 1, c: 'c2' }) + RC(8, 20, 60, 18, 'paper', 'ink', { rx: 2 }) + TM(38, 34, 'A7F', 'ink', 'middle') + RC(8, 44, 60, 18, 'c2-soft', 'c2', { rx: 2 }) + TM(38, 58, 'A7F', 'c2', 'middle') +
      G('vza4-t-21h0', 6, TX(38, 76, '일치', { s: 13, b: 1, c: 'bad' })) +
      TX(120, 12, '이상', { s: 13, b: 1, c: 'c2' }) + PA('M84 44H156', 'muted', { sw: 1, dash: '3 3' }) + TX(84, 38, '평균', { s: 13, c: 'muted', a: 'start' }) +
      '<path d="M84 50L96 46L108 52L120 48L132 28L144 50L156 47" style="fill:none;stroke:var(--c2);stroke-width:2;stroke-dasharray:120;' + AN('vza4-t-21h1', 6, 'linear') + '"/>' +
      G('vza4-t-21h2', 6, '<circle cx="132" cy="28" r="6" style="fill:none;stroke:var(--bad);stroke-width:2"/>' + TX(132, 76, '벗어남', { s: 13, b: 1, c: 'bad' }));
    return MINI(80, s, kfIn('vza4-t-21h0', 20) + '@keyframes vza4-t-21h1{0%{stroke-dashoffset:120}50%,100%{stroke-dashoffset:0}}' + kfIn('vza4-t-21h2', 40));
  })();
  var t21where = (function () { // HIDS = 서버 안, NIDS = 네트워크 길목
    var s = PA('M6 40H104', 'line', { sw: 2 }) + SRV(108, 25) + RC(140, 18, 18, 14, 'c2-soft', 'c2', { rx: 2 }) + TX(132, 72, 'HIDS', { s: 13, b: 1, c: 'c2' }) +
      RC(40, 14, 30, 16, 'c2-soft', 'c2', { rx: 2 }) + PA('M55 30V40', 'c2', { sw: 1.5 }) + TX(55, 72, 'NIDS', { s: 13, b: 1, c: 'c2' });
    return MINI(78, s + TOK('vza4-t-21w', 6, DOT), kfPath('vza4-t-21w', [[8, 40], [106, 40]], 4, 60));
  })();
  var t21nac = (function () { // 접속하려는 단말을 먼저 검사
    var s = PC(4, 22) + RC(62, 14, 34, 36, 'c4-soft', 'c4', { rx: 3 }) + TX(79, 37, 'NAC', { s: 13, b: 1 }) + RC(116, 10, 40, 44, 'paper', 'ink', { rx: 3 }) + TX(136, 37, '망', { s: 13 }) + PA('M34 32H62M96 32H116', 'line', { sw: 1.2 });
    var k = kfPath('vza4-t-21n0', [[36, 32], [62, 32]], 6, 24) + kfIn('vza4-t-21n1', 30) + kfPath('vza4-t-21n2', [[96, 32], [116, 32]], 40, 54);
    return MINI(68, s + TOK('vza4-t-21n0', 6, DOT) + G('vza4-t-21n1', 6, CK(79, 62)) + TOK('vza4-t-21n2', 6, DOT), k);
  })();
  var t21siem = (function () { // 여러 장비 로그를 한곳에 모아 분석
    var s = '', k = '';
    ['FW', 'IDS', 'WAF'].forEach(function (t, i) {
      var y = 4 + i * 24;
      s += RC(4, y, 36, 18, 'paper', 'ink', { rx: 2 }) + TX(22, y + 14, t, { s: 13 }) + PA('M40 ' + (y + 9) + 'L104 36', 'line', { sw: 1.2 });
      k += kfPath('vza4-t-21s' + i, [[40, y + 9], [104, 36]], 6 + i * 14, 30 + i * 14); s += TOK('vza4-t-21s' + i, 6, '<circle r="3.5" style="fill:var(--accent)"/>');
    });
    return MINI(72, s + RC(104, 18, 52, 36, 'c4-soft', 'c4', { rx: 3 }) + TX(130, 41, '통합', { s: 13, b: 1 }), k);
  })();
  var t21dlp = MINI(68, // 내부 문서가 밖으로 나가려 하면 막음
    RC(4, 6, 70, 56, 'paper', 'ink', { rx: 3 }) + TX(39, 22, '내부', { s: 13, c: 'muted' }) + PA('M100 4V64', 'c4', { sw: 3 }) +
    TOK('vza4-t-21d0', 6, FL(-8, -10, 'bad', 'bad-soft')) + G('vza4-t-21d1', 6, XM(120, 42) + TX(136, 62, '유출', { s: 13, c: 'bad' })),
    kfPath('vza4-t-21d0', [[40, 44], [92, 44]], 8, 40) + kfIn('vza4-t-21d1', 44));
  var t21waf = (function () { // 웹 서버 앞에서 SQL 삽입·XSS 요청을 걸러냄
    var s = RC(118, 12, 38, 44, 'paper', 'ink', { rx: 3 }) + TX(137, 38, '웹', { s: 13 }) + RC(92, 6, 14, 56, 'c4-soft', 'c4', { rx: 2 }) + TX(99, 76, 'WAF', { s: 13, b: 1, c: 'c4' });
    var tag = function (t) { return RC(-18, -8, 36, 16, 'bad-soft', 'bad', { rx: 2 }) + TM(0, 4, t, 'bad', 'middle'); };
    var k = kfPath('vza4-t-21a0', [[22, 22], [72, 22]], 4, 30) + kfPath('vza4-t-21a1', [[22, 48], [72, 48]], 44, 70) + kfIn('vza4-t-21a2', 30);
    return MINI(80, s + TOK('vza4-t-21a0', 6, tag("'OR")) + TOK('vza4-t-21a1', 6, tag('&lt;s&gt;')) + G('vza4-t-21a2', 6, XM(84, 40)), k);
  })();
  var t21utm = (function () { // 여러 보안 기능을 장비 한 대에
    var s = RC(30, 4, 100, 64, 'paper', 'ink', { rx: 4 }), k = '';
    ['방화벽', 'IDS', 'IPS', 'VPN'].forEach(function (t, i) {
      var x = 36 + (i % 2) * 46, y = 10 + Math.floor(i / 2) * 28;
      k += kfIn('vza4-t-21u' + i, 8 + i * 12); s += G('vza4-t-21u' + i, 6, RC(x, y, 42, 22, 'accent-soft', 'accent', { rx: 2 }) + TX(x + 21, y + 16, t, { s: 13 }));
    });
    return MINI(72, s, k);
  })();
  var t21honey = (function () { // 가짜 시스템으로 유인해 관찰
    var s = MAN(16, 40, 'bad') + RC(56, 14, 40, 36, 'c2-soft', 'c2', { rx: 3, dash: '3 2' }) + TX(76, 37, '가짜', { s: 13, b: 1 }) + SRV(112, 16) + TX(134, 66, '진짜', { s: 13, c: 'muted' }) +
      G('vza4-t-21y1', 6, '<circle cx="76" cy="32" r="24" style="fill:none;stroke:var(--c2);stroke-width:1.5;stroke-dasharray:3 3"/>' + TX(76, 72, '관찰', { s: 13, c: 'c2' }));
    return MINI(76, s + TOK('vza4-t-21y0', 6, DOTB), kfPath('vza4-t-21y0', [[28, 32], [58, 32]], 6, 34) + kfIn('vza4-t-21y1', 40));
  })();
  // --- 22차시 칸 장면 ---
  var t22auto = (function () { // 스캐너가 자동으로 훑음
    var s = RC(30, 4, 100, 56, 'paper', 'ink', { rx: 3 }), i;
    for (i = 0; i < 4; i++) s += PA('M40 ' + (16 + i * 12) + 'h' + (i % 2 ? 50 : 70), 'line', { sw: 2 });
    s += '<g style="' + AN('vza4-t-22a', 4, 'linear') + '">' + PA('M30 8H130', 'c1', { sw: 2.5 }) + '</g>';
    return MINI(66, s, '@keyframes vza4-t-22a{0%{transform:translateY(0)}50%{transform:translateY(46px)}100%{transform:translateY(0)}}');
  })();
  var t22check = (function () { // 체크리스트를 사람이 하나씩
    var s = RC(30, 4, 100, 60, 'paper', 'ink', { rx: 3 }), k = '';
    for (var i = 0; i < 3; i++) {
      s += RC(38, 12 + i * 18, 12, 12, 'paper', 'ink', { rx: 2 }) + PA('M58 ' + (18 + i * 18) + 'h60', 'line', { sw: 2 });
      k += kfIn('vza4-t-22c' + i, 15 + i * 18); s += G('vza4-t-22c' + i, 6, CK(45, 18 + i * 18));
    }
    return MINI(68, s, k);
  })();
  var t22pen = (function () { // 허락받고 실제처럼 뚫어 봄
    var s = MAN(16, 40, 'c1') + RC(108, 8, 48, 52, 'paper', 'ink', { rx: 3 }) + RC(104, 22, 8, 22, 'surface', 'ink', { rx: 1 }) + TX(132, 38, '대상', { s: 13 }) + TX(20, 66, '점검자', { s: 13, c: 'c1' });
    return MINI(72, s + TOK('vza4-t-22p', 6, DOTB), kfPath('vza4-t-22p', [[30, 34], [100, 20], [100, 34], [116, 34]], 6, 70));
  })();
  var t22static = (function () { // 실행 없이 코드를 읽음
    var s = RC(24, 4, 80, 56, 'paper', 'ink', { rx: 3 }), i;
    for (i = 0; i < 4; i++) s += PA('M32 ' + (16 + i * 12) + 'h' + (i % 2 ? 44 : 60), 'line', { sw: 2 });
    s += '<g style="' + AN('vza4-t-22s', 5) + '"><circle cx="112" cy="20" r="10" style="fill:none;stroke:var(--c2);stroke-width:2.5"/>' + PA('M119 27L130 38', 'c2', { sw: 3 }) + '</g>';
    return MINI(64, s, '@keyframes vza4-t-22s{0%{transform:translate(-60px,0)}50%{transform:translate(-30px,24px)}100%{transform:translate(0,0)}}');
  })();
  var t22dyn = (function () { // 실행하면서 입력을 넣어 봄
    var s = RC(40, 6, 80, 50, 'paper', 'ink', { rx: 3 }) + '<path d="M72 18L92 31L72 44Z" style="fill:var(--c3)"/>' + PA('M6 31H40M120 31H154', 'line', { sw: 1.2 });
    var k = kfPath('vza4-t-22d0', [[6, 31], [40, 31]], 4, 30) + kfPath('vza4-t-22d1', [[120, 31], [154, 31]], 50, 76);
    return MINI(64, s + TOK('vza4-t-22d0', 6, DOT) + TOK('vza4-t-22d1', 6, DOTO), k);
  })();
  function riskBox(x, y, w, h) { return RC(x, y, w, h, 'bad-soft', 'bad', { rx: 3 }) + TX(x + w / 2, y + h / 2 + 5, '위험', { s: 13, b: 1, c: 'bad' }); }
  var t22red = MINI(70, // 대책으로 위험을 줄임
    '<g class="vza4-gy" style="' + AN('vza4-t-22r', 6) + '">' + RC(58, 36, 44, 26, 'bad-soft', 'bad', { rx: 3 }) + '</g>' + TX(80, 54, '위험', { s: 13, b: 1, c: 'bad' }) +
    RC(112, 26, 44, 20, 'ok-soft', 'ok', { rx: 3 }) + TX(134, 41, '대책', { s: 13, b: 1 }),
    '@keyframes vza4-t-22r{0%,15%{transform:scaleY(2.15)}55%,100%{transform:scaleY(1)}}');
  var t22avoid = (function () { // 그 업무를 안 하고 돌아감
    var s = riskBox(58, 28, 44, 26) + PA('M10 41H54', 'line', { sw: 1.2, dash: '3 3' }) + PA('M10 41C30 41 30 10 80 10C130 10 130 41 150 41', 'ok', { sw: 1.5 });
    return MINI(62, s + TOK('vza4-t-22v', 6, DOT), kfPath('vza4-t-22v', [[10, 41], [30, 22], [80, 10], [130, 22], [150, 41]], 6, 70));
  })();
  var t22tr = (function () { // 위험을 보험사·외주에 넘김
    var s = MAN(16, 44, 'ink') + RC(112, 22, 44, 36, 'paper', 'c3', { rx: 3 }) + TX(134, 44, '보험', { s: 13, b: 1 }) + PA('M30 30H108', 'line', { sw: 1.2, dash: '3 3' });
    return MINI(66, s + '<g style="' + AN('vza4-t-22t', 6) + '">' + riskBox(114, 0, 40, 20) + '</g>', kfMove('vza4-t-22t', -88, 6, 10, 50));
  })();
  var t22acc = MINI(66, // 알고 그대로 감수
    MAN(30, 44, 'ink') + riskBox(76, 22, 44, 26) + G('vza4-t-22k', 6, CK(140, 36) + TX(80, 64, '감수', { s: 13, b: 1, c: 'c4' })),
    kfIn('vza4-t-22k', 35));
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
    S('접근 통제 정책 3가지', RW([
      B(K('DAC') + ' 임의적', t18dac + '기준: 사용자 <b>신원</b><br>결정: 데이터 소유자', 'c1'),
      B(K('MAC') + ' 강제적', t18mac + '기준: 주체·객체의 <b>보안 등급</b><br>결정: 시스템(관리자)', 'c2'),
      B(K('RBAC') + ' 역할 기반', t18rbac + '기준: 사용자의 <b>역할(직무)</b><br>결정: 중앙 관리자', 'c3')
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
    S('설계 원칙', RW([
      B('<b>다층 방어</b>', t19deep + 'Defense in Depth · 여러 겹 방어', 'c4'),
      B('최소 권한', t19least + '업무에 꼭 필요한 권한만', 'c4'),
      B('<b>DMZ</b>', t19dmz + '외부 공개 서버를 내부망과 떼어 둔 완충 구역', 'c4'),
      B('망 분리', t19sep + '업무망 ↔ 인터넷망<br>물리·논리적으로 나눔', 'c4'),
      B('<b>제로 트러스트</b>', t19zero + '내부라도 믿지 않고 항상 검증', 'c4')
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
    S('첫 글자로 구별: u · w · b', RW([
      B('<span class="vz4-big">u</span> ' + K('utmp'), t20u + '/var/run/utmp<br><b>현재</b> 로그인 중인 사용자<br>명령: who, w, users', 'c1'),
      B('<span class="vz4-big">w</span> ' + K('wtmp'), t20w + '/var/log/wtmp<br>로그인·로그아웃·재부팅 <b>이력</b><br>명령: last', 'c2'),
      B('<span class="vz4-big">b</span> ' + K('btmp'), t20b + '/var/log/btmp<br>로그인 <b>실패</b> 기록<br>명령: lastb', 'bad'),
      B(K('lastlog'), t20last + '사용자별 <b>마지막</b> 로그인 시각·장소<br>명령: lastlog', 'c3')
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
    S('경계 · 탐지 · 차단 (방화벽 → IDS → IPS)', RW([
      B(IH(ICO.shield, K('방화벽')), t21fw + '내·외부 네트워크 사이 접근 통제<br>패킷 필터링 · 애플리케이션 게이트웨이', 'c1'),
      B(K('IDS'), t21ids + '침입 <b>탐지</b>', 'c2'),
      B(K('IPS'), t21ips + '탐지 + <b>차단</b>', 'c3')
    ]) + RW([
      B('IDS 탐지 방식', t21how + '오용 탐지 = 시그니처<br>이상 탐지 = 통계적 평균과 비교', 'c2'),
      B('IDS 설치 위치', t21where + 'HIDS (호스트) · NIDS (네트워크)', 'c2')
    ])) +
    S('VPN · 공중망에서 가상 사설망', ST([
      L('3계층', '<b>IPSec</b>'),
      L('웹', '<b>SSL</b>'),
      L('2계층', '<b>PPTP · L2TP</b>')
    ])) +
    S('그 밖의 솔루션', RW([
      B('NAC', t21nac + '네트워크 접속 단말 인증·통제', 'c4'),
      B('ESM / SIEM', t21siem + '보안 장비 로그 통합 관리·분석', 'c4'),
      B('DLP', t21dlp + '내부 정보 유출 방지', 'c4'),
      B('WAF', t21waf + '웹 애플리케이션 방화벽<br>SQL 삽입, XSS 차단', 'c4'),
      B('UTM', t21utm + '방화벽 + IDS + IPS + VPN 등 통합', 'hl'),
      B('허니팟', t21honey + '침입자를 유인하는 가짜 시스템', 'c4')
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
    S('점검 방법', RW([
      B('자동 진단 도구', t22auto + '취약점 스캐너: Nessus, OpenVAS', 'c1'),
      B('수동 점검', t22check + '체크리스트', 'c1'),
      B('<b>모의 해킹</b>', t22pen + '침투 테스트', 'c1')
    ]) + VS(B('<b>정적 분석</b>', t22static + '소스코드를 실행 없이 검사', 'c2'), B('<b>동적 분석</b>', t22dyn + '실행하며 검사', 'c3'))) +
    S('번호 · 분류 · 점수', R(3, [
      B(K('CVE'), '공개된 취약점마다 고유 번호<br>예: CVE-2021-44228', 'c4'),
      B(K('CWE'), 'SW 보안약점 <b>유형</b> 분류 목록', 'c4'),
      B(K('CVSS'), '취약점 심각도 점수<br>0.0 ~ 10.0', 'c4')
    ]) + M([['0.0', 1], ['10.0', 100]])) +
    S('위험 공식', '<div class="vz-box hl"><div class="vz4-f">위험 = 자산 가치 × 위협 × 취약성</div></div>') +
    S('위험 대응 4가지', RW([
      B('<b>감소</b>', t22red + '대책 적용', 'c1'),
      B('<b>회피</b>', t22avoid + '그 업무를 안 함', 'c2'),
      B('<b>전가</b>', t22tr + '보험 · 외주', 'c3'),
      B('<b>수용</b>', t22acc + '그대로 감수', 'c4')
    ])) +
    T('보험 가입 = 위험 \'전가\'. 대책 비용 > 손실 → \'수용\'. CVE = 개별 취약점 번호, CWE = 약점 종류.'),
    true
  );
  // ========== 기출 개념 보강 (COVER_GUIDE.md · quiz-cover-s4.js 가 묻는 개념을 그림 정리 끝에 덧붙임) ==========
  function ADD(t, html) { if (V[t]) V[t] = V[t].replace(/<\/div>$/, html + '</div>'); }
  // LAN 토폴로지 4가지 (미니 그림, 움직임 없음)
  var cvTopo = function (kind) {
    var s = '', p;
    if (kind === 'bus') {
      s += PA('M14 40H146', 'accent', { sw: 3 }) + RC(6, 34, 8, 12, 'accent', 'accent', { rx: 1 }) + RC(146, 34, 8, 12, 'accent', 'accent', { rx: 1 });
      [34, 66, 98, 130].forEach(function (x) { s += PA('M' + x + ' 40V22', 'line') + NODE(x, 16, 6, 'ink'); });
    } else if (kind === 'ring') {
      s += '<circle cx="80" cy="34" r="24" style="fill:none;stroke:var(--accent);stroke-width:2.5"/>';
      p = [[80, 10], [104, 34], [80, 58], [56, 34]]; p.forEach(function (q) { s += NODE(q[0], q[1], 6, 'ink'); });
    } else if (kind === 'star') {
      p = [[40, 12], [120, 12], [40, 56], [120, 56]];
      p.forEach(function (q) { s += PA('M80 34L' + q[0] + ' ' + q[1], 'accent') + NODE(q[0], q[1], 6, 'ink'); });
      s += RC(68, 26, 24, 16, 'accent-soft', 'accent', { rx: 3 });
    } else {
      p = [[40, 12], [120, 12], [40, 56], [120, 56]];
      for (var i = 0; i < 4; i++) for (var j = i + 1; j < 4; j++) s += PA('M' + p[i][0] + ' ' + p[i][1] + 'L' + p[j][0] + ' ' + p[j][1], 'accent', { sw: 1.5 });
      p.forEach(function (q) { s += NODE(q[0], q[1], 6, 'ink'); });
    }
    return MINI(68, s);
  };
  ADD('클라우드 · 네트워크 신기술',
    S('LAN 토폴로지 (선 = 회선)', RW([
      B(K('버스형'), cvTopo('bus') + '공통 회선 1가닥에 모두 연결<br>양 끝 종단 장치(터미네이터)', 'c1'),
      B('링형', cvTopo('ring') + '이웃끼리 원형으로 연결', 'c2'),
      B('성형(스타형)', cvTopo('star') + '중앙 허브에 하나씩 연결', 'c3'),
      B('그물형(메시형)', cvTopo('mesh') + '노드끼리 여러 회선으로 서로 연결', 'c4')
    ])) +
    S('그 밖의 신기술 용어', RW([
      B('스마트 그리드', '정보통신기술로 전력망을 지능화<br>→ 에너지 효율 극대화', 'c1'),
      B('N-스크린', 'PC·TV·폰에서 같은 콘텐츠를<br>끊김 없이 이어 보기', 'c2'),
      B('Zing', '키오스크에 대면 10cm 이내<br>기가급 초고속 근접 무선', 'c3'),
      B('BaaS', '블록체인 개발·운영 환경을<br>클라우드로 빌려 씀', 'c4'),
      B('PaaS-TA', '국내 개방형 클라우드 플랫폼(PaaS)<br>인프라 제어·실행·개발·서비스·운영 환경', 'c1'),
      B('클라우드 HSM', '데이터센터의 <b>하드웨어</b> 보안 모듈이<br>암호 키 생성·저장 → 인증서를 들고 다닐 필요 X', 'c2')
    ]) + T('BaaS = 블록체인 서비스, PaaS-TA = 국내 개방형 PaaS. 클라우드 HSM 은 소프트웨어만으로 구현된 것이 아니다.'))
  );
  ADD('네트워크 장비 · L2~L7 스위치',
    S('IEEE 802.11 무선 LAN 표준', P(['<b>802.11a</b> 5GHz', '<b>802.11b</b> 2.4GHz · 11Mbps', '<b>802.11g</b> 2.4GHz · 54Mbps', '<b>' + K('802.11e') + '</b> QoS 강화(MAC)', '<b>802.11i</b> 보안 강화', '<b>802.11n</b> MIMO']) +
      T('e = QoS(우선순위), i = 보안. 서로 다른 네트워크 대역끼리 잇는 장비 = 라우터.'))
  );
  ADD('데이터 · 소프트웨어 신기술',
    S('분석 · 수집 기법', RW([
      B(K('데이터 마이닝'), '대량 데이터 속 변수 사이<br>숨은 상관관계·패턴 찾기<br>(예: 기저귀 ↔ 맥주)', 'c1'),
      B('스크래피(Scrapy)', '파이썬 기반 웹 크롤링 프레임워크', 'c2'),
      B('타조(Tajo)', '하둡 기반 SQL 분석 엔진', 'c3')
    ])) +
    S('SOA 애플리케이션 계층 (위 → 아래)', ST([
      L('표현층', '사용자 화면'), L('프로세스층', '업무 흐름 조립', true), L('서비스층', '재사용 서비스'), L('비즈니스층', '업무 규칙'), L('영속층', '데이터 저장')
    ]) + T('"제어 클래스층"은 SOA 계층이 아니다 (경계·제어·엔티티는 UML 분석 클래스).'))
  );
  ADD('서버 장비 운영 · Secure OS',
    T('Secure OS 기능 = 식별·인증 · DAC · MAC · 객체 재사용 보호 · 완전한 중재 · 신뢰 경로 · 감사. 고가용성(HA)은 Secure OS 기능이 아니다.') +
    T('SDDC = 모든 자원을 소프트웨어로 정의·가상화 → 특정 하드웨어에 종속되지 않음.')
  );
  ADD('저장 · 가용성 · 백업',
    S('스토리지 · 고가용성 솔루션', RW([
      B(K('SDS'), 'Software Defined Storage<br>여러 디스크를 SW로 가상화해 나눠 줌', 'c1'),
      B('HACMP', 'IBM AIX 고가용성 클러스터<br>한 서버 장애 → 다른 서버가 이어받음', 'c2')
    ]))
  );
  ADD('DB 기술 트렌드 · NoSQL',
    S('OLAP 연산 (다차원 분석)', P(['<b>롤업</b> 요약(위로)', '<b>드릴다운</b> 상세(아래로)', '<b>슬라이싱</b> 한 단면', '<b>다이싱</b> 작은 큐브', '<b>피벗</b> 축 바꾸기']) +
      T('Translate 같은 이름은 OLAP 연산이 아니다.'))
  );
  ADD('입력 검증 · 보안기능 약점',
    T('자원 삽입 = 입력값으로 파일 경로·포트 같은 자원 이름을 조작해 엉뚱한 자원에 접근 (과부하 공격 아님).') +
    T('SQL 삽입 기법은 DBMS 마다 다르다 (문법·주석 기호·오류 메시지가 다름).')
  );
  ADD('정보보안 3요소',
    T('3요소 = 기밀성 · 무결성 · 가용성. "휘발성"은 보안 요소가 아니다. 로그인 때 신원 확인 = Authentication.')
  );
  ADD('암호화 알고리즘',
    S('방향 정리', F([B('평문', '원래 메시지'), B('암호화', '평문 → 암호문'), B('암호문', '읽을 수 없음'), B('복호화', '암호문 → 평문', 'hl')]) +
      T('공개키로 잠근 것은 짝인 개인키로만 연다. 해시는 키 생성용이 아니다. 스트림 암호는 대칭키 + 키 흐름 XOR (해시 X). 대칭키 약점 = 비밀키 전달(키 교환) 필요.'))
  );
  ADD('서비스 거부(DoS) 공격',
    S('ping 을 쓰는 두 공격', RW([
      B('Ping Flood', '정상 크기 ICMP Echo 를<br>쉬지 않고 대량 전송 → 응답하다 자원 고갈', 'c1'),
      B('Ping of Death', '허용 크기 넘는 큰 ICMP 패킷<br>→ 조각 재조합 부담', 'c2')
    ]) + T('Smurf = 브로드캐스트 주소로 보냄 (멀티캐스트 아님).'))
  );
  ADD('네트워크 · 웹 공격',
    S('그 밖의 공격', RW([
      B('Switch Jamming', '위조 MAC 을 계속 흘려 MAC 테이블을 넘침<br>→ 스위치가 더미 허브처럼 모든 포트로', 'c1'),
      B('세션 하이재킹 탐지', '비동기화 상태 · ACK Storm<br>패킷 유실·재전송 증가 · 예상 못한 접속 리셋', 'c2')
    ])) +
    S('블루투스 공격 4가지', R(2, [
      B('블루프린팅', '공격할 장치 <b>검색</b>', 'c3'), B('블루재킹', '명함처럼 익명 메시지(스팸) 뿌리기', 'c3'),
      B('블루스나프', 'OPP 로 장치 <b>파일</b> 접근', 'c3'), B('블루버그', '취약한 연결 관리 악용 → 원격 조종', 'c3')
    ]))
  );
  ADD('악성코드 · 사회공학',
    S('찾기 · 속이기', RW([
      B('백도어 탐지', '무결성 검사 · 로그 분석 · SetUID 파일 검사<br><b>열린</b> 포트·실행 중 프로세스 확인', 'c1'),
      B('Evil Twin', '진짜처럼 꾸민 가짜<br>SNS 지인·유명인 사칭 · 같은 이름 가짜 AP', 'c2')
    ]) + T('백도어는 통신하려고 포트를 연다 → "닫힌 포트 확인"으로는 못 찾는다.'))
  );
  ADD('서버 인증 · 서버 접근통제',
    S('인증 유형 4가지', R(2, [
      B('지식', '아는 것 · 비밀번호, PIN', 'c1'), B('소유', '가진 것 · 토큰, 스마트카드, OTP', 'c2'),
      B('존재(생체)', '그 자신 · 지문, 홍채, 얼굴', 'c3'), B('행위', '하는 것 · 서명, 음성, 움직임', 'c4')
    ]) + T('존재 = 몸의 특징. 잠금 패턴·QR 은 존재 기반이 아니다.'))
  );
  ADD('접근 통제',
    S('네트워크·시스템 접근 제어 기본', RW([
      B('IP · 서비스 포트', '가장 기본 수단<br>장비는 ACL(접근 제어 목록)로 차단', 'c1'),
      B('XDMCP', 'X 윈도 화면 원격 로그인 프로토콜<br>(DB 접근 통제 도구 아님)', 'c2')
    ]) + T('접근 통제 정책 = DAC · MAC · RBAC 세 가지뿐. "데이터 전환 접근 통제"는 없다.'))
  );
  // 스크린드 서브넷: 외부 라우터 · DMZ(배스천) · 내부 라우터
  var cvScr = (function () {
    var s = TX(30, 20, '인터넷', { s: 13, c: 'muted' }) + TX(302, 20, '내부망', { s: 13, c: 'muted' });
    s += RC(4, 30, 52, 30, 'paper', 'line') + RC(276, 30, 52, 30, 'paper', 'line');
    s += RC(110, 6, 112, 78, 'accent-soft', 'accent', { dash: '5 4' }) + TX(166, 24, 'DMZ', { s: 14, b: 1, c: 'accent' }) + SRV(144, 40);
    s += RC(70, 34, 28, 22, 'surface', 'ink') + RC(234, 34, 28, 22, 'surface', 'ink');
    s += PA('M56 45H70M98 45H110M222 45H234M262 45H276', 'ink');
    s += TX(84, 74, '외부', { s: 13 }) + TX(248, 74, '내부', { s: 13 }) + TX(166, 100, '라우터 두 겹 사이 서브넷', { s: 13, c: 'muted' });
    return SV(332, 106, s, 380);
  })();
  ADD('보안 솔루션',
    S('방화벽 구축 형태', cvScr + R(3, [
      B(K('스크린드 서브넷'), '외부·내부 라우터 사이 DMZ<br>가장 안전', 'hl'),
      B('스크린드 호스트', '라우터 1개 + 배스천 호스트', 'c2'),
      B('듀얼 홈드', '랜카드 2개 호스트가 내·외부 분리', 'c3')
    ])) +
    S('IPSec (3계층 VPN)', R(2, [
      B('AH', '발신지 인증 · 무결성<br>(암호화 X)', 'c1'),
      B('ESP', '인증 · 무결성 + 암호화(기밀성)', 'c2')
    ]) + P(['전송 모드 · 데이터만 보호', '터널 모드 · IP 패킷 전체를 감쌈']) +
      T('IPSec 은 "일방향 암호화만"이 아니다 — ESP 는 대칭키로 암호화하고 받는 쪽이 복호화한다.')) +
    S('검사 · 점검 도구', RW([
      B(K('DPI'), 'Deep Packet Inspection<br>패킷 내용까지 OSI 전 계층 분석', 'c1'),
      B('tripwire', '파일 해시 기준값과 비교<br>→ 백도어·설정 변경 탐지(무결성)', 'c2')
    ]))
  );
  ADD('취약점 분석 · 위험 관리',
    S('도구 · 관리 · 영역', RW([
      B('nmap', '열린 포트·서비스 스캐너', 'c1'),
      B('취약점 관리', '무결성 검사 · 보안 설정·패치<br>불필요 서비스·악성 프로그램 제거<br><b>실행 중</b> 프로세스·<b>열린</b> 포트 확인', 'c2'),
      B('물리적 vs 기술적', '물리: 천재지변·하드웨어 파손·출입 통제<br>기술: 방화벽 설정·프로세스 권한·OS 접근 제한', 'c3')
    ]))
  );
})();
