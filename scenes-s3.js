// 과목 3 (데이터베이스 구축) 그림 비유 장면. 규격: SCENES_GUIDE.md
(function () {
  var css = document.createElement('style');
  css.textContent = [
    '.s3-f{transition:opacity .55s ease,transform .75s cubic-bezier(.4,.1,.2,1)}',
    '.s3-f.off{opacity:0;pointer-events:none}',
    '.s3-f.dim{opacity:.2}',
    '.s3-hl{transition:stroke .4s,stroke-width .4s,fill .4s}',
    '.s3-f.hi .s3-hl{stroke:var(--accent);stroke-width:3.5}',
    '.s3-f.hi .s3-hf{fill:var(--accent-soft)}',
    '.s3-org{transform-box:fill-box;transform-origin:0 50%}',
    '.s3-blink{animation:s3blink .9s ease-in-out infinite alternate}',
    '@keyframes s3blink{from{opacity:1}to{opacity:.35}}',
    '.s3-wob{animation:s3wob .45s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}',
    '@keyframes s3wob{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}'
  ].join('');
  document.head.appendChild(css);
  window.AnimExtra = window.AnimExtra || [];
  function add(t, d) { window.AnimExtra.push([t, d]); }

  /* ---------- 그리기 도구 ---------- */
  function c(n) { return n === 'none' ? 'none' : 'var(--' + n + ')'; }
  function f(n) { return Math.round(n * 10) / 10; }
  function T(x, y, s, o) {
    o = o || {};
    var a = o.a === 's' ? 'start' : o.a === 'e' ? 'end' : 'middle';
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 13) + '" fill="' + c(o.c || 'ink') + '" text-anchor="' + a + '"' +
      (o.w ? ' font-weight="700"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + '>' + s + '</text>';
  }
  function st(s, o) {
    return ' stroke="' + c(s) + '" stroke-width="' + (o.sw || 2) + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') +
      (o.op != null ? ' opacity="' + o.op + '"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + (o.style ? ' style="' + o.style + '"' : '');
  }
  function R(x, y, w, h, fl, s, o) {
    o = o || {};
    return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (o.rx == null ? 6 : o.rx) + '" fill="' + c(fl) + '"' + st(s, o) + '/>';
  }
  function L(x1, y1, x2, y2, s, o) {
    o = o || {};
    return '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke-linecap="round"' + st(s, o) + '/>';
  }
  function P(d, fl, s, o) { o = o || {}; return '<path d="' + d + '" fill="' + c(fl) + '" stroke-linejoin="round" stroke-linecap="round"' + st(s, o) + '/>'; }
  function PG(pts, fl, s, o) { o = o || {}; return '<polygon points="' + pts + '" fill="' + c(fl) + '" stroke-linejoin="round"' + st(s, o) + '/>'; }
  function CI(x, y, r, fl, s, o) { o = o || {}; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="' + c(fl) + '"' + st(s, o) + '/>'; }
  function EL(x, y, rx, ry, fl, s, o) { o = o || {}; return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c(fl) + '"' + st(s, o) + '/>'; }
  function head(x, y, a, col) {
    var l = 10, w = 5.5, ca = Math.cos(a), sa = Math.sin(a), bx = x - l * ca, by = y - l * sa;
    return '<polygon points="' + f(x) + ',' + f(y) + ' ' + f(bx - w * sa) + ',' + f(by + w * ca) + ' ' + f(bx + w * sa) + ',' + f(by - w * ca) + '" fill="' + c(col) + '"/>';
  }
  function A(x1, y1, x2, y2, col, o) {
    o = o || {}; var a = Math.atan2(y2 - y1, x2 - x1);
    return L(x1, y1, x2 - 8 * Math.cos(a), y2 - 8 * Math.sin(a), col, o) + head(x2, y2, a, col);
  }
  function AQ(x1, y1, cx, cy, x2, y2, col, o) {
    o = o || {}; var a = Math.atan2(y2 - cy, x2 - cx);
    return P('M' + x1 + ' ' + y1 + ' Q' + cx + ' ' + cy + ' ' + f(x2 - 8 * Math.cos(a)) + ' ' + f(y2 - 8 * Math.sin(a)), 'none', col, o) + head(x2, y2, a, col);
  }
  // 사람: 머리(원) + 몸(둥근 사각형)
  function man(x, y, col, soft, o) {
    o = o || {};
    var s = R(x - 11, y + 11, 22, 24, col, col, { rx: 9 }) + CI(x, y, 8, soft, col);
    if (o.hat) s += P('M' + (x - 10) + ' ' + (y - 2) + ' a10 10 0 0 1 20 0 z', col, col, { sw: 1 });
    if (o.cap) s += R(x - 10, y - 10, 20, 6, col, col, { rx: 2 }) + R(x, y - 6, 13, 3, col, col, { rx: 1 });
    return s;
  }
  function ok(x, y, col) { return P('M' + (x - 8) + ' ' + y + ' l5.5 6 l11 -12', 'none', col || 'ok', { sw: 3.5 }); }
  function no(x, y, r) { r = r || 9; return L(x - r, y - r, x + r, y + r, 'bad', { sw: 3.5 }) + L(x + r, y - r, x - r, y + r, 'bad', { sw: 3.5 }); }
  function lock(x, y, col, open) {
    var sh = open ? 'M' + (x - 5) + ' ' + (y - 6) + ' v-4 a5 5 0 0 1 10 0' : 'M' + (x - 5) + ' ' + y + ' v-5 a5 5 0 0 1 10 0 v5';
    return P(sh, 'none', col, { sw: 2.5 }) + R(x - 7, y, 14, 11, col, col, { rx: 2 });
  }
  function G(o, inner) {
    if (typeof o === 'string') o = { on: o };
    return '<g class="s3-f' + (o.c ? ' ' + o.c : '') + '"' + (o.on != null ? ' data-on="' + o.on + '"' : '') +
      (o.dim != null ? ' data-dim="' + o.dim + '"' : '') + (o.hi != null ? ' data-hi="' + o.hi + '"' : '') +
      (o.k != null ? ' data-k="' + o.k + '"' : '') + (o.st ? ' style="' + o.st + '"' : '') + '>' + inner + '</g>';
  }
  // 비유 → 시험 용어 표
  function MAPP(rows, x, y, w, rh) {
    var s = R(x, y, w, rows.length * rh + 14, 'surface', 'line', { rx: 10 }), mid = x + Math.round(w * 0.46);
    rows.forEach(function (r, k) {
      var yy = y + 7 + rh * k + rh * 0.66;
      s += T(x + 14, yy, r[0], { a: 's', s: 13 }) + A(mid - 22, yy - 4, mid - 2, yy - 4, 'muted', { sw: 2 }) +
        T(mid + 8, yy, r[1], { a: 's', s: 13, c: 'accent', w: 1 });
    });
    return s;
  }
  function inR(spec, i) {
    return String(spec).split(',').some(function (p) {
      var m = p.split('-');
      if (m.length === 1) return +m[0] === i;
      return i >= +m[0] && i <= (m[1] === '' ? 99 : +m[1]);
    });
  }
  // 폰(600px 이하)에서는 그림이 약 0.72 배로 줄어든다 → 글자 단위 17 이상이어야 12px
  function isPH() { return !!(window.matchMedia && window.matchMedia('(max-width:600px)').matches); }
  function all(stage, sel) { return [].slice.call(stage.querySelectorAll(sel)); }
  function mv(e, x, y, more) { e.style.transform = 'translate(' + x + 'px,' + y + 'px)' + (more ? ' ' + more : ''); }
  function run(stage, h, inner, caps, mk) {
    stage.innerHTML = '<svg viewBox="0 0 520 ' + h + '" class="svg" role="img">' + inner + '</svg>';
    var on = all(stage, '[data-on]'), dm = all(stage, '[data-dim]'), hi = all(stage, '[data-hi]');
    var fn = mk ? mk(stage) : null;
    return {
      n: caps.length, draw: function (i) {
        on.forEach(function (e) { e.classList.toggle('off', !inR(e.getAttribute('data-on'), i)); });
        dm.forEach(function (e) { e.classList.toggle('dim', inR(e.getAttribute('data-dim'), i)); });
        hi.forEach(function (e) { e.classList.toggle('hi', inR(e.getAttribute('data-hi'), i)); });
        if (fn) fn(i);
        return caps[i];
      }
    };
  }
  var PAL = [['c2', 'c2-soft'], ['c4', 'c4-soft'], ['ok', 'ok-soft'], ['bad', 'bad-soft'], ['accent', 'accent-soft']];

  /* ===== 1. 스키마 3단계 : 도서관 ===== */
  add('스키마 3단계 · 독립성', {
    title: '도서관으로 보는 스키마 3단계', speed: 2100,
    init: function (stage) {
      var s = '', PH = isPH(), z = PH ? 17 : 12;
      [[38, '이용자 열람 목록', '외부 스키마'], [130, '전체 도서 목록', '개념 스키마'], [212, '서고 실제 배치', '내부 스키마']].forEach(function (b) {
        s += T(12, b[0], b[1], { a: 's', s: z, c: 'muted' }) + G('6', T(12, b[0] + (PH ? 22 : 19), b[2], { a: 's', s: PH ? 17 : 13, c: 'accent', w: 1 }));
      });
      // 외부
      var ext = '', px = [160, 280, 400], lists = [['소설', '시'], ['과학', ''], ['소설', '과학']];
      px.forEach(function (x, k) {
        ext += L(x + 45, 60, 270, 104, 'line', { dash: '4 4' }) + man(x, 26, PAL[k][0], PAL[k][1]) +
          R(x + 16, 12, 58, 48, 'surface', 'line', { rx: 5 }) + T(x + 45, 31, lists[k][0], { s: 12 }) + T(x + 45, 50, lists[k][1], { s: 12 }) +
          G('5', CI(x + 72, 14, 9, 'ok-soft', 'ok') + ok(x + 72, 14));
      });
      s += G({ dim: '2,3' }, ext);
      // 개념
      s += G({ dim: '1,3' }, PH ? R(196, 100, 152, 78, 'c2-soft', 'c2') + L(206, 100, 206, 178, 'c2') +
        T(278, 121, '전체 도서 목록', { s: z, c: 'c2', w: 1 }) + T(278, 145, '소설 · 시 · 과학', { s: z }) +
        G('5-', T(278, 169, '+ 만화 (새 분류)', { s: z, c: 'accent', w: 1 })) + L(270, 178, 270, 186, 'line', { dash: '4 4' }) :
        R(200, 104, 140, 64, 'c2-soft', 'c2') + L(212, 104, 212, 168, 'c2') +
        T(276, 123, '전체 도서 목록', { s: 12, c: 'c2', w: 1 }) + T(276, 143, '소설 · 시 · 과학', { s: 12 }) +
        G('5-', T(276, 161, '+ 만화 (새 분류)', { s: 12, c: 'accent', w: 1 })) + L(270, 168, 270, 186, 'line', { dash: '4 4' }));
      s += G('4', ok(366, 136) + T(380, 141, '그대로', { a: 's', c: 'ok', w: 1 }));
      s += G('4-', T(438, 166, '물리적 독립성', { c: 'accent', w: 1 }));
      s += G('5-', T(462, 94, '논리적 독립성', { c: 'accent', w: 1 }));
      // 내부
      var bk = '';
      for (var k = 0; k < 8; k++) {
        var p = PAL[k % 5];
        bk += G({ c: 's3-bk', k: k }, R(0, 0, 20, 26, p[1], p[0], { rx: 3 }) + L(4, 6, 16, 6, p[0], { sw: 1.5 }));
      }
      s += G({ dim: '1,2' }, R(150, 186, 320, 66, 'surface', 'muted', { rx: 4 }) + L(152, 219, 468, 219, 'muted', { sw: 3 }) + bk);
      s += G('4', man(494, 196, 'c4', 'c4-soft', { hat: 1 }));
      var o0 = [[162, 191], [186, 191], [210, 191], [234, 191], [162, 224], [186, 224], [210, 224], [234, 224]];
      var o1 = [[380, 224], [300, 191], [420, 191], [330, 224], [260, 224], [440, 224], [350, 191], [270, 191]];
      return run(stage, 260, s, [
        '도서관으로 DB를 봅니다. 이용자마다 보는 <b>열람 목록</b>, 전체 <b>도서 목록</b>, 책이 실제로 꽂힌 <b>서고</b>가 있습니다.',
        '이용자마다 필요한 책만 보이는 목록을 가집니다. 사람 수만큼 <b>여러 개</b>입니다.',
        '도서관 전체 목록은 <b>딱 하나</b>입니다. 누가 무엇을 빌릴 수 있는지(접근 권한·규칙)도 여기에 담습니다.',
        '서고에는 책이 실제로 어디에 어떻게 꽂혔는지가 있습니다. 저장 장치 쪽의 레코드 형식·인덱스에 해당합니다.',
        '서고 배치를 싹 바꿔도 전체 목록은 그대로입니다. 이것이 <b>물리적 독립성</b>입니다.',
        '전체 목록에 새 분류를 더해도 이용자 열람 목록은 그대로입니다. 이것이 <b>논리적 독립성</b>입니다.',
        '열람 목록 = <b>외부 스키마</b>(여러 개), 전체 목록 = <b>개념 스키마</b>(하나), 서고 = <b>내부 스키마</b>. 내부↔개념 = 물리적, 개념↔외부 = 논리적 독립성.'
      ], function (st) {
        var bks = all(st, '.s3-bk');
        return function (i) { bks.forEach(function (e, k) { var q = i >= 4 ? o1[k] : o0[k]; mv(e, q[0], q[1]); }); };
      });
    }
  });

  /* ===== 2. DB 설계 순서 : 집 짓기 ===== */
  add('DB 설계 순서', {
    title: '집 짓기로 보는 DB 설계 순서', speed: 1800,
    init: function (stage) {
      var cx = [56, 158, 260, 362, 464], nm = ['요구 듣기', '스케치', '설계도', '자재·배관', '시공'],
        tm = ['요구 분석', '개념적 설계', '논리적 설계', '물리적 설계', '구현'], s = '';
      var pic = [
        function (x) {
          return man(x - 18, 92, 'c4', 'c4-soft') + man(x + 18, 92, 'c2', 'c2-soft') + R(x - 42, 40, 84, 28, 'surface', 'line', { rx: 12 }) +
            PG((x - 20) + ',68 ' + (x - 12) + ',68 ' + (x - 18) + ',78', 'surface', 'line') + T(x, 59, '방 3개요', { s: 12 });
        },
        function (x) {
          return R(x - 44, 36, 88, 98, 'surface', 'line', { rx: 4 }) + L(x - 23, 60, x - 23, 82, 'ink', { sw: 1.5 }) + L(x - 8, 91, x - 10, 91, 'ink') +
            L(x - 8, 91, x + 8, 91, 'ink', { sw: 1.5 }) + EL(x - 23, 54, 14, 8, 'c4-soft', 'c4') + R(x - 40, 82, 32, 18, 'c2-soft', 'c2', { rx: 2 }) +
            PG(x + ',81 ' + (x + 10) + ',91 ' + x + ',101 ' + (x - 10) + ',91', 'ok-soft', 'ok') + R(x + 9, 82, 32, 18, 'c2-soft', 'c2', { rx: 2 }) +
            P('M' + (x - 36) + ' 120 q10 -6 20 0 t20 0', 'none', 'muted', { sw: 1.5 });
        },
        function (x) {
          var g = R(x - 44, 36, 88, 98, 'c2-soft', 'c2', { rx: 4 }) + R(x - 34, 50, 68, 16, 'c2', 'c2', { rx: 2 });
          for (var r = 0; r < 3; r++) g += R(x - 34, 66 + r * 16, 68, 16, 'surface', 'c2', { rx: 0, sw: 1.5 });
          return g + L(x - 11, 50, x - 11, 114, 'c2', { sw: 1.5 }) + L(x + 11, 50, x + 11, 114, 'c2', { sw: 1.5 });
        },
        function (x) {
          return PG((x - 42) + ',72 ' + x + ',40 ' + (x + 42) + ',72', 'none', 'muted', { dash: '4 4' }) + R(x - 36, 72, 72, 60, 'none', 'muted', { dash: '4 4', rx: 0 }) +
            P('M' + (x - 26) + ' 132 V96 H' + (x + 6) + ' V78', 'none', 'c4', { sw: 5 }) + P('M' + (x + 22) + ' 132 V104 H' + (x + 6), 'none', 'c2', { sw: 5 }) +
            R(x - 46, 118, 16, 14, 'c4-soft', 'c4', { rx: 2 });
        },
        function (x) {
          return PG((x - 44) + ',80 ' + x + ',42 ' + (x + 44) + ',80', 'bad-soft', 'bad') + R(x - 36, 80, 72, 52, 'c4-soft', 'c4', { rx: 2 }) +
            R(x - 8, 104, 16, 28, 'c2', 'c2', { rx: 2 }) + R(x - 30, 90, 14, 12, 'surface', 'c2', { rx: 1 }) + R(x + 16, 90, 14, 12, 'surface', 'c2', { rx: 1 });
        }
      ];
      cx.forEach(function (x, k) {
        var d = [1, 2, 3, 4, 5].filter(function (j) { return j !== k + 1; }).join(',');
        s += G({ dim: d }, T(x, 22, nm[k], { s: 13, w: 1 }) + pic[k](x)) +
          (k < 4 ? A(x + 46, 88, x + 57, 88, 'muted') : '') + G((k + 1) + '-', T(x, 232, tm[k], { s: 13, c: 'accent', w: 1 }));
      });
      s += L(0, 208, 520, 208, 'line') + G({ c: 's3-wk' }, man(0, 173, 'c4', 'c4-soft', { hat: 1 }));
      return run(stage, 245, s, [
        '집 짓기로 DB 설계 순서를 봅니다. 듣기 → 스케치 → 설계도 → 배관 → 시공 순서입니다.',
        '먼저 집주인이 원하는 것을 듣습니다 = <b>요구 분석</b>.',
        '연필로 대략 스케치합니다. 아직 어느 회사 자재를 쓸지는 모릅니다 = <b>개념적 설계</b>(E-R 다이어그램, DBMS 독립적).',
        '스케치를 정식 설계도로 옮깁니다 = <b>논리적 설계</b>(관계형 테이블로 변환, 정규화).',
        '실제 자재와 배관 길을 정합니다 = <b>물리적 설계</b>(저장 구조·인덱스·접근 경로).',
        '마지막으로 실제로 짓습니다 = <b>구현</b>.',
        '듣기=요구 분석, 스케치=개념적(E-R), 설계도=논리적(테이블·정규화), 배관=물리적(인덱스), 시공=구현. E-R 기호: <b>사각형=개체, 마름모=관계, 타원=속성</b>.'
      ], function (st) {
        var w = st.querySelector('.s3-wk');
        return function (i) { mv(w, i === 0 ? 12 : cx[Math.min(i, 5) - 1], 0); };
      });
    }
  });

  /* ===== 3. 관계형 모델 용어 : 출석부 ===== */
  add('관계형 모델 용어', {
    title: '출석부로 보는 릴레이션', speed: 2000,
    init: function (stage) {
      var cols = [[60, '학번'], [145, '이름'], [230, '학년']], rows = [['101', '김민', '1'], ['102', '이서', '2'], ['103', '박준', '1'], ['104', '최유', '3']];
      var PH = isPH();
      var s = R(36, 18, 290, 222, 'c4-soft', 'c4', { rx: 10 }) + R(160, PH ? 5 : 10, 42, 16, 'muted', 'muted', { rx: 4 });
      cols.forEach(function (cl) { s += R(cl[0], 46, 85, 26, 'c2', 'c2', { rx: 0, sw: 1 }) + T(cl[0] + 42, 64, cl[1], { c: 'on-c', w: 1 }); });
      rows.forEach(function (r, k) {
        var g = '';
        cols.forEach(function (cl, j) { g += R(cl[0], 0, 85, 26, 'surface', 'line', { rx: 0, sw: 1 }) + T(cl[0] + 42, 18, r[j]); });
        s += G({ c: 's3-row', k: k }, g);
      });
      s += G('1', R(57, 98, 261, 26, 'none', 'accent', { sw: 3.5, rx: 3 }));
      s += G('2', R(145, 44, 85, 132, 'none', 'c2', { sw: 3.5, rx: 3 }));
      s += G('3', R(230, 44, 85, 132, 'none', 'ok', { sw: 3.5, rx: 3 }));
      // 번호 원: 폰에선 원을 키우고 글자 17
      for (var k = 0; k < 4; k++) s += G({ on: '1-', st: 'transition-delay:' + (k * 0.22) + 's' }, PH ? CI(46, 85 + k * 26, 11.5, 'accent', 'accent') + T(46, 91 + k * 26, k + 1, { s: 17, c: 'on-c', w: 1 }) :
        CI(48, 85 + k * 26, 8, 'accent', 'accent') + T(48, 89 + k * 26, k + 1, { s: 11, c: 'on-c', w: 1 }));
      for (k = 0; k < 3; k++) s += G({ on: '2-', st: 'transition-delay:' + (k * 0.22) + 's' }, PH ? CI(cols[k][0] + 42, 33, 11, 'c2', 'c2') + T(cols[k][0] + 42, 39, k + 1, { s: 17, c: 'on-c', w: 1 }) :
        CI(cols[k][0] + 42, 37, 7, 'c2', 'c2') + T(cols[k][0] + 42, 41, k + 1, { s: 11, c: 'on-c', w: 1 }));
      s += G('1-', R(345, 28, 165, 54, 'surface', 'accent', { rx: 8 }) + T(427, 49, '행(줄) 4개') + T(427, 71, '카디널리티 = 4', { s: 14, c: 'accent', w: 1 }));
      s += G('2-', R(345, 92, 165, 54, 'surface', 'c2', { rx: 8 }) + T(427, 113, '열(칸) 3개') + T(427, 135, '차수 = 3', { s: 14, c: 'c2', w: 1 }));
      s += G('3-4', R(345, 158, 165, 50, 'ok-soft', 'ok', { rx: 8 }) + T(427, 178, '학년에 올 수 있는 값', { s: 12 }) + T(427, 198, '{1, 2, 3, 4} = 도메인', { s: 12, c: 'ok', w: 1 }));
      s += G('3', A(343, 172, 318, 160, 'ok'));
      s += G('4', R(60, 184, 255, 24, 'bad-soft', 'bad', { rx: 3, dash: '5 4' }) + T(102, 201, '101') + T(187, 201, '김민') + T(272, 201, '1') + no(300, 196, 7) +
        T(181, 228, '똑같은 줄 X · 줄 순서는 상관없음', { s: 12, c: 'bad', w: 1 }));
      s += G('5', MAPP([['출석부', '릴레이션'], ['한 줄', '튜플'], ['칸 제목', '속성']], 340, 156, 172, 24));
      return run(stage, 250, s, [
        '출석부 한 장이 <b>릴레이션(테이블)</b>입니다. 줄과 칸으로 되어 있습니다.',
        '학생 한 명의 한 줄이 <b>튜플(행)</b>입니다. 줄이 4개이니 <b>카디널리티 = 4</b>입니다.',
        '학번·이름·학년 같은 칸 제목이 <b>속성(열)</b>입니다. 칸이 3개이니 <b>차수 = 3</b>입니다.',
        '학년 칸에 들어갈 수 있는 값의 범위가 <b>도메인</b>입니다.',
        '똑같은 줄은 두 번 못 들어가고(<b>튜플 중복 없음</b>), 줄을 섞어도 같은 출석부입니다(<b>순서 없음</b>).',
        '출석부 = 릴레이션, 한 줄 = 튜플, 칸 = 속성. 함정: <b>차수 = 열 개수, 카디널리티 = 행 개수</b>.'
      ], function (st) {
        var rs = all(st, '.s3-row'), sh = [2, 0, 3, 1];
        return function (i) { rs.forEach(function (e, k) { mv(e, 0, 72 + 26 * (i === 4 ? sh[k] : k)); }); };
      });
    }
  });

  /* ===== 4. 키 : 한 명을 찾아내는 이름표 ===== */
  add('키 (Key)', {
    title: '딱 한 명을 찾는 이름표 = 키', speed: 2100,
    init: function (stage) {
      var cols = [[15, 60, '학번'], [75, 90, '주민번호'], [165, 60, '이름'], [225, 60, '학과']], PH = isPH(), z = PH ? 17 : 12;
      var rows = [['1', '010101-3', '김민', '컴공'], ['2', '020202-4', '이서', '전자'], ['3', '030303-3', '김민', '컴공'], ['4', '040404-4', '박준', '전자']];
      function hl(k, col, soft, on) { var q = cols[k]; return G(on, R(q[0] + 1, 41, q[1] - 2, 126, soft, col, { sw: 3, rx: 4 })); }
      var s = hl(2, 'bad', 'bad-soft', '1') + hl(0, 'c4', 'c4-soft', '2') + hl(2, 'c4', 'c4-soft', '2') + hl(0, 'ok', 'ok-soft', '3') + hl(1, 'ok', 'ok-soft', '3') +
        hl(0, 'accent', 'accent-soft', '4-') + hl(1, 'c2', 'c2-soft', '4-');
      cols.forEach(function (q) { s += R(q[0], 40, q[1], 24, 'c2', 'c2', { rx: 0, sw: 1 }) + T(q[0] + q[1] / 2, PH ? 58 : 57, q[2], { c: 'on-c', w: 1, s: z }); });
      rows.forEach(function (r, k) {
        cols.forEach(function (q, j) { s += R(q[0], 64 + 26 * k, q[1], 26, 'none', 'line', { rx: 0, sw: 1 }) + T(q[0] + q[1] / 2, (PH ? 83 : 82) + 26 * k, r[j], { s: z }); });
      });
      s += G('1', R(13, 64, 274, 26, 'none', 'bad', { sw: 3, rx: 3 }) + R(13, 116, 274, 26, 'none', 'bad', { sw: 3, rx: 3 }));
      s += G('1', T(150, 192, '이름으로 찾기 → 김민이 2명!', { c: 'bad', w: 1 }));
      s += G('2', T(150, 192, '학번+이름 → 1명 = 슈퍼키', { c: 'c4', w: 1 }) + T(150, 212, '(그런데 이름은 빼도 됨: 최소성 X)', { s: 12, c: 'muted' }));
      s += G('3', T(150, 192, '학번만, 주민번호만으로도 1명', { c: 'ok', w: 1 }) + T(150, 212, '유일성 + 최소성 = 후보키', { s: 12, c: 'ok' }));
      s += G('4', T(150, 192, '하나를 골라 대표로 = 기본키', { c: 'accent', w: 1 }) + T(150, 212, 'NULL 불가 · 중복 불가', { s: 12, c: 'muted' }));
      s += G('3', T(45, PH ? 34 : 32, '후보키', { s: z, c: 'ok', w: 1 }) + T(120, PH ? 34 : 32, '후보키', { s: z, c: 'ok', w: 1 }));
      s += G('4-', T(45, PH ? 34 : 32, '기본키', { s: z, c: 'accent', w: 1 }) + T(120, PH ? 34 : 32, '대체키', { s: z, c: 'c2', w: 1 }));
      s += G({ on: '4-', c: 's3-crown' }, PG('33,18 33,6 39,12 45,3 51,12 57,6 57,18', 'c4', 'c4'));
      // 외래키
      s += G('5', T(415, 26, '수강 표', { w: 1 }) + T(415, 46, '여기 학번 = 외래키', { s: 12, c: 'accent', w: 1 }) +
        R(335, 60, 80, 76, 'accent-soft', 'accent', { rx: 2, sw: 2.5 }) + R(335, 60, 80, 24, 'c4', 'c4', { rx: 0, sw: 1 }) + R(415, 60, 80, 24, 'c4', 'c4', { rx: 0, sw: 1 }) +
        T(375, 77, '학번', { s: 12, c: 'on-c', w: 1 }) + T(455, 77, '과목', { s: 12, c: 'on-c', w: 1 }) +
        R(335, 84, 160, 26, 'none', 'line', { rx: 0, sw: 1 }) + R(335, 110, 160, 26, 'none', 'line', { rx: 0, sw: 1 }) +
        T(375, 102, '1', { s: 12 }) + T(455, 102, 'DB', { s: 12 }) + T(375, 128, '3', { s: 12 }) + T(455, 128, 'OS', { s: 12 }) +
        AQ(375, 140, 220, 236, 46, 172, 'accent', { sw: 2.5 }) + T(250, 236, '학생의 학번을 가리킴', { s: 12, c: 'accent' }));
      // 포함 관계
      // 폰: 원을 키워 글자 17 이 들어가게
      if (PH) s += G('6', EL(412, 124, 102, 84, 'c4-soft', 'c4') + T(412, 64, '슈퍼키', { s: 17, c: 'c4', w: 1 }) + EL(412, 142, 82, 56, 'ok-soft', 'ok') +
        T(412, 106, '후보키', { s: 17, c: 'ok', w: 1 }) + CI(378, 152, 31, 'accent-soft', 'accent') + T(378, 158, '기본키', { s: 17, c: 'accent', w: 1 }) +
        CI(446, 152, 31, 'c2-soft', 'c2') + T(446, 158, '대체키', { s: 17, c: 'c2', w: 1 }) + T(412, 228, '대체키 = 후보키 − 기본키', { s: 17 }));
      else s += G('6', EL(412, 122, 96, 76, 'c4-soft', 'c4') + T(412, 66, '슈퍼키', { c: 'c4', w: 1 }) + EL(412, 138, 70, 48, 'ok-soft', 'ok') +
        T(412, 106, '후보키', { s: 12, c: 'ok', w: 1 }) + CI(382, 148, 23, 'accent-soft', 'accent') + T(382, 152, '기본키', { s: 12, c: 'accent', w: 1 }) +
        CI(442, 148, 23, 'c2-soft', 'c2') + T(442, 152, '대체키', { s: 12, c: 'c2', w: 1 }) + T(412, 218, '대체키 = 후보키 − 기본키', { s: 12 }));
      return run(stage, 245, s, [
        '학생들 속에서 <b>딱 한 명</b>을 찾아낼 수 있는 이름표(속성)를 고르는 놀이입니다.',
        '이름으로 찾으면 김민이 두 명이라 실패합니다. 이름 혼자로는 키가 될 수 없습니다.',
        '학번+이름이면 한 명이 정해집니다. 하지만 이름은 군더더기 → 유일성만 있는 <b>슈퍼키</b>입니다.',
        '학번만, 주민번호만으로도 한 명이 정해지고 더 뺄 것도 없습니다. 유일성+최소성 = <b>후보키</b>.',
        '후보키 중 하나에 왕관을 씌웁니다 = <b>기본키</b>(NULL·중복 불가). 남은 주민번호는 <b>대체키</b>입니다.',
        '다른 표(수강)가 학생 표의 학번을 가리킵니다. 다른 릴레이션의 기본키를 참조 = <b>외래키</b>.',
        '<b>슈퍼키 ⊃ 후보키 ⊃ 기본키</b>. 후보키에서 기본키를 뺀 나머지가 대체키입니다.'
      ], function (st) {
        var cr = st.querySelector('.s3-crown');
        return function (i) { mv(cr, 0, i >= 4 ? 0 : -14); };
      });
    }
  });

  /* ===== 5. 무결성 : 경비원 ===== */
  add('무결성 제약 조건', {
    title: '입구 경비원 = 무결성 제약', speed: 2000,
    init: function (stage) {
      var cards = [['학번: (빈칸)', '이름: 박', 1], ['학번: 1', '이름: 최', 1], ['학번: 3', '학과: 우주과', 1], ['학번: 3', '나이: -5', 1], ['학번: 3', '이 · 전자 · 21', 0]];
      var s = '', PH = isPH(), z = PH ? 17 : 12;
      // 표 칸: 폰에선 42 x 24, 글자 17 (PC 는 40 x 22, 글자 12)
      var X0 = PH ? 342 : 350, CW = PH ? 42 : 40, RH = PH ? 24 : 22, TY = PH ? 18 : 16;
      // 학생 표
      s += T(430, 30, '학생 표', { s: z, w: 1 });
      ['학번', '이름', '학과', '나이'].forEach(function (h, j) { s += R(X0 + CW * j, 40, CW, RH, 'c2', 'c2', { rx: 0, sw: 1 }) + T(X0 + CW / 2 + CW * j, 40 + TY, h, { s: z, c: 'on-c', w: 1 }); });
      [['1', '홍', '컴공', '20'], ['2', '김', '전자', '22']].forEach(function (r, k) {
        r.forEach(function (v, j) { s += R(X0 + CW * j, 40 + RH * (k + 1), CW, RH, 'surface', 'line', { rx: 0, sw: 1 }) + T(X0 + CW / 2 + CW * j, 40 + RH * (k + 1) + TY, v, { s: z }); });
      });
      var nr = '';
      ['3', '이', '전자', '21'].forEach(function (v, j) { nr += R(X0 + CW * j, 40 + RH * 3, CW, RH, 'ok-soft', 'ok', { rx: 0, sw: 1 }) + T(X0 + CW / 2 + CW * j, 40 + RH * 3 + TY, v, { s: z, w: 1 }); });
      s += G('5-', nr) + G('2', R(X0, 40 + RH, CW, RH, 'none', 'bad', { sw: 3, rx: 2 })) + G('4', R(X0 + CW * 3, 40, CW, RH * 4, 'none', 'bad', { sw: 3, rx: 2 }));
      // 학과 목록
      if (PH) s += T(386, 166, '학과 목록', { s: 17, w: 1 }) + R(344, 174, 84, 24, 'surface', 'line', { rx: 0, sw: 1 }) + R(344, 198, 84, 24, 'surface', 'line', { rx: 0, sw: 1 }) +
        T(386, 192, '컴공', { s: 17 }) + T(386, 216, '전자', { s: 17 }) + G('3', R(340, 170, 92, 56, 'none', 'bad', { sw: 3, dash: '5 4' }) + T(476, 194, '우주과', { s: 17, c: 'bad', w: 1 }) + T(476, 215, '없음', { s: 17, c: 'bad', w: 1 }));
      else s += T(390, 162, '학과 목록', { s: 12, w: 1 }) + R(350, 170, 80, 22, 'surface', 'line', { rx: 0, sw: 1 }) + R(350, 192, 80, 22, 'surface', 'line', { rx: 0, sw: 1 }) +
        T(390, 186, '컴공', { s: 12 }) + T(390, 208, '전자', { s: 12 }) + G('3', R(346, 166, 88, 52, 'none', 'bad', { sw: 3, dash: '5 4' }) + T(474, 196, '우주과 없음', { s: 12, c: 'bad', w: 1 }));
      // 문과 경비원
      s += R(200, 58, 9, 154, 'muted', 'muted', { rx: 3 }) + G({ c: 's3-arm s3-org' }, R(209, 62, 66, 11, 'c4', 'c4', { rx: 4 }) + L(225, 63, 220, 72, 'surface', { sw: 3 }) + L(245, 63, 240, 72, 'surface', { sw: 3 }) + L(265, 63, 260, 72, 'surface', { sw: 3 }));
      s += man(250, 150, 'c2', 'c2-soft', { cap: 1 }) + L(0, 212, 340, 212, 'line');
      var bub = ['기본키가 비었어요', '1번은 이미 있어요', '그런 학과는 없어요', '나이 범위 밖이에요', '통과하세요!'];
      if (PH) {
        // 폰: 말풍선을 두 줄로 (글자 17)
        var bub2 = [['기본키가', '비었어요'], ['1번은', '이미 있어요'], ['그런 학과는', '없어요'], ['나이 범위', '밖이에요'], ['통과하세요!', '']];
        s += G('1-5', R(214, 74, 128, 52, 'surface', 'line', { rx: 12 }) + PG('240,126 250,126 246,138', 'surface', 'line'));
        bub2.forEach(function (b, k) {
          var o = { s: 17, c: k === 4 ? 'ok' : 'bad', w: 1 };
          s += G(String(k + 1), b[1] ? T(278, 96, b[0], o) + T(278, 117, b[1], o) : T(278, 106, b[0], o));
        });
      } else {
        s += G('1-5', R(214, 92, 128, 30, 'surface', 'line', { rx: 12 }) + PG('240,122 250,122 246,134', 'surface', 'line'));
        bub.forEach(function (b, k) { s += G(String(k + 1), T(278, 112, b, { s: 12, c: k === 4 ? 'ok' : 'bad', w: 1 })); });
      }
      // 입력 카드: 폰에선 110 x 62, 글자 17
      var CWD = PH ? 110 : 90;
      cards.forEach(function (cd, k) {
        s += G({ on: String(k + 1), c: 's3-card' }, R(0, 0, CWD, PH ? 64 : 56, 'surface', cd[2] ? 'bad' : 'ok', { rx: 6 }) + T(CWD / 2, PH ? 31 : 22, cd[0], { s: z }) + T(CWD / 2, PH ? 53 : 42, cd[1], { s: z }) +
          (cd[2] ? no(CWD - 10, 10, 7) : CI(CWD - 10, 8, 9, 'ok-soft', 'ok') + ok(CWD - 10, 8)));
      });
      s += G('6', T(12, 160, '빈칸·중복 막기 = 개체 무결성', { a: 's', s: 12, w: 1 }) + T(12, 182, '없는 학과 막기 = 참조 무결성', { a: 's', s: 12, w: 1 }) +
        T(12, 204, '범위 밖 막기 = 도메인 무결성', { a: 's', s: 12, w: 1 }) + T(12, 238, '참조 옵션: CASCADE · SET NULL · SET DEFAULT · RESTRICT', { a: 's', s: 12, c: 'accent', w: 1 }));
      return run(stage, 250, s, [
        '표 입구에 경비원이 서 있습니다. 규칙에 맞지 않는 입력 카드는 못 들어옵니다.',
        '학번(기본키)이 빈칸인 카드 → 거부. 기본키는 <b>NULL 불가</b>입니다 (개체 무결성).',
        '이미 있는 학번 1 → 거부. 기본키는 <b>중복 불가</b>입니다 (개체 무결성).',
        '학과 목록에 없는 "우주과" → 거부. 외래키는 NULL이거나 참조하는 표의 기본키 값이어야 합니다 (<b>참조 무결성</b>).',
        '나이 −5 → 거부. 값은 정해진 범위 안이어야 합니다 (<b>도메인 무결성</b>).',
        '규칙을 모두 지킨 카드는 차단기가 올라가고 새 줄이 됩니다.',
        '빈칸·중복 막기 = 개체, 없는 값 참조 막기 = 참조, 범위 밖 막기 = 도메인 무결성. 참조 옵션은 CASCADE·SET NULL·SET DEFAULT·RESTRICT.'
      ], function (st) {
        var cs = all(st, '.s3-card'), arm = st.querySelector('.s3-arm');
        return function (i) {
          cs.forEach(function (e, k) {
            var at = k + 1;
            var gx = PH ? 84 : 100, gy = PH ? 96 : 100;
            if (i < at) mv(e, PH ? -120 : -100, gy); else if (i === at) mv(e, gx, gy); else if (k < 4) mv(e, gx, 230); else mv(e, 300, gy);
          });
          arm.style.transform = i === 5 ? 'rotate(-70deg)' : 'none';
        };
      });
    }
  });

  /* ===== 6. 관계대수 : 칼과 지퍼 ===== */
  add('관계대수 · 관계해석', {
    title: '표를 다루는 도구 상자', speed: 2100,
    init: function (stage) {
      var s = '', PH = isPH(), z = PH ? 17 : 12;
      var tools = [
        ['가로 칼 σ', '조건 맞는 줄만', 'Select: 행 선택', R(300, 20, 32, 7, 'line', 'muted', { rx: 2 }) + R(330, 17, 12, 13, 'c4', 'c4', { rx: 3 })],
        ['세로 칼 π', '필요한 칸만', 'Project: 열 선택', R(313, 4, 7, 28, 'line', 'muted', { rx: 2 }) + R(310, 30, 13, 12, 'c4', 'c4', { rx: 3 })],
        ['지퍼 ⋈', '같은 칸으로 잇기', 'Join: 결합', L(300, 14, 342, 14, 'c2', { sw: 3 }) + L(300, 32, 342, 32, 'c2', { sw: 3 }) + P('M302 17 l5 12 l5 -12 l5 12 l5 -12 l5 12 l5 -12 l5 12', 'none', 'c2', { sw: 2 })],
        ['다 갖춘 사람 ÷', '모두 포함한 것', 'Division: 나누기', ok(312, 22) + ok(332, 22)]
      ];
      tools.forEach(function (t, k) {
        var y = 22 + 55 * k;
        s += G({ hi: String(k + 1), dim: '5' }, R(290, y, 222, 46, 'surface', 'line', { cls: 's3-hl', rx: 8 }) + '<g transform="translate(0,' + y + ')">' + t[3] + '</g>' +
          T(354, y + 20, t[0], { a: 's', w: 1 }) + G('0-5', T(354, y + 38, t[1], { a: 's', s: 12, c: 'muted' })) + G('6', T(354, y + 38, t[2], { a: 's', s: 12, c: 'accent', w: 1 })));
      });
      // 표
      var cols = ['이름', '학과', '학년'], rows = [['김', '컴공', '1'], ['이', '전자', '2'], ['박', '컴공', '3'], ['최', '기계', '1'], ['정', '컴공', '2']], g = '';
      cols.forEach(function (h, j) { g += G({ dim: j === 1 ? '2' : null }, R(30 + 66 * j, 40, 66, 24, 'c2', 'c2', { rx: 0, sw: 1 }) + T(63 + 66 * j, 57, h, { s: 12, c: 'on-c', w: 1 })); });
      rows.forEach(function (r, k) {
        r.forEach(function (v, j) {
          var d = []; if (r[1] !== '컴공') d.push(1); if (j === 1) d.push(2);
          g += G({ dim: d.length ? d.join(',') : null }, R(30 + 66 * j, 64 + 24 * k, 66, 24, 'surface', 'line', { rx: 0, sw: 1 }) + T(63 + 66 * j, 81 + 24 * k, v, { s: 12 }));
        });
      });
      [0, 2, 4].forEach(function (k) { g += G('1', PG('14,' + (70 + 24 * k) + ' 24,' + (76 + 24 * k) + ' 14,' + (82 + 24 * k), 'accent', 'accent')); });
      [0, 2].forEach(function (j) { g += G('2', PG((57 + 66 * j) + ',24 ' + (69 + 66 * j) + ',24 ' + (63 + 66 * j) + ',34', 'accent', 'accent')); });
      g += G({ on: '1', c: 's3-kh' }, R(30, 194, 190, 7, 'line', 'muted', { rx: 2 }) + R(220, 191, 22, 13, 'c4', 'c4', { rx: 3 }) + T(130, 222, '컴공인 줄만 남김', { s: 12, c: 'accent', w: 1 }));
      g += G({ on: '2', c: 's3-kv' }, R(240, 40, 7, 130, 'line', 'muted', { rx: 2 }) + R(237, 170, 13, 22, 'c4', 'c4', { rx: 3 }) + T(130, 222, '이름 · 학년 칸만 남김', { s: 12, c: 'accent', w: 1 }));
      s += G('0-2', g);
      // 조인
      var ta = T(65, 40, '학생', { s: z, w: 1 }) + R(40, 50, 50, 24, 'c2', 'c2', { rx: 0, sw: 1 }) + R(90, 50, 50, 24, 'ok', 'ok', { rx: 0, sw: 1 }) +
        T(65, 67, '이름', { s: z, c: 'on-c', w: 1 }) + T(115, 67, '코드', { s: z, c: 'on-c', w: 1 });
      [['김', '1'], ['이', '2']].forEach(function (r, k) {
        ta += R(40, 74 + 24 * k, 50, 24, 'surface', 'line', { rx: 0, sw: 1 }) + R(90, 74 + 24 * k, 50, 24, 'ok-soft', 'line', { rx: 0, sw: 1 }) + T(65, 91 + 24 * k, r[0], { s: z }) + T(115, 91 + 24 * k, r[1], { s: z });
      });
      var tb = T(165, 40, '학과', { s: z, w: 1 }) + R(90, 50, 50, 24, 'ok', 'ok', { rx: 0, sw: 1 }) + R(140, 50, 50, 24, 'c4', 'c4', { rx: 0, sw: 1 }) +
        T(115, 67, '코드', { s: z, c: 'on-c', w: 1 }) + T(165, 67, '학과', { s: z, c: 'on-c', w: 1 });
      [['1', '컴공'], ['2', '전자']].forEach(function (r, k) {
        tb += R(90, 74 + 24 * k, 50, 24, 'ok-soft', 'line', { rx: 0, sw: 1 }) + R(140, 74 + 24 * k, 50, 24, 'surface', 'line', { rx: 0, sw: 1 }) + T(115, 91 + 24 * k, r[0], { s: z }) + T(165, 91 + 24 * k, r[1], { s: z });
      });
      s += G('3', ta + G({ c: 's3-tb' }, tb) + T(130, 160, '공통 칸 "코드"로 이어 붙임', { s: z, c: 'ok', w: 1 }) + T(130, 182, '→ 이름 · 코드 · 학과 한 표로', { s: z }));
      // 디비전 (과목 꼬리표: 폰에선 34x24, 글자 17)
      function tag(x, t) { return PH ? R(x, 130, 34, 24, 'c2-soft', 'c2', { rx: 4 }) + T(x + 17, 148, t, { s: 17 }) : R(x, 134, 24, 18, 'c2-soft', 'c2', { rx: 4 }) + T(x + 12, 147, t, { s: 11 }); }
      s += G('4', R(30, 34, 220, 28, 'c4-soft', 'c4', { rx: 8 }) + T(140, 53, '과목 DB, OS를 모두 들은 사람?', { s: 12, w: 1 }) +
        man(85, 92, 'accent', 'accent-soft') + T(104, 96, '김', { a: 's', w: 1 }) + tag(PH ? 50 : 60, 'DB') + tag(88, 'OS') + ok(86, 172) +
        man(195, 92, 'muted', 'paper') + T(214, 96, '이', { a: 's', w: 1 }) + tag(PH ? 178 : 183, 'DB') + no(195, 172, 8) +
        T(140, 210, '결과: 김 (모두 포함)', { c: 'accent', w: 1 }));
      // 대수 vs 해석
      s += G('5', R(25, 34, 115, 150, 'surface', 'c4', { rx: 10 }) + T(82, 56, '요리법', { w: 1, c: 'c4' }) + T(38, 84, '1. 물 끓이기', { a: 's', s: 12 }) +
        T(38, 106, '2. 김치 넣기', { a: 's', s: 12 }) + T(38, 128, '3. 끓이기', { a: 's', s: 12 }) + T(82, 168, '어떻게 = 대수', { s: 12, c: 'c4', w: 1 }) +
        R(150, 34, 115, 150, 'surface', 'c2', { rx: 10 }) + T(207, 56, '주문서', { w: 1, c: 'c2' }) + T(207, 96, '김치찌개', { s: 13 }) + T(207, 118, '하나요!', { s: 13 }) +
        T(207, 168, '무엇을 = 해석', { s: 12, c: 'c2', w: 1 }) + T(145, 212, '해석 기호: ∀ 모든 것 · ∃ 하나라도', { s: 12 }));
      // 정리
      var ch = '';
      [['∪', '합'], ['∩', '교'], ['−', '차'], ['×', '곱']].forEach(function (q, k) {
        ch += PH ? R(28 + 60 * k, 68, 52, 54, 'c2-soft', 'c2', { rx: 8 }) + T(54 + 60 * k, 91, q[0], { s: 18, c: 'c2', w: 1 }) + T(54 + 60 * k, 114, q[1], { s: 17 }) :
          R(28 + 60 * k, 70, 52, 40, 'c2-soft', 'c2', { rx: 8 }) + T(54 + 60 * k, 89, q[0], { s: 16, c: 'c2', w: 1 }) + T(54 + 60 * k, 105, q[1], { s: 11 });
      });
      s += G('6', T(140, 56, '일반 집합 연산', { w: 1 }) + ch + T(140, 142, '× 교차곱: 차수는 더하고', { s: 12 }) + T(140, 162, '카디널리티는 곱합니다', { s: 12 }));
      return run(stage, 250, s, [
        '표를 다루는 도구 상자입니다. 가로 칼, 세로 칼, 지퍼, "다 갖춘 사람 찾기" 도구가 있습니다.',
        '가로 칼은 조건에 맞는 <b>줄(행)</b>만 잘라 냅니다. 여기선 학과가 컴공인 줄 = <b>σ Select</b>.',
        '세로 칼은 필요한 <b>칸(열)</b>만 잘라 냅니다. 이름·학년 칸만 = <b>π Project</b>.',
        '두 표를 같은 칸(코드)으로 지퍼처럼 이어 붙입니다 = <b>⋈ Join</b>.',
        '과목을 <b>모두</b> 들은 사람만 남깁니다. 김은 DB·OS 둘 다, 이는 하나뿐 = <b>÷ Division</b>.',
        '요리법처럼 <b>어떻게</b> 구할지 순서를 적으면 관계대수(절차적), 주문서처럼 <b>무엇을</b> 원하는지만 말하면 관계해석(비절차적)입니다.',
        '가로 칼=σ, 세로 칼=π, 지퍼=⋈, 다 갖춘 사람=÷ (순수 관계 연산). 일반 집합 연산은 ∪ ∩ − × 입니다.'
      ], function (st) {
        var kh = st.querySelector('.s3-kh'), kv = st.querySelector('.s3-kv'), tb = st.querySelector('.s3-tb');
        return function (i) { mv(kh, i === 1 ? 0 : -60, 0); mv(kv, 0, i === 2 ? 0 : -50); mv(tb, i === 3 ? 0 : 90, 0); };
      });
    }
  });

  /* ===== 7. 정규화 : 이사 짐 정리 ===== */
  add('정규화', {
    title: '이사 짐 정리로 보는 정규화', speed: 2100,
    init: function (stage) {
      function item(t) {
        if (t === 0) return R(0, 0, 18, 24, 'c2-soft', 'c2', { rx: 2 }) + L(5, 2, 5, 22, 'c2', { sw: 1.5 });
        if (t === 1) return P('M5 2 L0 7 L3 11 L6 9 V24 H18 V9 L21 11 L24 7 L19 2 Q12 6 5 2 Z', 'c4-soft', 'c4');
        return P('M0 10 H24 Q24 24 12 24 Q0 24 0 10 Z', 'ok-soft', 'ok') + L(4, 15, 20, 15, 'ok', { sw: 1.2 });
      }
      var types = [0, 0, 0, 1, 1, 1, 2, 2, 2];
      var mix0 = [[40, 108], [120, 152], [186, 110], [64, 109], [150, 112], [190, 160], [80, 160], [44, 165], [152, 162]];
      var mix2 = mix0.slice(); mix2[3] = [80, 112];
      var bx = [258, 346, 434], s = '', PH = isPH();
      s += G({ dim: '3-' }, PG('25,95 12,78 118,78 125,95', 'c4-soft', 'c4') + PG('125,95 132,78 238,78 225,95', 'c4-soft', 'c4') + R(25, 95, 200, 110, 'c4-soft', 'c4', { rx: 4 }) + T(125, 226, '짐 상자 하나', { s: 12, c: 'muted' }));
      s += G('0-1', R(35, 103, 58, 34, 'none', 'bad', { rx: 8, dash: '5 3', sw: 2.5 }) + T(64, PH ? 153 : 150, '묶음', { s: PH ? 17 : 12, c: 'bad', w: 1 }));
      ['책', '옷', '그릇'].forEach(function (nm, k) {
        s += G({ on: '3-', hi: '4' }, R(bx[k], 140, 78, 66, 'c4-soft', 'c4', { rx: 4 }) + (PH ? R(bx[k] + 7, 179, 64, 24, 'surface', 'c4', { rx: 4, cls: 's3-hl s3-hf' }) + T(bx[k] + 39, 197, nm, { s: 17, w: 1 }) :
          R(bx[k] + 14, 184, 50, 18, 'surface', 'c4', { rx: 4, cls: 's3-hl s3-hf' }) + T(bx[k] + 39, 197, nm, { s: 12, w: 1 })));
      });
      s += G('5', R(318, 132, 54, 14, 'c2', 'c2', { rx: 3 }) + T(345, 124, '일부러 묶기 = 반정규화', { c: 'c2', w: 1 }));
      s += G('3', T(386, 124, '"무엇에 딸렸나"로 나누기', { c: 'ok', w: 1 }));
      s += G('4', T(386, 124, '이름표 = 결정자', { c: 'accent', w: 1 }));
      types.forEach(function (t, k) { s += G({ c: 's3-it', k: k }, item(t)); });
      var an = [['삽입 이상', '새 물건 넣기 곤란'], ['삭제 이상', '빼다 딴 것도 잃음'], ['갱신 이상', '여러 곳을 고쳐야']], ag = '';
      an.forEach(function (a, k) { ag += R(10 + 170 * k, 12, 160, 46, 'bad-soft', 'bad', { rx: 8 }) + T(90 + 170 * k, 31, a[0], { c: 'bad', w: 1 }) + T(90 + 170 * k, 50, a[1], { s: 12 }); });
      s += G('1', ag);
      var nf = [['1NF', '원자값'], ['2NF', '부분 X'], ['3NF', '이행 X'], ['BCNF', '결정자'], ['4NF', '다치 X'], ['5NF', '조인 X']], ng = '';
      nf.forEach(function (n, k) { ng += G({ on: '6', st: 'transition-delay:' + (k * 0.12) + 's' }, R(6 + 86 * k, 12, 80, 46, 'accent-soft', 'accent', { rx: 8 }) + T(46 + 86 * k, 31, n[0], { c: 'accent', w: 1 }) + T(46 + 86 * k, 50, n[1], { s: 12 })); });
      s += ng;
      return run(stage, 240, s, [
        '이사 짐이 한 상자에 마구 섞여 있습니다. 중복이 많고 정리가 안 된 표와 같습니다.',
        '섞여 있으면 문제가 납니다: 새 물건 넣기 곤란(<b>삽입 이상</b>), 빼다가 딴 것까지 잃음(<b>삭제 이상</b>), 같은 걸 여러 곳에서 고침(<b>갱신 이상</b>).',
        '먼저 묶음을 풀어 물건을 하나씩 낱개로 만듭니다 = <b>1NF</b>(모든 값이 원자값).',
        '물건이 "무엇에 딸렸는지"에 따라 상자를 나눕니다. 일부에만 딸린 것 분리 = <b>2NF</b>, 건너서 딸린 것 분리 = <b>3NF</b>.',
        '상자 이름표만 보면 안의 물건이 정해집니다. 정하는 쪽(결정자)이 모두 후보키 = <b>BCNF</b>.',
        '자주 같이 꺼내는 상자는 일부러 묶어 두기도 합니다. 성능을 위해 중복을 허용 = <b>반정규화</b>.',
        '정규화 = 짐을 종류별 상자로. 순서 암기 "<b>도부이결다조</b>": 원자값 → 부분 → 이행 → 결정자 → 다치 → 조인.'
      ], function (st) {
        var its = all(st, '.s3-it'), cnt;
        return function (i) {
          cnt = [0, 0, 0];
          its.forEach(function (e, k) {
            var t = types[k], q;
            if (i >= 3) { q = [bx[t] + 6 + 23 * cnt[t], 152]; cnt[t]++; } else q = (i === 2 ? mix2 : mix0)[k];
            mv(e, q[0], q[1]);
          });
        };
      });
    }
  });

  /* ===== 8. 함수적 종속 : 자판기 ===== */
  add('함수적 종속', {
    title: '자판기로 보는 함수적 종속', speed: 2100,
    init: function (stage) {
      function can(col, soft) { return R(0, 0, 20, 32, soft, col, { rx: 5 }) + R(0, 10, 20, 9, col, col, { rx: 0, sw: 1 }); }
      var PH = isPH(), z = PH ? 17 : 13;
      var s = R(25, 18, 170, 215, 'c2-soft', 'c2', { rx: 12 }) + R(38, 32, 108, 84, 'surface', 'line', { rx: 6 });
      var cs = [['bad', 'bad-soft'], ['ok', 'ok-soft'], ['c4', 'c4-soft']];
      cs.forEach(function (q, k) { s += '<g transform="translate(' + (48 + 32 * k) + ',48)">' + can(q[0], q[1]) + '</g>' + T(58 + 32 * k, 104, k + 1, { s: 12, c: 'muted', w: 1 }); });
      [1, 2, 3].forEach(function (n, k) {
        s += G(k === 0 ? { hi: '1,2,7' } : {}, CI(170, 48 + 28 * k, 11, 'surface', 'c2', { cls: 's3-hl s3-hf' }) + T(170, 53 + 28 * k, n, { s: 13, w: 1 }));
      });
      s += R(55, 150, 90, 8, 'muted', 'muted', { rx: 3 }) + R(50, PH ? 168 : 174, 100, PH ? 39 : 42, 'paper', 'line', { rx: 6 }) + T(100, PH ? 226 : 228, '나오는 곳', { s: PH ? 17 : 12, c: 'muted' });
      s += G({ on: '1-', c: 's3-can' }, can('bad', 'bad-soft'));
      function box(x, y, w, t, col, soft) { return R(x, y, w, 34, soft, col, { rx: 8 }) + T(x + w / 2, y + 22, t, { w: 1 }); }
      s += G('1', box(230, 70, 90, '버튼 1', 'accent', 'accent-soft') + A(322, 87, 398, 87, 'ink', { sw: 2.5 }) + box(400, 70, 100, '콜라', 'bad', 'bad-soft') +
        T(275, 128, '결정자 X', { c: 'accent', w: 1 }) + T(450, 128, '종속자 Y', { c: 'bad', w: 1 }) + T(365, 170, 'X → Y', { s: 16, w: 1 }));
      s += G('2', T(340, 54, '1번 → 콜라', {}) + ok(400, 50) + T(340, 80, '1번 → 콜라', {}) + ok(400, 76) + T(340, 106, '1번 → 콜라', {}) + ok(400, 102) +
        T(365, 140, '언제나 하나로 정해짐', { c: 'ok', w: 1 }) + T(365, 180, '학번 101 → 이름 김민', { c: 'accent', w: 1 }) + T(365, 200, '(학번이 이름을 결정)', { s: 12, c: 'muted' }));
      // 표 값으로 판정: 같은 X 값이면 Y 값도 늘 같은가?
      var tr = [['101', '김', 'DB'], ['102', '이', 'OS'], ['101', '김', 'OS'], ['103', '김', 'DB']], tg = '';
      tg += R(222, 26, 168, 24, 'paper', 'line', { rx: 0 }) + T(250, PH ? 44 : 43, '학번', { s: z, w: 1 }) + T(306, PH ? 44 : 43, '이름', { s: z, w: 1 }) + T(362, PH ? 44 : 43, '과목', { s: z, w: 1 });
      tr.forEach(function (r, k) {
        var y = 50 + 24 * k, hiA = r[0] === '101', hiB = r[1] === '김';
        tg += R(222, y, 168, 24, 'surface', 'line', { rx: 0 }) +
          G({ on: '3', st: '' }, R(224, y + 2, 52, 20, hiA ? 'c2-soft' : 'surface', 'none', { rx: 3 })) + T(250, y + (PH ? 18 : 17), r[0], { s: z }) + T(306, y + (PH ? 18 : 17), r[1], hiB ? { s: z, c: 'bad', w: 1 } : { s: z }) + T(362, y + (PH ? 18 : 17), r[2], { s: z });
      });
      var ry = PH ? [60, 82, 106, 138, 160, 184] : [64, 82, 104, 140, 158, 180];
      tg += T(455, ry[0], '학번 101 →', { s: z }) + T(455, ry[1], '이름 늘 "김"', { s: z, c: 'ok', w: 1 }) + T(455, ry[2], '학번 → 이름 ✓', { s: z, c: 'ok', w: 1 }) +
        T(455, ry[3], '이름 "김" →', { s: z }) + T(455, ry[4], '학번 101, 103', { s: z, c: 'bad', w: 1 }) + T(455, ry[5], '이름 → 학번 ✗', { s: z, c: 'bad', w: 1 }) +
        T(306, PH ? 176 : 172, '같은 X 값 → 같은 Y 값?', { s: z, c: 'accent', w: 1 });
      s += G('3', tg);
      s += G('4', box(225, 34, 70, '학번', 'c2', 'c2-soft') + box(225, 82, 70, '과목', 'c2', 'c2-soft') + box(420, 58, 80, '성적', 'ok', 'ok-soft') +
        A(297, 51, 418, 70, 'ok', { sw: 2.5 }) + A(297, 99, 418, 82, 'ok', { sw: 2.5 }) + T(365, 136, '둘 다 있어야 정해짐 = 완전', { c: 'ok', w: 1 }) +
        box(225, 152, 70, '학번', 'c2', 'c2-soft') + box(420, 152, 80, '이름', 'c4', 'c4-soft') + A(297, 169, 418, 169, 'c4', { sw: 2.5 }) +
        T(365, 208, '학번만으로 정해짐 = 부분', { c: 'c4', w: 1 }) + T(365, 228, '(기본키 = 학번 + 과목)', { s: 12, c: 'muted' }));
      s += G('5', box(222, 70, 80, '학번', 'c2', 'c2-soft') + box(328, 70, 80, '학과', 'c2', 'c2-soft') + box(434, 70, 80, '학과장', 'c2', 'c2-soft') +
        A(303, 87, 326, 87, 'ink', { sw: 2.5 }) + A(409, 87, 432, 87, 'ink', { sw: 2.5 }) + AQ(262, 106, 368, 168, 474, 106, 'accent', { sw: 2.5, dash: '6 4' }) +
        T(368, 172, 'A → B, B → C 이면 A → C', { s: 13 }) + T(368, 196, '= 이행 함수 종속', { c: 'accent', w: 1 }));
      // Armstrong 공리: 규칙 + 같은 표의 예
      function ax(y, nm, rule, ex) { return R(214, y, 300, 50, 'accent-soft', 'accent', { rx: 8 }) + T(226, y + 21, nm, { a: 's', w: 1, c: 'accent' }) + T(276, y + 21, rule, { a: 's', s: 13 }) + T(226, y + 41, ex, { a: 's', s: 13, c: 'muted' }); }
      s += G('6', T(365, 22, 'Armstrong 공리 (예: 학번→학과, 학과→학과장)', { s: 13, w: 1 }) +
        ax(32, '반사', 'Y ⊆ X 이면 X → Y', '(학번, 이름) → 이름 (자기 일부는 당연)') +
        ax(90, '증가', 'X → Y 이면 XZ → YZ', '(학번, 과목) → (학과, 과목)') +
        ax(148, '이행', 'X → Y, Y → Z 이면 X → Z', '학번 → 학과장') + T(365, 222, '+ 결합 · 분해 · 의사이행', { c: 'muted' }));
      s += G('7', MAPP([['버튼', '결정자 X'], ['나온 음료', '종속자 Y'], ['버튼 → 음료', 'X → Y']], 222, 50, 290, 32));
      return run(stage, 240, s, [
        '자판기에서 버튼을 누르면 음료가 나옵니다. 버튼이 음료를 <b>결정</b>합니다.',
        '1번 버튼 → 콜라. 이처럼 X 값이 Y 값을 정하면 <b>X → Y</b>, X는 결정자, Y는 종속자입니다.',
        '몇 번을 눌러도 1번은 항상 콜라 하나입니다. 학번을 알면 이름이 하나로 정해지는 것과 같습니다.',
        '<b>표 값으로 판정</b>: 같은 X 값이 나올 때마다 Y 값도 늘 같으면 X → Y. 학번 101은 두 번 다 "김" → <b>학번 → 이름</b>. "김"은 학번이 101·103 둘 → 이름 → 학번은 <b>아님</b>.',
        '(학번+과목)이 기본키일 때 성적은 둘 다 있어야 정해집니다 = <b>완전</b>. 이름은 학번만으로 정해짐 = <b>부분 함수 종속</b>.',
        '학번 → 학과, 학과 → 학과장이면 학번 → 학과장도 됩니다. 건너서 정해짐 = <b>이행 함수 종속</b>.',
        '이미 아는 종속에서 새 종속을 끌어내는 규칙 = <b>Armstrong 공리</b>. <b>반사</b>(자기 일부), <b>증가</b>(양쪽에 같은 것 붙이기), <b>이행</b>(건너가기) + 결합·분해·의사이행.',
        '버튼 = 결정자 X, 음료 = 종속자 Y, 버튼 → 음료 = <b>X → Y</b>.'
      ], function (st) {
        var cn = st.querySelector('.s3-can');
        return function (i) { mv(cn, i >= 1 ? 90 : 48, i >= 1 ? (PH ? 172 : 180) : 48); };
      });
    }
  });

  /* ===== 9. SQL 분류 : 건물 ===== */
  add('SQL 분류', {
    title: '건물로 보는 DDL · DML · DCL', speed: 2000,
    init: function (stage) {
      var s = L(0, 212, 520, 212, 'line'), PH = isPH();
      s += man(50, 176, 'c4', 'c4-soft', { hat: 1 }) + man(120, 176, 'c2', 'c2-soft') + man(400, 176, 'muted', 'paper') + man(470, 176, 'ok', 'ok-soft', { cap: 1 });
      s += T(50, 234, '건축가', { s: 12, c: 'muted' }) + T(120, 234, '이삿짐', { s: 12, c: 'muted' }) + T(400, 234, '입주자', { s: 12, c: 'muted' }) + T(470, 234, '관리인', { s: 12, c: 'muted' });
      var b = R(190, 160, 140, 52, 'c4-soft', 'c4', { rx: 2 }) + R(250, 182, 20, 30, 'c4', 'c4', { rx: 2 }) + R(296, 172, 22, 16, 'surface', 'c4', { rx: 2 }) +
        G('2-4,6', R(190, 110, 140, 50, 'c4-soft', 'c4', { rx: 2 }) + R(204, 122, 22, 16, 'surface', 'c4', { rx: 2 }) + R(249, 122, 22, 16, 'surface', 'c4', { rx: 2 }) + R(294, 122, 22, 16, 'surface', 'c4', { rx: 2 })) +
        G({ c: 's3-roof' }, PG('182,0 260,-28 338,0', 'bad-soft', 'bad'));
      s += G({ on: '1-4,6', c: 's3-bld' }, b);
      s += G('5', CI(205, 206, 7, 'line', 'none') + CI(228, 200, 9, 'line', 'none') + CI(260, 204, 8, 'line', 'none') + CI(292, 200, 10, 'line', 'none') + CI(318, 206, 7, 'line', 'none') +
        T(260, 150, 'DROP: 건물째 없어짐', { c: 'bad', w: 1 }) + T(260, 172, '(DELETE는 가구만 뺌)', { s: 12, c: 'muted' }));
      s += G({ on: '1-2', c: 's3-tbl' }, R(0, 0, 26, 5, 'c4', 'c4', { rx: 1 }) + L(3, 5, 3, 14, 'c4') + L(23, 5, 23, 14, 'c4'));
      s += G({ on: '0-4,6', c: 's3-sofa' }, R(0, 0, 34, 11, 'c2-soft', 'c2', { rx: 4 }) + R(0, 9, 34, 13, 'c2-soft', 'c2', { rx: 4 }));
      s += G({ c: 's3-key' }, CI(0, 0, 6, 'none', 'c4', { sw: 3 }) + R(5, -2, 15, 4, 'c4', 'c4', { rx: 1 }) + R(15, 2, 3, 4, 'c4', 'c4', { rx: 0 }));
      s += G('4', A(458, 128, 414, 128, 'ok', { sw: 2.5 }) + T(436, PH ? 118 : 120, 'GRANT', { s: PH ? 17 : 12, c: 'ok', w: 1 }) + A(414, PH ? 157 : 152, 458, PH ? 157 : 152, 'bad', { sw: 2, dash: '4 3' }) + T(436, PH ? 145 : 146, 'REVOKE', { s: PH ? 17 : 12, c: 'bad', w: 1 }));
      var lab = [null, ['CREATE · 짓기', 'c4'], ['ALTER · 구조 고치기 (층 추가)', 'c4'], ['INSERT 넣기 · DELETE 빼기', 'c2'], ['GRANT 주기 · REVOKE 회수', 'ok'], ['DROP · 부수기', 'bad']];
      lab.forEach(function (l, k) { if (l) s += G(String(k), T(260, 34, l[0], { s: 15, c: l[1], w: 1 })); });
      s += G('6', T(14, 22, '짓기·고치기·부수기 = DDL (CREATE ALTER DROP TRUNCATE)', { a: 's', s: 12, c: 'c4', w: 1 }) +
        T(14, 44, '가구 넣기·빼기·바꾸기·보기 = DML (INSERT DELETE UPDATE SELECT)', { a: 's', s: 12, c: 'c2', w: 1 }) +
        T(14, 66, '열쇠 주고 회수 = DCL (GRANT REVOKE COMMIT ROLLBACK)', { a: 's', s: 12, c: 'ok', w: 1 }));
      return run(stage, 245, s, [
        'SQL을 건물로 봅니다. 건축가는 건물을, 이삿짐 직원은 가구를, 관리인은 열쇠를 다룹니다.',
        '빈 땅에 건물을 짓습니다 = <b>CREATE</b>. 건물(테이블) 구조를 다루는 일은 <b>DDL</b>입니다.',
        '층을 하나 올립니다. 구조를 바꾸는 것 = <b>ALTER</b> (예: 주소 열 추가). 역시 DDL입니다.',
        '건물은 그대로 두고 가구만 넣고(<b>INSERT</b>) 뺍니다(<b>DELETE</b>). 바꾸기(UPDATE)·보기(SELECT)도 같은 <b>DML</b>입니다.',
        '관리인이 열쇠를 주고(<b>GRANT</b>) 회수합니다(<b>REVOKE</b>). 권한을 다루는 것 = <b>DCL</b>.',
        '건물째 부수면 <b>DROP</b>(DDL)입니다. 가구만 빼는 DELETE(DML)와 헷갈리지 마세요.',
        '건물 = DDL, 가구 = DML, 열쇠 = DCL. COMMIT·ROLLBACK도 이 카드에선 DCL로 분류합니다.'
      ], function (st) {
        var bld = st.querySelector('.s3-bld'), roof = st.querySelector('.s3-roof'), tbl = st.querySelector('.s3-tbl'),
          sofa = st.querySelector('.s3-sofa'), key = st.querySelector('.s3-key');
        return function (i) {
          mv(bld, 0, i === 5 ? 30 : 0);
          mv(roof, 0, (i >= 2 && i !== 5) ? 110 : 160);
          mv(tbl, i < 3 ? 288 : 150, 197);
          mv(sofa, i >= 3 ? 205 : 138, 190);
          mv(key, i === 4 ? 410 : 486, 196);
        };
      });
    }
  });

  /* ===== 10. SELECT : 장보기 ===== */
  add('SELECT 문', {
    title: '장보기로 보는 SELECT', speed: 2000,
    init: function (stage) {
      var cl = ['FROM', 'WHERE', 'GROUP BY', 'HAVING', 'SELECT', 'ORDER BY'], mt = ['마트', '과일만', '종류별 봉투', '2개 이상', '영수증 칸', '계산대 정렬'], s = '', hd = '';
      // 폰: 절 이름 칸을 2개씩 3줄로 (글자 17), 아래 그림은 46 내림
      var PH = isPH(), DY = PH ? 46 : 0;
      cl.forEach(function (n, k) {
        if (PH) {
          var x = 6 + 256 * (k % 2), y = 6 + 30 * Math.floor(k / 2);
          hd += G({ hi: k + ',6' }, R(x, y, 250, 26, 'surface', 'line', { rx: 13, cls: 's3-hl s3-hf' }) + T(x + 62, y + 19, n, { s: 17, w: 1 })) + G('6', T(x + 178, y + 19, mt[k], { s: 17, c: 'accent', w: 1 }));
        } else hd += G({ hi: k + ',6' }, R(6 + 86 * k, 6, 78, 24, 'surface', 'line', { rx: 12, cls: 's3-hl s3-hf' }) + T(45 + 86 * k, 23, n, { s: 12, w: 1 })) + G('6', T(45 + 86 * k, 47, mt[k], { s: 12, c: 'accent', w: 1 }));
      });
      s += R(10, 60, 160, 140, 'surface', 'muted', { rx: 6 }) + (PH ? R(48, 63, 84, 24, 'accent', 'accent', { rx: 4 }) + T(90, 81, '마트', { s: 17, c: 'on-c', w: 1 }) : R(55, 64, 70, 18, 'accent', 'accent', { rx: 4 }) + T(90, 77, '마트', { s: 12, c: 'on-c', w: 1 })) +
        L(12, 120, 168, 120, 'muted', { sw: 3 }) + L(12, 190, 168, 190, 'muted', { sw: 3 });
      s += PG('190,150 290,150 282,190 198,190', 'surface', 'muted') + L(290, 150, 302, 136, 'muted', { sw: 3 }) + CI(206, 198, 5, 'muted', 'muted') + CI(274, 198, 5, 'muted', 'muted') +
        T(240, 222, '장바구니', { s: 12, c: 'muted' });
      s += G('1', T(240, 140, 'WHERE 과일만!', { s: 12, c: 'accent', w: 1 }));
      var kinds = [['사과', 'bad', 'bad-soft'], ['귤', 'c4', 'c4-soft'], ['포도', 'c2', 'c2-soft']], bx = [310, 380, 450];
      kinds.forEach(function (q, k) {
        s += G(k === 2 ? '2-3' : '2-', P('M' + bx[k] + ' 146 h56 l-4 54 h-48 z', 'paper', 'muted') + P('M' + (bx[k] + 18) + ' 146 q10 -14 20 0', 'none', 'muted') +
          T(bx[k] + 28, 218, q[0], { s: 12, w: 1, c: q[1] }) + (k === 2 ? G('3', no(bx[k] + 28, 172, 14)) : ''));
      });
      s += G('3', T(410, 132, 'HAVING 2개 이상만', { s: 12, c: 'accent', w: 1 }));
      // 물건: 0 사과 1 귤 2 포도 3 우유
      var its = [0, 3, 1, 0, 2, 0, 3, 1], shelf = [];
      its.forEach(function (t, k) { shelf.push([30 + 40 * (k % 4), k < 4 ? 106 : 176]); });
      function draw(t) {
        if (t === 3) return R(-7, -10, 14, 22, 'paper', 'muted', { rx: 2 }) + PG('-7,-10 0,-16 7,-10', 'paper', 'muted');
        if (t === 2) return CI(-5, -3, 5, 'c2-soft', 'c2') + CI(5, -3, 5, 'c2-soft', 'c2') + CI(0, 5, 5, 'c2-soft', 'c2');
        var q = kinds[t];
        return CI(0, 0, 9, q[2], q[1]) + L(0, -9, 3, -14, 'ok', { sw: 2 });
      }
      its.forEach(function (t, k) { s += G({ c: 's3-g', k: k, dim: t === 3 ? '1-' : null, on: t === 2 ? '0-3' : null }, draw(t)); });
      var rc = R(340, 54, 150, 80, 'surface', 'line', { rx: 4 }) + T(415, 72, '종류 | 개수', { s: 12, w: 1 }) + L(350, 79, 480, 79, 'line', { sw: 1 }) +
        G({ c: 's3-rl' }, T(415, 0, '사과  3', { s: 13 })) + G({ c: 's3-rl' }, T(415, 0, '귤  2', { s: 13 }));
      s += G('4-', rc) + G('5', T(262, 104, 'ASC 오름차순', { s: 12, c: 'accent', w: 1 }));
      var cartP = [[205, 176], [225, 176], [245, 176], [265, 176], [215, 160], [235, 160]];
      var bagP = { 0: [[324, 182], [344, 182], [334, 164]], 1: [[396, 182], [418, 182]], 2: [[478, 180]] };
      s = hd + (DY ? '<g transform="translate(0,' + DY + ')">' + s + '</g>' : s);
      return run(stage, 230 + DY, s, [
        '장보기로 SELECT를 봅니다. 먼저 어느 마트(테이블)에 갈지 정합니다 = <b>FROM</b>.',
        '진열대에서 과일만 장바구니에 담습니다. 줄 하나하나를 조건으로 거르기 = <b>WHERE</b>.',
        '담은 과일을 종류별 봉투에 나눕니다 = <b>GROUP BY</b>.',
        '봉투 중 2개 이상 든 것만 남깁니다. 묶음(그룹)에 거는 조건 = <b>HAVING</b> (집계 조건은 여기에).',
        '영수증에 적을 칸(종류, 개수)을 고릅니다 = <b>SELECT</b> (COUNT 같은 집계 함수 사용).',
        '계산대에서 개수 순으로 정렬합니다 = <b>ORDER BY</b>. 기본값은 오름차순(ASC)입니다.',
        '실행 순서: <b>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</b>. 쓰는 순서와 다릅니다.'
      ], function (st) {
        var gs = all(st, '.s3-g'), rl = all(st, '.s3-rl');
        return function (i) {
          var ci = 0, bc = [0, 0, 0];
          gs.forEach(function (e, k) {
            var t = its[k], q = shelf[k];
            if (t !== 3) {
              if (i === 1) q = cartP[ci]; else if (i >= 2) q = bagP[t][bc[t]];
              ci++; bc[t]++;
            }
            mv(e, q[0], q[1]);
          });
          var srt = i >= 5;
          mv(rl[0], 0, srt ? 120 : 98); mv(rl[1], 0, srt ? 98 : 120);
        };
      });
    }
  });

  /* ===== 11. 뷰 · 인덱스 · 카탈로그 ===== */
  add('뷰 · 인덱스 · 카탈로그', {
    title: '창문 · 색인 · 관리 대장', speed: 2200,
    init: function (stage) {
      var s = '';
      // 개요
      var ov = R(50, 56, 80, 72, 'c2-soft', 'c2', { rx: 4, sw: 3 }) + L(90, 56, 90, 128, 'c2', { sw: 3 }) + L(50, 92, 130, 92, 'c2', { sw: 3 }) +
        R(220, 52, 80, 82, 'c4-soft', 'c4', { rx: 4 }) + L(230, 52, 230, 134, 'c4') + L(240, 76, 290, 76, 'c4', { sw: 1.5 }) + L(240, 92, 290, 92, 'c4', { sw: 1.5 }) + L(240, 108, 290, 108, 'c4', { sw: 1.5 }) +
        R(390, 52, 80, 82, 'ok-soft', 'ok', { rx: 4 }) + L(400, 74, 460, 74, 'ok', { sw: 1.5 }) + L(400, 92, 460, 92, 'ok', { sw: 1.5 }) + L(400, 110, 460, 110, 'ok', { sw: 1.5 }) +
        T(90, 158, '창문', { w: 1 }) + T(260, 158, '책 뒤 색인', { w: 1 }) + T(430, 158, '관리 대장', { w: 1 }) +
        G('6', T(90, 184, '뷰 = 가상 테이블', { c: 'accent', w: 1 }) + T(260, 184, '인덱스 = 빠른 검색', { c: 'accent', w: 1 }) + T(430, 184, '카탈로그 = 데이터 사전', { c: 'accent', w: 1 }) +
          T(90, 206, '보안 · 논리적 독립성', { s: 12, c: 'muted' }) + T(260, 206, '삽입·삭제 잦으면 부담', { s: 12, c: 'muted' }) + T(430, 206, '사용자는 보기만', { s: 12, c: 'muted' }));
      s += G('0,6', ov);
      // 뷰 패널
      var hd = ['학번', '이름', '학과', '주소', '연락처'], vr = [['1', '김', '컴공', '서울', '010'], ['2', '이', '전자', '부산', '011'], ['3', '박', '컴공', '대구', '016'], ['4', '최', '기계', '광주', '017'], ['5', '정', '전자', '인천', '019']];
      var w = R(20, 30, 300, 190, 'c4-soft', 'c4', { rx: 4 });
      for (var r = 0; r < 6; r++) for (var cc = 0; cc < 5; cc++) {
        var d = []; if (!(cc <= 1 && r <= 3)) d.push(1); if (!(cc <= 2 && r <= 3)) d.push(2);
        w += G({ dim: d.length ? d.join(',') : null }, R(35 + 50 * cc, 45 + 26 * r, 50, 26, r ? 'surface' : 'c2', r ? 'line' : 'c2', { rx: 0, sw: 1 }) +
          T(60 + 50 * cc, 63 + 26 * r, r ? vr[r - 1][cc] : hd[cc], { s: 12, c: r ? 'ink' : 'on-c', w: r ? 0 : 1 }));
      }
      w += G('1', R(32, 42, 106, 110, 'none', 'c2', { sw: 5, rx: 3 })) + G('2', R(32, 42, 106, 110, 'none', 'bad', { sw: 3, rx: 3, dash: '6 4' }) + R(32, 42, 156, 110, 'none', 'ok', { sw: 5, rx: 3 }));
      w += man(360, 136, 'c2', 'c2-soft') + G('1', T(420, 70, '필요한 칸만 보임', { c: 'c2', w: 1 }) + T(420, 92, '진짜 표는 벽, 창은 가상', { s: 12, c: 'muted' })) +
        G('2', T(420, 62, '창 모양 바꾸기: ALTER X', { s: 12, c: 'bad', w: 1 }) + T(420, 84, '떼고(DROP) 새로(CREATE)', { s: 12, c: 'ok', w: 1 }) + T(420, 206, '벽 허물면 창도 사라짐', { s: 12, c: 'muted' }));
      s += G('1-2', w);
      // 인덱스 패널
      var ix = R(20, 40, 140, 170, 'surface', 'line', { rx: 4 }) + R(160, 40, 140, 170, 'surface', 'line', { rx: 4 }) + T(90, 64, '색인', { w: 1 }) +
        T(34, 94, '관계 … 12', { a: 's', s: 12 }) + G({ hi: '3' }, R(28, 102, 124, 22, 'none', 'none', { cls: 's3-hl', rx: 4 }) + T(34, 118, '정규화 … 87', { a: 's', s: 12, w: 1 })) +
        T(34, 142, '트랜잭션 … 120', { a: 's', s: 12 }) + G('4', T(34, 166, '뷰 … 60  (새로 적음)', { a: 's', s: 12, c: 'bad', w: 1 }));
      for (r = 0; r < 6; r++) ix += L(174, 64 + 22 * r, 286, 64 + 22 * r, 'line', { sw: 4 });
      ix += R(372, 60, 110, 120, 'paper', 'line', { rx: 3 }) + R(366, 54, 110, 120, 'paper', 'line', { rx: 3 }) + R(360, 48, 110, 120, 'surface', 'c4', { rx: 3 }) + T(415, 100, '87쪽', { s: 15, c: 'c4', w: 1 }) +
        G('3', AQ(152, 113, 250, 6, 356, 80, 'accent', { sw: 3 }) + T(415, 200, '1쪽부터 넘기지 않고 바로!', { s: 12, c: 'ok', w: 1 })) +
        G('4', T(415, 196, '새 내용마다 색인도 고침', { s: 12, c: 'bad', w: 1 }) + T(415, 216, '= 삽입·삭제 잦으면 부담', { s: 12, c: 'bad' }));
      s += G('3-4', ix);
      // 카탈로그 패널
      s += G('5', R(170, 40, 180, 160, 'ok-soft', 'ok', { rx: 6 }) + T(260, 64, '관리 대장', { w: 1 }) + T(186, 92, '표: 학생 (열 3개)', { a: 's', s: 12 }) +
        T(186, 116, '인덱스: 학번', { a: 's', s: 12 }) + T(186, 140, '뷰: 학생_뷰', { a: 's', s: 12 }) + T(260, 182, '= 데이터에 대한 데이터', { s: 12, c: 'ok', w: 1 }) +
        man(80, 100, 'c4', 'c4-soft', { cap: 1 }) + T(80, 160, 'DBMS', { w: 1 }) + T(80, 180, '자동으로 적음', { s: 12 }) + A(102, 118, 166, 118, 'c4', { sw: 2.5 }) +
        man(440, 100, 'c2', 'c2-soft') + T(440, 160, '사용자', { w: 1 }) + T(440, 180, '보기만 (SELECT)', { s: 12 }) + A(418, 118, 354, 118, 'c2', { sw: 2, dash: '4 3' }));
      return run(stage, 230, s, [
        '세 가지 도구를 봅니다: 벽에 낸 <b>창문</b>, 책 뒤 <b>색인</b>, 도서관 <b>관리 대장</b>.',
        '벽(진짜 표)에 창을 내면 필요한 칸만 보입니다. 이 창이 <b>뷰</b> — 기본 테이블에서 만든 가상 테이블이고 보안에도 좋습니다.',
        '창 모양은 고칠 수 없어 떼고 새로 답니다 (<b>ALTER 불가 → DROP 후 CREATE</b>). 벽을 허물면 창도 사라집니다.',
        '책 뒤 색인을 보면 87쪽으로 바로 갑니다. <b>인덱스</b>는 검색을 빠르게 합니다.',
        '그 대신 새 내용이 들어올 때마다 색인도 고쳐야 합니다. 삽입·삭제가 잦으면 <b>오버헤드</b>가 생깁니다.',
        '관리 대장에는 표·인덱스·뷰의 정보(<b>메타데이터</b>)가 있습니다. DBMS가 자동으로 적고, 사용자는 <b>보기(SELECT)만</b> 합니다.',
        '창문 = 뷰, 색인 = 인덱스, 관리 대장 = 시스템 카탈로그(데이터 사전).'
      ]);
    }
  });

  /* ===== 12. 트랜잭션 ACID : 네 그림 ===== */
  add('트랜잭션 ACID', {
    title: '네 그림으로 보는 ACID', speed: 2100,
    init: function (stage) {
      var tl = [[5, 4, '원자성', '택배는 전부 또는 반송', 'All or Nothing · Commit / Rollback'], [263, 4, '일관성', '저울 합계가 그대로', '실행 후에도 일관된 상태'],
        [5, 130, '독립성', '칸막이 화장실', '실행 중엔 끼어들기 X'], [263, 130, '영속성', '돌에 새긴 글', '완료 결과는 영구 반영']];
      var dims = ['2,3,4,5', '1,3,4,5', '1,2,4,5', '1,2,3,5'], pics = [];
      // 폰: 칸을 세로로 늘려 이름·설명을 두 줄로, 글자 17 (칸 2x2 는 그대로)
      var PH = isPH(), z = PH ? 17 : 12, PY = [4, 4, 188, 188];
      // 원자
      var bxs = '';
      for (var k = 0; k < 3; k++) bxs += G({ c: 's3-box', k: k }, R(0, 0, 16, 14, 'c4-soft', 'c4', { rx: 2 }) + L(8, 0, 8, 14, 'c4', { sw: 1 }));
      pics.push(R(20, 50, 60, 30, 'c2-soft', 'c2', { rx: 3 }) + R(80, 58, 22, 22, 'c2-soft', 'c2', { rx: 3 }) + CI(36, 84, 6, 'ink', 'ink') + CI(88, 84, 6, 'ink', 'ink') +
        PG('186,54 213,34 240,54', 'bad-soft', 'bad') + R(190, 54, 46, 36, 'surface', 'bad', { rx: 2 }) + R(206, 70, 14, 20, 'bad', 'bad', { rx: 2 }) + bxs +
        G('1', ok(240, 30) + T(130, PH ? 113 : 104, '하나라도 실패하면 전부 반송', { s: z, c: 'bad', w: 1 })));
      // 일관
      pics.push(L(389, 40, 389, 88, 'ink', { sw: 3 }) + R(369, 88, 40, 6, 'ink', 'ink', { rx: 2 }) + L(319, 46, 459, 46, 'ink', { sw: 3 }) +
        L(329, 46, 310, 66, 'muted', { sw: 1.5 }) + L(329, 46, 348, 66, 'muted', { sw: 1.5 }) + L(449, 46, 430, 66, 'muted', { sw: 1.5 }) + L(449, 46, 468, 66, 'muted', { sw: 1.5 }) +
        R(304, 66, 50, 8, 'c4-soft', 'c4', { rx: 4 }) + R(424, 66, 50, 8, 'c4-soft', 'c4', { rx: 4 }) + T(PH ? 322 : 329, PH ? 94 : 92, '전: 합 100', { s: z, w: 1 }) +
        G('0-1', T(449, PH ? 94 : 92, '후: ?', { s: z, w: 1, c: 'muted' })) + G('2-', T(PH ? 458 : 449, PH ? 94 : 92, '후: 합 100', { s: z, w: 1 })) + G('2', ok(490, 62) + T(389, PH ? 118 : 106, 'A→B로 30 옮겨도 합은 같음', { s: z, c: 'ok', w: 1 })));
      // 독립
      pics.push(man(60, 147, 'c2', 'c2-soft') + man(125, 147, 'ok', 'ok-soft') + R(30, 155, 60, 62, 'c2-soft', 'c2', { rx: 3 }) + R(95, 155, 60, 62, 'ok-soft', 'ok', { rx: 3 }) +
        G('3-', lock(60, 182, 'bad') + lock(125, 182, 'bad')) + man(205, 160, 'c4', 'c4-soft') + G('3', T(205, PH ? 146 : 150, '대기', { s: z, c: 'c4', w: 1, cls: 's3-blink' })));
      // 영속
      pics.push(P('M300 215 V165 Q300 145 345 145 Q390 145 390 165 V215 Z', 'paper', 'muted', { sw: 2.5 }) + T(345, 190, '완료!', { s: PH ? 17 : 16, w: 1 }) +
        G('4', PG('446,146 432,176 442,176 434,202 456,168 446,168 454,146', 'c4', 'c4') + L(410, 150, 404, 164, 'c2', { sw: 2 }) + L(474, 150, 468, 164, 'c2', { sw: 2 }) +
          L(420, 176, 414, 190, 'c2', { sw: 2 }) + T(PH ? 446 : 462, PH ? 220 : 214, '그래도 그대로', { s: z, c: 'ok', w: 1 })));
      var s = '';
      tl.forEach(function (t, k) {
        if (PH) {
          var y = PY[k], foot = k === 0 ? T(t[0] + 126, y + 152, 'All or Nothing', { s: 17, c: 'accent', w: 1 }) + T(t[0] + 126, y + 172, 'Commit / Rollback', { s: 17, c: 'accent', w: 1 }) :
            T(t[0] + 126, y + 162, t[4], { s: 17, c: 'accent', w: 1 });
          s += G({ dim: dims[k], hi: String(k + 1) }, R(t[0], y, 252, 178, 'surface', 'line', { rx: 10, cls: 's3-hl' }) + T(t[0] + 12, y + 24, t[2], { a: 's', s: 17, c: 'accent', w: 1 }) +
            T(t[0] + 12, y + 47, t[3], { a: 's', s: 17, c: 'muted' }) + '<g transform="translate(0,' + (y - t[1] + 26 + (k > 1 ? 18 : 0)) + ')">' + pics[k] + '</g>' + G('6', foot));
          return;
        }
        s += G({ dim: dims[k], hi: String(k + 1) }, R(t[0], t[1], 252, 120, 'surface', 'line', { rx: 10, cls: 's3-hl' }) + T(t[0] + 12, t[1] + 20, t[2], { a: 's', c: 'accent', w: 1 }) +
          T(t[0] + 66, t[1] + 20, t[3], { a: 's', s: 12, c: 'muted' }) + (k > 1 ? '<g transform="translate(0,18)">' + pics[k] + '</g>' : pics[k]) + G('6', T(t[0] + 126, t[1] + 113, t[4], { s: 12, c: 'accent', w: 1 })));
      });
      function bx(x, y, w, t, col, soft) { return PH ? R(x, y, w, 34, soft, col, { rx: 8 }) + T(x + w / 2, y + 23, t, { s: 17, w: 1 }) : R(x, y, w, 30, soft, col, { rx: 8 }) + T(x + w / 2, y + 20, t, { s: 13, w: 1 }); }
      if (PH) s += G('5', R(20, 70, 480, 220, 'surface', 'accent', { rx: 12 }) + T(260, 100, '트랜잭션 상태', { s: 17, w: 1 }) +
        bx(36, 124, 80, '활동', 'c2', 'c2-soft') + bx(156, 124, 104, '부분 완료', 'c4', 'c4-soft') + bx(300, 124, 150, '완료 (Commit)', 'ok', 'ok-soft') +
        bx(156, 220, 104, '실패', 'bad', 'bad-soft') + bx(300, 220, 150, '철회 (Abort)', 'bad', 'bad-soft') +
        A(116, 141, 154, 141, 'ink') + A(260, 141, 298, 141, 'ink') + A(100, 158, 160, 218, 'ink') + A(208, 158, 208, 218, 'ink') + A(260, 237, 298, 237, 'ink'));
      else s += G('5', R(20, 28, 480, 186, 'surface', 'accent', { rx: 12 }) + T(260, 52, '트랜잭션 상태', { w: 1 }) +
        bx(40, 74, 70, '활동', 'c2', 'c2-soft') + bx(150, 74, 90, '부분 완료', 'c4', 'c4-soft') + bx(280, 74, 120, '완료 (Commit)', 'ok', 'ok-soft') +
        bx(150, 150, 90, '실패', 'bad', 'bad-soft') + bx(280, 150, 120, '철회 (Abort)', 'bad', 'bad-soft') +
        A(110, 89, 148, 89, 'ink') + A(240, 89, 278, 89, 'ink') + A(100, 104, 150, 156, 'ink') + A(195, 104, 195, 148, 'ink') + A(240, 165, 278, 165, 'ink'));
      var b0 = [[26, 60], [44, 60], [62, 60]], b1 = [[140, 76], [158, 76], [176, 76]];
      return run(stage, PH ? 370 : 254, s, [
        '트랜잭션이 지키는 네 가지 약속 ACID를 네 그림으로 봅니다.',
        '택배 세 상자는 전부 도착하거나, 하나라도 문제면 전부 반송됩니다 = <b>원자성</b>(All or Nothing, Commit/Rollback).',
        '돈을 옮겨도 전과 후의 합계는 같아야 합니다. 저울이 기울지 않음 = <b>일관성</b>.',
        '칸막이 화장실처럼 쓰는 동안 남이 끼어들 수 없습니다 = <b>독립성</b>(Isolation).',
        '돌에 새긴 글은 비바람(장애)이 와도 남습니다. 완료된 결과는 영구 반영 = <b>영속성</b>.',
        '트랜잭션 상태: 활동 → 부분 완료 → 완료(Commit). 실패하면 → 철회(Abort).',
        '택배 = 원자성, 저울 = 일관성, 칸막이 = 독립성, 돌 = 영속성. 앞 글자 <b>A · C · I · D</b>.'
      ], function (st) {
        var bs = all(st, '.s3-box');
        return function (i) { bs.forEach(function (e, k) { var q = i === 1 || i === 6 ? b1[k] : b0[k]; mv(e, q[0], q[1]); }); };
      });
    }
  });

  /* ===== 13. 병행 제어 · 회복 ===== */
  add('병행 제어 · 회복', {
    title: '자물쇠와 일기장으로 보는 병행 제어 · 회복', speed: 2200,
    init: function (stage) {
      var s = '', rm = [[160, 50], [245, 50], [160, 130], [245, 130]], PH = isPH(), z = PH ? 17 : 13;
      var bl = R(150, 40, 180, 170, 'surface', 'muted', { rx: 6 });
      rm.forEach(function (q) { bl += R(q[0], q[1], 75, 70, 'paper', 'line', { rx: 4 }); });
      bl += G('1', R(144, 34, 192, 182, 'none', 'accent', { sw: 3, dash: '7 4', rx: 8 }) + lock(240, 26, 'accent'));
      rm.forEach(function (q) { bl += G('2', lock(q[0] + 64, q[1] + 10, 'accent')); });
      for (var k = 0; k < 4; k++) bl += G({ c: 's3-pp', k: k }, man(0, 0, PAL[k][0], PAL[k][1]));
      bl += G('1-2', T(430, 58, '동시에 쓰는 사람', { s: 12, w: 1 }) + R(360, 68, 140, 14, 'paper', 'line', { rx: 7 }) + G({ c: 's3-m1 s3-org' }, R(360, 68, 140, 14, 'ok', 'ok', { rx: 7 })) +
        T(430, 112, '자물쇠 관리 부담', { s: 12, w: 1 }) + R(360, 122, 140, 14, 'paper', 'line', { rx: 7 }) + G({ c: 's3-m2 s3-org' }, R(360, 122, 140, 14, 'c4', 'c4', { rx: 7 })));
      bl += G('1', T(430, 172, '단위 큼', { c: 'accent', w: 1 }) + T(430, 194, '병행성 ↓  오버헤드 ↓', { s: 12, w: 1 }));
      bl += G('2', T(430, 172, '단위 작음', { c: 'accent', w: 1 }) + T(430, 194, '병행성 ↑  오버헤드 ↑', { s: 12, w: 1 }));
      s += G('0-2', bl);
      // 2PL 계단
      var d = 'M40 210', lk = '';
      for (k = 0; k < 5; k++) { d += ' v-30 h44'; if (k < 4) lk += lock(62 + 44 * k, 167 - 30 * k, 'bad'); }
      for (k = 0; k < 5; k++) { d += ' v30 h44'; if (k < 4) lk += lock(282 + 44 * k, 77 + 30 * k, 'ok', true); }
      d += ' V210 Z';
      s += G('3', P(d, 'c2-soft', 'c2') + lk + man(238, 25, 'accent', 'accent-soft') + T(100, 70, '확장 단계', { s: z, c: 'bad', w: 1 }) + T(100, PH ? 94 : 90, 'Lock만', { s: z, c: 'bad' }) +
        T(430, 70, '축소 단계', { s: z, c: 'ok', w: 1 }) + T(430, PH ? 94 : 90, 'Unlock만', { s: z, c: 'ok' }));
      // 2PL 의 한계: 교착상태 (서로 상대 자물쇠를 기다림)
      s += G('4', R(150, 60, 70, 56, 'c2-soft', 'c2', { rx: 6 }) + T(185, 94, '자료 A', { w: 1 }) + R(300, 60, 70, 56, 'c4-soft', 'c4', { rx: 6 }) + T(335, 94, '자료 B', { w: 1 }) +
        lock(185, 36, 'c2') + lock(335, 36, 'c4') + man(80, 150, 'c2', 'c2-soft') + T(80, 210, 'T1', { w: 1 }) + man(440, 150, 'c4', 'c4-soft') + T(440, 210, 'T2', { w: 1 }) +
        A(92, 150, 150, 110, 'c2', { sw: 2.5 }) + (PH ? T(112, 122, '잠금', { s: 17, c: 'c2', a: 'e' }) : T(104, 126, '잠금', { s: 13, c: 'c2', a: 's' })) + A(428, 150, 370, 110, 'c4', { sw: 2.5 }) +
        (PH ? T(408, 122, '잠금', { s: 17, c: 'c4', a: 's' }) : T(416, 126, '잠금', { s: 13, c: 'c4', a: 'e' })) +
        AQ(96, 168, 260, 215, 300, 116, 'bad', { sw: 2.5, dash: '6 4' }) + AQ(424, 168, 260, 215, 220, 116, 'bad', { sw: 2.5, dash: '6 4' }) +
        T(260, 250, '서로 기다림 = 교착상태', { c: 'bad', w: 1 }) + T(260, 20, '2PL은 직렬성 보장, 교착은 못 막음', { s: 13, c: 'muted' }));
      // 로그 일기장: 본문(.s3-lgb)은 5단계에선 위로 당겨 T1부터, 6단계부터 T0과 검사점이 위에 붙는다
      var lg = R(20, 28, 230, 222, 'c4-soft', 'c4', { rx: 8 }) + L(34, 28, 34, 250, 'c4') + T(135, 50, '로그 일기장', { s: z, w: 1 });
      lg += G('6-7', T(46, 78, 'T0 시작', { a: 's', s: z }) + T(46, 100, 'T0 완료 (Commit)', { a: 's', s: z }) +
        L(36, 111, 246, 111, 'accent', { sw: 2.5, dash: '6 4' }) + R(238, 103, 12, 16, 'accent', 'accent', { rx: 2 }));
      var bd = '';
      ['T1 시작', 'T1  A: 100 → 50', 'T1 완료 (Commit)', 'T2 시작', 'T2  B: 30 → 80'].forEach(function (t, j) { bd += T(46, 128 + 22 * j, t, { a: 's', s: z }); });
      bd += PG('58,218 46,236 56,236 50,250 70,230 60,230 66,218', 'bad', 'bad') + T(140, 240, '장애 발생!', { s: z, c: 'bad', w: 1 });
      lg += G({ c: 's3-lgb' }, bd);
      s += G({ on: '5-7', dim: '8' }, lg);
      // 오른쪽: 5단계 REDO/UNDO, 6단계 T0 건너뜀
      // 폰: 상자를 50 높이로, 두 줄 간격 21, 글자 17
      function rb(y, f, st, l1, l2, col, o2) {
        return PH ? R(266, y - 4, 244, 52, f, st, o2) + T(388, y + 18, l1, { s: 17, c: col, w: 1 }) + T(388, y + 39, l2, { s: 17, c: col, w: col !== 'muted' ? 1 : 0 }) :
          R(266, y, 244, 44, f, st, o2) + T(388, y + 20, l1, { s: 13, c: col, w: 1 }) + T(388, y + 37, l2, { s: 13, c: col, w: col !== 'muted' ? 1 : 0 });
      }
      s += G('6', rb(PH ? 30 : 34, 'paper', 'muted', 'T0: 검사점 전에 완료', '→ 건너뜀 (볼 필요 없음)', 'muted', { rx: 8, dash: '5 4' }) +
        T(388, PH ? 102 : 100, '검사점 = 책갈피', { s: z, c: 'accent', w: 1 }));
      s += G('5-6', rb(PH ? 116 : 116, 'ok-soft', 'ok', 'T1: 완료됨', '→ REDO (다시 하기)', 'ok', { rx: 8 }) +
        rb(PH ? 178 : 172, 'bad-soft', 'bad', 'T2: 덜 끝남', '→ UNDO (취소)', 'bad', { rx: 8 }));
      // 7단계: 즉시 갱신 vs 지연 갱신
      s += G('7', T(388, 44, 'T2가 B를 바꾼 그 순간 DB는?', { s: 13, w: 1 }) +
        R(266, 56, 244, 84, 'c2-soft', 'c2', { rx: 8 }) + T(388, 78, '즉시 갱신', { c: 'c2', w: 1 }) + T(388, 100, 'DB의 B = 80 (바로 씀)', { s: 13 }) + T(388, 124, '→ REDO + UNDO 둘 다', { s: 13, w: 1 }) +
        R(266, 152, 244, 84, 'accent-soft', 'accent', { rx: 8 }) + T(388, 174, '지연 갱신', { c: 'accent', w: 1 }) + T(388, 196, 'DB의 B = 30 (완료 때 씀)', { s: 13 }) + T(388, 220, '→ UNDO 불필요, REDO만', { s: 13, w: 1 }));
      // 8단계: 그림자 페이징 (로그 없이 복사본 표로 복구)
      function ptab(x, ttl, col, soft, vals) {
        var o = R(x, 60, 110, 128, soft, col, { rx: 6 }) + T(x + 55, 50, ttl, { s: 13, c: col, w: 1 });
        vals.forEach(function (v, j) { o += R(x + 10, 70 + 28 * j, 90, 22, 'surface', 'line', { rx: 3 }) + T(x + 55, 86 + 28 * j, v, { s: 13 }); });
        return o;
      }
      s += G('8', ptab(270, '현재 페이지 표', 'bad', 'bad-soft', ['p1 → 새 블록', 'p2', 'p3', 'p4']) + ptab(400, '그림자 표(복사)', 'ok', 'ok-soft', ['p1 → 옛 블록', 'p2', 'p3', 'p4']) +
        A(400, 210, 380, 210, 'ok', { sw: 2.5 }) + T(390, 232, '장애 → 그림자 표로 바꿔 끼움 · 로그 불필요', { s: 13, c: 'ok', w: 1 }));
      s += G('9', MAPP([['건물 / 방 잠그기', '로킹 (단위 ↔ 병행성)'], ['계단 오르고 내리기', '2PL 확장 → 축소'], ['일기장', '로그'], ['다시 하기 / 취소', 'REDO / UNDO'], ['책갈피', '검사점 (Checkpoint)'], ['복사해 둔 표', '그림자 페이징']], 30, 14, 460, 36));
      var pp = [[[30, 160], [62, 160], [94, 160], [126, 160]], [[197, 66], [30, 160], [62, 160], [94, 160]], [[197, 66], [282, 66], [197, 146], [282, 146]]];
      return run(stage, 260, s, [
        '방이 여러 개인 건물을 여러 사람이 동시에 쓰려 합니다. 자물쇠를 어디에 채울까요?',
        '건물 전체를 잠그면 한 명만 씁니다. 로킹 단위가 크면 <b>병행성 ↓, 오버헤드 ↓</b>.',
        '방마다 잠그면 여럿이 동시에 쓰지만 자물쇠 관리가 많아집니다. 단위가 작으면 <b>병행성 ↑, 오버헤드 ↑</b>.',
        '<b>2단계 로킹(2PL)</b>: 올라가는 동안 잠그기만(<b>확장</b>), 정상을 지나면 풀기만(<b>축소</b>) 합니다. 이렇게 하면 <b>직렬성</b>이 보장됩니다.',
        '그래도 T1은 A를, T2는 B를 잡고 서로 상대 것을 기다리면 멈춥니다. 2PL도 <b>교착상태</b>는 생길 수 있습니다.',
        '장애가 나면 로그 일기장을 봅니다. 완료(Commit)된 T1은 <b>REDO</b>(재실행), 덜 끝난 T2는 <b>UNDO</b>(취소)합니다.',
        '로그 앞쪽에 <b>검사점</b>(책갈피) 전에 끝난 T0이 있습니다. 검사점 이전은 이미 디스크에 반영돼 <b>건너뛰고</b>, 그 이후만 회복합니다.',
        '갱신 시점에 따라 다릅니다. <b>즉시 갱신</b>은 REDO·UNDO 둘 다, <b>지연 갱신</b>은 완료 전엔 DB에 안 써서 UNDO가 필요 없고 REDO만 합니다.',
        '로그 없이 회복하는 방법도 있습니다. <b>그림자 페이징</b>: 페이지 표를 복사해 두고, 장애가 나면 그림자 표로 되돌립니다.',
        '자물쇠 = 로킹, 계단 = 2PL, 일기장 = 로그, 책갈피 = 검사점, 복사해 둔 표 = 그림자 페이징(로그 불필요).'
      ], function (st) {
        var ps = all(st, '.s3-pp'), m1 = st.querySelector('.s3-m1'), m2 = st.querySelector('.s3-m2'), lgb = st.querySelector('.s3-lgb');
        return function (i) {
          var set = pp[Math.min(i, 2)];
          ps.forEach(function (e, k) { mv(e, set[k][0], set[k][1]); });
          var sc = i === 2 ? 1 : 0.25;
          m1.style.transform = 'scaleX(' + sc + ')'; m2.style.transform = 'scaleX(' + sc + ')';
          mv(lgb, 0, i >= 6 ? 0 : -50);
        };
      });
    }
  });

  /* ===== 14. 분산 DB · 기타 ===== */
  add('분산 DB · 기타', {
    title: '여러 지점 은행 = 분산 DB, 큐브 = OLAP', speed: 2200,
    init: function (stage) {
      var PH = isPH();
      function bank(x, y, nm) {
        return PG((x - 32) + ',' + y + ' ' + x + ',' + (y - 18) + ' ' + (x + 32) + ',' + y, 'c2-soft', 'c2') + R(x - 28, y, 56, 36, 'surface', 'c2', { rx: 2 }) +
          L(x - 15, y + 6, x - 15, y + 32, 'c2') + L(x, y + 6, x, y + 32, 'c2') + L(x + 15, y + 6, x + 15, y + 32, 'c2') + T(x, y + (PH ? 54 : 52), nm, { s: PH ? 17 : 12, w: 1 });
      }
      function cyl(x, y) { return P('M' + (x - 11) + ' ' + y + ' v20 a11 4 0 0 0 22 0 v-20', 'ok-soft', 'ok') + EL(x, y, 11, 4, 'ok-soft', 'ok'); }
      var b = R(110, 18, 404, 204, 'none', 'accent', { dash: '7 5', rx: 30 }) + T(310, 40, '하나의 은행처럼 보임', { c: 'accent', w: 1 }) +
        L(218, 100, 392, 100, 'line', { dash: '4 4' }) + L(205, 118, 288, 152, 'line', { dash: '4 4' }) + L(405, 118, 322, 152, 'line', { dash: '4 4' }) +
        bank(190, 80, '서울') + bank(420, 80, '부산') + G({ dim: '3-' }, bank(305, 150, '광주')) + man(40, 98, 'c2', 'c2-soft') + T(40, 152, '고객', { s: 12, c: 'muted' });
      b += G('1', R(4, 52, 76, 24, 'surface', 'line', { rx: 10 }) + T(42, 69, '내 계좌!', { s: 12 }) + A(66, 112, 112, 112, 'accent', { sw: 2.5 }) +
        CI(420, 92, 42, 'none', 'c4', { sw: 3, dash: '5 4' }) + T(420, 160, '실제 위치는 몰라도 됨', { s: 12, c: 'c4', w: 1 }));
      b += G('2', cyl(240, 86) + cyl(470, 86) + T(PH ? 330 : 355, PH ? 67 : 72, '같은 데이터 2벌', { s: PH ? 17 : 12, c: 'ok', w: 1 }));
      b += G('3-', no(305, 160, 14)) + G('3', man(80, 150, 'c4', 'c4-soft') + T(310, 238, '한 곳이 고장 나도 · 여럿이 써도 OK', { s: 12, c: 'ok', w: 1 }));
      var s = G('0-3', b);
      // OLAP 큐브
      var rest = R(83.3, 56.7, 120, 120, 'c2-soft', 'c2', { rx: 0 }) + PG('83.3,56.7 110,30 230,30 203.3,56.7', 'c2-soft', 'c2') + PG('203.3,56.7 230,30 230,150 203.3,176.7', 'c2-soft', 'c2') +
        L(123.3, 56.7, 150, 30, 'c2', { sw: 1 }) + L(163.3, 56.7, 190, 30, 'c2', { sw: 1 }) + L(96.7, 43.3, 216.7, 43.3, 'c2', { sw: 1 }) +
        L(216.7, 43.3, 216.7, 163.3, 'c2', { sw: 1 }) + L(203.3, 96.7, 230, 70, 'c2', { sw: 1 }) + L(203.3, 136.7, 230, 110, 'c2', { sw: 1 });
      var slab = R(70, 70, 120, 120, 'accent-soft', 'accent', { rx: 0 }) + L(110, 70, 110, 190, 'accent', { sw: 1 }) + L(150, 70, 150, 190, 'accent', { sw: 1 }) +
        L(70, 110, 190, 110, 'accent', { sw: 1 }) + L(70, 150, 190, 150, 'accent', { sw: 1 }) + PG('70,70 83.3,56.7 203.3,56.7 190,70', 'accent-soft', 'accent') +
        PG('190,70 203.3,56.7 203.3,176.7 190,190', 'accent-soft', 'accent');
      var ol = rest + G({ c: 's3-slab' }, slab) + G({ c: 's3-ax0' }, T(0, 0, '상품', { s: PH ? 17 : 13, w: 1, c: 'c4' })) + G({ c: 's3-ax1' }, T(0, 0, '지역', { s: PH ? 17 : 13, w: 1, c: 'c4' })) + T(250, 40, '시간', { s: PH ? 17 : 13, w: 1, c: 'c4' });
      // 폰: 일별 칸 276, 월별 칸 436 으로 벌리고 Drill-down 은 화살표 아래 빈 줄에 (글자 17)
      var gx = PH ? 276 : 290, mx = PH ? 436 : 430, ax0 = gx + 76, ax1 = mx - 4, am = (ax0 + ax1) / 2, gr = R(gx, 64, 72, 72, 'surface', 'c2', { rx: 2 });
      for (k = 1; k < 3; k++) gr += L(gx + 24 * k, 64, gx + 24 * k, 136, 'c2', { sw: 1 }) + L(gx, 64 + 24 * k, gx + 72, 64 + 24 * k, 'c2', { sw: 1 });
      ol += G('4', gr + R(mx, 64, 72, 72, 'c4-soft', 'c4', { rx: 2 }) + A(ax0, 84, ax1, 84, 'ok', { sw: 2.5 }) + T(am, 76, 'Roll-up', { s: PH ? 17 : 12, c: 'ok', w: 1 }) +
        A(ax1, 116, ax0, 116, 'c2', { sw: 2.5 }) + T(am, PH ? 156 : 134, 'Drill-down', { s: PH ? 17 : 12, c: 'c2', w: 1 }) +
        T(gx + 36, PH ? 180 : 156, '일별 (상세)', { s: PH ? 17 : 12 }) + T(mx + 36, PH ? 180 : 156, '월별 (요약)', { s: PH ? 17 : 12 }));
      ol += G('5', T(395, 76, 'Slice & Dice', { c: 'accent', w: 1 }) + T(395, 98, '한 조각만 잘라 보기', { s: 12 }) +
        T(395, 146, 'Pivot', { c: 'c4', w: 1 }) + T(395, 168, '지역 ↔ 상품 축 바꿔 보기', { s: 12 }));
      s += G('4-5', ol);
      s += G('6', MAPP([['여러 지점이 하나처럼', '분산 DB 투명성'], ['어디 있는지 몰라도 됨', '위치 투명성'], ['복사본이 있어도 하나', '중복 투명성'],
        ['여럿이 써도 · 고장 나도', '병행 · 장애 투명성'], ['큐브 돌려 보기', 'OLAP 연산']], 20, 14, 480, 34) +
        T(260, 222, '파티셔닝(나눠 담기): 범위 · 해시 · 리스트 · 조합', { s: 12, c: 'muted' }));
      return run(stage, 245, s, [
        '지점이 여러 곳인 은행입니다. 데이터는 흩어져 있지만 고객에겐 <b>하나의 은행</b>처럼 보입니다.',
        '고객은 계좌가 어느 지점에 있는지 몰라도 됩니다 = <b>위치 투명성</b>.',
        '같은 데이터가 두 지점에 복사돼 있어도 하나로 보입니다 = <b>중복(복제) 투명성</b>.',
        '여럿이 동시에 써도, 한 지점이 고장 나도 문제없이 보입니다 = <b>병행·장애 투명성</b>.',
        '분석용 큐브(OLAP)입니다. 일별을 월별로 묶으면 <b>Roll-up</b>(요약), 거꾸로 펼치면 <b>Drill-down</b>(상세)입니다.',
        '한 조각만 잘라 보면 <b>Slice &amp; Dice</b>, 축을 돌려 바꿔 보면 <b>Pivot</b>입니다.',
        '지점 여러 곳 = 분산 DB, 하나처럼 = 투명성(위치·중복·병행·장애), 큐브 돌리기 = OLAP 연산.'
      ], function (st) {
        var sl = st.querySelector('.s3-slab'), a0 = st.querySelector('.s3-ax0'), a1 = st.querySelector('.s3-ax1');
        return function (i) {
          var p = i === 5;
          mv(sl, p ? -30 : 0, p ? 30 : 0);
          mv(a0, p ? 22 : 130, p ? 130 : 234); mv(a1, p ? 130 : 22, p ? 234 : 130);
        };
      });
    }
  });
})();
