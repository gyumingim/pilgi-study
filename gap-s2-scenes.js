// 2과목 데이터베이스 구축: 2027 출제기준 빈 곳 카드용 그림 비유 장면 (gap-s2-cards.html)
(function () {
  var css = document.createElement('style');
  css.textContent = [
    '.g2-bx{fill:var(--surface);stroke:var(--line);stroke-width:2}',
    '.g2-pp{fill:var(--paper);stroke:var(--line);stroke-width:2}',
    '.g2-a{fill:var(--accent-soft);stroke:var(--accent);stroke-width:2}',
    '.g2-c2{fill:var(--c2-soft);stroke:var(--c2);stroke-width:2}',
    '.g2-c4{fill:var(--c4-soft);stroke:var(--c4);stroke-width:2}',
    '.g2-ok{fill:var(--ok-soft);stroke:var(--ok);stroke-width:2}',
    '.g2-bad{fill:var(--bad-soft);stroke:var(--bad);stroke-width:2}',
    '.g2-fa{fill:var(--accent)}.g2-fm{fill:var(--muted)}.g2-fb{fill:var(--bad)}.g2-fk{fill:var(--ok)}',
    '.g2-t{fill:var(--ink)}.g2-m{fill:var(--muted)}',
    '.g2-ta{fill:var(--accent);font-weight:700}.g2-tb{fill:var(--bad);font-weight:700}.g2-tk{fill:var(--ok);font-weight:700}.g2-tc{fill:var(--c2);font-weight:700}',
    '.g2-ln{stroke:var(--line);stroke-width:2;fill:none;stroke-linecap:round}',
    '.g2-la{stroke:var(--accent);stroke-width:2.5;fill:none;stroke-linecap:round}',
    '.g2-lb{stroke:var(--bad);stroke-width:3;fill:none;stroke-linecap:round}',
    '.g2-lk{stroke:var(--ok);stroke-width:3;fill:none;stroke-linecap:round}',
    '.g2-dash{stroke-dasharray:5 4}',
    '.g2-mv{transition:transform .6s ease,opacity .5s ease}',
    '.g2-fd{transition:opacity .5s ease}',
    '.g2-off{opacity:0}',
    '.g2-dim{opacity:.25}',
    '.g2-blink{animation:g2b 1s ease-in-out infinite}',
    '@keyframes g2b{50%{opacity:.3}}'
  ].join('');
  document.head.appendChild(css);

  /* ---------- 작은 도우미 ---------- */
  function R(x, y, w, h, c, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 6 : rx) + '" class="' + (c || 'g2-bx') + '"/>'; }
  function T(x, y, s, c, fs, anc) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anc || 'middle') + '" class="' + (c || 'g2-t') + '" font-size="' + (fs || 13) + '">' + s + '</text>'; }
  function L(x1, y1, x2, y2, c) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (c || 'g2-ln') + '"/>'; }
  function C(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + (c || 'g2-bx') + '"/>'; }
  function G(id, inner, c) { return '<g class="g2-mv ' + (c || '') + '" data-id="' + id + '">' + inner + '</g>'; }
  function man(x, y, c) { return C(x, y, 8, c || 'g2-a') + R(x - 9, y + 10, 18, 24, c || 'g2-a', 7); }
  function svg(h, inner) { return '<svg viewBox="0 0 520 ' + h + '" class="svg">' + inner + '</svg>'; }
  // 폰(폭 600 이하)에서는 좁고 긴 viewBox 로 다시 배치해 글자를 12px 이상으로
  function isPH() { return !!(window.matchMedia && matchMedia('(max-width:600px)').matches); }
  function svgv(vb, inner) { return '<svg viewBox="' + vb + '" class="svg">' + inner + '</svg>'; }
  function TR(o, inner) { return o && (o[0] || o[1]) ? '<g transform="translate(' + o[0] + ' ' + o[1] + ')">' + inner + '</g>' : inner; }
  function grab(stage) { var m = {}; [].forEach.call(stage.querySelectorAll('[data-id]'), function (e) { m[e.getAttribute('data-id')] = e; }); return m; }
  function mv(e, x, y) { e.style.transform = 'translate(' + (x || 0) + 'px,' + (y || 0) + 'px)'; }
  function tg(e, c, on) { e.classList.toggle(c, !!on); }
  function txt(e, s) { var t = e.tagName === 'text' ? e : e.querySelector('text'); t.textContent = s; }
  function reg(t, def) { window.AnimExtra = window.AnimExtra || []; window.AnimExtra.push([t, def]); }

  /* ---------- 1. 절차형 SQL: 가게의 자동 도구 ---------- */
  reg('절차형 SQL (프로시저 · 트리거 · 함수)', {
    title: '가게의 자동 도구 네 가지', speed: 2000,
    init: function (stage) {
      var xs = [65, 195, 325, 455], PH = isPH();
      // 폰: 2×2 격자 (위: 레시피·계산기, 아래: 문·알람)
      var o = PH ? [[25, 0], [55, 0], [-235, 200], [-205, 200]] : [];
      var html =
        TR(o[0], G('p0',
          R(25, 40, 80, 100, 'g2-pp', 8) + L(38, 62, 92, 62) + L(38, 80, 92, 80) + L(38, 98, 80, 98) + L(38, 116, 88, 116) +
          T(65, 160, '레시피 카드', 'g2-t', 13))) +
        TR(o[1], G('p1',
          R(155, 40, 80, 100, 'g2-c2', 8) + R(165, 50, 60, 20, 'g2-bx', 4) +
          [0, 1, 2].map(function (r) { return [0, 1, 2].map(function (k) { return R(165 + k * 21, 78 + r * 19, 16, 14, 'g2-bx', 3); }).join(''); }).join('') +
          T(195, 160, '계산기', 'g2-t', 13)) +
        G('out', R(160, 8, 70, 24, 'g2-ok', 12) + T(195, 25, '답 1개', 'g2-tk', 12), 'g2-off')) +
        TR(o[2], G('p2',
          R(290, 40, 70, 100, 'g2-bx', 4) + C(345, 92, 3, 'g2-fm') + T(325, 160, '문 + 종', 'g2-t', 13)) +
        G('bell', C(372, 44, 10, 'g2-c4') + R(366, 52, 12, 4, 'g2-c4', 2)) +
        G('guest', man(250, 96, 'g2-c2'))) +
        TR(o[3], G('p3',
          C(455, 90, 38, 'g2-bx') + L(455, 90, 455, 64, 'g2-la') + L(455, 90, 474, 90, 'g2-la') + C(455, 90, 3, 'g2-fa') +
          T(455, 160, '알람시계', 'g2-t', 13)) +
        G('clk', R(420, 8, 70, 24, 'g2-a', 12) + T(455, 25, '02:00', 'g2-ta', 12), 'g2-off')) +
        TR(PH ? [-235, 215] : null, G('stock', R(250, 186, 150, 26, 'g2-pp', 6) + T(325, 204, '재고 10개', 'g2-t', 13), 'g2-off')) +
        xs.map(function (x, k) { return TR(o[k], G('n' + k, T(x, 182, ['프로시저', '사용자 정의 함수', '트리거', '이벤트'][k], 'g2-ta', 13), 'g2-off')); }).join('');
      stage.innerHTML = PH ? svgv('0 0 340 435', html) : svg(240, html);
      var e = grab(stage);
      var S = [
        [-1, '가게에 사람이 일일이 하지 않아도 되는 <b>도구 네 개</b>가 있습니다. 모두 DB 안에서 돌아가는 <b>절차형 SQL</b>입니다.'],
        [0, '레시피 카드는 "이거 해 줘" 하고 <b>불러야</b>(CALL) 적힌 순서대로 일을 합니다 = <b>프로시저</b>.'],
        [1, '계산기는 숫자를 넣으면 <b>답 하나</b>를 돌려줍니다. 다른 계산 속에 끼워 쓸 수 있습니다 = <b>사용자 정의 함수</b>(RETURN).'],
        [2, '손님이 문을 열면 아무도 누르지 않아도 <b>종이 저절로</b> 울리고 재고 장부가 바뀝니다 = <b>트리거</b>(데이터 변경 이벤트에 자동 실행).'],
        [3, '알람시계는 사건이 아니라 <b>정해진 시각</b>에 울립니다 = <b>이벤트</b>(스케줄러).'],
        [9, '레시피 = 프로시저(호출), 계산기 = 함수(값 하나 반환), 문 종 = 트리거(INSERT·UPDATE·DELETE 때 자동), 알람 = 이벤트(시간 예약).']
      ];
      return { n: S.length, draw: function (i) {
        var f = S[i][0];
        for (var k = 0; k < 4; k++) {
          tg(e['p' + k], 'g2-dim', f >= 0 && f < 9 && f !== k);
          tg(e['n' + k], 'g2-off', !(f === k || f === 9));
        }
        tg(e.out, 'g2-off', f !== 1);
        tg(e.clk, 'g2-off', f !== 3);
        tg(e.bell, 'g2-blink', f === 2);
        tg(e.bell, 'g2-dim', f >= 0 && f < 9 && f !== 2);
        mv(e.guest, f === 2 ? 50 : 0, 0);
        tg(e.guest, 'g2-dim', f >= 0 && f < 9 && f !== 2);
        tg(e.stock, 'g2-off', f !== 2);
        txt(e.stock, f === 2 ? '재고 10 → 9개 (자동)' : '재고 10개');
        return S[i][1];
      } };
    }
  });

  /* ---------- 2. 윈도우 · 그룹 함수: 점수판 앞 선수들 ---------- */
  reg('윈도우 함수 · 그룹 함수', {
    title: '점수판 앞에 선 선수들', speed: 2000,
    init: function (stage) {
      var sc = [95, 90, 85, 85, 80], tm = ['A', 'B', 'A', 'B', 'A'], xs = [50, 110, 170, 230, 290], PH = isPH();
      var html =
        R(20, 18, 300, 30, 'g2-pp', 6) + T(170, 38, '점수 높은 순으로 섰습니다', 'g2-m', 12) +
        G('run', xs.map(function (x, k) {
          var c = tm[k] === 'A' ? 'g2-a' : 'g2-c2';
          return T(x, 72, sc[k], 'g2-t', 14) + man(x, 90, c) + T(x, 146, tm[k] + '팀', tm[k] === 'A' ? 'g2-ta' : 'g2-tc', PH ? 13 : 11);
        }).join('')) +
        G('lab', T(20, 180, '', 'g2-m', 12, 'start')) +
        xs.map(function (x, k) { return G('r' + k, R(x - 16, 190, 32, 28, 'g2-ok', 14) + T(x, 209, '', 'g2-tk', 14), 'g2-off'); }).join('');
      // 폰: 영수증을 선수 아래에 가로로 길게
      if (PH) stage.innerHTML = svgv('0 0 340 340', html +
        G('rec',
          R(20, 236, 300, 98, 'g2-pp', 6) + T(170, 258, 'ROLLUP(팀) 영수증', 'g2-ta', 13) + L(32, 268, 308, 268) +
          T(32, 292, 'A팀 소계', 'g2-t', 13, 'start') + T(150, 292, '260', 'g2-t', 13, 'end') +
          T(190, 292, 'B팀 소계', 'g2-t', 13, 'start') + T(308, 292, '175', 'g2-t', 13, 'end') +
          L(32, 304, 308, 304, 'g2-ln g2-dash') +
          T(32, 324, '총계', 'g2-ta', 13, 'start') + T(308, 324, '435', 'g2-ta', 13, 'end'), 'g2-off'));
      else stage.innerHTML = svg(250, html +
        G('rec',
          R(350, 40, 155, 150, 'g2-pp', 6) + T(427, 64, 'ROLLUP(팀) 영수증', 'g2-ta', 12) +
          L(362, 74, 493, 74) +
          T(362, 98, 'A팀 소계', 'g2-t', 13, 'start') + T(493, 98, '260', 'g2-t', 13, 'end') +
          T(362, 124, 'B팀 소계', 'g2-t', 13, 'start') + T(493, 124, '175', 'g2-t', 13, 'end') +
          L(362, 140, 493, 140, 'g2-ln g2-dash') +
          T(362, 166, '총계', 'g2-ta', 13, 'start') + T(493, 166, '435', 'g2-ta', 13, 'end'), 'g2-off'));
      var e = grab(stage);
      var S = [
        [null, '', '선수 5명이 점수 순으로 섰습니다. 85점이 <b>두 명</b>(공동 3등)입니다.'],
        [[1, 2, 3, 4, 5], 'ROW_NUMBER', '번호표를 나눠 주면 같은 점수라도 <b>1·2·3·4·5</b> 다른 번호 = <b>ROW_NUMBER</b>.'],
        [[1, 2, 3, 3, 5], 'RANK', '시상식 등수는 공동 3등이 둘이면 다음 사람은 <b>5등</b>(4등 건너뜀) = <b>RANK</b>.'],
        [[1, 2, 3, 3, 4], 'DENSE_RANK', '건너뛰지 않고 바로 다음 숫자 <b>4등</b> = <b>DENSE_RANK</b>. 어느 경우든 선수 5명은 <b>그대로 서 있습니다</b>(행 수 유지).'],
        ['rec', '', '팀별 합계와 전체 합계를 영수증처럼 뽑으면 <b>소계 + 총계</b> 행이 생깁니다 = <b>ROLLUP</b>. 모든 조합을 다 뽑으면 CUBE.'],
        [[1, 2, 3, 3, 5], 'RANK', '선수 옆에 숫자 붙이기 = <b>윈도우 함수</b>(OVER, 행 그대로) / 영수증 소계·총계 = <b>그룹 함수</b>(ROLLUP·CUBE·GROUPING SETS).']
      ];
      return { n: S.length, draw: function (i) {
        var s = S[i], arr = s[0] && s[0] !== 'rec' ? s[0] : null;
        for (var k = 0; k < 5; k++) {
          tg(e['r' + k], 'g2-off', !arr);
          if (arr) txt(e['r' + k], arr[k]);
        }
        txt(e.lab, s[1] ? s[1] + '() OVER (ORDER BY 점수 DESC)' : '');
        tg(e.rec, 'g2-off', !(s[0] === 'rec' || i === S.length - 1));
        tg(e.run, 'g2-dim', s[0] === 'rec');
        return s[2];
      } };
    }
  });

  /* ---------- 3. 조인 · 서브쿼리: 짝 맞추기 / 문지기 ---------- */
  reg('조인 · 서브쿼리', {
    title: '짝 맞추기와 문지기', speed: 2000,
    modes: [['j', '짝 맞추기 (조인)'], ['s', '문지기 (서브쿼리)']],
    init: function (stage, mode) {
      if (mode === 's') {
        var sc = [70, 85, 90, 60, 80];
        stage.innerHTML = svg(240,
          G('room', R(170, 14, 180, 64, 'g2-c2', 8) + T(260, 34, '안쪽 방: 반 점수', 'g2-tc', 12) + T(260, 58, '65 · 75 · 80', 'g2-t', 14)) +
          G('ans', R(205, 86, 110, 26, 'g2-ok', 13) + T(260, 104, '최고 = 80', 'g2-tk', 13), 'g2-off') +
          R(250, 120, 20, 100, 'g2-pp', 4) +
          G('sign', R(330, 90, 140, 26, 'g2-a', 6) + T(400, 108, '80 보다 큰 사람만', 'g2-ta', 12), 'g2-off') +
          sc.map(function (v, k) {
            return G('m' + k, man(40 + k * 40, 150, v > 80 ? 'g2-a' : 'g2-bx') + T(40 + k * 40, 210, v, 'g2-t', 13));
          }).join('') +
          T(430, 232, '통과', 'g2-m', 12));
        var e = grab(stage);
        var S = [
          ['바깥 줄의 5명이 문을 통과하려 합니다. 문지기는 기준을 <b>안쪽 방</b>에 먼저 물어봅니다.', 0],
          ['안쪽 방이 먼저 답합니다: 반 최고 점수 <b>80</b>. 괄호 안 쿼리가 <b>먼저 실행</b>되는 것 = <b>서브쿼리</b>.', 1],
          ['기준표 "80 보다 큰 사람만"이 붙고, 85·90 두 명만 통과합니다. 80 은 같을 뿐 크지 않아 못 지나갑니다.', 2],
          ['안쪽 방 = 서브쿼리, 기준표 = 바깥 WHERE. "모든 값보다 크다" <b>&gt; ALL</b> = 최댓값보다 큼, <b>&gt; ANY</b> = 최솟값보다 큼.', 2]
        ];
        return { n: S.length, draw: function (i) {
          var p = S[i][1];
          tg(e.ans, 'g2-off', p < 1);
          tg(e.sign, 'g2-off', p < 2);
          sc.forEach(function (v, k) {
            var pass = p >= 2 && v > 80;
            mv(e['m' + k], pass ? 330 - k * 40 + (v === 90 ? 60 : 0) : 0, 0);
            tg(e['m' + k], 'g2-dim', p >= 2 && !pass);
          });
          tg(e.room, 'g2-dim', p >= 2 && i < 3);
          return S[i][0];
        } };
      }
      var st = ['가', '나', '다', '라'], dp = ['컴공', '전자', '기계'], pair = [0, 1, -1, 0];
      var sy = function (k) { return 40 + k * 48; }, dy = function (k) { return 60 + k * 56; };
      var lines = '';
      st.forEach(function (s, k) { dp.forEach(function (d, j) {
        lines += G('x' + k + j, L(130, sy(k), 380, dy(j), 'g2-ln g2-dash'), 'g2-off');
      }); });
      stage.innerHTML = svg(240,
        lines +
        st.map(function (s, k) { return G('s' + k, R(60, sy(k) - 16, 70, 32, 'g2-a', 16) + T(95, sy(k) + 5, s, 'g2-ta', 14)); }).join('') +
        dp.map(function (d, j) { return G('d' + j, R(380, dy(j) - 16, 80, 32, 'g2-c2', 16) + T(420, dy(j) + 5, d, 'g2-tc', 14)); }).join('') +
        st.map(function (s, k) { return pair[k] < 0 ? '' : G('l' + k, L(130, sy(k), 380, dy(pair[k]), 'g2-la'), 'g2-off'); }).join('') +
        G('nul', R(160, sy(2) - 14, 64, 28, 'g2-pp g2-dash', 14) + T(192, sy(2) + 5, 'NULL', 'g2-m', 12), 'g2-off') +
        G('cnt', T(260, 232, '', 'g2-ta', isPH() ? 15 : 13)));
      var e = grab(stage);
      var J = [
        ['왼쪽은 학생 4명, 오른쪽은 학과 3개입니다. "다"는 학과가 비어 있고(NULL), 기계과에는 학생이 없습니다.', 0],
        ['학과가 같은 사람끼리만 손을 잡습니다. 짝 없는 다·기계는 빠집니다 = <b>내부(동등) 조인</b>, 3쌍.', 1],
        ['왼쪽 사람은 <b>모두 남기고</b>, 짝 없는 다는 빈 의자(<b>NULL</b>)와 앉습니다 = <b>LEFT OUTER JOIN</b>, 4행.', 2],
        ['조건 없이 모두와 한 번씩 악수하면 4 × 3 = <b>12</b>쌍 = <b>CROSS JOIN</b>(카티션 곱).', 3],
        ['손잡기 조건 = ON 절, 빈 의자 = 외부 조인의 NULL, 전원 악수 = 교차 조인. 같은 이름 열로 자동 연결하면 자연 조인입니다.', 2]
      ];
      return { n: J.length, draw: function (i) {
        var p = J[i][1];
        st.forEach(function (s, k) {
          if (pair[k] >= 0) tg(e['l' + k], 'g2-off', !(p === 1 || p === 2));
          tg(e['s' + k], 'g2-dim', p === 1 && pair[k] < 0);
          dp.forEach(function (d, j) { tg(e['x' + k + j], 'g2-off', p !== 3); });
        });
        tg(e.d2, 'g2-dim', p === 1 || p === 2);
        tg(e.nul, 'g2-off', p !== 2);
        txt(e.cnt, ['', '결과 3행', '결과 4행', '결과 12행'][p]);
        return J[i][0];
      } };
    }
  });

  /* ---------- 4. 테이블 생성 · 칼럼 속성: 칸마다 규칙이 있는 신청서 ---------- */
  reg('테이블 생성 · 칼럼 속성', {
    title: '칸마다 규칙이 있는 신청서', speed: 2000,
    init: function (stage) {
      var cells = '', PH = isPH(), sm = PH ? 13 : 11;
      for (var k = 0; k < 8; k++) cells += G('c' + k, R(150 + k * 24, 44, 20, 28, 'g2-bx', 3) + T(160 + k * 24, 64, '', 'g2-t', 14));
      var mt = ['양식 = 테이블', '칸 = 칼럼', '* = NOT NULL', '범위 = CHECK', '자동값 = DEFAULT', '고정칸 = CHAR'];
      var html =
        R(40, 14, PH ? 370 : 360, 222, 'g2-pp', 10) +
        T(60, 64, '학번', 'g2-t', 14, 'start') + T(118, 64, '*', 'g2-tb', 16) + cells + T(PH ? 376 : 372, 64, 'CHAR(8)', 'g2-m', sm) +
        T(60, 118, '이름', 'g2-t', 14, 'start') + T(118, 118, '*', 'g2-tb', 16) +
        '<rect x="150" y="98" width="60" height="28" rx="3" class="g2-bx" data-id="nm"/>' +
        G('nmt', T(158, 118, '', 'g2-t', 14, 'start')) + T(PH ? 290 : 372, 118, 'VARCHAR', 'g2-m', sm) +
        T(60, 172, '점수', 'g2-t', 14, 'start') + R(150, 152, 70, 28, 'g2-bx', 3) +
        G('sct', T(185, 172, '', 'g2-t', 14)) + T(290, 172, '0~100 만', 'g2-m', sm) +
        G('stamp', R(250, 196, 110, 30, 'g2-bad', 8) + T(305, 216, 'CHECK 반려', 'g2-tb', 13), 'g2-off') +
        G('def', R(250, 196, 110, 30, 'g2-ok', 8) + T(305, 216, '자동으로 0', 'g2-tk', 13), 'g2-off') +
        G('star', T(60, 222, '* 빈칸이면 접수 불가', 'g2-tb', PH ? 13 : 12, 'start'));
      // 폰: 정리표를 신청서 아래에 2열 3줄로
      if (PH) stage.innerHTML = svgv('30 0 385 360', html +
        G('map', R(40, 248, 370, 104, 'g2-a', 8) + mt.map(function (s, k) {
          return T(k % 2 ? 318 : 132, 274 + Math.floor(k / 2) * 30, s, k ? 'g2-t' : 'g2-ta', 13);
        }).join(''), 'g2-off'));
      else stage.innerHTML = svg(250, html +
        G('map', R(410, 30, 100, 190, 'g2-a', 8) + mt.map(function (s, k) {
          return T(460, 56 + k * 28, s, k ? 'g2-t' : 'g2-ta', 11);
        }).join(''), 'g2-off'));
      var e = grab(stage), nm = stage.querySelector('[data-id=nm]');
      var S = [
        ['칸마다 규칙이 인쇄된 빈 신청서입니다. 이 양식을 만드는 것이 <b>CREATE TABLE</b> 입니다.', 'S1', ''],
        ['학번 칸은 <b>8칸 고정</b>입니다. "S1" 두 글자만 써도 남은 6칸은 <b>공백</b>으로 채워집니다 = <b>CHAR(8)</b>.', 'S1', ''],
        ['이름 칸은 쓴 글자만큼만 늘어납니다 = <b>VARCHAR</b>(가변 길이).', 'S1', '홍길동'],
        ['점수에 120 을 쓰면 "0~100 만" 규칙에 걸려 <b>반려</b>됩니다 = <b>CHECK</b> 제약.', 'S1', '홍길동', '120', 'stamp'],
        ['점수를 비우면 <b>기본값 0</b>이 자동으로 들어갑니다 = <b>DEFAULT</b>. 별표 칸을 비우면 접수 자체가 안 됩니다 = <b>NOT NULL</b>.', 'S1', '홍길동', '0', 'def'],
        ['양식 = 테이블, 칸 = 칼럼, 칸 크기·종류 = 칼럼 속성(타입·길이), 규칙 = 제약조건입니다.', 'S1', '홍길동', '0', 'map']
      ];
      return { n: S.length, draw: function (i) {
        var s = S[i], id = i >= 1 ? s[1] : '';
        for (var k = 0; k < 8; k++) {
          txt(e['c' + k], i >= 1 ? (id[k] || '·') : '');
          tg(e['c' + k], 'g2-dim', i >= 1 && k >= id.length && i < 2);
        }
        txt(e.nmt, s[2]);
        nm.setAttribute('width', s[2] ? 66 : 60);
        txt(e.sct, s[3] || '');
        tg(e.stamp, 'g2-off', s[4] !== 'stamp');
        tg(e.def, 'g2-off', s[4] !== 'def');
        tg(e.star, 'g2-blink', i === 4);
        tg(e.map, 'g2-off', s[4] !== 'map');
        return s[0];
      } };
    }
  });

  /* ---------- 5. 데이터 모델 · 품질 검증: 집 짓기 도면 ---------- */
  reg('데이터 모델 · 품질 검증', {
    title: '집 짓기 도면 세 장과 검사관', speed: 2000,
    init: function (stage) {
      var chk = ['정확', '완전', '준거', '최신', '일관', '활용'], PH = isPH(), sm = PH ? 13 : 11;
      // 폰: 위 줄 스케치·설계도, 아래 줄 시공 도면 + 검사표(3×2)
      var o = PH ? [[10, 0], [20, 0], [-330, 190]] : [];
      var html =
        TR(o[0], G('a0', R(20, 20, 140, 120, 'g2-pp', 8) +
          '<ellipse cx="62" cy="62" rx="30" ry="20" class="g2-a"/><ellipse cx="118" cy="98" rx="30" ry="20" class="g2-c2"/>' +
          L(80, 76, 100, 86, 'g2-la') + T(62, 66, '거실', 'g2-t', sm) + T(118, 102, '부엌', 'g2-t', sm) +
          T(90, 160, '스케치', 'g2-t', 13))) +
        TR(o[1], G('a1', R(190, 20, 140, 120, 'g2-pp', 8) +
          R(204, 36, 60, 50, 'g2-a', 2) + R(264, 36, 52, 50, 'g2-c2', 2) + R(204, 86, 112, 40, 'g2-bx', 2) +
          T(234, 66, '거실', 'g2-t', sm) + T(290, 66, '부엌', 'g2-t', sm) + T(260, 111, '4m × 9m', 'g2-m', sm) +
          T(260, 160, '설계도', 'g2-t', 13))) +
        TR(o[2], G('a2', R(360, 20, 140, 120, 'g2-pp', 8) +
          R(374, 36, 112, 90, 'g2-bx', 2) + L(380, 60, 480, 60, 'g2-la g2-dash') + (PH ? L(472, 40, 472, 120, 'g2-lb g2-dash') : L(430, 40, 430, 120, 'g2-lb g2-dash')) +
          T(430, 84, '배관·자재', 'g2-t', sm) + T(430, 104, '철근 D13', 'g2-m', sm) +
          T(430, 160, '시공 도면', 'g2-t', 13))) +
        [0, 1, 2].map(function (k) { return TR(o[k], G('n' + k, T(90 + k * 170, 182, ['개념적 (E-R)', '논리적 (테이블·키)', '물리적 (타입·인덱스)'][k], 'g2-ta', PH ? 13 : 12), 'g2-off')); }).join('');
      if (PH) stage.innerHTML = svgv('0 0 380 390', html +
        G('ins', man(278, 214, 'g2-c4') + chk.map(function (c, k) {
          var x = 190 + (k % 3) * 60, y = 256 + Math.floor(k / 3) * 34;
          return G('k' + k, R(x, y, 56, 26, 'g2-ok', 13) + T(x + 28, y + 18, c + '성', 'g2-tk', 13), 'g2-off');
        }).join(''), 'g2-off'));
      else stage.innerHTML = svg(250, html +
        G('ins', man(30, 200, 'g2-c4') + chk.map(function (c, k) {
          return G('k' + k, R(60 + k * 72, 204, 64, 26, 'g2-ok', 13) + T(92 + k * 72, 222, c + '성', 'g2-tk', 12), 'g2-off');
        }).join(''), 'g2-off'));
      var e = grab(stage);
      var S = [
        [-1, 0, '집을 지을 때 도면이 세 장 나옵니다. DB 도 똑같이 <b>세 단계 데이터 모델</b>을 그립니다.'],
        [0, 0, '방이 무엇이 있고 어떻게 이어지는지만 그린 <b>스케치</b> = <b>개념적 모델</b>(E-R). 어떤 자재(DBMS)를 쓸지 아직 모릅니다.'],
        [1, 0, '방 크기·문 위치를 정한 <b>설계도</b> = <b>논리적 모델</b>. 테이블·키·관계를 정하고 정규화합니다.'],
        [2, 0, '배관·철근까지 적은 <b>시공 도면</b> = <b>물리적 모델</b>. 칼럼 타입·인덱스·저장 구조를 정합니다.'],
        [9, 6, '검사관이 도면을 확인합니다: 요구대로인가·빠짐없나·규정 지켰나·지금 기준인가·서로 맞나·쓰기 쉬운가 = <b>품질 검증 기준</b>.'],
        [9, 6, '스케치 = 개념적, 설계도 = 논리적, 시공 도면 = 물리적. 검사표 = <b>정확성·완전성·준거성·최신성·일관성·활용성</b>.']
      ];
      return { n: S.length, draw: function (i) {
        var f = S[i][0];
        for (var k = 0; k < 3; k++) {
          tg(e['a' + k], 'g2-dim', f >= 0 && f < 9 && f !== k);
          tg(e['n' + k], 'g2-off', !(f === 9 || (f >= 0 && k <= f)));
        }
        tg(e.ins, 'g2-off', f !== 9);
        for (var j = 0; j < 6; j++) tg(e['k' + j], 'g2-off', j >= S[i][1]);
        return S[i][2];
      } };
    }
  });

  /* ---------- 6. DB 이중화 · 암호화: 매표소 두 개와 금고 ---------- */
  reg('DB 이중화 · 암호화 · 접근제어', {
    title: '매표소 두 개와 자동 금고', speed: 2000,
    init: function (stage) {
      var q = [0, 1, 2, 3], PH = isPH();
      // 폰: 금고를 왼쪽 아래(손님 줄 아래)로
      var so = PH ? [-376, 110] : null;
      stage.innerHTML = (PH ? svgv.bind(null, '0 0 320 308') : svg.bind(null, 240))(
        G('A', R(190, 24, 110, 70, 'g2-ok', 8) + T(245, 54, '창구 A', 'g2-t', 14) + G('As', T(245, 78, '영업 중', 'g2-tk', 12))) +
        G('Ax', L(200, 30, 290, 88, 'g2-lb') + L(290, 30, 200, 88, 'g2-lb'), 'g2-off') +
        G('B', R(190, 140, 110, 70, 'g2-bx', 8) + T(245, 170, '창구 B', 'g2-t', 14) + G('Bs', T(245, 194, '대기', 'g2-m', 12))) +
        q.map(function (k) { return G('p' + k, man(30 + k * 34, 100, 'g2-a')); }).join('') +
        TR(so, G('safe', R(380, 70, 110, 100, 'g2-c4', 10) + C(435, 120, 22, 'g2-bx') + L(435, 120, 448, 110, 'g2-la') +
          T(435, 190, '', 'g2-t', 12), 'g2-off') +
        G('bag', R(330, 108, 30, 24, 'g2-a', 4) + T(345, 125, '₩', 'g2-ta', 12), 'g2-off')));
      var e = grab(stage);
      // 손님 위치: 0=줄, 1=A 앞, 2=B 앞
      var S = [
        [[0, 0, 0, 0], 'n', '같은 일을 하는 창구가 <b>두 개</b> 있습니다. 한쪽이 고장 나도 표를 팔 수 있게 한 것 = <b>DB 이중화</b>.'],
        [[1, 1, 0, 0], 'as', '평소에는 A 만 열고 B 는 대기합니다 = <b>활동-대기</b>(Active-Standby). 손님은 모두 A 로 갑니다.'],
        [[2, 2, 0, 0], 'fail', 'A 가 고장 나면 <b>B 가 바로 이어받습니다</b>. 그래서 서비스가 끊기지 않습니다.'],
        [[1, 2, 1, 2], 'aa', '둘 다 열면 손님을 나눠 받아 더 빠릅니다 = <b>활동-활동</b>(Active-Active). 대신 두 창구 장부를 맞추기가 복잡합니다.'],
        [[1, 2, 1, 2], 'safe', '번 돈은 금고에 넣는 순간 <b>금고가 알아서 잠급니다</b>. 직원이 따로 자물쇠를 채울 필요가 없습니다 = <b>TDE</b>. 직원이 직접 잠그면 API 방식.'],
        [[1, 2, 1, 2], 'safe', '두 창구 = 이중화, 대기 창구 = Standby, 자동 금고 = TDE 암호화. 금고 열쇠를 직무별로 나눠 주는 것 = <b>역할(ROLE) 기반 접근제어</b>.']
      ];
      return { n: S.length, draw: function (i) {
        var s = S[i], m = s[1];
        q.forEach(function (k) {
          var at = s[0][k], j = s[0].slice(0, k).filter(function (v) { return v === at; }).length;
          mv(e['p' + k], at === 0 ? 0 : 160 - j * 26 - (30 + k * 34), at === 2 ? 66 : at === 1 ? -50 : 0);
          tg(e['p' + k], 'g2-dim', at === 0 && m !== 'n');
        });
        var aOn = m !== 'fail', bOn = m === 'fail' || m === 'aa' || m === 'safe';
        e.A.querySelector('rect').setAttribute('class', aOn ? 'g2-ok' : 'g2-bad');
        txt(e.As, aOn ? '영업 중' : '고장');
        e.As.querySelector('text').setAttribute('class', aOn ? 'g2-tk' : 'g2-tb');
        tg(e.Ax, 'g2-off', m !== 'fail');
        e.B.querySelector('rect').setAttribute('class', bOn ? 'g2-ok' : 'g2-bx');
        txt(e.Bs, bOn ? '영업 중' : '대기');
        e.Bs.querySelector('text').setAttribute('class', bOn ? 'g2-tk' : 'g2-m');
        tg(e.safe, 'g2-off', m !== 'safe');
        tg(e.bag, 'g2-off', m !== 'safe');
        mv(e.bag, i === 4 || i === 5 ? 75 : 0, 0);
        txt(e.safe, m === 'safe' ? '넣으면 자동 잠금' : '');
        return s[2];
      } };
    }
  });

  /* ---------- 7. 파티셔닝 · 클러스터링 · 사이징: 도서관 책장 ---------- */
  reg('파티셔닝 · 클러스터링 · 사이징', {
    title: '도서관 책 정리', speed: 2000,
    init: function (stage) {
      var yr = [22, 24, 23, 22, 23, 24, 24, 22, 23], cl = ['g2-a', 'g2-c2', 'g2-a', 'g2-c4', 'g2-c2', 'g2-a', 'g2-c4', 'g2-c2', 'g2-a'];
      var shelves = [2022, 2023, 2024], PH = isPH();
      // 폰: 책장을 위, 뒤섞인 더미를 아래로 (책장 좌표를 so 만큼 옮김)
      var so = PH ? [-230, 0] : [0, 0];
      stage.innerHTML = (PH ? svgv.bind(null, '0 0 280 372') : svg.bind(null, 250))(
        TR(so, shelves.map(function (y, k) {
          return G('sh' + k, R(240, 30 + k * 66, 260, 56, 'g2-pp', 6) + L(250, 80 + k * 66, 490, 80 + k * 66, 'g2-ln') + T(470, 52 + k * 66, y, 'g2-m', 12));
        }).join('')) +
        yr.map(function (y, k) { return G('b' + k, R(0, 0, 22, 44, cl[k], 3) + T(11, 26, y, 'g2-t', 10)); }).join('') +
        TR(PH ? [-230, 4] : null, G('rule', L(250, 236, 360, 236, 'g2-la') + L(250, 230, 250, 242, 'g2-la') + L(360, 230, 360, 242, 'g2-la') +
          T(305, 228, '두께 × 권수', 'g2-ta', 12), 'g2-off')) +
        G('note', T(PH ? 14 : 20, PH ? 250 : 236, '', 'g2-m', 12, 'start')));
      var e = grab(stage);
      // 섞인 더미 위치
      var pile = yr.map(function (y, k) {
        return PH ? [50 + (k % 5) * 36 + (k > 4 ? 18 : 0), 260 + (k > 4 ? 56 : 0) + (k % 2) * 6]
          : [20 + (k % 5) * 36 + (k > 4 ? 18 : 0), 70 + (k > 4 ? 60 : 0) + (k % 2) * 6];
      });
      function shelfPos(sorted) {
        var cnt = [0, 0, 0], out = [];
        var order = yr.map(function (y, k) { return k; });
        if (sorted) order.sort(function (a, b) { return yr[a] - yr[b] || cl[a].localeCompare(cl[b]) || a - b; });
        order.forEach(function (k) { var s = yr[k] - 22; out[k] = [256 + cnt[s] * 26 + so[0], 34 + s * 66 + so[1]]; cnt[s]++; });
        return out;
      }
      var P1 = shelfPos(false), P2 = shelfPos(true);
      var S = [
        ['pile', -1, '', '책 9권이 연도도 시리즈(색)도 뒤섞여 쌓여 있습니다. 원하는 책을 찾으려면 전부 뒤져야 합니다.'],
        ['p1', -1, '', '연도별 책장으로 나눠 꽂습니다 = <b>범위 파티셔닝</b>(큰 테이블을 조각으로).'],
        ['p1', 2, '', '"2024년 책"을 찾을 때는 2024 칸만 봅니다. 나머지 칸은 열어 보지도 않습니다 = 필요한 파티션만 읽기.'],
        ['p2', -1, '', '같은 색 시리즈는 <b>바로 옆</b>에 모아 둡니다. 한 번 손을 뻗어 같이 꺼냄 = <b>클러스터링</b>(같은 블록에 저장). 대신 새 책이 오면 자리를 다시 비켜야 합니다.'],
        ['p2', -1, 'rule', '책장 길이는 미리 계산합니다: 책 두께 × (지금 권수 + 해마다 늘 권수 × 보관 연수) = <b>테이블 저장 사이징</b>.'],
        ['p2', -1, 'rule', '연도 책장 = 파티셔닝, 같은 시리즈 옆에 = 클러스터링, 책장 길이 계산 = 사이징. 자주 같이 쓰는 걸 가까이 = <b>지역성(Locality)</b>.']
      ];
      return { n: S.length, draw: function (i) {
        var s = S[i], P = s[0] === 'pile' ? pile : s[0] === 'p1' ? P1 : P2;
        yr.forEach(function (y, k) {
          mv(e['b' + k], P[k][0], P[k][1]);
          tg(e['b' + k], 'g2-dim', s[1] >= 0 && y - 22 !== s[1]);
        });
        for (var k = 0; k < 3; k++) tg(e['sh' + k], 'g2-dim', s[1] >= 0 && k !== s[1]);
        tg(e.rule, 'g2-off', s[2] !== 'rule');
        txt(e.note, s[0] === 'pile' ? '뒤섞인 더미' : '');
        return s[3];
      } };
    }
  });

  /* ---------- 8. 반정규화: 조리대 위 소금 한 통 더 ---------- */
  reg('반정규화 기법', {
    title: '조리대 위에 소금 한 통 더', speed: 2000,
    init: function (stage) {
      stage.innerHTML = svg(240,
        R(20, 150, 200, 20, 'g2-pp', 4) + T(120, 190, '조리대', 'g2-t', 13) +
        R(330, 40, 170, 150, 'g2-bx', 8) + T(415, 210, '창고', 'g2-t', 13) +
        G('salt', R(360, 100, 44, 50, 'g2-a', 8) + T(382, 130, '소금', 'g2-ta', 11)) +
        G('saltL', T(382, 92, '', 'g2-tb', 11), 'g2-off') +
        G('oil', R(420, 100, 44, 50, 'g2-c2', 8) + T(442, 130, '기름', 'g2-tc', 11)) +
        G('chef', man(60, 106, 'g2-c4')) +
        G('copy', R(140, 104, 40, 46, 'g2-a', 8) + T(160, 132, '소금', 'g2-ta', 11), 'g2-off') +
        G('copyL', T(160, 96, '옛 소금', 'g2-tb', 11), 'g2-off') +
        G('memo', R(30, 20, 130, 40, 'g2-ok', 6) + T(95, 45, '오늘 합계 50그릇', 'g2-tk', 12), 'g2-off') +
        G('path', L(80, 128, 330, 128, 'g2-la g2-dash'), 'g2-off'));
      var e = grab(stage);
      var S = [
        [0, 0, 0, 0, 0, '재료는 <b>창고 한 곳</b>에만 둡니다. 같은 것이 두 군데 없으니 헷갈릴 일이 없습니다 = <b>정규화</b> 상태.'],
        [1, 0, 0, 0, 1, '요리할 때마다 창고까지 오갑니다. 정확하지만 느립니다 = 테이블을 매번 <b>조인</b>하는 비용.'],
        [0, 1, 0, 0, 0, '자주 쓰는 소금을 조리대에도 <b>한 통 더</b> 둡니다. 훨씬 빨라집니다 = <b>중복 칼럼 추가</b>(반정규화).'],
        [0, 1, 1, 0, 0, '매번 세지 않도록 오늘 합계를 <b>적어 둡니다</b> = <b>파생 칼럼</b>(계산값 미리 저장).'],
        [0, 1, 1, 1, 0, '창고 소금만 새것으로 바꾸고 조리대 것은 그대로면 <b>둘이 달라집니다</b> = 반정규화의 대가, <b>일관성 저하</b>.'],
        [0, 1, 1, 1, 0, '창고 한 곳 = 정규화, 조리대 한 통 더 = 중복 칼럼, 합계 메모 = 파생 칼럼. 빠름 ↔ 불일치 위험을 맞바꾸는 것이 <b>반정규화</b>.']
      ];
      return { n: S.length, draw: function (i) {
        var s = S[i];
        mv(e.chef, s[0] ? 240 : 0, 0);
        tg(e.path, 'g2-off', !s[4]);
        tg(e.copy, 'g2-off', !s[1]);
        tg(e.memo, 'g2-off', !s[2]);
        tg(e.copyL, 'g2-off', !s[3]);
        tg(e.saltL, 'g2-off', !s[3]);
        txt(e.saltL, '새 소금');
        e.copy.querySelector('rect').setAttribute('class', s[3] ? 'g2-bad' : 'g2-a');
        return s[5];
      } };
    }
  });

  /* ---------- 9. 물리 모델 품질 · CRUD · 튜닝: 담당표와 내비게이션 ---------- */
  reg('물리 모델 품질 · CRUD · 튜닝', {
    title: '업무 담당표와 내비게이션', speed: 2100,
    init: function (stage) {
      var rows = ['회원 가입', '주문 등록', '주문 취소'], cols = ['회원', '주문', '상품'];
      var M = [['C', '', ''], ['R', 'C', 'R'], ['', 'D', '']];
      var g = '';
      cols.forEach(function (c, j) { g += G('h' + j, R(100 + j * 50, 20, 46, 26, 'g2-a', 4) + T(123 + j * 50, 38, c, 'g2-ta', 12)); });
      rows.forEach(function (r, k) {
        g += T(92, 74 + k * 34, r, 'g2-t', 12, 'end');
        cols.forEach(function (c, j) { g += G('m' + k + j, R(100 + j * 50, 54 + k * 34, 46, 28, 'g2-bx', 4) + T(123 + j * 50, 73 + k * 34, '', 'g2-t', 14)); });
      });
      var PH = isPH();
      // 폰: 내비게이션·색인 그림을 담당표 아래로
      stage.innerHTML = (PH ? svgv.bind(null, '20 0 270 368') : svg.bind(null, 250))(
        // 빨간 점선 상자는 표 아래에 깔아 상품 열 칸이 가려지지 않게
        G('miss', R(196, 16, 54, 160, 'g2-bad g2-dash', 8) + T(223, 196, 'C 없음!', 'g2-tb', 12), 'g2-off') + g +
        TR(PH ? [-260, 150] : null, G('map',
          C(300, 150, 12, 'g2-a') + T(300, 180, '출발', 'g2-m', 11) + C(490, 150, 12, 'g2-ok') + T(490, 180, '도착', 'g2-m', 11) +
          '<path d="M312 150 Q395 40 478 150" class="g2-ln" data-id="r1"/>' +
          '<path d="M312 150 Q395 230 478 150" class="g2-ln" data-id="r2"/>' +
          G('r1t', T(395, 84, '짧지만 꽉 막힘', 'g2-m', 11)) + G('r2t', T(395 , 206, '조금 멀지만 한산', 'g2-m', 11)), 'g2-off')) +
        TR(PH ? [-200, 150] : null, G('book', R(290, 40, 90, 120, 'g2-pp', 6) + R(380, 50, 14, 24, 'g2-a', 3) + T(335, 84, '김 → p.12', 'g2-ta', 12) +
          T(335, 112, '…수 → ?', 'g2-tb', 12) + T(335, 182, '책 뒤 색인', 'g2-m', 11), 'g2-off')));
      var e = grab(stage), r1 = stage.querySelector('[data-id=r1]'), r2 = stage.querySelector('[data-id=r2]');
      var S = [
        [0, 0, '', '업무(행)와 테이블(열)로 된 <b>담당표</b>입니다. 각 업무가 어느 테이블을 만들고·읽고·고치고·지우는지 적습니다.'],
        [1, 0, '', '칸마다 C(만듦)·R(읽음)·U(고침)·D(지움)를 씁니다 = <b>CRUD 매트릭스</b>.'],
        [1, 1, '', '상품 열에는 <b>C 가 없습니다</b>. 상품을 등록하는 업무가 빠졌다는 신호입니다. 테이블마다 C 가 하나 이상 있어야 합니다.'],
        [1, 1, 'map', '내비게이션은 지도 규칙만 보지 않고 <b>교통량 통계</b>로 가장 빨리 도착할 길을 고릅니다 = <b>비용 기반 옵티마이저(CBO)</b>.'],
        [1, 1, 'book', '"김"으로 시작하는 이름은 책 뒤 색인으로 바로 찾지만, "…수"로 끝나는 이름은 처음부터 다 넘겨야 합니다 = <code>LIKE \'%수\'</code> 는 <b>인덱스를 못 씀</b>.'],
        [1, 1, 'book', '담당표 = CRUD 분석, 내비게이션 = 옵티마이저(실행 계획), 책 색인 = 인덱스. 색인을 살리는 조건으로 쓰는 것이 <b>SQL 튜닝</b>입니다.']
      ];
      return { n: S.length, draw: function (i) {
        var s = S[i];
        rows.forEach(function (r, k) { cols.forEach(function (c, j) { txt(e['m' + k + j], s[0] ? M[k][j] : ''); }); });
        tg(e.miss, 'g2-off', !s[1]);
        tg(e.map, 'g2-off', s[2] !== 'map');
        tg(e.book, 'g2-off', s[2] !== 'book');
        r1.setAttribute('class', 'g2-ln g2-dash');
        r2.setAttribute('class', s[2] === 'map' ? 'g2-lk' : 'g2-ln');
        return s[3];
      } };
    }
  });

  /* ---------- 10. 데이터 전환 기술 · 계획: 이사 ---------- */
  reg('데이터 전환 기술 · 계획', {
    title: '이사로 보는 ETL', speed: 2000,
    init: function (stage) {
      var bx = [['부엌', 'g2-a'], ['주방', 'g2-a'], ['깨짐', 'g2-bad'], ['책', 'g2-c2']];
      var PH = isPH();
      // 폰: 옛집·트럭은 위 줄, 새집은 트럭 아래, 점검표는 맨 아래
      stage.innerHTML = (PH ? svgv.bind(null, '0 0 320 445') : svg.bind(null, 250))(
        '<path d="M20 90 L75 50 L130 90 Z" class="g2-bx"/>' + R(30, 90, 90, 80, 'g2-bx', 2) + T(75, 190, '옛집 (AS-IS)', 'g2-t', 12) +
        R(190, 100, 120, 60, 'g2-c4', 8) + C(215, 166, 10, 'g2-bx') + C(285, 166, 10, 'g2-bx') + T(250, 196, '트럭에서 정리', 'g2-t', 12) +
        TR(PH ? [-190, 170] : null, '<path d="M380 90 L440 46 L500 90 Z" class="g2-a"/>' + R(390, 90, 100, 80, 'g2-a', 2) + T(440, 190, '새집 (TO-BE)', 'g2-t', 12)) +
        bx.map(function (b, k) { return G('b' + k, R(0, 0, 36, 30, b[1], 4) + T(18, 20, b[0], 'g2-t', PH ? 11 : 10)); }).join('') +
        G('lab', T(250, 30, '', 'g2-ta', 14)) +
        TR(PH ? [-100, 200] : null, G('chk', R(150, 206, 220, 32, 'g2-ok', 8) + T(260, 227, '점검표: 전 ✓  중 ✓  후 ✓', 'g2-tk', 12), 'g2-off')));
      var e = grab(stage);
      var P = PH ? {
        o: [[40, 100], [80, 100], [40, 134], [80, 134]],
        t: [[200, 66], [236, 66], [272, 66], [236, 112]],
        tx: [[200, 66], [236, 66], [60, 236], [272, 66]],
        n: [[206, 270], [246, 270], [60, 236], [226, 304]]
      } : {
        o: [[40, 100], [80, 100], [40, 134], [80, 134]],
        t: [[200, 66], [236, 66], [272, 66], [236, 112]],
        tx: [[200, 66], [236, 66], [330, 210], [272, 66]],
        n: [[396, 100], [436, 100], [330, 210], [416, 134]]
      };
      var S = [
        ['o', '', 0, '옛집의 짐을 새집으로 옮깁니다. 옛 시스템 데이터를 새 시스템으로 옮기는 <b>데이터 전환</b>과 같습니다.'],
        ['t', 'E · 추출', 0, '먼저 옛집에서 짐을 <b>꺼냅니다</b> = <b>Extraction(추출)</b>.'],
        ['tx', 'T · 변환', 0, '트럭에서 깨진 것은 버리고, "부엌"·"주방"처럼 제각각인 이름표를 <b>하나로 통일</b>합니다 = <b>Transformation(변환)</b>, 정제.'],
        ['n', 'L · 적재', 0, '정리된 상자를 새집에 <b>넣습니다</b> = <b>Loading(적재)</b>.'],
        ['n', 'L · 적재', 1, '이사 전·중·후 점검표로 빠진 짐이 없는지 확인하고, 미리 <b>리허설</b>로 시간을 재 봅니다 = 전환 계획·<b>체크리스트</b>.'],
        ['n', 'ETL', 1, '꺼내기 = 추출, 버리고 이름표 통일 = 변환, 새집에 넣기 = 적재. 새집 입주 전 기본 살림 채우기 = <b>초기 데이터 구축</b>.']
      ];
      return { n: S.length, draw: function (i) {
        var s = S[i], p = P[s[0]];
        bx.forEach(function (b, k) {
          mv(e['b' + k], p[k][0], p[k][1]);
          tg(e['b' + k], 'g2-off', (s[0] === 'tx' || s[0] === 'n') && k === 2);
          txt(e['b' + k], (s[0] === 'tx' || s[0] === 'n') && k === 0 ? '주방' : b[0]);
        });
        txt(e.lab, s[1]);
        tg(e.chk, 'g2-off', !s[2]);
        return s[3];
      } };
    }
  });

  /* ---------- 11. 데이터 검증 · 정제: 택배 검수 ---------- */
  reg('데이터 검증 · 정제', {
    title: '택배 검수대', speed: 2000,
    init: function (stage) {
      var N = 10, PH = isPH(), bf = PH ? 15 : 13;
      var bs = '';
      for (var k = 0; k < N; k++) bs += G('b' + k, R(0, 0, 30, 26, 'g2-a', 4) + T(15, 18, k + 1, 'g2-ta', 11));
      stage.innerHTML = svg(240,
        R(10, 30, 180, 110, 'g2-pp', 8) + T(100, 160, '출발 창고', 'g2-t', 12) +
        R(330, 30, 180, 110, 'g2-pp', 8) + T(420, 160, '도착 창고', 'g2-t', 12) +
        L(195, 85, 325, 85, 'g2-ln g2-dash') + bs +
        G('cnt', R(150, 180, 220, 30, 'g2-ok', 8) + T(260, 200, '출발 10 = 도착 10', 'g2-tk', bf), 'g2-off') +
        G('err', R(150, 180, 220, 30, 'g2-bad', 8) + T(260, 200, '오류율 1 ÷ 10 = 10%', 'g2-tb', bf), 'g2-off') +
        // 폰: '고쳐서 재전송' 을 아래 칸(이 단계엔 비어 있음)에 크게
        G('fix', PH ? R(150, 180, 220, 30, 'g2-c4', 8) + T(260, 201, '고쳐서 재전송', 'g2-t', 15)
          : R(220, 40, 80, 26, 'g2-c4', 13) + T(260, 58, '고쳐서 재전송', 'g2-t', 11), 'g2-off'));
      var e = grab(stage);
      function pos(k, side) { return [(side ? 340 : 20) + (k % 5) * 34, 44 + Math.floor(k / 5) * 40]; }
      var S = [
        [0, 0, '', '상자 10개를 출발 창고에서 도착 창고로 보냅니다. 전환한 데이터가 맞는지 확인하는 <b>검증</b>을 해 봅니다.'],
        [1, 0, 'cnt', '먼저 <b>개수</b>를 맞춰 봅니다. 출발 10 = 도착 10 = <b>로그 검증</b>(건수 비교).'],
        [1, 1, '', '상자를 열어 내용물을 봅니다. 7번은 주소가 엉뚱합니다 = <b>값 검증</b>으로 찾은 <b>오류 데이터</b>.'],
        [1, 1, 'err', '오류를 셉니다: 10개 중 1개, <b>오류율 10%</b>. 얼마나 심각한지(상·중·하)도 표시합니다 = <b>오류 데이터 측정</b>.'],
        [1, 2, 'fix', '7번은 출발지로 돌려보내 주소를 고친 뒤 다시 보냅니다 = <b>데이터 정제</b>(원천 또는 전환 규칙 수정 후 재전환).'],
        [1, 3, 'cnt', '개수 맞추기 = 로그 검증, 내용 열어 보기 = 값 검증, 오류율 = 오류 측정, 고쳐 재전송 = 정제. 모두 맞으면 검증 끝.']
      ];
      return { n: S.length, draw: function (i) {
        var s = S[i];
        for (var k = 0; k < N; k++) {
          var bad = k === 6, back = bad && s[1] === 2;
          var p = pos(k, s[0] && !back);
          mv(e['b' + k], p[0], p[1]);
          e['b' + k].querySelector('rect').setAttribute('class', bad && s[1] >= 1 && s[1] <= 2 ? 'g2-bad' : bad && s[1] === 3 ? 'g2-ok' : 'g2-a');
        }
        tg(e.cnt, 'g2-off', s[2] !== 'cnt');
        tg(e.err, 'g2-off', s[2] !== 'err');
        tg(e.fix, 'g2-off', s[2] !== 'fix');
        return s[3];
      } };
    }
  });
})();
