(function () {
  window.CardVisual = window.CardVisual || {};
  var V = window.CardVisual;

  /* ---- 조립 도우미 (결과는 HTML 문자열) ---- */
  function k(t) { return '<span class="k">' + t + '</span>'; }
  function box(h, d, c, n) {
    var ds = '';
    if (d) { (Array.isArray(d) ? d : [d]).forEach(function (x) { ds += '<div class="vz-d">' + x + '</div>'; }); }
    return '<div class="vz-box' + (c ? ' ' + c : '') + '">' + (n != null ? '<span class="vz-n">' + n + '</span>' : '') +
      '<div class="vz-h">' + h + '</div>' + ds + '</div>';
  }
  function sec(cap, inner) { return '<div class="vz-sec">' + (cap ? '<div class="vz-cap">' + cap + '</div>' : '') + inner + '</div>'; }
  function row(c, items) { return '<div class="vz-row ' + c + '">' + items.join('') + '</div>'; }
  function pills(arr) { return '<div class="vz-pills">' + arr.map(function (p) { return '<span class="vz-pill">' + p + '</span>'; }).join('') + '</div>'; }
  function npills(arr) { return pills(arr.map(function (p, i) { return '<b>' + (i + 1) + '</b>' + p; })); }
  function trap(t) { return '<div class="vz-trap"><span>' + t + '</span></div>'; }
  function vs(a, b, x) { return '<div class="vz-vs">' + a + '<div class="vz-x">' + (x || 'vs') + '</div>' + b + '</div>'; }
  function arr(t) { return '<span class="vz-arr">' + (t || '→') + '</span>'; }
  /* 흐름: items = [[h,d,c],...] 또는 문자열. numbered 면 번호 배지 */
  function flow(items, numbered) {
    var out = items.map(function (it, i) {
      if (typeof it === 'string') it = [it];
      return box(it[0], it[1], it[2], numbered ? i + 1 : null);
    });
    return fl('<div class="vz-flow"' + (numbered ? ' style="row-gap:14px;padding-top:6px"' : '') + '>' + out.join(arr()) + '</div>');
  }
  /* 흐름 움직임: 강조(테두리 빛)가 단계를 차례로 따라감. 바깥 흐름 상자의 바로 아래 .vz-box 에 순번(--i)을 붙인다 */
  function fl(html) {
    var n = 0;
    html = html.replace(/<div class="vz-box/g, function (m) { return '<div style="--i:' + (n++) + '" class="vz-box'; });
    return html.replace('<div class="vz-flow"', '<div class="vz-flow vza1b-anim vza1b-w' + n + '"');
  }
  var FLOWCSS = (function () {
    var s = '';
    for (var n = 2; n <= 8; n++) {
      var st = Math.min(2, 7 / n), P = Math.round(n * st * 10) / 10, a = 100 / n;
      s += '.vza1b-w' + n + ' > .vz-box{animation:vza1b-h' + n + ' ' + P + 's infinite;animation-delay:calc((var(--i, 0) - ' + n + ') * ' + (Math.round(st * 100) / 100) + 's)}' +
        '@keyframes vza1b-h' + n + '{0%,' + (Math.round(a * 8.5) / 10) + '%{box-shadow:0 0 0 2.5px var(--accent);transform:translateY(-2px)}' + (Math.round(a * 10) / 10) + '%,100%{box-shadow:none;transform:none}}';
    }
    s += '.vza1b-mt i{animation:vza1b-grow 7s ease-out infinite both}';
    for (var j = 2; j <= 6; j++) s += '.vza1b-mt i:nth-of-type(' + j + '){animation-delay:' + ((j - 1) * .35) + 's}';
    s += '@keyframes vza1b-grow{0%{width:0}25%,100%{width:var(--w,50%)}}';
    return s + '@media (prefers-reduced-motion:reduce){ .vza1b-anim, .vza1b-anim * { animation:none !important } }';
  })();
  function vz() { return '<div class="vz"><style>' + FLOWCSS + '</style>' + Array.prototype.slice.call(arguments).join('') + '</div>'; }

  /* ---- 움직이는 그림(인라인 SVG) 도우미. 클래스·키프레임 접두사 vza1b- (ANIMVIS_GUIDE.md) ---- */
  function r1(x) { return Math.round(x * 10) / 10; }
  var BASE = '.vza1b-anim text{font-size:14px;fill:var(--ink)}' +
    '.vza1b-anim .vza1b-s{font-size:13px}' +
    '.vza1b-anim .vza1b-m{font-size:13px;fill:var(--muted)}' +
    '.vza1b-anim .vza1b-b{font-weight:700}' +
    '.vza1b-anim .vza1b-c{fill:currentColor}' +
    '.vza1b-anim .vza1b-on{fill:var(--on-c)}' +
    '.vza1b-anim .vza1b-r{fill:var(--paper)}' +
    /* 공통 움직임: mv 직선 이동(--dx,--dy) / mv2 아래로 갔다가 위로(--dy1 → --dx,--dy) / wp 두 꺾임(--ax,--ay → --bx) / bl 깜빡 / sp 회전 / ap 차례로 나타남 / fw 점선 흐름 */
    '.vza1b-anim .vza1b-mv{opacity:0;animation:vza1b-mv var(--t,3s) linear infinite;animation-delay:var(--dl,0s)}' +
    '@keyframes vza1b-mv{0%{opacity:0;transform:translate(0,0)}10%{opacity:1;transform:translate(0,0)}60%{opacity:1;transform:translate(var(--dx,0),var(--dy,0))}70%,100%{opacity:0;transform:translate(var(--dx,0),var(--dy,0))}}' +
    '.vza1b-anim .vza1b-mv2{opacity:0;animation:vza1b-mv2 var(--t,4s) linear infinite;animation-delay:var(--dl,0s)}' +
    '@keyframes vza1b-mv2{0%{opacity:0;transform:translate(0,0)}6%{opacity:1;transform:translate(0,0)}30%,45%{transform:translate(0,var(--dy1,0))}80%{opacity:1;transform:translate(var(--dx,0),var(--dy,0))}88%,100%{opacity:0;transform:translate(var(--dx,0),var(--dy,0))}}' +
    '.vza1b-anim .vza1b-wp{opacity:0;animation:vza1b-wp var(--t,6s) linear infinite;animation-delay:var(--dl,0s)}' +
    '@keyframes vza1b-wp{0%{opacity:0;transform:translate(0,0)}5%{opacity:1;transform:translate(0,0)}25%{transform:translate(var(--ax,0),var(--ay,0))}45%{opacity:1;transform:translate(var(--bx,0),0)}50%,100%{opacity:0;transform:translate(var(--bx,0),0)}}' +
    '.vza1b-anim .vza1b-bl{animation:vza1b-bl 2.4s ease-in-out infinite}@keyframes vza1b-bl{0%,100%{opacity:1}50%{opacity:.3}}' +
    '.vza1b-anim .vza1b-sp{animation:vza1b-sp var(--t,6s) linear infinite}@keyframes vza1b-sp{from{transform:rotate(0)}to{transform:rotate(360deg)}}' +
    '.vza1b-anim .vza1b-ap{animation:vza1b-ap var(--t,5s) infinite both;animation-delay:var(--dl,0s)}@keyframes vza1b-ap{0%{opacity:0}12%,88%{opacity:1}100%{opacity:0}}' +
    '.vza1b-anim .vza1b-fw{stroke-dasharray:4 4;animation:vza1b-fw 1s linear infinite}@keyframes vza1b-fw{to{stroke-dashoffset:-8}}' +
    '@media (prefers-reduced-motion:reduce){ .vza1b-anim, .vza1b-anim * { animation:none !important } }';
  function pic(id, vb, maxw, label, css, body) {
    /* theme.css 가 .vz-svg 최대 폭을 !important 로 고정하므로 바깥 div 로 폭을 줄인다 */
    return '<style>' + BASE + css + '</style><div style="max-width:' + maxw + 'px;width:100%;margin:0 auto"><svg class="vz-svg vza1b-anim vza1b-' + id + '" viewBox="0 0 ' + vb +
      '" role="img" aria-label="' + label + '">' + body + '</svg></div>';
  }
  /* 글자: an = 's'(왼쪽 기준) / 'e'(오른쪽 기준) / 기본 가운데 */
  function T(x, y, s, cls, an) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (an === 's' ? 'start' : an === 'e' ? 'end' : 'middle') + '"' +
      (cls ? ' class="' + cls + '"' : '') + '>' + s + '</text>';
  }
  function R(x, y, w, h, at) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" ' + (at || '') + '/>'; }
  /* 화살표: 선 + 삼각형 머리 */
  function A(x1, y1, x2, y2, col) {
    col = col || 'currentColor';
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L,
      hx = x2 - ux * 9, hy = y2 - uy * 9, px = -uy * 5, py = ux * 5;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + r1(hx) + '" y2="' + r1(hy) + '" stroke="' + col + '" stroke-width="2"/>' +
      '<polygon points="' + x2 + ',' + y2 + ' ' + r1(hx + px) + ',' + r1(hy + py) + ' ' + r1(hx - px) + ',' + r1(hy - py) + '" fill="' + col + '"/>';
  }
  function G(i, inner) { return '<g class="vza1b-g" style="--i:' + i + '">' + inner + '</g>'; }
  /* 선을 따라 흐르는 데이터 점 (멈추면 보이지 않음 → 그림은 그대로 완성) */
  function D(cx, cy, i, dx, dy) {
    return '<circle class="vza1b-d" cx="' + cx + '" cy="' + cy + '" r="5" fill="var(--accent)" style="--i:' + i + ';--dx:' + dx + 'px;--dy:' + dy + 'px"/>';
  }
  function cyl(x, y, w, h, fill, stroke) {
    var rx = w / 2, ry = 10;
    return '<path d="M' + x + ' ' + (y + ry) + 'V' + (y + h - ry) + 'A' + rx + ' ' + ry + ' 0 0 0 ' + (x + w) + ' ' + (y + h - ry) + 'V' + (y + ry) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/><ellipse cx="' + (x + rx) + '" cy="' + (y + ry) + '" rx="' + rx + '" ry="' + ry +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
  }
  /* 강조가 단계(--i)를 차례로 옮겨 가는 n칸 주기. 음수 지연이라 시작 전 깜빡임 없음 */
  function slots(id, n, st) {
    var a = 100 / n, P = r1(n * st), sc = '.vza1b-' + id,
      dl = 'animation-delay:calc((var(--i, 0) - ' + n + ') * ' + st + 's)';
    return sc + ' .vza1b-g{color:var(--ink);animation:vza1b-g' + n + ' ' + P + 's infinite;' + dl + '}' +
      sc + ' .vza1b-g .vza1b-r{animation:vza1b-r' + n + ' ' + P + 's infinite;' + dl + '}' +
      sc + ' .vza1b-d{opacity:0;animation:vza1b-d' + n + ' ' + P + 's linear infinite;' + dl + '}' +
      sc + ' .vza1b-p{transform-box:fill-box;transform-origin:center;animation:vza1b-p' + n + ' ' + P + 's infinite;' + dl + '}' +
      '@keyframes vza1b-g' + n + '{0%,' + r1(a * .9) + '%{color:var(--accent)}' + r1(a) + '%,100%{color:var(--ink)}}' +
      '@keyframes vza1b-r' + n + '{0%,' + r1(a * .9) + '%{fill:var(--accent-soft)}' + r1(a) + '%,100%{fill:var(--paper)}}' +
      '@keyframes vza1b-d' + n + '{0%{opacity:0;transform:translate(0,0)}' + r1(a * .08) + '%{opacity:1;transform:translate(0,0)}' +
      r1(a * .75) + '%{opacity:1;transform:translate(var(--dx,0),var(--dy,0))}' + r1(a * .9) + '%,100%{opacity:0;transform:translate(var(--dx,0),var(--dy,0))}}' +
      '@keyframes vza1b-p' + n + '{0%{transform:scale(1)}' + r1(a * .3) + '%{transform:scale(1.35)}' + r1(a * .7) + '%,100%{transform:scale(1)}}';
  }
  function cap(html) { return '<div style="font-size:.8125rem;color:var(--muted);line-height:1.55">' + html + '</div>'; }

  /* DRM: 제공자 → 패키저 → 분배자 → 사용자(DRM 컨트롤러), 클리어링 하우스 ↔ 컨트롤러. 자물쇠 상자 = 보안 컨테이너 */
  function pkg() {
    return '<rect x="-10" y="-6" width="20" height="14" rx="2" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/>' +
      '<path d="M-5 -6V-10A5 5 0 0 1 5 -10V-6" fill="none" stroke="var(--c4)" stroke-width="2"/>';
  }
  function drmFig() {
    var bx = 'class="vza1b-r" stroke="currentColor" stroke-width="2"';
    return pic('drm', '360 230', 460, '콘텐츠 제공자에서 패키저, 분배자를 거쳐 사용자에게 보안 컨테이너로 전달되고, 클리어링 하우스가 DRM 컨트롤러에 라이선스와 키를 줌',
      slots('drm', 5, 1.4) +
      '.vza1b-drm .vza1b-pk{opacity:0;animation:vza1b-pk 7s linear infinite}' +
      '@keyframes vza1b-pk{0%{opacity:0;transform:translate(0,0)}4%,16%{opacity:1;transform:translate(0,0)}36%{transform:translate(126px,0)}' +
      '56%{transform:translate(252px,0)}76%{opacity:1;transform:translate(252px,46px)}84%,100%{opacity:0;transform:translate(252px,46px)}}',
      G(0, R(4, 14, 100, 50, bx) + T(54, 36, '콘텐츠 제공자', 'vza1b-c vza1b-b') + T(54, 55, '저작권자', 'vza1b-m')) +
      G(1, A(104, 39, 128, 39) + R(130, 14, 100, 50, bx) + T(180, 36, '패키저', 'vza1b-c vza1b-b') + T(180, 55, '+ 메타데이터', 'vza1b-m')) +
      G(2, A(230, 39, 254, 39) + R(256, 14, 100, 50, bx) + T(306, 36, '콘텐츠 분배자', 'vza1b-c vza1b-b') + T(306, 55, '유통 · 쇼핑몰', 'vza1b-m')) +
      '<g transform="translate(18,114)">' + pkg() + '</g>' + T(34, 119, '= 보안 컨테이너 (원본 안전 유통)', 'vza1b-s', 's') +
      G(3, A(306, 64, 306, 138) + R(214, 140, 142, 84, bx) + T(285, 159, '사용자', 'vza1b-c vza1b-b') +
        R(226, 168, 118, 46, 'fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"') + T(285, 188, 'DRM 컨트롤러', 'vza1b-b') + T(285, 206, '이용 권한 통제', 'vza1b-m')) +
      G(4, R(4, 150, 128, 62, bx) + T(68, 176, '클리어링 하우스', 'vza1b-c vza1b-b') + T(68, 196, '라이선스·키 관리', 'vza1b-m') +
        A(136, 184, 210, 184) + A(210, 184, 136, 184) + T(173, 176, '라이선스·키', 'vza1b-c vza1b-s') + D(142, 184, 4, 62, 0)) +
      '<g transform="translate(54,86)"><g class="vza1b-pk">' + pkg() + '</g></g>');
  }

  /* ISO/IEC 25000: 세 표준 블록이 위에서 내려와 한 상자로 합쳐짐 */
  function isoFig() {
    function blk(x, col, l, d) {
      return '<g class="vza1b-dp" style="animation-delay:' + d + 's">' + R(x, 84, 104, 60, 'fill="var(--paper)" stroke="var(--' + col + ')" stroke-width="2"') +
        T(x + 52, 102, l[0], 'vza1b-b') + T(x + 52, 120, l[1], 'vza1b-m') + (l[2] ? T(x + 52, 136, l[2], 'vza1b-m') : '') + '</g>';
    }
    return pic('iso', '360 158', 460, 'ISO/IEC 9126, 14598, 12119 세 표준이 ISO/IEC 25000 SQuaRE 하나로 통합됨',
      '.vza1b-iso .vza1b-dp{animation:vza1b-drop 7s ease-out infinite both}' +
      '@keyframes vza1b-drop{0%{opacity:0;transform:translateY(-56px)}12%,86%{opacity:1;transform:translateY(0)}95%,100%{opacity:0;transform:translateY(0)}}' +
      '.vza1b-iso .vza1b-tt{animation:vza1b-tt 7s infinite both}@keyframes vza1b-tt{0%,30%{opacity:.25}40%,90%{opacity:1}100%{opacity:.25}}',
      R(4, 50, 352, 102, 'fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"') +
      T(180, 72, 'ISO/IEC 25000 (SQuaRE) = 통합', 'vza1b-b vza1b-tt') +
      blk(12, 'c1', ['9126', '품질 특성'], 0) + T(122, 120, '+', 'vza1b-b') +
      blk(128, 'c2', ['14598', '품질 평가', '절차'], .7) + T(238, 120, '+', 'vza1b-b') +
      blk(244, 'c3', ['12119', '패키지 SW 품질', '요구사항·테스트'], 1.4));
  }

  /* 테스트 오라클: 입력 8개 중 어디에 기대 결과가 있나 */
  function orcFig() {
    function dot(x, y, t) {
      if (t === 's') return '<circle class="vza1b-p" cx="' + x + '" cy="' + y + '" r="8" fill="var(--ok)"/>';
      if (t === 'e') return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="3 2"/>';
      if (t === 'c') return '<circle class="vza1b-p" cx="' + x + '" cy="' + y + '" r="8" fill="var(--c2)"/>';
      return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5"/>';
    }
    function orow(i, l1, l2, pat) {
      var yc = 30 + 50 * i, s = R(4, yc - 22, 352, 44, 'class="vza1b-r" stroke="var(--line)"') +
        T(14, yc - 2, l1, 'vza1b-c vza1b-b', 's') + T(14, yc + 16, l2, 'vza1b-m', 's');
      if (pat) pat.split('').forEach(function (t, k) { s += dot(136 + 30 * k, yc, t); });
      else {
        s += T(124, yc + 5, '전', 'vza1b-s', 's') + dot(154, yc, 'c') + dot(176, yc, 'c') + dot(198, yc, 'c') +
          T(222, yc + 5, '=', 'vza1b-b') + T(240, yc + 5, '후', 'vza1b-s', 's') + dot(270, yc, 'c') + dot(292, yc, 'c') + dot(314, yc, 'c');
      }
      return G(i, s);
    }
    return pic('orc', '360 242', 460, '참 오라클은 모든 입력, 샘플링 오라클은 몇 개 입력, 추정 오라클은 샘플링과 추정, 일관성 검사 오라클은 변경 전후 비교',
      slots('orc', 4, 1.6),
      orow(0, '참', '모든 입력', 'ssssssss') + orow(1, '샘플링', '몇 개만', 'hhshhshh') +
      orow(2, '추정(휴리스틱)', '샘플링 + 추정', 'eeseesee') + orow(3, '일관성 검사', '변경 전후 비교', '') +
      '<circle cx="14" cy="228" r="6" fill="var(--ok)"/>' + T(26, 233, '기대 결과 있음', 'vza1b-m', 's') +
      '<circle cx="134" cy="228" r="6" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5"/>' + T(146, 233, '없음', 'vza1b-m', 's') +
      '<circle cx="190" cy="228" r="6" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="3 2"/>' + T(202, 233, '추정', 'vza1b-m', 's'));
  }

  /* V-모델: 짝(개발 단계 ↔ 테스트)이 단위부터 인수까지 차례로 켜짐 */
  function vmFig() {
    function vb(x, y, t) { return R(x, y, 86, 34, 'class="vza1b-r" stroke="currentColor" stroke-width="2"') + T(x + 43, y + 22, t, 'vza1b-c vza1b-b'); }
    function dash(x1, x2, y) { return '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>'; }
    function badge(x, y, n) { return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="var(--accent)"/>' + T(x, y + 4.5, n, 'vza1b-on vza1b-s vza1b-b'); }
    var mu = 'var(--muted)';
    return pic('vm', '360 230', 460, 'V-모델: 요구분석과 인수, 분석과 시스템, 설계와 통합, 구현과 단위 테스트가 짝. 테스트는 단위, 통합, 시스템, 인수 순서',
      slots('vm', 4, 1.6),
      A(51, 48, 70, 64, mu) + A(77, 98, 96, 114, mu) + A(103, 148, 122, 164, mu) +
      A(240, 164, 258, 148, mu) + A(266, 114, 284, 98, mu) + A(292, 64, 310, 48, mu) +
      G(0, dash(172, 188, 181) + vb(86, 164, '구현') + vb(188, 164, '단위') + badge(188, 164, 1)) +
      G(1, dash(146, 214, 131) + vb(60, 114, '설계') + vb(214, 114, '통합') + badge(214, 114, 2)) +
      G(2, dash(120, 240, 81) + vb(34, 64, '분석') + vb(240, 64, '시스템') + badge(240, 64, 3)) +
      G(3, dash(94, 266, 31) + vb(8, 14, '요구분석') + vb(266, 14, '인수') + badge(266, 14, 4)) +
      T(14, 222, '개발 ↓', 'vza1b-m', 's') + T(346, 222, '테스트 ↑ (번호 = 순서)', 'vza1b-m', 'e'));
  }

  /* 해시 충돌 해결: 새 키 K 가 이미 찬 2번 주소에 부딪힌 뒤 가는 곳 */
  function hsFig() {
    function cell(k, Y, t, kind) {
      var at = kind === 'o' ? 'fill="var(--c2-soft)" stroke="var(--c2)"' : kind === 'n' ? 'fill="var(--accent-soft)" stroke="var(--accent)"' : 'fill="var(--paper)" stroke="var(--line)"';
      return '<rect x="' + (110 + 30 * k) + '" y="' + (Y + 14) + '" width="30" height="28" rx="3" ' + at + ' stroke-width="1.5"/>' +
        (t ? T(125 + 30 * k, Y + 33, t, kind === 'n' ? 'vza1b-b' : '') : '');
    }
    function cells(Y, fill) { var s = ''; for (var k = 0; k < 8; k++) s += cell(k, Y, fill[k] ? fill[k][0] : '', fill[k] ? fill[k][1] : ''); return s; }
    function arc(k1, k2, Y, lab) {
      var c1 = 125 + 30 * k1, c2 = 125 + 30 * k2, h = 10 + 4 * (k2 - k1), b = Y + 12;
      return '<path d="M' + c1 + ' ' + b + 'Q' + ((c1 + c2) / 2) + ' ' + (b - h) + ' ' + c2 + ' ' + b + '" fill="none" stroke="var(--muted)" stroke-width="1.5"/>' +
        T((c1 + c2) / 2, b - h / 2 - 4, lab, 'vza1b-m');
    }
    function tok(i, Y, x1, x2, y2) {
      return '<g class="vza1b-tk" style="--i:' + i + ';--x1:' + x1 + 'px;--x2:' + x2 + 'px;--y2:' + y2 + 'px"><circle cx="185" cy="' + (Y + 28) + '" r="11" fill="var(--accent)"/>' +
        T(185, Y + 33, 'K', 'vza1b-on vza1b-b') + '</g>';
    }
    function lab(i, Y, a, b) { return G(i, T(8, Y + 26, a, 'vza1b-c vza1b-b', 's') + T(8, Y + 44, b, 'vza1b-m', 's')); }
    var idx = '';
    for (var k = 0; k < 8; k++) idx += T(125 + 30 * k, 16, String(k), 'vza1b-m');
    return pic('hs', '360 268', 460, '선형 탐사는 다음 빈칸으로 1칸씩, 이차 탐사는 1제곱, 2제곱 칸씩 건너뛰고, 체이닝은 같은 주소에 연결 리스트로 붙임',
      slots('hs', 3, 2.4) +
      '.vza1b-hs .vza1b-tk{opacity:0;animation:vza1b-tk 7.2s infinite;animation-delay:calc((var(--i) - 3) * 2.4s)}' +
      '@keyframes vza1b-tk{0%{opacity:0;transform:translate(0,-28px)}3%{opacity:1;transform:translate(0,-28px)}9%{transform:translate(0,0)}' +
      '17%{transform:translate(var(--x1),0)}25%{transform:translate(var(--x2),var(--y2))}30%{opacity:1;transform:translate(var(--x2),var(--y2))}' +
      '33%,100%{opacity:0;transform:translate(var(--x2),var(--y2))}}',
      idx +
      lab(0, 30, '선형 탐사', '+1칸씩') + cells(30, { 2: ['A', 'o'], 3: ['B', 'o'], 4: ['K', 'n'] }) + arc(2, 3, 30, '+1') + arc(3, 4, 30, '+1') +
      lab(1, 102, '이차 탐사', '+1², 2², 3²') + cells(102, { 2: ['A', 'o'], 3: ['B', 'o'], 6: ['K', 'n'] }) + arc(2, 3, 102, '1²') + arc(2, 6, 102, '2²') +
      lab(2, 174, '체이닝', '연결 리스트') + cells(174, { 2: ['A', 'o'] }) + A(185, 216, 185, 236, 'var(--muted)') +
      '<rect x="170" y="236" width="30" height="26" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>' + T(185, 254, 'K', 'vza1b-b') +
      T(208, 254, '같은 주소에 줄줄이', 'vza1b-m', 's') +
      tok(0, 30, 30, 60, 0) + tok(1, 102, 30, 120, 0) + tok(2, 174, 0, 0, 47));
  }

  /* Big-O: 입력 n 이 커질 때 작업량이 늘어나는 곡선이 작은 것부터 차례로 그려짐 */
  function boFig() {
    var L2 = function (n) { return Math.log(n) / Math.LN2; };
    var C = [
      ['O(1)', function () { return 1; }, 0, 'ok', 284, 214, 's'],
      ['O(log n)', function (n) { return L2(n); }, 1, 'c1', 284, 196, 's'],
      ['O(n)', function (n) { return n; }, 0, 'c2', 284, 150, 's'],
      ['O(n log n)', function (n) { return n * L2(n); }, 1, 'c3', 244, 20, 's'],
      ['O(n²)', function (n) { return n * n; }, 0, 'c4', 146, 20, 's'],
      ['O(2ⁿ)', function (n) { return Math.pow(2, n); }, 0, 'bad', 112, 20, 'e']
    ];
    function X(n) { return 30 + n * 15.625; }
    function path(fn, n0) {
      var d = '', n, v, pv = null, pn = null;
      for (n = n0; n <= 16.0001; n += 0.125) {
        v = fn(n);
        if (v > 50) { var t = (50 - pv) / (v - pv); d += 'L' + r1(X(pn + t * 0.125)) + ' 10'; break; }
        d += (d ? 'L' : 'M') + r1(X(n)) + ' ' + r1(210 - v * 4);
        pv = v; pn = n;
      }
      return d;
    }
    var body = A(30, 210, 282, 210, 'var(--muted)') + A(30, 210, 30, 4, 'var(--muted)') +
      T(280, 228, 'n (입력 크기)', 'vza1b-m', 'e') + T(38, 14, '시간', 'vza1b-m', 's');
    C.forEach(function (c, i) {
      body += '<path class="vza1b-cv" pathLength="1" d="' + path(c[1], c[2]) + '" fill="none" stroke="var(--' + c[3] + ')" stroke-width="2.5" stroke-linecap="round" style="--i:' + i + '"/>' +
        '<text class="vza1b-cl vza1b-b" x="' + c[4] + '" y="' + c[5] + '" text-anchor="' + (c[6] === 'e' ? 'end' : 'start') + '" style="--i:' + i + '">' + c[0] + '</text>';
    });
    return pic('bo', '360 232', 460, '입력 n 이 커질 때 O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ) 순서로 시간이 빨리 늘어남',
      '.vza1b-bo .vza1b-cv{stroke-dasharray:1;stroke-dashoffset:0;animation:vza1b-cv 8s linear infinite both;animation-delay:calc(var(--i) * .6s)}' +
      '.vza1b-bo .vza1b-cl{animation:vza1b-cl 8s infinite both;animation-delay:calc(var(--i) * .6s)}' +
      '@keyframes vza1b-cv{0%{stroke-dashoffset:1;opacity:1}14%{stroke-dashoffset:0}86%{stroke-dashoffset:0;opacity:1}94%,100%{stroke-dashoffset:0;opacity:0}}' +
      '@keyframes vza1b-cl{0%,10%{opacity:0}16%,86%{opacity:1}94%,100%{opacity:0}}', body);
  }

  /* 성능 지표: 시간 축 위 요청 → 첫 응답(응답 시간) → 완료(경과 시간) */
  function pfFig() {
    return pic('pf', '360 146', 460, '요청부터 첫 응답까지가 응답 시간, 요청부터 처리 완료까지가 경과 시간',
      '.vza1b-pf .vza1b-pt{opacity:0;animation:vza1b-pt 7s linear infinite}' +
      '@keyframes vza1b-pt{0%{opacity:1;transform:translateX(0)}50%,85%{opacity:1;transform:translateX(260px)}92%,100%{opacity:0;transform:translateX(260px)}}' +
      '.vza1b-pf .vza1b-br{stroke-dasharray:1;stroke-dashoffset:0;animation:7s linear infinite}' +
      '.vza1b-pf .vza1b-b1{animation-name:vza1b-br1}.vza1b-pf .vza1b-b2{animation-name:vza1b-br2}' +
      '@keyframes vza1b-br1{0%{stroke-dashoffset:1;opacity:1}18%{stroke-dashoffset:0}86%{stroke-dashoffset:0;opacity:1}94%,100%{stroke-dashoffset:0;opacity:0}}' +
      '@keyframes vza1b-br2{0%{stroke-dashoffset:1;opacity:1}51%{stroke-dashoffset:0}86%{stroke-dashoffset:0;opacity:1}94%,100%{stroke-dashoffset:0;opacity:0}}' +
      '.vza1b-pf .vza1b-l1{animation:vza1b-l1 7s linear infinite}@keyframes vza1b-l1{0%,16%{opacity:0}22%,86%{opacity:1}94%,100%{opacity:0}}' +
      '.vza1b-pf .vza1b-l2{animation:vza1b-l2 7s linear infinite}@keyframes vza1b-l2{0%,49%{opacity:0}55%,86%{opacity:1}94%,100%{opacity:0}}',
      A(16, 110, 350, 110, 'var(--muted)') + T(350, 128, '시간', 'vza1b-m', 'e') +
      '<line x1="130" y1="78" x2="130" y2="104" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="300" y1="46" x2="300" y2="104" stroke="var(--muted)" stroke-dasharray="3 3"/>' +
      '<line x1="40" y1="46" x2="40" y2="104" stroke="var(--muted)" stroke-dasharray="3 3"/>' +
      '<circle cx="40" cy="110" r="5" fill="var(--ink)"/><circle cx="130" cy="110" r="5" fill="var(--ink)"/><circle cx="300" cy="110" r="5" fill="var(--ink)"/>' +
      T(40, 134, '요청', 'vza1b-b') + T(130, 134, '첫 응답', 'vza1b-b') + T(300, 134, '완료', 'vza1b-b') +
      '<path class="vza1b-br vza1b-b1" pathLength="1" d="M40 78V70H130V78" fill="none" stroke="var(--c2)" stroke-width="2.5"/>' + T(85, 62, '응답 시간', 'vza1b-b vza1b-l1') +
      '<path class="vza1b-br vza1b-b2" pathLength="1" d="M40 46V38H300V46" fill="none" stroke="var(--c3)" stroke-width="2.5"/>' + T(170, 30, '경과 시간', 'vza1b-b vza1b-l2') +
      '<circle class="vza1b-pt" cx="40" cy="110" r="7" fill="var(--accent)"/>');
  }

  /* AJAX: 브라우저 화면의 한 칸만 서버와 비동기로 주고받아 바뀜 */
  function ajFig() {
    var ln = 'fill="var(--paper)" stroke="var(--line)" stroke-width="1.5"';
    return pic('aj', '360 188', 460, 'AJAX: 브라우저가 서버에 비동기 요청을 보내고 받은 데이터로 화면의 일부만 갱신, 나머지는 그대로',
      '.vza1b-aj .vza1b-q{opacity:0;animation:vza1b-q 5s linear infinite}' +
      '@keyframes vza1b-q{0%{opacity:0;transform:translateX(0)}3%{opacity:1;transform:translateX(0)}25%{opacity:1;transform:translateX(76px)}28%,100%{opacity:0;transform:translateX(76px)}}' +
      '.vza1b-aj .vza1b-a{opacity:0;animation:vza1b-a 5s linear infinite}' +
      '@keyframes vza1b-a{0%,30%{opacity:0;transform:translateX(0)}33%{opacity:1;transform:translateX(0)}55%{opacity:1;transform:translateX(-76px)}58%,100%{opacity:0;transform:translateX(-76px)}}' +
      '.vza1b-aj .vza1b-rg{animation:vza1b-rg 5s infinite}@keyframes vza1b-rg{0%,55%{fill:var(--paper)}62%,100%{fill:var(--accent-soft)}}',
      R(8, 10, 182, 170, 'fill="var(--surface)" stroke="var(--line)" stroke-width="2"') +
      '<line x1="8" y1="32" x2="190" y2="32" stroke="var(--line)" stroke-width="1.5"/>' +
      '<circle cx="22" cy="21" r="4" fill="var(--line)"/><circle cx="34" cy="21" r="4" fill="var(--line)"/><circle cx="46" cy="21" r="4" fill="var(--line)"/>' +
      R(60, 15, 120, 12, ln) +
      R(20, 42, 158, 26, ln) + T(99, 60, '그대로', 'vza1b-m') +
      R(20, 76, 50, 92, ln) + T(45, 126, '그대로', 'vza1b-m') +
      R(78, 76, 100, 92, 'class="vza1b-rg" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"') +
      T(128, 116, '일부만', 'vza1b-b') + T(128, 136, '갱신', 'vza1b-b') +
      R(284, 40, 68, 104, 'fill="var(--paper)" stroke="var(--ink)" stroke-width="2"') +
      '<line x1="284" y1="66" x2="352" y2="66" stroke="var(--line)"/><line x1="284" y1="92" x2="352" y2="92" stroke="var(--line)"/><line x1="284" y1="118" x2="352" y2="118" stroke="var(--line)"/>' +
      '<circle cx="296" cy="53" r="3" fill="var(--ok)"/><circle cx="296" cy="79" r="3" fill="var(--ok)"/><circle cx="296" cy="105" r="3" fill="var(--ok)"/><circle cx="296" cy="131" r="3" fill="var(--ok)"/>' +
      T(318, 164, '서버', 'vza1b-b') +
      A(196, 88, 280, 88, 'var(--muted)') + T(238, 78, '비동기 요청', 'vza1b-s') +
      A(280, 124, 196, 124, 'var(--muted)') + T(238, 144, '데이터', 'vza1b-s') +
      '<circle class="vza1b-q" cx="200" cy="88" r="5" fill="var(--accent)"/><circle class="vza1b-a" cx="276" cy="124" r="5" fill="var(--c2)"/>');
  }

  /* ---- 작은 부품 ---- */
  function mvDot(cx, cy, dx, dy, dl, t, col, r) {
    return '<circle class="vza1b-mv" cx="' + cx + '" cy="' + cy + '" r="' + (r || 5) + '" fill="' + (col || 'var(--accent)') + '" style="--dx:' + dx + 'px;--dy:' + dy + 'px;--dl:' + (dl || 0) + 's;--t:' + (t || 3) + 's"/>';
  }
  function pcI(x, y) {
    return '<rect x="' + (x - 13) + '" y="' + y + '" width="26" height="18" rx="3" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>' +
      '<line x1="' + x + '" y1="' + (y + 18) + '" x2="' + x + '" y2="' + (y + 23) + '" stroke="var(--ink)" stroke-width="1.5"/>' +
      '<line x1="' + (x - 7) + '" y1="' + (y + 23) + '" x2="' + (x + 7) + '" y2="' + (y + 23) + '" stroke="var(--ink)" stroke-width="1.5"/>';
  }
  function scyl(cx, y, w, h, fill, stroke) {
    var rx = w / 2, x = cx - rx, ry = 5;
    return '<path d="M' + x + ' ' + (y + ry) + 'V' + (y + h - ry) + 'A' + rx + ' ' + ry + ' 0 0 0 ' + (x + w) + ' ' + (y + h - ry) + 'V' + (y + ry) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"/><ellipse cx="' + cx + '" cy="' + (y + ry) + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"/>';
  }
  function person(x, y, col, dashed) {
    var at = dashed ? 'fill="none" stroke="' + col + '" stroke-width="1.5" stroke-dasharray="3 2"' : 'fill="' + col + '"';
    return '<circle cx="' + x + '" cy="' + y + '" r="6" ' + at + '/><path d="M' + (x - 10) + ' ' + (y + 24) + 'Q' + x + ' ' + (y - 2) + ' ' + (x + 10) + ' ' + (y + 24) + 'Z" ' + at + '/>';
  }
  /* 작은 장면 타일: 위에 미니 SVG(viewBox 120×60), 아래 제목·설명 */
  function mini(body) { return '<div style="max-width:150px;width:100%;margin:0 0 4px"><svg class="vz-svg vza1b-anim" viewBox="0 0 120 64" aria-hidden="true">' + body + '</svg></div>'; }
  function tile(svg, h, d, c) {
    var ds = ''; (Array.isArray(d) ? d : d ? [d] : []).forEach(function (x) { ds += '<div class="vz-d">' + x + '</div>'; });
    return '<div class="vz-box' + (c ? ' ' + c : '') + '">' + svg + '<div class="vz-h">' + h + '</div>' + ds + '</div>';
  }
  function css(s) { return '<style>' + BASE + (s || '') + '</style>'; }

  /* 개발 표준: 12207 생명주기 고리 / CMMI 5계단 / SPICE 0~5 눈금 */
  function stdFig() {
    var g = '', k;
    for (k = 0; k < 5; k++) g += R(132 + 20 * k, 100 - 14 * (k + 1), 20, 14 * (k + 1), 'fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"').replace('rx="6"', 'rx="2"') +
      T(142 + 20 * k, 100 - 14 * (k + 1) + 12, String(k + 1), 'vza1b-s vza1b-b');
    for (k = 0; k <= 5; k++) {
      var an = Math.PI * (1 - k / 5);
      g += T(r1(302 + 50 * Math.cos(an)), r1(96 - 50 * Math.sin(an)), String(k), 'vza1b-s');
    }
    return pic('std', '360 146', 460, 'ISO/IEC 12207 생명주기 고리, CMMI 성숙도 5단계 계단, SPICE 능력 0~5 눈금',
      '.vza1b-std .vza1b-st{animation:vza1b-st 6s ease-in-out infinite}' +
      '@keyframes vza1b-st{0%{transform:translate(-80px,56px)}12%,18%{transform:translate(-60px,42px)}30%,36%{transform:translate(-40px,28px)}48%,54%{transform:translate(-20px,14px)}66%,100%{transform:translate(0,0)}}' +
      '.vza1b-std .vza1b-nd{transform-origin:302px 92px;animation:vza1b-nd 6s ease-in-out infinite}@keyframes vza1b-nd{0%{transform:rotate(-180deg)}66%,100%{transform:rotate(0)}}',
      '<circle cx="58" cy="62" r="34" fill="none" stroke="var(--c1)" stroke-width="3"/>' +
      '<polygon points="92,58 86,68 98,68" fill="var(--c1)"/>' + T(58, 67, '생명주기', 'vza1b-s vza1b-b') +
      '<g class="vza1b-sp" style="--t:5s;transform-origin:58px 62px"><circle cx="58" cy="28" r="6" fill="var(--accent)"/></g>' +
      T(58, 120, 'ISO/IEC 12207', 'vza1b-s vza1b-b') + T(58, 138, '생명주기 프로세스', 'vza1b-m') +
      g + '<circle class="vza1b-st" cx="222" cy="24" r="6" fill="var(--accent)"/>' +
      T(180, 120, 'CMMI', 'vza1b-s vza1b-b') + T(180, 138, '성숙도 5단계', 'vza1b-m') +
      '<path d="M258 92A44 44 0 0 1 346 92" fill="none" stroke="var(--c3)" stroke-width="3"/>' +
      '<g class="vza1b-nd"><line x1="302" y1="92" x2="338" y2="92" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/></g><circle cx="302" cy="92" r="4" fill="var(--ink)"/>' +
      T(302, 120, 'SPICE (15504)', 'vza1b-s vza1b-b') + T(302, 138, '능력 평가 6단계', 'vza1b-m'));
  }

  /* 라이브러리 vs 프레임워크: 위에 있는 쪽이 흐름 주인, 점이 부르는 방향 */
  function libFig() {
    function side(x0, top, topSub, bottom, title, foot, fill) {
      var cx = x0 + 85;
      return T(cx, 16, title, 'vza1b-b') +
        R(x0 + 20, 26, 130, 46, 'fill="' + fill + '" stroke="var(--accent)" stroke-width="2"') + T(cx, 45, top, 'vza1b-b') + T(cx, 63, topSub, 'vza1b-m') +
        A(cx, 72, cx, 99, 'var(--muted)') + T(cx + 10, 90, '호출', 'vza1b-s', 's') +
        R(x0 + 20, 100, 130, 34, 'fill="var(--paper)" stroke="var(--line)" stroke-width="2"') + T(cx, 122, bottom) +
        mvDot(cx, 76, 0, 18, 0, 2.4) + T(cx, 152, foot, 'vza1b-m');
    }
    return pic('lib', '360 158', 460, '라이브러리는 내 코드가 라이브러리를 호출, 프레임워크는 프레임워크가 내 코드를 호출',
      '', side(0, '내 코드', '흐름 주인', '라이브러리', '라이브러리', '개발자가 필요할 때 부름', 'var(--c4-soft)') +
      side(190, '프레임워크', '흐름 주인', '내 코드', '프레임워크', '= 제어의 역흐름(IoC)', 'var(--accent-soft)'));
  }

  /* 버전 관리 방식 그림: shared 공유 폴더 / cs 중앙 서버 / dist 각자 로컬 + 원격 */
  function topoPanel(kind, x0, w, label) {
    var cx = x0 + w / 2, off = w * 0.33, xs = [cx - off, cx, cx + off], s = '';
    xs.forEach(function (px, j) {
      px = r1(px);
      s += '<line x1="' + px + '" y1="92" x2="' + cx + '" y2="54" stroke="var(--line)" stroke-width="1.5"/>' + pcI(px, 92);
      if (kind === 'dist') {
        s += scyl(px, 120, 22, 18, 'var(--accent-soft)', 'var(--accent)') +
          '<circle class="vza1b-mv2" cx="' + px + '" cy="104" r="4.5" fill="var(--accent)" style="--dy1:22px;--dx:' + r1(cx - px) + 'px;--dy:-46px;--dl:' + (j * 1.3) + 's;--t:4s"/>';
      } else s += mvDot(px, 90, r1(cx - px), -34, j * 1, 3, 'var(--accent)', 4.5);
    });
    if (kind === 'shared') s += '<path d="M' + (cx - 22) + ' 22h14l4 5h26v24h-44z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="1.5"/>';
    else {
      s += scyl(cx, 14, 40, 40, 'var(--c2-soft)', 'var(--c2)') + T(cx, 42, kind === 'dist' ? '원격' : '서버', 'vza1b-s vza1b-b');
      if (kind === 'cs') s += '<g class="vza1b-bl"><circle cx="' + (cx + 28) + '" cy="20" r="8" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.5"/>' + T(cx + 28, 25, '!', 'vza1b-s vza1b-b') + '</g>';
    }
    return s + T(cx, 160, label, 'vza1b-b');
  }
  function topoFig(id, kinds, labels, aria) {
    var w = kinds.length === 3 ? 116 : 170, step = kinds.length === 3 ? 122 : 190, s = '';
    kinds.forEach(function (kd, i) { s += topoPanel(kd, i * step, w, labels[i]); });
    return pic(id, '360 168', 460, aria, '', s);
  }

  /* 결함 집중: 모듈 10칸 중 2칸에 결함이 몰림 */
  function paretoFig() {
    var s = '', k, spots = [[9, 15], [21, 15], [9, 33], [21, 33]];
    for (k = 0; k < 10; k++) {
      var x = 10 + 34 * k, hot = k === 3 || k === 7;
      s += '<rect x="' + x + '" y="22" width="30" height="48" rx="4" ' + (hot ? 'class="vza1b-bl" fill="var(--bad-soft)" stroke="var(--bad)"' : 'fill="var(--paper)" stroke="var(--line)"') + ' stroke-width="1.5"/>';
      if (hot) spots.forEach(function (p) { s += '<circle cx="' + (x + p[0]) + '" cy="' + (22 + p[1] + 1) + '" r="4" fill="var(--bad)"/>'; });
      if (k === 0 || k === 9) s += '<circle cx="' + (x + 15) + '" cy="46" r="4" fill="var(--bad)"/>';
    }
    return pic('par', '360 104', 460, '모듈 10개 중 2개에 결함 10개 중 8개가 몰림: 20% 모듈에 80% 결함',
      '', T(180, 15, '모듈 10칸 · 결함 점 10개', 'vza1b-m') + s + T(180, 94, '2칸(20%)에 결함 8개(80%)', 'vza1b-s vza1b-b'));
  }

  /* 화이트박스 vs 블랙박스 */
  function wbFig() {
    var mu = 'var(--muted)';
    return pic('wb', '360 140', 460, '화이트박스는 상자 안의 경로를 따라가며 검사, 블랙박스는 안을 보지 않고 입력과 출력만 봄', '',
      R(10, 12, 160, 84, 'fill="var(--paper)" stroke="var(--ink)" stroke-width="2"') +
      '<line x1="40" y1="54" x2="80" y2="31" stroke="' + mu + '" stroke-width="2"/><line x1="40" y1="54" x2="80" y2="77" stroke="' + mu + '" stroke-width="2"/>' +
      '<line x1="80" y1="31" x2="125" y2="54" stroke="' + mu + '" stroke-width="2"/><line x1="80" y1="77" x2="125" y2="54" stroke="' + mu + '" stroke-width="2"/>' +
      A(125, 54, 155, 54, mu) +
      '<circle cx="40" cy="54" r="7" fill="var(--c1)"/><circle cx="80" cy="31" r="7" fill="var(--c1)"/><circle cx="80" cy="77" r="7" fill="var(--c1)"/><circle cx="125" cy="54" r="7" fill="var(--c1)"/>' +
      '<circle class="vza1b-wp" cx="40" cy="54" r="5" fill="var(--accent)" style="--ax:40px;--ay:-23px;--bx:85px;--t:6s"/>' +
      '<circle class="vza1b-wp" cx="40" cy="54" r="5" fill="var(--accent)" style="--ax:40px;--ay:23px;--bx:85px;--t:6s;--dl:3s"/>' +
      T(90, 116, '화이트박스', 'vza1b-b') + T(90, 134, '안의 경로를 봄', 'vza1b-m') +
      A(186, 54, 218, 54, mu) + R(220, 12, 100, 84, 'fill="var(--ink)" stroke="var(--ink)" stroke-width="2"') +
      '<text x="270" y="62" text-anchor="middle" class="vza1b-b" style="fill:var(--paper);font-size:22px">?</text>' + A(322, 54, 352, 54, mu) +
      mvDot(188, 54, 26, 0, 0, 3) + mvDot(324, 54, 24, 0, 1.5, 3, 'var(--c2)') +
      T(270, 116, '블랙박스', 'vza1b-b') + T(270, 134, '입력 → 출력만 봄', 'vza1b-m'));
  }

  /* 알파 vs 베타 */
  function abFig() {
    return pic('ab', '360 146', 460, '알파 테스트는 개발자 장소에서 사용자가 하고 개발자가 지켜봄, 베타 테스트는 사용자 장소에서 개발자 없이', '',
      R(10, 20, 160, 80, 'fill="var(--paper)" stroke="var(--ink)" stroke-width="2"').replace('rx="6"', 'rx="2"') +
      pcI(40, 34) + person(60, 56, 'var(--accent)') + person(130, 56, 'var(--c2)') +
      '<line class="vza1b-fw" x1="122" y1="56" x2="70" y2="56" stroke="var(--c2)" stroke-width="2"/>' +
      T(60, 96, '사용자', 'vza1b-s') + T(130, 96, '개발자', 'vza1b-s') +
      T(90, 120, '알파: 개발자 장소', 'vza1b-b') + T(90, 138, '개발자가 지켜봄', 'vza1b-m') +
      '<path d="M190 48L270 14L350 48V100H190Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>' +
      pcI(220, 54) + person(240, 64, 'var(--accent)') + '<g class="vza1b-bl">' + person(310, 64, 'var(--muted)', true) + '</g>' +
      T(240, 98, '사용자', 'vza1b-s') + T(310, 98, '개발자 X', 'vza1b-m') +
      T(270, 120, '베타: 사용자 장소', 'vza1b-b') + T(270, 138, '개발자 없이', 'vza1b-m'));
  }

  /* 목적별 테스트 작은 장면 7개 */
  function purposeTiles() {
    var ink = 'var(--ink)';
    var sc = {
      rec: R(40, 8, 40, 34, 'fill="var(--paper)" stroke="' + ink + '" stroke-width="1.5"') +
        '<path class="vza1b-x1" d="M50 16L70 34M70 16L50 34" stroke="var(--bad)" stroke-width="3"/>' +
        '<path class="vza1b-x2" d="M49 26L57 33L72 17" fill="none" stroke="var(--ok)" stroke-width="3"/>' + T(60, 56, '고장 → 복구', 'vza1b-m'),
      sec: '<path d="M80 6L100 14V30Q100 44 80 52Q60 44 60 30V14Z" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/>' +
        '<circle class="vza1b-bo2" cx="14" cy="30" r="6" fill="var(--bad)"/>',
      str: T(84, 14, '한계', 'vza1b-m') + R(10, 22, 100, 16, 'fill="var(--paper)" stroke="var(--line)"').replace('rx="6"', 'rx="3"') +
        '<rect class="vza1b-ld" x="10" y="22" width="100" height="16" rx="3" fill="var(--bad-soft)" stroke="var(--bad)"/>' +
        '<line x1="84" y1="18" x2="84" y2="42" stroke="var(--bad)" stroke-width="2" stroke-dasharray="3 2"/>' + T(60, 56, '과부하', 'vza1b-m'),
      perf: '<circle cx="60" cy="32" r="20" fill="var(--paper)" stroke="' + ink + '" stroke-width="2"/><rect x="55" y="6" width="10" height="6" rx="1" fill="' + ink + '"/>' +
        '<g class="vza1b-sp" style="--t:3s;transform-origin:60px 32px"><line x1="60" y1="32" x2="60" y2="16" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/></g>',
      stc: '<path d="M20 30L60 12L100 30M20 30L60 48L100 30" fill="none" stroke="var(--muted)" stroke-width="2"/>' +
        '<circle cx="20" cy="30" r="5" fill="var(--c3)"/><circle cx="60" cy="12" r="5" fill="var(--c3)"/><circle cx="60" cy="48" r="5" fill="var(--c3)"/><circle cx="100" cy="30" r="5" fill="var(--c3)"/>' +
        '<circle class="vza1b-wp" cx="20" cy="30" r="4" fill="var(--accent)" style="--ax:40px;--ay:-18px;--bx:80px;--t:5s"/>' +
        '<circle class="vza1b-wp" cx="20" cy="30" r="4" fill="var(--accent)" style="--ax:40px;--ay:18px;--bx:80px;--t:5s;--dl:2.5s"/>',
      reg: '<g class="vza1b-sp" style="--t:4s;transform-origin:60px 30px"><path d="M60 8A22 22 0 1 1 38 30" fill="none" stroke="var(--c4)" stroke-width="3"/><polygon points="33,24 43,24 38,33" fill="var(--c4)"/></g>' +
        '<path d="M51 30L58 37L70 23" fill="none" stroke="var(--ok)" stroke-width="3"/>',
      par: R(44, 4, 44, 22, 'fill="var(--paper)" stroke="' + ink + '" stroke-width="1.5"') + T(66, 20, '기존', 'vza1b-s') +
        R(44, 34, 44, 22, 'fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"') + T(66, 50, '신규', 'vza1b-s') +
        mvDot(12, 30, 30, -15, 0, 3, 'var(--c2)', 4) + mvDot(12, 30, 30, 15, 0, 3, 'var(--c2)', 4) + T(104, 36, '=', 'vza1b-b')
    };
    return css('.vza1b-anim .vza1b-x1{opacity:0;animation:vza1b-x1 4s infinite}@keyframes vza1b-x1{0%,45%{opacity:1}50%,100%{opacity:0}}' +
      '.vza1b-anim .vza1b-x2{animation:vza1b-x2 4s infinite}@keyframes vza1b-x2{0%,45%{opacity:0}50%,100%{opacity:1}}' +
      '.vza1b-anim .vza1b-bo2{animation:vza1b-bo2 3s ease-in-out infinite}@keyframes vza1b-bo2{0%,100%{transform:translateX(0)}45%{transform:translateX(38px)}}' +
      '.vza1b-anim .vza1b-ld{transform-box:fill-box;transform-origin:left center;animation:vza1b-ld 4s ease-in infinite}@keyframes vza1b-ld{0%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}}') +
      row('c2', [
        tile(mini(sc.rec), k('회복') + ' Recovery', '일부러 고장 → 올바른 복구?', 'c1'),
        tile(mini(sc.sec), k('안전') + ' Security', '불법 침입·접근 차단?', 'c1'),
        tile(mini(sc.str), k('강도') + ' Stress', '과부하(한계 이상)에서 동작?', 'c2'),
        tile(mini(sc.perf), k('성능') + ' Performance', '응답 시간·처리량·반응 속도', 'c2'),
        tile(mini(sc.stc), '구조 Structure', '내부 논리 경로·복잡도', 'c3'),
        tile(mini(sc.reg), '회귀 Regression', '변경 후 새 결함 없나', 'c4'),
        tile(mini(sc.par), k('병행') + ' Parallel', '기존 시스템과 같은 데이터 → 결과 비교', 'c4')
      ]);
  }

  /* 알고리즘 설계 기법 작은 장면 5개 */
  function designTiles() {
    function ap(inner, dl, t) { return '<g class="vza1b-ap" style="--dl:' + dl + 's;--t:' + (t || 5) + 's">' + inner + '</g>'; }
    function bar(x, y, w, h, f) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" fill="' + f + '" stroke="var(--c1)" stroke-width="1"/>'; }
    var dc = bar(10, 4, 100, 10, 'var(--c1)') + ap(bar(10, 20, 48, 10, 'var(--accent-soft)') + bar(62, 20, 48, 10, 'var(--accent-soft)'), .5) +
      ap(bar(10, 36, 22, 10, 'var(--accent-soft)') + bar(36, 36, 22, 10, 'var(--accent-soft)') + bar(62, 36, 22, 10, 'var(--accent-soft)') + bar(88, 36, 22, 10, 'var(--accent-soft)'), 1) +
      ap(bar(10, 50, 100, 8, 'var(--ok)'), 1.6);
    var dp = '', i;
    for (i = 0; i < 5; i++) dp += ap('<rect x="' + (8 + 22 * i) + '" y="8" width="20" height="20" rx="3" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="1.5"/>', i * .5);
    dp += '<path d="M40 30Q51 46 62 30M62 30Q73 46 84 30" fill="none" stroke="var(--accent)" stroke-width="1.5"/>' + T(60, 56, '답 저장 → 재사용', 'vza1b-m');
    var gr = '', hs = [[18, 30, 12], [24, 14, 30], [10, 36, 20]];
    hs.forEach(function (g, gi) {
      g.forEach(function (h, j) {
        var x = 8 + gi * 38 + j * 11, best = h === Math.max.apply(null, g);
        var r = '<rect x="' + x + '" y="' + (48 - h) + '" width="9" height="' + h + '" rx="1" fill="' + (best ? 'var(--c3)' : 'var(--line)') + '"/>';
        gr += best ? ap(r, gi * .7) : r;
      });
    });
    gr += T(60, 58, '매번 지금 최선', 'vza1b-m');
    var bt = '<line x1="60" y1="10" x2="30" y2="38" stroke="var(--muted)" stroke-width="2"/><line x1="60" y1="10" x2="90" y2="38" stroke="var(--muted)" stroke-width="2"/>' +
      '<circle cx="60" cy="10" r="6" fill="var(--c4)"/><circle cx="30" cy="38" r="6" fill="var(--bad-soft)" stroke="var(--bad)"/><circle cx="90" cy="38" r="6" fill="var(--ok-soft)" stroke="var(--ok)"/>' +
      T(30, 58, '막힘', 'vza1b-m') + T(90, 58, '해', 'vza1b-m') + '<circle class="vza1b-bt" cx="60" cy="10" r="4" fill="var(--accent)"/>';
    var ax = '<circle cx="60" cy="28" r="24" fill="var(--paper)" stroke="var(--c4)" stroke-width="1.5"/><circle cx="60" cy="28" r="15" fill="none" stroke="var(--c4)" stroke-width="1.5"/>' +
      '<circle cx="60" cy="28" r="5" fill="var(--c4)"/><circle class="vza1b-hit" cx="67" cy="23" r="4" fill="var(--accent)"/>';
    return css('.vza1b-anim .vza1b-bt{animation:vza1b-bt 5s linear infinite}@keyframes vza1b-bt{0%,5%{transform:translate(0,0)}25%,35%{transform:translate(-30px,28px)}50%{transform:translate(0,0)}70%,100%{transform:translate(30px,28px)}}' +
      '.vza1b-anim .vza1b-hit{animation:vza1b-hit 3s ease-out infinite}@keyframes vza1b-hit{0%{transform:translate(-50px,26px);opacity:0}10%{opacity:1}30%,100%{transform:translate(0,0);opacity:1}}') +
      row('c2', [
        tile(mini(dc), '분할 정복', '작게 나눠 풀고 합침 (퀵·병합)', 'c1'),
        tile(mini(dp), '동적 계획법', '작은 문제 답을 <b>저장해 재사용</b>', 'c2'),
        tile(mini(gr), '탐욕법(Greedy)', '매 순간 최선 선택 (전체 최적 보장 X)', 'c3'),
        tile(mini(bt), '백트래킹', '해가 아니면 <b>되돌아가</b> 다른 길', 'c4'),
        tile(mini(ax), '근사', '최적 대신 가까운 해를 빨리', 'c4')
      ]);
  }

  /* 정적 분석 vs 동적 분석 */
  function sdFig() {
    function page(x) {
      var s = R(x, 10, 90, 86, 'fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"');
      [[26, 60], [40, 44], [54, 66], [68, 38], [82, 56]].forEach(function (l) { s += '<line x1="' + (x + 12) + '" y1="' + l[0] + '" x2="' + (x + 12 + l[1]) + '" y2="' + l[0] + '" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/>'; });
      return s;
    }
    return pic('sd', '360 140', 460, '정적 분석은 실행하지 않고 돋보기로 코드를 읽고, 동적 분석은 실행하면서 메모리 누수 같은 결함을 찾음',
      '.vza1b-sd .vza1b-mg{animation:vza1b-mg 4s ease-in-out infinite}@keyframes vza1b-mg{0%,100%{transform:translateY(0)}50%{transform:translateY(46px)}}' +
      '.vza1b-sd .vza1b-dr{animation:vza1b-dr 2s ease-in infinite}@keyframes vza1b-dr{0%{transform:translateY(0);opacity:1}80%{transform:translateY(16px);opacity:0}100%{opacity:0}}',
      page(40) + '<g class="vza1b-mg"><circle cx="118" cy="28" r="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/><line x1="127" y1="37" x2="137" y2="47" stroke="var(--accent)" stroke-width="3"/></g>' +
      T(85, 118, '정적: 실행 안 함', 'vza1b-b') + T(85, 136, '코드를 읽어 검사', 'vza1b-m') +
      page(230) + '<circle cx="306" cy="24" r="12" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.5"/><polygon class="vza1b-bl" points="302,17 302,31 313,24" fill="var(--ok)"/>' +
      '<path class="vza1b-dr" d="M275 96Q270 104 275 108Q280 104 275 96Z" fill="var(--c2)"/>' +
      T(275, 118, '동적: 실행하며', 'vza1b-b') + T(275, 136, '메모리 누수 등 검사', 'vza1b-m'));
  }

  /* 인터페이스 구현 방법: 직접 송수신 vs 송수신 테이블 */
  function ifFig() {
    function grid(x, y) {
      return R(x, y, 56, 34, 'fill="var(--paper)" stroke="var(--c3)" stroke-width="1.5"').replace('rx="6"', 'rx="2"') +
        '<line x1="' + x + '" y1="' + (y + 11) + '" x2="' + (x + 56) + '" y2="' + (y + 11) + '" stroke="var(--c3)"/><line x1="' + x + '" y1="' + (y + 22) + '" x2="' + (x + 56) + '" y2="' + (y + 22) + '" stroke="var(--c3)"/>' +
        '<line x1="' + (x + 28) + '" y1="' + y + '" x2="' + (x + 28) + '" y2="' + (y + 34) + '" stroke="var(--c3)"/>';
    }
    var bx = 'fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"', mu = 'var(--muted)';
    return pic('if', '360 150', 460, '데이터 통신은 송신이 수신에게 JSON·XML 객체를 직접 보내고, 인터페이스 엔티티는 송신 테이블과 수신 테이블을 두고 주기적으로 처리', '',
      T(85, 16, '데이터 통신', 'vza1b-b') + R(8, 50, 56, 32, bx) + T(36, 71, '송신', 'vza1b-s') + R(114, 50, 56, 32, bx) + T(142, 71, '수신', 'vza1b-s') +
      A(66, 66, 112, 66, mu) + T(89, 44, 'JSON·XML', 'vza1b-m') + mvDot(68, 66, 40, 0, 0, 2.4) + T(89, 108, '객체 직접 송수신', 'vza1b-m') +
      T(270, 16, '인터페이스 엔티티', 'vza1b-b') + R(190, 26, 56, 28, bx) + T(218, 45, '송신', 'vza1b-s') + R(296, 26, 56, 28, bx) + T(324, 45, '수신', 'vza1b-s') +
      grid(190, 76) + grid(296, 76) + A(218, 54, 218, 74, mu) + A(248, 93, 294, 93, mu) + A(324, 74, 324, 56, mu) + T(271, 86, '주기적', 'vza1b-m') +
      mvDot(218, 56, 0, 16, 0, 4.5, 'var(--accent)', 4) + mvDot(250, 93, 40, 0, 1.5, 4.5, 'var(--accent)', 4) + mvDot(324, 72, 0, -14, 3, 4.5, 'var(--accent)', 4) +
      T(218, 126, '송신 테이블', 'vza1b-m') + T(324, 126, '수신 테이블', 'vza1b-m') + T(271, 144, '상태값으로 처리', 'vza1b-m'));
  }

  /* 연계 테스트: 송신 → 중계 → 수신 전 구간, 단위 테스트는 양 끝만 */
  function linkFig() {
    var bx = 'fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"', s = '', j;
    for (j = 0; j < 3; j++) {
      s += '<rect x="' + (28 + 18 * j) + '" y="118" width="14" height="14" rx="2" fill="var(--c2)"/>' +
        '<rect class="vza1b-rc" x="' + (284 + 18 * j) + '" y="118" width="14" height="14" rx="2" fill="var(--c2)" style="animation-delay:' + (j * .8) + 's"/>' +
        mvDot(52, 56, 256, 0, j * .8, 6, 'var(--accent)', 5);
    }
    return pic('lk', '360 140', 460, '연계 통합 테스트는 송신 시스템에서 연계 서버를 거쳐 수신 시스템까지 전 구간, 송수신 단위 테스트는 양 끝을 따로. 송신 건수와 수신 건수가 같아야 함',
      '.vza1b-lk .vza1b-rc{animation:vza1b-rc 6s infinite both}@keyframes vza1b-rc{0%,58%{opacity:.15}62%,95%{opacity:1}100%{opacity:.15}}',
      T(180, 14, '연계 통합 테스트 = 전 구간', 'vza1b-s vza1b-b') + '<path d="M4 28V20H356V28" fill="none" stroke="var(--c4)" stroke-width="2"/>' +
      R(4, 36, 96, 40, bx) + T(52, 61, '송신 시스템', 'vza1b-s vza1b-b') + R(132, 36, 96, 40, bx) + T(180, 53, '연계(중계)', 'vza1b-s vza1b-b') + T(180, 70, '서버', 'vza1b-s vza1b-b') +
      R(260, 36, 96, 40, bx) + T(308, 61, '수신 시스템', 'vza1b-s vza1b-b') + A(100, 56, 130, 56, 'var(--muted)') + A(228, 56, 258, 56, 'var(--muted)') +
      '<path d="M4 84V92H100V84M260 84V92H356V84" fill="none" stroke="var(--c3)" stroke-width="2"/>' +
      T(52, 108, '단위 테스트', 'vza1b-m') + T(308, 108, '단위 테스트', 'vza1b-m') + T(180, 108, '(송신·수신 따로)', 'vza1b-m') +
      s + T(180, 130, '송신 건수 = 수신 건수', 'vza1b-s vza1b-b'));
  }

  /* ==== 글자 칸 미니 장면 (ANIMVIS_TILES.md) · 새 클래스·키프레임 접두사 vza1b-t- ====
     칸 글자는 그대로, 위에 mini() 장면만 붙인다. 멈춘 기본 상태 = 완성 그림 */
  var TCSS = (function () {
    var a = '.vza1b-anim .vza1b-t-', d = ' infinite;animation-delay:var(--dl,0s)}';
    return a + 'go{animation:vza1b-t-go var(--t,5s) ease-in-out' + d +
      '@keyframes vza1b-t-go{0%,12%{transform:translate(0,0)}40%,72%{transform:translate(var(--dx,0px),var(--dy,0px))}94%,100%{transform:translate(0,0)}}' +
      a + 'g2{animation:vza1b-t-g2 var(--t,5s) ease-in-out' + d +
      '@keyframes vza1b-t-g2{0%,10%{transform:translate(0,0)}35%,45%{transform:translate(var(--ax,0px),var(--ay,0px))}70%,85%{transform:translate(var(--dx,0px),var(--dy,0px))}100%{transform:translate(0,0)}}' +
      a + 'mv{opacity:0;animation:vza1b-t-mv var(--t,3s) ease-in-out' + d +
      '@keyframes vza1b-t-mv{0%{opacity:0;transform:translate(0,0)}10%{opacity:1;transform:translate(0,0)}60%{opacity:1;transform:translate(var(--dx,0px),var(--dy,0px))}72%,100%{opacity:0;transform:translate(var(--dx,0px),var(--dy,0px))}}' +
      a + 'on{animation:vza1b-t-on var(--t,5s)' + d +
      '@keyframes vza1b-t-on{0%,8%{opacity:.15}18%,80%{opacity:1}92%,100%{opacity:.15}}' +
      a + 'off{animation:vza1b-t-off var(--t,5s)' + d +
      '@keyframes vza1b-t-off{0%,35%{opacity:1}45%,85%{opacity:.15}95%,100%{opacity:1}}' +
      a + 'on2{animation:vza1b-t-on2 var(--t,5s)' + d +
      '@keyframes vza1b-t-on2{0%,35%{opacity:.15}45%,85%{opacity:1}95%,100%{opacity:.15}}' +
      a + 'pk{animation:vza1b-t-pk var(--t,4s)' + d +
      '@keyframes vza1b-t-pk{0%,100%{opacity:.15}4%,22%{opacity:1}28%{opacity:.15}}' +
      a + 'sh{animation:vza1b-t-sh var(--t,2.4s) ease-in-out' + d +
      '@keyframes vza1b-t-sh{0%,55%,100%{transform:translateX(0)}65%{transform:translateX(-3px)}75%{transform:translateX(3px)}85%{transform:translateX(-2px)}}' +
      a + 'sp{transform-box:fill-box;transform-origin:center;animation:vza1b-t-sp var(--t,4s) linear' + d +
      '@keyframes vza1b-t-sp{to{transform:rotate(360deg)}}' +
      a + 'gw{transform-box:fill-box;transform-origin:left center;animation:vza1b-t-gw var(--t,5s) ease-out' + d +
      '@keyframes vza1b-t-gw{0%{transform:scaleX(.05)}45%,88%{transform:scaleX(1)}100%{transform:scaleX(.05)}}' +
      a + 'gh{transform-box:fill-box;transform-origin:center bottom;animation:vza1b-t-gh var(--t,5s) ease-out' + d +
      '@keyframes vza1b-t-gh{0%{transform:scaleY(.05)}45%,88%{transform:scaleY(1)}100%{transform:scaleY(.05)}}' +
      a + 'pop{transform-box:fill-box;transform-origin:center;animation:vza1b-t-pop var(--t,3s) ease-in-out' + d +
      '@keyframes vza1b-t-pop{0%,60%,100%{transform:scale(1)}30%{transform:scale(1.3)}}' +
      a + 'fw{stroke-dasharray:6 4;animation:vza1b-t-fw 1.2s linear infinite}@keyframes vza1b-t-fw{to{stroke-dashoffset:-20}}' +
      a + 'ring{transform-box:fill-box;transform-origin:center;opacity:0;animation:vza1b-t-ring var(--t,3s) ease-out' + d +
      '@keyframes vza1b-t-ring{0%{opacity:.9;transform:scale(.4)}80%,100%{opacity:0;transform:scale(1.5)}}' +
      a + 'sc{animation:vza1b-t-sc var(--t,5s)' + d +
      '@keyframes vza1b-t-sc{0%{transform:translate(0,0)}80%,100%{transform:translate(var(--dx,0px),var(--dy,0px))}}' +
      '@media (prefers-reduced-motion:reduce){ .vza1b-anim, .vza1b-anim * { animation:none !important } }';
  })();
  function tsec(c, inner) { return sec(c, css(TCSS) + inner); }
  function tb(svg, h, d, c) { return tile(mini(svg), h, d, c); }
  /* 움직임 묶음: o = {dx, dy, dl, t, x(추가 style)} */
  function ta(cls, inner, o) {
    o = o || {}; var s = '';
    if (o.dx != null) s += '--dx:' + o.dx + 'px;';
    if (o.dy != null) s += '--dy:' + o.dy + 'px;';
    if (o.dl != null) s += '--dl:' + o.dl + 's;';
    if (o.t != null) s += '--t:' + o.t + 's;';
    if (o.x) s += o.x;
    return '<g class="vza1b-t-' + cls + '"' + (s ? ' style="' + s + '"' : '') + '>' + inner + '</g>';
  }
  var tI = 'var(--ink)', tM = 'var(--muted)', tL = 'var(--line)', tP = 'var(--paper)', tA = 'var(--accent)', tAS = 'var(--accent-soft)',
    tOK = 'var(--ok)', tOKS = 'var(--ok-soft)', tBD = 'var(--bad)', tBDS = 'var(--bad-soft)', DASH = 'stroke-dasharray="3 2"';
  function q(x, y, w, h, f, s, ex) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + (f || tP) + '" stroke="' + (s || 'none') + '"' + (ex && ex.indexOf('stroke-width') >= 0 ? '' : ' stroke-width="1.5"') + (ex ? ' ' + ex : '') + '/>';
  }
  function ln(x1, y1, x2, y2, c, w, ex) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || tM) + '" stroke-width="' + (w || 1.5) + '" stroke-linecap="round"' + (ex ? ' ' + ex : '') + '/>';
  }
  function ci(cx, cy, r, f, s, sw, ex) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (f || tP) + '" stroke="' + (s || 'none') + '" stroke-width="' + (sw || 1.5) + '"' + (ex ? ' ' + ex : '') + '/>';
  }
  function pa(d, s, w, f, ex) {
    return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + (s || tM) + '" stroke-width="' + (w || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (ex ? ' ' + ex : '') + '/>';
  }
  function okm(x, y) { return pa('M' + (x - 6) + ' ' + y + 'l4 4l8 -9', tOK, 2.5); }
  function nom(x, y) { return pa('M' + (x - 5) + ' ' + (y - 5) + 'l10 10m0 -10l-10 10', tBD, 2.5); }
  function lns(x, y, ws, gap, c) { var s = ''; ws.forEach(function (w, i) { s += ln(x, y + i * gap, x + w, y + i * gap, c || tM, 2); }); return s; }
  function mag(cx, cy) { return ci(cx, cy, 8, 'none', tI, 2) + ln(cx + 6, cy + 6, cx + 12, cy + 12, tI, 2.5); }
  function gear(cx, cy, r, c) {
    return ta('sp', '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-dasharray="3.5 2.5"/>', { t: 4 }) +
      ci(cx, cy, Math.max(2, r - 6), c);
  }
  function steps(n) { return 'animation-timing-function:steps(' + n + ',jump-none)'; }
  /* 막대(바닥 y=base) */
  function bar(x, h, base, f, s, w) { return q(x, base - h, w || 14, h, f, s); }
  /* 숫자 칸 */
  function ncell(x, y, n, hl, w) { w = w || 22; return q(x, y, w, 24, hl ? tAS : tP, hl ? tA : tI) + T(x + w / 2, y + 17, n, 'vza1b-s vza1b-b'); }

  var TS = {};
  /* -- 셋 구분: IDE / 협업 / 빌드 -- */
  TS.ide = q(12, 6, 96, 52, tP, tI) + ln(12, 16, 108, 16, tI) + lns(20, 25, [40, 30, 46, 24], 9, 'var(--c1)') +
    ta('off', ln(53, 30, 53, 38, tI, 1.5), { t: 1.2 }) + ta('pop', '<polygon points="86,24 86,42 101,33" fill="var(--ok)"/>', { t: 3 });
  TS.col = person(22, 12, 'var(--c3)') + person(98, 12, 'var(--c3)') + ln(6, 50, 114, 50, tL) +
    ta('mv', q(34, 14, 16, 11, tAS, tA), { dx: 36, t: 3 }) + ta('mv', q(70, 28, 16, 11, 'var(--c2-soft)', 'var(--c2)'), { dx: -36, t: 3, dl: 1.5 });
  TS.bld = q(6, 8, 16, 20, tP, tI) + q(10, 14, 16, 20, tP, tI) + q(14, 20, 16, 20, tP, tI) + gear(62, 30, 11, 'var(--c4)') +
    q(92, 20, 22, 20, 'var(--c4-soft)', 'var(--c4)') + ln(92, 30, 114, 30, 'var(--c4)') +
    ta('mv', ci(34, 30, 3, tA), { dx: 12, t: 2.4 }) + ta('mv', ci(78, 30, 3, tA), { dx: 10, t: 2.4, dl: 1.2 }) + T(60, 60, '자동', 'vza1b-m');
  /* -- 모니터링 도구 -- */
  TS.chg = (function () {
    var nb = [[6, 4], [86, 4], [6, 46], [86, 46]], s = '';
    nb.forEach(function (p) { s += ln(60, 32, p[0] + 14, p[1] + 7, tL); });
    nb.forEach(function (p, i) { s += q(p[0], p[1], 28, 14, tP, tI) + ta('on', q(p[0], p[1], 28, 14, tAS, tA), { t: 4, dl: .5 + .25 * i }); });
    return s + ta('ring', ci(60, 32, 18, 'none', tA, 1.5), { t: 4 }) +
      ta('sh', q(44, 24, 32, 16, tBDS, tBD) + T(60, 37, '변경', 'vza1b-s'), { t: 4 });
  })();
  TS.apm = ln(8, 48, 112, 48, tL) + ln(8, 6, 8, 48, tL) + pa('M10 40L26 36L42 38L56 16L70 32L86 28L110 34', 'var(--c2)', 2) +
    ta('pop', ci(56, 16, 4, tBD), { t: 5, dl: .3 }) + ta('sc', ln(10, 8, 10, 46, tA, 1.5), { dx: 100, t: 5, x: 'animation-timing-function:linear' }) +
    T(60, 62, '응답 시간', 'vza1b-m');
  TS.sta = q(24, 4, 54, 56, tP, tI) + lns(32, 14, [36, 28, 38, 22, 32], 9) + ta('on', ln(32, 32, 70, 32, tBD, 2.5), { t: 4, dl: 1 }) +
    ta('go', mag(52, 14), { dy: 18, t: 4 }) + '<polygon points="92,8 92,24 104,16" fill="var(--muted)"/>' + nom(98, 16);
  TS.dyn = gear(32, 28, 13, 'var(--c2)') + T(32, 62, '실행', 'vza1b-m') + A(50, 28, 66, 28, tM) + q(70, 6, 18, 46, tP, tI) +
    ta('gh', '<rect x="71.5" y="8" width="15" height="42.5" rx="2" fill="var(--bad-soft)"/>', { t: 5 }) + T(79, 62, '메모리', 'vza1b-m');
  /* -- 품질 특성 8 -- */
  TS.qf = q(6, 20, 30, 22, tAS, tA) + T(21, 35, '요청', 'vza1b-s') + A(40, 31, 72, 31, tM) + ta('mv', ci(42, 31, 3.5, tA), { dx: 24, t: 3 }) +
    q(76, 16, 36, 30, tOKS, tOK) + ta('on', okm(94, 31), { t: 3, dl: 1 });
  TS.qr = (function () {
    var s = ln(8, 44, 112, 44, tM) + ta('mv', ci(8, 44, 4, tA), { dx: 104, t: 4 });
    [24, 48, 72, 96].forEach(function (x, i) { s += ln(x, 40, x, 48, tM) + ta('on', okm(x, 28), { t: 4, dl: i * .6 }); });
    return s + T(60, 62, '오류 없이 계속', 'vza1b-m');
  })();
  TS.qu = ta('pop', q(54, 32, 58, 24, tAS, tA) + T(83, 48, '시작', 'vza1b-s'), { t: 4, dl: .5 }) +
    ta('go', '<g transform="translate(16,6)"><path d="M0 0V16L4.5 12L8 19L11 17.5L7.5 11H13Z" fill="var(--ink)"/></g>', { dx: 56, dy: 30, t: 4 });
  TS.qe = T(8, 22, '자원', 'vza1b-s', 's') + q(40, 12, 70, 12, tP, tL) + ta('gw', q(40, 12, 20, 12, 'var(--c1)'), { t: 5 }) +
    T(8, 48, '성능', 'vza1b-s', 's') + q(40, 38, 70, 12, tP, tL) + ta('gw', q(40, 38, 66, 12, tOK), { t: 5, dl: .2 });
  TS.qm = q(14, 10, 92, 40, tP, tI) + q(22, 18, 22, 24, 'var(--c1)') + q(76, 18, 22, 24, 'var(--c1)') +
    ta('go', q(49, 18, 22, 24, tOK), { dy: -14, t: 4 }) + T(60, 62, '부품 교체', 'vza1b-m');
  TS.qp = q(4, 14, 40, 32, tP, 'var(--c2)') + T(24, 60, '환경 A', 'vza1b-m') + q(76, 10, 40, 40, tP, 'var(--c3)') + T(96, 60, '환경 B', 'vza1b-m') +
    ta('go', q(14, 23, 20, 14, tA), { dx: 72, t: 5 });
  TS.qc = q(4, 16, 30, 30, tP, tI) + q(86, 16, 30, 30, tP, tI) + ln(34, 26, 86, 26, tL) + ln(34, 38, 86, 38, tL) +
    ta('mv', ci(36, 26, 3.5, tA), { dx: 48, t: 3 }) + ta('mv', ci(84, 38, 3.5, 'var(--c2)'), { dx: -48, t: 3, dl: 1.5 });
  TS.qs = pa('M80 8L98 15V30Q98 44 80 52Q62 44 62 30V15Z', tOK, 1.5, tOKS) + ta('go', ci(14, 30, 5, tBD), { dx: 38, t: 3 });
  /* -- 테스트 원리 6 -- */
  TS.p1 = q(8, 6, 64, 52, tP, tI) + lns(16, 16, [44, 34, 48, 28], 11) + ta('on', ci(42, 27, 4.5, tBD), { t: 4, dl: 1.2 }) +
    ta('go', mag(96, 16), { dx: -54, dy: 11, t: 4 });
  TS.p2 = (function () {
    var s = '', i, j;
    for (j = 0; j < 3; j++) for (i = 0; i < 7; i++) s += ci(12 + 16 * i, 10 + 14 * j, 3.5, tL);
    [[1, 0], [4, 1], [6, 2]].forEach(function (p, k) { s += ta('pk', ci(12 + 16 * p[0], 10 + 14 * p[1], 4.5, tOK), { t: 3, dl: k }); });
    return s + T(60, 61, '일부만 검사', 'vza1b-m');
  })();
  TS.p3 = q(4, 22, 14, 16, 'var(--c4)') +
    pa('M20 30L52 14M20 30L56 30M20 30L52 46', 'var(--c4)', 1.5, 'none', 'class="vza1b-t-fw"') +
    ci(56, 14, 3.5, tL) + ci(60, 30, 3.5, tL) + ci(56, 46, 3.5, tL) +
    ta('pop', ci(100, 40, 5, tBD), { t: 2 }) + T(98, 61, '새 결함', 'vza1b-m');
  TS.p4 = q(4, 8, 48, 36, tP, tI) + okm(28, 26) + T(28, 61, '결함 0', 'vza1b-m') +
    ci(88, 26, 15, 'none', 'var(--c2)', 1.5, DASH) + q(77, 15, 22, 22, tAS, tA) + ta('on', nom(88, 26), { t: 3 }) + T(88, 61, '요구', 'vza1b-m');
  TS.p5 = (function () {
    var s = ln(6, 50, 114, 50, tM) + T(8, 10, '비용', 'vza1b-m', 's');
    [8, 16, 28, 40].forEach(function (h, i) {
      s += ta('gh', bar(12 + 26 * i, h, 50, i ? tBDS : tOK, i ? tBD : 'none', 18), { t: 5, dl: i * .4 });
    });
    return s + T(21, 62, '초기', 'vza1b-m') + T(99, 62, '나중', 'vza1b-m');
  })();
  TS.p6 = ci(28, 26, 14, tP, 'var(--c1)', 2) + q(77, 12, 28, 28, tP, 'var(--c3)', 'stroke-width="2"') +
    ta('go', ci(28, 56, 5, 'var(--c1)'), { dy: -30, t: 4 }) + ta('go', q(86, 51, 10, 10, 'var(--c3)'), { dy: -30, t: 4, dl: .6 });
  /* -- 테스트 하네스 6 -- */
  TS.h1 = q(38, 4, 44, 18, tP, 'var(--c1)', DASH) + T(60, 18, 'D', 'vza1b-s vza1b-b') + A(60, 22, 60, 40, tM) +
    q(38, 42, 44, 18, tP, tI) + T(60, 56, '모듈', 'vza1b-s') + ta('mv', ci(60, 24, 3.5, tA), { dy: 14, t: 2.5 });
  TS.h2 = q(38, 4, 44, 18, tP, tI) + T(60, 18, '모듈', 'vza1b-s') + A(60, 22, 60, 40, tM) +
    q(38, 42, 44, 18, tP, 'var(--c1)', DASH) + T(60, 56, 'S', 'vza1b-s vza1b-b') +
    ta('mv', ci(60, 24, 3.5, tA), { dy: 14, t: 2.5 }) + ta('mv', ci(72, 40, 3.5, tOK), { dy: -16, t: 2.5, dl: 1.25 });
  TS.h3 = (function () {
    var s = q(26, 32, 68, 28, 'var(--c2-soft)', 'var(--c2)') + q(32, 40, 18, 14, tP, tI) + q(51, 40, 18, 14, tP, tI) + q(70, 40, 18, 14, tP, tI);
    for (var i = 0; i < 3; i++) s += ta('mv', q(46, 2, 28, 18, tP, tI) + ln(50, 8, 70, 8, tM) + ln(50, 13, 64, 13, tM), { dy: 26, t: 3, dl: i });
    return s;
  })();
  TS.h4 = (function () {
    var s = q(8, 4, 104, 56, tP, tI);
    [['입력', 18], ['조건', 36], ['기대', 54]].forEach(function (r, i) {
      s += ta('pk', q(10, r[1] - 13, 100, 17, tAS), { t: 3.6, dl: i * 1.2 }) + T(16, r[1], r[0], 'vza1b-s', 's') + ln(50, r[1] - 4, 102, r[1] - 4, tM, 2);
    });
    return s;
  })();
  TS.h5 = (function () {
    var s = ta('sc', q(6, 3, 82, 18, tAS, tA), { dy: 40, t: 4.5, x: steps(3) });
    ['1', '2', '3'].forEach(function (n, i) { s += T(16, 17 + 20 * i, n, 'vza1b-s vza1b-b') + ln(28, 12 + 20 * i, 80 - 10 * (i % 2), 12 + 20 * i, tM, 2); });
    return s + gear(104, 32, 9, 'var(--c3)');
  })();
  TS.h6 = q(4, 22, 30, 24, tP, tI) + q(80, 22, 36, 24, tP, 'var(--c3)', DASH) + T(98, 38, '가짜', 'vza1b-s') + T(60, 13, '정해진 답', 'vza1b-m') +
    ta('mv', ci(36, 30, 3.5, tA), { dx: 42, t: 3 }) + ta('mv', ci(78, 40, 3.5, tOK), { dx: -42, t: 3, dl: 1.5 });
  /* -- 통합 방식: 모듈 나무 (dls = 위·가운데·아래 줄이 켜지는 지연, dash = 가짜 모듈 줄) -- */
  function itree(dls, dash) {
    var L = [[[60, 9]], [[34, 30], [86, 30]], [[20, 52], [48, 52], [72, 52], [100, 52]]], s = '';
    [[0, 0, 1, 0], [0, 0, 1, 1], [1, 0, 2, 0], [1, 0, 2, 1], [1, 1, 2, 2], [1, 1, 2, 3]].forEach(function (e) {
      var a = L[e[0]][e[1]], b = L[e[2]][e[3]]; s += ln(a[0], a[1], b[0], b[1], tL);
    });
    L.forEach(function (lv, li) {
      lv.forEach(function (p) {
        var fk = li === dash;
        s += ci(p[0], p[1], 7, tP, fk ? 'var(--c4)' : tI, 1.5, fk ? DASH : '');
        if (!fk) s += ta('on', ci(p[0], p[1], 5, tA), { t: 5, dl: dls[li] });
      });
    });
    return s;
  }
  /* -- 스프레드시트 방식 -- */
  TS.dd = ta('sc', q(7, 6, 54, 13, tAS), { dy: 39, t: 5, x: steps(4) }) + q(6, 6, 56, 52, 'none', tI) +
    ln(6, 19, 62, 19, tL) + ln(6, 32, 62, 32, tL) + ln(6, 45, 62, 45, tL) + ln(30, 6, 30, 58, tL) + A(66, 32, 84, 32, tM) + gear(100, 32, 10, 'var(--c1)');
  TS.kd = (function () {
    var s = ta('sc', q(3, 3, 80, 20, 'none', tA), { dy: 36, t: 5, x: steps(3) });
    ['입력', '클릭', '확인'].forEach(function (w, i) {
      var y = 4 + 18 * i;
      s += q(6, y + 1, 34, 16, 'var(--c4-soft)', 'var(--c4)') + T(23, y + 14, w, 'vza1b-s') + ln(46, y + 9, 78, y + 9, tM, 2);
    });
    return s + gear(102, 31, 9, 'var(--c3)');
  })();
  /* -- 기반별 -- */
  TS.bs = A(4, 32, 38, 32, tM) + q(40, 14, 40, 36, tI) + A(80, 32, 114, 32, tM) +
    ta('mv', ci(6, 32, 3.5, tA), { dx: 30, t: 3 }) + ta('mv', ci(84, 32, 3.5, tOK), { dx: 24, t: 3, dl: 1.5 }) + T(60, 62, '내부 안 봄', 'vza1b-m');
  TS.bw = q(14, 6, 92, 52, tP, tI) + pa('M20 32H44L58 18H100M44 32L58 46H100', tL, 2) +
    ta('on', pa('M20 32H44L58 18H100', tA, 2.5), { t: 5 }) + ta('on2', pa('M20 32H44L58 46H100', 'var(--c2)', 2.5), { t: 5 });
  TS.be = person(20, 14, 'var(--c3)') + ci(70, 14, 3, tL) + ci(52, 46, 3, tL) + ci(88, 22, 3, tL) +
    ta('pop', ci(100, 42, 4, tBD), { t: 4, dl: 1 }) + ta('go', mag(56, 22), { dx: 40, dy: 16, t: 4 });
  /* -- 정렬 O(n²): 막대 -- */
  var SB = 'var(--c4-soft)', SS = 'var(--c4)';
  TS.si = ln(6, 56, 114, 56, tL) + bar(16, 12, 56, SB, SS) + ta('go', bar(36, 22, 56, SB, SS), { dx: 20 }) +
    ta('go', bar(56, 32, 56, SB, SS), { dx: 20 }) + ta('go', bar(76, 18, 56, tA), { dx: -40 });
  TS.ss = ln(6, 56, 114, 56, tL) + ta('go', bar(14, 26, 56, SB, SS), { dx: 52 }) + bar(40, 34, 56, SB, SS) +
    ta('go', bar(66, 10, 56, tA) + T(73, 40, '최소', 'vza1b-m'), { dx: -52 }) + bar(92, 20, 56, SB, SS);
  TS.sb = ln(6, 56, 114, 56, tL) + q(8, 8, 52, 52, 'none', tA, DASH) + ta('go', bar(14, 30, 56, SB, SS), { dx: 26 }) +
    ta('go', bar(40, 14, 56, SB, SS), { dx: -26 }) + bar(66, 22, 56, SB, SS) + bar(92, 40, 56, SB, SS);
  /* -- 셸 · 기수 -- */
  TS.sh = (function () {
    var hs = [26, 12, 34, 18, 22, 8], s = ln(4, 50, 116, 50, tL), i;
    for (i = 0; i < 6; i++) s += bar(8 + 18 * i, hs[i], 50, 'var(--c3)', 'none', 12);
    for (i = 0; i < 3; i++) {
      var x1 = 14 + 18 * i, x2 = x1 + 54, d = 'M' + x1 + ' 14Q' + ((x1 + x2) / 2) + ' -2 ' + x2 + ' 14';
      s += pa(d, tL, 1.5) + ta('pk', pa(d, tA, 2.5), { t: 3.6, dl: i * 1.2 });
    }
    return s + T(60, 63, '간격 h', 'vza1b-m');
  })();
  TS.rx = (function () {
    var s = '';
    ['0', '1', '2'].forEach(function (dg, i) { var x0 = 8 + 38 * i; s += pa('M' + x0 + ' 34V58H' + (x0 + 28) + 'V34', 'var(--c2)', 2) + T(x0 + 14, 54, dg, 'vza1b-m'); });
    s += ta('go', T(22, 16, '21', 'vza1b-s vza1b-b'), { dx: 38, dy: 24 }) + ta('go', T(60, 16, '12', 'vza1b-s vza1b-b'), { dx: 38, dy: 24, dl: .3 }) +
      ta('go', T(98, 16, '30', 'vza1b-s vza1b-b'), { dx: -76, dy: 24, dl: .6 });
    return s;
  })();
  /* -- 퀵 · 힙 · 병합 -- */
  var QB = 'var(--c2-soft)', QS = 'var(--c2)';
  TS.qk = ln(4, 54, 116, 54, tL) + ta('go', bar(10, 40, 54, QB, QS), { dx: 60 }) + bar(30, 12, 54, QB, QS) + bar(50, 26, 54, tA) +
    ta('go', bar(70, 16, 54, QB, QS), { dx: -60 }) + bar(90, 34, 54, QB, QS) + T(57, 12, '피벗', 'vza1b-m') + ln(57, 16, 57, 26, tA, 1, DASH);
  TS.hp = (function () {
    var P = [[60, 10], [34, 30], [86, 30], [20, 52], [48, 52], [72, 52], [100, 52]], s = '';
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(function (e) { s += ln(P[e[0]][0], P[e[0]][1], P[e[1]][0], P[e[1]][1], tL); });
    P.forEach(function (p, i) { s += ci(p[0], p[1], 6, i ? tP : tOKS, i ? tI : tOK); });
    return s + ta('g2', ci(20, 52, 4.5, tA), { dx: 40, dy: -42, t: 5, x: '--ax:14px;--ay:-22px' });
  })();
  TS.mg = (function () {
    var s = '', L = [8, 16, 20], R2 = [6, 12, 20], M2 = [6, 8, 12, 16, 20, 20];
    L.forEach(function (h, i) { s += bar(8 + 14 * i, h, 24, 'var(--ok)', 'none', 10); });
    R2.forEach(function (h, i) { s += bar(74 + 14 * i, h, 24, 'var(--ok)', 'none', 10); });
    s += A(30, 27, 48, 36, tM) + A(90, 27, 72, 36, tM);
    var b = ''; M2.forEach(function (h, i) { b += bar(20 + 14 * i, h, 60, tOKS, tOK, 10); });
    return s + ta('on', b, { t: 5, dl: 1.5 });
  })();
  /* -- 정렬 1회전: 5 3 8 1 -- */
  TS.r1s = ncell(36, 20, '3') + ncell(62, 20, '8') + ta('go', ncell(10, 20, '5', 1), { dx: 78 }) + ta('go', ncell(88, 20, '1', 1), { dx: -78 });
  TS.r1b = ta('go', ncell(10, 20, '5'), { dx: 26 }) + ta('go', ncell(36, 20, '3'), { dx: -26 }) +
    ta('go', ncell(62, 20, '8', 1), { dx: 26, dl: 1 }) + ta('go', ncell(88, 20, '1'), { dx: -26, dl: 1 });
  TS.r1i = ta('go', ncell(10, 20, '5'), { dx: 26 }) + ta('go', ncell(36, 20, '3', 1), { dx: -26, dy: 0 }) + ncell(62, 20, '8') + ncell(88, 20, '1');
  /* -- 검색 -- */
  function cells7(ds) { var s = ''; ds.forEach(function (n, i) { s += q(4 + 16 * i, 14, 14, 20, tP, tI) + T(11 + 16 * i, 29, n, 'vza1b-s'); }); return s; }
  TS.bin = cells7(['1', '2', '4', '5', '7', '8', '9']) + ta('pk', '<polygon points="59,38 54,46 64,46" fill="var(--accent)"/>', { t: 4.5 }) +
    ta('pk', q(68, 40, 46, 4, 'var(--c2)'), { t: 4.5, dl: 1.5 }) + ta('pk', q(84, 14, 14, 20, tOKS, tOK) + T(91, 29, '8', 'vza1b-s vza1b-b'), { t: 4.5, dl: 3 }) +
    T(60, 61, '중간과 비교', 'vza1b-m');
  TS.lin = cells7(['7', '2', '9', '4', '1', '8', '5']) + ta('sc', q(3, 12, 16, 24, 'none', tA, 'stroke-width="2.5"'), { dx: 96, t: 6, x: steps(7) }) +
    T(60, 61, '앞에서 하나씩', 'vza1b-m');
  /* -- 해싱 함수 -- */
  TS.hd = (function () {
    var s = T(20, 16, '100', 'vza1b-s vza1b-b') + T(62, 16, '% 13', 'vza1b-s'), i;
    for (i = 0; i < 13; i++) s += q(r1(5 + 8.4 * i), 30, 8.4, 14, tP, tL);
    return s + ta('pk', q(80.6, 30, 8.4, 14, tA), { t: 4, dl: 1.4 }) + ta('mv', ci(20, 22, 3.5, tA), { dx: 64.8, dy: 15, t: 4 }) +
      T(9.2, 60, '0', 'vza1b-m') + T(84.8, 60, '9', 'vza1b-s vza1b-b') + T(110, 60, '12', 'vza1b-m');
  })();
  TS.hm = T(60, 13, '123²', 'vza1b-s') + A(60, 17, 60, 27, tM) + ta('on', q(43, 28, 34, 20, tAS, tA), { t: 4 }) +
    ['1', '5', '1', '2', '9'].map(function (dg, i) { return T(36 + 12 * i, 43, dg, 'vza1b-s vza1b-b'); }).join('') + T(60, 63, '가운데', 'vza1b-m');
  TS.hf = ta('go', q(4, 4, 30, 20, tP, tI) + T(19, 19, '34', 'vza1b-s'), { dx: 41, t: 5 }) + q(45, 4, 30, 20, tP, tI) + T(60, 19, '56', 'vza1b-s') +
    ta('go', q(86, 4, 30, 20, tP, tI) + T(101, 19, '78', 'vza1b-s'), { dx: -41, t: 5 }) +
    ta('on', T(60, 50, '= 168', 'vza1b-s vza1b-b'), { t: 5, dl: .8 });
  TS.hr = T(60, 14, '1234 (11진)', 'vza1b-s') + A(60, 18, 60, 27, tM) + ta('on', q(59, 28, 24, 20, tAS, tA), { t: 4 }) +
    ['1', '6', '1', '0'].map(function (dg, i) { return T(45 + 11 * i, 43, dg, 'vza1b-s vza1b-b'); }).join('') + T(60, 63, '아래 두 자리', 'vza1b-m');
  TS.ha = (function () {
    var a = '20260147', b = '20260392', s = ta('on', q(73, 6, 35, 42, tAS, tA), { t: 4 }), i;
    for (i = 0; i < 8; i++) s += T(18 + 12 * i, 22, a[i], 'vza1b-s' + (i < 4 ? ' vza1b-m' : '')) + T(18 + 12 * i, 42, b[i], 'vza1b-s' + (i < 4 ? ' vza1b-m' : ''));
    return s + ta('on', ln(12, 17, 60, 17, tM, 1.5) + ln(12, 37, 60, 37, tM, 1.5), { t: 4, dl: .5 }) + T(36, 61, '같음 → 버림', 'vza1b-m');
  })();
  TS.hn = (function () {
    var s = ta('sh', q(10, 16, 32, 32, tP, tI) + ci(18, 24, 2.5, tI) + ci(26, 32, 2.5, tI) + ci(34, 40, 2.5, tI), { t: 1.6 }) + A(46, 32, 62, 32, tM), i;
    for (i = 0; i < 4; i++) s += q(66 + 12 * i, 24, 11, 16, tP, tL);
    [2, 0, 3, 1].forEach(function (c, k) { s += ta('pk', q(66 + 12 * c, 24, 11, 16, tA), { t: 4, dl: k }); });
    return s + T(89, 58, '주소', 'vza1b-m');
  })();
  TS.hc = q(46, 38, 28, 22, tP, tI) + ta('pk', q(46, 38, 28, 22, tBDS, tBD), { t: 5, dl: 1.8 }) + T(60, 54, '9', 'vza1b-s vza1b-b') +
    ta('go', T(20, 16, '100', 'vza1b-s vza1b-b'), { dx: 40, dy: 20 }) + ta('go', T(100, 16, '113', 'vza1b-s vza1b-b'), { dx: -40, dy: 20 });
  TS.hy = ln(32, 40, 60, 24, tL) + ln(88, 40, 60, 24, tL) + q(50, 6, 20, 18, tP, tI) + T(60, 20, '9', 'vza1b-s vza1b-b') +
    ta('on', q(14, 40, 36, 18, tAS, tA), { t: 4 }) + T(32, 54, '100', 'vza1b-s') + ta('on', q(70, 40, 36, 18, tAS, tA), { t: 4, dl: .4 }) + T(88, 54, '113', 'vza1b-s');
  TS.ho = pa('M36 20V58H84V20', 'var(--c4)', 2) + q(39, 41, 42, 15, 'var(--c4-soft)') + q(39, 23, 42, 15, 'var(--c4-soft)') + T(18, 40, '9번', 'vza1b-m') +
    ta('go', ci(60, 4, 5, tBD), { dy: 10, t: 3 }) + ta('pk', nom(102, 22), { t: 3, dl: .9 });
  /* -- 클린 코드 원칙 -- */
  TS.c1 = (function () {
    var s = ln(8, 6, 8, 58, tL, 1, DASH);
    [[12, 10, 60], [22, 20, 50], [32, 30, 40], [42, 20, 56], [52, 10, 30]].forEach(function (r, i) {
      s += ta('on', ln(r[1] + 4, r[0], r[1] + 4 + r[2], r[0], 'var(--c1)', 2.5), { t: 5, dl: i * .3 });
    });
    return s;
  })();
  TS.c2 = q(6, 14, 32, 32, tP, tI) + q(44, 14, 32, 32, tP, tI) + q(82, 14, 32, 32, tP, tI) +
    ci(22, 30, 8, 'var(--c1)') + q(52, 22, 16, 16, 'var(--c2)') + '<polygon points="98,21 107,38 89,38" fill="var(--c3)"/>' +
    ta('pk', q(6, 14, 32, 32, 'none', tA, 'stroke-width="2.5"'), { t: 3 }) + ta('pk', q(44, 14, 32, 32, 'none', tA, 'stroke-width="2.5"'), { t: 3, dl: 1 }) +
    ta('pk', q(82, 14, 32, 32, 'none', tA, 'stroke-width="2.5"'), { t: 3, dl: 2 }) + T(60, 60, '하나에 한 일', 'vza1b-m');
  TS.c3 = T(24, 13, '변경', 'vza1b-m') + ta('sh', q(6, 20, 36, 24, tBDS, tBD) + T(24, 37, 'A', 'vza1b-s vza1b-b'), { t: 2.4 }) +
    ln(42, 32, 78, 32, tL, 1.5, 'stroke-dasharray="3 3"') + q(78, 20, 36, 24, tP, tI) + T(96, 37, 'B', 'vza1b-s vza1b-b') + okm(96, 54);
  TS.c4 = q(6, 6, 34, 22, tP, 'var(--c1)') + ln(12, 13, 34, 13, tM, 2) + ln(12, 20, 28, 20, tM, 2) +
    ta('off', q(6, 36, 34, 22, tP, 'var(--c1)') + ln(12, 43, 34, 43, tM, 2) + ln(12, 50, 28, 50, tM, 2) + A(42, 47, 68, 38, tM), { t: 5 }) +
    A(42, 17, 68, 26, tM) + ta('on2', q(72, 20, 42, 24, tOKS, tOK) + T(93, 37, '함수', 'vza1b-s'), { t: 5 });
  TS.c5 = q(38, 4, 44, 18, tAS, tA) + T(60, 18, '상위', 'vza1b-s') + ln(60, 22, 23, 38, tL) + ln(60, 22, 60, 38, tL) + ln(60, 22, 97, 38, tL) +
    [8, 45, 82].map(function (x, i) {
      return ta('on', q(x, 38, 30, 22, tP, tI) + ln(x + 5, 45, x + 25, 45, tM) + ln(x + 5, 50, x + 21, 50, tM) + ln(x + 5, 55, x + 23, 55, tM), { t: 5, dl: .6 + .3 * i });
    }).join('');
  /* -- 나쁜 코드 -- */
  var SPG = 'M6 32C24 2 36 62 52 30S80 2 66 44S28 60 44 18S98 8 114 34';
  TS.bsp = pa(SPG, tBDS, 4) + pa(SPG, tBD, 2, 'none', 'class="vza1b-t-fw"');
  TS.bal = q(30, 6, 50, 52, tP, tM, DASH) + lns(36, 16, [30, 22, 36, 18], 10, tL) + pa('M62 6L56 20L64 30L58 44', tM, 1.5) +
    ta('pop', '<text x="100" y="38" text-anchor="middle" style="font-size:24px;font-weight:700;fill:var(--bad)">?</text>', { t: 3 });
  /* -- 고치는 방법 -- */
  TS.fr = ta('go', q(12, 6, 18, 10, 'var(--c1)'), { dx: -4, dy: 21 }) + ta('go', q(40, 46, 18, 10, 'var(--c1)'), { dx: -10, dy: -19 }) +
    ta('go', q(54, 12, 18, 10, 'var(--c1)'), { dx: -2, dy: 15 }) + A(78, 32, 92, 32, tM) + okm(104, 32) + T(104, 56, '유지', 'vza1b-m');
  TS.fv = q(6, 6, 26, 12, tP, 'var(--c2)') + q(6, 32, 26, 12, tP, 'var(--c2)') + ln(19, 18, 19, 32, 'var(--c2)') +
    q(80, 6, 34, 52, tP, tI) + lns(86, 16, [22, 16, 20, 12], 10) + A(76, 25, 38, 25, tM) + ta('mv', ci(74, 25, 3.5, tA), { dx: -32, t: 3 }) +
    T(19, 61, '설계', 'vza1b-m');
  TS.fe = q(4, 18, 32, 28, tL) + pa('M22 18L16 30L24 38L18 46', tM, 1.5) + gear(60, 32, 9, 'var(--c3)') + q(84, 18, 32, 28, tOKS, tOK) +
    ta('mv', ci(38, 32, 3, tA), { dx: 8, t: 2.4 }) + ta('mv', ci(72, 32, 3, tA), { dx: 8, t: 2.4, dl: 1.2 });
  /* -- 재사용 -- */
  TS.ru1 = q(30, 46, 60, 12, 'var(--c1)') + q(30, 32, 28, 12, 'var(--c1)') + q(62, 32, 28, 12, 'var(--c1)') +
    ta('go', q(44, 4, 32, 12, tAS, tA), { dy: 16, t: 4 });
  TS.ru2 = q(6, 14, 36, 34, 'none', 'var(--c2)', 'stroke-dasharray="4 3"') + ci(24, 31, 8, 'none', 'var(--c2)') + T(24, 62, '패턴', 'vza1b-m') +
    A(46, 31, 62, 31, tM) + ci(84, 20, 8, 'var(--c2-soft)', 'var(--c2)') + ci(84, 44, 8, 'var(--c2-soft)', 'var(--c2)') +
    ta('mv', ci(24, 31, 8, 'var(--c2-soft)', 'var(--c2)'), { dx: 60, dy: -11, t: 4 }) + ta('mv', ci(24, 31, 8, 'var(--c2-soft)', 'var(--c2)'), { dx: 60, dy: 13, t: 4, dl: 2 });
  /* -- 유지보수 종류 -- */
  TS.m1 = q(20, 6, 60, 52, tP, tI) + lns(28, 16, [40, 30, 44, 26], 11) + ta('off', ci(64, 27, 5, tBD), { t: 5 }) + ta('on2', okm(100, 30), { t: 5 });
  TS.m2 = q(40, 8, 40, 24, tAS, tA) + ln(60, 32, 60, 40, tM) +
    ta('off', q(10, 40, 100, 18, 'var(--c2-soft)', 'var(--c2)') + T(60, 54, '환경 A', 'vza1b-s'), { t: 5 }) +
    ta('on2', q(10, 40, 100, 18, 'var(--c4-soft)', 'var(--c4)') + T(60, 54, '환경 B', 'vza1b-s'), { t: 5 });
  TS.m3 = q(8, 12, 80, 40, tP, tI) + q(14, 20, 20, 24, 'var(--c3)') + q(38, 20, 20, 24, 'var(--c3)') + q(62, 20, 20, 24, 'none', tL, DASH) +
    ta('go', q(96, 20, 20, 24, tOK) + T(106, 37, '+', 'vza1b-b'), { dx: -34, t: 4 });
  TS.m4 = (function () {
    var s = pa('M28 30Q60 2 92 30Z', 'var(--c4)', 1.5, 'var(--c4-soft)') + ln(60, 30, 60, 40, 'var(--c4)', 2) + q(44, 40, 32, 18, tP, tI);
    [[14, 52], [40, 14], [60, 9], [80, 14], [106, 52]].forEach(function (d, i) { s += ta('mv', ln(d[0], 0, d[0], 5, 'var(--c2)', 2), { dy: d[1], t: 1.6, dl: i * .3 }); });
    return s;
  })();
  /* -- 인터페이스 데이터 · 통신 -- */
  TS.js = T(10, 16, '{', 'vza1b-s', 's') + ta('pk', q(16, 22, 44, 18, tAS), { t: 4 }) + T(18, 36, '"속성"', 'vza1b-s', 's') + T(64, 36, ':', 'vza1b-s', 's') +
    ta('pk', q(70, 22, 34, 18, tOKS), { t: 4, dl: 1 }) + T(72, 36, '"값"', 'vza1b-s', 's') + T(10, 56, '}', 'vza1b-s', 's');
  TS.xm = ta('pk', q(6, 4, 50, 18, tAS), { t: 4 }) + T(10, 18, '&lt;태그&gt;', 'vza1b-s', 's') + T(24, 37, '값', 'vza1b-s', 's') +
    ta('pk', q(6, 42, 58, 18, tAS), { t: 4, dl: 1 }) + T(10, 56, '&lt;/태그&gt;', 'vza1b-s', 's');
  TS.aj = q(4, 4, 76, 56, tP, tI) + ln(4, 13, 80, 13, tI) + q(10, 18, 64, 12, tL) + q(10, 34, 30, 20, tL) + q(44, 34, 30, 20, tL) +
    ta('pk', q(44, 34, 30, 20, tAS, tA), { t: 3, dl: 1.7 }) + q(98, 22, 18, 26, tP, tI) + ln(102, 30, 112, 30, tM) + ln(102, 36, 112, 36, tM) +
    ta('mv', ci(96, 44, 3.5, tA), { dx: -30, t: 3 });
  TS.rs = T(60, 14, '/items/1', 'vza1b-s') + [['GET', 6, 20], ['POST', 62, 20], ['PUT', 6, 42], ['DELETE', 62, 42]].map(function (m, i) {
    var ch = function (f, s) { return q(m[1], m[2], 52, 18, f, s) + T(m[1] + 26, m[2] + 13.5, m[0], 'vza1b-s vza1b-b'); };
    return ch(tP, 'var(--c2)') + ta('pk', ch(tAS, tA), { t: 4, dl: i });
  }).join('');
  /* -- 웹 서비스 -- */
  TS.soap = q(2, 20, 20, 24, tP, tI) + q(98, 20, 20, 24, tP, tI) + ln(22, 32, 98, 32, tL) +
    ta('go', q(26, 21, 40, 22, tP, 'var(--c3)') + pa('M26 21L46 34L66 21', 'var(--c3)'), { dx: 28, t: 4 }) + T(60, 61, 'XML 메시지', 'vza1b-m');
  TS.wsdl = q(30, 4, 60, 56, tP, tI) + T(60, 20, '명세', 'vza1b-s vza1b-b') +
    [30, 40, 50].map(function (y, i) { return ln(38, y, 82, y, tL, 2) + ta('pk', ln(38, y, 82 - 8 * i, y, 'var(--c3)', 2.5), { t: 3, dl: i }); }).join('');
  TS.uddi = q(2, 9, 16, 14, tP, tI) + q(102, 41, 16, 14, tP, tI) + q(44, 8, 32, 48, tP, 'var(--c3)') + ln(44, 24, 76, 24, 'var(--c3)') + ln(44, 40, 76, 40, 'var(--c3)') +
    ta('mv', ci(20, 16, 3.5, tA), { dx: 30, t: 3 }) + ta('mv', ci(78, 48, 3.5, tOK), { dx: 22, t: 3, dl: 1.5 }) +
    T(20, 62, '등록', 'vza1b-m') + T(100, 34, '검색', 'vza1b-m');

  /* 1. 개발 표준 · 프레임워크 */
  V['개발 표준 · 프레임워크'] = vz(
    sec('소프트웨어 개발 표준', stdFig() +
      cap(k('ISO/IEC 12207') + ' = 생명주기 프로세스 · CMMI = 조직 프로세스 성숙도 5단계 · SPICE (ISO/IEC 15504) = 프로세스 능력 평가 6단계(0~5)')),
    sec('12207 프로세스 3묶음', row('c3', [
      box('기본', '획득·공급·개발·운영·유지보수', 'c1'),
      box('지원', '문서화·형상관리·품질보증·검증·확인·합동검토·감사·문제해결', 'c2'),
      box('조직', '관리·기반구조·개선·교육', 'c3')
    ])),
    sec('테일러링 절차', flow(['프로젝트 특성 정의', '표준 프로세스 선정·검증', '상위 커스터마이징', '세부 커스터마이징', '문서화'], true)),
    sec('개발 프레임워크 = 반제품 뼈대', box('공통 기능·구조를 미리 만든 뼈대', '디자인 패턴을 모은 반제품 · 아키텍처(구조 설계도)와는 다른 말', 'hl') +
      pills([k('모듈화'), k('재사용성'), k('확장성'), k('제어의 역흐름(IoC)')]) +
      cap('결합도는 <b>낮춘다</b> (강한 결합은 특성이 아님)')),
    sec('누가 흐름을 쥐나', libFig() +
      cap('라이브러리 = 개발자가 필요할 때 <b>호출</b> · 프레임워크 = 프레임워크가 흐름을 쥐고 개발자 코드를 호출')),
    sec('예', pills(['Spring(Java)', '<b>전자정부 표준프레임워크</b> (Spring 기반, 공공)', '.NET Framework', 'Django(Python)'])),
    sec('효과', pills(['품질 보증', '개발 용이', '변경 용이', '유지보수 비용 감소', '재사용으로 중복 비용 감소', '상호 운용성 향상']) +
      cap('복잡도·특정 기술(선행 사업자) 종속은 <b>줄어든다</b> — 늘어난다고 하면 틀림')),
    trap('IoC = 흐름 제어권이 개발자가 아니라 <b>프레임워크</b>에.'),
    trap('12207 = <b>생명주기</b>, 15504 = <b>프로세스 평가</b>.')
  );

  /* 2. 단위 모듈 구현 · IDE · 협업 도구 */
  V['단위 모듈 구현 · IDE · 협업 도구'] = vz(
    sec('단위 모듈', box('한 기능을 하는 가장 작은 구현 단위', '', 'hl') + pills(['독립 컴파일', '재사용', '교체 가능'])),
    sec('구현 단계 작업 순서', flow(['코딩 계획', '코딩', '컴파일', '코드 테스트'], true)),
    sec('구현 순서', flow(['단위 기능 명세서 작성', '입·출력 기능 구현', '알고리즘 구현'], true)),
    sec('단위 모듈 테스트 (모듈 하나 따로)', pills(['주로 화이트박스', '드라이버·스텁·목 객체로 주변 대신']) +
      box('도구 ' + k('xUnit'), 'JUnit · NUnit · CppUnit', 'c2') +
      '<div class="vz-h" style="font-size:.9375rem">' + k('TDD') + ' (테스트 주도 개발) 순서</div>' +
      flow([['테스트를 <b>먼저</b> 작성', '', 'c3'], ['통과할 코드 작성', '', 'c3'], ['리팩토링', '', 'c3']], true)),
    sec('IDE (통합 개발 환경)', box('코딩·컴파일·디버깅·배포를 한 프로그램에서', '', 'c1') +
      pills(['편집', '컴파일 = 고급 언어 → <b>저급 언어(기계어)</b>', '디버깅 = 버그 찾아 고침', '배포 = 사용자에게 전달', '형상관리·DB 연동']) +
      pills([k('Eclipse') + ' (Java, 오픈소스)', 'IntelliJ IDEA', 'Visual Studio (MS)', 'Xcode (Apple)', 'Android Studio'])),
    sec('협업 도구 (함께 일하기)', row('c2', [
      box('일정·이슈 관리', 'Jira · Trello · Redmine', 'c3'),
      box('대화·정보 공유', 'Slack · Microsoft Teams · Confluence · Notion', 'c3'),
      box('소스 공유', 'GitHub · GitLab', 'c3'),
      box('디자인 공유', 'Figma · Zeplin', 'c3')
    ])),
    tsec('셋 구분', row('c3', [
      tb(TS.ide, 'IDE', '개발 작업대', 'c1'),
      tb(TS.col, '협업 도구', '사람 사이 소통', 'c3'),
      tb(TS.bld, '빌드 도구', 'Maven·Gradle = 빌드 자동화', 'c4')
    ])),
    trap('IDE · 협업 도구 · 빌드 도구를 섞어 낸다.')
  );

  /* 3. 형상 관리 (SCM) */
  V['형상 관리 (SCM)'] = vz(
    sec('', box('개발 중 변경 사항 관리', '산출물을 버전으로 관리', 'hl')),
    sec('절차', flow([
      '형상 식별', '버전 제어',
      ['형상 통제', '변경 요구 검토·승인(CCB) → 기준선(Baseline) 반영', 'c2'],
      ['형상 감사', '기준선 무결성 평가', 'c3'],
      '형상 기록(보고)'], true)),
    sec('도구', topoFig('scmt', ['cs', 'dist'], ['중앙 집중', '분산'], '중앙 집중은 서버 저장소 하나에 모두 연결, 분산은 각자 로컬 저장소를 두고 원격에 반영') +
      cap('중앙 집중 = ' + k('CVS, SVN') + ' · 분산 = ' + k('Git'))),
    sec('용어: 저장소 ↔ 작업 공간, 파일이 가는 방향', pic('scm', '360 240', 460, '저장소와 작업 공간 사이에서 Import, 체크아웃, 체크인·커밋, 동기화, Export 가 파일을 옮기는 방향',
      slots('scm', 5, 1.4),
      cyl(12, 36, 96, 146, 'var(--c2-soft)', 'var(--c2)') +
      T(60, 100, '저장소', 'vza1b-b') + T(60, 122, '최신 버전', 'vza1b-m') + T(60, 140, '변경 내역', 'vza1b-m') +
      R(252, 36, 96, 112, 'fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"') +
      '<line x1="300" y1="148" x2="300" y2="162" stroke="var(--c4)" stroke-width="2"/><line x1="280" y1="162" x2="320" y2="162" stroke="var(--c4)" stroke-width="2"/>' +
      T(300, 92, '내 작업', 'vza1b-b') + T(300, 110, '공간', 'vza1b-b') +
      G(0, A(250, 54, 112, 54) + T(180, 46, 'Import', 'vza1b-c vza1b-b') + D(244, 54, 0, -126, 0)) +
      G(1, A(112, 88, 250, 88) + T(180, 80, '체크아웃', 'vza1b-c vza1b-b') + D(118, 88, 1, 126, 0)) +
      G(2, A(250, 122, 112, 122) + T(180, 114, '체크인 · 커밋', 'vza1b-c vza1b-b') + D(244, 122, 2, -126, 0)) +
      G(3, A(112, 156, 250, 156) + T(180, 148, '동기화(Update)', 'vza1b-c vza1b-b') + D(118, 156, 3, 126, 0)) +
      G(4, '<line x1="60" y1="184" x2="60" y2="214" stroke="currentColor" stroke-width="2"/>' + A(60, 214, 118, 214) +
        T(88, 207, 'Export', 'vza1b-c vza1b-b') + R(120, 198, 232, 32, 'class="vza1b-r" stroke="currentColor" stroke-width="1.5"') +
        T(236, 219, '파일만 꺼냄 (관리 정보 뺌)', 'vza1b-c') + D(64, 214, 4, 48, 0))) +
      cap('저장소 = 최신 버전 파일·변경 내역 보관<br>Import = 빈 저장소에 처음 파일 복사 · Export = 관리 정보 빼고 파일만 꺼내기<br>' +
        '체크아웃 = 저장소에서 파일 받아오기 · 체크인 = 수정한 파일을 새 버전으로 갱신<br>' +
        '커밋 = 변경을 저장소에 확정 (충돌 시 diff로 해결) · 동기화(Update) = 내 작업 공간을 저장소 최신본으로')),
    sec('빌드 자동화', pills(['Ant', 'Maven', 'Gradle', '<b>Jenkins</b> (CI 서버)'])),
    sec('형상 관리가 아닌 것', pills(['개발 비용 관리 → 프로젝트 관리', '정규화 → DB 설계', 'Ant·Maven·Gradle → 빌드 도구', 'chief programmer team → 개발 팀 구성 방식'])),
    trap('변경 요구는 <b>즉시</b> 반영하지 않는다 — CCB 검토·승인 뒤 기준선에.')
  );

  /* 4. 패키징 · DRM */
  V['패키징 · DRM'] = vz(
    sec('패키징 원칙', row('c3', [box('<b>사용자 중심</b>', '', 'hl'), box('신규·변경 이력 관리', '', 'c2'), box('다양한 환경 고려', '이기종 연동 · 내부 콘텐츠 암호화', 'c3')])),
    sec('릴리즈 노트 항목', npills(['헤더', '개요', '목적', '이슈 요약', '재현 항목', '수정·개선 내용', '사용자 영향도', 'SW 지원 영향도', '노트', '면책 조항', '연락처'])),
    sec('DRM 구성: 콘텐츠가 가는 길', drmFig() +
      cap('콘텐츠 제공자 = 저작권자 · 패키저 = 콘텐츠 + 메타데이터를 배포 단위로 묶음<br>' +
        '보안 컨테이너 = 원본을 안전하게 유통하는 전자 보안 장치 · 콘텐츠 분배자 = 암호화 콘텐츠 유통 (쇼핑몰 등)<br>' +
        'DRM 컨트롤러 = 배포된 콘텐츠 이용 권한 통제 · 클리어링 하우스 = 라이선스·키 관리')),
    sec('DRM 기술', pills(['암호화', '키 관리', '암호화 파일 생성', '식별 기술', '저작권 표현', '정책 관리', '크랙 방지(난독화)', '인증', '라이선스 발급']) +
      cap('목적 = 불법 복제·유통 <b>방지</b> · 방화벽, 오류 감지·복구, 데이터 웨어하우스는 DRM이 아님')),
    sec('설치·사용자 매뉴얼', flow(['목차', '개요', '기본 사항', '설치 절차', '…']))
  );

  /* 5. 애플리케이션 배포 · 모니터링 도구 */
  V['애플리케이션 배포 · 모니터링 도구'] = vz(
    sec('패키징 절차', flow(['기능 식별', '모듈화', '빌드 진행', '사용자 환경 분석', '패키징 적용 시험', '패키징 변경 개선'], true)),
    sec('배포 도구 (패키징 도구)', box('배포용 설치 파일 생성', '콘텐츠 <b>암호화·보안</b> 처리 (DRM 연계)', 'hl') +
      pills(['반영할 OS·하드웨어 환경', '내부 콘텐츠 암호화', '이기종 연동', '사용자 편의성', '알맞은 암호 알고리즘'])),
    sec('배포 자동화 (CI/CD)', flow(['빌드', '테스트', '배포']) + pills(['Jenkins', 'GitLab CI'])),
    tsec('모니터링 도구 = 운영 중 동작·성능 감시', row('c2', [
      tb(TS.chg, '변경 관리', ['변경의 영향 분석', 'ChangeMiner'], 'c1'),
      tb(TS.apm, '성능 관리(APM)', ['트랜잭션 수·응답 시간·자원 사용', '리소스: Nagios · Zabbix · Cacti', '엔드투엔드: VisualVM · ' + k('Jennifer, Scouter')], 'c2'),
      tb(TS.sta, '정적 분석', ['실행 없이 코드 검사', 'PMD · Cppcheck · SonarQube · Checkstyle'], 'c3'),
      tb(TS.dyn, '동적 분석', ['실행하며 결함·메모리 누수', 'Avalanche · Valgrind'], 'c4')
    ])),
    trap('Jennifer·Scouter = 성능 감시(APM). Avalanche·Valgrind = <b>동적</b> 분석.')
  );

  /* 6. 제품 SW 매뉴얼 작성 */
  V['제품 SW 매뉴얼 작성'] = vz(
    sec('두 매뉴얼', vs(
      box('설치 매뉴얼', ['처음 설치하는 사용자 기준', '단계별 + 화면 캡처'], 'c1'),
      box('사용자 매뉴얼', '설치 후 기능 사용법', 'c2'))),
    sec('설치 매뉴얼 구성', flow([
      ['서문', '문서 이력, 설치 도구 구성'],
      ['기본 사항', '제품 개요, 설치 파일, 시스템 환경'],
      '설치 절차', '설치 후 확인', '삭제(Uninstall) 방법', 'FAQ·고객 지원'])),
    sec('설치 매뉴얼 작성 순서', flow([k('기능 식별'), k('UI 분류'), k('설치·백업 파일 확인'), k('Uninstall 절차 확인'), k('이상 Case 확인'), k('최종 매뉴얼 적용')], true)),
    sec('사용자 매뉴얼 구성', pills(['화면·UI 설명', '주요 기능', '설정 방법', '구동 환경', '사용 시 주의사항', '<b>관리 정보</b>(버전·빌드 번호)', '고객 지원', '준수 정보(저작권)'])),
    sec('사용자 매뉴얼 작성 순서', flow([k('작성 지침 정의'), k('구성 요소 정의'), k('구성 요소별 내용 작성'), k('검토')], true)),
    trap('개발자가 아니라 <b>사용자 관점</b>. 문제 대처(이상 Case·FAQ)도 넣는다.'),
    trap('개발 기간·소스 코드 구조처럼 <b>사용자에게 필요 없는 정보</b>는 넣지 않는다.')
  );

  /* 7. 소프트웨어 품질 표준 */
  V['소프트웨어 품질 표준'] = vz(
    sec('품질 특성', '<div class="vz-stack">' +
      '<div class="vz-layer"><span class="vz-lv">9126</span>' + pills([k('기능성'), k('신뢰성'), k('사용성'), k('효율성'), k('유지보수성'), k('이식성')]) + '</div>' +
      '<div class="vz-layer hl"><span class="vz-lv">25010</span><div>' + pills(['위 6개', '+ ' + k('호환성'), '+ ' + k('보안성'), '= 총 8개']) + '</div></div>' +
      '</div>'),
    tsec('특성 뜻', row('c2', [
      tb(TS.qf, '기능성', '요구한 기능을 제공', 'c1'),
      tb(TS.qr, '신뢰성', '오류 없이 정확하게 동작 유지', 'c1'),
      tb(TS.qu, '사용성', '쉽게 배우고 쓸 수 있음', 'c1'),
      tb(TS.qe, '효율성', '시간·자원 대비 성능', 'c1'),
      tb(TS.qm, '유지보수성', '수정·개선이 쉬움', 'c1'),
      tb(TS.qp, '이식성', '다른 환경으로 옮겨도 동작', 'c1'),
      tb(TS.qc, '호환성', '다른 시스템과 정보 교환·공존', 'hl'),
      tb(TS.qs, '보안성', '허가 안 된 접근 차단', 'hl')
    ])),
    sec('하위 특성 함정', row('c2', [
      box('기능성 하위', '적합성 · 정확성 · 상호 운용성 · 보안성 · 준수성', 'c1'),
      box('사용성 하위', '이해성 · <b>학습성</b> · 운용성', 'c2')
    ])),
    sec('그 밖의 품질 목표', row('c2', [
      box(k('재사용성'), '일부를 <b>다른 시스템</b>에서 다시 씀', 'c3'),
      box('개발자 관점 항목', '정확성 · 무결성 · 신뢰성 · 사용성 · 유지보수성 (간결성은 아님)', 'c3'),
      box('잘 만든 SW', '<b>사용자 수준에 맞는</b> 인터페이스 · 신뢰성 · 유지보수 쉬움 · 충분한 테스트', 'c3')
    ])),
    sec('통합 표준', isoFig() + cap('9126 (품질 특성) + 14598 (품질 평가 절차) + 12119 (패키지 SW 품질 요구사항·테스트) → <b>25000 (SQuaRE)</b>로 통합') +
      pills(['2500n 품질 관리', '2501n 품질 <b>모델</b>', '2502n 품질 <b>측정</b> (내부·외부·사용 품질)', '2503n 품질 요구', '2504n 품질 평가'])),
    sec('헷갈림 주의', box('ISO/IEC 12207', ['소프트웨어 생명주기 프로세스 표준', '기본 = 획득·공급·개발·운영·유지보수 (성능 평가 없음)'], 'c4')),
    sec('분석 도구', vs(box('정적', 'pmd · checkstyle · SonarQube · cppcheck', 'c1'), box('동적', 'Avalanche · Valgrind', 'c2')))
  );

  /* 8. 버전 관리 방식 · 빌드 도구 */
  V['버전 관리 방식 · 빌드 도구'] = vz(
    sec('버전 관리 3방식', topoFig('vc3', ['shared', 'cs', 'dist'], ['공유 폴더', '클라이언트/서버', '분산 저장소'],
      '공유 폴더는 약속된 폴더에 복사, 클라이언트/서버는 중앙 서버 저장소 하나, 분산 저장소는 각자 로컬 저장소에 커밋 후 원격에 반영') +
      cap('공유 폴더 = 약속된 공유 폴더에 복사 · SCCS · RCS · PVCS · QVCS<br>' +
        '클라이언트/서버 = <b>중앙 서버</b> 저장소 하나, 서버 장애 시 작업 곤란(!) · ' + k('CVS, SVN') + ' · Clear Case<br>' +
        '분산 저장소 = 각자 <b>로컬 저장소</b>에 커밋 → 원격 반영 · ' + k('Git') + ' · Mercurial · Bazaar') +
      row('c2', [
        box(k('RCS'), '파일 <b>잠금</b>으로 동시 수정 방지 · 변경 이력 추적 · 병합', 'c1'),
        box('체크인 / 롤백', '체크인 = 저장소를 <b>새 버전</b>으로 갱신 · 롤백 = 이전 상태로 되돌림', 'c2')
      ])),
    sec('Git 흐름', fl('<div class="vz-flow">' + box('작업 폴더') + arr('<code>add</code>→') + box('스테이징 영역') +
      arr('<code>commit</code>→') + box('로컬 저장소', '', 'hl') + arr('<code>push</code>→') + box('원격 저장소', '', 'c2') + '</div>')),
    sec('그 외 명령', row('c2', [
      box('<code>clone</code> 원격 복제', '예) <code>git clone URL</code> 처음 한 번, 저장소 통째로 내 PC 에', 'c1'),
      box('<code>pull</code> 가져와 병합', '예) <code>git pull</code> = <code>fetch</code>(받기) + <code>merge</code>(합치기)', 'c1'),
      box('<code>fetch</code> 가져오기만', '예) <code>git fetch</code> 원격 변경을 받지만 내 파일은 그대로', 'c1'),
      box('<code>branch</code> 갈래', '예) <code>git branch feat</code> feat 갈래 만들기', 'c3'),
      box('<code>merge</code> 병합', '예) <code>git merge feat</code> feat 갈래를 지금 갈래에 합침', 'c3'),
      box('<code>status</code> · <code>log</code>', '예) <code>git status</code> 바뀐 파일 · <code>git log</code> 커밋 기록', 'c3')
    ]) +
      '<div class="vz-box hl"><div class="vz-h">예시 한 줄로 읽기</div><div class="vz-d">동료가 push 한 내용을 받으려면 <code>git pull</code>. <code>git fetch</code> 만 하면 받기만 해서 내 파일은 안 바뀌고, <code>merge</code> 까지 해야 반영된다.</div></div>' +
      trap('<b>clone</b> = 처음 한 번 저장소 <b>통째로</b> 복사, <b>pull</b> = 이미 있는 저장소에 <b>새 변경만</b> 받아 합침.')),
    sec('빌드 자동화 도구', row('c2', [
      box(k('Ant'), 'Apache · XML(build.xml) · 규칙 적음', 'c1'),
      box(k('Maven'), 'Apache · <b>pom.xml</b> · 의존성 자동 관리', 'c2'),
      box(k('Gradle'), 'Groovy·Kotlin · <b>안드로이드 기본</b> · 증분 빌드', 'c3'),
      box(k('Jenkins'), 'Java 기반 <b>CI 서버</b> · 웹 화면 · Git·SVN 연동', 'c4')
    ])),
    trap('Git <code>commit</code> = <b>로컬</b>에만, 원격은 <code>push</code>. SVN commit = 바로 중앙 서버.'),
    trap('Groovy·안드로이드 = <b>Gradle</b> (Jenkins 아님). Kerberos = 인증 프로토콜이지 빌드 도구가 아니다.')
  );

  /* 9. 테스트 기본 원리 */
  V['테스트 기본 원리'] = vz(
    tsec('원리', row('c2', [
      tb(TS.p1, '결함 <b>있음</b>을 밝힘', '결함 없음 증명 불가', 'c1'),
      tb(TS.p2, '완벽한 테스트 불가능', '', 'c1'),
      tb(TS.p3, k('살충제 패러독스'), '같은 테스트 반복 → 새 결함 못 찾음 → 케이스 주기적 개선', 'c2'),
      tb(TS.p4, k('오류-부재의 궤변'), '결함 없어도 요구사항 못 맞추면 품질 낮음', 'c2'),
      tb(TS.p5, '초기 집중', '개발 초기부터 테스트 → 결함 비용 감소', 'c3'),
      tb(TS.p6, '정황 의존', 'SW 성격·상황에 따라 테스트 방법이 다름', 'c3')
    ])),
    sec(k('결함 집중') + ' (파레토 법칙)', paretoFig() + cap('20% 모듈에서 80% 결함 = <b>Pareto</b> 법칙 (Brooks 법칙 = 늦은 프로젝트에 사람 더 넣으면 더 늦어짐, 다른 말)')),
    sec('오류가 고장이 되기까지', flow([['실수', 'Error · Mistake (사람)', 'c1'], ['결함', 'Fault · Defect (코드 속)', 'c2'], ['고장', 'Failure (실행 중)', 'c3']], true) +
      vs(box('테스트', '오류를 <b>찾는다</b>', 'c1'), box('디버깅', '원인을 밝혀 <b>고친다</b>', 'c2'))),
    sec('검증 vs 확인', vs(
      box('검증 Verification', ['제품을 <b>올바르게</b> 만드는가', '개발자 관점'], 'c1'),
      box('확인 Validation', ['<b>올바른 제품</b>인가', '사용자 관점'], 'c2')))
  );

  /* 10. 화이트박스 vs 블랙박스 */
  V['화이트박스 vs 블랙박스'] = vz(
    sec('두 방식', wbFig() + vs(
      box('화이트박스 (구조)', ['내부 논리·소스코드 보며', k('기초 경로 검사'), '제어 구조 검사: 조건 · 루프 · 데이터 흐름', '실행하는 <b>동적</b> 테스트 · 커버리지로 데이터 선택'], 'c1'),
      box('블랙박스 (명세)', ['요구사항 기능만 보고', k('동치(동등) 분할'), k('경계값 분석'), '원인-효과 그래프', '오류 예측', '비교 검사'], 'c2'))),
    sec('커버리지 (화이트박스) — 예) <code>if (x &gt; 0 || y &gt; 0) print("A");</code> · 입력 (x, y)', row('c2', [
      box('구문(문장)', '모든 문장 1번 이상<span class="vz-ex">예) (1, 0) 한 번 → print 까지 실행, <b>1개</b></span>', 'c3'),
      box('결정(분기)', '각 분기 참/거짓 1번 이상<span class="vz-ex">예) (1, 0) 참 + (0, 0) 거짓 → <b>2개</b></span>', 'c3'),
      box('조건', '각 개별 조건식 참/거짓<span class="vz-ex">예) (1, 0) + (0, 1) → x·y 각각 참/거짓 한 번씩</span>', 'c3'),
      box('조건/결정', '결정 + 조건 커버리지 둘 다<span class="vz-ex">예) (1, 1) 참 + (0, 0) 거짓 → <b>2개</b>로 둘 다</span>', 'c3'),
      box('<b>MC/DC</b>', '각 조건이 독립적으로 결과에 영향<span class="vz-ex">예) (0, 0)·(1, 0)·(0, 1) → x 만, y 만 바꿔도 결과가 바뀜, <b>3개</b></span>', 'hl'),
      box('다중 조건', '모든 조합<span class="vz-ex">예) (0,0) (0,1) (1,0) (1,1) → 2² = <b>4개</b></span>', 'c3')
    ]) +
      trap('조건 커버리지 (1, 0)·(0, 1) 은 결과가 <b>둘 다 참</b> → 거짓 분기를 안 거쳐서 결정 커버리지는 <b>못</b> 채움.')),
    sec('기법 뜻', row('c2', [
      box(k('기초 경로'), 'McCabe 순환 복잡도로 기본 경로를 정해 모두 실행<span class="vz-ex">V(G) = 간선 − 노드 + 2 · 예) 간선 7, 노드 5 → <b>4</b> · 기본 경로는 사이클(반복) <b>허용</b></span>', 'c1'),
      box(k('동치 분할'), '입력을 유효·무효 그룹으로 나눠 대표값만<span class="vz-ex">예) 요금 나이 0~12 / 13~64 / 65~ / 음수(무효) → <code>7, 30, 70, -3</code> 하나씩</span>', 'c2'),
      box(k('경계값 분석'), '경계 근처 값 (오류가 경계에 많음)<span class="vz-ex">예) 에어컨 18~30도 → <code>17, 18, 30, 31</code> 경계와 바로 바깥</span>', 'c2'),
      box('원인-효과 그래프', '입력(원인)·출력(효과) 관계를 그래프로 → 케이스 선정<span class="vz-ex">예) 회원 AND 쿠폰 → 할인, 둘 중 하나 없으면 정가</span>', 'c2'),
      box('오류 예측', '경험으로 오류 날 만한 곳을 찾음<span class="vz-ex">예) 빈 칸, 0, 아주 긴 글자를 일부러 넣어 봄</span>', 'c2'),
      box('비교 검사', '여러 버전에 같은 입력 → 결과 비교<span class="vz-ex">예) 옛 계산기·새 계산기에 같은 값 → 답이 같은지</span>', 'c2')
    ]) +
      '<div class="vz-box hl"><div class="vz-h">예시 한 줄로 읽기 (요금 나이 0~12 어린이)</div><div class="vz-d">동치 분할은 구간마다 <b>하나</b>(<code>7</code>), 경계값 분석은 <b>끝과 바로 바깥</b>(<code>-1, 0, 12, 13</code>).</div></div>'),
    trap('경계값 분석·동치 분할 = 블랙박스. 기초 경로 = 화이트박스.'),
    trap('구간 <b>한가운데</b> 값은 경계값이 아니다. 루프 안 문장이 안 도는 오류는 블랙박스로 못 찾는다(화이트박스).')
  );

  /* 11. 테스트 도구 · 오라클 */
  V['테스트 도구 · 오라클'] = vz(
    tsec('테스트 하네스 구성', row('c3', [
      tb(TS.h1, '테스트 드라이버', '상위 모듈 대신 하위 모듈 호출 (상향식)', 'c1'), tb(TS.h2, '테스트 스텁', '하위 모듈 대신하는 가짜 (하향식)', 'c1'), tb(TS.h3, '테스트 슈트', '케이스 묶음', 'c2'),
      tb(TS.h4, '테스트 케이스', '입력·조건·기대 결과', 'c2'), tb(TS.h5, '테스트 스크립트', '자동화 실행 절차', 'c3'), tb(TS.h6, '목 오브젝트', '미리 정한 조건대로 행동하는 가짜 객체', 'c3')
    ])),
    sec('테스트 케이스 구성', pills(['식별자', '테스트 항목', '입력값', '기대 결과', '환경', '절차'])),
    sec('테스트 오라클 = 기대 결과 판단 기준 (미리 정한 참값과 비교)', orcFig() +
      cap(k('참') + ' 오라클 = 모든 입력에 기대 결과 · 모든 오류 검출<br>' + k('샘플링') + ' 오라클 = 특정 몇 개 입력에만<br>' +
        k('추정(휴리스틱)') + ' 오라클 = 샘플링 + 나머지는 추정<br>' + k('일관성 검사') + ' 오라클 = 변경 전후 결과 비교')),
    sec('자동화 도구', pills(['정적 분석 (코드 실행 X)', '테스트 실행', '<b>성능 테스트</b> = 가상 사용자로 처리량·응답 시간·자원 사용률', '테스트 통제'])),
    sec('테스트 데이터 자동 생성 방법', pills(['자료 흐름도', '기능 테스트', '입력 도메인 분석', '랜덤 테스트']) + cap('스텁·드라이버는 생성 방법이 아니라 통합 테스트용 가짜 모듈')),
    sec('인터페이스 구현 검증 도구', row('c2', [
      box(k('xUnit'), 'JUnit · CppUnit · HttpUnit 단위 테스트', 'c1'),
      box(k('STAF'), '분산 환경 각 대상에 <b>데몬</b> · 서비스 호출로 자동 테스트', 'c2'),
      box('FitNesse · NTAF', '웹 표 기반 · NTAF = FitNesse + STAF', 'c3'),
      box('Selenium · watir', '웹 브라우저 테스트', 'c3')
    ]) + cap('ESB 는 검증 도구가 아니라 통합 <b>미들웨어</b>'))
  );

  /* 12. 테스트 레벨 · 통합 테스트 */
  V['테스트 레벨 · 통합 테스트'] = vz(
    sec('V-모델 (개발 ↔ 테스트)', vmFig() + cap('요구분석↔인수 · 분석↔시스템 · 설계↔통합 · 구현↔단위<br>테스트 순서: 단위 → 통합 → 시스템 → 인수')),
    sec('인수 테스트 두 종류', abFig() +
      cap('<b>알파</b> = ' + k('개발자 장소') + '에서 사용자가 하고 개발자가 지켜봄 · <b>베타</b> = ' + k('사용자 장소') + '에서 개발자 없이 (= <b>필드 테스팅</b>)')),
    sec('단위 vs 통합: 무엇을 찾나', vs(
      box('단위 테스트', ['모듈 <b>하나</b>가 명세대로 구현됐나', '알고리즘·반복문·계산식 오류', '주로 구조(화이트박스) 테스트'], 'c1'),
      box('통합 테스트', ['모듈 <b>사이</b> 인터페이스·결합', '모듈 간 상호작용 오류'], 'c2'))),
    tsec('통합 방식', vs(
      tb(itree([0, 1.2, 2.4], 2), k('하향식') + ' (위→아래)', ['필요: ' + k('스텁(Stub)'), '하위 모듈 대신 가짜 모듈 (불려 감)', '깊이/너비 우선', '맨 위부터 · 시스템 동작을 <b>일찍</b> 봄'], 'c3'),
      tb(itree([2.4, 1.2, 0], 0), k('상향식') + ' (아래→위)', ['필요: ' + k('드라이버(Driver)'), '상위 모듈 대신 호출 (매개변수 넘기고 결과 받음)', '<b>맨 아래</b>부터 · 하위 모듈을 클러스터로'], 'c4')) +
      row('c2', [tb(itree([0, 0, 0], -1), '빅뱅', '한꺼번에 통합'), tb(itree([0, 1.4, 0], -1), '샌드위치', '하향식 + 상향식')])),
    sec('', box('<b>회귀 테스트</b>', '수정 후 새 오류 없는지 반복 확인', 'hl'))
  );

  /* 13. 테스트 시나리오 · 지식 체계 */
  V['테스트 시나리오 · 지식 체계'] = vz(
    sec('케이스 → 시나리오', fl('<div class="vz-flow">' + box('테스트 케이스', '입력값·실행 조건·기대 결과 한 묶음', 'c1') +
      arr('동작 순서대로 묶음→') + box(k('테스트 시나리오'), '<b>케이스 집합</b> · 업무 흐름 단위', 'hl') + '</div>') +
      box('테스트 스크립트', '자동화 도구가 실행할 단계별 절차', 'c3')),
    sec('시나리오 작성 유의', pills(['시스템별·모듈별·항목별 <b>분리</b>', '고객 요구사항·설계 문서 근거', '유스케이스 사이 업무 흐름 정상 확인'])),
    sec('테스트 절차', flow(['테스트 계획', '분석·설계', '케이스·시나리오 작성', '수행', '결과 평가·리포팅'], true) +
      cap('목표·방법(계획)을 <b>먼저</b> 정하고 케이스를 쓴다 · 케이스 = 식별자·테스트 조건·테스트 데이터·예상 결과 (비용은 아님)')),
    sec('산출물', pills(['테스트 계획서', '테스트 케이스', '테스트 시나리오', '테스트 결과서'])),
    sec('목적별 테스트', purposeTiles()),
    tsec('기반별', row('c3', [
      tb(TS.bs, '명세 기반', '블랙박스', 'c1'), tb(TS.bw, '구조 기반', '화이트박스', 'c2'), tb(TS.be, '<b>경험 기반</b>', ['탐색적 테스트 · 오류 예측', '탐색적 = 문서 없이 경험·직관으로 바로 탐색'], 'c3')
    ])),
    trap('강도 = 과부하, 성능 = 속도. 병행 = 옛 시스템과 비교, 회귀 = 고친 뒤 재확인.')
  );

  /* 14. 결함 관리 · 테스트 자동화 */
  V['결함 관리 · 테스트 자동화'] = vz(
    sec('결함 관리 프로세스', flow(['관리 계획', '결함 기록', '검토', '수정', '재확인', '상태 추적·모니터링', '최종 분석·보고서'], true)),
    sec('결함 상태', flow([['등록', 'Open'], ['검토', 'Reviewed'], ['할당', 'Assigned'], ['수정', 'Resolved'], ['종료', 'Closed', 'ok']]) +
      row('c2', [box('보류 <b>Deferred</b>', '수정을 뒤로 미룸', 'c4'), box('해제 <b>Clarified</b>', '검토해 보니 결함 아님', 'bad')])),
    sec('결함 분류', pills(['시스템 결함', '기능 결함', 'GUI 결함', '문서 결함'])),
    sec('심각도 (얼마나 나쁜가)', '<div class="vz-meter vza1b-anim vza1b-mt"><span>치명적</span><i style="--w:100%"></i><span>주요</span><i style="--w:80%"></i><span>보통</span><i style="--w:60%"></i><span>경미</span><i style="--w:40%"></i><span>단순</span><i style="--w:20%"></i></div>' +
      box('우선순위', '수정 순서 (긴급도)', 'c2')),
    sec('결함 관리 도구', pills([k('Mantis'), k('Trac'), k('Redmine'), 'Bugzilla', 'Jira'])),
    sec('테스트 자동화', vs(
      box('장점', ['반복 작업 감소', '객관적·일관된 평가', '다중 플랫폼 지원'], 'ok'),
      box('단점', ['도구 교육', '초기 비용', '상용 도구 가격'], 'bad'))),
    tsec('스프레드시트 방식', row('c2', [
      tb(TS.dd, k('데이터 주도'), '테스트 데이터를 읽어서 실행', 'c1'),
      tb(TS.kd, k('키워드 주도'), '데이터 + <b>동작 키워드</b>로 실행', 'c3')
    ])),
    sec('도구 유형', pills(['정적 분석', '테스트 실행', '성능 테스트', '테스트 통제', '테스트 하네스'])),
    trap('심각도(얼마나 나쁜가) ≠ 우선순위(얼마나 빨리 고칠까). Mantis·Trac·Redmine = 결함 관리 도구.')
  );

  /* 15. 정렬 · 검색 */
  V['정렬 · 검색'] = vz(
    tsec('평균·최악 모두 O(n²)', row('c3', [
      tb(TS.si, '삽입', ['정렬된 부분에 끼워 넣기'], 'c4'),
      tb(TS.ss, '선택', ['최솟값 골라 앞으로'], 'c4'),
      tb(TS.sb, '버블', ['인접 두 값 교환'], 'c4')
    ])),
    tsec('따로 외우기: 셸 · 기수', row('c2', [
      tb(TS.sh, '셸', ['평균 O(n<sup>1.5</sup>) · 최악 O(n²)', '간격(h)을 두고 삽입정렬'], 'c3'),
      tb(TS.rx, '기수(Radix)', ['평균·최악 O(dn)', '자릿수별 버킷'], 'c2')
    ])),
    tsec('평균 O(n log n)', row('c3', [
      tb(TS.qk, k('퀵'), ['최악 <b>O(n²)</b>', '피벗 기준 분할 정복'], 'bad'),
      tb(TS.hp, '힙', ['최악 O(n log n)', '완전 이진 트리'], 'ok'),
      tb(TS.mg, '2-Way 병합', ['최악 O(n log n)', '나눠서 합치기'], 'ok')
    ])),
    sec('최선 복잡도', row('c3', [
      box('삽입 ' + k('O(n)'), '이미 정렬됨', 'c1'),
      box('버블 개선형 O(n)', '교환 없으면 멈춤', 'c1'),
      box('퀵 O(n log n)', '', 'c1')
    ])),
    tsec('정렬 1회전', row('c3', [
      tb(TS.r1s, '선택', '최솟값 ↔ 첫 자리 교환', 'c2'),
      tb(TS.r1b, '버블', '가장 큰 값이 맨 뒤로', 'c2'),
      tb(TS.r1i, '삽입', '2번째 값을 앞에 끼움', 'c2')
    ]) + cap('예) 삽입 정렬 1회전: 2번째 값 3을 앞에 끼움') + '<div class="vz-flow">' + pills(['5', '3', '8', '1']) + arr() + pills(['<b>3</b>', '<b>5</b>', '8', '1']) + '</div>' +
      cap('버블은 Pass 마다 남은 것 중 가장 큰 값 하나가 뒤로: Pass 2 = 뒤에서 두 번째 자리 확정')),
    tsec('검색', row('c2', [
      tb(TS.bin, '<b>이진 검색</b>', [k('정렬된') + ' 자료에서 중간값 비교', 'O(log n)', '중간 = (low+high)/2'], 'hl'),
      tb(TS.lin, '<b>선형 검색</b>', ['평균 비교 ' + k('(n+1)/2') + '회', '정렬 <b>필요 없음</b>'], 'c3')
    ]) + cap('피보나치 수열로 비교 위치를 정하는 것은 피보나치 검색 (이진 검색 아님)')),
    tsec('해싱 함수', row('c2', [
      tb(TS.hd, '제산법', '키 ÷ 소수, 나머지를 주소로<span class="vz-ex">예) <code>100 % 13</code> → 나머지 <b>9</b> = 9번 주소</span>', 'c1'),
      tb(TS.hm, '제곱법', '키를 제곱한 값의 중간 자리<span class="vz-ex">예) 123² = 15129 → 가운데 <b>512</b></span>', 'c1'),
      tb(TS.hf, '폴딩법', '키를 여러 조각으로 나눠 더하거나 XOR<span class="vz-ex">예) 345678 → 34 + 56 + 78 = <b>168</b></span>', 'c1'),
      tb(TS.hr, '기수 변환법', '키를 다른 진법 수로 <b>간주</b>해 10진으로 바꾼 뒤 넘친 자리 버림<span class="vz-ex">예) 1234 를 11진으로 보면 1×11³+2×11²+3×11+4 = 1610 → 아래 두 자리 <b>10</b></span>', 'c1'),
      tb(TS.ha, '숫자 분석법', '키 자릿수 중 고르게 퍼진 자리만 골라 씀<span class="vz-ex">예) <code>20260147</code> <code>20260392</code> → 다 같은 앞 2026 은 버림</span>', 'c1'),
      tb(TS.hn, '무작위법', '난수로 주소 생성<span class="vz-ex">예) 키를 씨앗으로 난수 생성 → 나온 수가 주소</span>', 'c1')
    ]) + row('c3', [
      tb(TS.hc, '충돌', '다른 키가 같은 주소로<span class="vz-ex">예) 100, 113 → <code>% 13</code> 둘 다 9</span>', 'bad'),
      tb(TS.hy, '동의어', '같은 주소로 충돌한 키들<span class="vz-ex">예) 100 과 113</span>', 'c4'),
      tb(TS.ho, '오버플로', '버킷이 꽉 차 저장 불가<span class="vz-ex">예) 9번 버킷 2칸에 세 번째 키</span>', 'c4')
    ]) +
      '<div class="vz-box hl"><div class="vz-h">예시 한 줄로 읽기 (13칸 표)</div><div class="vz-d">키 100 → <code>100 % 13 = 9</code>, 키 113 → <code>113 % 13 = 9</code>. 다른 키가 9번에 겹침 = <b>충돌</b>, 100·113 은 <b>동의어</b>.</div></div>' +
      trap('<b>제곱법</b> = 곱해서 <b>가운데</b> 자리, <b>폴딩법</b> = 잘라서 <b>더함</b>. 제산법은 나머지.')),
    sec('충돌 해결 (새 키 K 가 이미 찬 2번 주소와 충돌)', hsFig() +
      cap('개방 주소법: ' + k('선형 탐사') + ' = 다음 빈칸 1칸씩 · ' + k('이차 탐사') + ' = 1², 2², 3² 칸씩 건너뜀<br>' + k('체이닝') + ' = 같은 주소끼리 연결 리스트') +
      trap('개방 주소법 = <b>충돌 해결</b> 방법이지 해싱 함수가 아니다.'))
  );

  /* 16. 알고리즘 · 복잡도 */
  V['알고리즘 · 복잡도'] = vz(
    sec('Big-O 크기 (작음 → 큼)', boFig() +
      pills(['O(1)', '&lt;', 'O(log n)', '&lt;', 'O(n)', '&lt;', 'O(n log n)', '&lt;', 'O(n²)', '&lt;', 'O(2ⁿ)']) +
      cap(k('O(1)') + ' = 입력 크기와 <b>관계없이</b> 시간 일정 (예: 배열 인덱스 접근) · O(n) = 입력에 비례')),
    sec('설계 기법', designTiles() + cap('Static Block 같은 말은 설계 기법이 아님')),
    sec('McCabe 순환 복잡도', box(k('V(G) = E − N + 2'), 'E 간선, N 노드', 'hl') +
      row('c2', [box('또는 <b>영역 수</b>', '닫힌 영역 + 1', 'c2'), box('또는', '조건 분기 수 + 1', 'c3')]))
  );

  /* 17. 소스코드 품질 분석 · 최적화 */
  V['소스코드 품질 분석 · 최적화'] = vz(
    sec('두 분석', sdFig() +
      cap('<b>정적</b> 분석 = 실행하지 않고 검사 (코딩 표준 · 복잡도 · 잠재 결함) · <b>동적</b> 분석 = 실행하면서 검사 (메모리 누수 · 스레드 결함)<br>정적 분석은 도구(소프트웨어)나 사람의 검토로 · 자료·논리 흐름의 이상 패턴을 찾음 (하드웨어 전용 아님)')),
    sec('정적 도구', row('c2', [
      box('PMD', 'Java 등 · 버그, 미사용 변수, 중복 코드', 'c1'),
      box('Cppcheck', 'C/C++ · 메모리 누수, 오버플로', 'c1'),
      box('Checkstyle', 'Java <b>코딩 표준</b> 준수', 'c1'),
      box('SonarQube', '중복·복잡도·코딩 표준 통합, 플러그인', 'c1'),
      box('ccm', '순환 복잡도 측정', 'c1'),
      box('Cobertura', 'Java 테스트 커버리지', 'c1')
    ])),
    sec('동적 도구', row('c2', [
      box('Avalanche', '결함·취약점', 'c2'),
      box('Valgrind', '메모리 누수·스레드 결함', 'c2')
    ])),
    sec('코드 인스펙션', flow(['계획', '사전 교육', '준비', '인스펙션 회의', '수정', '후속 조치'], true) +
      cap('실행하지 않고 <b>읽어서</b> 검토하는 <b>정적</b> 기법 · 결함 + 코딩 표준 준수 + 효율성까지 본다')),
    sec('코드 최적화', pills(['클래스 한 역할씩 분할', '인터페이스로 <b>느슨한 결합</b>', '코딩 형식(들여쓰기·줄바꿈)', '좋은 이름', '알맞은 주석']) +
      fl('<div class="vz-flow">' + box('코드 스멜', '중복 코드 · 긴 메서드 · 큰 클래스', 'bad') + arr() + box('리팩토링', '', 'ok') + '</div>')),
    sec('성능 지표', pfFig() +
      cap(k('응답 시간') + ' (Response Time) = 요청 후 <b>첫 응답</b>까지 · 경과 시간 (Turnaround Time) = 요청부터 처리 <b>완료</b>까지') +
      row('c2', [box(k('처리량'), ['Throughput', '단위 시간당 처리한 작업 수'], 'c3'), box('자원 사용률', 'CPU·메모리·네트워크 사용량', 'c3'), box('가용성', 'Availability · 쓸 수 있는 시간 비율', 'c3')]) +
      cap('서버 튜닝은 측정 항목이 아니라 <b>개선 활동</b>')),
    trap('Cppcheck·PMD·Checkstyle = 정적, Valgrind·Avalanche = 동적.')
  );

  /* 18. 클린 코드 · 리팩토링 */
  V['클린 코드 · 리팩토링'] = vz(
    tsec('클린 코드 원칙', row('c2', [
      tb(TS.c1, k('가독성'), '누구나 쉽게 읽게 (이름·들여쓰기)', 'c1'),
      tb(TS.c2, k('단순성'), '한 번에 한 가지 일 · 클래스·메서드를 최소 단위로', 'c1'),
      tb(TS.c3, k('의존성 배제'), '다른 모듈에 주는 영향 최소', 'c1'),
      tb(TS.c4, k('중복성 최소화'), '중복 코드 제거', 'c1'),
      tb(TS.c5, k('추상화'), '상위는 간략히, 자세한 건 하위에', 'c1')
    ]) + cap('간결성 지침: 한 줄에 <b>한 문장</b> · 공백·빈 줄로 구분 · 복잡한 식은 괄호·들여쓰기')),
    tsec('나쁜 코드', row('c2', [
      tb(TS.bsp, '스파게티 코드', '복잡하게 얽힘', 'bad'),
      tb(TS.bal, '외계인 코드', '오래되어 유지보수 어려움', 'bad')
    ])),
    tsec('고치는 방법', row('c3', [
      tb(TS.fr, '<b>리팩토링</b>', '기능 유지, 내부 구조 개선', 'c1'),
      tb(TS.fv, '<b>역공학</b>', '기존 코드 → 설계·명세 추출', 'c2'),
      tb(TS.fe, '<b>재공학</b>', '유지보수성 향상', 'c3')
    ]) + flow(['분석', '재구성', '역공학', ['이식', 'Migration · 새 기술·HW 환경으로 변환']], true) +
      cap('재공학 장점 (재개발 대비): 위험 감소 · 비용 절감 · 명세 오류 억제 · 개발 시간 <b>단축</b>')),
    tsec('재사용', vs(tb(TS.ru1, '합성 중심', '블록 조립', 'c1'), tb(TS.ru2, '생성 중심', '패턴 구성', 'c2'))),
    tsec('유지보수 종류', row('c2', [
      tb(TS.m1, '수정', 'Corrective · 발견된 오류 수정', 'c1'),
      tb(TS.m2, '적응', 'Adaptive · 환경 변화', 'c2'),
      tb(TS.m3, '완전화', 'Perfective · 기능 추가·개선', 'c3'),
      tb(TS.m4, '예방', 'Preventive · 앞으로 생길 문제 미리 대비', 'c4')
    ]))
  );

  /* 19. 인터페이스 기능 · 데이터 표준 확인 */
  V['인터페이스 기능 · 데이터 표준 확인'] = vz(
    sec('기능 확인', fl('<div class="vz-flow">' + box('인터페이스 설계서', '정적·동적 모형, 상세 기능 명세', 'c1') + arr('+') +
      box('정의서', '', 'c1') + arr() + box('모듈 사이 기능 맞게 구현?', '', 'hl') + '</div>')),
    sec('구현 방법', ifFig() +
      cap('데이터 통신 = JSON·XML 객체 직접 송수신 (AJAX 등) · 예외: 예외 메시지·응답 코드<br>' +
        '인터페이스 엔티티 = 송신·수신 <b>테이블</b> + 상태값, 주기적 처리 · 예외: 테이블에 오류 상태·코드 기록 → 재처리')),
    sec('데이터 표준 확인', pills(['항목명', '타입', '길이', '코드값', '필수 여부']) +
      '<div class="vz-flow">' + box('송신 항목', '', 'c1') + arr('↔ ' + k('매핑')) + box('수신 항목', '', 'c2') + '</div>' +
      box('서로 다른 코드값 변환', '', 'c4')),
    sec('인터페이스 보안', flow(['취약점 분석', '영역별 보안 적용']) + row('c3', [
      box('네트워크', 'IPSec · SSL/TLS · S-HTTP', 'c1'),
      box('애플리케이션', '시큐어 코딩', 'c2'),
      box('DB', '암호화 · 접근 통제', 'c3')
    ])),
    sec(k('데이터 무결성 검사 도구'), pills(['Tripwire', 'AIDE', 'Samhain', 'Fcheck', 'Claymore', 'Slipwire']) +
      fl('<div class="vz-flow">' + box('파일 해시 저장') + arr() + box('변조 탐지', '', 'hl') + '</div>')),
    trap('SMTP 는 메일 전송 프로토콜 — 네트워크 보안 기술 아님. Tripwire는 암호화 도구가 아니라 <b>무결성(변조) 검사</b> 도구.')
  );

  /* 20. 인터페이스 구현 기술 */
  V['인터페이스 구현 기술'] = vz(
    tsec('데이터 · 통신 방식', row('c2', [
      tb(TS.js, k('JSON'), '속성-값 쌍, 경량 데이터 교환', 'c1'),
      tb(TS.xm, k('XML'), '태그 기반, HTML 단점 보완', 'c1'),
      tb(TS.aj, k('AJAX'), '비동기로 웹 페이지 일부만 갱신', 'c2'),
      tb(TS.rs, k('REST'), ['HTTP URI + 메서드로 자원 처리', 'GET · POST · PUT · DELETE'], 'c2')
    ]) + cap('데이터 <b>포맷</b> = JSON · XML · YAML · AJAX 는 포맷이 아니라 통신 <b>기술</b>')),
    sec(k('AJAX') + ': 페이지 일부만 갱신', ajFig() + cap('비동기로 웹 페이지 <b>일부만</b> 갱신, 나머지는 그대로')),
    tsec('웹 서비스', row('c3', [
      tb(TS.soap, k('SOAP'), 'XML 기반 메시지 프로토콜', 'c3'),
      tb(TS.wsdl, '<b>WSDL</b>', '웹 서비스 명세', 'c3'),
      tb(TS.uddi, '<b>UDDI</b>', '웹 서비스 등록·검색', 'c3')
    ])),
    sec('인터페이스 검증 도구', row('c2', [
      box('xUnit', 'Java(JUnit)·C++ 등 단위 테스트 프레임워크', 'c1'),
      box('STAF', '서비스 호출·컴포넌트 재사용, 각 테스트 대상에 데몬 두고 분산 테스트', 'c1'),
      box('FitNesse', '<b>웹 기반</b>으로 케이스 설계·실행·결과 확인', 'c1'),
      box('NTAF', 'NHN 개발, STAF + FitNesse 장점 통합', 'c1'),
      box('Selenium', '여러 브라우저·언어 지원 웹 앱 테스트', 'c2'),
      box('watir', '<b>Ruby</b> 기반 웹 앱 테스트', 'c2')
    ])),
    sec('인터페이스 감시 도구 (APM)', pills(['Scouter', 'Jennifer']))
  );

  /* 21. 연계 테스트 · 인터페이스 명세서 */
  V['연계 테스트 · 인터페이스 명세서'] = vz(
    sec('연계 테스트 = <b>전 구간</b> 정확 전달 확인 · 두 테스트', linkFig() +
      cap('송신 시스템 → 연계(중계) 서버 → 수신 시스템<br>송·수신 단위 테스트 = 각 시스템 송신·수신 기능만 따로 · ' +
        '연계 통합 테스트 = 전 구간 흐름, 송신 건수 = 수신 건수, 데이터 값 일치')),
    sec('절차', flow(['연계 테스트 케이스 작성', '연계 테스트 환경 구축', '연계 테스트 수행', '수행 결과 검증'], true)),
    sec('설계 산출물 (검증 근거)', pills(['인터페이스 정의서 (목록·송수신 시스템)', '인터페이스 명세서', '데이터·코드 정의서', '아키텍처 정의서', '연계 테스트 케이스·결과서'])),
    sec('<b>인터페이스 명세서</b> 항목', row('c2', [
      box('인터페이스 ID·이름'), box('송신·수신 시스템'), box('연계 방식'),
      box('송수신 방식', '실시간·배치, 주기'), box('데이터 항목', '이름·타입·길이·필수'), box('오류 처리 방식')
    ])),
    sec('구현 검증', vs(
      box('검증 도구', ['기능 확인', 'xUnit · STAF · FitNesse · NTAF · Selenium · watir', '목록 밖(Tripwire·옛 DBMS 등)은 검증 도구 아님'], 'c1'),
      box('감시 도구 (APM)', '운영 중 확인', 'c2'), '+')),
    trap('한 시스템만이 아니라 <b>송신~수신 전 구간</b>. 건수와 값이 모두 맞아야 통과.')
  );
})();
