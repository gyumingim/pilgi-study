// 과목 3 (프로그래밍 언어 활용) 빈 곳 채우기 카드용 그림 비유 장면. 규격: SCENES_GUIDE.md, GAP_GUIDE.md
(function () {
  var css = document.createElement('style');
  css.textContent = [
    '.g3-a [data-o],.g3-a [data-m]{transition:transform .7s cubic-bezier(.4,.1,.2,1),opacity .5s}',
    '.g3-a .g3-off{opacity:0;pointer-events:none}',
    '.g3-a .g3-dim{opacity:.28}',
    '.g3-a .g3-hl .g3-b{stroke:var(--bad);stroke-width:3.4}',
    '.g3-a .g3-hl .g3-f{fill:var(--bad-soft)}',
    '.g3-a .g3-hl .g3-bl{animation:g3bl .8s ease-in-out infinite alternate}',
    '@keyframes g3bl{from{opacity:.3}to{opacity:1}}',
    '.g3-a text{font-family:inherit}',
    '.g3-a .g3-mono{font-family:var(--f-mono)}'
  ].join('');
  document.head.appendChild(css);
  window.AnimExtra = window.AnimExtra || [];
  function reg(t, d) { window.AnimExtra.push([t, d]); }

  /* ---------- 그리기 도우미 ---------- */
  var uid = 0;
  var COL = {
    a: ['var(--accent)', 'var(--accent-soft)'], c2: ['var(--c2)', 'var(--c2-soft)'], c3: ['var(--c3)', 'var(--surface)'],
    c4: ['var(--c4)', 'var(--c4-soft)'], ok: ['var(--ok)', 'var(--ok-soft)'], bad: ['var(--bad)', 'var(--bad-soft)'],
    m: ['var(--muted)', 'var(--surface)']
  };
  function T(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 13) + '" text-anchor="' + (o.a || 'middle') + '" fill="' + (o.f || 'var(--ink)') + '"' +
      (o.w ? ' font-weight="' + o.w + '"' : '') + (o.mono ? ' class="g3-mono"' : '') + '>' + s + '</text>';
  }
  function R(x, y, w, h, c, o) {
    o = o || {}; var k = COL[c] || COL.m;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx == null ? 7 : o.rx) + '" fill="' + (o.fill || k[1]) + '" stroke="' + k[0] + '" stroke-width="' + (o.sw || 2) + '"' +
      (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + ' class="g3-b' + (o.cls ? ' ' + o.cls : '') + '"/>';
  }
  function L(x1, y1, x2, y2, c, mk, o) {
    o = o || {};
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + (o.w || 2.4) + '" stroke-linecap="round"' +
      (mk ? ' marker-end="url(#' + mk + ')"' : '') + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>';
  }
  // 폰(폭 600 이하)이면 참. 장면 init 마다 다시 정한다 (폰 전용 글자 크기·배치에 씀)
  var PHN = false;
  function ph() { return (PHN = !!(window.matchMedia && window.matchMedia('(max-width:600px)').matches)); }
  // 사람: 원점 = 발
  function man(c, lab) {
    var k = COL[c] || COL.m;
    return '<circle cx="0" cy="-40" r="9" fill="' + k[1] + '" stroke="' + k[0] + '" stroke-width="2.2" class="g3-b"/>' +
      '<rect x="-12" y="-29" width="24" height="29" rx="9" fill="' + k[1] + '" stroke="' + k[0] + '" stroke-width="2.2" class="g3-b"/>' +
      (lab ? T(0, PHN ? 18 : 15, lab, { s: PHN ? 17 : 12, w: 700, f: k[0] }) : '');
  }
  // 책·종이: (x,y) 왼쪽 위
  function paper(x, y, w, h, c, lines, lab) {
    var k = COL[c] || COL.m, s = R(x, y, w, h, c, { rx: 3, fill: 'var(--surface)' });
    for (var i = 0; i < (lines || 0); i++) s += L(x + 7, y + 10 + i * 7, x + w - 7, y + 10 + i * 7, k[0], null, { w: 1.4 });
    return s + (lab ? T(x + w / 2, y + h + 15, lab, { s: 12, f: 'var(--muted)' }) : '');
  }
  // data-o: 단계에 따라 보이기, data-m: 항상 보임(이동·강조만)
  function G(id, inner, o) {
    o = o || {};
    return '<g ' + (o.m ? 'data-m' : 'data-o') + '="' + id + '"' + (o.x != null || o.y != null ? ' data-p="' + (o.x || 0) + ',' + (o.y || 0) + '"' : '') + '>' + inner + '</g>';
  }
  function MK() {
    var o = { defs: '' };
    [['a', 'var(--accent)'], ['b', 'var(--bad)'], ['m', 'var(--muted)'], ['k', 'var(--ok)'], ['c', 'var(--c2)']].forEach(function (p) {
      var id = 'g3m' + (++uid); o[p[0]] = id;
      o.defs += '<marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="' + p[1] + '"/></marker>';
    });
    return o;
  }
  function svg(h, inner, defs, label, w) {
    return '<svg viewBox="0 0 ' + (w || 520) + ' ' + h + '" class="svg g3-a" role="img" aria-label="' + label + '">' + (defs ? '<defs>' + defs + '</defs>' : '') + inner + '</svg>';
  }
  /* 단계 엔진: S[i] = { on:'id id', hl:'id', dim:'id', mv:{id:[x,y]}, c:'설명' } 만 보고 결정적으로 그림 */
  function eng(stage, S) {
    var all = [].slice.call(stage.querySelectorAll('[data-o],[data-m]'));
    all.forEach(function (e) {
      var p = (e.getAttribute('data-p') || '0,0').split(',');
      e._p = [+p[0], +p[1]];
    });
    function has(list, id) { return (' ' + (list || '') + ' ').indexOf(' ' + id + ' ') > -1; }
    return {
      n: S.length,
      draw: function (i) {
        var s = S[i];
        all.forEach(function (e) {
          var id = e.getAttribute('data-o') || e.getAttribute('data-m');
          e.classList.toggle('g3-off', e.hasAttribute('data-o') && !has(s.on, id) && s.on !== '*');
          e.classList.toggle('g3-hl', has(s.hl, id));
          e.classList.toggle('g3-dim', has(s.dim, id));
          var p = (s.mv && s.mv[id]) || e._p;
          e.style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)';
        });
        return s.c;
      }
    };
  }

  /* ---------- 1. 개발환경 · 서버 프레임워크 · 배치 : 식당 주방 차리기 ---------- */
  reg('개발환경 · 서버 프레임워크 · 배치', {
    title: '주방 차리기로 보는 개발환경 · 프레임워크 · 배치', speed: 2000,
    init: function (stage) {
      var m = MK(), PH = ph();
      // 폰: 도구 상자를 넓히고 동선 칸을 키워 '내 코드'·'재료 자동 주문' 글자를 크게
      var tw = PH ? 124 : 112, tx = 10 + tw / 2, bh = PH ? 92 : 70, my = PH ? 128 : 117;
      stage.innerHTML = svg(240,
        L(10, 222, 510, 222, 'var(--line)', null, { w: 2 }) +
        G('tools', R(10, 22, tw, 44, 'c2') + T(tx, 49, 'IDE (칼·도마)', { s: 13, w: 700, f: 'var(--c2)' }) +
          R(10, 76, tw, PH ? 52 : 44, 'c4') + T(tx, 94, '빌드 도구', { s: 13, w: 700, f: 'var(--c4)' }) + T(tx, PH ? 120 : 112, '재료 자동 주문', { s: PH ? 17 : 13, f: 'var(--muted)' })) +
        G('fw', R(140, 30, 250, bh + 60, 'a', { dash: '6 4', fill: 'var(--surface)' }) + T(265, 52, '프레임워크 = 짜인 동선 틀', { s: 13, w: 700, f: 'var(--accent)' }) +
          R(150, 84, 70, bh, 'm') + T(185, my + 5, '주문', { s: 12 }) +
          R(228, 84, 74, bh, 'a', { dash: '3 3', fill: 'var(--accent-soft)' }) +
          R(310, 84, 70, bh, 'm') + T(345, my + 5, '서빙', { s: 12 }) +
          L(220, my, 228, my, 'var(--muted)', m.m) + L(302, my, 310, my, 'var(--muted)', m.m) +
          L(265, 60, 265, 82, 'var(--accent)', m.a) + T(296, 76, '부름', { s: 12, f: 'var(--accent)', w: 700 })) +
        G('chef', man('ok', '내 코드'), { m: 1, x: 70, y: 196 }) +
        G('clock', '<circle cx="455" cy="66" r="30" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2.4" class="g3-b"/>' +
          L(455, 66, 455, 46, 'var(--ink)', null, { w: 2.6 }) + L(455, 66, 468, 72, 'var(--ink)', null, { w: 2.6 }) +
          T(455, 116, '새벽 02:00', { s: 12, w: 700, f: 'var(--c4)' }) +
          '<g class="g3-bl">' + R(425, 160, 60, 18, 'c4', { rx: 3 }) + R(430, 180, 60, 18, 'c4', { rx: 3 }) + R(420, 200, 60, 18, 'c4', { rx: 3 }) + '</g>' +
          T(455, 150, '대량 손질', { s: 12, f: 'var(--muted)' })),
        m.defs, '식당 주방 비유');
      var CH = [265, PH ? 150 : 134];
      return eng(stage, [
        { on: '', c: '식당 주방을 차리는 일로 개발환경 구축을 봅니다. 초록 셰프가 개발자가 짠 <b>내 코드</b>입니다.' },
        { on: 'tools', hl: 'tools', c: '먼저 도구를 갖춥니다. 칼·도마 = <b>IDE</b>, 필요한 재료를 알아서 주문해 주는 직원 = <b>Maven·Gradle</b>(의존성 관리)입니다.' },
        { on: 'tools fw', hl: 'fw', mv: { chef: CH }, c: '동선이 미리 짜인 <b>반제품 틀</b>이 프레임워크입니다. 주문이 오면 틀이 셰프를 <b>부릅니다</b>(제어의 역흐름).' },
        { on: 'tools fw clock', hl: 'clock', mv: { chef: CH }, c: '새벽 2시 타이머가 울리면 사람 없이 내일 재료를 한꺼번에 손질합니다. 이것이 <b>배치</b>(cron, Spring Batch)입니다.' },
        { on: '*', mv: { chef: CH }, c: '정리: 칼·주문 직원 = 개발환경(IDE·빌드 도구), 동선 틀 = 서버 프레임워크(Spring·Django), 타이머 작업 = 배치 스케줄러입니다.' }
      ]);
    }
  });

  /* ---------- 2. 서버 보안 취약점 · API : 은행 창구 신청서 ---------- */
  reg('서버 보안 취약점 · API', {
    title: '은행 창구 신청서로 보는 API와 보안 약점', speed: 2000,
    init: function (stage) {
      var m = MK(), PH = ph();
      // 폰: 나쁜 신청서를 넓히고 PreparedStatement 를 두 줄로 나눠 글자를 크게
      stage.innerHTML = svg(240,
        L(10, 222, 510, 222, 'var(--line)', null, { w: 2 }) +
        R(300, 40, 200, 182, 'c2', { fill: 'var(--surface)' }) + T(400, 62, '은행 (서버)', { s: 13, w: 700, f: 'var(--c2)' }) +
        R(300, 118, 20, 60, 'c2') + T(400, PH ? 213 : 205, '금고 = DB', { s: PH ? 16.5 : 12, f: 'var(--muted)' }) +
        '<g transform="translate(410,170)">' + man('c2', '창구') + '</g>' +
        G('cust', man('a', '손님'), { m: 1, x: 60, y: 200 }) +
        G('form', paper(0, 0, 70, 46, 'a', 0) + T(35, 18, 'GET', { s: 12, w: 700, f: 'var(--accent)', mono: 1 }) + T(35, 35, '계좌 7', { s: 12 }), { x: 90, y: 110 }) +
        G('resp', R(0, 0, 70, 34, 'ok', { rx: 6 }) + T(35, 22, '200 OK', { s: 13, w: 700, f: 'var(--ok)', mono: 1 }), { x: 230, y: 70 }) +
        (PH ? G('evil', paper(0, 0, 172, 54, 'bad', 0) + T(86, 22, "이름: ' OR 1=1", { s: 16.5, f: 'var(--bad)', mono: 1 }) + T(86, 45, '(금고 다 열어)', { s: 14, f: 'var(--bad)' }), { x: 120, y: 110 })
          : G('evil', paper(0, 0, 150, 46, 'bad', 0) + T(75, 18, "이름: ' OR 1=1", { s: 12, f: 'var(--bad)', mono: 1 }) + T(75, 35, '(금고 다 열어)', { s: 11, f: 'var(--bad)' }), { x: 136, y: 110 })) +
        (PH ? G('guard', R(0, 0, 128, 70, 'ok', { fill: 'var(--ok-soft)' }) + T(64, 19, '칸 = 값으로만', { s: 12, w: 700, f: 'var(--ok)' }) +
            T(64, 42, 'Prepared', { s: 16.5, f: 'var(--ok)', mono: 1 }) + T(64, 62, 'Statement', { s: 16.5, f: 'var(--ok)', mono: 1 }), { x: 160, y: 22 })
          : G('guard', R(0, 0, 128, 46, 'ok', { fill: 'var(--ok-soft)' }) + T(64, 19, '칸 = 값으로만', { s: 12, w: 700, f: 'var(--ok)' }) + T(64, 36, 'PreparedStatement', { s: 11, f: 'var(--ok)', mono: 1 }), { x: 160, y: 50 })) +
        G('scan', '<circle cx="0" cy="0" r="16" fill="none" stroke="var(--c4)" stroke-width="3" class="g3-b"/>' + L(11, 11, 24, 24, 'var(--c4)', null, { w: 4 }) +
          T(0, -24, '정적 분석', { s: 12, w: 700, f: 'var(--c4)' }), { x: PH ? 112 : 125, y: 70 }),
        m.defs, '은행 창구 비유');
      return eng(stage, [
        { on: '', c: '은행 창구로 서버 프로그램을 봅니다. 창구에 붙은 <b>정해진 신청서 양식</b>이 API 입니다.' },
        { on: 'form', mv: { form: [215, 110] }, c: '손님은 양식대로 "조회(GET), 계좌 7" 을 적어 냅니다. 창구 안 사정은 몰라도 됩니다.' },
        { on: 'form resp', mv: { form: [215, 110], resp: [24, 60] }, c: '창구는 결과와 함께 번호표를 줍니다. <b>200</b> 은 처리 완료, 없는 계좌라면 <b>404</b> 입니다.' },
        { on: 'evil', hl: 'evil', c: '어떤 손님이 이름 칸에 "금고 다 열어" 같은 명령을 적습니다. 그대로 읽으면 <b>SQL 삽입</b>이 됩니다.' },
        { on: 'evil guard scan', dim: 'evil', hl: 'guard', c: '칸에 쓴 글은 명령이 아니라 <b>값</b>으로만 읽도록 양식을 고정합니다. 이런 약점을 실행 전에 코드에서 찾는 것이 <b>정적 분석</b>입니다.' },
        { on: 'form resp guard scan', mv: { form: [215, 110], resp: [24, 60] }, c: '정리: 신청서 양식 = API, 번호표 = HTTP 상태 코드, 칸 고정 = 입력값 바인딩, 돋보기 = 보안 취약성 식별입니다.' }
      ]);
    }
  });

  /* ---------- 3. 데이터 타입 · 변수 : 크기 다른 상자와 이름표 ---------- */
  reg('데이터 타입 · 변수', {
    title: '이름표 붙은 상자로 보는 타입과 변수', speed: 1900,
    init: function (stage) {
      var PH = ph();
      // 폰: 폭 380 viewBox 에 상자 줄·이름표·사물함·컵을 다시 놓는다 (글자 12 단위 = 폰 약 12px). PC 는 원래 배치.
      var Q = PH ? {
        w: 380, h: 262, band: [10, 360], bx: [14, 50, 152], tg2: [40, 8], tg1: [196, 8], t3: [100, 30], t9: [116, 30], cut: [146, 30], cutm: [190, 200],
        one: 60, lk: 30, cup: 230, t3to: [88, 82], t9to: [130, 170], lbs: 12.5
      } : {
        w: 520, h: 240, band: [20, 480], bx: [30, 80, 200], tg2: [380, 8], tg1: [395, 46], t3: [300, 30], t9: [316, 30], cut: [330, 30], cutm: [250, 200],
        one: 190, lk: 70, cup: 330, t3to: [118, 82], t9to: [190, 170], lbs: 12
      };
      function box(x, w, c, lab, sz) {
        var s = R(x, 0, w, 44, c);
        for (var k = 1; k < sz; k++) s += L(x + w * k / sz, 4, x + w * k / sz, 40, 'var(--line)', null, { w: 1.2 });
        return s + T(x + w / 2, PH ? 69 : 64, lab + ' ' + sz + '칸', { s: PH ? 13 : 12, w: 700 });
      }
      function tag(x, y, c, t, s, ok) {
        return R(x, y, 86, 26, c, { rx: 13 }) + T(x + 43, y + 18, t, { s: s, f: 'var(--' + c + ')', mono: 1 }) + (ok
          ? '<path d="M' + (x + 81) + ',' + (y + 16) + ' l6,7 l12,-15" fill="none" stroke="var(--ok)" stroke-width="3"/>'
          : L(x + 96, y + 4, x + 114, y + 22, 'var(--bad)', null, { w: 3 }) + L(x + 114, y + 4, x + 96, y + 22, 'var(--bad)', null, { w: 3 }));
      }
      var o = Q.one, lk = Q.lk, cp = Q.cup;
      stage.innerHTML = svg(Q.h,
        R(Q.band[0], 96, Q.band[1], 8, 'm', { rx: 3, fill: 'var(--line)' }) +
        G('boxes', '<g transform="translate(0,50)">' + box(Q.bx[0], 22, 'c4', 'char', 1) + box(Q.bx[1], 88, 'c2', 'int', 4) + box(Q.bx[2], 176, 'a', 'double', 8) + '</g>') +
        G('tags', tag(Q.tg1[0], Q.tg1[1], 'ok', 'total2', PH ? 13 : 12, 1) + tag(Q.tg2[0], Q.tg2[1], 'bad', '2total', 13, 0)) +
        // 0단계: 이름표 붙은 상자 하나
        G('one', R(o, 140, 140, 64, 'c2') + T(o + 70, 182, '90', { s: 24, w: 700, f: 'var(--c2)' }) +
          R(o + 32, 112, 76, 26, 'ok', { rx: 13 }) + T(o + 70, 130, 'score', { s: 13, w: 700, f: 'var(--ok)', mono: 1 }) +
          T(o + 70, 228, 'int score = 90;', { s: 14, w: 700, mono: 1 }) + T(o + 116, 130, '← 이름표 = 변수명', { s: 13, a: 'start', f: 'var(--muted)' }) + T(o + 150, 178, '← 값', { s: 13, a: 'start', f: 'var(--muted)' })) +
        // 2단계: 3.9 를 int 상자에 넣으면 .9 가 잘림
        G('t3', T(0, 0, '3', { s: 20, w: 700, f: 'var(--c4)' }), { x: Q.t3[0], y: Q.t3[1] }) +
        G('t9', T(0, 0, '.9', { s: 20, w: 700, f: 'var(--bad)' }), { x: Q.t9[0], y: Q.t9[1] }) +
        G('cutx', T(Q.cut[0], Q.cut[1], 'int a = 3.9;', { s: 14, w: 700, mono: 1, a: 'start' }) + T(Q.cutm[0], Q.cutm[1], '.9 는 버려짐 → a = 3', { s: 14, w: 700, f: 'var(--bad)' })) +
        G('locker', R(lk, 128, 120, 86, 'c2') + L(lk + 60, 128, lk + 60, 214, 'var(--c2)') + '<circle cx="' + (lk + 52) + '" cy="171" r="3" fill="var(--c2)"/>' +
          T(lk + 30, 176, 'c', { s: 15, w: 700, mono: 1, f: 'var(--c2)' }) + T(lk + 90, 180, '3', { s: 22, w: 700, f: 'var(--c2)' }) +
          (PH ? T(lk + 60, 234, 'static = 사물함', { s: Q.lbs, f: 'var(--muted)' }) + T(lk + 60, 252, '(값 유지)', { s: Q.lbs, f: 'var(--muted)' })
            : T(lk + 60, 232, 'static = 사물함 (값 유지)', { s: 12, f: 'var(--muted)' }))) +
        G('cup', '<path d="M' + cp + ',140 L' + (cp + 60) + ',140 L' + (cp + 52) + ',212 L' + (cp + 8) + ',212 Z" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2.2" class="g3-b"/>' +
          T(cp + 30, 168, 'd', { s: 15, w: 700, mono: 1, f: 'var(--c4)' }) + T(cp + 30, 196, '1', { s: 22, w: 700, f: 'var(--c4)' }) +
          (PH ? T(cp + 30, 234, '지역 = 일회용 컵', { s: Q.lbs, f: 'var(--muted)' }) + T(cp + 30, 252, '(매번 새로)', { s: Q.lbs, f: 'var(--muted)' })
            : T(cp + 30, 232, '지역 = 일회용 컵 (매번 새로)', { s: 12, f: 'var(--muted)' }))),
        '', '상자와 이름표 비유', Q.w);
      return eng(stage, [
        { on: 'one', c: '변수는 <b>이름표 붙은 상자</b>입니다. 이름표 score 를 붙인 int 상자에 값 90 이 들어 있습니다.' },
        { on: 'boxes', hl: 'boxes', c: '데이터 타입은 상자의 <b>크기와 모양</b>. C 에서 char 는 1칸, int 는 4칸, double 은 8칸(바이트) 상자입니다.' },
        { on: 'boxes t3 t9 cutx', mv: { t3: Q.t3to, t9: Q.t9to }, c: '실수 3.9 를 <b>정수(int) 상자</b>에 넣으면 3 만 들어가고 소수점 아래 <b>.9 는 잘려</b> 버려집니다(반올림 아님).' },
        { on: 'boxes tags', hl: 'tags', c: '이름표 규칙: 숫자로 시작 불가, 예약어 불가, 대소문자 구분입니다. <b>2total</b> 은 붙일 수 없고 total2 는 됩니다.' },
        { on: 'boxes tags locker cup', dim: 'boxes tags', c: '<b>static</b> 변수는 개인 사물함처럼 함수가 끝나도 값이 남아 1→2→3 이 되고, 지역 변수는 일회용 컵처럼 매번 새로 받아 늘 1 입니다.' },
        // 정리: 모든 그림을 한꺼번에 켜면 상자·글자가 겹쳐서, 정리 문장에 나오는 것(상자·이름표·사물함·컵)만 보인다
        { on: 'boxes tags locker cup', c: '정리: 상자 크기 = 데이터 타입(char·int·double), 이름표 = 변수명 규칙, 사물함 = static, 일회용 컵 = 지역 변수입니다.' }
      ]);
    }
  });

  /* ---------- 4. 언어 특성 · 번역 방식 : 번역가와 동시통역사 ---------- */
  reg('언어 특성 · 번역 방식', {
    title: '번역가와 통역사로 보는 컴파일러 · 인터프리터', speed: 2000,
    init: function (stage) {
      var m = MK(), PH = ph();
      stage.innerHTML = svg(250,
        G('src', paper(18, 92, 56, 66, 'm', 5) + T(46, 178, '원시 코드', { s: 12, w: 700 }), { m: 1 }) +
        G('cmp', '<g transform="translate(140,96)">' + man('c2', '번역가') + '</g>' + L(76, 110, 118, 80, 'var(--c2)', m.c) +
          L(162, 62, 206, 50, 'var(--c2)', m.c) + paper(212, 24, 56, 50, 'c2', 4) + T(240, 92, '번역본(목적 코드)', { s: 11, f: 'var(--c2)', w: 700 })) +
        G('itp', '<g transform="translate(140,226)">' + man('c4', '통역사') + '</g>' + L(76, 150, 118, 192, 'var(--c4)', m.m) +
          R(166, 168, 52, 24, 'c4', { rx: 12 }) + T(192, 185, '1줄', { s: 12, f: 'var(--c4)', w: 700 }) +
          '<g class="g3-bl">' + R(228, 190, 52, 24, 'c4', { rx: 12 }) + T(254, 207, '2줄', { s: 12, f: 'var(--c4)', w: 700 }) + '</g>') +
        G('java', paper(316, 76, 60, 56, 'a', 4) + T(346, 148, '바이트코드', { s: 12, w: 700, f: 'var(--accent)' }) +
          L(380, 100, 410, 76, 'var(--accent)', m.a) + L(380, 104, 432, 112, 'var(--accent)', m.a) + L(380, 108, 410, 150, 'var(--accent)', m.a) +
          '<g transform="translate(436,76)">' + man('a') + '</g><g transform="translate(466,122)">' + man('a') + '</g><g transform="translate(436,170)">' + man('a') + '</g>' +
          (PH ? T(436, 20, 'JVM', { s: 16, w: 700, f: 'var(--accent)' }) + T(454, 70, 'Win', { s: 15, a: 'start', f: 'var(--muted)' }) : T(476, 72, 'JVM·Win', { s: 11, a: 'start', f: 'var(--muted)' })) + T(482, 118, 'Linux', { s: 11, a: 'start', f: 'var(--muted)' }) + T(458, 168, 'Mac', { s: 11, a: 'start', f: 'var(--muted)' })),
        m.defs, '번역 비유');
      return eng(stage, [
        { on: '', c: '원고(원시 코드)를 외국 독자(컴퓨터)에게 전하는 방법을 봅니다.' },
        { on: 'cmp', hl: 'cmp', c: '<b>번역가</b>는 원고 전체를 미리 번역해 번역본(목적 코드)을 만듭니다. 읽을 땐 빠르지만 원고를 고치면 다시 번역해야 합니다 = 컴파일러.' },
        { on: 'cmp itp', dim: 'cmp', hl: 'itp', c: '<b>동시통역사</b>는 한 줄씩 듣고 바로 말합니다. 번역본이 남지 않아 느리지만 중간에 고치기 쉽습니다 = 인터프리터.' },
        { on: 'cmp itp java', dim: 'cmp itp', hl: 'java', c: 'Java 는 먼저 공용어 번역본(<b>바이트코드</b>)을 만들고, 나라마다 있는 낭독자(<b>JVM</b>)가 읽어 줍니다. 그래서 운영체제가 달라도 돌아갑니다.' },
        { on: '*', c: '정리: 번역가 = 컴파일러(C·C++), 동시통역사 = 인터프리터(Python·JavaScript), 공용 번역본 + 낭독자 = 바이트코드 + JVM 입니다.' }
      ]);
    }
  });

  /* ---------- 5. 표준 라이브러리 · 함수 원형 : 공구함과 출연자 안내문 ---------- */
  reg('표준 라이브러리 · 함수 원형', {
    title: '공구함과 안내문으로 보는 라이브러리 · 함수 원형', speed: 2000,
    init: function (stage) {
      var PH = ph(), PY = PH ? 240 : 228; // 폰: 안내문 상자를 키워 셋째 줄을 크게, 공연자는 그만큼 아래로
      function drawer(y, lab, c) { return R(30, y, 150, 38, c) + T(105, y + 24, lab, { s: 12, w: 700, mono: 1 }); }
      stage.innerHTML = svg(240,
        R(20, 20, 170, 180, 'm', { fill: 'var(--paper)' }) + T(105, 218, '공구함 = 라이브러리', { s: 12, w: 700, f: 'var(--muted)' }) +
        G('d1', drawer(30, 'stdio.h 입출력', 'c2'), { m: 1 }) +
        G('d2', drawer(76, 'string.h 문자열', 'c4'), { m: 1 }) +
        G('d3', drawer(122, 'math.h 수학', 'ok'), { m: 1 }) +
        G('tool', R(0, 0, 70, 26, 'c4', { rx: 13 }) + T(35, 18, 'strlen', { s: 12, w: 700, mono: 1, f: 'var(--c4)' }), { x: 110, y: 82 }) +
        G('me', man('a', '나'), { m: 1, x: 250, y: 196 }) +
        G('lang', R(300, 30, 200, 52, 'c2', { fill: 'var(--surface)' }) + T(400, 51, 'java.lang 은 늘 열린 서랍', { s: 12, f: 'var(--c2)', w: 700 }) +
          T(400, 71, 'Python: import math', { s: 12, f: 'var(--muted)', mono: 1 })) +
        G('board', R(296, 104, 208, PH ? 80 : 66, 'a', { fill: 'var(--surface)' }) + T(400, 124, '출연 예정 안내문', { s: 12, w: 700, f: 'var(--accent)' }) +
          T(400, PH ? 148 : 146, 'int add(int, int);', { s: 13, mono: 1 }) + T(400, PH ? 173 : 162, '정수 둘 받아 정수 냄', { s: PH ? 16 : 11, f: 'var(--muted)' })) +
        G('perf', man('ok', 'add 본 공연'), { x: 440, y: PY }),
        '', '공구함과 안내문 비유').replace('0 0 520 240', PH ? '0 0 520 264' : '0 0 520 252');
      return eng(stage, [
        { on: '', c: '라이브러리는 자주 쓰는 공구를 모아 둔 <b>공구함</b>입니다. 서랍(헤더 파일·패키지)마다 공구(함수)가 들어 있습니다.' },
        { on: 'tool', hl: 'd2', mv: { tool: [222, 120] }, c: '문자열 길이가 필요하면 string.h 서랍에서 <b>strlen</b> 을 꺼내 씁니다. 직접 만들 필요가 없습니다.' },
        { on: 'tool lang', hl: 'lang', mv: { tool: [222, 120] }, c: 'Java 는 java.lang 서랍이 늘 열려 있어 import 없이 쓰고, Python 은 <b>import</b> 로 필요한 서랍을 엽니다.' },
        { on: 'tool lang board', dim: 'lang', hl: 'board', mv: { tool: [222, 120] }, c: '함수 원형은 공연 전에 붙이는 <b>출연자 안내문</b>입니다. 이름과 받는 것·내는 것만 먼저 알리고 몸체는 없습니다.' },
        { on: 'tool lang board perf', dim: 'lang', mv: { tool: [222, 120], perf: [440, PY] }, c: '실제 공연(함수 정의)은 뒤에 나와도 됩니다. 컴파일러는 안내문을 보고 add(3, 4) 호출이 맞는지 미리 확인합니다.' },
        { on: '*', mv: { tool: [222, 120] }, c: '정리: 공구함 = 라이브러리, 서랍 = 헤더·패키지, 공구 = 함수, 안내문 = 함수 원형(프로토타입)입니다.' }
      ]);
    }
  });

  /* ---------- 6. 입출력 · 예외 처리 : 문자 봉투와 줄타기 안전망 ---------- */
  reg('입출력 · 예외 처리', {
    title: '봉투와 줄타기 안전망으로 보는 입출력 · 예외 처리', speed: 1900,
    init: function (stage) {
      var m = MK(), PH = ph();
      // 폰: 봉투·숫자 상자를 높이고 글자를 키움, 키보드는 그만큼 아래로
      var eh = PH ? 44 : 38, ly = PH ? 64 : 54, ay = PH ? 122 : 119, ky = PH ? 174 : 160;
      stage.innerHTML = svg(240,
        G('kbd', R(16, ky, 96, 34, 'm') + T(64, ky + 22, '키보드', { s: 12, w: 700 }), { m: 1 }) +
        G('env', R(0, 0, 60, eh, 'c4', { rx: 3 }) + '<path d="M0,0 L30,' + (PH ? 16 : 20) + ' L60,0" fill="none" stroke="var(--c4)" stroke-width="2"/>' +
          T(30, PH ? 38 : 33, '"42"', { s: PH ? 16.5 : 12, w: 700, mono: 1, f: 'var(--c4)' }) + T(30, ly, 'str 봉투', { s: PH ? 16 : 11, f: 'var(--muted)' }), { x: 34, y: 100 }) +
        G('num', R(0, 0, 50, eh, 'c2') + T(25, PH ? 28 : 25, '42', { s: 15, w: 700, f: 'var(--c2)' }) + T(25, ly, 'int', { s: PH ? 16 : 11, f: 'var(--muted)' }), { x: 120, y: 100 }) +
        L(98, ay, 116, ay, 'var(--muted)', m.m).replace('<line', '<line data-o="arr"') +
        G('rope', L(190, 96, 470, 96, 'var(--ink)', null, { w: 2.5 }) + R(176, 96, 14, 126, 'm', { rx: 2 }) + R(470, 96, 14, 126, 'm', { rx: 2 }) +
          T(240, 88, 'try', { s: 13, w: 700, f: 'var(--accent)', mono: 1 })) +
        G('net', '<path d="M200,196 Q330,226 460,196" fill="none" stroke="var(--ok)" stroke-width="2.6" stroke-dasharray="5 4" class="g3-b"/>' +
          T(330, 236, 'except / catch = 그물', { s: 12, w: 700, f: 'var(--ok)' })) +
        G('bow', R(430, 6, 84, 30, 'a', { rx: 15 }) + T(472, 26, 'finally 인사', { s: 12, w: 700, f: 'var(--accent)' })) +
        G('walker', man('a'), { x: 250, y: 96 }),
        m.defs, '줄타기 비유').replace('0 0 520 240', PH ? '0 0 520 256' : '0 0 520 252');
      return eng(stage, [
        { on: 'env', c: '키보드로 들어온 값은 늘 <b>문자 봉투</b>에 담겨 옵니다. Python input() 이 숫자를 쳐도 문자열을 주는 이유입니다.' },
        { on: 'env num arr', hl: 'num', c: '숫자로 계산하려면 봉투를 뜯어 숫자로 바꿔야 합니다: <b>int(input())</b>. 출력은 print·printf 로 내보냅니다.' },
        { on: 'env num arr rope walker', dim: 'env num arr', mv: { walker: [320, 96] }, c: '이제 위험할 수 있는 작업을 줄 위에서 합니다. 이 구간이 <b>try</b> 블록입니다.' },
        { on: 'env num arr rope walker net', dim: 'env num arr', hl: 'net', mv: { walker: [330, 206] }, c: '발을 헛디뎌도(0 으로 나누기) 그물이 받아 줘서 공연이 멈추지 않습니다 = <b>except / catch</b>.' },
        { on: 'env num arr rope walker net bow', dim: 'env num arr', hl: 'bow', mv: { walker: [472, 96] }, c: '떨어졌든 아니든 마지막 인사는 반드시 합니다 = <b>finally</b>. 예외가 없을 때만 하는 일은 Python 의 else 입니다.' },
        { on: '*', mv: { walker: [472, 96] }, c: '정리: 문자 봉투 = input() 의 문자열, 줄 = try, 그물 = except·catch, 마지막 인사 = finally 입니다.' }
      ]);
    }
  });

  /* ---------- 7. 운영체제 종류 · 환경변수 : 집과 냉장고 메모 ---------- */
  reg('운영체제 종류 · 환경변수', {
    title: '집과 냉장고 메모로 보는 운영체제 · 환경변수', speed: 2000,
    init: function (stage) {
      var m = MK(), PH = ph();
      // 폰: 폭 400 viewBox. 집 세 채를 위 한 줄로 넓게, 냉장고는 오른쪽 아래, 서랍·부모·자식은 왼쪽 아래 (글자 13 단위 = 폰 약 12px)
      var hw = PH ? 112 : 80, ls = PH ? 13 : 11;
      function house(x, c, lab, sub) {
        var k = COL[c], cx = x + hw / 2;
        return '<polygon points="' + (x - 6) + ',70 ' + cx + ',36 ' + (x + hw + 6) + ',70" fill="' + k[1] + '" stroke="' + k[0] + '" stroke-width="2" stroke-linejoin="round" class="g3-b"/>' +
          R(x, 70, hw, 56, c, { rx: 2, fill: 'var(--surface)' }) + T(cx, PH ? 93 : 92, lab, { s: PH ? 13.5 : 12, w: 700, f: k[0] }) + T(cx, PH ? 114 : 112, sub, { s: ls, f: 'var(--muted)' });
      }
      var fx = PH ? 226 : 346, fy = PH ? 160 : 30, dy = fy + 82, hx = PH ? [14, 144, 274] : [20, 130, 240];
      // 서랍 (/bin, /usr/bin) 과 설명 글, 부모·자식 위치
      var D = PH ? { b: [10, 206], u: [80, 206], tx: [110, 194], ar: [fx + 2, dy + 13, 164, 214], par: [40, 336], ch: [118, 336] }
        : { b: [150, 150], u: [220, 150], tx: [225, 142], ar: [350, 125, 304, 160], par: [60, 210], ch: [120, 210] };
      stage.innerHTML = svg(PH ? 362 : 240,
        G('houses', house(hx[0], 'c2', 'Windows', '개인용 GUI') + house(hx[1], 'ok', 'UNIX·Linux', '다중 사용자') + house(hx[2], 'c4', 'Android', '리눅스 커널')) +
        G('fridge', R(fx, fy, 166, 186, 'm', { fill: 'var(--paper)' }) + L(fx, fy + 70, fx + 166, fy + 70, 'var(--line)') + T(fx + 83, fy - 8, '냉장고 메모 = 환경변수', { s: PH ? 13 : 12, w: 700, f: 'var(--muted)' }) +
          R(fx + 8, dy, 152, 26, 'a', { rx: 4 }) + T(fx + 84, dy + 18, 'PATH=/bin:/usr/bin', { s: PH ? 13 : 11, mono: 1 }) +
          R(fx + 8, dy + 34, 152, 26, 'c2', { rx: 4 }) + T(fx + 84, dy + 52, 'HOME=/home/kim', { s: PH ? 13 : 11, mono: 1 }) +
          R(fx + 8, dy + 68, 152, 26, 'm', { rx: 4, dash: '4 3' }) + T(fx + 84, dy + 86, 'A=1 (export 안 함)', { s: PH ? 13 : 11, mono: 1, f: 'var(--muted)' })) +
        G('drawers', R(D.b[0], D.b[1], 60, 26, 'a', { fill: 'var(--surface)' }) + T(D.b[0] + 30, D.b[1] + 18, '/bin', { s: PH ? 13 : 12, mono: 1 }) +
          R(D.u[0], D.u[1], 80, 26, 'a', { fill: 'var(--surface)' }) + T(D.u[0] + 40, D.u[1] + 18, '/usr/bin', { s: PH ? 13 : 12, mono: 1 }) +
          L(D.ar[0], D.ar[1], D.ar[2], D.ar[3], 'var(--accent)', m.a) + T(D.tx[0], D.tx[1], 'ls 실행 파일을 여기서 찾음', { s: PH ? 13 : 12, f: 'var(--accent)' })) +
        G('parent', man('c2', '부모'), { m: 1, x: D.par[0], y: D.par[1] }) +
        G('child', man('ok', '자식') + R(20, -36, 78, 22, 'a', { rx: 4 }) + T(59, -21, 'PATH·HOME', { s: PH ? 13 : 11, mono: 1 }), { x: D.ch[0], y: D.ch[1] }),
        m.defs, '집과 메모 비유', PH ? 400 : 520);
      return eng(stage, [
        { on: 'houses', c: '운영체제는 <b>집의 설계 방식</b>입니다. Windows 는 개인용 GUI, UNIX·Linux 는 여럿이 쓰는 서버용, Android 는 리눅스 뼈대 위의 모바일 집입니다.' },
        { on: 'houses fridge', dim: 'houses', hl: 'fridge', c: '집 안 냉장고에 붙은 <b>메모</b>가 환경변수입니다. 모두 "이름=값" 모양입니다.' },
        { on: 'houses fridge drawers', dim: 'houses', c: '명령 ls 를 부르면 <b>PATH</b> 메모에 적힌 서랍을 차례로 열어 실행 파일을 찾습니다.' },
        { on: 'houses fridge child', dim: 'houses', hl: 'child', c: '아이(자식 프로세스)가 새로 시작할 때는 <b>export</b> 된 메모만 복사해 갑니다. 점선 메모 A=1 은 따라가지 않습니다.' },
        { on: 'houses fridge drawers child', c: '정리: 집 = 운영체제 종류, 냉장고 메모 = 환경변수(PATH·HOME), 메모 복사 = 자식 프로세스 상속(export)입니다.' }
      ]);
    }
  });

  /* ---------- 8. 쉘 스크립트 (Bash) : 요리 순서 카드 ---------- */
  reg('쉘 스크립트 (Bash)', {
    title: '요리 순서 카드로 보는 쉘 스크립트', speed: 1800,
    init: function (stage) {
      var PH = ph(); // 폰: 전 장수·성공 표시 글자를 크게 (성공 표시는 넓힘)
      var lines = ['#!/bin/bash', 'n=3', 'if [ $n -gt 2 ]; then', '  echo "큰 팬"; fi', 'for i in 1 2 3; do', '  echo "전 $i장"', 'done'];
      var card = R(16, 16, 228, 208, 'm', { fill: 'var(--surface)' }) +
        lines.map(function (t, k) { return T(30, 44 + k * 27, t, { s: 12.5, a: 'start', mono: 1 }); }).join('');
      var cakes = [0, 1, 2].map(function (k) {
        return G('ck' + k, '<ellipse cx="' + (380 + k * 40) + '" cy="200" rx="18" ry="8" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2" class="g3-b"/>' +
          T(380 + k * 40, PH ? 225 : 222, (k + 1) + '장', { s: PH ? 16 : 11, f: 'var(--muted)' }));
      }).join('');
      stage.innerHTML = svg(240,
        card +
        G('ptr', R(0, 0, 228, 24, 'a', { rx: 4, fill: 'none', sw: 2.6 }), { m: 1, x: 16, y: 26 }) +
        G('cook', man('c2', 'bash'), { m: 1, x: 290, y: 120 }) +
        G('jar', R(0, 0, 52, 46, 'ok') + T(26, 20, 'n', { s: 13, w: 700, mono: 1, f: 'var(--ok)' }) + T(26, 39, '3', { s: 15, w: 700 }), { x: 330, y: 30 }) +
        G('taste', R(0, 0, 118, 30, 'c2', { rx: 15 }) + T(59, 20, '3 > 2 ? 참', { s: 12, w: 700, f: 'var(--c2)' }), { x: 394, y: 38 }) +
        G('pan', R(0, 0, 90, 26, 'c4') + T(45, 18, '큰 팬', { s: 12, w: 700, f: 'var(--c4)' }), { x: 410, y: 106 }) +
        cakes +
        G('done', R(0, 0, PH ? 124 : 96, 30, 'ok', { rx: 15, fill: 'var(--ok-soft)' }) + T(PH ? 62 : 48, PH ? 21 : 20, '$? = 0 성공', { s: PH ? 16 : 12, w: 700, f: 'var(--ok)', mono: 1 }), { x: PH ? 262 : 270, y: 150 }),
        '', '요리 카드 비유').replace('0 0 520 240', PH ? '0 0 520 244' : '0 0 520 240');
      function at(k) { return [16, 26 + k * 27]; }
      return eng(stage, [
        { on: '', mv: { ptr: at(0) }, c: '쉘 스크립트는 bash 요리사가 위에서부터 읽는 <b>요리 순서 카드</b>입니다. 첫 줄 #!/bin/bash 는 "bash 가 읽을 카드" 표시입니다.' },
        { on: 'jar', hl: 'jar', mv: { ptr: at(1) }, c: '<b>n=3</b> 은 통에 이름표 n 을 붙이고 3 을 넣는 것입니다. = 양옆에 빈칸이 있으면 안 되고, 꺼낼 땐 $n 이라고 씁니다.' },
        { on: 'jar taste pan', hl: 'taste', mv: { ptr: at(2) }, c: '맛을 보고 갈래를 나눕니다. <b>[ $n -gt 2 ]</b> 는 "n 이 2 보다 큰가?" 이고, if 는 <b>fi</b> 로 닫습니다.' },
        { on: 'jar taste pan ck0 ck1 ck2', dim: 'taste', mv: { ptr: at(4) }, c: '<b>for … do … done</b> 은 같은 동작을 정해진 만큼 되풀이합니다. 전을 1장, 2장, 3장 부칩니다.' },
        { on: 'jar taste pan ck0 ck1 ck2 done', dim: 'taste', hl: 'done', mv: { ptr: at(6) }, c: '카드를 끝까지 마치면 성공 표시 <b>0</b> 을 남깁니다. 직전 명령의 결과는 <b>$?</b> 로 확인합니다.' },
        { on: '*', mv: { ptr: at(6) }, c: '정리: 카드 = 스크립트 파일, 요리사 = 쉘(bash), 이름표 통 = 변수, 맛보기 = if·test, 반복 부치기 = for·while 입니다.' }
      ]);
    }
  });

  /* ---------- 9. 인터넷 구성 · 웹서버 · WAS : 전화번호부와 식당 ---------- */
  reg('인터넷 구성 · 웹서버 · WAS', {
    title: '전화번호부와 식당으로 보는 인터넷 · 웹서버 · WAS', speed: 2000,
    init: function (stage) {
      var m = MK(), PH = ph(); // 폰: 전화번호부·메뉴판을 키워 글자를 크게, 홀 직원은 오른쪽으로 조금
      stage.innerHTML = svg(240,
        L(10, 222, 510, 222, 'var(--line)', null, { w: 2 }) +
        G('guest', man('a', '손님'), { m: 1, x: 40, y: 206 }) +
        (PH ? G('book', paper(6, 24, 100, 74, 'c2', 0) + T(56, 43, '전화번호부', { s: 13, w: 700, f: 'var(--c2)' }) +
            T(56, 66, 'shop.kr', { s: 16.5, mono: 1 }) + T(56, 88, '→ 1.2.3.4', { s: 16.5, mono: 1 }) + T(56, 114, 'DNS', { s: 13, w: 700, f: 'var(--c2)' }))
          : G('book', paper(8, 30, 96, 56, 'c2', 0) + T(56, 50, '전화번호부', { s: 13, w: 700, f: 'var(--c2)' }) +
            T(56, 66, 'shop.kr', { s: 12, mono: 1 }) + T(56, 80, '→ 1.2.3.4', { s: 12, mono: 1 }) + T(56, 104, 'DNS', { s: 13, w: 700, f: 'var(--c2)' }))) +
        G('road', '<path d="M70,180 C120,120 150,200 200,150" fill="none" stroke="var(--muted)" stroke-width="2.4" stroke-dasharray="6 5" marker-end="url(#' + m.m + ')"/>' +
          '<circle cx="132" cy="160" r="12" fill="var(--surface)" stroke="var(--muted)" stroke-width="2" class="g3-b"/>' + T(132, 196, '라우터', { s: 13, f: 'var(--muted)' })) +
        R(210, 40, 296, 182, 'm', { fill: 'var(--paper)' }) + T(358, 60, '식당 (서버)', { s: 13, w: 700, f: 'var(--muted)' }) +
        G('hall', '<g transform="translate(' + (PH ? 258 : 250) + ',198)">' + man('c4', '홀=웹서버') + '</g>', { m: 1 }) +
        G('chef', '<g transform="translate(360,198)">' + man('ok', '주방=WAS') + '</g>', { m: 1 }) +
        G('store', R(440, 140, 56, 70, 'c2') + T(468, 168, '창고', { s: 14, w: 700, f: 'var(--c2)' }) + T(468, 190, 'DB', { s: 14, w: 700, f: 'var(--c2)' }), { m: 1 }) +
        G('menu', R(0, 0, PH ? 60 : 44, 30, 'c4', { rx: 4 }) + T(PH ? 30 : 22, PH ? 22 : 21, '메뉴판', { s: PH ? 16.5 : 12, w: 700, f: 'var(--c4)' }), { x: 230, y: 120 }) +
        G('dish', '<ellipse cx="22" cy="14" rx="24" ry="11" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2" class="g3-b"/>' + T(22, 19, '요리', { s: 13, w: 700, f: 'var(--ok)' }), { x: 340, y: 110 }) +
        G('fetch', L(436, 170, 392, 170, 'var(--c2)', m.c) + T(414, 160, '재료', { s: 13, f: 'var(--c2)' })),
        m.defs, '식당 비유');
      return eng(stage, [
        { on: '', c: '손님(브라우저)은 식당 이름만 압니다. 인터넷은 이런 식당(서버)들이 <b>TCP/IP</b> 라는 공통 길로 이어진 망입니다.' },
        { on: 'book', hl: 'book', c: '먼저 전화번호부(<b>DNS</b>)에서 이름 shop.kr 로 번호(IP 주소)를 찾습니다.' },
        { on: 'book road', dim: 'book', hl: 'road', c: '갈림길마다 길 안내(<b>라우터</b>)를 받아 식당에 도착합니다.' },
        { on: 'book road menu', dim: 'book road', hl: 'hall', mv: { menu: [100, 120] }, c: '메뉴판처럼 <b>미리 준비된 것</b>(HTML·이미지)은 홀 직원이 바로 줍니다 = 웹서버(Apache·Nginx·IIS).' },
        { on: 'book road menu dish fetch', dim: 'book road', hl: 'chef', mv: { menu: [100, 120], dish: [110, 80] }, c: '주문 요리는 주방장이 창고(DB)에서 재료를 꺼내 그때그때 만듭니다 = <b>WAS</b>(Tomcat·JEUS)의 동적 콘텐츠.' },
        { on: '*', mv: { menu: [100, 120], dish: [110, 80] }, c: '정리: 전화번호부 = DNS, 길 안내 = 라우터, 홀 직원 = 웹서버(정적), 주방장 = WAS(동적), 창고 = DB서버입니다.' }
      ]);
    }
  });

  /* ---------- 10. DB서버 · 패키지 관리 : 창고 출입문과 택배 ---------- */
  reg('DB서버 · 패키지 관리', {
    title: '창고와 택배로 보는 DB서버 · 패키지 관리', speed: 2000,
    init: function (stage) {
      var m = MK(), PH = ph(); // 폰: JDBC·ODBC 두 줄, 주문표·트럭·부품 상자를 넓혀 글자를 크게
      stage.innerHTML = svg(240,
        L(10, 222, 510, 222, 'var(--line)', null, { w: 2 }) +
        G('wh', '<polygon points="14,80 115,36 216,80" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2" stroke-linejoin="round" class="g3-b"/>' +
          R(20, 80, 190, 142, 'c2', { rx: 2, fill: 'var(--surface)' }) + T(115, 104, 'DB서버 (MySQL)', { s: 13, w: 700, f: 'var(--c2)' }) +
          R(90, 150, 50, 72, 'c2', { rx: 3 }) + T(115, 142, '문 3306', { s: 12, w: 700, mono: 1, f: 'var(--c2)' }), { m: 1 }) +
        G('app', R(0, 0, 60, 30, 'a', { rx: 9 }) + T(30, 20, '앱', { s: 12, w: 700, f: 'var(--accent)' }) +
          '<circle cx="12" cy="32" r="5" fill="var(--ink)"/><circle cx="48" cy="32" r="5" fill="var(--ink)"/>', { x: 230, y: 180 }) +
        G('jdbc', PH ? T(176, 154, 'JDBC', { s: 16, f: 'var(--accent)', w: 700 }) + T(176, 173, 'ODBC', { s: 16, f: 'var(--accent)', w: 700 }) : T(176, 170, 'JDBC·ODBC', { s: 11, f: 'var(--accent)', w: 700 })) +
        G('me', man('a', '나'), { m: 1, x: 470, y: 206 }) +
        G('order', R(0, 0, PH ? 178 : 150, 28, 'm', { rx: 14, fill: 'var(--surface)' }) + T(PH ? 89 : 75, PH ? 20 : 19, 'apt install nginx', { s: PH ? 16.5 : 12, mono: 1 }), { x: PH ? 328 : 340, y: 120 }) +
        G('truck', R(0, 0, PH ? 116 : 90, 40, 'c4', { rx: 8 }) + T(PH ? 58 : 45, PH ? 26 : 25, '패키지 관리자', { s: PH ? 16 : 11, w: 700, f: 'var(--c4)' }) +
          '<circle cx="18" cy="42" r="6" fill="var(--ink)"/><circle cx="' + (PH ? 98 : 72) + '" cy="42" r="6" fill="var(--ink)"/>', { x: 290, y: 30 }) +
        G('pkg', R(0, 0, 54, 40, 'ok') + T(27, 25, 'nginx', { s: 12, w: 700, f: 'var(--ok)', mono: 1 }), { x: 300, y: 30 }) +
        (PH ? G('dep', R(0, 0, 50, 28, 'm', { rx: 4 }) + T(25, 20, 'lib1', { s: 16, mono: 1 }) + R(56, 0, 50, 28, 'm', { rx: 4 }) + T(81, 20, 'lib2', { s: 16, mono: 1 }) +
            T(53, 48, '의존성', { s: 16, w: 700, f: 'var(--muted)' }), { x: 360, y: 30 })
          : G('dep', R(0, 0, 40, 26, 'm', { rx: 4 }) + T(20, 17, 'lib1', { s: 10.5, mono: 1 }) + R(46, 0, 40, 26, 'm', { rx: 4 }) + T(66, 17, 'lib2', { s: 10.5, mono: 1 }) +
            T(43, 42, '의존성', { s: 11, w: 700, f: 'var(--muted)' }), { x: 360, y: 30 })),
        m.defs, '창고와 택배 비유');
      var DP = PH ? [348, 162] : [350, 168];
      return eng(stage, [
        { on: '', c: 'DB서버는 데이터를 보관하는 <b>큰 창고</b>입니다. 창고마다 출입문 번호(포트)가 정해져 있습니다(MySQL 3306, Oracle 1521).' },
        { on: 'app jdbc', hl: 'app', mv: { app: [146, 180] }, c: '프로그램은 정해진 문으로 들어가 데이터를 넣고 꺼냅니다. 이 연결 규격이 <b>JDBC</b>(Java)·<b>ODBC</b> 입니다.' },
        { on: 'app jdbc order truck', dim: 'app jdbc', hl: 'order', mv: { app: [146, 180] }, c: '프로그램 설치는 택배 주문과 같습니다. "apt install nginx" 한 줄로 주문합니다.' },
        { on: 'app jdbc order truck pkg dep', dim: 'app jdbc order', hl: 'dep', mv: { app: [146, 180], truck: [290, 30], pkg: [290, 160], dep: DP }, c: '패키지 관리자는 nginx 가 쓰는 부품 상자(<b>의존성</b>)까지 알아서 함께 배달하고, 나중에 업데이트·삭제도 맡습니다.' },
        { on: '*', mv: { app: [146, 180], pkg: [290, 160], dep: DP }, c: '정리: 창고 = DB서버(DBMS), 문 번호 = 포트, 택배 회사 = 패키지 관리자(apt·yum·pip·npm), 딸린 부품 = 의존성입니다.' }
      ]);
    }
  });
})();
