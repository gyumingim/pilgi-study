// 과목 4 (프로그래밍 언어 활용) 그림 비유 장면. 규격: SCENES_GUIDE.md
(function () {
  var css = document.createElement('style');
  css.textContent = [
    '.s4-a [data-o],.s4-a [data-m]{transition:transform .7s cubic-bezier(.4,.1,.2,1),opacity .5s;transform-box:view-box;transform-origin:0 0}',
    '.s4-a .off{opacity:0;pointer-events:none}',
    '.s4-a .dim{opacity:.25}',
    '.s4-a .hl .s4-b,.s4-a .s4-b.hl{stroke:var(--bad);stroke-width:3.5}',
    '.s4-a .hl .s4-hf{fill:var(--bad-soft)}',
    '.s4-a .s4-blink{animation:s4bl .9s ease-in-out infinite alternate}',
    '@keyframes s4bl{from{opacity:.25}to{opacity:1}}',
    '.s4-a .s4-fly{transition:transform .8s ease var(--d,0s)}',
    '.s4-a :not(.off)>.s4-fly{transform:translate(var(--dx,0px),var(--dy,0px))}',
    '.s4-a .off>.s4-fly{transition:none}',
    '.s4-a :not(.off)>.s4-late{animation:s4late 1.8s ease both}',
    '@keyframes s4late{0%,55%{opacity:0}100%{opacity:1}}',
    /* 자바 접근 제어 */
    '.s4-z{fill:var(--surface);stroke:var(--line);stroke-width:2;transition:fill .5s,stroke .5s}',
    '.lit>.s4-z{fill:var(--accent-soft);stroke:var(--accent)}',
    '.s4-pp .s4-x{opacity:0;transition:opacity .4s}',
    '.s4-pp.no .s4-x{opacity:1}.s4-pp.no{opacity:.45}',
    '.s4-pp.ok .s4-b,.s4-pp.ok circle{stroke:var(--ok);fill:var(--ok-soft)}',
    /* 교착 칸 */
    '.s4-cell{fill:none;stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 3;transition:fill .5s}',
    '.own>.s4-cell{fill:var(--bad-soft)}',
    /* 서브넷 */
    '.s4-bit{fill:var(--surface);stroke:var(--line);stroke-width:1;transition:fill .5s}',
    '.s4-bit.net{fill:var(--accent)}.s4-bit.sub{fill:var(--c4)}.s4-bit.host{fill:var(--c2-soft)}',
    '.s4-w{fill:var(--c2-soft);transition:fill .5s,opacity .5s}',
    '.s4-w.live{fill:var(--ok)}.s4-w.nw{fill:var(--accent)}.s4-w.bc{fill:var(--bad)}.s4-w.dm{opacity:.25}',
    /* 디스크 대기 손님 */
    '.s4-wt{transition:opacity .5s}.s4-wt.done{opacity:.2}',
    /* 스래싱 책 */
    '.s4-t1{animation:s4t1 1.4s ease-in-out infinite alternate}',
    '.s4-t2{animation:s4t2 1.4s ease-in-out infinite alternate}',
    '@keyframes s4t1{from{transform:translate(225px,112px)}to{transform:translate(420px,70px)}}',
    '@keyframes s4t2{from{transform:translate(420px,140px)}to{transform:translate(165px,112px)}}'
  ].join('');
  document.head.appendChild(css);

  window.AnimExtra = window.AnimExtra || [];
  function reg(t, d) { window.AnimExtra.push([t, d]); }

  /* ---------- 그리기 도우미 ---------- */
  var uid = 0;
  function nid() { return 's4m' + (++uid); }
  var COL = {
    a: ['var(--accent)', 'var(--accent-soft)'], c2: ['var(--c2)', 'var(--c2-soft)'], c3: ['var(--c3)', 'var(--surface)'],
    c4: ['var(--c4)', 'var(--c4-soft)'], ok: ['var(--ok)', 'var(--ok-soft)'], bad: ['var(--bad)', 'var(--bad-soft)'],
    m: ['var(--muted)', 'var(--surface)']
  };
  // 폰(폭 600 이하) 여부: 장면 init 이 불릴 때마다 다시 본다. o.ps = 폰에서 쓸 글자 크기
  function PH() { return !!(window.matchMedia && matchMedia('(max-width:600px)').matches); }
  function T(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + ((o.ps && PH()) ? o.ps : (o.s || 13)) + '" text-anchor="' + (o.a || 'middle') + '" fill="' + (o.f || 'var(--ink)') + '"' +
      (o.w ? ' font-weight="' + o.w + '"' : '') + (o.t ? ' data-t="' + o.t + '"' : '') + (o.c ? ' class="' + o.c + '"' : '') +
      (o.mono ? ' style="font-family:var(--f-mono)"' : '') + '>' + s + '</text>';
  }
  function R(x, y, w, h, c, o) {
    o = o || {}; var k = COL[c] || COL.m;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx == null ? 6 : o.rx) + '" fill="' + (o.fill || k[1]) + '" stroke="' + (o.st || k[0]) + '" stroke-width="' + (o.sw || 2) + '"' +
      (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + '/>';
  }
  function L(x1, y1, x2, y2, c, mk, o) {
    o = o || {};
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + (o.w || 2.5) + '" stroke-linecap="round"' +
      (mk ? ' marker-end="url(#' + mk + ')"' : '') + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>';
  }
  // data-o: 보이기/숨기기 + 이동, data-m: 항상 보이고 이동·강조만
  function G(id, inner, o) {
    o = o || {};
    return '<g ' + (o.m ? 'data-m' : 'data-o') + '="' + id + '"' + (o.x != null ? ' data-x="' + o.x + '"' : '') + (o.y != null ? ' data-y="' + o.y + '"' : '') +
      (o.c ? ' class="' + o.c + '"' : '') + (o.st ? ' style="' + o.st + '"' : '') + '>' + inner + '</g>';
  }
  function MK() {
    var o = { defs: '' };
    [['a', 'var(--accent)'], ['b', 'var(--bad)'], ['m', 'var(--muted)'], ['k', 'var(--ok)'], ['c', 'var(--c2)'], ['y', 'var(--c4)']].forEach(function (p) {
      var id = nid(); o[p[0]] = id;
      o.defs += '<marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="' + p[1] + '"/></marker>';
    });
    return o;
  }
  function svg(h, inner, defs, label, w) {
    return '<svg viewBox="0 0 ' + (w || 520) + ' ' + h + '" class="svg s4-a" role="img" aria-label="' + (label || '비유 그림') + '">' + (defs ? '<defs>' + defs + '</defs>' : '') + inner + '</svg>';
  }
  // 사람: 원점 = 발 위치
  function man(c, lab) {
    var k = COL[c] || COL.m;
    return '<circle cx="0" cy="-40" r="9" fill="' + k[1] + '" stroke="' + k[0] + '" stroke-width="2.2"/>' +
      '<rect class="s4-b" x="-12" y="-29" width="24" height="29" rx="9" fill="' + k[1] + '" stroke="' + k[0] + '" stroke-width="2.2"/>' +
      (lab ? T(0, -10, lab, { s: 12, w: 700, f: k[0] }) : '');
  }
  function mini(c) {
    var k = COL[c] || COL.m;
    return '<circle cx="0" cy="-13" r="4" fill="' + k[0] + '"/><path d="M-7,0 Q-7,-8 0,-8 Q7,-8 7,0 Z" fill="' + k[0] + '"/>';
  }
  // 집: (x,y) = 바닥 왼쪽, 폭 w
  function house(x, y, w, c, lab) {
    var k = COL[c] || COL.m, h = Math.round(w * 0.62);
    return '<polygon points="' + (x - 5) + ',' + (y - h) + ' ' + (x + w / 2) + ',' + (y - h - w * 0.38) + ' ' + (x + w + 5) + ',' + (y - h) + '" fill="' + k[1] + '" stroke="' + k[0] + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<rect class="s4-b" x="' + x + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" rx="2" fill="var(--surface)" stroke="' + k[0] + '" stroke-width="2"/>' +
      '<rect x="' + (x + w / 2 - 7) + '" y="' + (y - 16) + '" width="14" height="16" rx="2" fill="' + k[1] + '" stroke="' + k[0] + '" stroke-width="1.5"/>' +
      (lab ? T(x + w / 2, y - h + 16, lab, { s: 12, w: 700, f: k[0] }) : '');
  }
  function car(w, c, lab) {
    var k = COL[c] || COL.m;
    return '<rect class="s4-b" x="0" y="0" width="' + w + '" height="32" rx="10" fill="' + k[1] + '" stroke="' + k[0] + '" stroke-width="2"/>' +
      '<rect x="' + (w * 0.18) + '" y="6" width="' + (w * 0.26) + '" height="11" rx="3" fill="var(--surface)" stroke="' + k[0] + '" stroke-width="1.5"/>' +
      '<rect x="' + (w * 0.56) + '" y="6" width="' + (w * 0.26) + '" height="11" rx="3" fill="var(--surface)" stroke="' + k[0] + '" stroke-width="1.5"/>' +
      '<circle cx="' + 12 + '" cy="33" r="6" fill="var(--ink)"/><circle cx="' + (w - 12) + '" cy="33" r="6" fill="var(--ink)"/>' +
      (lab ? T(w / 2, 28, lab, { s: 12, w: 700, f: k[0] }) : '');
  }
  function env(c, lab) {
    var k = COL[c] || COL.m;
    var ph = lab && PH(); // 폰: 글자가 있으면 봉투를 조금 키워 글자 16.5
    return '<rect x="0" y="0" width="40" height="' + (ph ? 29 : 26) + '" rx="3" fill="' + k[1] + '" stroke="' + k[0] + '" stroke-width="2"/><path d="M0,0 L20,' + (ph ? 11 : 14) + ' L40,0" fill="none" stroke="' + k[0] + '" stroke-width="1.8"/>' +
      (lab ? T(20, ph ? 27 : 23, lab, { s: 12, ps: 16.5, w: 700, f: k[0] }) : '');
  }

  /* ---------- 단계 엔진: 단계 표만 보고 결정적으로 그림 ---------- */
  function eng(stage, S, extra) {
    var all = [].slice.call(stage.querySelectorAll('[data-o],[data-m]'));
    var base = all.map(function (e) { return e.getAttribute('class') || ''; });
    all.forEach(function (e) {
      var x = e.getAttribute('data-x'), y = e.getAttribute('data-y');
      e._d = (x != null || y != null) ? 'translate(' + (x || 0) + 'px,' + (y || 0) + 'px)' : '';
      e.style.transform = e._d;
    });
    var ts = [].slice.call(stage.querySelectorAll('[data-t]'));
    ts.forEach(function (t) { t._d = t.textContent; });
    function has(list, id) { return (' ' + (list || '') + ' ').indexOf(' ' + id + ' ') > -1; }
    return {
      n: S.length,
      draw: function (i) {
        var s = S[i];
        all.forEach(function (e, k) {
          var id = e.getAttribute('data-o') || e.getAttribute('data-m'), c = base[k];
          if (e.hasAttribute('data-o') && !has(s.on, id)) c += ' off';
          if (has(s.hl, id)) c += ' hl';
          if (has(s.dim, id)) c += ' dim';
          if (s.cls && s.cls[id]) c += ' ' + s.cls[id];
          e.setAttribute('class', c.trim());
          var m = s.mv && s.mv[id];
          e.style.transform = m == null ? e._d : (typeof m === 'string' ? m : 'translate(' + m[0] + 'px,' + m[1] + 'px)' + (m[2] != null ? ' rotate(' + m[2] + 'deg)' : ''));
        });
        ts.forEach(function (t) { var v = s.tx && s.tx[t.getAttribute('data-t')]; t.textContent = v == null ? t._d : v; });
        if (extra) extra(i, s);
        return s.t;
      }
    };
  }

  /* ===== 1. 연산자 우선순위: 토너먼트 대진표 ===== */
  reg('연산자 우선순위', {
    title: '토너먼트 대진표로 보는 연산자 우선순위', speed: 2000,
    init: function (stage) {
      var toks = ['3', '+', '4', '*', '2', '&gt;', '5', '&amp;&amp;', '1'], ops = { 1: 1, 3: 1, 5: 1, 7: 1 };
      var X = function (k) { return 60 + 50 * k; };
      var leaves = toks.map(function (t, k) {
        var op = ops[k];
        return G('t' + k, R(X(k) - 20, 186, 40, 30, op ? 'c4' : 'c2', { cls: 's4-b' }) + T(X(k), 207, t, { s: 16, w: 700, f: op ? 'var(--c4)' : 'var(--c2)', mono: 1 }), { m: 1 });
      }).join('');
      function node(id, x, y, v, lab, kids) {
        return G(id, kids.map(function (p) { return L(x, y + 15, p[0], p[1], 'var(--muted)', null, { w: 2, dash: '4 3' }); }).join('') +
          '<circle cx="' + x + '" cy="' + y + '" r="16" fill="var(--accent)" stroke="var(--accent)" stroke-width="2"/>' +
          T(x, y + 5, v, { s: 15, w: 700, f: 'var(--on-c)' }) + T(x + 22, y + 5, lab, { s: 12, a: 'start', f: 'var(--accent)', w: 700 }));
      }
      var nodes = node('n1', 210, 148, '8', '① 산술 *', [[160, 186], [260, 186]]) +
        node('n2', 110, 108, '11', '② 산술 +', [[60, 186], [210, 132]]) +
        node('n3', 310, 70, '1', '③ 관계 &gt;', [[110, 92], [360, 186]]) +
        node('n4', 410, 32, '1', '④ 논리 &amp;&amp;', [[310, 54], [460, 186]]);
      var band = '<text x="260" y="246" font-size="12" text-anchor="middle" fill="var(--muted)">단항 &gt; <tspan fill="var(--accent)" font-weight="700">산술</tspan> &gt; 시프트 &gt; <tspan fill="var(--accent)" font-weight="700">관계</tspan> &gt; 비트 &gt; <tspan fill="var(--accent)" font-weight="700">논리</tspan> &gt; 조건 &gt; 대입 &gt; 순서</text>';
      stage.innerHTML = svg(256, nodes + leaves + band, '', '연산자 우선순위 대진표');
      return eng(stage, [
        { on: '', t: '식 <b>3 + 4 * 2 &gt; 5 &amp;&amp; 1</b>. 토너먼트처럼 <b>순위 높은 연산자부터</b> 먼저 경기하고, 나온 값이 위로 올라갑니다.' },
        { on: 'n1', hl: 't3', t: '<b>*</b>(산술 곱셈)이 +보다 먼저입니다: 4 * 2 = <b>8</b>.' },
        { on: 'n1 n2', hl: 't1', t: '다음은 <b>+</b>(산술 덧셈): 3 + 8 = <b>11</b>.' },
        { on: 'n1 n2 n3', hl: 't5', t: '<b>&gt;</b>(관계)는 산술보다 늦습니다: 11 &gt; 5 는 참이라 <b>1</b>.' },
        { on: 'n1 n2 n3 n4', hl: 't7', t: '마지막 <b>&amp;&amp;</b>(논리): 1 &amp;&amp; 1 = <b>1</b>. 가장 늦게 계산되는 연산자가 꼭대기에 섭니다.' },
        { on: 'n1 n2 n3 n4', t: '대진표 높이 = 계산 순서. 암기 <b>단산시관비논조대순</b>: 단항 &gt; 산술 &gt; 시프트 &gt; 관계 &gt; 비트 &gt; 논리 &gt; 조건 &gt; 대입 &gt; 순서.' }
      ]);
    }
  });

  /* ===== 2. 증감 연산: 주전자와 컵 ===== */
  reg('비트 · 증감 연산', {
    title: '주전자와 컵으로 보는 x++ 와 ++x', speed: 2000,
    init: function (stage) {
      var jug = '<path d="M-30,-30 C-52,-30 -52,10 -30,10" fill="none" stroke="var(--accent)" stroke-width="3"/>' +
        '<path d="M28,-50 L46,-60 L32,-36 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>' +
        R(-30, -50, 60, 80, 'a', { rx: 10, fill: 'var(--surface)', sw: 2.5 }) +
        R(-26, -18, 52, 44, 'a', { rx: 6, st: 'none' }) +
        T(0, 12, '5', { s: 24, w: 700, f: 'var(--accent)', t: 'xv' });
      function cup(x, id, v, lab) {
        return '<path d="M' + (x - 22) + ',150 L' + (x + 22) + ',150 L' + (x + 17) + ',202 L' + (x - 17) + ',202 Z" fill="var(--surface)" stroke="var(--c2)" stroke-width="2.5" stroke-linejoin="round"/>' +
          G(id, '<path d="M' + (x - 19.5) + ',166 L' + (x + 19.5) + ',166 L' + (x + 16) + ',199 L' + (x - 16) + ',199 Z" fill="var(--c2-soft)"/>' + T(x, 190, v, { s: 18, w: 700, f: 'var(--c2)' })) +
          T(x, 222, lab, { s: 14, w: 700 });
      }
      var tap = '<path d="M40,36 L120,36 L120,52" fill="none" stroke="var(--muted)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
        R(108, 48, 24, 10, 'm', { rx: 3 }) + T(40, 26, '수도꼭지 = +1', { s: 12, a: 'start', f: 'var(--muted)' }) +
        G('dr', '<circle cx="120" cy="76" r="13" fill="var(--accent)"/>' + T(120, 81, '+1', { s: 12, w: 700, f: 'var(--on-c)' }));
      var streams = G('sy', L(296, 120, 300, 166, 'var(--accent)', null, { w: 5 })) + G('sz', L(416, 120, 420, 166, 'var(--accent)', null, { w: 5 }));
      stage.innerHTML = svg(236, tap + cup(300, 'yf', '5', 'y') + cup(420, 'zf', '7', 'z') + streams +
        G('jug', jug, { m: 1, x: 120, y: 150 }) + T(120, 222, 'x (주전자)', { s: 14, w: 700 }) +
        R(318, 14, 190, 32, 'm', { rx: 8 }) + T(413, 36, 'int x = 5;', { s: 15, mono: 1, w: 700, t: 'code' }), '', '주전자와 컵');
      var home = 'translate(120px,150px) rotate(0deg)', toY = 'translate(238px,134px) rotate(45deg)', toZ = 'translate(358px,134px) rotate(45deg)';
      return eng(stage, [
        { on: '', mv: { jug: home }, tx: { xv: '5' }, t: '주전자 <b>x</b>에 5가 들어 있고, 컵 y와 z는 비어 있습니다.' },
        { on: 'yf sy', mv: { jug: toY }, tx: { xv: '5', code: 'y = x++;' }, t: '<b>x++</b> (후위): 먼저 지금 값 5를 컵 y에 따릅니다 → <b>y = 5</b>.' },
        { on: 'yf dr', mv: { jug: home }, tx: { xv: '6', code: 'y = x++;' }, t: '따른 <b>뒤에</b> 수도꼭지로 1을 채웁니다 → <b>x = 6</b>. "쓰고 나서 증가"입니다.' },
        { on: 'yf dr', mv: { jug: home }, tx: { xv: '7', code: 'z = ++x;' }, t: '<b>++x</b> (전위): 이번엔 따르기 <b>전에</b> 먼저 채웁니다 → <b>x = 7</b>.' },
        { on: 'yf zf sz', mv: { jug: toZ }, tx: { xv: '7', code: 'z = ++x;' }, t: '채운 값 7을 컵 z에 따릅니다 → <b>z = 7</b>. "증가하고 나서 씀"입니다.' },
        { on: 'yf zf', mv: { jug: home }, tx: { xv: '7', code: 'y=5, z=7, x=7' }, t: '주전자 = 변수, 따르기 = 값을 씀, 채우기 = +1. <b>x++</b> 따르고 채움(후위) / <b>++x</b> 채우고 따름(전위).' }
      ]);
    }
  });

  /* ===== 3. C 포인터: 아파트 호수 쪽지 ===== */
  reg('C 포인터', {
    title: '호수 적힌 쪽지 = 포인터', speed: 2000, replaces: ['ptr'],
    modes: [['arr', '1차원 배열'], ['d2', '2차원 배열'], ['st', '구조체 ->']],
    init: function (stage, mode) {
      var m = MK();
      if (mode === 'd2') {
        // int b[2][3] = {{1,2,3},{4,5,6}}; 주소 100부터 4씩
        var cells = '', V = [[1, 2, 3], [4, 5, 6]];
        for (var r = 0; r < 2; r++) for (var c = 0; c < 3; c++) {
          var x = 120 + c * 120, y = 70 + r * 70;
          cells += G('c' + r + c, R(x, y, 110, 56, 'c2', { rx: 4, fill: 'var(--surface)', st: 'var(--c2)', cls: 's4-b' }) + T(x + 55, y + 26, V[r][c], { s: 17, w: 700, f: 'var(--c2)' }) +
            T(x + 55, y + 47, (100 + (r * 3 + c) * 4) + '번지', { s: 12, f: 'var(--muted)' }), { m: 1 });
        }
        var rows = G('r0', R(112, 64, 366, 68, 'a', { rx: 6, fill: 'none', dash: '6 4' }), { m: 1 }) + G('r1', R(112, 134, 366, 68, 'a', { rx: 6, fill: 'none', dash: '6 4' }), { m: 1 });
        var lab = T(500, 104, 'b[0]', { s: 14, w: 700, mono: 1 }) + T(500, 174, 'b[1]', { s: 14, w: 700, mono: 1 });
        // 행 포인터: 왼쪽에서 행을 가리킴 / 칸 포인터: 위에서 칸을 가리킴
        var ptrA = G('pa', L(-92, 0, -8, 0, 'var(--bad)', m.b, { w: 3 }) + T(-50, -8, 'b', { s: 14, w: 700, f: 'var(--bad)', t: 'pl', mono: 1 }), { x: 112, y: 98 });
        var ptrC = G('pc', L(0, 0, 0, 24, 'var(--bad)', m.b, { w: 3 }) + T(0, -6, '*b+1', { s: 14, w: 700, f: 'var(--bad)', mono: 1 }), { x: 295, y: 40 });
        stage.innerHTML = svg(236, rows + cells + lab + ptrA + ptrC + T(260, 226, 'int b[2][3] = {{1,2,3},{4,5,6}};', { s: 14, w: 700, mono: 1, t: 'cd' }), m.defs, '2차원 배열');
        return eng(stage, [
          { on: 'pa', hl: 'r0', t: '<b>b</b>는 첫 <b>행</b> b[0]의 주소(100번지)입니다. 2차원 배열의 한 칸 단위는 "행 하나"(int 3개 = 12바이트).' },
          { on: 'pa', hl: 'r1', mv: { pa: [112, 168] }, tx: { pl: 'b+1', cd: 'b + 1  →  112번지 (한 행 = 12바이트 건너뜀)' }, t: '<b>b + 1</b> = 다음 <b>행</b> b[1]의 주소 = 100 + 12 = <b>112</b>. 4가 아니라 12가 늘어납니다.' },
          { on: 'pc', hl: 'c01', tx: { cd: '*b + 1  →  104번지 = &b[0][1]' }, t: '<b>*b</b>는 b[0](첫 행의 첫 칸 주소)이고 <b>*b + 1</b>은 한 <b>칸</b>(4바이트) 옆 = <b>104</b>번지.' },
          { on: 'pa', hl: 'c12', mv: { pa: [112, 168] }, tx: { pl: 'b+1', cd: '*(*(b+1)+2)  →  b[1][2] = 6' }, t: '<b>*(*(b+1)+2)</b> = 1행으로 내려가(b+1) 그 행에서 두 칸 옆(+2)의 값 = <b>b[1][2] = 6</b>.' },
          { on: 'pa pc', mv: { pa: [112, 168] }, tx: { pl: 'b+1', cd: 'b+1 = 행 단위 · *b+1 = 칸 단위' }, t: '정리: <b>b + 1은 행</b>을 건너뛰고(12바이트), <b>*b + 1은 칸</b>을 건너뜁니다(4바이트). b[i][j] = *(*(b+i)+j).' }
        ]);
      }
      if (mode === 'st') {
        var box = R(250, 60, 230, 120, 'c4', { rx: 6, fill: 'var(--c4-soft)' }) + T(365, 52, 's (구조체 변수, 200번지)', { s: 13, w: 700, f: 'var(--c4)' }) +
          G('fn', R(266, 76, 198, 40, 'c2', { rx: 4, fill: 'var(--surface)', cls: 's4-b' }) + T(300, 101, 'name', { s: 13, f: 'var(--muted)', mono: 1 }) + T(400, 102, '"Kim"', { s: 15, w: 700, mono: 1 }), { m: 1 }) +
          G('fa', R(266, 126, 198, 40, 'c2', { rx: 4, fill: 'var(--surface)', cls: 's4-b' }) + T(300, 151, 'age', { s: 13, f: 'var(--muted)', mono: 1 }) + T(400, 152, '20', { s: 16, w: 700, mono: 1 }), { m: 1 });
        var note = G('sp', R(40, 96, 110, 50, 'bad', { rx: 4, fill: 'var(--bad-soft)' }) + T(95, 114, 'sp 쪽지', { s: 12, f: 'var(--muted)' }) + T(95, 136, '200번지', { s: 14, w: 700, f: 'var(--bad)' }) +
          L(152, 121, 244, 121, 'var(--bad)', m.b, { w: 3 }));
        var arr2 = G('ar', L(470, 146, 490, 146, 'var(--accent)', null, { w: 3 }) + T(498, 151, '←', { s: 15, w: 700, f: 'var(--accent)', a: 'start' }));
        stage.innerHTML = svg(236, box + note + T(260, 214, 'struct P s = {"Kim", 20}; struct P *sp = &s;', { s: 13, w: 700, mono: 1, t: 'cd' }), m.defs, '구조체 포인터');
        return eng(stage, [
          { on: '', t: '구조체 변수 <b>s</b>는 이름(name)과 나이(age) 칸을 한 상자에 담은 집입니다.' },
          { on: 'sp', tx: { cd: 'struct P *sp = &s;' }, t: '<b>sp</b>는 그 상자의 주소(200번지)를 적은 쪽지 = 구조체 포인터. <b>&s</b>로 s의 주소를 얻었습니다.' },
          { on: 'sp', hl: 'fa', tx: { cd: 'sp->age  =  (*sp).age  =  20' }, t: '<b>sp-&gt;age</b> = 쪽지 주소로 찾아가(*sp) 그 안의 age 칸 = <b>20</b>. (*sp).age와 같습니다. 괄호 없는 *sp.age는 틀린 식.' },
          { on: 'sp', tx: { cd: '변수.멤버  /  포인터->멤버' }, t: '정리: 구조체 <b>변수</b>는 점(<b>s.age</b>), 구조체 <b>포인터</b>는 화살표(<b>sp-&gt;age</b>).' }
        ]);
      }
      var vals = [10, 20, 30, 40], adr = [100, 104, 108, 112];
      var cx = function (k) { return 87 + 115 * k; };
      var hs = vals.map(function (v, k) {
        var x0 = cx(k) - 50;
        return G('h' + k, '<polygon points="' + (x0 - 6) + ',92 ' + cx(k) + ',58 ' + (x0 + 106) + ',92" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2" stroke-linejoin="round"/>' +
          T(cx(k), 86, adr[k] + '번지', { s: 12, w: 700, f: 'var(--c4)' }) +
          R(x0, 92, 100, 78, 'm', { rx: 2, fill: 'var(--surface)', st: 'var(--c4)' }) +
          R(x0 + 10, 102, 44, 30, 'c2', { rx: 4, cls: 's4-b' }) + T(x0 + 32, 123, v, { s: 16, w: 700, f: 'var(--c2)', t: 'v' + k }) +
          R(x0 + 64, 132, 24, 38, 'c4', { rx: 3 }) + T(x0 + 76, 120, 'a[' + k + ']', { s: 12, f: 'var(--muted)', mono: 1 }), { m: 1 });
      }).join('');
      var memo = G('memo', L(0, 0, 0, -10, 'var(--bad)', m.b, { w: 2.5 }) + R(-44, 2, 88, 40, 'c4', { rx: 4, fill: 'var(--c4-soft)', st: 'var(--bad)' }) +
        T(-34, 17, 'p 쪽지', { s: 13, a: 'start', f: 'var(--muted)' }) + T(0, 36, '100번지', { s: 15, w: 700, f: 'var(--bad)', t: 'pa' }), { x: 87, y: 196 });
      var plus = G('plus', '<circle cx="87" cy="42" r="15" fill="var(--bad)"/>' + T(87, 47, '+1', { s: 14, w: 700, f: 'var(--on-c)' }));
      stage.innerHTML = svg(242, hs + memo + plus + T(260, 26, 'int a[] = {10, 20, 30, 40};', { s: 15, w: 700, mono: 1, t: 'cd' }), m.defs, '아파트와 쪽지');
      return eng(stage, [
        { on: '', t: '배열 a = 나란히 붙은 집 4채. 집마다 <b>주소(번지)</b>가 있고 안에 <b>값</b>이 삽니다 (주소는 예시, int 한 칸 4바이트라 4씩 증가).' },
        { on: '', hl: 'h2', tx: { cd: '&a[2]  →  108  (a[2]의 주소)' }, t: '<b>&</b> = 주소 연산자. <b>&a[2]</b>는 a[2] 집의 값(30)이 아니라 <b>주소 108</b>을 줍니다.' },
        { on: 'memo', tx: { cd: 'int *p = a;   (= &a[0])' }, t: '포인터 <b>p</b> = 주소가 적힌 쪽지입니다. 배열 이름 a는 첫 집 주소(&a[0])라 쪽지엔 100번지가 적힙니다.' },
        { on: 'memo', hl: 'h0', tx: { cd: '*p  →  10' }, t: '<b>*p</b> = 쪽지에 적힌 집에 찾아가 사는 값을 봅니다 → <b>10</b>.' },
        { on: 'memo', hl: 'h2', mv: { memo: [317, 196] }, tx: { pa: '108번지', cd: '*(p+2)  →  30' }, t: '<b>p+2</b> = 두 집 옆으로 쪽지를 옮김 (주소는 8 증가). 그 집 값 <b>*(p+2) = 30</b>.' },
        { on: 'memo', hl: 'h1', mv: { memo: [202, 196] }, tx: { pa: '104번지', cd: 'p[1]  →  20' }, t: '<b>p[1]</b>은 *(p+1)과 같은 뜻입니다 → <b>20</b>.' },
        { on: 'memo plus', hl: 'h0', tx: { cd: '*p + 1  →  11' }, t: '<b>*p + 1</b>은 옆집이 아닙니다. 먼저 값 10을 꺼내고(단항 *가 +보다 먼저) 1을 더해 <b>11</b>.' },
        { on: 'memo', hl: 'h1', mv: { memo: [202, 196] }, tx: { pa: '104번지', cd: 'x = *p++;  →  x = 10, p → 104' }, t: '<b>*p++</b>: 후위 ++는 <b>p</b>에 붙습니다. 지금 값 10을 쓰고 나서 <b>쪽지가 옆집으로</b> 이동(104). 집 값은 그대로.' },
        { on: 'memo', hl: 'h0', tx: { cd: 'p = a; (*p)++;  →  a[0] = 11, p 그대로', v0: '11' }, t: 'p를 다시 100번지(a)로 두고 <b>(*p)++</b>: 괄호로 값 쪽에 ++. 쪽지는 100번지에 그대로, <b>집 안 값이 10 → 11</b>로 바뀝니다.' },
        { on: 'memo', tx: { cd: '쪽지 = 포인터' }, t: '쪽지 = <b>포인터 변수</b>, 적힌 번지 = <b>주소(&)</b>, 그 집 값 = <b>*p</b>, 옆집 = <b>p+1</b>. *p++는 쪽지 이동, (*p)++는 값 증가.' }
      ]);
    }
  });

  /* ===== 4. Java: 리모컨과 TV / 집 문 ===== */
  reg('Java 핵심', {
    title: 'Java: 리모컨과 TV, 그리고 집의 문', speed: 2000, modes: [['ov', '오버라이딩'], ['ac', '접근 제어자']],
    init: function (stage, mode) {
      var m = MK();
      if (mode === 'ac') {
        // 폰: 문 간격을 78 로 좁혀 viewBox 폭 370 (글자 12px 이상)
        var ph = PH();
        var Z = ph ? [[6, 18, 358, 228, '대문', 'public'], [84, 40, 280, 196, '현관', 'protected'], [162, 62, 202, 164, '방문', 'default'], [240, 84, 124, 132, '금고', 'private']] :
          [[10, 18, 500, 214, '대문', 'public'], [105, 40, 395, 182, '현관', 'protected'], [200, 62, 290, 150, '방문', 'default'], [295, 84, 185, 118, '금고', 'private']];
        var who = [['외부인', 'm'], ['자식 클래스', 'c2'], ['같은 패키지', 'c4'], ['자기 클래스', 'a']];
        var zs = Z.map(function (z, k) {
          return G('z' + k, '<rect class="s4-z" x="' + z[0] + '" y="' + z[1] + '" width="' + z[2] + '" height="' + z[3] + '" rx="12"/>', { m: 1 }) +
            T(z[0] + 10, z[1] + 18, z[4], { s: 13, a: 'start', w: 700 }) + T(z[0] + 10, z[1] + (ph ? 34 : 33), z[5], { s: 12, ps: 13, a: 'start', f: 'var(--muted)' });
        }).join('');
        var ps = who.map(function (w, k) {
          var x = Z[k][0] + (ph ? (k === 3 ? 46 : 40) : 48);
          return G('p' + k, man(w[1]) + T(0, 18, w[0], { s: 12, ps: 13 }) +
            '<g class="s4-x">' + L(-14, -52, 14, -24, 'var(--bad)', null, { w: 3 }) + L(14, -52, -14, -24, 'var(--bad)', null, { w: 3 }) + '</g>', { m: 1, x: x, y: ph ? 192 : 190, c: 's4-pp' });
        }).join('');
        var sx = ph ? 334 : 420, sw = ph ? 50 : 80;
        var safe = R(sx - sw / 2, 120, sw, 64, 'a', { rx: 6, fill: 'var(--surface)' }) + '<circle cx="' + sx + '" cy="146" r="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' +
          L(sx, 146, sx + 8, 140, 'var(--accent)', null, { w: 2.5 }) + T(sx, 176, '멤버', { s: 12, ps: 13, w: 700, f: 'var(--accent)' });
        stage.innerHTML = svg(ph ? 250 : 236, zs + safe + ps, m.defs, '접근 제어 범위', ph ? 370 : 0);
        function st(n, t) {
          var cls = {};
          for (var k = 0; k < 4; k++) {
            cls['z' + k] = n != null && k >= 3 - n ? 'lit' : '';
            cls['p' + k] = n == null ? '' : (k >= 3 - n ? 'ok' : 'no');
          }
          return { on: '', cls: cls, t: t };
        }
        return eng(stage, [
          st(null, '클래스의 멤버(변수·메서드)를 집 안 금고 속 물건이라고 합시다. 접근 제어자는 <b>어느 문까지 열어 주는가</b>입니다.'),
          st(0, '<b>private</b> = 금고. <b>같은 클래스</b> 안에서만 꺼낼 수 있습니다.'),
          st(1, '<b>default</b>(아무것도 안 씀) = 방문. <b>같은 패키지</b>까지 들어옵니다.'),
          st(2, '<b>protected</b> = 현관. 같은 패키지 + 다른 곳의 <b>하위 클래스</b>(자식)까지.'),
          st(3, '<b>public</b> = 대문 활짝. <b>어디서나</b> 접근합니다.'),
          st(3, '넓은 순서: <b>public &gt; protected &gt; default &gt; private</b>. 안쪽 문일수록 들어올 수 있는 사람이 줄어듭니다.')
        ]);
      }
      function tv(x, y, id, cls, txt, c) {
        return G(id, R(x, y, 140, 78, c, { rx: 8, fill: 'var(--surface)', sw: 2.5, cls: 's4-b' }) + R(x + 8, y + 8, 124, 52, c, { rx: 4, st: 'none' }) +
          T(x + 14, y + 26, cls, { s: 12, a: 'start', w: 700, f: COL[c][0], mono: 1 }) + T(x + 70, y + 50, txt, { s: 13, mono: 1 }) +
          L(x + 50, y + 78, x + 40, y + 90, 'var(--muted)') + L(x + 90, y + 78, x + 100, y + 90, 'var(--muted)'), { m: 1 });
      }
      var remote = G('rm', R(-24, -58, 48, 116, 'a', { rx: 14, fill: 'var(--surface)', sw: 2.5 }) +
        '<circle cx="0" cy="-24" r="' + (PH() ? 19 : 15) + '" fill="var(--accent)"/>' + T(0, PH() ? -18.5 : -19, 'f()', { s: 12, ps: 15, w: 700, f: 'var(--on-c)', mono: 1 }) +
        R(-14, 4, 28, 9, 'm', { rx: 4 }) + R(-14, 20, 28, 9, 'm', { rx: 4 }) + T(0, 50, 'A', { s: 16, w: 700, f: 'var(--accent)' }), { m: 1, x: 80, y: 120 });
      var cord = G('cn', '<path d="M104,110 C200,110 220,170 300,170" fill="none" stroke="var(--c2)" stroke-width="2.5" stroke-dasharray="6 4"/>' + T(190, 128, 'new B()', { s: 12, f: 'var(--c2)', mono: 1, w: 700 }));
      var sig = G('sig', '<path d="M112,96 q8,-8 0,-16" fill="none" stroke="var(--bad)" stroke-width="2.5" class="s4-blink"/><path d="M120,102 q14,-14 0,-28" fill="none" stroke="var(--bad)" stroke-width="2.5" class="s4-blink"/>' +
        L(130, 96, 296, 160, 'var(--bad)', m.b, { w: 2.5 }));
      var out = G('out', R(446, 150, 66, 44, 'ok', { rx: 6 }) + T(479, 181, '"B"', { s: 22, w: 700, f: 'var(--ok)' }));
      var inh = L(370, 138, 370, 104, 'var(--muted)', m.m, { w: 2 }) + T(378, 126, 'extends', { s: 12, a: 'start', f: 'var(--muted)', mono: 1 });
      stage.innerHTML = svg(236, tv(300, 14, 'tA', 'class A', 'f() → "A"', 'a') + tv(300, 140, 'tB', 'class B', 'f() → "B"', 'c2') + inh + cord + sig + out + remote +
        T(80, 200, '리모컨 (변수 타입)', { s: 12, f: 'var(--muted)' }) + T(150, 30, 'A obj', { s: 15, w: 700, mono: 1, t: 'cd' }), m.defs, '리모컨과 TV');
      return eng(stage, [
        { on: '', tx: { cd: 'class A / B' }, t: '부모 <b>class A</b>의 f()는 "A"를 찍고, A를 물려받은(<b>extends</b>) <b>class B</b>는 같은 f()를 "B"로 다시 만들었습니다.' },
        { on: 'cn', tx: { cd: 'A obj = new B();' }, t: '<b>A obj = new B();</b> 손에 쥔 리모컨은 A 모양이지만, 실제로 연결된 TV는 <b>B</b>입니다.' },
        { on: 'cn sig out', hl: 'tB', dim: 'tA', tx: { cd: 'obj.f();' }, t: '버튼 f()를 누르면 <b>실제 TV B</b>가 반응해 <b>"B"</b>가 출력됩니다.' },
        { on: 'cn out', tx: { cd: 'obj.f(); // B' }, t: '리모컨 = 변수 타입(A), TV = 실제 객체(B), 같은 버튼을 자식이 다시 정의 = <b>오버라이딩</b>. 호출은 <b>실제 객체 기준</b>입니다.' }
      ]);
    }
  });

  /* ===== 5. Python: 기차 칸 자르기 ===== */
  reg('Python 핵심', {
    title: '기차 칸 자르기 = 슬라이싱', speed: 2000,
    modes: [['slice', '슬라이싱'], ['ops', 'append · insert · pop']],
    init: function (stage, mode) {
      if (mode === 'ops') {
        // 칸(값)마다 그룹 하나, 단계마다 자리만 바꿈
        var CX = function (k) { return 30 + 90 * k; };
        var vals = [1, 2, 3, 4, 9], cells = vals.map(function (v) {
          return G('v' + v, R(0, 0, 76, 50, v === 9 ? 'c4' : v === 4 ? 'ok' : 'c2', { rx: 8, cls: 's4-b' }) + T(38, 33, v, { s: 20, w: 700 }), { x: CX(vals.indexOf(v)), y: 100 });
        }).join('');
        var idx = [0, 1, 2, 3, 4].map(function (k) { return T(CX(k) + 38, 84, k, { s: 13, f: 'var(--accent)', mono: 1, w: 700 }); }).join('');
        stage.innerHTML = svg(210, idx + cells + T(260, 32, 'a = [1, 2, 3]', { s: 16, w: 700, mono: 1, t: 'res' }) + G('popped', T(392, 172, '꺼낸 값 →', { s: 14, f: 'var(--ok)', w: 700, a: 'end' })), '', '리스트 칸');
        function at(list, extra) { var o = {}; vals.forEach(function (v) { var k = list.indexOf(v); o['v' + v] = k > -1 ? [CX(k), 100] : (extra && extra[v]) || [CX(5), -80]; }); return o; }
        return eng(stage, [
          { on: 'v1 v2 v3', mv: at([1, 2, 3], { 4: [CX(5), 100], 9: [CX(0), -80] }), tx: { res: 'a = [1, 2, 3]' }, t: '리스트 a = [1, 2, 3]. 칸 번호는 0부터입니다.' },
          { on: 'v1 v2 v3 v4', mv: at([1, 2, 3, 4], { 9: [CX(0), -80] }), tx: { res: 'a.append(4)  →  [1, 2, 3, 4]' }, t: '<b>append(4)</b> = <b>맨 끝</b>에 4를 붙입니다.' },
          { on: 'v1 v2 v3 v4 v9', mv: at([9, 1, 2, 3, 4]), tx: { res: 'a.insert(0, 9)  →  [9, 1, 2, 3, 4]' }, t: '<b>insert(0, 9)</b> = <b>0번 자리</b>에 9를 끼웁니다. 원래 칸들은 한 칸씩 뒤로 밀립니다.' },
          { on: 'v1 v2 v3 v4 v9 popped', mv: at([9, 1, 2, 3], { 4: [CX(4) + 20, 140] }), tx: { res: 'x = a.pop()  →  x = 4, a = [9, 1, 2, 3]' }, t: '<b>pop()</b> = <b>맨 끝</b> 칸(4)을 빼서 돌려줍니다. a 에는 [9, 1, 2, 3]이 남습니다.' },
          { on: 'v1 v2 v3 v9', mv: at([9, 1, 2, 3]), tx: { res: 'append 끝에 · insert(자리, 값) · pop 끝에서' }, t: '정리: append = 끝에 붙이기, insert(i, x) = i번 자리에 끼우기, pop() = 끝에서 빼서 돌려주기.' }
        ]);
      }
      var X = function (k) { return 61 + 82 * k; };
      var cars = [1, 2, 3, 4, 5].map(function (v, k) {
        return G('c' + k, R(0, 0, 70, 44, 'c2', { rx: 8, cls: 's4-b' }) + R(8, 7, 20, 13, 'c2', { rx: 3, fill: 'var(--surface)' }) + R(42, 7, 20, 13, 'c2', { rx: 3, fill: 'var(--surface)' }) +
          T(35, 38, v, { s: 16, w: 700, f: 'var(--c2)' }) + '<circle cx="16" cy="50" r="7" fill="var(--ink)"/><circle cx="54" cy="50" r="7" fill="var(--ink)"/>', { m: 1, x: X(k), y: 110 });
      }).join('');
      var idx = [0, 1, 2, 3, 4].map(function (k) { return T(X(k) + 35, 92, k, { s: 13, w: 700, f: 'var(--accent)', mono: 1 }) + T(X(k) + 35, 192, k - 5, { s: 12, f: 'var(--muted)', mono: 1 }); }).join('');
      function cut(id, x) {
        return G(id, L(x, 82, x, 176, 'var(--bad)', null, { w: 2.5, dash: '5 4' }) +
          '<circle cx="' + (x - 6) + '" cy="62" r="5" fill="none" stroke="var(--bad)" stroke-width="2"/><circle cx="' + (x + 6) + '" cy="62" r="5" fill="none" stroke="var(--bad)" stroke-width="2"/>' +
          L(x - 3, 66, x + 4, 80, 'var(--bad)', null, { w: 2 }) + L(x + 3, 66, x - 4, 80, 'var(--bad)', null, { w: 2 }));
      }
      stage.innerHTML = svg(210, '<line x1="40" y1="167" x2="490" y2="167" stroke="var(--muted)" stroke-width="3"/>' + cut('k1', X(1) - 6) + cut('k2', X(4) - 6) + cut('k3', X(2) - 6) + cars + idx +
        T(28, 92, '번호', { s: 12, f: 'var(--accent)' }) + T(28, 192, '뒤에서', { s: 12, f: 'var(--muted)' }) +
        T(260, 32, 'a = [1, 2, 3, 4, 5]', { s: 16, w: 700, mono: 1, t: 'res' }), '', '기차 칸');
      function up(ks) { var o = {}; ks.forEach(function (k) { o['c' + k] = [X(k), 112 - 14]; }); return o; }
      var rev = {}; [0, 1, 2, 3, 4].forEach(function (k) { rev['c' + k] = [X(4 - k), 110]; });
      return eng(stage, [
        { on: '', t: '리스트 a = 기차 5칸. 칸 번호(인덱스)는 <b>0부터</b>, 뒤에서 셀 땐 <b>-1부터</b>입니다.' },
        { on: 'k1 k2', hl: 'c1 c2 c3', mv: up([1, 2, 3]), tx: { res: 'a[1:4]  →  [2, 3, 4]' }, t: '<b>a[1:4]</b> = 1번 칸 앞과 4번 칸 앞을 자릅니다. 끝 번호인 4번 칸은 <b>빠집니다</b> → [2, 3, 4].' },
        { on: '', hl: 'c3', mv: up([3]), tx: { res: 'a[-2]  →  4' }, t: '<b>a[-2]</b> = 뒤에서 두 번째 칸 → <b>4</b>.' },
        { on: 'k3', hl: 'c2 c3 c4', mv: up([2, 3, 4]), tx: { res: 'a[-3:]  →  [3, 4, 5]' }, t: '<b>a[-3:]</b> = 뒤에서 세 번째(-3) 칸부터 <b>끝까지</b> → [3, 4, 5]. 끝을 비우면 마지막 칸까지.' },
        { on: 'k1 k2', hl: 'c1 c2 c3', mv: up([1, 2, 3]), tx: { res: 'a[-4:-1]  →  [2, 3, 4]' }, t: '<b>a[-4:-1]</b> = -4번(=1번) 칸부터 -1번(=4번) 칸 <b>앞까지</b> → [2, 3, 4]. a[1:4]와 같습니다.' },
        { on: '', hl: 'c0 c2 c4', mv: up([0, 2, 4]), tx: { res: 'a[::2]  →  [1, 3, 5]' }, t: '<b>a[::2]</b> = 처음부터 끝까지 <b>2칸씩 건너뛰며</b> → [1, 3, 5].' },
        { on: '', mv: rev, tx: { res: 'a[::-1]  →  [5, 4, 3, 2, 1]' }, t: '<b>a[::-1]</b> = 간격 -1, 기차를 뒤에서부터 다시 엮습니다 → [5, 4, 3, 2, 1].' },
        { on: 'k3', hl: 'c4 c2', mv: up([4, 2]), tx: { res: 'a[5:1:-2]  →  [5, 3]' }, t: '<b>a[5:1:-2]</b> = 거꾸로 2칸씩. 시작 5는 끝을 넘어 마지막 칸(4번)부터 → 4번(5), 2번(3). 끝 번호 1번 칸은 <b>빠짐</b>(닿기 전에 멈춤) → <b>[5, 3]</b>.' },
        { on: '', tx: { res: 'a[시작 : 끝 : 간격]' }, t: '기차 칸 = 원소, 칸 번호 = 인덱스, 자르기 = <b>슬라이싱 [시작:끝:간격]</b> (끝은 미포함). 리스트 [ ]는 칸을 바꿀 수 있고, 튜플 ( )은 못 바꿉니다.' }
      ]);
    }
  });

  /* ===== 6. 언어 분류: 부엌 네 곳 + 양념 선반 ===== */
  reg('언어 분류 · 라이브러리', {
    title: '요리하는 방식으로 보는 언어 분류', speed: 2100,
    init: function (stage) {
      var m = MK();
      var P = [
        ['절차적', '레시피 순서대로', ['C · FORTRAN', 'COBOL · ALGOL'], 'a'],
        ['객체지향', '재료가 스스로 일함', ['Java · C++', 'C# · Smalltalk'], 'c2'],
        ['선언형', '"이 요리 주세요"', ['LISP · Haskell', 'Prolog'], 'c4'],
        ['스크립트', '한 줄씩 통역', ['JavaScript · PHP', 'Python · Perl', 'Bash'], 'ok']
      ];
      var draw = [
        function (cx) { return R(cx - 36, 62, 72, 72, 'a', { rx: 4, fill: 'var(--surface)' }) + T(cx - 26, 82, '1 썰기', { s: 12, a: 'start' }) + T(cx - 26, 102, '2 볶기', { s: 12, a: 'start' }) + T(cx - 26, 122, '3 담기', { s: 12, a: 'start' }) + L(cx + 26, 74, cx + 26, 124, 'var(--accent)', m.a, { w: 2 }); },
        function (cx) {
          return R(cx - 54, 66, 48, 30, 'c2', { rx: 8 }) + T(cx - 30, 86, '냄비', { s: 12, w: 700, f: 'var(--c2)' }) + R(cx + 6, 66, 48, 30, 'c2', { rx: 8 }) + T(cx + 30, 86, '칼', { s: 12, w: 700, f: 'var(--c2)' }) +
            T(cx - 30, 114, '끓이기()', { s: 12, f: 'var(--muted)', mono: 1 }) + T(cx + 30, 114, '썰기()', { s: 12, f: 'var(--muted)', mono: 1 }) +
            '<path d="M' + (cx - 6) + ',74 Q' + cx + ',60 ' + (cx + 4) + ',72" fill="none" stroke="var(--c2)" stroke-width="2" marker-end="url(#' + m.c + ')"/>' + T(cx, 130, '서로 부탁', { s: 12, f: 'var(--c2)' });
        },
        function (cx) { return R(cx - 40, 62, 80, 46, 'c4', { rx: 4, fill: 'var(--surface)' }) + T(cx, 82, '김치찌개', { s: 13, w: 700 }) + T(cx, 100, '주세요', { s: 12 }) + T(cx, 126, '방법은 안 말함', { s: 12, f: 'var(--muted)' }); },
        function (cx) {
          return R(cx - 52, 62, 42, 60, 'ok', { rx: 3, fill: 'var(--surface)' }) + [74, 88, 102, 116].map(function (y) { return L(cx - 46, y, cx - 16, y, 'var(--muted)', null, { w: 2 }); }).join('') +
            L(cx - 6, 92, cx + 10, 92, 'var(--ok)', m.k, { w: 2 }) + '<g transform="translate(' + (cx + 32) + ',126)">' + man('ok') + '</g>' +
            R(cx + 10, 56, 46, 20, 'ok', { rx: 8 }) + T(cx + 33, 70, '한 줄', { s: 12, f: 'var(--ok)', w: 700 });
        }
      ];
      // 폰: 부엌 2×2 + 좁은 선반 (viewBox 폭 344), PC: 한 줄 4칸
      var ph = PH(), pw = ph ? 160 : 120;
      var panels = P.map(function (p, k) {
        var x0 = ph ? 8 + 168 * (k % 2) : 8 + 128 * k, cx = x0 + pw / 2, dy = ph ? 184 * Math.floor(k / 2) : 0;
        return G('p' + k, '<g transform="translate(0,' + dy + ')">' + R(x0, 8, pw, 176, p[3], { rx: 10, fill: 'var(--paper)', cls: 's4-b' }) + T(cx, 30, p[0], { s: 15, w: 700, f: COL[p[3]][0] }) + T(cx, 48, p[1], { s: 12, ps: 13, f: 'var(--muted)' }) +
          draw[k](cx) + p[2].map(function (l, j) { return T(cx, 150 + j * (ph ? 15 : 14), l, { s: 12, ps: 13, w: 600 }); }).join('') + '</g>', { m: 1 });
      }).join('');
      var jars = [['stdio.h', '입출력'], ['stdlib.h', '메모리·변환'], ['string.h', '문자열'], ['math.h', '수학'], ['time.h', '시간']];
      var sy = ph ? 184 : 0, jw = ph ? 67 : 98;
      var shelf = G('lib', '<g transform="translate(0,' + sy + ')">' + L(ph ? 4 : 10, 228, ph ? 340 : 510, 228, 'var(--c4)', null, { w: 4 }) + jars.map(function (j, k) {
        var x = ph ? 4 + jw * k : 20 + 98 * k, c = ph ? x + 33 : x + 45, rw = ph ? 64 : 74;
        return R(c - rw / 2 + 6, 194, rw - 12, 8, 'c4', { rx: 3 }) + R(c - rw / 2, 200, rw, 28, 'c4', { rx: 7, fill: 'var(--surface)' }) + T(c, 219, j[0], { s: 12, w: 700, mono: 1 }) + T(c, 246, j[1], { s: 12, f: 'var(--muted)' });
      }).join('') + '</g>', { m: 1 });
      stage.innerHTML = svg(ph ? 438 : 254, panels + shelf, m.defs, '부엌 네 곳', ph ? 344 : 0);
      var all = 'p0 p1 p2 p3 lib';
      function only(k) { return all.split(' ').filter(function (x) { return x !== k; }).join(' '); }
      return eng(stage, [
        { on: '', t: '프로그래밍 언어 = 요리하는 방식입니다. 부엌 네 곳과 양념 선반을 차례로 봅니다.' },
        { on: '', dim: only('p0'), t: '<b>절차적</b>: 레시피 1 → 2 → 3 순서대로 처리합니다. C, FORTRAN, COBOL, ALGOL.' },
        { on: '', dim: only('p1'), t: '<b>객체지향</b>: 냄비·칼 같은 <b>객체</b>가 자기 일(메서드)을 하고 서로 부탁합니다. Java, C++, C#, Smalltalk.' },
        { on: '', dim: only('p2'), t: '<b>선언형</b>: 방법 대신 <b>원하는 결과</b>만 말합니다. 함수형 LISP·Haskell, 논리형 Prolog.' },
        { on: '', dim: only('p3'), t: '<b>스크립트</b>: 통역사(<b>인터프리터</b>)가 한 줄씩 바로 옮겨 실행합니다. JavaScript, PHP, Python, Perl, Bash.' },
        { on: '', dim: only('lib'), t: '<b>라이브러리</b> = 미리 만들어 둔 양념 선반 (표준 + 외부). C는 헤더로 꺼내 씁니다: stdio.h 입출력, string.h 문자열, math.h 수학.' },
        { on: '', t: '레시피 순서 = 절차적, 재료 객체 = 객체지향, 주문만 = 선언형, 한 줄 통역 = 스크립트(인터프리터), 양념 선반 = 라이브러리.' }
      ]);
    }
  });

  /* ===== 7. 운영체제·프로세스: 악보와 연주자 ===== */
  reg('운영체제 · 프로세스', {
    title: '악보와 연주자로 보는 프로세스', speed: 2200,
    init: function (stage) {
      var m = MK();
      var staff = function (x, y, w) { return [0, 6, 12, 18].map(function (d) { return L(x + 4, y + 10 + d, x + w - 4, y + 10 + d, 'var(--muted)', null, { w: 1 }); }).join('') + '<circle cx="' + (x + 14) + '" cy="' + (y + 26) + '" r="3.5" fill="var(--ink)"/><circle cx="' + (x + 28) + '" cy="' + (y + 20) + '" r="3.5" fill="var(--ink)"/>'; };
      var shelf = R(18, 70, 104, 130, 'c4', { rx: 4, fill: 'var(--surface)' }) + L(18, 135, 122, 135, 'var(--c4)') +
        R(32, 84, 44, 44, 'm', { rx: 2, fill: 'var(--paper)', st: 'var(--muted)' }) + staff(32, 84, 44) + R(80, 150, 34, 44, 'm', { rx: 2, fill: 'var(--paper)' }) + T(70, 220, '악보 = 프로그램', { s: 12, w: 700 });
      var stageP = G('spot', '<polygon points="260,24 200,172 320,172" fill="var(--c4-soft)" opacity=".7"/>') +
        R(180, 172, 160, 16, 'c4', { rx: 4 }) + T(260, 210, '무대 = CPU (하나뿐)', { s: 12, w: 700 });
      var notes = G('notes', '<g class="s4-blink"><circle cx="310" cy="80" r="5" fill="var(--accent)"/>' + L(315, 80, 315, 62, 'var(--accent)', null, { w: 2 }) + '</g>' +
        '<g class="s4-blink" style="animation-delay:.45s"><circle cx="212" cy="96" r="5" fill="var(--accent)"/>' + L(217, 96, 217, 78, 'var(--accent)', null, { w: 2 }) + '</g>');
      function player(id, c, lab, x) {
        return G(id, man(c, lab) + R(12, -34, 22, 18, 'm', { rx: 2, fill: 'var(--paper)' }) + L(15, -28, 31, -28, 'var(--muted)', null, { w: 1 }) + L(15, -22, 31, -22, 'var(--muted)', null, { w: 1 }), { m: 1, x: x, y: 172 });
      }
      function memo(id, x, c, lab) {
        if (PH()) { // 폰: 메모장을 넓히고 글자 15 (그림이 0.84배로 줄어도 12px 이상)
          x = x === 352 ? 344 : 430;
          return G(id, R(x, 8, 84, 78, c, { rx: 4, fill: 'var(--surface)', cls: 's4-b' }) + T(x + 42, 27, 'PCB ' + lab, { s: 15, w: 700, f: COL[c][0] }) +
            T(x + 42, 52, '실행', { s: 15, t: id + 's' }) + T(x + 42, 76, '1마디', { s: 15, t: id + 'p' }));
        }
        return G(id, R(x, 14, 76, 66, c, { rx: 4, fill: 'var(--surface)', cls: 's4-b' }) + T(x + 38, 30, 'PCB ' + lab, { s: 12, w: 700, f: COL[c][0] }) +
          T(x + 38, 49, '실행', { s: 12, t: id + 's' }) + T(x + 38, 67, '1마디', { s: 12, t: id + 'p' }));
      }
      stage.innerHTML = svg(226, shelf + stageP + notes + player('pa', 'a', 'A', 395) + player('pb', 'c2', 'B', 455) + memo('ma', 352, 'a', 'A') + memo('mb', 436, 'c2', 'B') +
        T(425, 210, '기다리는 곳', { s: 12, f: 'var(--muted)' }), m.defs, '악보와 연주자');
      return eng(stage, [
        { on: '', t: '책장 속 <b>악보</b>는 그냥 종이입니다. 디스크에 저장된 <b>프로그램</b>처럼 가만히 있습니다.' },
        { on: 'spot notes', mv: { pa: [260, 172] }, t: '연주자가 악보를 들고 무대에서 연주를 시작하면 <b>프로세스</b>(실행 중인 프로그램)입니다. 무대는 하나 = CPU.' },
        { on: 'spot notes ma mb', hl: 'ma', mv: { pa: [260, 172] }, tx: { mas: '상태 실행', map: '1마디', mbs: '상태 준비', mbp: '0마디' }, t: '연주자마다 <b>메모장(PCB)</b>이 있습니다: 상태, 번호, 우선순위, 어디까지 했는지(CPU 레지스터), 메모리 정보.' },
        { on: 'spot notes ma mb', hl: 'ma mb', mv: { pb: [260, 172], pa: [395, 172] }, tx: { mas: '상태 준비', map: '32마디', mbs: '상태 실행', mbp: '0마디' }, t: '교대! A는 "32마디까지"를 메모에 적고 내려가고, B는 자기 메모를 읽고 이어 연주합니다 = <b>문맥 교환</b>.' },
        { on: 'spot notes ma mb', mv: { pb: [260, 172], pa: [395, 172] }, tx: { mas: '상태 준비', map: '32마디', mbs: '상태 실행', mbp: '0마디' }, t: '악보 = 프로그램, 연주 = 프로세스, 메모장 = PCB, 메모 저장·복원 교대 = 문맥 교환. 한 팀 안에서 자원을 나눠 쓰는 연주자들 = <b>스레드</b>.' }
      ]);
    }
  });

  /* ===== 8. CPU 스케줄링: 놀이기구 줄 ===== */
  reg('CPU 스케줄링', {
    title: '놀이기구 줄로 보는 CPU 스케줄링', speed: 2100, modes: [['f', 'FCFS'], ['s', 'SJF · 에이징'], ['r', 'RR']],
    init: function (stage, mode) {
      var m = MK();
      var ppl = [['A', 'a', '5분'], ['B', 'c2', '2분'], ['C', 'c4', '1분'], ['D', 'ok', '1분'], ['E', 'ok', '1분']];
      if (mode !== 's') ppl = ppl.slice(0, 3);
      function pos(code) {
        if (code === 's') return [425, 140];
        var t = code[0], n = +code.slice(1);
        if (t === 'q') return [300 - 52 * n, 205];
        if (t === 'd') return [60 + 44 * n, 100];
        return [-40, 205];
      }
      var ph = PH();
      var booth = R(378, 62, 94, 108, 'c4', { rx: 14 }) + (ph ? R(383, 68, 84, 26, 'c4', { rx: 6, fill: 'var(--c4)' }) : R(392, 70, 66, 20, 'c4', { rx: 6, fill: 'var(--c4)' })) + T(425, ph ? 87 : 85, '놀이기구', { s: 12, ps: 16, w: 700, f: 'var(--on-c)' }) +
        R(395, 146, 60, 10, 'c4', { rx: 4, fill: 'var(--c4)' }) + T(425, 190, '놀이기구 = CPU', { s: 12, w: 700 }) + L(326, 196, 372, 158, 'var(--muted)', m.m, { w: 2 }) +
        T(180, 246, '줄 = 준비 큐 (앞 →)', { s: 12, f: 'var(--muted)' }) + T(30, 34, '다 탄 사람', { s: 12, a: 'start', f: 'var(--muted)' }) + L(30, 106, 200, 106, 'var(--line)', null, { w: 2 });
      var ps = ppl.map(function (p) {
        return G(p[0], man(p[1], p[0]) + (ph ? R(-18, 3, 36, 22, 'm', { rx: 4, fill: 'var(--surface)' }) : R(-17, 4, 34, 17, 'm', { rx: 4, fill: 'var(--surface)' })) + T(0, ph ? 20 : 17, p[2], { s: 12, ps: 16.5, w: 600, t: 't' + p[0] }), { m: p[0] < 'D', x: -40, y: 205 });
      }).join('');
      var extra = G('tm', '<circle cx="490" cy="40" r="16" fill="var(--surface)" stroke="var(--bad)" stroke-width="2.5"/>' + L(490, 40, 490, 30, 'var(--bad)', null, { w: 2 }) + L(490, 40, 497, 44, 'var(--bad)', null, { w: 2 }) +
        T(468, 45, '2분씩', { s: 13, a: 'end', w: 700, f: 'var(--bad)' })) +
        G('st', T(248, 140, '계속 밀림…', { s: 12, w: 700, f: 'var(--bad)' })) +
        G('ag', L(300, 150, 300, 124, 'var(--ok)', m.k, { w: 3 }) + T(300, 114, '우선순위 ↑', { s: 12, w: 700, f: 'var(--ok)' }));
      stage.innerHTML = svg(252, booth + extra + ps, m.defs, '놀이기구 줄');
      function S(spec, on, t, tx) {
        var mv = {}; spec.split(' ').forEach(function (s) { var p = s.split(':'); mv[p[0]] = pos(p[1]); });
        return { on: on, mv: mv, t: t, tx: tx };
      }
      var F = mode === 'f' ? [
        S('A:q0 B:q1 C:q2', '', '도착한 순서대로 A(5분), B(2분), C(1분)이 줄을 섭니다. 표에 적힌 건 탈 시간입니다.'),
        S('A:s B:q0 C:q1', '', '<b>FCFS</b>: 먼저 온 A가 먼저 탑니다. 다 탈 때까지 아무도 끼어들 수 없습니다(<b>비선점</b>).'),
        S('A:d0 B:s C:q0', '', 'A가 5분을 다 타고 나서야 B 차례입니다.'),
        S('A:d0 B:d1 C:s', '', '1분짜리 C는 7분이나 기다렸습니다. 도착 순은 공평하지만 짧은 일이 오래 기다릴 수 있습니다.'),
        S('A:d0 B:d1 C:d2', '', '줄 = 준비 큐, 놀이기구 = CPU, 탈 시간 = 실행 시간. <b>FCFS(FIFO)</b> = 도착 순, 비선점. 반환 시간 = 대기 시간 + 실행 시간.')
      ] : mode === 's' ? [
        S('A:q0 B:q1 C:q2 D:x E:x', '', '도착 순 A(5분), B(2분), C(1분). 이번엔 직원이 탈 시간을 보고 순서를 정합니다.'),
        S('A:q2 B:q1 C:q0 D:x E:x', '', '<b>SJF</b>: 탈 시간이 <b>짧은 사람부터</b> (비선점). C, B, A 순으로 다시 섭니다.'),
        S('A:q0 B:s C:d0 D:x E:x', '', 'C(1분)가 먼저 타고 끝, 이제 B(2분)입니다.'),
        S('A:q1 B:d1 C:d0 D:s E:q0', 'D E st', '그런데 짧은 손님 D, E가 계속 오면 5분짜리 A는 계속 뒤로 밀립니다 = <b>기아</b>(무한 연기).'),
        S('A:q0 B:d1 C:d0 D:s E:q1', 'D E ag', '<b>에이징</b>: 오래 기다린 A의 우선순위를 올려 앞으로 보냅니다. <b>HRN</b>도 대기 시간을 계산에 넣어 기아를 보완합니다.'),
        S('A:s B:d1 C:d0 D:d2 E:q0', 'D E', '짧은 것 먼저 = SJF(남은 시간 기준 선점형은 SRT), 밀려남 = 기아, 기다린 만큼 올려 줌 = 에이징. HRN = (대기 + 서비스) / 서비스, 클수록 먼저.')
      ] : [
        S('A:q0 B:q1 C:q2', 'tm', '<b>RR</b>: 한 번에 <b>2분씩만</b> 타고, 덜 탔으면 줄 맨 뒤로 갑니다.', { tA: '5분' }),
        S('A:s B:q0 C:q1', 'tm', 'A가 2분 탑니다.', { tA: '5분' }),
        S('A:q1 B:s C:q0', 'tm', '시간 끝! A는 남은 <b>3분</b>을 들고 맨 뒤로(<b>선점</b>). 다음 B가 2분 탑니다.', { tA: '3분' }),
        S('A:q0 B:d0 C:s', 'tm', 'B는 2분으로 끝. C는 1분이면 끝납니다.', { tA: '3분' }),
        S('A:s B:d0 C:d1', 'tm', '다시 A 차례. 2분 타고 남은 1분은 한 번 더 차례가 와서 마칩니다.', { tA: '3분' }),
        S('A:d2 B:d0 C:d1', 'tm', '2분씩 = <b>시간 할당량</b>, 시간 끝나면 뒤로 = <b>선점</b>. 짧은 B, C가 A를 오래 기다리지 않습니다.', { tA: '0분' })
      ];
      return eng(stage, F);
    }
  });

  /* ===== 9. 교착상태: 사거리 꽉 막힘 ===== */
  reg('교착상태', {
    title: '사거리 꽉 막힘 = 교착상태', speed: 2100,
    init: function (stage) {
      var m = MK();
      var road = '<rect x="0" y="70" width="520" height="100" fill="var(--surface)"/><rect x="210" y="0" width="100" height="240" fill="var(--surface)"/>' +
        L(0, 120, 205, 120, 'var(--line)', null, { w: 2, dash: '10 8' }) + L(315, 120, 520, 120, 'var(--line)', null, { w: 2, dash: '10 8' }) +
        L(260, 0, 260, 65, 'var(--line)', null, { w: 2, dash: '10 8' }) + L(260, 175, 260, 240, 'var(--line)', null, { w: 2, dash: '10 8' });
      var cells = [[210, 70, 'R1', 'r1', 204, 78, 'end'], [260, 70, 'R2', 'r2', 316, 78, 'start'], [260, 120, 'R3', 'r3', 316, 168, 'start'], [210, 120, 'R4', 'r4', 204, 168, 'end']].map(function (c) {
        return G(c[3], '<rect class="s4-cell" x="' + c[0] + '" y="' + c[1] + '" width="50" height="50"/>' + T(c[4], c[5], c[2], { s: 12, ps: 13.5, a: c[6], f: 'var(--muted)', w: 700 }), { m: 1 });
      }).join('');
      function vcar(id, c, lab) {
        var k = COL[c];
        return G(id, '<rect x="-15" y="-15" width="7" height="30" rx="2" fill="var(--ink)"/><rect x="8" y="-15" width="7" height="30" rx="2" fill="var(--ink)"/>' +
          '<rect class="s4-b" x="-19" y="-12" width="38" height="24" rx="7" fill="' + k[1] + '" stroke="' + k[0] + '" stroke-width="2.2"/>' +
          '<rect x="6" y="-8" width="8" height="16" rx="2" fill="var(--surface)" stroke="' + k[0] + '" stroke-width="1.5"/>' + T(-5, 5, lab, { s: 13, w: 700, f: k[0] }), { m: 1 });
      }
      var cars = vcar('A', 'a', 'A') + vcar('B', 'c2', 'B') + vcar('C', 'c4', 'C') + vcar('D', 'ok', 'D');
      var waits = G('wt', L(244, 95, 270, 95, 'var(--bad)', m.b, { w: 3 }) + L(285, 104, 285, 132, 'var(--bad)', m.b, { w: 3 }) + L(276, 145, 250, 145, 'var(--bad)', m.b, { w: 3 }) + L(235, 136, 235, 108, 'var(--bad)', m.b, { w: 3 }));
      var ring = G('ring', '<circle cx="260" cy="120" r="66" fill="none" stroke="var(--bad)" stroke-width="3" stroke-dasharray="8 6" class="s4-blink"/>');
      var ringT = G('ring', R(380, 14, 110, 26, 'bad', { rx: 13 }) + T(435, 32, '환형 대기!', { s: 13, w: 700, f: 'var(--bad)' }));
      var ph = PH();
      var sign = G('sg', R(380, ph ? 184 : 192, 124, ph ? 54 : 42, 'bad', { rx: 8, fill: 'var(--surface)' }) + T(442, ph ? 207 : 210, '남의 칸', { s: 12, ps: 16.5, w: 700, f: 'var(--bad)' }) + T(442, ph ? 229 : 226, '빼앗기 금지', { s: 12, ps: 16.5, w: 700, f: 'var(--bad)' }) +
        '<circle cx="356" cy="213" r="14" fill="none" stroke="var(--bad)" stroke-width="2.5"/>' + L(346, 203, 366, 223, 'var(--bad)', null, { w: 2.5 }));
      var ok = G('fr', R(20, 186, 150, 42, 'ok', { rx: 8 }) + T(95, 212, '원이 끊김 → 풀림', { s: 13, w: 700, f: 'var(--ok)' }));
      stage.innerHTML = svg(240, '<g transform="translate(260,120) scale(1.35) translate(-260,-120)">' + road + cells + cars + waits + ring + '</g>' + ringT + sign + ok, m.defs, '사거리 교착');
      var out = { A: [160, 95, 0], B: [285, 52, 90], C: [360, 145, 180], D: [235, 188, 270] }; // 그림 위·아래 밖으로 잘리지 않게
      var inn = { A: [235, 95, 0], B: [285, 95, 90], C: [285, 145, 180], D: [235, 145, 270] };
      var own = { r1: 'own', r2: 'own', r3: 'own', r4: 'own' };
      var undo = { A: inn.A, B: inn.B, C: [235, 145, 180], D: [235, 188, 270] };
      return eng(stage, [
        { on: '', mv: out, t: '사거리 한가운데 네 칸(R1~R4)으로 차 4대가 들어옵니다. 차 = <b>프로세스</b>, 칸 = <b>자원</b>.' },
        { on: '', mv: inn, cls: own, t: '① <b>상호 배제</b>: 한 칸에는 한 차만 들어갈 수 있습니다.' },
        { on: 'wt', mv: inn, cls: own, t: '② <b>점유와 대기</b>: 자기 칸을 차지한 채 앞 칸이 비기를 기다립니다.' },
        { on: 'wt sg', mv: inn, cls: own, t: '③ <b>비선점</b>: 남의 칸을 억지로 빼앗을 수 없습니다.' },
        { on: 'wt sg ring', hl: 'A B C D', mv: inn, cls: own, t: '④ <b>환형 대기</b>: 기다림이 원을 이룹니다. 4조건이 <b>모두</b> 갖춰져 아무도 못 움직임 = <b>교착상태</b>.' },
        { on: 'fr', mv: undo, cls: { r1: 'own', r2: 'own', r4: 'own' }, t: '<b>회복</b>: D를 빼내면(프로세스 종료·자원 선점) 원이 끊겨 C부터 차례로 빠져나갑니다.' },
        { on: 'fr', mv: undo, t: '<b>예방</b> = 4조건 중 하나를 깸, <b>회피</b> = 안전할 때만 들여보냄(은행원 알고리즘), <b>발견</b> = 자원 할당 그래프로 원 찾기, <b>회복</b> = 빼내기.' }
      ]);
    }
  });

  /* ===== 10. 기억장치 관리: 주차장과 책상 ===== */
  reg('기억장치 관리', {
    title: '주차장으로 보는 단편화', speed: 2200,
    init: function (stage) {
      var m = MK(), hid = nid();
      var defs = m.defs + '<pattern id="' + hid + '" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="var(--bad-soft)"/><line x1="0" y1="0" x2="0" y2="8" stroke="var(--bad)" stroke-width="3"/></pattern>';
      var fixLot = G('fix', R(36, 56, 448, 98, 'm', { rx: 8, fill: 'var(--surface)' }) + [0, 1, 2, 3].map(function (k) {
        return R(42 + 110 * k, 62, 104, 86, 'm', { rx: 4, fill: 'none', dash: '6 4' }) + T(94 + 110 * k, 77, '고정 칸', { s: 12, f: 'var(--muted)' });
      }).join('') + T(260, 48, '칸 크기 고정 (페이징)', { s: 13, w: 700 }));
      var fw = [50, 70, 84, 60];
      var fcars = G('fcar', fw.map(function (w, k) { return '<g transform="translate(' + (46 + 110 * k) + ',96)">' + car(w, 'c2') + '</g>'; }).join(''));
      var hatch = G('hz', fw.map(function (w, k) { var x = 48 + 110 * k + w; return '<rect x="' + x + '" y="88" width="' + (96 - w) + '" height="50" rx="3" fill="url(#' + hid + ')"/>'; }).join('') +
        T(260, 176, '칸 안에 남는 자리 = 내부 단편화', { s: 13, w: 700, f: 'var(--bad)' }));
      var varLot = G('var', R(36, 56, 448, 98, 'm', { rx: 8, fill: 'var(--surface)' }) + T(260, 48, '칸 크기를 차에 맞춤 (세그멘테이션)', { s: 13, w: 700 }) +
        G('gaps', [[140, 60], [290, 50], [430, 50]].map(function (g) { return '<rect x="' + g[0] + '" y="70" width="' + g[1] + '" height="70" rx="3" fill="url(#' + hid + ')"/>' + T(g[0] + g[1] / 2, PH() ? 171 : 162, '빈 ' + g[1], { s: 12, ps: 16.5, w: 700, f: 'var(--bad)' }); }).join('')) +
        G('v1', car(96, 'a'), { m: 1, x: 42, y: 88 }) + G('v2', car(86, 'c4'), { m: 1, x: 202, y: 88 }) + G('v3', car(86, 'ok'), { m: 1, x: 342, y: 88 }));
      var bus = G('bus', '<rect class="s4-b" x="0" y="0" width="150" height="38" rx="8" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.2"/>' +
        [10, 40, 70, 100].map(function (x) { return '<rect x="' + x + '" y="7" width="22" height="12" rx="2" fill="var(--surface)" stroke="var(--c2)" stroke-width="1.5"/>'; }).join('') +
        T(140, PH() ? 34 : 32, '버스 150', { s: 12, ps: 16.5, w: 700, f: 'var(--c2)', a: 'end' }) + '<circle cx="24" cy="39" r="6" fill="var(--ink)"/><circle cx="126" cy="39" r="6" fill="var(--ink)"/>', { x: 330, y: 186 });
      var nx = G('nx', L(300, 190, 320, 214, 'var(--bad)', null, { w: 3.5 }) + L(320, 190, 300, 214, 'var(--bad)', null, { w: 3.5 }) + T(40, 206, '빈자리 합 160인데 못 댐 = 외부 단편화', { s: 13, w: 700, f: 'var(--bad)', a: 'start' }));
      // 스래싱도 같은 주차장 비유: 칸이 너무 적으면 차를 넣었다 뺐다만 반복
      var thr = G('thr', R(120, 84, 190, 76, 'm', { rx: 8, fill: 'var(--surface)' }) + R(150, 96, 62, 52, 'm', { rx: 4, fill: 'none', dash: '6 4' }) + R(214, 96, 62, 52, 'm', { rx: 4, fill: 'none', dash: '6 4' }) +
        T(215, 178, '주차장 = 메모리 (2칸뿐)', { s: 13, w: 700 }) +
        R(392, 50, 116, 150, 'm', { rx: 8, fill: 'var(--paper)', dash: '5 4' }) + T(450, 218, '바깥 대기 = 디스크', { s: 13, w: 700 }) +
        '<g transform="translate(448,104)">' + car(50, 'ok') + '</g>' +
        '<g class="s4-t1">' + car(50, 'c2') + '</g><g class="s4-t2">' + car(50, 'c4') + '</g>' +
        T(260, 36, '운전(실행)은 못 하고 차만 넣었다 뺐다 = 스래싱', { s: 13, w: 700, f: 'var(--bad)' }));
      stage.innerHTML = svg(240, fixLot + fcars + hatch + varLot + bus + nx + thr, defs, '주차장');
      return eng(stage, [
        { on: 'fix', t: '주차장 = 메모리. 먼저 칸 크기가 <b>고정</b>된 주차장입니다 (페이징처럼).' },
        { on: 'fix fcar hz', t: '작은 차가 큰 칸에 대면 칸 안에 쓰지 못하는 자리가 남습니다 = <b>내부 단편화</b>.' },
        { on: 'var gaps bus nx', t: '칸 크기를 차에 맞춘 주차장(세그멘테이션처럼). 빈자리가 흩어져 합치면 충분한데 버스가 못 댑니다 = <b>외부 단편화</b>.' },
        { on: 'var bus', mv: { v2: [140, 88], v3: [228, 88], bus: [324, 86] }, t: '차들을 한쪽으로 몰아 빈자리를 한곳에 모으면 버스가 댑니다 = <b>압축</b>. 이웃한 빈자리끼리 합치는 건 <b>통합</b>.' },
        { on: 'thr', t: '주차장(메모리) 칸이 너무 적으면 차(페이지)를 넣었다 뺐다만 하느라 정작 운전(실행)을 못 합니다 = <b>스래싱</b>. 대책: 워킹 셋, PFF.' },
        { on: 'var bus', mv: { v2: [140, 88], v3: [228, 88], bus: [324, 86] }, t: '고정 칸의 남는 자리 = 내부 단편화(페이징), 흩어진 빈자리 = 외부 단편화(세그멘테이션), 몰아 대기 = 압축, 넣었다 뺐다만 = 스래싱.' }
      ]);
    }
  });

  /* ===== 11. 페이지 교체: 책상 위 책 3권 ===== */
  reg('페이지 교체 알고리즘', {
    title: '책상 위 책 3권, 무엇을 치울까 (LRU)', speed: 2300,
    init: function (stage) {
      var ref = [1, 2, 3, 1, 4, 2];
      var refs = ref.map(function (v, k) {
        return G('r' + k, R(152 + 40 * k, 12, 30, 28, 'c4', { rx: 6, cls: 's4-b' }) + T(167 + 40 * k, 32, v, { s: 15, w: 700, f: 'var(--c4)' }) + T(167 + 40 * k, 55, '때' + (k + 1), { s: 12, ps: 16.5, f: 'var(--muted)' }), { m: 1 });
      }).join('') + T(140, 32, '참조열', { s: 13, a: 'end', w: 700 });
      var desk = R(90, 150, 240, 10, 'c4', { rx: 3, fill: 'var(--c4)' }) + L(102, 160, 102, 214, 'var(--c4)', null, { w: 4 }) + L(318, 160, 318, 214, 'var(--c4)', null, { w: 4 }) +
        [112, 182, 252].map(function (x) { return R(x - 2, 84, 52, 64, 'm', { rx: 4, fill: 'none', dash: '5 4' }); }).join('') +
        '<g transform="translate(56,214)">' + man('a') + '</g>' + T(210, 232, '책상 = 주기억장치 (프레임 3칸)', { s: 12, w: 700 });
      var dy = PH() ? 16 : 0, note = T(210, PH() ? 78 : 76, '동그라미 = 마지막으로 본 때', { s: 12, ps: 16, f: 'var(--muted)' });
      var shelf = R(380, 66, 124, 142, 'm', { rx: 4, fill: 'var(--surface)' }) + L(380, 137, 504, 137, 'var(--muted)') + T(442, 232, '책장 = 디스크', { s: 12, w: 700 });
      var home = [[390, 72], [446, 72], [390, 142], [446, 142]], fr = [[112, 86], [182, 86], [252, 86]];
      var books = [1, 2, 3, 4].map(function (v, k) {
        return G('b' + v, R(0, 0, 46, 60, 'c2', { rx: 4, cls: 's4-b' }) + L(7, 0, 7, 60, 'var(--c2)', null, { w: 2 }) + T(26, 38, v, { s: 20, w: 700, f: 'var(--c2)' }) +
          G('s' + v, '<circle cx="44" cy="2" r="' + (PH() ? 13 : 11) + '" fill="var(--bad)"/>' + T(44, PH() ? 8 : 7, '1', { s: 12, ps: 16.5, w: 700, f: 'var(--on-c)', t: 'n' + v })), { m: 1, x: home[k][0], y: home[k][1] });
      }).join('');
      // 폰: 책상·책장을 dy 만큼 내려 '동그라미' 설명 글자를 크게 둘 자리를 만든다
      stage.innerHTML = svg(242 + dy, refs + note + '<g transform="translate(0,' + dy + ')">' + desk + shelf + books + '</g>' + T(470, 32, '부재 0회', { s: 14, w: 700, f: 'var(--bad)', t: 'fc' }), '', '책상과 책장');
      function S(mv, on, hl, tx, t) { return { mv: mv, on: on, hl: hl, tx: tx, t: t }; }
      return eng(stage, [
        S({}, '', '', {}, '책상(메모리)에는 책을 <b>3권</b>만 펼 수 있고, 나머지는 책장(디스크)에 있습니다. 참조열 1 2 3 1 4 2를 <b>LRU</b>로 처리합니다.'),
        S({ b1: fr[0], b2: fr[1], b3: fr[2] }, 's1 s2 s3', 'r0 r1 r2', { n1: '1', n2: '2', n3: '3', fc: '부재 3회' }, '1, 2, 3번 책은 책상에 없으니 책장에서 가져옵니다 = <b>페이지 부재</b> 3회.'),
        S({ b1: fr[0], b2: fr[1], b3: fr[2] }, 's1 s2 s3', 'r3 b1', { n1: '4', n2: '2', n3: '3', fc: '부재 3회' }, '1번 책은 이미 책상에 있습니다 = <b>적중</b>. 1번을 마지막으로 본 때가 4로 바뀝니다.'),
        S({ b1: fr[0], b4: fr[1], b3: fr[2] }, 's1 s4 s3', 'r4 b4', { n1: '4', n4: '5', n3: '3', fc: '부재 4회' }, '4번이 필요한데 책상이 꽉 찼습니다. <b>가장 오래 안 본</b> 2번(때 2)을 책장에 넣고 4번을 폅니다.'),
        S({ b1: fr[0], b4: fr[1], b2: fr[2] }, 's1 s4 s2', 'r5 b2', { n1: '4', n4: '5', n2: '6', fc: '부재 5회' }, '다시 2번! 이번엔 3번(때 3)이 가장 오래 안 봤으니 치웁니다. 결과 [1 4 2], <b>부재 5회</b>.'),
        S({ b1: fr[0], b4: fr[1], b2: fr[2] }, 's1 s4 s2', '', { n1: '4', n4: '5', n2: '6', fc: '부재 5회' }, '책상 = 주기억장치, 책장 = 디스크, 책이 없음 = 페이지 부재. 치울 책: <b>LRU</b> 가장 오래 안 본 책 / <b>FIFO</b> 가장 먼저 가져온 책 / <b>LFU</b> 가장 적게 본 책 / <b>OPT</b> 앞으로 가장 오래 안 볼 책.')
      ]);
    }
  });

  /* ===== 12. 디스크 스케줄링: 엘리베이터 ===== */
  reg('디스크 스케줄링', {
    title: '엘리베이터로 보는 디스크 스케줄링', speed: 1900, modes: [['fcfs', 'FCFS'], ['sstf', 'SSTF'], ['scan', 'SCAN'], ['cscan', 'C-SCAN']],
    init: function (stage, mode) {
      var fy = function (f) { return 222 - 19 * f; };
      var bld = R(60, 30, 180, 196, 'm', { rx: 4, fill: 'var(--surface)' }) + R(76, 30, 54, 196, 'm', { rx: 0, fill: 'var(--paper)' });
      for (var f = 0; f <= 9; f++) bld += L(130, fy(f) + 0.5, 240, fy(f) + 0.5, 'var(--line)', null, { w: 1.5 }) + T(52, fy(f) - 4, f, { s: 12, a: 'end', f: 'var(--muted)', mono: 1 });
      bld += T(150, 20, '층 = 실린더', { s: 12, w: 700 });
      var req = [1, 3, 6, 8], ph = PH();
      var wait = req.map(function (f) { return G('w' + f, '<g transform="translate(150,' + fy(f) + ')">' + mini('bad') + '</g>' + (ph ? R(160, fy(f) - 21, 46, 21, 'bad', { rx: 8, sw: 1.5 }) : R(162, fy(f) - 16, 40, 15, 'bad', { rx: 7, sw: 1.5 })) + T(ph ? 183 : 182, fy(f) - 4, '요청', { s: 12, ps: 17, w: 700, f: 'var(--bad)' }), { m: 1, c: 's4-wt' }); }).join('');
      var carG = G('car', (ph ? R(0, -22, 50, 22, 'a', { rx: 3, fill: 'var(--accent)' }) : R(0, -17, 50, 17, 'a', { rx: 3, fill: 'var(--accent)' })) + T(25, ph ? -5 : -4, '헤드', { s: 12, ps: 17, w: 700, f: 'var(--on-c)' }), { m: 1, x: 78, y: fy(4) });
      var X = function (f) { return 300 + 20 * f; }, Y = function (s) { return 74 + 26 * s; };
      var plot = T(390, 22, '헤드 이동 기록', { s: 13, w: 700 }) + L(296, 50, 486, 50, 'var(--muted)', null, { w: 1.5 });
      for (var g = 0; g <= 9; g++) plot += T(X(g), 44, g, { s: 12, f: req.indexOf(g) > -1 ? 'var(--bad)' : 'var(--muted)', w: req.indexOf(g) > -1 ? 700 : 400, mono: 1 });
      plot += '<g class="s4-trail"></g>' + T(390, ph ? 236 : 232, '', { s: 14, w: 700, f: 'var(--accent)', t: 'dist' });
      stage.innerHTML = svg(ph ? 244 : 239, bld + wait + carG + plot, '', '엘리베이터와 이동 기록');
      var trail = stage.querySelector('.s4-trail');
      // 요청이 온 순서(FCFS 기준): 6 → 1 → 8 → 3
      var V = mode === 'fcfs' ? [[4], [6], [1], [8], [3]] : mode === 'sstf' ? [[4], [3], [1], [6], [8]] : mode === 'scan' ? [[4], [6], [8], [9], [3], [1]] : [[4], [6], [8], [9, 0], [1], [3]];
      var C = mode === 'fcfs' ? [
        '<b>FCFS</b>: 요청이 <b>온 순서대로</b>(6 → 1 → 8 → 3) 처리합니다. 헤드는 4층.',
        '첫 요청 6층으로 (2칸).',
        '두 번째 요청 1층으로 내려갑니다 (5칸).',
        '세 번째 요청 8층으로 다시 올라갑니다 (7칸). 왔다 갔다 낭비가 큽니다.',
        '마지막 3층 (5칸). 공평하지만 이동이 가장 깁니다.'
      ] : mode === 'sstf' ? [
        '<b>SSTF</b>: 지금 위치에서 탐색 거리가 <b>가장 짧은</b> 요청부터. 헤드는 4층.',
        '4층에서 가장 가까운 3층으로 (1칸).',
        '3층에서는 1층(2칸)이 6층(3칸)보다 가깝습니다.',
        '1층에서 가장 가까운 6층 (5칸).',
        '마지막 8층 (2칸). 가까운 것만 고르니 먼 요청은 오래 기다릴 수 있습니다(기아).'
      ] : mode === 'scan' ? [
        '<b>SCAN</b>: 진짜 엘리베이터처럼 한 방향으로 끝까지 가며 처리합니다. 헤드 4층, 위로 가는 중.',
        '올라가며 6층 (2칸).',
        '이어서 8층 (2칸).',
        '요청이 없어도 <b>끝(9층)까지</b> 갑니다 (1칸).',
        '방향을 바꿔 내려오며 3층 (6칸).',
        '1층까지 처리 (2칸). <b>LOOK</b>이라면 마지막 요청(8층)에서 바로 돌아서 끝까지 가지 않습니다.'
      ] : [
        '<b>C-SCAN</b>: <b>한 방향(위)으로만</b> 처리합니다. 헤드 4층.',
        '6층 (2칸).',
        '8층 (2칸).',
        '끝 9층까지 간 뒤(1칸), 손님을 태우지 않고 <b>0층으로 곧장</b> 돌아갑니다 (점선 9칸).',
        '다시 위로 가며 1층 (1칸).',
        '3층 (2칸). SCAN은 양방향 처리, C-SCAN은 한 방향만 처리 후 처음으로.'
      ];
      var S = V.map(function (v, i) { return { t: C[i] }; });
      S.push({ t: '정리: 엘리베이터 = 디스크 <b>헤드</b>, 층 = <b>실린더</b>, 손님 = 입출력 요청. 같은 요청(1·3·6·8, 시작 4층)의 총 이동: <b>FCFS 19 · SSTF 10 · SCAN 13 · C-SCAN 17</b>(복귀 9칸 포함).' });
      var inner = eng(stage, S);
      return {
        n: S.length, draw: function (i) {
          var k = Math.min(i, V.length - 1), path = [], served = {};
          for (var s = 0; s <= k; s++) V[s].forEach(function (fl, j) { path.push([fl, s, j > 0]); served[fl] = 1; });
          var cur = path[path.length - 1][0];
          var cap = inner.draw(i);
          stage.querySelector('[data-m="car"]').style.transform = 'translate(78px,' + fy(cur) + 'px)';
          req.forEach(function (fl) { stage.querySelector('[data-m="w' + fl + '"]').setAttribute('class', 's4-wt' + (served[fl] ? ' done' : '')); });
          var h = '';
          for (var p = 1; p < path.length; p++) {
            var a = path[p - 1], b = path[p], jump = b[2];
            h += L(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), jump ? 'var(--muted)' : 'var(--accent)', null, { w: 2.5, dash: jump ? '4 4' : '' });
          }
          path.forEach(function (q, j) { h += '<circle cx="' + X(q[0]) + '" cy="' + Y(q[1]) + '" r="' + (j === path.length - 1 ? 6 : 4) + '" fill="' + (req.indexOf(q[0]) > -1 ? 'var(--bad)' : 'var(--accent)') + '"/>'; });
          trail.innerHTML = h;
          var dist = 0, txt = [];
          for (var p2 = 1; p2 < path.length; p2++) { var dd = Math.abs(path[p2][0] - path[p2 - 1][0]); dist += dd; txt.push(dd); }
          stage.querySelector('[data-t="dist"]').textContent = '누적 이동 ' + (txt.length ? txt.join('+') + ' = ' : '') + dist + '칸';
          return cap;
        }
      };
    }
  });

  /* ===== 13. OSI 7계층: 택배 회사 빌딩 / 장비 3형제 ===== */
  reg('OSI 7계층', {
    title: 'OSI 7계층: 7층 택배 회사', speed: 2100, modes: [['bld', '7층 택배 회사'], ['dev', '장비 3형제']],
    init: function (stage, mode) {
      var m = MK();
      if (mode === 'dev') {
        // 폰: viewBox 폭 388 로 좁혀 다시 배치 (PC 는 그대로)
        var ph = PH(), q = ph ? { hx: 8, hw: 52, dx: 140, dw: 108, tx1: 300, tx2: 342, tw: 34, tc: 340, bx: 240, bw: 146, ps: 12.5 } :
          { hx: 26, hw: 56, dx: 196, dw: 84, tx1: 410, tx2: 462, tw: 40, tc: 456, bx: 300, bw: 210, ps: 0 };
        var dc = q.dx + q.dw / 2, hc = q.hx + q.hw / 2;
        var hs = [['A', 'aa', 40], ['B', 'bb', 112], ['C', 'cc', 184]].map(function (h) {
          return G('h' + h[0], house(q.hx, h[2] + 26, q.hw, 'c2', h[0]) + T(hc + (ph ? 0 : 0), h[2] + 42, 'MAC ' + h[1], { s: 12, ps: q.ps, f: 'var(--muted)', mono: 1 }), { m: 1 });
        }).join('');
        var town = G('town', house(q.tx1, 120, q.tw, 'c4') + house(q.tx2, 120, q.tw, 'c4') + T(q.tc, 146, '다른 동네', { s: 12, ps: q.ps, w: 700 }) + T(q.tc, 162, '(다른 네트워크)', { s: 12, ps: q.ps, f: 'var(--muted)' }), { m: 1 });
        var dev = G('dv', R(q.dx, 96, q.dw, 56, 'a', { rx: 10, sw: 2.5, cls: 's4-b' }) + T(dc, 120, '중계소', { s: 14, ps: 13.5, w: 700, f: 'var(--accent)', t: 'dvn' }) + T(dc, ph ? 141 : 140, '?', { s: 12, ps: 13, f: 'var(--muted)', t: 'dvl' }), { m: 1 });
        var hr = q.hx + q.hw, aIn = L(hr + 14, 52, q.dx - 4, 108, 'var(--ink)', m.m, { w: 2.5 }) + '<g transform="translate(' + (hr + 36) + ',' + (ph ? 62 : 58) + ') rotate(30)">' + env('c4') + '</g>';
        var aB = G('aB', L(q.dx - 2, 124, hr + 18, 124, 'var(--bad)', m.b, { w: 3 }));
        var aC = G('aC', L(q.dx, 140, hr + 18, 194, 'var(--bad)', m.b, { w: 3 }));
        var aT = G('aT', L(q.dx + q.dw + 2, 124, q.tx1 - 10, 112, 'var(--bad)', m.b, { w: 3 }));
        var road = L(q.dx + q.dw, 124, q.tx1 - 6, 112, 'var(--line)', null, { w: 8 });
        var bc = q.bx + q.bw / 2;
        stage.innerHTML = svg(230, road + hs + town + dev + aIn + aB + aC + aT +
          R(q.bx, 176, q.bw, 44, 'm', { rx: 8 }) + T(bc, 194, '받는 곳: C (MAC cc)', { s: 12, ps: q.ps, w: 700, t: 'to' }) + T(bc, 211, '같은 동네', { s: 12, ps: q.ps, f: 'var(--muted)', t: 'to2' }), m.defs, '장비 3형제', ph ? 388 : 0);
        return eng(stage, [
          { on: '', t: '집 A가 소포를 보냅니다. 가운데 <b>중계소</b>가 어떤 장비냐에 따라 전달 방식이 다릅니다.' },
          { on: 'aB aC', tx: { dvn: '허브', dvl: '1계층 물리' }, t: '<b>허브</b>(1계층) = 확성기. 누구 건지 보지 않고 <b>모든 집에</b> 다 보냅니다. 리피터도 같은 층.' },
          { on: 'aC', hl: 'hC', tx: { dvn: '스위치', dvl: '2계층 링크' }, t: '<b>스위치</b>(2계층) = 똑똑한 경비실. 집 명패(<b>MAC 주소</b>)를 보고 <b>C에게만</b> 줍니다. 브리지도 같은 층.' },
          { on: 'aT', hl: 'town', tx: { dvn: '라우터', dvl: '3계층 네트워크', to: '받는 곳: 다른 동네', to2: 'IP 주소로 길 찾기' }, t: '<b>라우터</b>(3계층) = 우체국. <b>IP 주소</b>를 보고 다른 동네(네트워크)로 가는 <b>경로</b>를 정합니다.' },
          { on: '', tx: { dvn: '허브·스위치·라우터', dvl: '1 · 2 · 3계층' }, t: '확성기 = 허브(물리), 경비실 = 스위치·브리지(데이터 링크), 우체국 = 라우터(네트워크). 층이 높을수록 더 골라서 보냅니다.' }
        ]);
      }
      var F = [[7, '응용', '주문서 작성', 'HTTP · FTP · DNS'], [6, '표현', '번역·암호·압축', 'JPEG · MPEG'], [5, '세션', '통화 연결 유지', '대화 제어'],
        [4, '전송', '분실 확인', 'TCP · UDP'], [3, '네트워크', '배송 경로 찾기', '라우터 · IP'], [2, '데이터 링크', '옆 장비까지', '스위치 · 브리지'], [1, '물리', '전기 신호로 달림', '허브 · 리피터']];
      var fy = function (n) { return 14 + (7 - n) * 30; };
      // 폰: 층 폭 292 + 오른쪽 소포 칸 64 (viewBox 폭 370), PC: 층 폭 360 + 소포 92
      var ph = PH(), g = ph ? { x: 4, w: 292, c2: 108, px: 302, pw: 64 } : { x: 20, w: 360, c2: 140, px: 410, pw: 92 };
      var floors = F.map(function (f) {
        var y = fy(f[0]);
        return G('f' + f[0], R(g.x, y, g.w, 28, f[0] >= 5 ? 'c2' : f[0] === 4 ? 'ok' : f[0] === 3 ? 'a' : 'c4', { rx: 4, cls: 's4-b' }) +
          T(g.x + (ph ? 7 : 10), y + 19, f[0] + ' ' + f[1], { s: 13, a: 'start', w: 700 }) + T(g.c2, y + 19, f[2], { s: 12, a: 'start' }) + T(g.x + g.w - 8, y + 19, f[3], { s: 12, a: 'end', f: 'var(--muted)' }), { m: 1 });
      }).join('');
      var pc = g.pw / 2;
      var pk = G('pk', R(0, 0, g.pw, 24, 'c4', { rx: 4, sw: 2.5, fill: 'var(--c4-soft)' }) + (ph ? '' : L(pc, 0, pc, 24, 'var(--c4)', null, { w: 1.5 })) + T(pc, 17, '메시지', { s: 12, w: 700, t: 'u' }), { m: 1, x: g.px, y: fy(7) + 2 });
      var ax = g.px + pc;
      stage.innerHTML = svg(ph ? 252 : 232, floors + L(ax, 30, ax, 214, 'var(--muted)', m.m, { w: 2, dash: '4 4' }) + pk +
        (ph ? T(ax, 230, '보내는 쪽', { s: 12, f: 'var(--muted)' }) + T(ax, 245, '위 → 아래', { s: 12, f: 'var(--muted)' }) : T(456, 228, '보내는 쪽: 위 → 아래', { s: 12, f: 'var(--muted)' })), m.defs, '7층 빌딩', ph ? 370 : 0);
      function at(n) { return { pk: [g.px, fy(n) + 2] }; }
      return eng(stage, [
        { on: '', mv: at(7), t: '보내는 데이터는 7층 택배 회사의 <b>위층에서 아래층으로</b> 내려가며, 층마다 맡은 일을 하나씩 합니다.' },
        { on: '', hl: 'f7 f6 f5', mv: at(6), tx: { u: '메시지' }, t: '7~5층(응용·표현·세션): 내용을 쓰고, 형식을 바꾸고(코드 변환·암호·압축), 대화를 이어 줍니다. 단위 = <b>메시지</b>.' },
        { on: '', hl: 'f4', mv: at(4), tx: { u: '세그먼트' }, t: '4층 전송: 끝에서 끝까지 잘 갔는지 확인합니다(신뢰성·흐름 제어). 단위 = <b>세그먼트</b>.' },
        { on: '', hl: 'f3', mv: at(3), tx: { u: '패킷' }, t: '3층 네트워크: 어느 길로 갈지 정합니다(라우팅) = <b>라우터</b>. 단위 = <b>패킷</b>.' },
        { on: '', hl: 'f2', mv: at(2), tx: { u: '프레임' }, t: '2층 데이터 링크: 바로 옆 장비까지 오류 없이 = <b>스위치·브리지</b>. 단위 = <b>프레임</b>.' },
        { on: '', hl: 'f1', mv: at(1), tx: { u: '비트' }, t: '1층 물리: 0과 1 전기 신호로 달립니다 = <b>허브·리피터</b>. 단위 = <b>비트</b>.' },
        { on: '', mv: at(1), tx: { u: '비트' }, t: '단위: 비트(1) → 프레임(2) → 패킷(3) → 세그먼트(4) → 메시지(5~7). TCP/IP 4계층 = 네트워크 액세스 → 인터넷 → 전송 → 응용.' }
      ]);
    }
  });

  /* ===== 14. 프로토콜·포트: 동네 우편 생활 ===== */
  reg('프로토콜 · 포트', {
    title: '등기·전단지·전화번호부로 보는 프로토콜', speed: 2300,
    init: function (stage) {
      var m = MK();
      function fly(inner, x, y, dx, dy, d) { return '<g class="s4-fly" style="--dx:' + dx + 'px;--dy:' + dy + 'px;--d:' + d + 's"><g transform="translate(' + x + ',' + y + ')">' + inner + '</g></g>'; }
      function title(s) { return T(260, 24, s, { s: 15, w: 700 }); }
      function at(x, y, inner) { return '<g transform="translate(' + x + ',' + y + ')">' + inner + '</g>'; }
      var tcp = G('tcp', title('등기우편 = TCP') + at(60, 200, man('a')) + T(60, 220, '보냄', { s: 12 }) + at(460, 200, man('c2')) + T(460, 220, '받음', { s: 12 }) +
        L(110, 60, 410, 60, 'var(--line)', null, { w: 1.5, dash: '4 4' }) + L(110, 160, 410, 160, 'var(--line)', null, { w: 1.5, dash: '4 4' }) +
        [0, 1, 2].map(function (k) { return fly(env('a', String(k + 1)), 86, 44 + k * 30, 300, 0, 0.15 + k * 0.3); }).join('') +
        [0, 1, 2].map(function (k) { return fly(R(0, 0, 60, 22, 'ok', { rx: 11 }) + T(30, PH() ? 17 : 16, '받음 ' + (k + 1), { s: 12, ps: 16.5, w: 700, f: 'var(--ok)' }), 380, 140, -290 + k * 64, 0, 0.9 + k * 0.3); }).join('') +
        T(260, 196, '번호 붙여 보내고, 받았는지 확인', { s: 12, f: 'var(--muted)' }));
      var houses = [270, 335, 400, 465].map(function (x) { return house(x - 20, 210, 40, 'c2'); }).join('');
      var udp = G('udp', title('전단지 뿌리기 = UDP') + houses + at(60, 200, man('c4')) +
        [[186, 40], [251, 44], [316, 40], [381, 44]].map(function (t, k) { return fly(R(0, 0, 18, 24, 'c4', { rx: 2 }), 84, 120, t[0], t[1], 0.1 + k * 0.15); }).join('') +
        fly(R(0, 0, 18, 24, 'bad', { rx: 2 }), 84, 120, 110, PH() ? 70 : 80, 0.7) + T(200, PH() ? 232 : 236, '놓쳐도 그만', { s: 12, ps: 16.5, w: 700, f: 'var(--bad)' }) +
        T(140, 70, '확인 없이 빠르게', { s: 12, f: 'var(--muted)' }));
      var dns = G('dns', title('전화번호부 = DNS') + at(64, 200, man('a')) + R(14, 46, 140, 40, 'a', { rx: 12, fill: 'var(--surface)' }) + T(84, 71, '"school.kr" 번호?', { s: 12, w: 700 }) +
        // 폰: 전화번호부를 넓혀(160~370) 글자 16.5
        (function () {
          var ph = PH(), l = ph ? 160 : 180, r = ph ? 370 : 340, c = (l + r) / 2, a1 = ph ? 212 : 220, a2 = ph ? 318 : 300, fs = { s: 12, ps: 16.5, mono: 1 };
          function o(x) { var k = {}; for (var n in fs) k[n] = fs[n]; for (n in x) k[n] = x[n]; return k; }
          return '<path d="M' + l + ',70 L' + c + ',80 L' + r + ',70 L' + r + ',190 L' + c + ',200 L' + l + ',190 Z" fill="var(--surface)" stroke="var(--c4)" stroke-width="2.5" stroke-linejoin="round"/>' + L(c, 80, c, 200, 'var(--c4)', null, { w: 2 }) +
            T(a1, 110, 'news.kr', o({ f: 'var(--muted)' })) + T(a2, 110, '10.0.0.3', o({ f: 'var(--muted)' })) +
            (ph ? R(l + 5, 126, r - l - 10, 30, 'bad', { rx: 4 }) : R(186, 128, 148, 26, 'bad', { rx: 4 })) + T(a1, ph ? 147 : 146, 'school.kr', o({ w: 700 })) + T(a2, ph ? 147 : 146, '10.0.0.7', o({ w: 700 })) +
            T(a1, 176, 'shop.kr', o({ f: 'var(--muted)' })) + T(a2, 176, '10.0.0.9', o({ f: 'var(--muted)' })) +
            '<g class="s4-late">' + L(r + 4, 141, ph ? 396 : 384, 141, 'var(--bad)', m.b, { w: 3 }) + (ph ? R(400, 124, 116, 34, 'ok', { rx: 8 }) : R(390, 124, 116, 34, 'ok', { rx: 8 })) + T(ph ? 458 : 448, 146, 'IP 10.0.0.7', { s: 13, w: 700, f: 'var(--ok)', mono: 1 }) + '</g>';
        })() +
        T(260, 224, '이름 → IP 주소', { s: 12, f: 'var(--muted)' }));
      var arpH = [['10.0.0.4', 'aa', 290], ['10.0.0.5', 'bb', 370], ['10.0.0.6', 'cc', 450]].map(function (h) {
        return house(h[2] - 24, 212, 48, h[1] === 'bb' ? 'ok' : 'c2') + T(h[2], 228, 'MAC ' + h[1], { s: 12, mono: 1, f: 'var(--muted)' }) + T(h[2], 140, h[0], { s: 12, mono: 1, w: 700 });
      }).join('');
      var arp = G('arp', title('동네에 외치기 = ARP') + at(60, 200, man('a')) + '<path d="M76,152 L108,138 L108,170 L76,160 Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M118,140 q10,14 0,28 M128,134 q16,20 0,40" fill="none" stroke="var(--c4)" stroke-width="2.5" class="s4-blink"/>' +
        R(20, 50, 210, 40, 'c4', { rx: 12, fill: 'var(--surface)' }) + T(125, 75, '"10.0.0.5 누구세요?"', { s: 13, w: 700 }) + arpH +
        '<g class="s4-late">' + R(296, 50, 196, 40, 'ok', { rx: 12 }) + T(394, 75, '"저요! MAC bb"', { s: 13, w: 700, f: 'var(--ok)' }) + L(380, 92, 372, 118, 'var(--ok)', null, { w: 2 }) + '</g>');
      var wins = [['21 FTP', '22 SSH'], ['23 Telnet', '25 SMTP'], ['53 DNS', '80 HTTP'], ['110 POP3', '443 HTTPS']];
      // 폰: 건물을 넓혀(120~360) 창구 글자 16.5, 옆 설명은 세 줄
      var pp = PH() ? { bx: 120, bw: 240, wx: 128, wd: 116, ww: 108, dx: 286 } : { bx: 176, bw: 168, wx: 186, wd: 78, ww: 70, dx: 268 }, pc = pp.bx + pp.bw / 2;
      var port = G('port', title('포트 = 건물 창구 번호') + R(pp.bx, 52, pp.bw, 170, 'm', { rx: 6, fill: 'var(--surface)' }) + (PH() ? R(pc - 70, 36, 140, 26, 'a', { rx: 6 }) : R(206, 38, 108, 22, 'a', { rx: 6 })) + T(pc, PH() ? 55 : 54, '건물 주소 = IP', { s: 12, ps: 16.5, w: 700, f: 'var(--accent)' }) +
        wins.map(function (r, i) {
          return r.map(function (w, j) { var x = pp.wx + j * pp.wd, y = 70 + i * 37, on = w === '80 HTTP'; return R(x, y, pp.ww, 30, on ? 'bad' : 'c2', { rx: 4 }) + T(x + pp.ww / 2, PH() ? y + 21 : y + 20, w, { s: 12, ps: 16.5, w: on ? 700 : 400 }); }).join('');
        }).join('') + at(50, 200, man('ok')) + fly(env('ok', ':80'), 70, 136, pp.dx, 10, 0.2) +
        (PH() ? T(446, 98, '같은 건물이라도', { s: 16.5, f: 'var(--muted)' }) + T(446, 120, '창구로', { s: 16.5, f: 'var(--muted)' }) + T(446, 142, '서비스 구분', { s: 16.5, f: 'var(--muted)' }) :
          T(440, 106, '같은 건물이라도', { s: 12, f: 'var(--muted)' }) + T(440, 124, '창구로 서비스 구분', { s: 12, f: 'var(--muted)' })));
      var sumI = [['등기우편', 'TCP', 'a'], ['전단지', 'UDP', 'c4'], ['전화번호부', 'DNS', 'c2'], ['외치기', 'ARP', 'ok'], ['창구 번호', '포트', 'bad']];
      var sum = G('sum', T(260, 40, '통신 규칙 = 동네 우편 생활', { s: 15, w: 700 }) + sumI.map(function (s, k) {
        var x = 12 + 101 * k;
        return R(x, 70, 93, 96, s[2], { rx: 10 }) + T(x + 46, 106, s[0], { s: 13, w: 700 }) + T(x + 46, 142, s[1], { s: 16, w: 700, f: COL[s[2]][0] });
      }).join('') + T(260, 204, 'FTP 20/21 · SSH 22 · Telnet 23 · SMTP 25 · DNS 53 · HTTP 80 · HTTPS 443', { s: 12, f: 'var(--muted)' }));
      stage.innerHTML = svg(240, tcp + udp + dns + arp + port + sum, m.defs, '통신 규칙');
      return eng(stage, [
        { on: 'sum', t: '네트워크 통신 규칙(프로토콜)을 동네 우편 생활 다섯 장면으로 봅니다.' },
        { on: 'tcp', t: '<b>TCP</b> = 등기우편. 편지에 번호(1·2·3)를 붙여 보내고 하나씩 "받음" 확인을 받습니다: <b>연결형·신뢰성</b>. (연결 맺기 3-way handshake는 아래 애니)' },
        { on: 'udp', t: '<b>UDP</b> = 전단지 뿌리기. 확인 없이 빠르게 보내고 몇 장 놓쳐도 그만(<b>비연결형</b>). 실시간 스트리밍, DNS에 씁니다.' },
        { on: 'dns', t: '<b>DNS</b> = 전화번호부. 사람이 쓰는 이름을 숫자 <b>IP 주소</b>로 바꿔 줍니다 (포트 53).' },
        { on: 'arp', t: '<b>ARP</b> = 동네에 "이 IP 누구세요?" 외치기. 주인이 명패(<b>MAC 주소</b>)를 알려 줍니다: IP → MAC. 반대 MAC → IP는 <b>RARP</b>.' },
        { on: 'port', t: '<b>포트</b> = 건물(IP) 안의 창구 번호. 웹은 80번(HTTP), 보안 웹은 443번(HTTPS) 창구로 갑니다.' },
        { on: 'sum', t: '등기 = TCP, 전단지 = UDP, 전화번호부 = DNS, 외치기 = ARP, 창구 = 포트. 오류 알림(ping)은 ICMP입니다.' }
      ]);
    }
  });

  /* ===== 15. IP 주소·서브네팅: 아파트 단지 칸막이 ===== */
  reg('IP 주소 · 서브네팅', {
    title: '아파트 한 동을 칸막이로 나누기 = 서브네팅', speed: 2300,
    init: function (stage) {
      var bits = '';
      for (var b = 0; b < 32; b++) bits += '<rect class="s4-bit" data-k="' + b + '" x="' + (40 + b * 13.75) + '" y="28" width="12.5" height="20" rx="2"/>';
      var oct = [0, 1, 2, 3].map(function (j) { return T(95 + 110 * j, 66, ['192', '168', '1', '0'][j], { s: 14, w: 700, mono: 1, t: 'o' + j }); }).join('') +
        T(205, 86, '네트워크 = 단지·동', { s: 12, w: 700, f: 'var(--accent)', t: 'nl' }) + T(425, 86, '호스트 = 호수', { s: 12, w: 700, f: 'var(--c2)', t: 'hl' }) +
        T(260, PH() ? 21 : 18, '', { s: 12, ps: 15.5, f: 'var(--muted)', t: 'top' });
      var win = '';
      for (var s = 0; s < 4; s++) for (var r = 0; r < 4; r++) for (var c = 0; c < 16; c++) {
        win += '<rect class="s4-w" data-s="' + s + '" data-i="' + (r * 16 + c) + '" x="' + (46 + s * 110 + c * 6.4) + '" y="' + (106 + r * 21) + '" width="4.4" height="13" rx="1"/>';
      }
      var bld = R(40, 98, 440, 92, 'm', { rx: 4, fill: 'var(--surface)' }) + win +
        G('pt', [150, 260, 370].map(function (x) { return L(x, 92, x, 196, 'var(--c4)', null, { w: 4 }); }).join('')) +
        G('one', T(260, 210, '한 동 = .0 ~ .255 (256집)', { s: 12, w: 700 })) +
        G('sl', ['.0~.63', '.64~.127', '.128~.191', '.192~.255'].map(function (t, k) { return T(95 + 110 * k, 210, t, { s: 12, w: 700, mono: 1 }); }).join('')) +
        G('call', T(40, 212, '맨 앞 칸 .0 = 구역 이름표(네트워크 주소)', { s: 12, a: 'start', w: 700, f: 'var(--accent)' }) + T(40, 230, '맨 끝 칸 .63 = 단체 방송(브로드캐스트)', { s: 12, a: 'start', w: 700, f: 'var(--bad)' }) +
          T(480, 230, '초록 = 사는 집 62', { s: 12, a: 'end', w: 700, f: 'var(--ok)' }));
      stage.innerHTML = svg(240, bits + oct + bld, '', '아파트 서브네팅');
      var bitEl = [].slice.call(stage.querySelectorAll('.s4-bit')), winEl = [].slice.call(stage.querySelectorAll('.s4-w'));
      var MODE = ['a', 'b', 'c', 'd', 'b'];
      return eng(stage, [
        { on: 'one', t: '<b>IPv4</b> 주소 = 32비트(8비트씩 4칸). 192.168.1.0은 C클래스(첫 칸 192~223)라 앞 24비트가 <b>동(네트워크)</b>, 뒤 8비트가 <b>호수(호스트)</b>입니다.' },
        { on: 'pt sl', tx: { hl: '구역 2 + 호수 6', top: '192.168.1.0/26' }, t: '<b>/26</b> = 호수 자리에서 2비트를 빌려 칸막이를 칩니다. 2² = <b>4구역</b>, 구역마다 2⁶ = <b>64집</b>.' },
        { on: 'pt call', tx: { hl: '구역 2 + 호수 6', top: '첫 구역 .0 ~ .63' }, t: '첫 구역에서 .0은 이름표(<b>네트워크 주소</b>), .63은 단체 방송(<b>브로드캐스트</b>). 사람이 사는 집 = 64 − 2 = <b>62</b>.' },
        { on: 'pt sl', tx: { o0: '255', o1: '255', o2: '255', o3: '192', nl: '1이 26개 (칸막이까지)', hl: '0이 6개', top: '서브넷 마스크' }, t: '칸막이 위치를 알려 주는 표 = <b>서브넷 마스크</b>. 앞에서부터 1이 26개 → <b>255.255.255.192</b>.' },
        { on: 'pt sl', tx: { hl: '구역 2 + 호수 6', top: '192.168.1.0/26' }, t: '단지·동 = 네트워크 부분, 호수 = 호스트 부분, 칸막이 = <b>서브네팅</b>, 이름표·방송 = 네트워크·브로드캐스트 주소(그래서 −2). IPv6는 128비트입니다.' }
      ], function (i) {
        var md = MODE[i];
        bitEl.forEach(function (e, k) {
          var c = k < 24 ? 'net' : (k < 26 && md !== 'a') ? (md === 'd' ? 'net' : 'sub') : 'host';
          e.setAttribute('class', 's4-bit ' + c);
        });
        winEl.forEach(function (e) {
          var s = +e.getAttribute('data-s'), n = +e.getAttribute('data-i'), c = '';
          if (md === 'c') c = s !== 0 ? 'dm' : n === 0 ? 'nw' : n === 63 ? 'bc' : 'live';
          e.setAttribute('class', 's4-w ' + c);
        });
      });
    }
  });
})();
