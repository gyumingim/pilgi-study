// 과목 4 (정보시스템 구축관리) 출제기준 빈 곳 카드 그림 비유 장면. 규격: GAP_GUIDE.md, SCENES_GUIDE.md
(function () {
  var css = document.createElement('style');
  css.textContent = [
    '.g4-it{transition:transform .7s ease,opacity .5s}',
    '.g4-it.h{opacity:0;pointer-events:none}',
    '.g4-it.d{opacity:.25}',
    '.g4-it.l .g4-b{stroke:var(--bad);stroke-width:3.5}',
    '.g4-it.k .g4-b{stroke:var(--ok);stroke-width:3.5}',
    '.g4-it.p{animation:g4p .8s ease-in-out infinite alternate}',
    '@keyframes g4p{from{opacity:.35}to{opacity:1}}',
    '.g4-t{font-family:inherit}'
  ].join('');
  document.head.appendChild(css);
  window.AnimExtra = window.AnimExtra || [];

  /* ---------- 그리기 도우미 ---------- */
  var COL = {
    a: ['var(--accent)', 'var(--accent-soft)'], c2: ['var(--c2)', 'var(--c2-soft)'], c3: ['var(--c3)', 'var(--surface)'],
    c4: ['var(--c4)', 'var(--c4-soft)'], ok: ['var(--ok)', 'var(--ok-soft)'], bad: ['var(--bad)', 'var(--bad-soft)'],
    m: ['var(--muted)', 'var(--surface)']
  };
  function Tx(x, y, s, o) {
    o = o || {};
    var lines = String(s).split('|'), fs = o.fs || 13, out = '';
    var y0 = y - (lines.length - 1) * fs * 0.6;
    lines.forEach(function (ln, k) {
      out += '<text class="g4-t" x="' + x + '" y="' + (y0 + k * fs * 1.2) + '" font-size="' + fs + '" text-anchor="' + (o.anc || 'middle') +
        '" fill="' + (o.col || 'var(--ink)') + '"' + (o.b ? ' font-weight="700"' : '') + '>' + ln + '</text>';
    });
    return out;
  }
  function R(x, y, w, h, c, o) {
    o = o || {}; c = COL[c || 'm'];
    return '<rect class="g4-b" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r == null ? 8 : o.r) +
      '" fill="' + (o.nofill ? 'none' : c[1]) + '" stroke="' + c[0] + '" stroke-width="2"' + (o.dash ? ' stroke-dasharray="6 4"' : '') + '/>';
  }
  function Box(x, y, w, h, c, label, fs, o) {
    fs = fs || 13; o = o || {};
    return R(x, y, w, h, c, o) + Tx(x + w / 2, y + h / 2 + fs * 0.36, label, { fs: fs, b: o.b, col: o.col });
  }
  function P(x, y, c) { // 사람: 머리 중심 (x,y)
    c = COL[c || 'c2'];
    return '<circle class="g4-b" cx="' + x + '" cy="' + y + '" r="9" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="2"/>' +
      '<rect class="g4-b" x="' + (x - 11) + '" y="' + (y + 12) + '" width="22" height="28" rx="8" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="2"/>';
  }
  function Env(label, c, ph) { // 편지: 원점 기준 34x22 (ph: 폰이면 아래 글자 크게)
    c = COL[c || 'a'];
    return '<rect class="g4-b" x="0" y="0" width="34" height="22" rx="3" fill="var(--surface)" stroke="' + c[0] + '" stroke-width="2"/>' +
      '<polyline points="0,0 17,12 34,0" fill="none" stroke="' + c[0] + '" stroke-width="2"/>' + Tx(17, ph ? 40 : 36, label, { fs: ph ? 17 : 11, col: c[0], b: 1 });
  }
  function Ln(x1, y1, x2, y2, o) {
    o = o || {};
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (o.col || 'var(--line)') + '" stroke-width="' + (o.w || 2) +
      '"' + (o.dash === false ? '' : ' stroke-dasharray="5 4"') + ' stroke-linecap="round"/>';
  }

  /* ---------- 장면 엔진: 단계마다 각 요소의 위치·상태를 통째로 정함 (draw(i) 는 i 만 봄) ---------- */
  // items: {id, g, x, y, h(기본 숨김)} / steps: [캡션, {id: [x, y, '플래그'] 또는 '플래그'}]
  // 플래그: h 숨김, s 보임, d 흐리게, l 빨간 강조, k 초록 강조, p 깜빡임
  // H · bg · items 는 값 또는 function(PH) (PH = 폰 화면이면 true)
  function scene(key, title, speed, H0, bg0, items0, steps) {
    window.AnimExtra.push([key, {
      title: title, speed: speed,
      init: function (stage) {
        // 폰(폭 600 이하)이면 장면이 함수로 준 폰 배치(글자 크게)를 쓴다. PH 는 카드를 열 때마다 다시 정함
        var PH = !!(window.matchMedia && matchMedia('(max-width:600px)').matches);
        var H = typeof H0 === 'function' ? H0(PH) : H0, bg = typeof bg0 === 'function' ? bg0(PH) : bg0;
        var items = typeof items0 === 'function' ? items0(PH) : items0;
        stage.innerHTML = '<svg viewBox="0 0 520 ' + H + '" class="svg" role="img" aria-label="' + title + '">' + bg +
          items.map(function (it) { return '<g class="g4-it" data-id="' + it.id + '">' + it.g + '</g>'; }).join('') + '</svg>';
        var els = {};
        [].forEach.call(stage.querySelectorAll('.g4-it'), function (e) { els[e.getAttribute('data-id')] = e; });
        return {
          n: steps.length,
          draw: function (i) {
            var st = steps[i][1];
            items.forEach(function (it) {
              var s = st[it.id], x = it.x || 0, y = it.y || 0, f = '';
              if (typeof s === 'string') f = s;
              else if (s) { if (s[0] != null) x = s[0]; if (s[1] != null) y = s[1]; f = s[2] || ''; }
              var hide = f.indexOf('h') >= 0 || (it.h && s === undefined);
              var cls = 'g4-it' + (hide ? ' h' : '');
              'dlkp'.split('').forEach(function (c) { if (!hide && f.indexOf(c) >= 0) cls += ' ' + c; });
              var e = els[it.id];
              e.setAttribute('class', cls);
              e.style.transform = 'translate(' + x + 'px,' + y + 'px)';
            });
            return steps[i][0];
          }
        };
      }
    }]);
  }

  /* ===== 1. 네트워크 장비: 우편물 배달 ===== */
  (function () {
    var room = function (k) { return 20 + k * 52; };
    var envs = { a1: 'A', a2: 'A', a3: 'A', b: '방2', r: 'IP', n1: '1', n2: '2', n3: '3' };
    function its(ph) {
      var a = base.slice();
      Object.keys(envs).forEach(function (k) { a.push({ id: k, h: 1, x: 60, y: 108, g: Env(envs[k], k === 'r' ? 'c4' : 'a', ph) }); });
      return a;
    }
    var bg = P(40, 92, 'c2') + Tx(40, 158, '보내는 쪽') +
      Ln(320, 120, 400, 40) + Ln(320, 120, 400, 92) + Ln(320, 120, 400, 144) + Ln(320, 120, 380, 206) + Ln(64, 118, 200, 120);
    var base = [
      { id: 'r0', g: Box(400, room(0), 100, 40, 'm', '방 1') },
      { id: 'r1', g: Box(400, room(1), 100, 40, 'm', '방 2') },
      { id: 'r2', g: Box(400, room(2), 100, 40, 'm', '방 3') },
      { id: 'tw', g: Box(380, 186, 130, 40, 'c4', '다른 동네') },
      { id: 'd0', g: Box(200, 95, 120, 50, 'm', '중계 장비', 14, { b: 1 }) },
      { id: 'dh', h: 1, g: Box(200, 95, 120, 50, 'c2', '허브 (1계층)', 14, { b: 1 }) },
      { id: 'ds', h: 1, g: Box(200, 95, 120, 50, 'a', 'L2 스위치', 14, { b: 1 }) },
      { id: 'dr', h: 1, g: Box(200, 95, 120, 50, 'c4', '라우터 (3계층)', 14, { b: 1 }) },
      { id: 'dl', h: 1, g: Box(200, 95, 120, 50, 'ok', 'L4 · L7 스위치', 14, { b: 1 }) }
    ];
    scene('네트워크 장비 · L2~L7 스위치', '우편물 배달로 보는 네트워크 장비', 1900, 240, bg, its, [
      ['편지를 보내면 가운데 <b>중계 장비</b>가 어디로 보낼지 정합니다. 장비마다 보는 정보가 다릅니다.', { d0: '' }],
      ['<b>허브</b>는 받은 편지를 복사해 연결된 <b>모든 방</b>에 뿌립니다. 상관없는 방도 다 받습니다.',
        { d0: 'h', dh: '', a1: [356, room(0) + 6], a2: [356, room(1) + 6], a3: [356, room(2) + 6] }],
      ['<b>L2 스위치</b>는 방 번호 장부(<b>MAC 주소</b> 표)를 보고 <b>방 2</b>에만 전달합니다.',
        { d0: 'h', ds: '', b: [356, room(1) + 6], r1: 'k' }],
      ['<b>라우터</b>는 편지의 <b>주소(IP)</b>를 보고 다른 동네로 가는 길을 골라 보냅니다.',
        { d0: 'h', dr: '', r: [336, 194], tw: 'k' }],
      ['<b>L4·L7 스위치</b>는 창구 번호(포트)나 편지 내용(URL)까지 읽고 손님을 여러 방(서버)에 <b>골고루 나눕니다</b>.',
        { d0: 'h', dl: '', n1: [356, room(0) + 6], n2: [356, room(1) + 6], n3: [356, room(2) + 6] }],
      ['정리: 편지 = 프레임·패킷, 모두에게 복사 = <b>허브</b>, 방 번호 = MAC(<b>L2 스위치</b>), 동네 주소 = IP(<b>라우터</b>), 창구 번호·내용 = 포트·URL(<b>L4·L7</b>). 큰 동네 한가운데 대형 분류소 = <b>백본 스위치</b>.',
        { d0: '' }]
    ]);
  })();

  /* ===== 2. SW 개발보안 정책: 내진 설계 ===== */
  (function () {
    var bg = Ln(130, 210, 290, 210, { dash: false, col: 'var(--muted)', w: 3 });
    var items = function (ph) { return [
      { id: 'plan', g: ph ? Box(12, 26, 122, 76, 'a', '설계도|(보안 요구)', 17) : Box(20, 30, 100, 64, 'a', '설계도|(보안 요구)', 13) },
      { id: 'f1', h: 1, g: Box(150, 170, 120, 38, 'c2', '1층 + 보강') },
      { id: 'f2', h: 1, g: Box(150, 130, 120, 38, 'c2', '2층 + 보강') },
      { id: 'f3', h: 1, g: Box(150, 90, 120, 38, 'c2', '3층 + 보강') },
      { id: 'bd', h: 1, g: P(330, 150, 'c2') + Tx(330, 210, '시공사') },
      { id: 'ins', h: 1, g: P(410, 150, 'c4') + Tx(410, 210, '감리') + Box(380, 100, 60, 26, 'c4', '점검', 12) },
      { id: 'c1', h: 1, g: ph ? R(300, 22, 50, 26, 'ok') + Tx(358, 41, '지을 때 보강', { anc: 'start', fs: 17 }) : R(300, 30, 50, 20, 'ok') + Tx(360, 45, '지을 때 보강', { anc: 'start', fs: 12 }) },
      { id: 'c2', h: 1, g: ph ? Box(300, 56, 210, 32, 'bad', '다 짓고 뜯어고치기', 17) : R(300, 62, 200, 20, 'bad') + Tx(400, 98, '다 짓고 뜯어고치기', { fs: 12 }) }
    ]; };
    scene('SW 개발보안 정책', '내진 설계로 보는 SW 개발보안', 1900, 240, bg, items, [
      ['튼튼한 건물은 <b>설계도</b> 단계부터 지진에 견디게 계획합니다.', { plan: '' }],
      ['시공사는 가이드대로 층마다 <b>보강</b>하며 짓습니다. 개발하면서 보안약점을 없애는 것과 같습니다.', { plan: 'd', f1: 'k', f2: 'k', f3: 'k', bd: '' }],
      ['<b>감리</b>가 정말 보강했는지 점검합니다.', { plan: 'd', f1: '', f2: '', f3: '', bd: 'd', ins: 'p' }],
      ['다 짓고 나서 고치면 <b>훨씬 비쌉니다</b>. 그래서 개발 단계에서 보안을 챙깁니다.', { plan: 'd', f1: 'd', f2: 'd', f3: 'd', bd: 'd', ins: 'd', c1: '', c2: '' }],
      ['정리: 건축 법규 = <b>행정안전부 지침</b>, 시공 가이드·교육 = <b>KISA</b>, 시공사 = <b>사업자</b>, 감리 = <b>감리법인</b>, 설계도 = 설계 단계 보안 요구항목.',
        { plan: '', f1: '', f2: '', f3: '', bd: '', ins: '' }]
    ]);
  })();

  /* ===== 3. Secure OS · HA: 금고 경비원과 교대 근무 ===== */
  (function () {
    var items = function (ph) { return [
      { id: 'vault', g: R(366, 30, 148, 100, 'a') + Tx(440, 50, '금고 방', { fs: 14, b: 1 }) + Tx(440, 68, '(파일·자원)', { fs: 13 }) },
      { id: 'guard', g: P(320, 62, 'c4') + Tx(320, 122, '경비원') },
      { id: 'vis', x: 60, y: 62, g: P(0, 0, 'c2') + Tx(0, 58, '사용자') },
      { id: 'badge', h: 1, g: Box(190, 20, 110, 28, 'ok', '출입 등급 확인', 12) },
      { id: 'back', h: 1, g: Box(380, 170, 130, 40, 'bad', '뒷문 (잠김)') + Ln(395, 175, 495, 205, { dash: false, col: 'var(--bad)', w: 3 }) },
      { id: 'thief', h: 1, x: 60, y: 165, g: P(0, 0, 'bad') + Tx(0, 58, '침입자') },
      { id: 'sa', h: 1, g: Box(60, 70, 130, 70, 'ok', '서버 A|근무 중', ph ? 17 : 14) },
      { id: 'sb', h: 1, g: Box(330, 70, 130, 70, 'm', '서버 B|대기', ph ? 17 : 14) },
      { id: 'hb', h: 1, g: Ln(190, 105, 330, 105, { col: 'var(--c4)', w: 3 }) + Tx(260, 95, '하트비트', { fs: 12, col: 'var(--c4)' }) },
      { id: 'down', h: 1, g: Box(80, 160, 90, 30, 'bad', '고장!', 13, { b: 1 }) },
      { id: 'take', h: 1, g: Box(345, 160, 100, 30, 'ok', '업무 인계', 13, { b: 1 }) }
    ]; };
    var p1h = { sa: 'h', sb: 'h', hb: 'h', down: 'h', take: 'h' };
    function m(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
    var off1 = { vault: 'h', guard: 'h', vis: 'h' };
    scene('서버 장비 운영 · Secure OS', '금고 경비원과 교대 근무', 2000, 240, '', items, [
      ['금고 방 앞에 <b>경비원</b>이 서 있습니다. 누가 들어가든 반드시 이 사람을 거쳐야 합니다.', m(p1h, {})],
      ['경비원이 출입 등급을 확인하고 통과시킵니다. 사람 마음대로가 아니라 <b>규칙(등급)</b>으로 정합니다.', m(p1h, { badge: '', vis: [440, 92], guard: 'k' })],
      ['뒷문으로 몰래 가려 해도 잠겨 있습니다. 경비원은 <b>우회할 수 없고</b>, 매수(변조)도 안 됩니다.', m(p1h, { back: 'l', thief: [300, 170, 'l'] })],
      ['이번엔 서버실. 서버 A가 일하고 B는 <b>대기</b>하며, 둘은 <b>하트비트</b>로 서로 살아 있는지 확인합니다.', m(off1, { sa: '', sb: '', hb: 'p' })],
      ['A가 고장 나면 B가 바로 업무를 넘겨받습니다 (<b>Failover</b>).', m(off1, { sa: 'l', sb: 'k', hb: 'd', down: '', take: '' })],
      ['정리: 경비원 = <b>참조 모니터</b>(Secure OS 커널), 등급 확인 = 강제적 접근통제, 대기 교대 = <b>Hot Standby</b>, 넘겨받기 = Failover.', m(p1h, { guard: 'k' })]
    ]);
  })();

  /* ===== 4. NoSQL: 여러 가지 수납 ===== */
  (function () {
    var grid = '';
    for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) grid += R(20 + c * 42, 40 + r * 22, 42, 22, r ? 'm' : 'a', { r: 0 });
    var items = function (ph) { return [
      { id: 'tbl', g: grid + Tx(83, 150, '표: 모든 줄 같은 칸', { fs: 12 }) },
      { id: 'kv', h: 1, g: Box(200, 30, 60, 30, 'c2', 'A12', 12) + Box(262, 30, 80, 30, 'm', '우산', 12) + Box(200, 64, 60, 30, 'c2', 'B07', 12) + Box(262, 64, 80, 30, 'm', '가방', 12) + Tx(270, 112, '키-값: 사물함 번호', { fs: 12 }) },
      { id: 'doc', h: 1, g: ph ? Box(190, 120, 76, 62, 'c4', '{이름,|나이}', 17) + Box(272, 120, 84, 86, 'c4', '{이름,|주소,|취미}', 17) + Tx(272, 226, '문서: 폴더마다 내용 자유', { fs: 12 })
        : Box(192, 122, 70, 56, 'c4', '{이름,|나이}', 14) + Box(268, 122, 84, 74, 'c4', '{이름,|주소,|취미}', 14) + Tx(272, 214, '문서: 폴더마다 내용 자유', { fs: 12 }) },
      { id: 'col', h: 1, g: R(20, 180, 18, 40, 'ok', { r: 3 }) + R(42, 180, 18, 40, 'ok', { r: 3 }) + R(64, 180, 18, 40, 'ok', { r: 3 }) + Tx(120, 205, '열 묶음', { fs: 12 }) },
      { id: 'gr', h: 1, g: Ln(400, 50, 470, 70, { dash: false }) + Ln(400, 50, 420, 120, { dash: false }) + Ln(470, 70, 420, 120, { dash: false }) +
        '<circle class="g4-b" cx="400" cy="50" r="14" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/><circle class="g4-b" cx="470" cy="70" r="14" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/><circle class="g4-b" cx="420" cy="120" r="14" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>' +
        Tx(435, 160, '그래프: 인맥 지도', { fs: 12 }) },
      { id: 's1', h: 1, x: 360, y: 185, g: Box(0, 0, 48, 34, 'a', '창고', 14) },
      { id: 's2', h: 1, x: 360, y: 185, g: Box(0, 0, 48, 34, 'a', '창고', 14) },
      { id: 's3', h: 1, x: 360, y: 185, g: Box(0, 0, 48, 34, 'a', '창고', 14) }
    ]; };
    scene('DB 기술 트렌드 · NoSQL', '서랍장 대신 여러 가지 수납', 1800, 240, '', items, [
      ['관계형 DB는 모든 줄이 같은 칸을 가진 <b>표</b>입니다. 칸을 바꾸려면 서랍장 전체를 다시 짜야 합니다.', { tbl: '' }],
      ['<b>키-값형</b>: 사물함 번호(키)만 알면 물건(값)을 바로 꺼냅니다.', { tbl: 'd', kv: '' }],
      ['<b>문서형</b>: 폴더마다 내용이 달라도 됩니다. <b>컬럼 패밀리형</b>: 열 묶음 단위로 보관합니다.', { tbl: 'd', kv: 'd', doc: '', col: '' }],
      ['<b>그래프형</b>: 사람(노드)과 관계(선)를 그대로 저장한 인맥 지도입니다.', { tbl: 'd', kv: 'd', doc: 'd', col: 'd', gr: '' }],
      ['짐이 늘면 창고를 옆에 <b>더 붙입니다</b>(수평 확장). 대신 창고끼리 장부가 맞춰지는 데 잠깐 시간이 걸립니다(<b>최종적 일관성</b>).',
        { tbl: 'd', kv: 'd', doc: 'd', col: 'd', gr: 'd', s1: [360, 190], s2: [415, 190], s3: [470, 190] }],
      ['정리: 사물함 = 키-값(Redis), 폴더 = 문서(MongoDB), 열 묶음 = 컬럼(Cassandra), 인맥 지도 = 그래프(Neo4j), 창고 붙이기 = Scale-out, 늦게 맞는 장부 = <b>BASE</b>.',
        { kv: '', doc: '', col: '', gr: '', tbl: 'd', s1: [360, 190], s2: [415, 190], s3: [470, 190] }]
    ]);
  })();

  /* ===== 5. 데이터 표준화: 블록 규격 ===== */
  (function () {
    var items = function (ph) { return [
      { id: 'm1', g: Box(20, 30, 120, 30, 'bad', 'A팀: 고객번호', 12) },
      { id: 'm2', g: Box(20, 70, 120, 30, 'bad', 'B팀: CUST_NO', 12) },
      { id: 'm3', g: Box(20, 110, 120, 30, 'bad', 'C팀: 고객ID', 12) },
      { id: 'w1', h: 1, x: 220, y: 40, g: Box(0, 0, 80, 36, 'c2', '고객', 14, { b: 1 }) },
      { id: 'w2', h: 1, x: 330, y: 40, g: Box(0, 0, 80, 36, 'c2', '번호', 14, { b: 1 }) },
      { id: 'term', h: 1, g: Tx(300, ph ? 166 : 160, '표준 용어 = 고객번호', { fs: ph ? 17 : 13, b: 1, col: 'var(--c2)' }) },
      { id: 'dom', h: 1, g: Box(220, ph ? 178 : 172, 160, 32, 'c4', '틀: VARCHAR(20)', 13) },
      { id: 'code', h: 1, g: ph ? Box(410, 26, 104, 66, 'a', '성별 코드|M / F', 17) : Box(410, 30, 100, 60, 'a', '성별 코드|M / F', 13) }
    ]; };
    var joined = { w1: [220, 110], w2: [300, 110] };
    function m(b) { var o = { w1: joined.w1, w2: joined.w2 }; for (var k in b) o[k] = b[k]; return o; }
    scene('DB 관리기능 · 데이터 표준화', '레고 블록 규격으로 보는 데이터 표준화', 1900, 240, '', items, [
      ['팀마다 같은 뜻을 다른 이름으로 부릅니다. 합칠 때 무엇이 같은지 알 수 없습니다.', { m1: 'l', m2: 'l', m3: 'l' }],
      ['더 나눌 수 없는 낱개 블록을 정합니다: <b>고객</b>, <b>번호</b> (표준 단어).', { m1: 'd', m2: 'd', m3: 'd', w1: '', w2: '' }],
      ['낱개 블록을 이어 붙여 이름을 만듭니다: <b>고객번호</b> (표준 용어).', m({ m1: 'd', m2: 'd', m3: 'd', term: '' })],
      ['블록이 들어갈 <b>틀(크기·형식)</b>도 통일합니다: 번호는 모두 VARCHAR(20) (표준 도메인).', m({ m1: 'h', m2: 'h', m3: 'h', term: '', dom: '' })],
      ['값 자체도 약속합니다: 성별은 M / F 로만 (표준 코드).', m({ m1: 'h', m2: 'h', m3: 'h', term: 'd', dom: 'd', code: 'k' })],
      ['정리: 낱개 블록 = <b>표준 단어</b>, 이어 붙인 이름 = <b>표준 용어</b>, 틀 = <b>표준 도메인</b>, 값 약속 = <b>표준 코드</b>. 순서: 요구사항 수집 → 정의 → 확정 → 관리.',
        m({ m1: 'h', m2: 'h', m3: 'h', term: '', dom: '', code: '' })]
    ]);
  })();

  /* ===== 6. 입력 검증 · 보안기능: 공항 검색대 ===== */
  (function () {
    var items = function (ph) { return [
      { id: 'vault', g: Box(420, 80, 90, 70, 'a', 'DB 금고', 14, { b: 1 }) },
      { id: 'scan', h: 1, g: ph ? Box(234, 60, 82, 110, 'c4', '검색대|(서버)', 17) : Box(240, 60, 70, 110, 'c4', '검색대|(서버)', 13) },
      { id: 'list', h: 1, g: Box(225, 14, 100, 32, 'ok', '허용 목록', 12) },
      { id: 'front', h: 1, g: ph ? Box(106, 60, 66, 110, 'm', '앞문|검사', 17) : Box(110, 60, 60, 110, 'm', '앞문|검사', 12) },
      { id: 'side', h: 1, g: '<path d="M 60 190 Q 250 238 430 160" fill="none" stroke="var(--bad)" stroke-width="2" stroke-dasharray="6 4"/>' + Tx(250, 230, '옆길로 우회', { fs: 12, col: 'var(--bad)' }) },
      { id: 'memo', h: 1, g: (ph ? Box(412, 160, 100, 30, 'bad', '비번 1234', 17) : Box(430, 160, 70, 26, 'bad', '비번 1234', 11)) + Ln(465, 150, 465, 160, { dash: false, col: 'var(--bad)' }) },
      { id: 'b1', x: 20, y: 70, g: Box(0, 0, 70, 30, 'ok', '이름', 12) },
      { id: 'b2', x: 20, y: 120, g: Box(0, 0, 70, 30, 'bad', "' OR 1=1", 11) }
    ]; };
    scene('입력 검증 · 보안기능 약점', '공항 검색대로 보는 입력 검증', 1900, 240, '', items, [
      ['검색대가 없는 공항입니다. 위험한 짐(SQL 코드가 든 입력)이 그대로 <b>금고(DB)</b>까지 갑니다.', { b2: [430, 46], vault: 'l', b1: [20, 70] }],
      ['검색대를 세우고 <b>허용 목록</b>에 있는 짐만 통과시킵니다. 위험한 짐은 멈춥니다.', { scan: '', list: '', b1: [430, 46], vault: 'k', b2: [160, 120, 'l'] }],
      ['입구(클라이언트)에서만 검사하면 <b>옆길로 돌아</b> 들어옵니다. 검사는 반드시 금고 바로 앞(<b>서버</b>)에서 합니다.',
        { front: '', side: '', b2: [430, 46], vault: 'l' }],
      ['보안기능 약점: 금고 비밀번호를 문에 붙여 둔 것(<b>하드코드</b>)이나 약한 자물쇠(<b>취약한 암호</b>)는 검색대가 있어도 소용없습니다.',
        { scan: 'd', list: 'd', memo: 'p', vault: 'l' }],
      ['정리: 짐 = 사용자 입력, 검색대 = 서버 측 입력 검증, 허용 목록 = 화이트리스트, 옆길 = 클라이언트 검증 우회, 문에 붙인 비번 = 하드코드된 비밀번호.',
        { scan: '', list: '', b1: [430, 46], b2: [160, 120, 'l'] }]
    ]);
  })();

  /* ===== 7. 세션통제: 놀이공원 손목 밴드 ===== */
  (function () {
    var bg = function (ph) {
      return R(200, 20, 310, 210, 'm', { dash: 1, nofill: 1 }) + Tx(355, 42, '놀이공원 안', { col: 'var(--muted)' }) +
        R(170, 90, 16, 90, 'c3', { r: 3 }) + Tx(178, ph ? 202 : 200, '입구', { fs: ph ? 17 : 12 });
    };
    function band(t, c, ph, w) { return ph ? Box(0, 0, w || 72, 28, c, t, 17, { b: 1 }) : Box(0, 0, 50, 22, c, t, 11, { b: 1 }); }
    var out = [70, 100], inn = [330, 110];
    function at(p, dx, dy) { return [p[0] + (dx || 14), p[1] + (dy || 20)]; }
    var items = function (ph) { return [
      { id: 'v', x: out[0], y: out[1], g: P(0, 0, 'c2') + (ph ? Tx(0, 66, '손님', { fs: 17 }) : Tx(0, 58, '손님')) },
      { id: 'atk', h: 1, x: 120, y: 30, g: P(0, 0, 'bad') + Tx(0, 58, '공격자') },
      { id: 'seq', h: 1, g: ph ? Box(366, 50, 140, 34, 'bad', '0001 0002 0003', 17) + Tx(440, 110, '순서 번호는 추측됨', { fs: 16, col: 'var(--bad)' })
        : Box(390, 60, 110, 30, 'bad', '0001 0002 0003', 11) + Tx(445, 110, '순서 번호는 추측됨', { fs: 11, col: 'var(--bad)' }) },
      { id: 'clock', h: 1, g: '<circle class="g4-b" cx="460" cy="180" r="22" fill="var(--surface)" stroke="var(--c4)" stroke-width="2"/>' + Ln(460, 180, 460, 164, { dash: false, col: 'var(--c4)' }) + Ln(460, 180, 472, 186, { dash: false, col: 'var(--c4)' }) + Tx(460, 222, '30분 무활동', { fs: 11 }) },
      { id: 'bA', h: 1, g: band('K7Q2', 'ok', ph) },
      { id: 'bX', h: 1, g: band('X9', 'bad', ph, 50) },
      { id: 'bN', h: 1, g: band('P3ZW', 'ok', ph) }
    ]; };
    scene('에러처리 · 세션통제 · 코드 약점', '놀이공원 손목 밴드 = 세션', 2000, 240, bg, items, [
      ['놀이공원은 입장할 때 <b>손목 밴드</b>를 채워 주고, 그다음부터는 밴드만 보고 놀이기구를 태웁니다.', { v: out }],
      ['밴드 번호는 <b>무작위</b>로 만듭니다. 0001, 0002 처럼 순서대로면 남이 추측해 위조합니다.', { v: inn, bA: at(inn), seq: '' }],
      ['공격자가 자기가 아는 밴드(X9)를 미리 손님에게 채워 두면, 손님이 들어간 뒤 그 밴드로 행세할 수 있습니다 (<b>세션 고정</b>).',
        { v: out, atk: '', bX: at(out) }],
      ['그래서 <b>입장하는 순간 밴드를 새것으로 교체</b>합니다. 공격자가 아는 X9 는 쓸모가 없어집니다.', { v: inn, atk: 'd', bN: at(inn), bX: [120, 160, 'd'] }],
      ['오래 움직이지 않거나 퇴장하면 밴드는 <b>무효</b>가 됩니다 (만료·파기).', { v: inn, bN: [inn[0] + 14, inn[1] + 20, 'd'], clock: 'p' }],
      ['정리: 밴드 = <b>세션 ID</b>, 입장 = 로그인, 새 밴드로 교체 = 로그인 시 <b>재발급</b>, 무효 = 타임아웃·로그아웃 파기. 고장 안내문에 금고 위치까지 적으면 = <b>에러처리</b> 약점.',
        { v: inn, bN: at(inn) }]
    ]);
  })();

  /* ===== 8. 서버 인증 · 접근통제: 회사 출입 ===== */
  (function () {
    var xs = [20, 145, 270, 395];
    var icon = function (ph) { return [
      Box(35, 40, 80, 30, 'a', '이름: 김OO', 11),
      Box(150, 40, 46, 30, 'a', '카드', 11) + Box(204, 40, 46, 30, 'a', '지문', 11),
      ph ? Box(274, 24, 102, 30, 'ok', '3층 열림', 17) + Box(274, 58, 102, 30, 'bad', '7층 잠김', 17) : Box(280, 30, 90, 24, 'ok', '3층 열림', 11) + Box(280, 60, 90, 24, 'bad', '7층 잠김', 11),
      R(415, 40, 50, 30, 'c4') + '<circle cx="440" cy="55" r="8" fill="none" stroke="var(--c4)" stroke-width="2"/>' + Tx(490, 60, '녹화', { fs: 11 })
    ]; };
    var name = ['식별', '인증', '인가', '책임 추적'];
    var items = function (ph) { var items = [];
    for (var k = 0; k < 4; k++) items.push({ id: 'st' + k, g: icon(ph)[k] + Box(xs[k], 165, 110, 44, 'm', name[k], 14, { b: 1 }) });
    items.push({ id: 'p', x: 75, y: 112, g: P(0, 0, 'c2') });
    if (ph) { // 폰: 세 상자를 넓게 붙이고 글자 17
      items.push({ id: 'al', h: 1, g: Box(16, 46, 156, 68, 'ok', '① 허용 명단|hosts.allow', 17) });
      items.push({ id: 'dn', h: 1, g: Box(182, 46, 156, 68, 'bad', '② 금지 명단|hosts.deny', 17) });
      items.push({ id: 'pass', h: 1, g: Box(348, 46, 160, 68, 'c4', '③ 둘 다 없으면|통과', 17) });
    } else {
      items.push({ id: 'al', h: 1, g: Box(30, 50, 140, 60, 'ok', '① 허용 명단|hosts.allow', 12) });
      items.push({ id: 'dn', h: 1, g: Box(190, 50, 140, 60, 'bad', '② 금지 명단|hosts.deny', 12) });
      items.push({ id: 'pass', h: 1, g: Box(350, 50, 150, 60, 'c4', '③ 둘 다 없으면|통과', 12) });
    }
    return items; };
    function S(k) { var o = { p: [xs[k] + 55, 112] }; for (var j = 0; j < 4; j++) o['st' + j] = j === k ? 'k' : (j < k ? '' : 'd'); return o; }
    scene('서버 인증 · 서버 접근통제', '회사 출입으로 보는 서버 접근통제', 1900, 240, '', items, [
      ['출입구에서 "저는 김OO입니다" 하고 이름을 댑니다 (<b>식별</b>).', S(0)],
      ['사원증 카드(소유) + 지문(생체)으로 본인임을 증명합니다. 서로 다른 종류 2가지 = <b>다중 요소 인증</b>.', S(1)],
      ['본인이 맞아도 갈 수 있는 층은 정해져 있습니다 (<b>인가</b>).', S(2)],
      ['누가 언제 어디를 다녔는지 CCTV 에 남깁니다 (<b>책임 추적</b>).', S(3)],
      ['경비실은 먼저 <b>허용 명단</b>을 보고, 다음 <b>금지 명단</b>을 보며, 둘 다 없으면 통과시킵니다. TCP Wrapper 의 검사 순서와 같습니다.',
        { st0: 'h', st1: 'h', st2: 'h', st3: 'h', p: 'h', al: 'k', dn: 'l', pass: '' }],
      ['정리: 이름 대기 = 식별, 카드+지문 = 인증(MFA), 층 제한 = 인가, CCTV = 책임 추적, 명단 검사 = <b>hosts.allow → hosts.deny</b>.', S(3)]
    ]);
  })();

  /* ===== 9. 보안 아키텍처: 여러 겹의 성 ===== */
  (function () {
    var items = function (ph) { return [
      { id: 'moat', g: R(70, 10, 440, 222, 'c2', { nofill: 1, dash: 1, r: 18 }) + Tx(290, ph ? 250 : 229, '해자', { fs: ph ? 17 : 14, b: 1, col: 'var(--c2)' }) },
      { id: 'wall', g: R(100, 30, 390, 180, 'm', { nofill: 1, r: 12 }) + Tx(ph ? 146 : 150, ph ? 56 : 54, '성벽', { fs: ph ? 17 : 14, b: 1, col: 'var(--muted)' }) },
      { id: 'mkt', g: Box(118, 84, 134, 66, 'c4', 'DMZ 시장|(공개 서버)', 14) },
      { id: 'keep', g: R(290, 55, 180, 135, 'a', { nofill: 1, r: 10 }) + Tx(330, 76, '내성', { fs: 12, col: 'var(--accent)' }) },
      { id: 'vault', g: Box(370, 120, 80, 50, 'a', '보물창고', 12) },
      { id: 'enemy', x: 35, y: 95, g: P(0, 0, 'bad') },
      { id: 'guest', h: 1, x: 35, y: 95, g: P(0, 0, 'c2') },
      { id: 'ins', h: 1, x: 330, y: 105, g: P(0, 0, 'ok') },
      { id: 'chk', h: 1, g: ph ? Box(287, 149, 82, 28, 'ok', '매번 확인', 17) : Box(296, 150, 70, 22, 'ok', '매번 확인', 11) },
      { id: 'L1', h: 1, g: Box(130, 40, 260, 40, 'c2', '관리적: 성 규칙 게시판·교육', 13) },
      { id: 'L2', h: 1, g: Box(130, 95, 260, 40, 'm', '물리적: 성벽·성문·경비', 13) },
      { id: 'L3', h: 1, g: Box(130, 150, 260, 40, 'a', '기술적: 자물쇠·암호·감시', 13) }
    ]; };
    scene('보안 아키텍처 · 프레임워크', '여러 겹으로 지키는 성', 2000, function (ph) { return ph ? 262 : 240; }, '', items, [
      ['이 성은 해자 → 성벽 → 내성 → 보물창고 순서로 <b>여러 겹</b> 지킵니다.', {}],
      ['적은 해자에서 먼저 막히고, 넘어도 성벽이 또 있습니다. 한 겹이 뚫려도 다음 겹이 막습니다 (<b>다층 방어</b>).', { enemy: [60, 95, 'l'], moat: 'k' }],
      ['손님은 바깥 마당 <b>시장</b>까지만 들어옵니다. 시장이 털려도 내성은 따로 잠겨 있습니다.', { enemy: 'h', guest: [185, 162], mkt: 'k' }],
      ['내성 안 사람이라도 보물창고에 갈 때마다 다시 확인합니다 (<b>제로 트러스트</b>, 최소 권한).', { enemy: 'h', ins: [345, 105], chk: 'p', vault: 'k' }],
      ['성을 지키는 방법은 세 가지로 나눕니다.', { moat: 'd', wall: 'd', mkt: 'h', keep: 'h', vault: 'h', enemy: 'h', L1: '', L2: '', L3: '' }],
      ['정리: 해자 = 방화벽, 시장 = <b>DMZ</b>, 여러 겹 = 다층 방어, 매번 확인 = 제로 트러스트. 이런 성 관리 체계를 심사해 주는 기준 = <b>ISO 27001·ISMS-P</b>.', { enemy: 'h' }]
    ]);
  })();

  /* ===== 10. 로그 분석: 아파트 출입 기록 ===== */
  (function () {
    var bg = Box(20, 80, 110, 140, 'm', '', 12) + R(60, 170, 30, 50, 'c3', { r: 3 }) + Tx(75, 100, '아파트', { fs: 13, b: 1 });
    function board(x, y, w, h, t, c) { return R(x, y, w, h, c, { nofill: 0 }) + Tx(x + 8, y + 18, t, { anc: 'start', fs: 12, b: 1 }); }
    bg += board(150, 15, 170, 75, '지금 안 (utmp)', 'c2') + board(335, 15, 175, 150, '출입 대장 (wtmp)', 'a') +
      board(150, 100, 170, 65, '실패 기록 (btmp)', 'bad') + board(150, 178, 360, 50, '마지막 로그인 (lastlog)', 'c4');
    var out = [40, 25], inn = [75, 130];
    var items = [
      { id: 'kim', x: out[0], y: out[1], g: P(0, 0, 'c2') },
      { id: 'park', h: 1, x: 100, y: 25, g: P(0, 0, 'bad') },
      { id: 'now', h: 1, g: Tx(235, 62, '김: 접속 중', { fs: 13 }) },
      { id: 'l1', h: 1, g: Tx(422, 60, '김 로그인 09:00', { fs: 12 }) },
      { id: 'l2', h: 1, g: Tx(422, 86, '김 로그아웃 18:00', { fs: 12 }) },
      { id: 'f1', h: 1, g: Tx(235, 140, '박: 비번 틀림 ×3', { fs: 12, col: 'var(--bad)', b: 1 }) },
      { id: 'll', h: 1, g: Tx(330, 216, '김: 마지막 로그인 09:00', { fs: 12 }) }
    ];
    scene('로그 분석 (리눅스 · 윈도)', '아파트 출입 기록 = 로그', 2000, 240, bg, items, [
      ['아파트 관리실에 기록판이 네 개 있습니다. 아직 아무도 들어오지 않았습니다.', {}],
      ['김 씨가 들어오면 <b>지금 안</b> 판에 이름이 붙고, <b>출입 대장</b>에 한 줄, <b>마지막 로그인</b> 칸도 바뀝니다.', { kim: inn, now: '', l1: '', ll: '' }],
      ['김 씨가 나가면 지금 안 판에서는 <b>지워지지만</b> 출입 대장에는 그대로 <b>남습니다</b>.', { kim: out, l1: '', l2: '', ll: '' }],
      ['박 씨가 비밀번호를 세 번 틀렸습니다. <b>실패 기록</b>판에 남습니다. 무차별 대입 공격을 찾을 때 봅니다.', { l1: '', l2: '', ll: '', park: [100, 25, 'l'], f1: 'p' }],
      ['정리: 지금 안 = <b>utmp</b>(who), 출입 대장 = <b>wtmp</b>(last), 실패 = <b>btmp</b>(lastb), 마지막 로그인 = <b>lastlog</b>. 모두 바이너리라 전용 명령으로 봅니다.',
        { kim: inn, now: '', l1: '', l2: '', f1: '', ll: '' }]
    ]);
  })();

  /* ===== 11. 취약점 분석 · 위험 관리: 집 점검 ===== */
  (function () {
    var bg = '<polygon points="30,90 110,35 190,90" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>' + R(40, 90, 140, 110, 'c2', { r: 4 }) +
      Tx(110, 120, '집 (자산)', { fs: 13, b: 1 });
    var items = function (ph) { return [
      { id: 'door', g: Box(95, 145, 34, 55, 'm', '문', 11) },
      { id: 'win', g: Box(50, 140, 34, 30, 'm', '창', 11) },
      { id: 'thief', x: 250, y: 140, g: P(0, 0, 'bad') + Tx(0, 58, '도둑(위협)', { fs: 12 }) },
      { id: 'list', h: 1, g: ph ? Box(222, 12, 146, 108, 'c4', '점검표|문 잠금 X|창문 잠금 O|경보기 X', 17) : Box(230, 20, 130, 90, 'c4', '점검표|문 잠금 X|창문 잠금 O|경보기 X', 12) },
      { id: 'mock', h: 1, x: 250, y: 140, g: P(0, 0, 'c4') + (ph ? Tx(0, 68, '모의 도둑', { fs: 17 }) : Tx(0, 58, '모의 도둑', { fs: 12 })) },
      { id: 'r1', h: 1, g: Box(380, 20, 130, 40, 'ok', '감소: 자물쇠 교체', 12) },
      { id: 'r2', h: 1, g: Box(380, 70, 130, 40, 'c2', '전가: 보험 가입', 12) },
      { id: 'r3', h: 1, g: Box(380, 120, 130, 40, 'a', '회피: 귀중품 안 둠', 12) },
      { id: 'r4', h: 1, g: Box(380, 170, 130, 40, 'm', '수용: 헌 우산은 그냥', 12) }
    ]; };
    var R4 = { r1: '', r2: '', r3: '', r4: '' };
    function m(b) { var o = {}, k; for (k in R4) o[k] = R4[k]; for (k in b) o[k] = b[k]; return o; }
    scene('취약점 분석 · 위험 관리', '우리 집 방범 점검', 1900, 240, bg, items, [
      ['지킬 집(<b>자산</b>), 노리는 도둑(<b>위협</b>), 허술한 문(<b>취약성</b>)이 모두 있을 때 <b>위험</b>이 생깁니다.', { door: 'l' }],
      ['점검표를 들고 문·창문·경보기를 하나씩 확인합니다 (체크리스트·스캐너 점검).', { door: 'l', list: '', thief: 'h' }],
      ['일부러 <b>모의 도둑</b>을 불러 실제로 들어올 수 있는지 시험합니다 (모의 해킹).', { door: 'l', list: 'd', thief: 'h', mock: [150, 150, 'p'] }],
      ['찾은 위험에 대응하는 방법은 네 가지입니다.', m({ thief: 'd', door: 'k' })],
      ['정리: 점검표 = 취약점 분석, 모의 도둑 = 모의 해킹, 자물쇠 = 위험 <b>감소</b>, 보험 = <b>전가</b>, 안 둠 = <b>회피</b>, 그냥 둠 = <b>수용</b>.', m({ list: '', thief: 'd' })]
    ]);
  })();

  /* ===== 시큐어 코딩: 검증 없는 SQL 이어 붙이기 → 삽입 성공, 입력 검증·바인딩 → 막힘 (폰에서도 12px 이상이 되게 400 폭) ===== */
  (function () {
    var css2 = document.createElement('style');
    css2.textContent = '.g4s text{font-size:13.5px;fill:var(--ink)}.g4s .mo{font-family:var(--f-mono);font-size:13.5px}' +
      '.g4s .mu{fill:var(--muted)}.g4s .bd{fill:var(--bad);font-weight:700}.g4s .okt{fill:var(--ok);font-weight:700}.g4s .b{font-weight:700}' +
      '.g4s [data-v]{transition:opacity .45s}.g4s .off{opacity:0}.g4s .row rect{transition:fill .4s,stroke .4s}';
    document.head.appendChild(css2);
    function t(x, y, s, cls, anc) { return '<text x="' + x + '" y="' + y + '"' + (cls ? ' class="' + cls + '"' : '') + (anc ? ' text-anchor="' + anc + '"' : '') + '>' + s + '</text>'; }
    function v(steps, inner) { return '<g data-v="' + steps + '">' + inner + '</g>'; }
    function sp(s, cls) { return '<tspan class="' + cls + '">' + s + '</tspan>'; }
    var Q = '&#39;';
    window.AnimExtra.push(['시큐어 코딩 · Secure SDLC', {
      title: 'SQL 삽입이 통하는 코드와 막히는 코드', speed: 2200,
      init: function (stage) {
        var s = '<svg viewBox="0 0 400 326" class="svg g4s" style="max-width:440px" role="img" aria-label="SQL 삽입과 방어">';
        // 1) 로그인 칸
        s += t(12, 32, '아이디', 'b') + R(66, 12, 216, 30, 'm', { r: 6 });
        s += v('0', t(76, 32, 'kim', 'mo'));
        s += v('1,2,3,4,5,6', t(76, 32, Q + ' OR 1=1 --', 'mo bd'));
        s += v('4', R(66, 12, 216, 30, 'bad', { r: 6, nofill: 1 }));
        s += Box(292, 12, 96, 30, 'a', '로그인', 13.5, { b: 1 });
        // 2) 서버 코드
        s += R(6, 52, 388, 70, 'm', { r: 8 });
        s += v('0,1,2,3', t(16, 72, '서버 코드: 입력을 그대로 이어 붙임', 'mu') +
          t(16, 100, '"…id=' + Q + '" + 입력 + "' + Q + ' AND pw=…"', 'mo'));
        s += v('4', t(16, 72, '서버 코드: 먼저 입력 검사', 'okt') + t(16, 100, '영문·숫자 아니면 거부', 'mo'));
        s += v('5,6', t(16, 72, '서버 코드: 틀 고정 + 바인딩', 'okt') +
          t(16, 100, '"…WHERE id = ?"  ? ← 입력', 'mo'));
        // 3) DB 로 가는 SQL
        s += R(6, 132, 388, 70, 'm', { r: 8 }) + t(16, 152, 'DB 로 가는 SQL', 'mu');
        s += v('0', t(16, 180, 'WHERE id=' + Q + 'kim' + Q + ' AND pw=' + Q + '****' + Q, 'mo'));
        s += v('2,3', '<text x="16" y="180" class="mo">WHERE id=' + Q + Q + sp(' OR 1=1', 'bd') + sp(' --' + Q + ' AND pw=…', 'mu') + '</text>' +
          t(384, 152, '-- 뒤(비밀번호 검사)는 주석', 'mu', 'end'));
        s += v('4', t(16, 180, '검사에서 걸림 → SQL 을 만들지 않음', 'okt'));
        s += v('5,6', t(16, 180, 'WHERE id = ? AND pw = ?', 'mo') + t(384, 180, '? = "' + Q + ' OR 1=1 --"', 'mo', 'end') +
          t(384, 152, '값 하나로만 들어감', 'okt', 'end'));
        // 4) 회원 표
        s += t(16, 228, '회원 표', 'mu');
        ['kim', 'lee', 'park'].forEach(function (n, k) {
          s += '<g class="row" data-k="' + k + '">' + R(16, 236 + k * 28, 120, 24, 'm', { r: 4 }) + t(26, 253 + k * 28, n, 'mo') + '</g>';
        });
        s += v('0', t(150, 256, '1행 → kim 로그인', 'b'));
        s += v('3', t(150, 256, '1=1 은 늘 참 → 모든 행', 'bd') + t(150, 280, '비밀번호 없이 통과!', 'bd'));
        s += v('4', t(150, 256, '따옴표·공백 거부', 'okt') + t(150, 280, 'DB 까지 못 감', 'okt'));
        s += v('5', t(150, 256, '0행 → 로그인 실패', 'okt') + t(150, 280, '공격이 막힘', 'okt'));
        s += v('6', t(150, 256, '보안 약점 7유형 중', 'b') + t(150, 280, '① 입력 데이터 검증 및 표현', 'b'));
        s += '</svg>';
        stage.innerHTML = s;
        var vs = [].slice.call(stage.querySelectorAll('[data-v]')), rows = [].slice.call(stage.querySelectorAll('.row rect'));
        var C = [
          '정상 로그인: 아이디 칸의 <b>kim</b>을 코드가 SQL 문자열 사이에 그대로 <b>이어 붙여</b> WHERE id=\'kim\' 을 만듭니다. 1행이 나옵니다.',
          '공격자가 아이디 칸에 <b>\' OR 1=1 --</b> 를 넣습니다. 이름이 아니라 SQL 조각입니다.',
          '이어 붙이면 입력의 <b>\'</b> 가 앞 따옴표를 닫고, <b>OR 1=1</b> 이 SQL 명령이 되며, <b>--</b> 뒤의 비밀번호 검사는 주석이 되어 무시됩니다.',
          '1=1 은 언제나 참이라 <b>모든 행</b>이 조건에 맞습니다. 비밀번호 없이 로그인 = <b>SQL 삽입</b> 성공.',
          '막기 ①: <b>서버에서 입력 검증</b>. 허용한 문자(영문·숫자)만 받고 따옴표·공백은 거부합니다. 클라이언트에서만 검사하면 우회됩니다.',
          '막기 ②: <b>바인딩</b>(PreparedStatement). SQL 틀을 먼저 고정하고 입력은 ? 자리에 <b>값</b>으로만 넣습니다. "\' OR 1=1 --" 라는 아이디는 없으니 0행.',
          '정리: SQL 삽입은 보안 약점 7유형 중 <b>입력 데이터 검증 및 표현</b>(XSS 도 여기). 방어 = 서버 측 입력 검증 + 바인딩.'
        ];
        return {
          n: C.length, draw: function (i) {
            vs.forEach(function (e) { e.classList.toggle('off', e.getAttribute('data-v').split(',').indexOf(String(i)) < 0); });
            rows.forEach(function (r, k) {
              var on = (i === 0 && k === 0) ? 'ok' : i === 3 ? 'bad' : null;
              r.setAttribute('fill', on ? 'var(--' + on + '-soft)' : 'var(--surface)');
              r.setAttribute('stroke', on ? 'var(--' + on + ')' : 'var(--muted)');
            });
            return C[i];
          }
        };
      }
    }]);
  })();
})();
