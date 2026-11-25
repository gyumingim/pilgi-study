// 과목 2 (소프트웨어 개발) 그림 비유 장면. 규격: SCENES_GUIDE.md
(function () {
  var css = document.createElement('style');
  css.textContent = [
    '.s2-f{transition:opacity .5s ease}',
    '.s2-m{transition:transform .7s cubic-bezier(.4,0,.2,1),opacity .5s ease}',
    '.s2-off{opacity:0!important}',
    '.s2-dim{opacity:.2}',
    '.s2-d{transition:d .9s ease}',
    '.s2-c rect,.s2-c circle,.s2-c path,.s2-c line{transition:fill .4s,stroke .4s}',
    '.s2-pulse{animation:s2pulse .9s ease-in-out infinite alternate}',
    '@keyframes s2pulse{from{opacity:.35}to{opacity:1}}',
    '.s2-shake{animation:s2shake .45s ease 2}',
    '@keyframes s2shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}',
    '.s2-go{animation:s2go .9s cubic-bezier(.4,0,.2,1) both}',
    '@keyframes s2go{from{transform:translateX(var(--dx,-120px));opacity:.15}to{transform:none;opacity:1}}',
    '.s2-spin{animation:s2spin 5s linear infinite;transform-box:fill-box;transform-origin:center}',
    '@keyframes s2spin{to{transform:rotate(360deg)}}',
    '.s2-draw{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .9s ease}',
    '.s2-draw.on{stroke-dashoffset:0}',
    '.s2-key{transition:transform .2s}.s2-key.on{transform:translateY(3px)}',
    '.s2-key.on rect{fill:var(--accent);stroke:var(--accent)}.s2-key.on text{fill:var(--on-c)}',
    '.s2-node rect{fill:var(--surface);stroke:var(--line);stroke-width:2}',
    '.s2-node.root rect{fill:var(--accent-soft);stroke:var(--accent)}',
    '.s2-node.leaf rect{fill:var(--ok-soft);stroke:var(--ok)}',
    '.s2-lk rect.door{fill:var(--surface);stroke:var(--line);stroke-width:2}',
    '.s2-lk.bad rect.door{fill:var(--bad-soft);stroke:var(--bad)}',
    '.s2-edge{stroke:var(--muted);stroke-width:2.5;fill:none}',
    '.s2-edge.on{stroke:var(--accent)}',
    '.s2-gn circle{fill:var(--surface);stroke:var(--muted);stroke-width:2.2}',
    '.s2-gn.on circle{fill:var(--accent-soft);stroke:var(--accent)}',
    '.s2-gn.dec circle{fill:var(--bad-soft);stroke:var(--bad)}',
    '.s2-bx rect{fill:var(--surface);stroke:var(--line);stroke-width:2}',
    '.s2-bx.on rect{fill:var(--accent-soft);stroke:var(--accent)}',
    '.s2-pair{stroke:var(--line);stroke-width:2;stroke-dasharray:5 5}',
    '.s2-pair.on{stroke:var(--accent);stroke-width:2.5}',
    '.s2-bld.on rect.wall{stroke:var(--bad);stroke-width:3}',
    '.s2-kc rect{fill:var(--surface);stroke:var(--line);stroke-width:2;stroke-dasharray:4 3}',
    '.s2-kc.sol rect{fill:var(--c2-soft);stroke:var(--c2);stroke-dasharray:none}',
    '.s2-kc.est rect{fill:var(--c4-soft);stroke:var(--c4);stroke-dasharray:4 3}',
    '.s2-kc.prev rect{fill:var(--ok-soft);stroke:var(--ok);stroke-dasharray:none}',
    '.s2-card rect{fill:var(--surface);stroke:var(--c4);stroke-width:2}',
    '.s2-card.hl rect{fill:var(--accent-soft);stroke:var(--accent);stroke-width:2.5}',
    '.s2-card.del rect{fill:var(--bad-soft);stroke:var(--bad)}',
    '.s2-mono{font-family:ui-monospace,Consolas,monospace}'
  ].join('');
  document.head.appendChild(css);

  window.AnimExtra = window.AnimExtra || [];
  function reg(t, def) { window.AnimExtra.push([t, def]); }

  /* ---------- 공통 도우미 ---------- */
  var uid = 0;
  function nid(p) { return 's2' + p + (++uid); }
  function q(stage, sel) { return [].slice.call(stage.querySelectorAll(sel)); }
  function one(stage, sel) { return stage.querySelector(sel); }
  function mv(el, x, y, s) { el.style.transform = 'translate(' + x + 'px,' + y + 'px)' + (s ? ' scale(' + s + ')' : ''); }
  function tg(el, c, on) { el.classList.toggle(c, !!on); }
  function show(el, on) { el.classList.toggle('s2-off', !on); }
  function replay(el, c) { el.classList.remove(c); el.getBoundingClientRect(); el.classList.add(c); }
  function svg(h, inner, w) { return '<svg viewBox="0 0 ' + (w || 520) + ' ' + h + '" class="svg" role="img">' + inner + '</svg>'; }
  // 폰(화면 600 이하)이면 좁고 긴 배치를 쓴다 (폰에서 그림 글자 12px 이상). 카드를 열 때마다 init 에서 다시 정해짐
  function isPH() { return !!(window.matchMedia && matchMedia('(max-width:600px)').matches); }
  function T(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + (o.s || 13) + '" fill="' + (o.f || 'var(--ink)') + '"' +
      (o.w ? ' font-weight="' + o.w + '"' : '') + (o.c ? ' class="' + o.c + '"' : '') + (o.x || '') + '>' + s + '</text>';
  }
  // 사람: 발이 (x, y)
  function man(x, y, col, soft) {
    return '<circle cx="' + x + '" cy="' + (y - 34) + '" r="9" fill="' + (soft || 'var(--surface)') + '" stroke="' + col + '" stroke-width="2.2"/>' +
      '<rect x="' + (x - 12) + '" y="' + (y - 22) + '" width="24" height="22" rx="9" fill="' + col + '"/>';
  }
  function marker(col) {
    var m = nid('m');
    return { id: m, def: '<defs><marker id="' + m + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + col + '"/></marker></defs>' };
  }
  function tick(x, y, col, w) { return '<path d="M' + (x - 8) + ' ' + y + 'l5 6 11-13" fill="none" stroke="' + (col || 'var(--ok)') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, col) { return '<path d="M' + (x - 7) + ' ' + (y - 7) + 'l14 14M' + (x + 7) + ' ' + (y - 7) + 'l-14 14" stroke="' + (col || 'var(--bad)') + '" stroke-width="3" stroke-linecap="round"/>'; }
  function pill(x, y, w, txt, col, soft, cls) {
    return '<g class="' + (cls || '') + '"><rect x="' + (x - w / 2) + '" y="' + (y - 12) + '" width="' + w + '" height="24" rx="12" fill="' + soft + '" stroke="' + col + '" stroke-width="1.8"/>' +
      T(x, y + 5, txt, { s: 12, f: col, w: 700 }) + '</g>';
  }
  function legend(x, y, w, lines, fs) {
    var lh = fs ? fs + 7 : 19;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (lines.length * lh + 12) + '" rx="8" fill="var(--paper)" stroke="var(--line)" stroke-width="1.5"/>' +
      lines.map(function (l, k) { return T(x + 10, y + 21 + (fs ? fs - 12 : 0) + k * lh, l, { a: 'start', s: fs || 12 }); }).join('');
  }

  /* =====================================================================
     1. 자료구조 분류 — 접시(스택) / 은행 줄(큐)
     ===================================================================== */
  function stackScene(stage) {
    var mk = marker('var(--accent)');
    // 폰: 폭 380, 접시를 왼쪽·'맨 위' 화살표를 오른쪽에서, 정리 상자는 아래로 (글자 15~16)
    var ph = isPH(), cx = ph ? 150 : 260;
    stage.innerHTML = svg(ph ? 316 : 230, mk.def +
      '<rect x="' + (cx - 90) + '" y="196" width="180" height="10" rx="4" fill="var(--muted)"/>' +
      '<rect x="' + (cx - 5) + '" y="206" width="10" height="18" rx="2" fill="var(--muted)"/>' +
      ['A', 'B', 'C'].map(function (p, k) {
        return '<g class="s2-m s2-pl" data-k="' + k + '"><rect x="' + (cx - 60) + '" y="0" width="120" height="22" rx="11" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' +
          '<ellipse cx="' + cx + '" cy="11" rx="34" ry="5" fill="none" stroke="var(--accent)" stroke-width="1.2" opacity=".5"/>' +
          T(cx, ph ? 17 : 16, p, { f: 'var(--accent)', w: 700, s: ph ? 16 : 14 }) + '</g>';
      }).join('') +
      (ph ? '<g class="s2-m s2-top"><line x1="286" y1="0" x2="218" y2="0" stroke="var(--accent)" stroke-width="2" marker-end="url(#' + mk.id + ')"/>' +
          T(290, 5, '맨 위(Top)', { a: 'start', s: 15, f: 'var(--accent)', w: 700 }) + '</g>' +
          T(310, 28, '꺼낸 접시 (Pop)', { s: 15, f: 'var(--muted)', c: 's2-f s2-poplb' }) +
          '<g class="s2-f s2-map">' + legend(60, 234, 260, ['올리기 = Push', '꺼내기 = Pop', '나중 것 먼저 = LIFO'], 15) + '</g>'
        : '<g class="s2-m s2-top"><line x1="120" y1="0" x2="192" y2="0" stroke="var(--accent)" stroke-width="2" marker-end="url(#' + mk.id + ')"/>' +
          T(116, 5, '맨 위(Top)', { a: 'end', s: 13, f: 'var(--accent)', w: 700 }) + '</g>' +
          T(430, 28, '꺼낸 접시 (Pop)', { s: 12, f: 'var(--muted)', c: 's2-f s2-poplb' }) +
          '<g class="s2-f s2-map">' + legend(362, 120, 150, ['올리기 = Push', '꺼내기 = Pop', '나중 것 먼저 = LIFO']) + '</g>'), ph ? 380 : 520);
    var pl = q(stage, '.s2-pl'), top = one(stage, '.s2-top'), poplb = one(stage, '.s2-poplb'), map = one(stage, '.s2-map');
    var S = [
      [0, 0, '빈 받침대입니다. 접시를 한 장씩 쌓아 보겠습니다.'],
      [1, 0, '접시 A 를 올립니다. 쌓기 = <b>Push</b>.'],
      [2, 0, '접시 B 를 A 위에 올립니다.'],
      [3, 0, '접시 C 를 맨 위에 올립니다. 지금 꺼낼 수 있는 건 맨 위 C 뿐입니다.'],
      [3, 1, '꺼낼 때는 맨 위 C 부터 (<b>Pop</b>). 나중에 넣은 것이 먼저 나옵니다 = <b>LIFO</b>.'],
      [3, 1, '접시 = 데이터, 맨 위 = <b>Top</b>, 올리기 = Push, 꺼내기 = Pop. 재귀 호출·후위 표기 계산·DFS 가 이 방식입니다.']
    ];
    return { n: S.length, draw: function (i) {
      var cnt = S[i][0], popped = S[i][1];
      pl.forEach(function (e, k) {
        var on = k < cnt;
        show(e, on);
        if (popped && k === cnt - 1) mv(e, ph ? 160 : 170, 40);
        else mv(e, 0, on ? 170 - k * 26 : 20);
      });
      var t = cnt - 1 - popped;
      show(top, t >= 0);
      mv(top, 0, t >= 0 ? 170 - t * 26 + 11 : 150);
      show(poplb, popped); show(map, i === S.length - 1);
      return S[i][2];
    } };
  }
  function queueScene(stage) {
    var who = [['A', 'var(--c2)'], ['B', 'var(--ok)'], ['C', 'var(--c4)'], ['D', 'var(--accent)']];
    // 폰: 폭 380, 줄 간격 64, 정리 상자는 창구 오른쪽 위 (글자 15)
    var ph = isPH(), f = ph ? 15 : 12, W = ph ? 380 : 520, x0 = ph ? 130 : 150;
    stage.innerHTML = svg(ph ? 234 : 230,
      '<line x1="10" y1="200" x2="' + (W - 5) + '" y2="200" stroke="var(--line)" stroke-width="2"/>' +
      '<rect x="24" y="38" width="64" height="24" rx="6" fill="var(--c2)"/>' + T(56, ph ? 56 : 55, '창구', { s: ph ? 15 : 13, f: 'var(--on-c)', w: 700 }) +
      man(56, 124, 'var(--muted)') +
      '<rect x="18" y="120" width="78" height="80" rx="6" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>' +
      who.map(function (w) {
        return '<g class="s2-m s2-q">' + man(0, 200, w[1]) + T(0, ph ? 195 : 194, w[0], { s: ph ? 15 : 13, f: 'var(--on-c)', w: 700 }) + '</g>';
      }).join('') +
      T(x0, ph ? 224 : 220, '앞(Front)', { s: f, f: 'var(--c2)', w: 700, c: 's2-f s2-front' }) +
      '<g class="s2-m s2-rear">' + T(0, 140, '뒤(Rear)', { s: f, f: 'var(--accent)', w: 700 }) + '<path d="M0 145v8" stroke="var(--accent)" stroke-width="2"/></g>' +
      '<g class="s2-f s2-map">' + (ph ? legend(108, 10, 262, ['먼저 온 손님 먼저 = FIFO', '나가는 끝 = Front', '들어오는 끝 = Rear'], 15)
        : legend(350, 18, 162, ['먼저 온 손님 먼저 = FIFO', '나가는 끝 = Front', '들어오는 끝 = Rear'])) + '</g>', W);
    var ps = q(stage, '.s2-q'), rear = one(stage, '.s2-rear'), front = one(stage, '.s2-front'), map = one(stage, '.s2-map');
    var P = [ // -1 = 아직 안 옴, 'o' = 업무 마치고 나감
      [-1, 0, 0, 0, 'o', 'o', 'o'],
      [-1, -1, 1, 1, 0, 0, 0],
      [-1, -1, -1, 2, 1, 1, 1],
      [-1, -1, -1, -1, -1, 2, 2]
    ];
    var C = ['은행 창구에 손님이 줄을 섭니다. 새로 온 사람은 줄의 <b>뒤(Rear)</b>에 섭니다.',
      '손님 A 가 와서 첫 자리에 섭니다.',
      'B 는 A 뒤에 섭니다 (뒤에 삽입).',
      'C 도 맨 뒤에 섭니다.',
      '맨 앞 A 가 업무를 마치고 나갑니다 (<b>앞(Front)에서 삭제</b>). B·C 는 한 칸씩 앞으로.',
      '새 손님 D 는 다시 맨 뒤에 섭니다.',
      '먼저 온 A 가 먼저 나감 = <b>FIFO</b>. 나가는 끝 = Front, 들어오는 끝 = Rear. 작업 스케줄링·BFS 가 이 방식입니다.'];
    function sx(s) { return ph ? 130 + s * 64 : 150 + s * 72; }
    return { n: C.length, draw: function (i) {
      var last = -1;
      ps.forEach(function (e, k) {
        var s = P[k][i];
        if (s === 'o') { show(e, false); mv(e, 60, 0); }
        else if (s < 0) { show(e, false); mv(e, ph ? 420 : 560, 0); }
        else { show(e, true); mv(e, sx(s), 0); if (s > last) last = s; }
      });
      show(rear, last >= 0); mv(rear, sx(Math.max(last, 0)), 0);
      show(front, last >= 0); show(map, i === C.length - 1);
      return C[i];
    } };
  }
  reg('자료구조 분류', {
    title: '접시 쌓기 = 스택, 은행 줄 = 큐', speed: 1700,
    modes: [['a', '접시 (스택)'], ['b', '은행 줄 (큐)']],
    init: function (stage, mode) { return mode === 'b' ? queueScene(stage) : stackScene(stage); }
  });

  /* =====================================================================
     2. 트리 · 그래프 — 회사 조직도
     ===================================================================== */
  reg('트리 · 그래프', {
    title: '회사 조직도 = 트리', speed: 1900,
    init: function (stage) {
      var ph = isPH(); // 폰: 글자 16, 차수 동그라미 크게
      function z(n) { return ph ? 16 : n; }
      var N = { A: [260, 38, '사장'], B: [150, 108, '부장'], C: [370, 108, '부장'], D: [90, 180, '사원'], E: [210, 180, '사원'], F: [430, 180, '사원'], G: [310, 180, ''] };
      var E = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'F']];
      function node(k) {
        var n = N[k], x = n[0], y = n[1];
        if (k === 'G') return '<g class="s2-f s2-ghost"><rect x="' + (x - 42) + '" y="' + (y - 17) + '" width="84" height="34" rx="10" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4"/>' +
          T(x, y + 5, '빈자리', { s: z(12), f: 'var(--muted)' }) + '</g>';
        return '<g class="s2-node s2-c" data-k="' + k + '"><rect x="' + (x - 42) + '" y="' + (y - 17) + '" width="84" height="34" rx="10"/>' +
          '<circle cx="' + (x - 27) + '" cy="' + (y - 4) + '" r="5" fill="var(--surface)" stroke="var(--c2)" stroke-width="2"/>' +
          '<rect x="' + (x - 33) + '" y="' + (y + 2) + '" width="12" height="9" rx="4" fill="var(--c2)"/>' +
          T(x + 8, y + 5, k + ' ' + n[2], { s: z(14), w: 700 }) + '</g>';
      }
      function badge(k, d) {
        var n = N[k];
        return '<g class="s2-f s2-deg"><circle cx="' + (n[0] + 40) + '" cy="' + (n[1] - 17) + '" r="' + (ph ? 13 : 10) + '" fill="var(--c4)"/>' +
          T(n[0] + 40, n[1] - (ph ? 11.5 : 12.5), d, { s: z(12), f: 'var(--on-c)', w: 700 }) + '</g>';
      }
      stage.innerHTML = svg(230,
        E.map(function (e) { var a = N[e[0]], b = N[e[1]]; return '<line x1="' + a[0] + '" y1="' + (a[1] + 17) + '" x2="' + b[0] + '" y2="' + (b[1] - 17) + '" stroke="var(--line)" stroke-width="2.5"/>'; }).join('') +
        '<line class="s2-f s2-ghost" x1="370" y1="125" x2="310" y2="163" stroke="var(--muted)" stroke-width="2" stroke-dasharray="5 4"/>' +
        ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(node).join('') +
        badge('A', 2) + badge('B', 2) + badge('C', 1) +
        '<g class="s2-f s2-lay">' + T(6, 43, '1층', { a: 'start', s: z(12), f: 'var(--muted)' }) + T(6, 113, '2층', { a: 'start', s: z(12), f: 'var(--muted)' }) + T(6, 185, '3층', { a: 'start', s: z(12), f: 'var(--muted)' }) +
        T(512, 34, '1 + 2 + 4 = 7명', { a: 'end', s: z(13), f: 'var(--c4)', w: 700 }) + T(512, 54, '= 2³ − 1', { a: 'end', s: z(13), f: 'var(--c4)', w: 700 }) + '</g>');
      var nodes = q(stage, '.s2-node'), deg = q(stage, '.s2-deg'), ghost = q(stage, '.s2-ghost'), lay = one(stage, '.s2-lay');
      var C = ['회사 조직도를 그렸습니다. 위에서 아래로 가지처럼 갈라지는 모양 = <b>트리</b>입니다.',
        '맨 위 사장 A 가 <b>루트(Root)</b>입니다. 모든 줄이 사장에서 시작합니다.',
        '직속 부하 수가 <b>차수</b>입니다. A·B 는 2, C 는 1. 가장 큰 값 2 가 트리의 차수입니다.',
        '부하가 없는 사원 D·E·F 가 <b>단말 노드(Leaf)</b>입니다.',
        '3층(깊이 3)짜리 이진 트리는 빈자리까지 다 채워도 최대 <b>2³ − 1 = 7</b>명입니다.',
        '사장 = 루트, 부하 수 = 차수, 부하 없는 사원 = 단말 노드, 층 = 깊이입니다.'];
      return { n: C.length, draw: function (i) {
        nodes.forEach(function (e) {
          var k = e.getAttribute('data-k');
          tg(e, 'root', k === 'A' && (i === 1 || i === 5));
          tg(e, 'leaf', 'DEF'.indexOf(k) >= 0 && (i === 3 || i === 5));
        });
        deg.forEach(function (e) { show(e, i === 2 || i === 5); });
        ghost.forEach(function (e) { show(e, i === 4); });
        show(lay, i === 4 || i === 5);
        return C[i];
      } };
    }
  });

  /* =====================================================================
     3. 수식 표기법 변환 — 계산기 버튼 순서
     ===================================================================== */
  reg('수식 표기법 변환', {
    title: '계산기 버튼 순서로 보는 후위 표기', speed: 1800,
    init: function (stage) {
      function cap(x, y, t, op, w, h, cls) {
        w = w || 26; h = h || 24;
        return '<g class="' + (cls || '') + '"><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="6" fill="' + (op ? 'var(--accent-soft)' : 'var(--surface)') + '" stroke="' + (op ? 'var(--accent)' : 'var(--line)') + '" stroke-width="2"/>' +
          T(x, y + 5, t, { s: h > 26 ? 17 : 14, w: 700, f: op ? 'var(--accent)' : 'var(--ink)' }) + '</g>';
      }
      var rows = [['중위', ['3', '+', '4'], 1, '연산자가 가운데 (사람이 쓰는 식)'], ['전위', ['+', '3', '4'], 0, '연산자가 앞'], ['후위', ['3', '4', '+'], 2, '숫자 둘 놓고 연산']];
      var keys = ['3', '4', '+', '2', '*'];
      var cards = ['3', '4', '7', '2', '14'];
      stage.innerHTML = svg(240,
        '<g class="s2-f s2-rows">' + rows.map(function (r, k) {
          var y = 26 + k * 32;
          return T(40, y + 5, r[0], { s: 14, w: 700, f: 'var(--c2)' }) +
            r[1].map(function (t, j) { return cap(100 + j * 32, y, t, j === r[2]); }).join('') +
            T(212, y + 5, r[3], { a: 'start', s: 13, f: 'var(--muted)' });
        }).join('') + '</g>' +
        '<line x1="10" y1="112" x2="510" y2="112" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        T(20, 138, '누르는 순서', { a: 'start', s: 12, f: 'var(--muted)' }) +
        keys.map(function (t, k) { return cap(40 + k * 46, 172, t, '+*'.indexOf(t) >= 0, 38, 34, 's2-key'); }).join('') +
        '<rect x="285" y="198" width="130" height="10" rx="4" fill="var(--muted)"/>' + T(350, 226, '쟁반 (스택)', { s: 12, f: 'var(--muted)' }) +
        cards.map(function (t) {
          return '<g class="s2-m s2-cd"><rect x="-22" y="-18" width="44" height="36" rx="8" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>' +
            T(0, 6, t, { s: 17, w: 700, f: 'var(--c2)' }) + '</g>';
        }).join('') +
        T(440, 180, '= 14', { a: 'start', s: 18, w: 700, f: 'var(--ok)', c: 's2-f s2-res' }) +
        T(440, 202, '(3+4)*2', { a: 'start', s: 13, f: 'var(--muted)', c: 's2-f s2-inf' }));
      var rowsG = one(stage, '.s2-rows'), kg = q(stage, '.s2-key'), cg = q(stage, '.s2-cd'), res = one(stage, '.s2-res'), inf = one(stage, '.s2-inf');
      var CS = [ // 카드 위치: -1 안 보임(위), 0/1 쟁반 칸, 'm' 합쳐져 사라짐
        [-1, 0, 0, 'm', 'm', 'm', 'm'],
        [-1, -1, 1, 'm', 'm', 'm', 'm'],
        [-1, -1, -1, 0, 0, 'm', 'm'],
        [-1, -1, -1, -1, 1, 'm', 'm'],
        [-1, -1, -1, -1, -1, 0, 0]
      ];
      var press = [-1, 0, 1, 2, 3, 4, -1];
      var C = ['같은 덧셈도 연산자를 어디 두느냐로 세 가지 표기가 됩니다. 가운데 = 중위, 앞 = 전위, 뒤 = 후위.',
        '후위식 <b>3 4 + 2 *</b> 를 계산기처럼 눌러 봅니다. 숫자 3 은 쟁반에 놓습니다.',
        '4 도 옆에 놓습니다.',
        '+ 를 누르면 마지막 숫자 둘(3, 4)이 합쳐져 <b>7</b> 이 됩니다. "숫자 둘 놓고 연산" 입니다.',
        '2 를 놓습니다.',
        '* 를 누르면 7 * 2 = <b>14</b>. 중위로 쓰면 (3+4)*2 입니다.',
        '연산자 가운데 = <b>중위</b>, 앞 = <b>전위</b>, 뒤 = <b>후위</b>. 쟁반에 쌓고 위의 두 개를 꺼내 계산 = 스택으로 후위식 계산.'];
      function cx(s) { return s === 0 ? 320 : 380; }
      return { n: C.length, draw: function (i) {
        tg(rowsG, 's2-dim', i > 0 && i < 6);
        kg.forEach(function (e, k) { tg(e, 'on', press[i] === k); });
        cg.forEach(function (e, k) {
          var s = CS[k][i];
          if (s === 'm') { show(e, false); mv(e, 350, 180, 0.6); }
          else if (s < 0) { show(e, false); mv(e, k === 1 || k === 3 ? 380 : 320, 130); }
          else { show(e, true); mv(e, cx(s), 180); }
        });
        show(res, i >= 5); show(inf, i >= 5);
        return C[i];
      } };
    }
  });

  /* =====================================================================
     4. 정렬 · 검색 — 해싱 = 사물함
     ===================================================================== */
  reg('정렬 · 검색', {
    title: '사물함 번호 계산 = 해싱', speed: 2000,
    init: function (stage) {
      // 폰: 폭 380, 계산기를 위·사물함 7칸을 아래 전체 폭으로, 글자 14~17
      var ph = isPH();
      var G = ph ? { W: 380, H: 318, l0: 15, ls: 50, lw: 46, ly: 140, cal: [170, 26, 200, 88], calT: [270, 50, 72, 102], keyLb: [70, 30], col: 132, syn: 284, map: [286, 308], ty: 235,
          f: { s: 15, m: 14, d: 18, n: 15, k: 15, lb: 14 }, W0: [[30, 68], [70, 68], [110, 68]] }
        : { W: 520, H: 230, l0: 250, ls: 36, lw: 34, ly: 60, cal: [110, 82, 112, 76], calT: [166, 102, 120, 146], keyLb: [40, 50], col: 50, syn: 200, map: [200, 220], ty: 155,
          f: { s: 12, m: 12, d: 14, n: 13, k: 13, lb: 12 }, W0: [[45, 80], [45, 120], [45, 160]] };
      function lx(k) { return G.l0 + k * G.ls + G.lw / 2; }
      var lockers = '';
      for (var k = 0; k < 7; k++) {
        lockers += '<g class="s2-lk s2-c" data-k="' + k + '"><rect class="door" x="' + (G.l0 + k * G.ls) + '" y="' + G.ly + '" width="' + G.lw + '" height="120" rx="4"/>' +
          T(lx(k), G.ly + 18, k, { s: G.f.n, f: 'var(--muted)', w: 700 }) +
          '<rect x="' + (lx(k) + 9) + '" y="' + (G.ly + 30) + '" width="4" height="12" rx="2" fill="var(--line)"/></g>';
      }
      var keys = [15, 23, 8];
      stage.innerHTML = svg(G.H,
        T(G.keyLb[0], G.keyLb[1], '열쇠 번호', { s: G.f.lb, f: 'var(--muted)' }) +
        '<rect x="' + G.cal[0] + '" y="' + G.cal[1] + '" width="' + G.cal[2] + '" height="' + G.cal[3] + '" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/>' +
        T(G.calT[0], G.calT[1], '번호 계산기', { s: ph ? 15 : 13, f: 'var(--c4)', w: 700 }) +
        T(G.calT[0], G.calT[2], '÷ 7 의 나머지', { s: G.f.m, f: 'var(--c4)' }) +
        T(G.calT[0], G.calT[3], '', { s: G.f.d, w: 700, c: 's2-disp' }) +
        '<g class="s2-lks">' + lockers + '</g>' +
        T(lx(1), G.col, '충돌!', { s: ph ? 15 : 13, w: 700, f: 'var(--bad)', c: 's2-f s2-col' }) +
        T(ph ? 98 : 303, G.syn, '15 · 8 = 동의어', { s: G.f.s, w: 700, f: 'var(--bad)', c: 's2-f s2-syn' }) +
        keys.map(function (n) {
          return '<g class="s2-m s2-tag"><circle r="' + (ph ? 17 : 15) + '" fill="var(--c2)"/>' + T(0, ph ? 5.5 : 5, n, { s: G.f.k, f: 'var(--on-c)', w: 700 }) + '</g>';
        }).join('') +
        '<g class="s2-f s2-map">' + T(10, G.map[0], '열쇠 번호 = 키 · 계산기 = 해싱 함수', { a: 'start', s: G.f.s }) + T(10, G.map[1], '칸 = 주소 · 같은 칸 = 충돌', { a: 'start', s: G.f.s }) + '</g>', G.W);
      var tags = q(stage, '.s2-tag'), disp = one(stage, '.s2-disp'), l1 = one(stage, '.s2-lk[data-k="1"]');
      var col = one(stage, '.s2-col'), syn = one(stage, '.s2-syn'), map = one(stage, '.s2-map');
      var W = G.W0;
      var POS = [ // null = 대기, [칸, 높이]
        [null, [1, 0], [1, 0], [1, 0], [1, 0], [1, 0], [1, 0]],
        [null, null, [2, 0], [2, 0], [2, 0], [2, 0], [2, 0]],
        [null, null, null, [1, 1], [2, 1], [3, 0], [3, 0]]
      ];
      var D = ['', '15 → 1번', '23 → 2번', '8 → 1번', '1+1 = 2번?', '2+1 = 3번', ''];
      var C = ['사물함 7칸과 번호 계산기가 있습니다. 열쇠 번호를 넣으면 몇 번 칸인지 바로 알려 줍니다.',
        '15 를 7 로 나눈 나머지 1 → <b>1번 칸</b>. 찾을 때도 계산 한 번이면 칸이 나옵니다.',
        '23 → 나머지 2 → 2번 칸에 넣습니다.',
        '8 → 나머지 1 → 이미 15 가 있는 1번 칸! 이것이 <b>충돌(Collision)</b>, 같은 칸에 온 15·8 이 <b>동의어(Synonym)</b>입니다.',
        '충돌 해결 <b>선형 탐사</b>: 바로 다음 칸(2번)을 봅니다. 그런데 2번에도 23 이 있습니다.',
        '그다음 칸 3번이 비었습니다 → 8 은 <b>3번 칸</b>에 넣습니다. 찾을 때도 1 → 2 → 3 순서로 봅니다.',
        '열쇠 번호 = 키, 계산기 = <b>해싱 함수</b> (나눈 나머지 = 제산법), 칸 = 주소. 칸이 넘치면 <b>오버플로</b>입니다.'];
      return { n: C.length, draw: function (i) {
        tags.forEach(function (e, k) {
          var p = POS[k][i];
          if (!p) mv(e, W[k][0], W[k][1]);
          else mv(e, lx(p[0]), G.ty - p[1] * 36);
        });
        disp.textContent = D[i];
        tg(l1, 'bad', i === 3); tg(one(stage, '.s2-lk[data-k="2"]'), 'bad', i === 4);
        if (i === 3) replay(l1, 's2-shake'); else l1.classList.remove('s2-shake');
        show(col, i === 3); show(syn, i === 3); show(map, i === 6);
        return C[i];
      } };
    }
  });

  /* =====================================================================
     5. 알고리즘 · 복잡도 — Big-O 레이스 / McCabe 산책로
     ===================================================================== */
  function raceScene(stage) {
    var F = [
      ['O(1)', 'var(--ok)', function () { return 1; }],
      ['O(log n)', 'var(--c2)', function (n) { return Math.log(n) / Math.LN2; }],
      ['O(n)', 'var(--accent)', function (n) { return n; }],
      ['O(n log n)', 'var(--c4)', function (n) { return n * Math.log(n) / Math.LN2; }],
      ['O(n²)', 'var(--bad)', function (n) { return n * n; }],
      ['O(2ⁿ)', 'var(--ink)', function (n) { return Math.pow(2, n); }]
    ];
    var CAP = 32, NS = [1, 4, 8, 16, 16], PTS = 24;
    function X(n) { return 50 + n * 20; }
    function Y(v) { return 215 - Math.min(v, CAP) * (185 / CAP); }
    function capN(f, nmax) {
      if (f(nmax) <= CAP) return nmax;
      var lo = 1, hi = nmax;
      for (var k = 0; k < 40; k++) { var m = (lo + hi) / 2; if (f(m) > CAP) hi = m; else lo = m; }
      return lo;
    }
    function pathD(f, nmax) {
      var ne = capN(f, nmax), d = '';
      for (var k = 0; k < PTS; k++) {
        var n = 1 + (ne - 1) * k / (PTS - 1);
        d += (k ? 'L' : 'M') + X(n).toFixed(1) + ' ' + Y(f(n)).toFixed(1);
      }
      return d;
    }
    function fmt(v) { v = Math.round(v); return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
    var ph = isPH(), fa = ph ? 17 : 12; // 폰: 축 이름 글자 17
    var grid = '';
    [4, 8, 12, 16].forEach(function (n) { grid += '<line x1="' + X(n) + '" y1="30" x2="' + X(n) + '" y2="215" stroke="var(--line)" stroke-width="1" opacity=".6"/>' + T(X(n), 231, n, { s: 12, f: 'var(--muted)' }); });
    stage.innerHTML = svg(ph ? 262 : 250,
      grid +
      '<line x1="50" y1="30" x2="50" y2="215" stroke="var(--muted)" stroke-width="2"/><line x1="50" y1="215" x2="375" y2="215" stroke="var(--muted)" stroke-width="2"/>' +
      T(56, ph ? 20 : 22, '해야 할 일의 양 ↑', { a: 'start', s: fa, f: 'var(--muted)' }) + T(210, ph ? 250 : 246, '입력 개수 n →', { s: fa, f: 'var(--muted)' }) +
      '<line x1="50" y1="30" x2="375" y2="30" stroke="var(--bad)" stroke-width="1.5" stroke-dasharray="4 4" opacity=".6"/>' +
      '<g class="s2-m s2-nl"><line x1="0" y1="30" x2="0" y2="215" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="3 4"/></g>' +
      T(300, 48, '', { s: 14, w: 700, f: 'var(--accent)', c: 's2-ntx' }) +
      F.map(function (f) { return '<path class="s2-d s2-cv" fill="none" stroke="' + f[1] + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'; }).join('') +
      F.map(function (f) { return '<g class="s2-m s2-run"><circle r="6" fill="' + f[1] + '" stroke="var(--surface)" stroke-width="2"/></g>'; }).join('') +
      F.map(function (f, r) {
        var y = 40 + r * 28;
        return '<line x1="392" y1="' + (y - 4) + '" x2="410" y2="' + (y - 4) + '" stroke="' + f[1] + '" stroke-width="4" stroke-linecap="round"/>' +
          T(416, y, f[0], { a: 'start', s: 12, w: 700 }) + T(515, y, '', { a: 'end', s: 12, f: 'var(--muted)', w: 700, c: 's2-val' });
      }).join('') +
      T(452, 214, '낮을수록 빠름', { s: 12, f: 'var(--ok)', w: 700, c: 's2-f s2-best' }));
    var cv = q(stage, '.s2-cv'), run = q(stage, '.s2-run'), val = q(stage, '.s2-val'), nl = one(stage, '.s2-nl'), ntx = one(stage, '.s2-ntx'), best = one(stage, '.s2-best');
    var C = ['입력 개수 n 이 1 일 때는 모두 비슷하게 출발합니다. 선이 높을수록 일이 많아 느립니다.',
      'n = 4. 벌써 O(2ⁿ) 와 O(n²) 이 위로 치솟습니다.',
      'n = 8. O(2ⁿ)·O(n²) 은 그래프 밖으로 나갔습니다. O(1) 은 그대로 바닥입니다.',
      'n = 16. O(n log n) 도 밖으로 나갑니다. O(log n) 은 겨우 4 입니다.',
      '바닥에 붙은 선일수록 빠릅니다: <b>O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ)</b>. 이진 검색 = O(log n), 퀵 정렬 평균 = O(n log n).'];
    return { n: C.length, draw: function (i) {
      var n = NS[i];
      F.forEach(function (f, k) {
        var d = pathD(f[2], n);
        cv[k].setAttribute('d', d); cv[k].style.d = 'path("' + d + '")';
        var ne = capN(f[2], n);
        mv(run[k], X(ne), Y(f[2](ne)));
        val[k].textContent = fmt(f[2](n));
      });
      mv(nl, X(n), 0);
      ntx.textContent = 'n = ' + n;
      show(best, i === C.length - 1);
      return C[i];
    } };
  }
  function mccabeScene(stage) {
    var mk = marker('var(--muted)');
    var V = { 1: [230, 30], 2: [165, 85], 3: [295, 85], 4: [230, 140], 5: [345, 140], 6: [230, 210] };
    function seg(a, b) {
      var p = V[a], r = V[b], dx = r[0] - p[0], dy = r[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), o = 15;
      return 'M' + (p[0] + dx / L * o).toFixed(1) + ' ' + (p[1] + dy / L * o).toFixed(1) + 'L' + (r[0] - dx / L * o).toFixed(1) + ' ' + (r[1] - dy / L * o).toFixed(1);
    }
    var edges = [seg(1, 2), seg(1, 3), seg(2, 4), seg(3, 4), 'M243 132Q288 104 332 132', 'M332 148Q288 176 243 148', seg(4, 6)];
    stage.innerHTML = svg(240, mk.def +
      '<path class="s2-f s2-lake" d="M230 30L165 85L230 140L295 85Z" fill="var(--c2-soft)"/>' +
      '<path class="s2-f s2-lake" d="M230 140Q288 98 345 140Q288 182 230 140Z" fill="var(--c2-soft)"/>' +
      '<g class="s2-f s2-lake">' + T(230, 90, '호수 1', { s: isPH() ? 16 : 12, f: 'var(--c2)', w: 700 }) + T(288, isPH() ? 146 : 145, '호수 2', { s: isPH() ? 16 : 12, f: 'var(--c2)', w: 700 }) + '</g>' +
      edges.map(function (d) { return '<path class="s2-edge s2-c" d="' + d + '" marker-end="url(#' + mk.id + ')"/>'; }).join('') +
      [1, 2, 3, 4, 5, 6].map(function (k) {
        return '<g class="s2-gn s2-c" data-k="' + k + '"><circle cx="' + V[k][0] + '" cy="' + V[k][1] + '" r="14"/>' + T(V[k][0], V[k][1] + 5, k, { s: 13, w: 700 }) + '</g>';
      }).join('') +
      T(120, 34, '시작', { s: 12, f: 'var(--muted)' }) + T(120, 214, '끝', { s: 12, f: 'var(--muted)' }) +
      T(208, 166, '갈림길', { a: 'end', s: 12, f: 'var(--bad)', c: 's2-f s2-decl' }) + T(252, 24, '갈림길', { a: 'start', s: 12, f: 'var(--bad)', c: 's2-f s2-decl' }) +
      ['길(간선) E = 7', '쉼터(노드) N = 6', 'V(G) = 7 − 6 + 2 = 3', '호수 2 + 1 = 3', '갈림길 2 + 1 = 3'].map(function (t, k) {
        return T(385, 50 + k * 30, t, { a: 'start', s: 13, w: k === 2 ? 700 : 400, f: k === 2 ? 'var(--accent)' : 'var(--ink)', c: 's2-f s2-pn' });
      }).join(''));
    var ed = q(stage, '.s2-edge'), gn = q(stage, '.s2-gn'), lake = q(stage, '.s2-lake'), pn = q(stage, '.s2-pn'), decl = q(stage, '.s2-decl');
    var C = ['공원 산책로 지도입니다. 동그라미 = 쉼터, 선 = 길. 갈림길이 많을수록 길이 복잡합니다.',
      '길(간선)을 세면 <b>E = 7</b>, 쉼터(노드)를 세면 <b>N = 6</b> 입니다.',
      '<b>V(G) = E − N + 2</b> = 7 − 6 + 2 = <b>3</b>.',
      '다른 방법: 길로 둘러싸인 호수 2개 + 1 = 3. 갈림길(조건 분기) 2개 + 1 = 3. 모두 같습니다.',
      '쉼터 = 노드, 길 = 간선, 호수 = 닫힌 영역. 이 값이 <b>McCabe 순환 복잡도</b>이며 클수록 복잡한 코드입니다.'];
    var vis = [0, 2, 3, 5, 5];
    return { n: C.length, draw: function (i) {
      ed.forEach(function (e) { tg(e, 'on', i === 1); });
      gn.forEach(function (e) { var k = +e.getAttribute('data-k'); tg(e, 'on', i === 1); tg(e, 'dec', i >= 3 && (k === 1 || k === 4)); });
      lake.forEach(function (e) { show(e, i >= 3); });
      decl.forEach(function (e) { show(e, i >= 3); });
      pn.forEach(function (e, k) { show(e, k < vis[i]); });
      return C[i];
    } };
  }
  reg('알고리즘 · 복잡도', {
    title: '복잡도 레이스와 산책로 세기', speed: 1900,
    modes: [['a', 'Big-O 레이스'], ['b', 'McCabe 산책로']],
    init: function (stage, mode) { return mode === 'b' ? mccabeScene(stage) : raceScene(stage); }
  });

  /* =====================================================================
     6. 테스트 기본 원리 — 살충제 / 결함 집중 / 주문과 다른 케이크
     ===================================================================== */
  function bug(x, y, s) {
    s = s || 1;
    var legs = '';
    [-5, 0, 5].forEach(function (d) {
      legs += '<path d="M' + (x + d * s) + ' ' + (y - 5 * s) + 'l' + (-3 * s) + ' ' + (-6 * s) + 'M' + (x + d * s) + ' ' + (y + 5 * s) + 'l' + (-3 * s) + ' ' + (6 * s) + '" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round"/>';
    });
    return legs + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (11 * s) + '" ry="' + (7 * s) + '" fill="var(--c4)"/>' +
      '<circle cx="' + (x + 12 * s) + '" cy="' + y + '" r="' + (5 * s) + '" fill="var(--ink)"/>';
  }
  function pestScene(stage) {
    var B = [[150, 150], [205, 132], [255, 156], [305, 138], [355, 152], [410, 134]];
    var resist = [1, 4];
    var ph = isPH(); // 폰: 약통을 넓혀 '약 A' 글자를 17 로
    function can(lbl, col, cls) {
      return '<g class="s2-f ' + cls + '"><rect x="38" y="84" width="18" height="12" rx="3" fill="var(--muted)"/><rect x="54" y="86" width="14" height="6" rx="2" fill="var(--muted)"/>' +
        (ph ? '<rect x="22" y="95" width="50" height="62" rx="7" fill="' + col + '"/>' + T(47, 132, lbl, { s: 17, f: 'var(--on-c)', w: 700 })
          : '<rect x="30" y="95" width="34" height="62" rx="7" fill="' + col + '"/>' + T(47, 131, lbl, { s: 13, f: 'var(--on-c)', w: 700 })) + '</g>';
    }
    var mist = '';
    [[82, 90, 4], [96, 96, 5], [110, 103, 6], [96, 84, 4], [118, 92, 5], [128, 110, 6]].forEach(function (m) { mist += '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="' + m[2] + '"/>'; });
    var plants = '';
    [130, 230, 330, 430, 480].forEach(function (x) { plants += '<path d="M' + x + ' 178v-22" stroke="var(--ok)" stroke-width="2"/><ellipse cx="' + (x + 6) + '" cy="162" rx="7" ry="3.5" fill="var(--ok)"/><ellipse cx="' + (x - 6) + '" cy="168" rx="7" ry="3.5" fill="var(--ok)"/>'; });
    stage.innerHTML = svg(230,
      '<rect x="100" y="176" width="410" height="26" rx="6" fill="var(--ok-soft)"/>' + plants +
      can('약 A', 'var(--accent)', 's2-canA') + can('약 B', 'var(--c2)', 's2-canB') +
      '<g class="s2-f s2-pulse s2-mist" fill="var(--line)">' + mist + '</g>' +
      B.map(function (b, k) {
        return '<g class="s2-m s2-bug">' + bug(b[0], b[1]) +
          (resist.indexOf(k) >= 0 ? '<circle class="s2-f s2-ring" cx="' + (b[0] + 3) + '" cy="' + b[1] + '" r="20" fill="none" stroke="var(--c2)" stroke-width="2.2" stroke-dasharray="5 4"/>' : '') + '</g>';
      }).join('') +
      T(290, 104, '살아남음: 내성', { s: 12, f: 'var(--c2)', w: 700, c: 's2-f s2-rlb' }) +
      '<g class="s2-f s2-map">' + pill(47, 186, 92, '테스트 케이스', 'var(--accent)', 'var(--accent-soft)') + pill(300, 216, 60, '결함', 'var(--c4)', 'var(--c4-soft)') + '</g>');
    var bugs = q(stage, '.s2-bug'), rings = q(stage, '.s2-ring'), canA = one(stage, '.s2-canA'), canB = one(stage, '.s2-canB'), mistG = one(stage, '.s2-mist');
    var rlb = one(stage, '.s2-rlb'), map = one(stage, '.s2-map');
    var C = ['밭에 벌레(결함) 6마리가 있습니다. 살충제(테스트)를 뿌려 봅니다.',
      '약 A 를 뿌리니 4마리가 잡혔습니다.',
      '같은 약 A 를 또 뿌려도 남은 2마리는 끄떡없습니다. 같은 약에 내성이 생겼습니다.',
      '새 약 B 로 바꾸니 남은 벌레도 잡힙니다.',
      '벌레 = 결함, 약 = 테스트 케이스. 같은 테스트만 반복하면 새 결함을 못 찾음 = <b>살충제 패러독스</b> → 케이스를 주기적으로 고칩니다.'];
    return { n: C.length, draw: function (i) {
      bugs.forEach(function (e, k) {
        var r = resist.indexOf(k) >= 0, dead = (i >= 1 && !r) || i >= 3;
        show(e, !dead); mv(e, 0, dead ? 14 : 0);
      });
      rings.forEach(function (e) { show(e, i === 2); });
      show(rlb, i === 2);
      show(canA, i < 3); show(canB, i >= 3);
      show(mistG, i >= 1 && i <= 3);
      mistG.setAttribute('fill', i === 3 ? 'var(--c2-soft)' : 'var(--accent-soft)');
      show(map, i === 4);
      return C[i];
    } };
  }
  function paretoScene(stage) {
    var BX = [70, 165, 260, 355, 450], BH = [110, 140, 120, 100, 130];
    var spots = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3]];
    var bugsSvg = '';
    spots.forEach(function (s) { bugsSvg += '<g class="s2-f s2-sb">' + bug(165 - 14 + s[0] * 28, 200 - 140 + 24 + s[1] * 28, 0.65) + '</g>'; });
    bugsSvg += '<g class="s2-f s2-sb">' + bug(260, 120, 0.65) + '</g><g class="s2-f s2-sb">' + bug(450, 150, 0.65) + '</g>';
    stage.innerHTML = svg(240,
      '<line x1="10" y1="200" x2="510" y2="200" stroke="var(--line)" stroke-width="2"/>' +
      BX.map(function (x, k) {
        var h = BH[k], y = 200 - h, win = '';
        for (var r = 0; r < Math.floor((h - 20) / 28); r++) for (var c = 0; c < 2; c++) win += '<rect x="' + (x - 22 + c * 28) + '" y="' + (y + 14 + r * 28) + '" width="16" height="16" rx="2" fill="var(--c2-soft)"/>';
        return '<g class="s2-bld s2-c" data-k="' + k + '"><rect class="wall" x="' + (x - 35) + '" y="' + y + '" width="70" height="' + h + '" rx="4" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' + win + '</g>' +
          T(x, 218, '모듈 ' + (k + 1), { s: 12, f: 'var(--muted)' });
      }).join('') + bugsSvg +
      '<g class="s2-f s2-lab">' + T(165, 44, '5동 중 1동 = 20%', { s: 13, w: 700, f: 'var(--bad)' }) + T(165, 22, '벌레 10마리 중 8 = 80%', { s: 13, w: 700, f: 'var(--bad)' }) + '</g>' +
      '<g class="s2-f s2-mag"><circle cx="232" cy="130" r="26" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M251 149l18 18" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/></g>');
    var sb = q(stage, '.s2-sb'), b1 = one(stage, '.s2-bld[data-k="1"]'), lab = one(stage, '.s2-lab'), mag = one(stage, '.s2-mag');
    var C = ['아파트 5동(모듈 5개)에서 벌레(결함)를 찾아봅니다.',
      '찾아보니 10마리 중 <b>8마리</b>가 한 동에 몰려 있습니다.',
      '건물의 20%(1동)에 벌레의 80% 가 있습니다 = <b>파레토 법칙</b>.',
      '건물 = 모듈, 벌레 = 결함. 결함은 일부 모듈에 몰린다 = <b>결함 집중</b>. 그 모듈을 집중해서 테스트합니다.'];
    return { n: C.length, draw: function (i) {
      sb.forEach(function (e) { show(e, i >= 1); });
      tg(b1, 'on', i >= 2); show(lab, i >= 2); show(mag, i === 3);
      return C[i];
    } };
  }
  function cakeScene(stage) {
    stage.innerHTML = svg(230,
      man(70, 205, 'var(--c2)') + man(450, 205, 'var(--c4)') +
      '<rect x="438" y="158" width="24" height="12" rx="3" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/><circle cx="450" cy="154" r="9" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' +
      T(70, 224, '손님', { s: 12, f: 'var(--muted)' }) + T(450, 224, '제빵사', { s: 12, f: 'var(--muted)' }) +
      // 주문 말풍선
      '<g class="s2-f s2-ord"><rect x="20" y="14" width="190" height="66" rx="12" fill="var(--paper)" stroke="var(--line)" stroke-width="2"/><path d="M62 80l8 14 10-14" fill="var(--paper)" stroke="var(--line)" stroke-width="2"/>' +
      '<rect x="32" y="40" width="44" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' +
      '<circle cx="42" cy="38" r="4" fill="var(--bad)"/><circle cx="54" cy="36" r="4" fill="var(--bad)"/><circle cx="66" cy="38" r="4" fill="var(--bad)"/>' +
      T(86, 46, '딸기 케이크', { a: 'start', s: 14, w: 700 }) + T(86, 64, '주세요', { a: 'start', s: 13 }) + '</g>' +
      // 탁자와 초코 케이크
      '<rect x="190" y="178" width="160" height="8" rx="3" fill="var(--muted)"/>' +
      '<g class="s2-f s2-cake"><rect x="222" y="136" width="96" height="42" rx="6" fill="var(--c4)"/><rect x="232" y="116" width="76" height="22" rx="5" fill="var(--c4)" stroke="var(--surface)" stroke-width="2"/>' +
      '<path d="M222 150q12 8 24 0t24 0 24 0 24 0" fill="none" stroke="var(--surface)" stroke-width="2.5"/>' + T(270, 106, '초코 케이크', { s: 13, w: 700, f: 'var(--c4)' }) + '</g>' +
      // 검사표
      '<g class="s2-f s2-chk"><rect x="360" y="40" width="80" height="64" rx="6" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' +
      T(400, 60, '검사', { s: 12, f: 'var(--muted)', w: 700 }) + T(410, 88, '결함 0', { s: 13, w: 700 }) + tick(380, 83) + '</g>' +
      // 손님 반응
      '<g class="s2-f s2-no"><rect x="20" y="104" width="178" height="36" rx="10" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>' + cross(40, 122) +
      T(56, 127, '주문한 게 아니에요', { a: 'start', s: 13, w: 700, f: 'var(--bad)' }) + '</g>' +
      '<g class="s2-f s2-map">' + pill(270, 210, 150, '결함 없음 ≠ 좋은 품질', 'var(--bad)', 'var(--bad-soft)') + '</g>');
    var ord = one(stage, '.s2-ord'), cake = one(stage, '.s2-cake'), chk = one(stage, '.s2-chk'), no = one(stage, '.s2-no'), map = one(stage, '.s2-map');
    var C = ['손님이 <b>딸기 케이크</b>를 주문합니다.',
      '제빵사가 흠 하나 없는 <b>초코 케이크</b>를 만들었습니다. 검사해 보니 결함 0개.',
      '하지만 손님이 원한 건 딸기 케이크입니다. 아무리 흠이 없어도 쓸모가 없습니다.',
      '결함이 없어도 요구사항과 다르면 품질이 낮다 = <b>오류-부재의 궤변</b>. 레시피대로 잘 만들었나 = 검증(Verification), 손님이 원한 케이크인가 = 확인(Validation).'];
    return { n: C.length, draw: function (i) {
      show(ord, true); show(cake, i >= 1); show(chk, i >= 1); show(no, i >= 2); show(map, i === 3);
      return C[i];
    } };
  }
  reg('테스트 기본 원리', {
    title: '살충제 · 몰린 벌레 · 엉뚱한 케이크', speed: 2000,
    modes: [['a', '살충제 패러독스'], ['b', '결함 집중'], ['c', '오류-부재의 궤변']],
    init: function (stage, mode) { return mode === 'b' ? paretoScene(stage) : mode === 'c' ? cakeScene(stage) : pestScene(stage); }
  });

  /* =====================================================================
     7. 화이트박스 vs 블랙박스 — 투명 상자 vs 검은 상자
     ===================================================================== */
  reg('화이트박스 vs 블랙박스', {
    title: '투명 상자와 검은 상자', speed: 1900,
    init: function (stage) {
      var mk = marker('var(--muted)');
      // 폰: 글자를 17~18 로 키우고 아래 정리 줄 간격을 넓힘 (높이 240 → 264)
      var ph = isPH();
      function z(n) { return ph ? (n >= 14 ? 18 : 17) : n; }
      function gear(x, y, r, cls) {
        return '<g class="' + cls + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="var(--c2)" stroke-width="6" stroke-dasharray="4 3.4"/>' +
          '<circle cx="' + x + '" cy="' + y + '" r="' + (r - 4) + '" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="2.5" fill="var(--c2)"/></g>';
      }
      var r1 = 'M30 95H80L110 70H160L190 95H230', r2 = 'M30 95H80L110 120H160L190 95H230';
      stage.innerHTML = svg(ph ? 264 : 244, mk.def +
        T(130, 28, '투명 상자', { s: z(13), w: 700, f: 'var(--c2)' }) + T(375, 28, '속이 안 보이는 상자', { s: z(13), w: 700 }) +
        '<rect x="30" y="40" width="200" height="110" rx="12" fill="var(--c2-soft)" fill-opacity=".55" stroke="var(--c2)" stroke-width="2.5"/>' +
        gear(135, 50, 10, 's2-gr') + gear(205, 128, 9, 's2-gr') +
        '<path d="' + r1 + '" fill="none" stroke="var(--line)" stroke-width="3"/><path d="' + r2 + '" fill="none" stroke="var(--line)" stroke-width="3"/>' +
        '<path class="s2-draw s2-r" pathLength="1" d="' + r1 + '" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path class="s2-draw s2-r" pathLength="1" d="' + r2 + '" fill="none" stroke="var(--ok)" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M80 84L91 95L80 106L69 95Z" fill="var(--surface)" stroke="var(--c2)" stroke-width="2"/>' +
        '<g class="s2-f s2-mag"><circle cx="186" cy="62" r="17" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M198 74l14 14" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/></g>' +
        '<rect x="300" y="40" width="150" height="110" rx="12" fill="var(--ink)"/>' + T(375, 110, '?', { s: 44, w: 700, f: 'var(--surface)' }) +
        '<line x1="276" y1="95" x2="298" y2="95" stroke="var(--muted)" stroke-width="2" marker-end="url(#' + mk.id + ')"/>' +
        '<line x1="452" y1="95" x2="466" y2="95" stroke="var(--muted)" stroke-width="2" marker-end="url(#' + mk.id + ')"/>' +
        '<g class="s2-m s2-in"><circle cx="262" cy="95" r="13" fill="var(--c4)"/>' + T(262, 100, '2', { s: z(13), w: 700, f: 'var(--on-c)' }) + '</g>' +
        '<g class="s2-f s2-out"><circle cx="483" cy="95" r="13" fill="var(--c4)"/>' + T(483, 100, '4', { s: z(13), w: 700, f: 'var(--on-c)' }) + '</g>' +
        T(262, 124, '넣은 값', { s: z(12), f: 'var(--muted)' }) + T(483, 124, '나온 값', { s: z(12), f: 'var(--muted)', c: 's2-f s2-out' }) +
        '<g class="s2-f s2-spec"><rect x="456" y="134" width="58" height="46" rx="5" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' +
        T(485, 152, '설명서', { s: z(12), w: 700, f: 'var(--muted)' }) + T(485, 171, '2 → 4', { s: z(13), w: 700 }) + '</g>' +
        '<g class="s2-f s2-ok">' + tick(490, 66, 'var(--ok)', 3.5) + '</g>' +
        '<g class="s2-f s2-map">' + T(130, ph ? 184 : 182, '화이트박스 (구조)', { s: z(14), w: 700, f: 'var(--c2)' }) + T(130, ph ? 208 : 202, '기초 경로 · 조건 · 루프 검사', { s: z(12) }) + T(130, ph ? 232 : 220, '커버리지', { s: z(12) }) +
        T(375, ph ? 208 : 202, '블랙박스 (명세)', { s: z(14), w: 700 }) + T(375, ph ? 232 : 220, '동치 분할 · 경계값 분석', { s: z(12) }) + T(375, ph ? 256 : 237, '원인-효과 그래프 · 오류 예측', { s: z(12), f: 'var(--muted)' }) + '</g>');
      var gr = q(stage, '.s2-gr'), rr = q(stage, '.s2-r'), mag = one(stage, '.s2-mag'), inb = one(stage, '.s2-in'), outs = q(stage, '.s2-out');
      var spec = one(stage, '.s2-spec'), ok = one(stage, '.s2-ok'), map = one(stage, '.s2-map');
      var C = ['왼쪽은 속이 다 보이는 <b>투명 상자</b>, 오른쪽은 속을 볼 수 없는 상자입니다.',
        '투명 상자는 돋보기로 안의 길을 보며 갈래마다 한 번씩 지나가 봅니다 = <b>화이트박스</b>.',
        '속이 안 보이는 상자는 값을 넣고 나온 값만 봅니다.',
        '나온 값이 설명서(명세)의 기대 결과와 같은지 비교합니다 = <b>블랙박스</b>.',
        '투명 상자 = 화이트박스(구조): 기초 경로·조건·루프 검사. 속이 안 보이는 상자 = 블랙박스(명세): 동치 분할·경계값 분석.'];
      return { n: C.length, draw: function (i) {
        gr.forEach(function (e) { tg(e, 's2-spin', i === 1); });
        rr.forEach(function (e, k) { tg(e, 'on', i === 1 || i === 4); e.style.transitionDelay = (i === 1 && k === 1) ? '.8s' : '0s'; });
        show(mag, i === 1 || i === 4);
        show(inb, i < 2); mv(inb, i < 2 ? 0 : 60, 0);
        outs.forEach(function (e) { show(e, i >= 2); });
        show(spec, i >= 3); show(ok, i >= 3); show(map, i === 4);
        return C[i];
      } };
    }
  });

  /* =====================================================================
     8. 테스트 레벨 · 통합 테스트 — V 모델 집 짓기 / 알파 vs 베타
     ===================================================================== */
  function vScene(stage) {
    var mk = marker('var(--muted)');
    // 폰: 폭 380, V 를 좁게(상자 128 폭, 위아래 간격 56), 글자 14~15, 세로 글자 '만들기·검사' 15
    var ph = isPH();
    var L = [[80, 40, '요구분석', '집주인 바람'], [122, 92, '분석', '집 기능 정리'], [165, 144, '설계', '방 배치도'], [205, 196, '구현', '벽돌 쌓기']];
    var R = [[440, 40, '인수 테스트', '입주 확인'], [398, 92, '시스템 테스트', '집 전체 점검'], [355, 144, '통합 테스트', '방 연결 점검'], [315, 196, '단위 테스트', '벽돌 검사']];
    var G = { W: 520, H: 250, bw: 100, bh: 42, f1: 13, f2: 12, fv: 12, la: [22, 14], ra: [498, 506], ay: [30, 212], vy: 125, oy: 242 };
    if (ph) {
      L.forEach(function (b, k) { b[0] = 94 + k * 10; b[1] = 44 + k * 56; });
      R.forEach(function (b, k) { b[0] = 286 - k * 10; b[1] = 44 + k * 56; });
      G = { W: 380, H: 282, bw: 128, bh: 46, f1: 15, f2: 14, fv: 15, la: [24, 18], ra: [356, 362], ay: [22, 236], vy: 130, oy: 270 };
    }
    function box(b, side) {
      return '<g class="s2-bx s2-c" data-s="' + side + '"><rect x="' + (b[0] - G.bw / 2) + '" y="' + (b[1] - G.bh / 2) + '" width="' + G.bw + '" height="' + G.bh + '" rx="9"/>' +
        T(b[0], b[1] - (ph ? 4 : 3), b[2], { s: G.f1, w: 700 }) + T(b[0], b[1] + (ph ? 16 : 14), b[3], { s: G.f2, f: 'var(--muted)' }) + '</g>';
    }
    stage.innerHTML = svg(G.H, mk.def +
      L.map(function (l, k) { return '<line class="s2-pair s2-c" x1="' + (l[0] + G.bw / 2) + '" y1="' + l[1] + '" x2="' + (R[k][0] - G.bw / 2) + '" y2="' + l[1] + '"/>'; }).join('') +
      L.map(function (b) { return box(b, 'L'); }).join('') + R.map(function (b) { return box(b, 'R'); }).join('') +
      '<line x1="' + G.la[0] + '" y1="' + G.ay[0] + '" x2="' + G.la[0] + '" y2="' + G.ay[1] + '" stroke="var(--muted)" stroke-width="2" marker-end="url(#' + mk.id + ')"/>' +
      T(G.la[1], G.vy, '만들기', { s: G.fv, f: 'var(--muted)', x: ' transform="rotate(-90 ' + G.la[1] + ' ' + G.vy + ')"' }) +
      '<line x1="' + G.ra[0] + '" y1="' + G.ay[1] + '" x2="' + G.ra[0] + '" y2="' + G.ay[0] + '" stroke="var(--muted)" stroke-width="2" marker-end="url(#' + mk.id + ')"/>' +
      T(G.ra[1], G.vy, '검사', { s: G.fv, f: 'var(--muted)', x: ' transform="rotate(90 ' + G.ra[1] + ' ' + G.vy + ')"' }) +
      T(G.W / 2, G.oy, '순서: 단위 → 통합 → 시스템 → 인수', { s: ph ? 15 : 13, w: 700, f: 'var(--accent)', c: 's2-f s2-ord' }), G.W);
    var pairs = q(stage, '.s2-pair'), lb = q(stage, '.s2-bx[data-s="L"]'), rb = q(stage, '.s2-bx[data-s="R"]'), ord = one(stage, '.s2-ord');
    var C = ['집 짓기처럼 왼쪽은 내려가며 만들고, 오른쪽은 올라가며 검사합니다 = <b>V-모델</b>.',
      '벽돌을 쌓았으면(구현) 벽돌 하나하나를 검사합니다 = <b>단위 테스트</b>.',
      '방 배치도(설계)대로 방끼리 잘 이어졌는지 봅니다 = <b>통합 테스트</b>.',
      '정리한 기능(분석)이 집 전체에서 되는지 봅니다 = <b>시스템 테스트</b>.',
      '처음 집주인의 바람(요구분석)대로인지 집주인이 확인합니다 = <b>인수 테스트</b>.',
      '테스트 순서는 아래에서 위로 <b>단위 → 통합 → 시스템 → 인수</b>. 각 테스트는 같은 높이의 개발 단계와 짝입니다.'];
    var lit = [-1, 3, 2, 1, 0, 9];
    return { n: C.length, draw: function (i) {
      [pairs, lb, rb].forEach(function (arr) { arr.forEach(function (e, k) { tg(e, 'on', lit[i] === 9 || lit[i] === k); }); });
      show(ord, i === 5);
      return C[i];
    } };
  }
  function abScene(stage) {
    var ph = isPH(); // 폰: 글자 17~18
    function z(n) { return ph ? (n >= 14 ? 18 : 17) : n; }
    stage.innerHTML = svg(235,
      '<rect x="20" y="40" width="220" height="160" rx="8" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>' + T(130, 64, '개발사 사무실', { s: z(14), w: 700, f: 'var(--c2)' }) +
      '<rect x="55" y="116" width="54" height="34" rx="4" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><rect x="78" y="150" width="8" height="14" fill="var(--ink)"/><rect x="40" y="164" width="100" height="7" rx="2" fill="var(--muted)"/>' +
      '<path d="M280 92L390 32L500 92Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2" stroke-linejoin="round"/>' +
      '<rect x="295" y="92" width="190" height="108" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/>' + T(390, 78, '사용자 집', { s: z(14), w: 700, f: 'var(--c4)' }) +
      '<rect x="325" y="116" width="54" height="34" rx="4" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><rect x="348" y="150" width="8" height="14" fill="var(--ink)"/><rect x="310" y="164" width="100" height="7" rx="2" fill="var(--muted)"/>' +
      '<line x1="10" y1="200" x2="510" y2="200" stroke="var(--line)" stroke-width="2"/>' +
      man(200, 200, 'var(--ok)') + T(200, 150, '개발자', { s: z(12), w: 700, f: 'var(--ok)' }) +
      '<g class="s2-f s2-eye"><path d="M190 168Q150 140 112 134" fill="none" stroke="var(--ok)" stroke-width="2" stroke-dasharray="4 4"/>' + T(160, 118, '지켜봄', { s: z(12), w: 700, f: 'var(--ok)' }) + '</g>' +
      '<g class="s2-m s2-ua">' + man(0, 200, 'var(--accent)') + '</g>' +
      '<g class="s2-f s2-ub">' + man(420, 200, 'var(--accent)') + '</g>' +
      '<g transform="translate(160 92)"><g class="s2-f s2-env" style="--dx:240px"><rect x="-14" y="-10" width="28" height="20" rx="3" fill="var(--surface)" stroke="var(--c4)" stroke-width="2"/><path d="M-14 -10l14 11 14-11" fill="none" stroke="var(--c4)" stroke-width="2"/></g></g>' +
      T(130, 224, '알파 테스트', { s: z(14), w: 700, f: 'var(--c2)', c: 's2-f s2-la' }) + T(390, 224, '베타 테스트', { s: z(14), w: 700, f: 'var(--c4)', c: 's2-f s2-lb' }));
    var ua = one(stage, '.s2-ua'), ub = one(stage, '.s2-ub'), eye = one(stage, '.s2-eye'), env = one(stage, '.s2-env'), la = one(stage, '.s2-la'), lbb = one(stage, '.s2-lb');
    var C = ['개발사 사무실과 사용자 집, 두 곳이 있습니다.',
      '사용자가 <b>개발사 사무실</b>에 와서 써 보고, 개발자가 옆에서 지켜봅니다 = <b>알파 테스트</b>.',
      '사용자가 <b>자기 집</b>에서 개발자 없이 써 보고, 의견을 보내 줍니다 = <b>베타 테스트</b>.',
      '알파 = 개발자 장소 + 개발자가 지켜봄. 베타 = 사용자 장소 + 개발자 없이.'];
    return { n: C.length, draw: function (i) {
      mv(ua, i === 0 ? 260 : 125, 0); tg(ua, 's2-dim', i === 2);
      show(ub, i >= 2); show(eye, i === 1 || i === 3);
      show(env, i === 2); if (i === 2) replay(env, 's2-go'); else env.classList.remove('s2-go');
      show(la, i === 1 || i === 3); show(lbb, i >= 2);
      return C[i];
    } };
  }
  reg('테스트 레벨 · 통합 테스트', {
    title: '집 짓기 V-모델과 알파·베타', speed: 1900,
    modes: [['a', 'V-모델 집 짓기'], ['b', '알파 vs 베타']],
    init: function (stage, mode) { return mode === 'b' ? abScene(stage) : vScene(stage); }
  });

  /* =====================================================================
     9. 테스트 도구 · 오라클 — 정답지 네 종류
     ===================================================================== */
  reg('테스트 도구 · 오라클', {
    title: '채점 정답지 = 테스트 오라클', speed: 2100,
    init: function (stage) {
      var ans = [3, 1, 4, 2, 2, 1, 3, 4, 2, 1], key = [3, 1, 2, 2, 2, 1, 3, 1, 2, 1], prev = [3, 1, 4, 2, 2, 3, 3, 4, 2, 1];
      var sample = [0, 4, 7];
      // 폰: 폭 360, 10문제를 5문제씩 두 줄로 (칸 40, 글자 14~16)
      var ph = isPH();
      function x(k) { return ph ? 112 + (k % 5) * 52 : 113 + k * 40; }
      function y(k) { return ph && k >= 5 ? 150 : 0; }
      var h = '', bw = ph ? 40 : 34, bh = ph ? 34 : 32, fz = ph ? 16 : 14;
      for (var k = 0; k < 10; k++) {
        var o = y(k);
        h += T(x(k), 84 + o, k + 1, { s: ph ? 14 : 12, f: 'var(--muted)' }) +
          '<g class="s2-kc s2-c"><rect x="' + (x(k) - bw / 2) + '" y="' + (92 + o) + '" width="' + bw + '" height="' + bh + '" rx="6"/>' + T(x(k), (ph ? 115 : 113) + o, '', { s: fz, w: 700, c: 's2-kt' }) + '</g>' +
          '<rect x="' + (x(k) - bw / 2) + '" y="' + (142 + o) + '" width="' + bw + '" height="' + bh + '" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>' + T(x(k), (ph ? 165 : 163) + o, ans[k], { s: fz, w: 700 }) +
          T(x(k), (ph ? 206 : 208) + o, '', { s: fz, w: 700, c: 's2-mk' });
      }
      function rows(o) {
        var fs = ph ? 15 : 13;
        return T(90, 113 + o, '정답지', { a: 'end', s: fs, w: 700, f: 'var(--c2)', c: 's2-rl' }) + T(90, 163 + o, '답안', { a: 'end', s: fs, w: 700 }) + T(90, (ph ? 206 : 208) + o, '채점', { a: 'end', s: fs, w: 700, f: 'var(--muted)' });
      }
      stage.innerHTML = svg(ph ? 370 : 230,
        T(ph ? 180 : 260, 28, '', { s: ph ? 16 : 15, w: 700, f: 'var(--accent)', c: 's2-ttl' }) +
        rows(0) + (ph ? rows(150) : '') + h, ph ? 360 : 520);
      var kc = q(stage, '.s2-kc'), kt = q(stage, '.s2-kt'), mk = q(stage, '.s2-mk'), rl = q(stage, '.s2-rl'), ttl = one(stage, '.s2-ttl');
      var MODE = ['none', 'true', 'sample', 'est', 'cons', 'true'];
      var TT = ['', '참 오라클', '샘플링 오라클', '추정(휴리스틱) 오라클', '일관성 검사 오라클', '정답지 = 오라클'];
      var C = ['답안 10문제를 채점하려 합니다. 무엇을 정답지로 삼느냐가 <b>테스트 오라클</b>입니다.',
        '모든 문제의 정답이 있으면 틀린 2개(3번, 8번)를 모두 찾습니다 = <b>참 오라클</b>.',
        '정답이 3문제(1·5·8번)뿐이면 그것만 채점합니다. 3번 오답은 놓칩니다 = <b>샘플링 오라클</b>.',
        '3문제는 정답으로, 나머지는 경험으로 짐작해 채점합니다 = <b>추정(휴리스틱) 오라클</b>.',
        '정답 대신 바뀌기 전 답안과 비교해 달라진 곳(6번)을 찾습니다 = <b>일관성 검사 오라클</b>.',
        '정답지 = 오라클(기대 결과 판단 기준). 전부 = 참, 일부 = 샘플링, 일부 + 짐작 = 추정, 전후 비교 = 일관성 검사.'];
      function mark(e, t, col) { e.textContent = t; e.setAttribute('fill', col); }
      return { n: C.length, draw: function (i) {
        var m = MODE[i];
        ttl.textContent = TT[i];
        rl.forEach(function (e) { e.textContent = m === 'cons' ? '전 답안' : '정답지'; });
        kc.forEach(function (e, k) {
          var inS = sample.indexOf(k) >= 0;
          var sol = m === 'true' || ((m === 'sample' || m === 'est') && inS);
          tg(e, 'sol', sol); tg(e, 'est', m === 'est' && !inS); tg(e, 'prev', m === 'cons');
          kt[k].textContent = sol ? key[k] : m === 'est' ? '≈' : m === 'cons' ? prev[k] : '';
          kt[k].setAttribute('fill', m === 'est' && !inS ? 'var(--c4)' : 'var(--ink)');
          if (sol) mark(mk[k], ans[k] === key[k] ? 'O' : 'X', ans[k] === key[k] ? 'var(--ok)' : 'var(--bad)');
          else if (m === 'sample') mark(mk[k], '–', 'var(--muted)');
          else if (m === 'est') mark(mk[k], k === 2 ? 'X?' : 'O?', 'var(--c4)');
          else if (m === 'cons') mark(mk[k], ans[k] === prev[k] ? '=' : '다름', ans[k] === prev[k] ? 'var(--muted)' : 'var(--c4)');
          else mark(mk[k], '', 'var(--muted)');
        });
        return C[i];
      } };
    }
  });

  /* =====================================================================
     10. 형상 관리 — 문서 보관함, 체크아웃/체크인, 기준선 깃발
     ===================================================================== */
  reg('형상 관리', {
    title: '문서 보관함과 버전 깃발', speed: 2000,
    init: function (stage) {
      var mk = marker('var(--accent)'), mk2 = marker('var(--ok)');
      // 폰: 폭 380, 위원회를 보관함 아래로 내리고 글자 14
      var ph = isPH(), fs = ph ? 14 : 12;
      var G = ph ? { W: 380, H: 336, VX: [175, 255, 335], tx: 130, lx1: 372, flag: 347, flagLb: [343, 'end'], log: 136, sx: 10, dev: 300, desk: 210, devLb: 266,
        ccb: [40, 74, 108], ccbY: 300, ccbT: 23, ccbLb: [74, 326], appr: [74, 244, 92, 249, 'start'],
        co: 'M115 100Q180 100 236 140', coLb: [165, 132], ci: 'M236 150Q180 130 115 112', ciLb: [172, 160], dDesk: [256, 160], dBox: [60, 92] }
        : { W: 520, H: 240, VX: [220, 320, 420], tx: 170, lx1: 505, flag: 432, flagLb: [466, 'start'], log: 176, sx: 20, dev: 320, desk: 230, devLb: 286,
        ccb: [412, 446, 480], ccbY: 200, ccbT: 395, ccbLb: [447, 226], appr: [446, 140, 446, 122, 'middle'],
        co: 'M125 100Q190 100 246 140', coLb: [170, 128], ci: 'M246 150Q190 130 125 112', ciLb: [176, 152], dDesk: [266, 160], dBox: [70, 92] };
      var VX = G.VX, F = G.flag, A = G.appr, sx = G.sx;
      stage.innerHTML = svg(G.H, mk.def + mk2.def +
        T(G.tx, 26, '버전 기록', { a: 'start', s: fs, f: 'var(--muted)' }) +
        '<line x1="' + G.tx + '" y1="50" x2="' + G.lx1 + '" y2="50" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/>' +
        VX.map(function (x, k) { return '<g class="s2-f s2-ver"><circle cx="' + x + '" cy="50" r="' + (ph ? 15 : 13) + '" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.2"/>' + T(x, ph ? 55 : 54, 'v' + (k + 1), { s: fs, w: 700, f: 'var(--c2)' }) + '</g>'; }).join('') +
        '<g class="s2-f s2-flag"><path d="M' + F + ' 50V12" stroke="var(--ink)" stroke-width="2.2"/><path d="M' + F + ' 12L' + (F + 30) + ' 19L' + F + ' 26Z" fill="var(--bad)"/>' + T(G.flagLb[0], 24, '기준선', { a: G.flagLb[1], s: fs, w: 700, f: 'var(--bad)' }) + '</g>' +
        '<g class="s2-f s2-aud"><circle cx="' + VX[2] + '" cy="50" r="22" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M' + (VX[2] + 16) + ' 66l14 14" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/></g>' +
        '<g class="s2-f s2-log"><rect x="' + G.log + '" y="72" width="44" height="34" rx="4" fill="var(--surface)" stroke="var(--c2)" stroke-width="2"/><path d="M' + (G.log + 8) + ' 82h28M' + (G.log + 8) + ' 90h28M' + (G.log + 8) + ' 98h18" stroke="var(--c2)" stroke-width="1.6"/>' + T(G.log + 50, 94, '기록·보고', { a: 'start', s: fs, w: 700, f: 'var(--c2)' }) + '</g>' +
        // 보관함
        '<rect x="' + sx + '" y="70" width="100" height="140" rx="6" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/>' +
        '<path d="M' + sx + ' 116h100M' + sx + ' 162h100" stroke="var(--c4)" stroke-width="2"/><rect x="' + (sx + 38) + '" y="134" width="24" height="6" rx="3" fill="var(--c4)"/><rect x="' + (sx + 38) + '" y="180" width="24" height="6" rx="3" fill="var(--c4)"/>' +
        T(sx + 50, 228, '저장소', { s: ph ? 14 : 13, w: 700, f: 'var(--c4)' }) +
        // 책상과 개발자
        man(G.dev, 186, 'var(--c2)') + '<rect x="' + G.desk + '" y="182" width="112" height="8" rx="3" fill="var(--muted)"/><rect x="' + (G.desk + 8) + '" y="190" width="6" height="22" fill="var(--muted)"/><rect x="' + (G.desk + 98) + '" y="190" width="6" height="22" fill="var(--muted)"/>' +
        T(G.devLb, 228, '개발자', { s: fs, f: 'var(--muted)' }) +
        // 위원회
        man(G.ccb[0], G.ccbY, 'var(--ok)') + man(G.ccb[1], G.ccbY, 'var(--ok)') + man(G.ccb[2], G.ccbY, 'var(--ok)') +
        '<rect x="' + G.ccbT + '" y="' + (G.ccbY - 2) + '" width="104" height="8" rx="3" fill="var(--muted)"/>' + T(G.ccbLb[0], G.ccbLb[1], '변경 위원회(CCB)', { s: fs, w: 700, f: 'var(--ok)' }) +
        '<g class="s2-f s2-appr">' + tick(A[0], A[1], 'var(--ok)', 4) + T(A[2], A[3], '승인', { a: A[4], s: fs, w: 700, f: 'var(--ok)' }) + '</g>' +
        // 화살표
        '<g class="s2-f s2-co"><path d="' + G.co + '" fill="none" stroke="var(--accent)" stroke-width="2.2" marker-end="url(#' + mk.id + ')"/>' + T(G.coLb[0], G.coLb[1], '체크아웃', { s: fs, w: 700, f: 'var(--accent)' }) + '</g>' +
        '<g class="s2-f s2-ci"><path d="' + G.ci + '" fill="none" stroke="var(--ok)" stroke-width="2.2" marker-end="url(#' + mk2.id + ')"/>' + T(G.ciLb[0], G.ciLb[1], '체크인', { s: fs, w: 700, f: 'var(--ok)' }) + '</g>' +
        // 문서
        '<g class="s2-m s2-doc"><path d="M-15 -20H8L15 -13V20H-15Z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/><path d="M8 -20V-13H15" fill="none" stroke="var(--ink)" stroke-width="1.5"/>' +
        '<path d="M-9 8h18M-9 14h12" stroke="var(--line)" stroke-width="2"/>' + T(0, 0, 'v1', { s: ph ? 14 : 13, w: 700, f: 'var(--c2)', c: 's2-dv' }) + '</g>', G.W);
    var ver = q(stage, '.s2-ver'), flag = one(stage, '.s2-flag'), aud = one(stage, '.s2-aud'), log = one(stage, '.s2-log'), appr = one(stage, '.s2-appr');
      var co = one(stage, '.s2-co'), ci = one(stage, '.s2-ci'), doc = one(stage, '.s2-doc'), dv = one(stage, '.s2-dv');
      var C = ['저장소(문서 보관함)에 첫 버전 <b>v1</b> 이 들어 있습니다.',
        '개발자가 고치려고 문서를 꺼내 갑니다 = <b>체크아웃</b>.',
        '고친 뒤 다시 넣으면 새 버전 <b>v2</b> 가 기록됩니다 = <b>체크인(커밋)</b>.',
        '변경 요청은 위원회(<b>CCB</b>)가 검토·승인한 뒤 반영합니다 = <b>형상 통제</b>. 승인된 v3 에 <b>기준선</b> 깃발을 꽂습니다.',
        '기준선이 온전한지 점검 = <b>형상 감사</b>, 바뀐 내용을 적어 알림 = <b>형상 기록</b>.',
        '보관함 = 저장소, 꺼내기 = 체크아웃, 넣기 = 체크인, 위원회 = CCB, 깃발 = 기준선(Baseline). 순서: 식별 → 버전 제어 → 통제 → 감사 → 기록.'];
      var VS = [1, 1, 2, 3, 3, 3];
      return { n: C.length, draw: function (i) {
        ver.forEach(function (e, k) { show(e, k < VS[i]); });
        var atDesk = i === 1;
        mv(doc, atDesk ? G.dDesk[0] : G.dBox[0], atDesk ? G.dDesk[1] : G.dBox[1]);
        dv.textContent = 'v' + VS[i];
        show(co, i === 1); show(ci, i === 2); show(appr, i === 3 || i === 5);
        show(flag, i >= 3); show(aud, i === 4); show(log, i === 4);
        return C[i];
      } };
    }
  });

  /* =====================================================================
     11. 소프트웨어 품질 표준 — 앱 성적표
     ===================================================================== */
  reg('소프트웨어 품질 표준', {
    title: '앱 성적표 = 품질 특성', speed: 2000,
    init: function (stage) {
      var I = {
        fn: tick(0, 2, 'var(--c2)', 4),
        rel: '<path d="M0 -14L12 -9V0C12 8 6 12 0 15C-6 12 -12 8 -12 0V-9Z" fill="none" stroke="var(--c2)" stroke-width="2.5" stroke-linejoin="round"/>',
        use: '<path d="M-6 -13V9L0 3L5 13L9 11L4 1H12Z" fill="var(--c2)" stroke="var(--c2)" stroke-width="1.5" stroke-linejoin="round"/>',
        eff: '<path d="M3 -14L-8 2H0L-3 14L8 -2H0Z" fill="var(--c2)" stroke="var(--c2)" stroke-width="1.5" stroke-linejoin="round"/>',
        mnt: '<path d="M-9 10L3 -2" stroke="var(--c2)" stroke-width="5" stroke-linecap="round"/><circle cx="6" cy="-6" r="7" fill="none" stroke="var(--c2)" stroke-width="3"/>',
        port: '<rect x="-11" y="-2" width="20" height="14" rx="2" fill="none" stroke="var(--c2)" stroke-width="2.5"/><path d="M-6 -9H10M5 -14L11 -9L5 -4" fill="none" stroke="var(--c2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
        com: '<circle cx="-5" cy="0" r="9" fill="none" stroke="var(--accent)" stroke-width="2.5"/><circle cx="5" cy="0" r="9" fill="none" stroke="var(--accent)" stroke-width="2.5"/>',
        sec: '<path d="M-6 -2V-7A6 6 0 0 1 6 -7V-2" fill="none" stroke="var(--accent)" stroke-width="2.5"/><rect x="-9" y="-2" width="18" height="14" rx="3" fill="var(--accent)"/>'
      };
      var B = [['fn', '기능성', '기능 다 되나'], ['rel', '신뢰성', '안 멈추나'], ['use', '사용성', '쓰기 쉽나'], ['eff', '효율성', '빠르고 가볍나'], ['mnt', '유지보수성', '고치기 쉽나'], ['port', '이식성', '옮기기 쉽나'],
        ['com', '호환성', '함께 잘 쓰나'], ['sec', '보안성', '해킹에 안전하나']];
      // 폰: 폭 380, 한 줄에 3개씩 (3줄), 글자 15/14, 표준 문서 카드도 크게
      var ph = isPH(), fn = ph ? 15 : 13, fd = ph ? 14 : 12;
      function pos(k) {
        if (ph) return k < 6 ? [63 + (k % 3) * 127, 66 + Math.floor(k / 3) * 104] : [k === 6 ? 200 : 317, 300];
        return k < 6 ? [52 + k * 83, 66] : [k === 6 ? 205 : 315, 170];
      }
      var G = ph ? { W: 380, H: 384, ry: 252, sq: [36, 116, 308, 104], sqT: [190, 240], dw: 104, dh: 56 } : { W: 520, H: 250, ry: 134, sq: [140, 112, 240, 104], sqT: [260, 236], dw: 88, dh: 52 };
      var docs = [['9126', '품질 특성'], ['14598', '평가 절차'], ['12119', '패키지 품질']];
      stage.innerHTML = svg(G.H,
        '<g class="s2-f s2-all">' +
        T(10, 22, 'ISO/IEC 9126', { a: 'start', s: 13, w: 700, f: 'var(--c2)' }) +
        '<g class="s2-f s2-r2h">' + '<line x1="10" y1="' + G.ry + '" x2="' + (G.W - 10) + '" y2="' + G.ry + '" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 4"/>' + T(10, G.ry + 22, '+ ISO/IEC 25010', { a: 'start', s: fn, w: 700, f: 'var(--accent)' }) + T(10, G.ry + 40, '(모두 8개)', { a: 'start', s: fd, f: 'var(--muted)' }) + '</g>' +
        B.map(function (b, k) {
          var p = pos(k);
          return '<circle class="s2-f' + (k >= 6 ? ' s2-ph2' : '') + '" cx="' + p[0] + '" cy="' + p[1] + '" r="26" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 4"/>';
        }).join('') +
        B.map(function (b, k) {
          var p = pos(k), nw = k >= 6;
          return '<g class="s2-f s2-bd"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="26" fill="' + (nw ? 'var(--accent-soft)' : 'var(--c2-soft)') + '" stroke="' + (nw ? 'var(--accent)' : 'var(--c2)') + '" stroke-width="2"/>' +
            '<g transform="translate(' + p[0] + ' ' + p[1] + ')">' + I[b[0]] + '</g>' +
            T(p[0], p[1] + 44, b[1], { s: fn, w: 700 }) + T(p[0], p[1] + (ph ? 61 : 60), b[2], { s: fd, f: 'var(--muted)' }) + '</g>';
        }).join('') + '</g>' +
        '<g class="s2-f s2-sq"><rect x="' + G.sq[0] + '" y="' + G.sq[1] + '" width="' + G.sq[2] + '" height="' + G.sq[3] + '" rx="12" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2.5"/>' +
        T(G.sqT[0], G.sqT[1], 'ISO/IEC 25000 (SQuaRE)', { s: ph ? 15 : 14, w: 700, f: 'var(--c4)' }) + '</g>' +
        docs.map(function (d) {
          return '<g class="s2-m s2-doc"><rect x="' + (-G.dw / 2) + '" y="' + (-G.dh / 2) + '" width="' + G.dw + '" height="' + G.dh + '" rx="6" fill="var(--surface)" stroke="var(--c2)" stroke-width="2"/>' +
            T(0, -4, d[0], { s: ph ? 16 : 14, w: 700, f: 'var(--c2)' }) + T(0, ph ? 17 : 15, d[1], { s: ph ? 15 : 12, f: 'var(--muted)' }) + '</g>';
        }).join(''), G.W);
      var bd = q(stage, '.s2-bd'), all = one(stage, '.s2-all'), r2h = one(stage, '.s2-r2h'), sq = one(stage, '.s2-sq'), dc = q(stage, '.s2-doc');
      var C = ['좋은 앱인지 따지는 성적표 항목을 국제 표준으로 정했습니다 = <b>ISO/IEC 9126</b>.',
        '기능 다 되나(<b>기능성</b>), 안 멈추나(<b>신뢰성</b>), 쓰기 쉽나(<b>사용성</b>).',
        '빠르고 가볍나(<b>효율성</b>), 고치기 쉽나(<b>유지보수성</b>), 옮기기 쉽나(<b>이식성</b>). 여기까지 6개.',
        '새 표준 <b>ISO/IEC 25010</b> 은 <b>호환성·보안성</b> 2개를 더해 모두 8개입니다.',
        '표준은 더 있습니다. <b>14598</b> = 품질 평가 절차, <b>12119</b> = 패키지 소프트웨어 품질·테스트.',
        '<b>ISO/IEC 25000 (SQuaRE)</b> 는 9126 · 14598 · 12119 를 하나로 묶은 표준입니다.',
        '성적표 질문 = 품질 특성. 6개 = <b>9126</b>, 8개 = <b>25010</b> (호환성·보안성 추가).'];
      var VIS = [0, 3, 6, 8, 8, 8, 8];
      return { n: C.length, draw: function (i) {
        bd.forEach(function (e, k) { show(e, k < VIS[i]); });
        show(r2h, i >= 3);
        q(stage, '.s2-ph2').forEach(function (e) { show(e, i >= 3); });
        tg(all, 's2-dim', i === 4 || i === 5);
        show(sq, i === 5);
        dc.forEach(function (e, k) {
          show(e, i === 4 || i === 5);
          if (ph) { if (i === 5) mv(e, 190 + (k - 1) * 96, 164, 0.85); else mv(e, 60 + k * 130, i === 4 ? 150 : 120); }
          else if (i === 5) mv(e, 260 + (k - 1) * 74, 164, 0.82);
          else mv(e, 110 + k * 150, i === 4 ? 150 : 120);
        });
        return C[i];
      } };
    }
  });

  /* =====================================================================
     12. 클린 코드 · 리팩토링 — 엉킨 전선 정리
     ===================================================================== */
  reg('클린 코드 · 리팩토링', {
    title: '엉킨 전선 정리 = 리팩토링', speed: 2000,
    init: function (stage) {
      var W = [
        ['var(--c2)', 'M70 60 C 200 230, 150 -10, 250 140 C 330 250, 300 0, 430 115', 'M70 60 C 150 60, 200 60, 250 82 C 320 106, 380 115, 430 115', 0],
        ['var(--ok)', 'M70 120 C 120 0, 260 240, 240 60 C 230 -10, 380 220, 430 120', 'M70 120 C 150 120, 200 120, 250 120 C 320 120, 380 120, 430 120', 0],
        ['var(--c4)', 'M70 180 C 260 120, 90 20, 260 100 C 400 170, 280 60, 430 125', 'M70 180 C 150 180, 200 180, 250 158 C 320 134, 380 125, 430 125', 0],
        ['var(--accent)', 'M70 120 C 300 200, 100 200, 300 30 C 350 -5, 400 200, 430 120', 'M70 120 C 150 120, 200 120, 250 120 C 320 120, 380 120, 430 120', 1]
      ];
      var tags = ['가독성', '단순성', '의존성 배제', '중복성 최소화', '추상화'];
      var tw = tags.map(function (t) { return t.length * 13 + 18; }), tot = tw.reduce(function (a, b) { return a + b; }, 0) + 8 * 4, tx = (520 - tot) / 2, tg2 = '';
      tags.forEach(function (t, k) { tg2 += pill(tx + tw[k] / 2, 228, tw[k], t, 'var(--c2)', 'var(--c2-soft)', 's2-f s2-tag'); tx += tw[k] + 8; });
      var rays = '';
      [[-40, 0], [40, 0], [0, -40], [-28, -28], [28, -28]].forEach(function (r) { rays += '<path d="M' + (455 + r[0] * 0.7) + ' ' + (110 + r[1] * 0.7) + 'L' + (455 + r[0]) + ' ' + (110 + r[1]) + '" stroke="var(--c4)" stroke-width="2.5" stroke-linecap="round"/>'; });
      stage.innerHTML = svg(245,
        W.map(function (w) { return '<path class="s2-d s2-f s2-w" d="' + w[1] + '" fill="none" stroke="' + w[0] + '" stroke-width="4" stroke-linecap="round"/>'; }).join('') +
        [60, 120, 180].map(function (y, k) { return '<rect x="30" y="' + (y - 14) + '" width="42" height="28" rx="6" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>' + T(51, y + 5, '입력' + (k + 1), { s: 12, w: 700, f: 'var(--c2)' }); }).join('') +
        '<g class="s2-pulse">' + rays + '</g>' +
        '<circle cx="455" cy="110" r="22" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2.5"/><rect x="445" y="132" width="20" height="12" rx="3" fill="var(--muted)"/>' +
        T(455, isPH() ? 164 : 162, '결과(기능)', { s: isPH() ? 16.5 : 12, w: 700, f: 'var(--c4)' }) +
        '<g class="s2-f s2-same">' + tick(430, isPH() ? 184 : 182, 'var(--ok)', 3) + T(442, isPH() ? 190 : 187, '그대로', { a: 'start', s: isPH() ? 16.5 : 13, w: 700, f: 'var(--ok)' }) + '</g>' +
        T(250, isPH() ? 20 : 22, '', { s: isPH() ? 17 : 14, w: 700, c: 's2-ttl' }) + tg2);
      var ws = q(stage, '.s2-w'), same = one(stage, '.s2-same'), ttl = one(stage, '.s2-ttl'), tgs = q(stage, '.s2-tag');
      var C = ['전선이 마구 엉켜 있습니다 = <b>스파게티 코드</b>. 그래도 전구(결과)는 켜집니다.',
        '전선을 하나씩 풀어 가지런히 정리합니다. 같은 일을 하는 겹친 선(중복)은 하나로 합칩니다.',
        '정리 후에도 전구는 똑같이 켜집니다. 기능은 그대로, 속 구조만 좋아짐 = <b>리팩토링</b>.',
        '정리된 전선의 조건이 클린 코드 원칙입니다: <b>가독성, 단순성, 의존성 배제, 중복성 최소화, 추상화</b>.',
        '엉킨 전선 = 스파게티 코드, 전선 정리 = 리팩토링, 전구 = 기능. 오래되어 아무도 모르는 전선 = <b>외계인 코드</b>입니다.'];
      return { n: C.length, draw: function (i) {
        var neat = i >= 1;
        ws.forEach(function (e, k) {
          var d = W[k][neat ? 2 : 1];
          e.setAttribute('d', d); e.style.d = 'path("' + d + '")';
          show(e, !(neat && W[k][3]));
        });
        ttl.textContent = neat ? '정리된 코드' : '엉킨 코드';
        ttl.setAttribute('fill', neat ? 'var(--ok)' : 'var(--bad)');
        show(same, i >= 2);
        tgs.forEach(function (e) { show(e, i >= 3); });
        return C[i];
      } };
    }
  });

  /* =====================================================================
     13. 인터페이스 구현 기술 — REST 식당 / JSON vs XML
     ===================================================================== */
  function restScene(stage) {
    var mk = marker('var(--muted)');
    stage.innerHTML = svg(240, mk.def +
      man(70, 190, 'var(--accent)') + '<rect x="30" y="190" width="100" height="8" rx="3" fill="var(--muted)"/>' + T(80, 222, '손님(클라이언트)', { s: 12, w: 700, f: 'var(--accent)' }) +
      '<rect x="330" y="40" width="180" height="172" rx="10" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/>' +
      T(420, 62, '주방(서버)', { s: 14, w: 700, f: 'var(--c4)' }) + T(420, 230, '주문판 = 자원', { s: 12, f: 'var(--muted)' }) +
      [80, 120].map(function (y, k) {
        return '<g class="s2-card s2-c s2-f"><rect x="350" y="' + y + '" width="140" height="30" rx="6"/>' + T(420, y + 20, k ? '2번 라면' : '1번 김밥', { s: 13, w: 700, c: 's2-ct' }) +
          '<line class="s2-f s2-strike" x1="364" y1="' + (y + 15) + '" x2="476" y2="' + (y + 15) + '" stroke="var(--bad)" stroke-width="2.5"/></g>';
      }).join('') +
      '<line x1="306" y1="100" x2="326" y2="100" stroke="var(--muted)" stroke-width="2" marker-end="url(#' + mk.id + ')"/>' +
      '<g transform="translate(238 100)"><g class="s2-f s2-tk" style="--dx:-120px"><rect x="-66" y="-24" width="132" height="48" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>' +
      T(0, -4, '', { s: 15, w: 700, c: 's2-me' }) + T(0, 15, '', { s: 13, c: 's2-mono s2-uri' }) + '</g></g>' +
      '<g transform="translate(170 168)"><g class="s2-f s2-plate" style="--dx:240px"><ellipse cx="0" cy="6" rx="30" ry="9" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' +
      '<rect x="-14" y="-6" width="28" height="10" rx="5" fill="var(--ok)"/>' + T(0, -14, '1번 김밥', { s: 12, w: 700, f: 'var(--ok)' }) + '</g></g>');
    var cards = q(stage, '.s2-card'), ct = q(stage, '.s2-ct'), st = q(stage, '.s2-strike'), tk = one(stage, '.s2-tk'), me = one(stage, '.s2-me'), uri = one(stage, '.s2-uri'), plate = one(stage, '.s2-plate');
    var M = [null, ['GET', '/orders/1', 'var(--c2)'], ['POST', '/orders', 'var(--ok)'], ['PUT', '/orders/2', 'var(--c4)'], ['DELETE', '/orders/1', 'var(--bad)'], null];
    var C = ['손님(클라이언트)이 주방(서버)에 주문서를 보냅니다. 주문서에는 <b>메서드(동사)</b>와 <b>주소(URI)</b>를 적습니다.',
      '<b>GET</b> /orders/1 = "1번 주문 보여 주세요". 내용만 받아 옵니다 (조회).',
      '<b>POST</b> /orders = 새 주문 라면을 추가합니다 (생성).',
      '<b>PUT</b> /orders/2 = 2번 주문을 우동으로 바꿉니다 (수정).',
      '<b>DELETE</b> /orders/1 = 1번 주문을 취소합니다 (삭제).',
      '손님 = 클라이언트, 주문판의 주문 = 자원, 주문서 = HTTP 메서드 + URI. 이렇게 자원을 다루는 방식이 <b>REST</b> 입니다.'];
    return { n: C.length, draw: function (i) {
      var m = M[i];
      show(tk, !!m);
      if (m) { me.textContent = m[0]; me.setAttribute('fill', m[2]); uri.textContent = m[1]; replay(tk, 's2-go'); } else tk.classList.remove('s2-go');
      show(plate, i === 1); if (i === 1) replay(plate, 's2-go'); else plate.classList.remove('s2-go');
      show(cards[0], true); tg(cards[0], 'hl', i === 1); tg(cards[0], 'del', i >= 4); tg(cards[0], 's2-dim', i >= 5); show(st[0], i >= 4);
      show(cards[1], i >= 2); tg(cards[1], 'hl', i === 2 || i === 3); show(st[1], false);
      ct[1].textContent = i >= 3 ? '2번 우동' : '2번 라면';
      return C[i];
    } };
  }
  function jsonScene(stage) {
    var J = ['{', '<tspan fill="var(--c2)">"이름"</tspan>: <tspan fill="var(--ok)">"민수"</tspan>,', '<tspan fill="var(--c2)">"나이"</tspan>: <tspan fill="var(--ok)">20</tspan>', '}'];
    var X = ['<tspan fill="var(--c4)">&lt;사람&gt;</tspan>', '<tspan fill="var(--c4)">&lt;이름&gt;</tspan>민수<tspan fill="var(--c4)">&lt;/이름&gt;</tspan>', '<tspan fill="var(--c4)">&lt;나이&gt;</tspan>20<tspan fill="var(--c4)">&lt;/나이&gt;</tspan>', '<tspan fill="var(--c4)">&lt;/사람&gt;</tspan>'];
    var jl = '{"이름":"민수","나이":20}'.length, xl = '<사람><이름>민수</이름><나이>20</나이></사람>'.length, sc = 190 / Math.max(jl, xl);
    function lines(arr, x0, ind, y0) { return arr.map(function (l, k) { return T(k === 0 || k === 3 ? x0 : x0 + ind, (y0 || 128) + k * 22, l, { a: 'start', s: y0 ? 16 : 14, c: 's2-mono' }); }).join(''); }
    if (isPH()) { // 폰: 폭 360, JSON 상자 위·XML 상자 아래로 쌓고 글자 16
      sc = 230 / Math.max(jl, xl);
      stage.innerHTML = svg(398,
        '<rect x="105" y="10" width="150" height="62" rx="8" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>' +
        man(132, 62, 'var(--c2)') + T(156, 36, '민수', { a: 'start', s: 16, w: 700 }) + T(156, 60, '20살', { a: 'start', s: 15 }) +
        '<g class="s2-f s2-j"><path d="M110 72L70 82" stroke="var(--c2)" stroke-width="2" stroke-dasharray="4 4"/>' +
        '<rect x="20" y="104" width="320" height="98" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' + T(20, 96, 'JSON', { a: 'start', s: 16, w: 700, f: 'var(--c2)' }) +
        '<rect class="s2-f s2-jh" x="40" y="133" width="270" height="42" rx="5" fill="var(--ok-soft)"/>' + lines(J, 32, 18, 128) + '</g>' +
        '<g class="s2-f s2-x"><path d="M255 41H352V232" fill="none" stroke="var(--c4)" stroke-width="2" stroke-dasharray="4 4"/>' +
        '<rect x="20" y="240" width="320" height="98" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' + T(20, 232, 'XML', { a: 'start', s: 16, w: 700, f: 'var(--c4)' }) +
        '<rect class="s2-f s2-xh" x="40" y="269" width="280" height="42" rx="5" fill="var(--c4-soft)"/>' + lines(X, 32, 18, 264) + '</g>' +
        '<g class="s2-f s2-bar"><rect x="32" y="352" width="' + (jl * sc).toFixed(0) + '" height="12" rx="6" fill="var(--c2)"/>' + T(32 + jl * sc + 8, 364, jl + '자', { a: 'start', s: 16, w: 700, f: 'var(--c2)' }) +
        '<rect x="32" y="378" width="' + (xl * sc).toFixed(0) + '" height="12" rx="6" fill="var(--c4)"/>' + T(32 + xl * sc + 8, 390, xl + '자', { a: 'start', s: 16, w: 700, f: 'var(--c4)' }) + '</g>', 360);
    } else
    stage.innerHTML = svg(245,
      '<rect x="185" y="10" width="150" height="62" rx="8" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>' +
      man(212, 62, 'var(--c2)') + T(236, 36, '민수', { a: 'start', s: 15, w: 700 }) + T(236, 58, '20살', { a: 'start', s: 13 }) +
      '<g class="s2-f s2-j"><path d="M195 72L130 96" stroke="var(--c2)" stroke-width="2" stroke-dasharray="4 4"/>' +
      '<rect x="20" y="104" width="226" height="98" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' + T(20, 96, 'JSON', { a: 'start', s: 14, w: 700, f: 'var(--c2)' }) +
      '<rect class="s2-f s2-jh" x="40" y="133" width="200" height="42" rx="5" fill="var(--ok-soft)"/>' + lines(J, 32, 18) + '</g>' +
      '<g class="s2-f s2-x"><path d="M325 72L390 96" stroke="var(--c4)" stroke-width="2" stroke-dasharray="4 4"/>' +
      '<rect x="274" y="104" width="236" height="98" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' + T(500, 96, 'XML', { a: 'end', s: 14, w: 700, f: 'var(--c4)' }) +
      '<rect class="s2-f s2-xh" x="294" y="133" width="210" height="42" rx="5" fill="var(--c4-soft)"/>' + lines(X, 286, 18) + '</g>' +
      '<g class="s2-f s2-bar"><rect x="32" y="214" width="' + (jl * sc).toFixed(0) + '" height="12" rx="6" fill="var(--c2)"/>' + T(32 + jl * sc + 8, 225, jl + '자', { a: 'start', s: 12, w: 700, f: 'var(--c2)' }) +
      '<rect x="286" y="214" width="' + (xl * sc).toFixed(0) + '" height="12" rx="6" fill="var(--c4)"/>' + T(286 + xl * sc - 4, 241, xl + '자', { a: 'end', s: 12, w: 700, f: 'var(--c4)' }) + '</g>');
    var j = one(stage, '.s2-j'), x = one(stage, '.s2-x'), jh = one(stage, '.s2-jh'), xh = one(stage, '.s2-xh'), bar = one(stage, '.s2-bar');
    var C = ['같은 정보(민수, 20살)를 두 가지 방식으로 적어 보겠습니다.',
      '<b>JSON</b>: "이름": "민수" 처럼 <b>속성-값 쌍</b>으로 적습니다.',
      '<b>XML</b>: &lt;이름&gt;민수&lt;/이름&gt; 처럼 여는 태그와 닫는 태그로 감쌉니다 (<b>태그 기반</b>).',
      '같은 내용인데 XML 은 태그가 두 번씩 들어가 더 깁니다. 그래서 JSON 을 <b>경량</b> 데이터 교환 형식이라 합니다.',
      '이름표 메모(이름: 값) = <b>JSON</b>, 이름 붙은 상자에 넣기(&lt;태그&gt;) = <b>XML</b>. 둘 다 프로그램끼리 데이터를 주고받는 표기입니다.'];
    return { n: C.length, draw: function (i) {
      show(j, i >= 1); show(x, i >= 2); show(jh, i === 1); show(xh, i === 2); show(bar, i >= 3);
      return C[i];
    } };
  }
  reg('인터페이스 구현 기술', {
    title: 'REST 주문서와 데이터 두 표기', speed: 2000,
    modes: [['a', 'REST 식당'], ['b', 'JSON vs XML']],
    init: function (stage, mode) { return mode === 'b' ? jsonScene(stage) : restScene(stage); }
  });

  /* =====================================================================
     14. 패키징 · DRM — 전자책이 독자에게 가는 길
     ===================================================================== */
  reg('패키징 · DRM', {
    title: '잠금 상자로 배달되는 전자책 = DRM', speed: 2000,
    init: function (stage) {
      var mk = marker('var(--muted)'), mk2 = marker('var(--accent)');
      // 폰: 폭 400, 사람 간격을 좁히고 글자 13.5
      var ph = isPH(), fs = ph ? 13.5 : 12, fb = ph ? 14.5 : 13;
      var AX = ph ? [44, 134, 224, 314] : [50, 175, 300, 440];
      var G = ph ? { W: 400, ch: 170, arr: [[66, 111], [156, 201], [246, 291]], kp: 'M330 64Q362 76 360 96', ctl: [338, 150, 60], uo: 0, key0: [300, 70], key1: [358, 112] }
        : { W: 520, ch: 318, arr: [[72, 152], [197, 277], [322, 417]], kp: 'M420 64Q470 80 468 100', ctl: [468, 158, 48], uo: 28, key0: [400, 70], key1: [494, 108] };
      var A = [['콘텐츠 제공자', '작가', 'var(--c2)'], ['패키저', '포장', 'var(--c4)'], ['콘텐츠 분배자', '서점', 'var(--ok)'], ['사용자', '독자', 'var(--accent)']];
      stage.innerHTML = svg(250, mk.def + mk2.def +
        '<rect x="' + G.ch + '" y="12" width="150" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' +
        T(G.ch + 75, 34, '클리어링 하우스', { s: fb, w: 700, f: 'var(--accent)' }) + T(G.ch + 75, 52, '라이선스 · 키 관리', { s: fs, f: 'var(--accent)' }) +
        A.map(function (a, k) { return man(AX[k], 205, a[2]) + T(AX[k], 224, a[0], { s: fs, w: 700, f: a[2] }) + T(AX[k], 241, a[1], { s: fs, f: 'var(--muted)' }); }).join('') +
        G.arr.map(function (s) { return '<line x1="' + s[0] + '" y1="190" x2="' + s[1] + '" y2="190" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#' + mk.id + ')"/>'; }).join('') +
        '<path class="s2-f s2-kp" d="' + G.kp + '" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#' + mk2.id + ')"/>' +
        '<g class="s2-f s2-ctl"><rect x="' + G.ctl[0] + '" y="' + G.ctl[1] + '" width="' + G.ctl[2] + '" height="' + (ph ? 40 : 36) + '" rx="6" fill="var(--surface)" stroke="var(--c2)" stroke-width="2"/>' + T(G.ctl[0] + G.ctl[2] / 2, G.ctl[1] + 15, 'DRM', { s: fs, w: 700, f: 'var(--c2)' }) + T(G.ctl[0] + G.ctl[2] / 2, G.ctl[1] + (ph ? 33 : 30), '컨트롤러', { s: fs, f: 'var(--c2)' }) + '</g>' +
        // 상자 (책 + 잠금 상자)
        '<g class="s2-m s2-pk"><rect x="-14" y="-19" width="28" height="38" rx="3" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/><path d="M-8 -19V19" stroke="var(--c2)" stroke-width="2"/><path d="M-3 -8h12M-3 -1h12M-3 6h8" stroke="var(--c2)" stroke-width="1.5"/>' +
        '<g class="s2-m s2-box"><g class="s2-lock"><rect x="-23" y="-21" width="46" height="42" rx="6" fill="var(--c4)"/><path d="M-6 -2V-8A6 6 0 0 1 6 -8V-2" fill="none" stroke="var(--surface)" stroke-width="2.5"/><rect x="-9" y="-3" width="18" height="14" rx="3" fill="var(--surface)"/></g></g>' +
        '<g class="s2-f s2-open">' + tick(-32, -22, 'var(--ok)', 3.5) + '</g></g>' +
        T(AX[1], 100, '보안 컨테이너', { s: fs, w: 700, f: 'var(--c4)', c: 's2-f s2-sc' }) +
        '<g class="s2-m s2-key"><circle cx="0" cy="0" r="6" fill="none" stroke="var(--c4)" stroke-width="3"/><path d="M6 0H22M17 0V6M21 0V5" stroke="var(--c4)" stroke-width="3" stroke-linecap="round"/></g>', G.W);
      var pk = one(stage, '.s2-pk'), box = one(stage, '.s2-box'), lock = one(stage, '.s2-lock'), opn = one(stage, '.s2-open'), key = one(stage, '.s2-key');
      var kp = one(stage, '.s2-kp'), ctl = one(stage, '.s2-ctl'), sc = one(stage, '.s2-sc');
      var PX = [0, 1, 2, 3, 3, 3, 3];
      var C = ['전자책 한 권이 독자에게 가는 길입니다. 등장인물을 먼저 봅니다.',
        '작가(<b>콘텐츠 제공자</b>)의 책을 <b>패키저</b>가 잠금 상자(<b>보안 컨테이너</b>)에 넣어 포장합니다.',
        '서점(<b>콘텐츠 분배자</b>)이 잠긴 상자를 독자에게 전달합니다.',
        '독자가 받았지만 상자가 잠겨 있어 열 수 없습니다.',
        '<b>클리어링 하우스</b>가 이용 허락(라이선스)과 열쇠를 보내 줍니다.',
        '독자 기기 속 <b>DRM 컨트롤러</b>가 열쇠를 확인하고 상자를 열어 줍니다.',
        '작가 = 콘텐츠 제공자, 포장 = 패키저, 잠금 상자 = 보안 컨테이너, 서점 = 분배자, 열쇠 발급소 = 클리어링 하우스.'];
      return { n: C.length, draw: function (i) {
        mv(pk, AX[PX[i]] + (PX[i] === 3 ? G.uo : 0), 132);
        var closed = i >= 1 && i <= 4;
        show(box, closed); mv(box, 0, closed ? 0 : -24);
        if (i === 3) replay(lock, 's2-shake'); else lock.classList.remove('s2-shake');
        show(opn, i >= 5);
        show(sc, i === 1 || i === 2);
        sc.setAttribute('x', i === 2 ? AX[2] : AX[1]);
        show(key, i >= 4); mv(key, i >= 4 ? G.key1[0] : G.key0[0], i >= 4 ? G.key1[1] : G.key0[1]);
        show(kp, i === 4); show(ctl, i >= 5);
        return C[i];
      } };
    }
  });
})();
