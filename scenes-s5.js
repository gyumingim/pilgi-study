// 과목 5(정보시스템 구축관리) 그림 비유 장면. init(stage, mode) → { n, draw(i) }
(function () {
  var css = document.createElement('style');
  css.textContent =
    '.s5-g{transition:transform .6s ease,opacity .5s ease}' +
    '.s5-f{transition:opacity .5s ease}.s5-off{opacity:0}.s5-dim{opacity:.28}' +
    '.s5-box{transition:transform .6s ease,opacity .5s ease,width .6s ease,height .6s ease,fill .4s ease}' +
    '.s5-hl{transition:fill .4s ease,stroke .4s ease,opacity .4s ease}' +
    '.s5-blink{animation:s5blink 1s ease-in-out infinite}' +
    '@keyframes s5blink{50%{opacity:.35}}' +
    '.s5 text{font-size:13px;fill:var(--ink)}.s5 .mut{fill:var(--muted);font-size:11.5px}';
  document.head.appendChild(css);

  function person(x, y, c, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<circle cx="0" cy="-11" r="6.5" fill="' + c + '"/>' +
      '<rect x="-8" y="-3" width="16" height="20" rx="7" fill="' + c + '"/></g>';
  }
  function reg(title, def) {
    window.AnimExtra = window.AnimExtra || [];
    window.AnimExtra.push([title, def]);
  }

  /* ===== 1. 비용 산정 기법 ===== */
  reg('비용 산정 기법', {
    title: 'LOC로 노력·기간 계산하기', speed: 1800,
    init: function (stage) {
      var ppl = '';
      for (var p = 0; p < 10; p++) ppl += person(44 + p * 44, 150, 'var(--c2)');
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
        // 가중 추정 (PERT식 LOC)
        '<g class="s5-g" id="s5c-w">' +
        '<rect x="14" y="14" width="82" height="52" rx="5" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/>' +
        '<text x="55" y="31" text-anchor="middle" class="mut">낙관</text><text x="55" y="47" text-anchor="middle">38,000</text><text x="55" y="62" text-anchor="middle">×1</text>' +
        '<rect x="104" y="10" width="90" height="60" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/>' +
        '<text x="149" y="28" text-anchor="middle" class="mut">기대</text><text x="149" y="46" text-anchor="middle" font-weight="700">49,000</text><text x="149" y="63" text-anchor="middle" font-weight="700">×4</text>' +
        '<rect x="202" y="14" width="82" height="52" rx="5" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/>' +
        '<text x="243" y="31" text-anchor="middle" class="mut">비관</text><text x="243" y="47" text-anchor="middle">66,000</text><text x="243" y="62" text-anchor="middle">×1</text>' +
        '<text x="292" y="45" font-weight="700">÷6</text>' +
        '<path d="M322 40 h26" stroke="var(--line)" stroke-width="2.5" marker-end="url(#s5a1)"/>' +
        '<rect x="356" y="18" width="150" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2.5"/>' +
        '<text x="431" y="36" text-anchor="middle" class="mut">예측 LOC</text><text x="431" y="54" text-anchor="middle" font-weight="700">50,000줄</text></g>' +
        // 노력 계산
        '<g class="s5-g s5-off" id="s5c-e"><rect x="40" y="86" width="150" height="34" rx="6" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' +
        '<text x="115" y="108" text-anchor="middle">50,000줄 ÷ 200</text>' +
        '<text x="206" y="108">=</text></g>' +
        '<g class="s5-g s5-off" id="s5c-r"><rect x="228" y="86" width="120" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/>' +
        '<text x="288" y="108" text-anchor="middle" font-weight="700">250 인월</text>' +
        '<text x="360" y="108" class="mut">= 노력</text></g>' +
        // 기간: 10명 → 25개월
        '<g class="s5-g s5-off" id="s5c-d">' + ppl +
        '<text x="40" y="196" class="mut">개발자 10명</text>' +
        '<rect x="330" y="150" width="150" height="40" rx="8" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2.5"/>' +
        '<text x="405" y="175" text-anchor="middle" font-weight="700">25 개월</text>' +
        '<text x="340" y="212" class="mut">250 ÷ 10 = 기간</text></g>' +
        '<defs><marker id="s5a1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 z" fill="var(--line)"/></marker></defs></svg>';
      var W = stage.querySelector('#s5c-w'), E = stage.querySelector('#s5c-e'), Rr = stage.querySelector('#s5c-r'), Dd = stage.querySelector('#s5c-d');
      var S = [
        ['세 가지로 추정합니다. <b>예측치=(낙관+4×기대+비관)/6</b> = (38,000+196,000+66,000)/6 = <b>50,000줄</b>.', 1, 0, 0, 0],
        ['나온 코드량을 1인 월평균 생산량(200줄)으로 나눕니다. <b>노력(인월)=LOC/1인 월 생산</b>.', 0.3, 1, 0, 0],
        ['50,000줄 ÷ 200 = <b>250 인월</b>. 한 사람이 혼자 하면 250개월이 걸리는 일입니다.', 0.3, 1, 1, 0],
        ['250 인월을 <b>10명</b>이 나눠 맡으면 <b>25개월</b>. <b>기간=노력/투입 인원</b>.', 0.3, 0.3, 0.3, 1],
        ['정리: 줄 수 = LOC(상향식), 인월 = 노력, 사람 나누기 = 기간. 비용 = 노력 × 단위 비용.', 0.4, 0.4, 0.4, 0.4]
      ];
      return { n: S.length, draw: function (i) {
        var s = S[i];
        [W, E, Rr, Dd].forEach(function (g, k) { g.classList.toggle('s5-off', s[k + 1] === 0); g.style.opacity = s[k + 1]; });
        return s[0];
      } };
    }
  });

  /* ===== 2. 수학적 산정 모델 ===== */
  reg('수학적 산정 모델', {
    title: 'COCOMO 건물 · 도구 짝 맞추기', speed: 1900,
    modes: [['coco', 'COCOMO 유형'], ['tool', '모델 ↔ 도구']],
    init: function (stage, m) {
      if (m === 'tool') {
        stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
          '<text x="20" y="28" font-weight="700">모델</text><text x="300" y="28" font-weight="700">자동화 도구</text>' +
          [['COCOMO', 'LOC 기반', ''],
           ['Putnam', 'Rayleigh 곡선', 'SLIM'],
           ['FP', '기능×가중치', 'ESTIMACS']].map(function (r, k) {
            var y = 50 + k * 56;
            return '<g class="s5-hl" id="s5m-' + k + '">' +
              '<rect x="20" y="' + y + '" width="180" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' +
              '<text x="34" y="' + (y + 20) + '" font-weight="700">' + r[0] + '</text><text x="34" y="' + (y + 35) + '" class="mut">' + r[1] + '</text>' +
              (r[2] ? '<path class="s5-f s5-off" id="s5l-' + k + '" d="M202 ' + (y + 20) + ' h96" stroke="var(--ok)" stroke-width="2.5" marker-end="url(#s5a2)"/>' +
                '<rect x="300" y="' + y + '" width="160" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2"/>' +
                '<text x="380" y="' + (y + 25) + '" text-anchor="middle" font-weight="700">' + r[2] + '</text>' : '') + '</g>';
          }).join('') +
          '<defs><marker id="s5a2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 z" fill="var(--ok)"/></marker></defs></svg>';
        var S = [
          ['세 가지 수학적 모델이 있습니다. <b>Putnam</b>과 <b>FP</b>는 전용 도구가 있어 자주 헷갈립니다.', []],
          ['<b>Putnam = SLIM</b>. 생명주기 전 과정의 노력 분포를 Rayleigh 곡선으로 가정합니다.', [1]],
          ['<b>FP = ESTIMACS</b>. 기능 수에 가중치를 곱해 점수로 규모를 잽니다.', [2]],
          ['정리: 시험 함정은 둘을 바꿔 내는 것. <b>Putnam↔SLIM</b>, <b>FP↔ESTIMACS</b> 짝만 기억하세요.', [1, 2]]
        ];
        return { n: S.length, draw: function (i) {
          [1, 2].forEach(function (k) { stage.querySelector('#s5l-' + k).classList.toggle('s5-off', S[i][1].indexOf(k) < 0); });
          return S[i][0];
        } };
      }
      // COCOMO 건물
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
        '<line x1="20" y1="200" x2="500" y2="200" stroke="var(--line)" stroke-width="2.5"/>' +
        // 조직형: 작은 집
        '<g class="s5-hl" id="s5b-0"><rect x="40" y="150" width="70" height="50" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"/>' +
        '<path d="M34 150 L75 120 L116 150 z" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"/>' +
        '<text x="75" y="222" text-anchor="middle" class="mut">조직형 ≤5만</text></g>' +
        // 반분리형: 중간 건물
        '<g class="s5-hl" id="s5b-1"><rect x="200" y="100" width="90" height="100" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2.5"/>' +
        '<rect x="216" y="118" width="18" height="18" fill="var(--c4)"/><rect x="256" y="118" width="18" height="18" fill="var(--c4)"/>' +
        '<text x="245" y="222" text-anchor="middle" class="mut">반분리형 ≤30만</text></g>' +
        // 내장형: 큰 빌딩
        '<g class="s5-hl" id="s5b-2"><rect x="380" y="40" width="100" height="160" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/>' +
        '<rect x="396" y="58" width="16" height="16" fill="var(--accent)"/><rect x="430" y="58" width="16" height="16" fill="var(--accent)"/>' +
        '<rect x="396" y="92" width="16" height="16" fill="var(--accent)"/><rect x="430" y="92" width="16" height="16" fill="var(--accent)"/>' +
        '<text x="430" y="222" text-anchor="middle" class="mut">내장형 30만↑</text></g>' +
        '<text x="20" y="26" class="mut">Boehm · LOC 기반 (Basic·Intermediate·Detailed)</text></svg>';
      var S = [
        ['<b>COCOMO</b>는 프로그램 규모(LOC)로 비용을 추정합니다. 규모에 따라 세 유형, 건물 크기로 보세요.', -1],
        ['<b>조직형(Organic)</b>: 5만 라인 이하의 작고 단순한 프로젝트 = 작은 집.', 0],
        ['<b>반분리형(Semi-detached)</b>: 30만 라인 이하의 중간 규모 = 중층 건물.', 1],
        ['<b>내장형(Embedded)</b>: 30만 라인 이상, 복잡하고 큰 시스템 = 고층 빌딩.', 2],
        ['정리: 집 크기 = 라인 수. 작은 집=조직형, 중층=반분리형, 빌딩=내장형.', -1]
      ];
      var B = [0, 1, 2].map(function (k) { return stage.querySelector('#s5b-' + k); });
      return { n: S.length, draw: function (i) {
        B.forEach(function (e, k) { e.classList.toggle('s5-dim', S[i][1] >= 0 && S[i][1] !== k); });
        return S[i][0];
      } };
    }
  });

  /* ===== 3. 일정 관리 ===== */
  reg('일정 관리', {
    title: '간트 차트와 PERT 추정', speed: 1800,
    init: function (stage) {
      // 1주 = 28px. 설계 0~3주, 개발 3~8주(설계 끝에서 시작), 테스트 6.5~10주(개발과 일부 겹침)
      var X0 = 84, U = 28, tasks = [['설계', 0, 3, 'var(--c2)'], ['개발', 3, 8, 'var(--accent)'], ['테스트', 6.5, 10, 'var(--c4)']];
      var ax = '';
      for (var wk = 0; wk <= 14; wk += 2) ax += '<line x1="' + (X0 + wk * U) + '" y1="40" x2="' + (X0 + wk * U) + '" y2="150" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 4"/>' +
        '<text x="' + (X0 + wk * U) + '" y="38" text-anchor="middle" class="mut">' + wk + '주</text>';
      var rows = tasks.map(function (t, k) {
        var y = 50 + k * 34, x = X0 + t[1] * U;
        return '<text x="16" y="' + (y + 16) + '" font-weight="700">' + t[0] + '</text>' +
          '<rect x="' + x + '" y="' + y + '" width="' + ((t[2] - t[1]) * U) + '" height="22" rx="4" class="s5-box" id="s5g-' + k + '" fill="' + t[3] + '" style="transform:scaleX(0);transform-origin:' + x + 'px ' + y + 'px"/>';
      }).join('');
      stage.innerHTML = '<svg viewBox="0 0 520 250" class="svg s5">' +
        '<text x="16" y="20" font-weight="700">간트 차트 (시간 →)</text>' + ax + rows +
        // 설계 끝 → 개발 시작 (막대만 보면 이어진 것처럼 보일 뿐)
        '<g class="s5-f s5-off" id="s5gl"><line x1="' + (X0 + 3 * U) + '" y1="72" x2="' + (X0 + 3 * U) + '" y2="84" stroke="var(--ink)" stroke-width="2"/></g>' +
        // 관계 표현 약함: 테스트가 개발의 무엇을 기다리나?
        '<g class="s5-f s5-off" id="s5gq"><rect x="' + (X0 + 6.5 * U) + '' + '" y="82" width="' + (1.5 * U) + '" height="58" rx="3" fill="none" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="5 3"/>' +
        '<text x="' + (X0 + 10.3 * U) + '" y="100" style="fill:var(--bad)" font-weight="700">겹침: 무엇을</text><text x="' + (X0 + 10.3 * U) + '" y="118" style="fill:var(--bad)" font-weight="700">기다리나?</text></g>' +
        // PERT 영역
        '<g class="s5-f s5-off" id="s5pert"><rect x="16" y="162" width="488" height="80" rx="6" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/>' +
        '<text x="30" y="184" font-weight="700">PERT 예상 시간 = (낙관 + 4×중간 + 비관) / 6</text>' +
        '<g class="s5-f s5-off" id="s5pn"><text x="30" y="210">낙관 2일 · 중간 5일 · 비관 14일</text>' +
        '<text x="30" y="232" font-weight="700" style="fill:var(--accent)">(2 + 4×5 + 14) / 6 = 36 / 6 = 6일</text></g></g></svg>';
      var G = [0, 1, 2].map(function (k) { return stage.querySelector('#s5g-' + k); });
      var gl = stage.querySelector('#s5gl'), gq = stage.querySelector('#s5gq'), pert = stage.querySelector('#s5pert'), pn = stage.querySelector('#s5pn');
      // [캡션, 보이는 막대 수, 연결선, 겹침 표시, PERT, PERT 숫자]
      var S = [
        ['일정 관리 도구입니다. <b>간트 차트</b>는 가로축이 시간이고, 작업마다 막대를 그립니다.', 0, 0, 0, 0, 0],
        ['<b>설계</b>가 0주에 시작해 3주에 끝납니다. 막대 길이 = 기간.', 1, 0, 0, 0, 0],
        ['<b>개발</b>은 설계가 끝난 3주에서 시작해 8주까지. 막대가 이어 붙습니다.', 2, 1, 0, 0, 0],
        ['<b>테스트</b>는 6.5주에 시작해 개발과 일부 겹칩니다. 그런데 막대만으로는 무엇을 기다리는지 모릅니다 = <b>작업 간 관계 표현이 약함</b>.', 3, 1, 1, 0, 0],
        ['기간이 불확실할 땐 <b>PERT</b>로 낙관·중간·비관 세 값을 추정합니다.', 3, 0, 0, 1, 0],
        ['예) 낙관 2일, 중간 5일, 비관 14일 → (2 + 4×5 + 14) / 6 = <b>6일</b>. 중간값에 4배 무게를 둡니다.', 3, 0, 0, 1, 1],
        ['정리: 막대 그림 = 간트(일정 표시, 관계 표현 약함), 세 값 가중 평균 = PERT. 임계 경로(CPM)는 가장 긴 경로입니다.', 3, 0, 0, 1, 1]
      ];
      return { n: S.length, draw: function (i) {
        var q = S[i];
        G.forEach(function (e, k) { e.style.transform = 'scaleX(' + (k < q[1] ? 1 : 0) + ')'; });
        gl.classList.toggle('s5-off', !q[2]); gq.classList.toggle('s5-off', !q[3]);
        pert.classList.toggle('s5-off', !q[4]); pn.classList.toggle('s5-off', !q[5]);
        return q[0];
      } };
    }
  });

  /* ===== 4. 프로세스 성숙도 · 방법론 ===== */
  reg('프로세스 성숙도 · 방법론', {
    title: '테일러링과 SPICE 계단', speed: 1800,
    modes: [['tailor', '테일러링(수선)'], ['spice', 'SPICE 0~5'], ['cmp', 'CMMI vs SPICE']],
    init: function (stage, m) {
      if (m === 'cmp') {
        var CM = ['', '1 초기', '2 관리', '3 정의', '4 정량적 관리', '5 최적화'], SP = ['0 불완전', '1 수행', '2 관리', '3 확립', '4 예측', '5 최적화'];
        var g = '';
        for (var k = 0; k < 6; k++) {
          var y = 214 - k * 30, wl = 96 + k * 14, wr = 96 + k * 14;
          g += '<text x="260" y="' + (y + 19) + '" text-anchor="middle" class="mut">' + k + '</text>';
          g += k ? '<g class="s5-hl" id="s5k-c' + k + '"><rect x="' + (240 - wl) + '" y="' + y + '" width="' + wl + '" height="26" rx="4" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>' +
            '<text x="' + (232) + '" y="' + (y + 18) + '" text-anchor="end" font-weight="700">' + CM[k] + '</text></g>'
            : '<g class="s5-hl" id="s5k-c0"><rect x="144" y="' + y + '" width="96" height="26" rx="4" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 4"/><text x="232" y="' + (y + 18) + '" text-anchor="end" class="mut">없음</text></g>';
          g += '<g class="s5-hl" id="s5k-s' + k + '"><rect x="280" y="' + y + '" width="' + wr + '" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' +
            '<text x="288" y="' + (y + 18) + '" font-weight="700">' + SP[k] + '</text></g>';
        }
        stage.innerHTML = '<svg viewBox="0 0 520 250" class="svg s5">' +
          '<text x="236" y="40" text-anchor="end" font-weight="700" style="fill:var(--c2)">CMMI · 5단계</text>' +
          '<text x="284" y="40" font-weight="700" style="fill:var(--accent)">SPICE · 6단계</text>' + g + '</svg>';
        var C = [0, 1, 2, 3, 4, 5].map(function (k) { return stage.querySelector('#s5k-c' + k); }), Sx = [0, 1, 2, 3, 4, 5].map(function (k) { return stage.querySelector('#s5k-s' + k); });
        var on = [[0, 1, 2, 3, 4, 5], [0], [2, 5], [1, 3, 4], [0, 1, 2, 3, 4, 5]];
        var S2 = ['두 계단을 같은 높이(숫자)끼리 나란히 놓았습니다. 왼쪽 <b>CMMI</b> 1~5, 오른쪽 <b>SPICE</b> 0~5.',
          'SPICE에만 <b>0 불완전</b>이 있습니다. 그래서 CMMI는 <b>5단계</b>, SPICE는 <b>6단계</b>.',
          '이름이 같은 칸: <b>2 관리</b>, <b>5 최적화</b>.',
          '이름이 다른 칸: 1 <b>초기</b> ↔ <b>수행</b>, 3 <b>정의</b> ↔ <b>확립</b>, 4 <b>정량적 관리</b> ↔ <b>예측</b>.',
          '정리: CMMI = 초기·관리·정의·정량적 관리·최적화 / SPICE(ISO/IEC 15504) = 불완전·수행·관리·확립·예측·최적화.'];
        return { n: S2.length, draw: function (i) {
          C.forEach(function (e, k) { e.classList.toggle('s5-dim', on[i].indexOf(k) < 0); });
          Sx.forEach(function (e, k) { e.classList.toggle('s5-dim', on[i].indexOf(k) < 0); });
          return S2[i];
        } };
      }
      if (m === 'spice') {
        var lv = ['0 불완전', '1 수행', '2 관리', '3 확립', '4 예측', '5 최적화'];
        stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
          lv.map(function (t, k) {
            var w = 76, x = 24 + k * 78, y = 182 - k * 27;
            return '<g class="s5-hl" id="s5s-' + k + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (210 - y) + '" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' +
              '<text x="' + (x + w / 2) + '" y="' + (y + 18) + '" text-anchor="middle" font-weight="700" font-size="12">' + t + '</text></g>';
          }).join('') +
          '<text x="20" y="26" class="mut">SPICE (ISO/IEC 15504) · 6단계</text></svg>';
        var E = lv.map(function (_, k) { return stage.querySelector('#s5s-' + k); });
        var S = ['SPICE는 프로세스 능력을 <b>0~5 여섯 단계</b> 계단으로 평가합니다.',
          '맨 아래 <b>0 불완전</b>에서 시작해 한 칸씩 올라갑니다.',
          '1 수행 → 2 관리 → 3 확립 → 4 예측, 점점 체계가 잡힙니다.',
          '맨 위 <b>5 최적화</b>가 가장 성숙한 상태입니다.',
          '정리: 계단 높이 = 성숙도. CMMI는 5단계(초기·관리·정의·정량적관리·최적화)입니다.'];
        var lit = [[0, 5], [0, 0], [1, 4], [5, 5], [0, 5]];
        return { n: S.length, draw: function (i) {
          E.forEach(function (e, k) { e.classList.toggle('s5-dim', k < lit[i][0] || k > lit[i][1]); });
          return S[i];
        } };
      }
      // 테일러링: 기성복 수선
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
        // 기성복
        '<g id="s5shirt"><path class="s5-box" id="s5body" d="M190 70 L230 60 L250 40 L270 60 L310 70 L300 110 L280 100 L280 200 L220 200 L220 100 L200 110 z" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"/></g>' +
        // 가위/핀 표시
        '<g class="s5-f s5-off" id="s5pin"><circle cx="248" cy="150" r="6" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="4 3" class="s5-blink"/></g>' +
        '<text x="340" y="80" class="mut">표준 방법론</text>' +
        '<text x="340" y="100" class="mut">= 기성복</text>' +
        '<text x="340" y="150" class="mut">프로젝트에 맞게</text>' +
        '<text x="340" y="170" class="mut">수선 = 테일러링</text>' +
        '<text x="20" y="26" class="mut">방법론: 구조적·정보공학·객체지향·CBD·애자일</text></svg>';
      var body = stage.querySelector('#s5body'), pin = stage.querySelector('#s5pin');
      var S = [
        ['방법론은 <b>기성복</b> 같습니다. 구조적(DFD)·정보공학(ERD)·객체지향·CBD 등 표준이 있습니다.',
          'M190 70 L230 60 L250 40 L270 60 L310 70 L300 110 L280 100 L280 200 L220 200 L220 100 L200 110 z', 0],
        ['하지만 내 몸(프로젝트)에 딱 맞지는 않습니다. 소매가 길거나 품이 큽니다.',
          'M190 70 L230 60 L250 40 L270 60 L310 70 L300 110 L280 100 L280 200 L220 200 L220 100 L200 110 z', 1],
        ['<b>테일러링</b>으로 몸에 맞게 수선합니다. 내부 기준(목표·요구·구성원 능력)을 봅니다.',
          'M196 72 L230 62 L250 44 L270 62 L304 72 L296 108 L278 100 L278 198 L222 198 L222 100 L204 108 z', 1],
        ['외부 기준(법적 제약·표준 품질)도 반영합니다. 그러면 꼭 맞는 옷이 됩니다.',
          'M200 74 L230 64 L250 46 L270 64 L300 74 L292 106 L276 100 L276 196 L224 196 L224 100 L208 106 z', 1],
        ['정리: 기성복 = 표준 방법론, 수선 = <b>테일러링</b>, 치수 = 내부·외부 기준.',
          'M200 74 L230 64 L250 46 L270 64 L300 74 L292 106 L276 100 L276 196 L224 196 L224 100 L208 106 z', 0]
      ];
      return { n: S.length, draw: function (i) {
        body.setAttribute('d', S[i][1]);
        pin.classList.toggle('s5-off', !S[i][2]);
        return S[i][0];
      } };
    }
  });

  /* ===== 5. 정보보안 3요소 ===== */
  reg('정보보안 3요소', {
    title: '금고 · 봉인 · 편의점', speed: 1800,
    init: function (stage) {
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
        // 금고 (기밀성)
        '<g class="s5-hl" id="s5v-0"><rect x="34" y="70" width="110" height="110" rx="8" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"/>' +
        '<circle cx="110" cy="125" r="18" fill="none" stroke="var(--c2)" stroke-width="3"/><rect x="107" y="125" width="6" height="22" fill="var(--c2)"/>' +
        '<text x="89" y="202" text-anchor="middle" font-weight="700">기밀성</text><text x="89" y="218" text-anchor="middle" class="mut">인가자만 접근</text></g>' +
        // 봉인 스티커 (무결성)
        '<g class="s5-hl" id="s5v-1"><rect x="200" y="78" width="110" height="94" rx="6" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' +
        '<rect x="236" y="60" width="38" height="60" rx="4" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2.5" transform="rotate(8 255 90)"/>' +
        '<path d="M242 92 l8 8 l14 -16" fill="none" stroke="var(--c4)" stroke-width="3" transform="rotate(8 255 90)"/>' +
        '<text x="255" y="202" text-anchor="middle" font-weight="700">무결성</text><text x="255" y="218" text-anchor="middle" class="mut">안 바뀜</text></g>' +
        // 24시 편의점 (가용성)
        '<g class="s5-hl" id="s5v-2"><rect x="366" y="80" width="120" height="92" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2.5"/>' +
        '<rect x="366" y="80" width="120" height="22" fill="var(--ok)"/><text x="426" y="96" text-anchor="middle" fill="var(--on-c)" font-weight="700" font-size="12">24h OPEN</text>' +
        '<rect x="416" y="130" width="22" height="42" fill="var(--ok)"/>' +
        '<text x="426" y="202" text-anchor="middle" font-weight="700">가용성</text><text x="426" y="218" text-anchor="middle" class="mut">언제든 사용</text></g>' +
        '<text x="20" y="28" class="mut">정보보안 3요소 (CIA)</text></svg>';
      var V = [0, 1, 2].map(function (k) { return stage.querySelector('#s5v-' + k); });
      var S = [
        ['보안의 기본 3요소입니다. 금고·봉인·편의점 세 그림으로 기억하세요.', -1],
        ['<b>기밀성</b> = 금고. 열쇠(권한) 있는 <b>인가된 사람만</b> 내용을 봅니다.', 0],
        ['<b>무결성</b> = 봉인 스티커. 인가된 사람만 수정, 중간에 <b>바뀌지 않음</b>을 보장합니다.', 1],
        ['<b>가용성</b> = 24시간 편의점. 필요할 때 <b>언제든</b> 쓸 수 있어야 합니다.', 2],
        ['정리: 금고=기밀성(C), 봉인=무결성(I), 편의점=가용성(A). +인증·부인 방지도 함께.', -1]
      ];
      return { n: S.length, draw: function (i) {
        V.forEach(function (e, k) { e.classList.toggle('s5-dim', S[i][1] >= 0 && S[i][1] !== k); });
        return S[i][0];
      } };
    }
  });

  /* ===== 6. 암호화 알고리즘 (해시·솔트) ===== */
  reg('암호화 알고리즘', {
    title: '해시 믹서기와 솔트', speed: 1800,
    init: function (stage) {
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
        // 믹서기
        '<rect x="200" y="70" width="120" height="90" rx="6" fill="var(--surface)" stroke="var(--line)" stroke-width="2.5"/>' +
        '<rect x="196" y="160" width="128" height="26" rx="4" fill="var(--muted)"/>' +
        '<path id="s5blade" d="M240 130 L280 130 M260 110 L260 150" stroke="var(--accent)" stroke-width="3"/>' +
        '<text x="260" y="58" text-anchor="middle" class="mut">해시 함수</text>' +
        // 입력 과일
        '<g class="s5-f" id="s5in"><circle cx="110" cy="100" r="18" class="s5-hl" id="s5fruit" fill="var(--c3)"/><text x="110" y="135" text-anchor="middle" class="mut">비밀번호</text></g>' +
        '<path class="s5-f s5-off" id="s5arin" d="M150 100 h40" stroke="var(--line)" stroke-width="2.5" marker-end="url(#s5a3)"/>' +
        // 솔트
        '<g class="s5-f s5-off" id="s5salt"><rect x="92" y="150" width="46" height="26" rx="4" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="115" y="168" text-anchor="middle" font-size="11">솔트+</text></g>' +
        // 출력 해시
        '<g class="s5-f s5-off" id="s5out"><path d="M330 115 h40" stroke="var(--line)" stroke-width="2.5" marker-end="url(#s5a3)"/>' +
        '<rect x="378" y="96" width="124" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2.5"/>' +
        '<text id="s5hash" x="440" y="120" text-anchor="middle" font-weight="700" font-family="monospace" font-size="13">a1f9…</text></g>' +
        // 역방향 금지
        '<g class="s5-f s5-off" id="s5noback"><path d="M370 150 h-40" stroke="var(--bad)" stroke-width="2.5" marker-end="url(#s5a4)"/>' +
        '<line x1="340" y1="138" x2="360" y2="162" stroke="var(--bad)" stroke-width="3"/><text x="300" y="166" class="mut" fill="var(--bad)">복원 불가</text></g>' +
        '<g class="s5-f s5-off" id="s5two"><rect x="10" y="44" width="500" height="150" rx="8" fill="var(--paper)" stroke="var(--line)" stroke-width="1.5"/>' +
        [['김', 'x7'], ['이', 'k2']].map(function (u, k) {
          var y = 92 + k * 62;
          return person(40, y, 'var(--c2)') + '<text x="66" y="' + (y + 5) + '" font-weight="700">' + u[0] + '</text>' +
            '<rect x="90" y="' + (y - 16) + '" width="70" height="30" rx="4" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/><text x="125" y="' + (y + 4) + '" text-anchor="middle" font-family="monospace">1234</text>' +
            '<g class="s5-f s5-st"><rect x="168" y="' + (y - 16) + '" width="56" height="30" rx="4" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="196" y="' + (y + 4) + '" text-anchor="middle" font-family="monospace">+' + u[1] + '</text></g>' +
            '<path d="M232 ' + y + ' h50" stroke="var(--line)" stroke-width="2.5" marker-end="url(#s5a3)"/><text x="257" y="' + (y - 8) + '" text-anchor="middle" font-size="12" class="mut">해시</text>' +
            '<rect class="s5-hb" x="292" y="' + (y - 18) + '" width="96" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2.5"/><text class="s5-hv" data-a="a1f9…" data-b="' + (k ? 'e05d…' : '7c3b…') + '" x="340" y="' + (y + 5) + '" text-anchor="middle" font-weight="700" font-family="monospace">a1f9…</text>';
        }).join('') +
        '<text class="s5-verd" x="452" y="128" text-anchor="middle" font-weight="700" font-size="17"></text></g>' +
        '<defs><marker id="s5a3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 z" fill="var(--line)"/></marker>' +
        '<marker id="s5a4" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 z" fill="var(--bad)"/></marker></defs></svg>';
      var fruit = stage.querySelector('#s5fruit'), hash = stage.querySelector('#s5hash');
      function show(id, on) { stage.querySelector(id).classList.toggle('s5-off', !on); }
      var S = [
        ['<b>해시</b>는 믹서기 같습니다. 무엇을 넣든 갈아서 일정한 길이의 값을 냅니다. MD5·SHA-256 등.', 'var(--c3)', 'a1f9…', [0, 0, 0, 0]],
        ['비밀번호를 넣고 갈면 고정 길이 해시가 나옵니다. <b>같은 입력이면 항상 같은 결과</b>입니다.', 'var(--c3)', 'a1f9…', [1, 1, 0, 0]],
        ['갈린 주스를 과일로 되돌릴 수 없듯, 해시는 <b>복호화가 불가능</b>합니다(단방향). 무결성 검증용.', 'var(--c3)', 'a1f9…', [1, 1, 0, 1]],
        ['문제: 김과 이가 둘 다 비밀번호 <b>1234</b>를 쓰면 해시도 <b>똑같이 a1f9…</b>. 하나를 알면 둘 다 뚫립니다(레인보우 테이블).', 'var(--c3)', 'a1f9…', [0, 0, 0, 0], 1],
        ['사람마다 다른 <b>솔트</b>(임의 값 x7, k2)를 붙여 갈면 같은 1234도 <b>7c3b… / e05d…</b>로 달라집니다.', 'var(--c3)', 'a1f9…', [0, 0, 0, 0], 2],
        ['정리: 믹서기=해시(단방향), 주스=해시값, 소금=<b>솔트</b>. 같은 비밀번호도 사람마다 <b>다른 해시</b>가 됩니다.', 'var(--c3)', 'a1f9…', [1, 1, 1, 0], 0]
      ];
      var two = stage.querySelector('#s5two'), hv = [].slice.call(stage.querySelectorAll('.s5-hv')), sts = [].slice.call(stage.querySelectorAll('.s5-st')), hb = [].slice.call(stage.querySelectorAll('.s5-hb')), verd = stage.querySelector('.s5-verd');
      return { n: S.length, draw: function (i) {
        var s = S[i]; fruit.setAttribute('fill', s[1]); hash.textContent = s[2];
        show('#s5arin', s[3][0]); show('#s5out', s[3][1]); show('#s5salt', s[3][2]); show('#s5noback', s[3][3]);
        var t2 = s[4] || 0;
        two.classList.toggle('s5-off', !t2);
        sts.forEach(function (e) { e.classList.toggle('s5-off', t2 !== 2); });
        hv.forEach(function (e) { e.textContent = t2 === 2 ? e.getAttribute('data-b') : e.getAttribute('data-a'); });
        hb.forEach(function (e) { e.setAttribute('fill', t2 === 1 ? 'var(--bad-soft)' : 'var(--ok-soft)'); e.setAttribute('stroke', t2 === 1 ? 'var(--bad)' : 'var(--ok)'); });
        verd.textContent = t2 === 1 ? '같음 → 위험' : t2 === 2 ? '다름 → 안전' : '';
        verd.style.fill = t2 === 1 ? 'var(--bad)' : 'var(--ok)';
        return s[0];
      } };
    }
  });

  /* ===== 7. 접근 통제 ===== */
  reg('접근 통제', {
    title: 'DAC · MAC · RBAC', speed: 1900,
    modes: [['dac', 'DAC'], ['mac', 'MAC'], ['rbac', 'RBAC']],
    init: function (stage, m) {
      // data-s="a-b": a~b 단계에서 보임
      function V(r, inner) { return '<g class="s5-f" data-s="' + r + '">' + inner + '</g>'; }
      function tx(x, y, t, o) { o = o || ''; return '<text x="' + x + '" y="' + y + '" text-anchor="middle"' + o + '>' + t + '</text>'; }
      function door(x, y, lab) { return '<rect x="' + x + '" y="' + y + '" width="70" height="92" rx="5" fill="var(--surface)" stroke="var(--line)" stroke-width="2.5"/><circle cx="' + (x + 58) + '" cy="' + (y + 50) + '" r="4" fill="var(--muted)"/>' + tx(x + 35, y + 112, lab, ' class="mut"'); }
      function okm(x, y) { return '<path d="M' + (x - 9) + ' ' + y + ' l6 7 l13 -15" fill="none" stroke="var(--ok)" stroke-width="4" stroke-linecap="round"/>'; }
      function nom(x, y) { return '<path d="M' + (x - 9) + ' ' + (y - 9) + ' l18 18 M' + (x + 9) + ' ' + (y - 9) + ' l-18 18" stroke="var(--bad)" stroke-width="4" stroke-linecap="round"/>'; }
      function key(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="none" stroke="var(--accent)" stroke-width="3"/><path d="M' + (x + 8) + ' ' + y + ' h18 m-6 0 v7 m-6 -7 v5" stroke="var(--accent)" stroke-width="3" fill="none"/>'; }
      var svg = '', S;
      if (m === 'dac') {
        svg = '<text x="20" y="26" class="mut">DAC · 임의적 접근 통제</text>' +
          person(80, 110, 'var(--c2)', 1.4) + tx(80, 160, '파일 주인', ' font-weight="700"') + door(410, 70, '내 파일') +
          person(250, 82, 'var(--c4)', 1.1) + tx(250, 120, '친구 A', ' class="mut"') + person(250, 190, 'var(--c4)', 1.1) + tx(250, 226, '모르는 B', ' class="mut"') +
          '<g class="s5-g" id="s5dk">' + key(104, 96) + '</g>' +
          V('2-', okm(310, 80) + '<path d="M276 82 H400" stroke="var(--ok)" stroke-width="2.5" stroke-dasharray="6 4"/>') + V('2-', nom(310, 186)) +
          V('3', '<rect x="140" y="150" width="210" height="0"/>' + tx(250, 150, '"주고 말고는 주인 마음"', ' font-weight="700" style="fill:var(--accent)"'));
        S = [['파일(자원)의 <b>주인</b>이 있습니다. 누구에게 열어 줄지 주인이 정합니다.', 0],
          ['주인이 친구 A에게 <b>열쇠를 건넵니다</b>. B에게는 안 줍니다.', 1],
          ['열쇠 받은 A는 통과, B는 막힘. 기준은 그 사람이 <b>누구인가(신원)</b>입니다.', 2],
          ['정리: <b>DAC</b> = 기준 <b>사용자 신원</b>, 결정자 <b>데이터 소유자</b>. 주인 마음대로(임의적) 권한을 줍니다.', 3]];
      } else if (m === 'mac') {
        var lv = [['1급', 90], ['2급', 250], ['3급', 410]];
        svg = '<text x="20" y="26" class="mut">MAC · 강제적 접근 통제</text>' +
          '<rect x="190" y="40" width="140" height="44" rx="6" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2.5"/>' + tx(260, 60, '문서 등급', ' class="mut"') + tx(260, 78, '2급 비밀', ' font-weight="700"') +
          lv.map(function (l) { return person(l[1], 170, 'var(--c4)', 1.2) + '<rect x="' + (l[1] - 42) + '" y="196" width="84" height="24" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' + tx(l[1], 213, l[0] + ' 출입증', ' font-weight="700" font-size="12"'); }).join('') +
          V('1-', '<path d="M90 140 L220 90" stroke="var(--ok)" stroke-width="2.5"/>' + okm(150, 118) + '<path d="M250 140 V90" stroke="var(--ok)" stroke-width="2.5"/>' + okm(270, 118)) +
          V('2-', '<path d="M410 140 L300 90" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="6 4"/>' + nom(360, 116)) +
          V('3', tx(260, 238, '주인도 등급을 바꿀 수 없음 = 시스템이 강제', ' font-weight="700" style="fill:var(--accent)"'));
        S = [['문서와 사람 모두에 <b>보안 등급</b>이 미리 붙어 있습니다. 문서는 2급 비밀.', 0],
          ['등급이 같거나 높은 1급·2급 출입증은 통과합니다.', 1],
          ['3급 출입증은 막힙니다. 누가 주인이든 <b>등급 비교</b>로만 결정됩니다.', 2],
          ['정리: <b>MAC</b> = 기준 <b>주체·객체의 보안 등급</b>, 결정자 <b>시스템(관리자)</b>. 소유자 마음대로 못 바꿈(강제적).', 3]];
      } else {
        var ppl = [['김', 60], ['이', 140], ['박', 140]], role = [['인사팀', 80], ['개발팀', 160]], perm = [['급여 조회', 80], ['코드 배포', 160]];
        svg = '<text x="20" y="26" class="mut">RBAC · 역할 기반 접근 통제</text>' + tx(70, 46, '사람', ' font-weight="700"') + tx(260, 46, '역할', ' font-weight="700"') + tx(440, 46, '권한', ' font-weight="700"') +
          person(70, 76, 'var(--c4)', 1.1) + tx(100, 82, '김', ' font-weight="700"') + person(70, 156, 'var(--c4)', 1.1) + tx(100, 162, '이', ' font-weight="700"') +
          V('3-', person(70, 222, 'var(--ok)', 1.1) + tx(110, 226, '박(신입)', ' font-weight="700" style="fill:var(--ok)"')) +
          role.map(function (r) { return '<rect x="205" y="' + (r[1] - 22) + '" width="110" height="40" rx="8" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2.5"/>' + tx(260, r[1] + 3, r[0], ' font-weight="700"'); }).join('') +
          perm.map(function (p) { return '<rect x="385" y="' + (p[1] - 22) + '" width="112" height="40" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/>' + tx(441, p[1] + 3, p[0], ' font-weight="700"'); }).join('') +
          V('1-', '<path d="M118 72 L203 78" stroke="var(--c2)" stroke-width="2.5"/><path d="M118 152 L203 158" stroke="var(--c2)" stroke-width="2.5"/>') +
          V('2-', '<path d="M317 80 H383" stroke="var(--accent)" stroke-width="2.5"/><path d="M317 160 H383" stroke="var(--accent)" stroke-width="2.5"/>') +
          V('3-', '<path d="M150 218 L203 166" stroke="var(--ok)" stroke-width="3"/>' + okm(470, 204) + tx(440, 230, '코드 배포 자동', ' font-size="12" style="fill:var(--ok)"'));
        S = [['사람(김·이)과 권한(급여 조회·코드 배포)이 있습니다. 사람에게 권한을 하나씩 주지 않습니다.', 0],
          ['사람을 <b>역할</b>에 넣습니다: 김 → 인사팀, 이 → 개발팀.', 1],
          ['권한은 <b>역할</b>에 붙입니다: 인사팀 → 급여 조회, 개발팀 → 코드 배포.', 2],
          ['신입 박을 개발팀에 넣기만 하면 <b>코드 배포 권한이 저절로</b> 따라옵니다.', 3],
          ['정리: <b>RBAC</b> = 기준 <b>사용자의 역할(직무)</b>, 결정자 <b>중앙 관리자</b>. 사람 → 역할 → 권한.', 4]];
      }
      stage.innerHTML = '<svg viewBox="0 0 520 244" class="svg s5">' + svg + '</svg>';
      var gs = [].slice.call(stage.querySelectorAll('[data-s]')), dk = stage.querySelector('#s5dk');
      return { n: S.length, draw: function (i) {
        gs.forEach(function (g) { var r = g.getAttribute('data-s').split('-'), lo = +r[0], hi = r.length > 1 ? (r[1] === '' ? 99 : +r[1]) : lo; g.classList.toggle('s5-off', i < lo || i > hi); });
        if (dk) dk.style.transform = i >= 1 ? 'translate(100px,-14px)' : 'none';
        return S[i][0];
      } };
    }
  });

  /* ===== 8. 서비스 거부(DoS) ===== */
  reg('서비스 거부', {
    title: '가짜 손님과 좀비 군단', speed: 1800,
    init: function (stage) {
      var fakes = '';
      for (var f = 0; f < 6; f++) fakes += '<g class="s5-f s5-off" id="s5fk-' + f + '">' + person(70 + (f % 3) * 46, 150 + Math.floor(f / 3) * 44, 'var(--bad)') + '</g>';
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
        // 가게 문
        '<rect x="300" y="60" width="180" height="150" rx="6" fill="var(--surface)" stroke="var(--line)" stroke-width="2.5"/>' +
        '<rect x="360" y="130" width="54" height="80" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="390" y="84" text-anchor="middle" class="mut">서버(가게)</text>' +
        fakes +
        // 진짜 손님
        '<g class="s5-f" id="s5real">' + person(30, 110, 'var(--ok)', 1.2) + '<text x="30" y="150" text-anchor="middle" class="mut">진짜 손님</text></g>' +
        // DDoS 구조
        '<g class="s5-f s5-off" id="s5ddos"><text x="20" y="28" font-weight="700">DDoS 지휘 구조</text>' +
        '<text x="30" y="50" font-size="12">공격자</text><path d="M78 46 h26" stroke="var(--line)" stroke-width="2" marker-end="url(#s5a7)"/>' +
        '<text x="110" y="50" font-size="12">마스터</text><path d="M160 46 h26" stroke="var(--line)" stroke-width="2" marker-end="url(#s5a7)"/>' +
        '<text x="190" y="50" font-size="12">에이전트(좀비)</text><path d="M280 46 h26" stroke="var(--bad)" stroke-width="2" marker-end="url(#s5a8)"/>' +
        '<text x="312" y="50" font-size="12" fill="var(--bad)">피해자</text></g>' +
        '<defs><marker id="s5a7" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 z" fill="var(--line)"/></marker>' +
        '<marker id="s5a8" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 z" fill="var(--bad)"/></marker></defs></svg>';
      function fk(n) { for (var k = 0; k < 6; k++) stage.querySelector('#s5fk-' + k).classList.toggle('s5-off', k >= n); }
      var real = stage.querySelector('#s5real'), ddos = stage.querySelector('#s5ddos');
      var S = [
        ['<b>서비스 거부(DoS)</b>는 가게를 마비시키는 공격입니다. 진짜 손님이 들어가려 합니다.', 0, 1, 0],
        ['공격자가 <b>가짜 손님</b>을 가게 앞에 잔뜩 보냅니다.', 6, 1, 0],
        ['자리가 꽉 차 <b>진짜 손님은 못 들어갑니다</b> = 정상 서비스 거부. (SYN Flooding은 대기 큐를 채움)', 6, 0.3, 0],
        ['혼자면 막기 쉽습니다. 그래서 <b>DDoS</b>는 여러 좀비 PC를 동원합니다.', 6, 0.3, 1],
        ['정리: 가짜 손님 = 공격 트래픽. DDoS 지휘선은 <b>공격자→마스터→에이전트(좀비)→피해자</b>.', 6, 0.3, 1]
      ];
      return { n: S.length, draw: function (i) {
        fk(S[i][1]); real.style.opacity = S[i][2]; ddos.classList.toggle('s5-off', !S[i][3]);
        return S[i][0];
      } };
    }
  });

  /* ===== 9. 네트워크 · 웹 공격 ===== */
  reg('네트워크 · 웹 공격', {
    title: '대표 공격 5가지', speed: 1900,
    modes: [['sniff', '스니핑'], ['spoof', '스푸핑'], ['sql', 'SQL 삽입'], ['xss', 'XSS'], ['buf', '버퍼 오버플로']],
    init: function (stage, m) {
      var pic = {
        sniff: person(70, 100, 'var(--c2)', 1.2) + '<text x="70" y="140" text-anchor="middle" font-weight="700">A</text>' + person(450, 100, 'var(--c2)', 1.2) + '<text x="450" y="140" text-anchor="middle" font-weight="700">B</text>' +
          '<path d="M100 100 h320" stroke="var(--line)" stroke-width="3"/>' + '<path d="M260 100 v58" stroke="var(--bad)" stroke-width="2" stroke-dasharray="4 3"/>' +
          person(260, 190, 'var(--bad)', 1.2) + '<text x="260" y="230" text-anchor="middle" class="mut">도청자</text>' +
          '<g class="s5-g" id="s5pk"><rect x="96" y="86" width="64" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><text x="128" y="105" text-anchor="middle" font-weight="700" font-size="12">PW 1234</text></g>' +
          '<g class="s5-g s5-off" id="s5cp"><rect x="290" y="166" width="64" height="28" rx="4" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2" stroke-dasharray="4 3"/><text x="322" y="185" text-anchor="middle" font-weight="700" font-size="12">복사본</text></g>',
        spoof: '<rect x="380" y="70" width="110" height="110" rx="6" fill="var(--surface)" stroke="var(--line)" stroke-width="2.5"/><text x="435" y="100" text-anchor="middle" font-weight="700">서버</text>' +
          '<text x="435" y="124" text-anchor="middle" class="mut">"10.0.0.5만</text><text x="435" y="142" text-anchor="middle" class="mut">믿음"</text>' +
          person(70, 80, 'var(--c2)', 1.1) + '<text x="70" y="116" text-anchor="middle" font-weight="700">A</text><text x="70" y="132" text-anchor="middle" class="mut">10.0.0.5</text>' +
          person(70, 190, 'var(--bad)', 1.1) + '<text x="70" y="228" text-anchor="middle" class="mut">공격자 10.0.0.66</text>' +
          '<g class="s5-f s5-off" id="s5mask"><rect x="52" y="172" width="36" height="12" rx="6" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/></g>' +
          '<g class="s5-g s5-off" id="s5fk"><rect x="110" y="176" width="130" height="28" rx="4" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/><text x="175" y="195" text-anchor="middle" font-weight="700" font-size="12">보낸 이: 10.0.0.5</text></g>' +
          '<g class="s5-f s5-off" id="s5ok"><path d="M418 160 l8 9 l16 -19" fill="none" stroke="var(--bad)" stroke-width="4" stroke-linecap="round"/><text x="435" y="200" text-anchor="middle" font-weight="700" style="fill:var(--bad)">속아서 통과</text></g>',
        xss: '<rect x="170" y="40" width="180" height="150" rx="6" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' +
          '<text x="186" y="62" class="mut">게시판</text><rect x="186" y="72" width="148" height="22" rx="4" fill="var(--paper)" stroke="var(--line)"/><text x="194" y="88" font-size="12">공지: 점검 안내</text>' +
          '<g class="s5-f" id="s5post"><rect x="186" y="102" width="148" height="40" rx="4" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/><text x="194" y="118" font-size="12">이벤트 당첨 확인!</text><text x="194" y="135" font-family="monospace" font-size="12" style="fill:var(--bad)">&lt;script&gt;…</text></g>' +
          person(80, 120, 'var(--bad)', 1.1) + '<text x="80" y="160" text-anchor="middle" class="mut">공격자</text>' +
          person(440, 120, 'var(--c2)', 1.1) + '<text x="440" y="160" text-anchor="middle" class="mut">열람자</text>' +
          '<g class="s5-f s5-off" id="s5run"><rect x="366" y="172" width="140" height="36" rx="5" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/><text x="436" y="195" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--bad)">내 브라우저서 실행</text>' +
          '<path d="M340 125 L410 125" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="5 4"/></g>' +
          '<g class="s5-g s5-off" id="s5ck"><rect x="400" y="200" width="70" height="26" rx="13" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/><text x="435" y="218" text-anchor="middle" font-size="12" font-weight="700">쿠키</text></g>',
        sql: '<rect x="150" y="90" width="220" height="30" rx="5" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' +
          '<text id="s5sqltxt" x="162" y="110" font-family="monospace" font-size="12">아이디 입력…</text>' +
          '<rect x="200" y="150" width="120" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/>' +
          '<text x="260" y="180" text-anchor="middle" font-weight="700">DB</text>' +
          '<path id="s5sqldoor" d="M378 105 h30" stroke="var(--bad)" stroke-width="2.5" marker-end="url(#s5a9)" class="s5-f s5-off"/>',
        buf: '<rect x="210" y="70" width="60" height="110" rx="4" fill="var(--surface)" stroke="var(--line)" stroke-width="2.5"/>' +
          '<rect id="s5water" x="212" y="150" width="56" height="28" fill="var(--c2-soft)" class="s5-box" style="transition:y .6s,height .6s"/>' +
          '<path id="s5spill" class="s5-f s5-off" d="M210 70 q-14 10 -14 30 M270 70 q14 10 14 30" stroke="var(--bad)" stroke-width="3" fill="none"/>' +
          '<text x="240" y="200" text-anchor="middle" class="mut">버퍼(컵)</text>'
      }[m];
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' + pic +
        '<defs><marker id="s5a9" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 z" fill="var(--bad)"/></marker></defs></svg>';
      var seqs = {
        sniff: [['<b>스니핑</b>은 전화 도청 같습니다. A가 B에게 비밀번호를 보냅니다.'],
          ['패킷은 B에게 <b>그대로 도착</b>하지만, 도청자가 지나가는 것을 <b>몰래 복사</b>합니다.'],
          ['정리: 스니핑 = 도청(엿보기). 아무것도 바꾸지 않는 <b>수동적 공격</b>이라 눈치채기 어렵습니다.']],
        spoof: [['서버는 <b>10.0.0.5(A)</b>에서 온 것만 믿습니다.'],
          ['<b>스푸핑</b>: 공격자가 가면을 쓰고 보낸 이 주소를 <b>10.0.0.5로 위조</b>해 보냅니다.'],
          ['서버는 주소만 보고 A인 줄 알고 통과시킵니다 = 신분 <b>위장</b>.'],
          ['정리: IP·ARP(MAC 위조)·DNS 스푸핑 등. 세션을 통째로 뺏으면 세션 하이재킹입니다.']],
        sql: [['<b>SQL 삽입</b>: 입력칸에 글자가 아닌 <b>SQL 코드</b>를 넣습니다.'],
          ["예: <b>\\' OR 1=1 --</b> 를 넣으면 조건이 항상 참이 되어 문이 열립니다."],
          ['정리: 입력칸으로 DB를 조작합니다. 방어는 입력값 검증·WAF입니다.']],
        xss: [['<b>XSS</b>: 공격자가 게시글 속에 악성 <b>스크립트</b>를 심어 둡니다.'],
          ['다른 사람이 글을 <b>열람하면 그 사람 브라우저</b>에서 스크립트가 실행됩니다.'],
          ['스크립트가 열람자의 <b>쿠키(로그인 정보)</b>를 공격자에게 보냅니다.'],
          ['정리: 함정 글 = XSS(서버가 아니라 <b>열람자 브라우저</b>가 당함). 사용자 의지와 무관히 요청시키면 CSRF입니다.']],
        buf: [['<b>버퍼 오버플로</b>: 컵(버퍼)에 담을 수 있는 양이 정해져 있습니다.'],
          ['<b>넘치는 입력</b>을 부으면 물이 흘러 옆 메모리를 덮어씁니다.'],
          ['정리: 넘침 = 오버플로. 방어: 스택가드(카나리)·스택쉴드·ASLR(주소 무작위화).']]
      };
      var seq = seqs[m];
      return { n: seq.length, draw: function (i) {
        var q = function (id) { return stage.querySelector(id); };
        if (m === 'sniff') { q('#s5pk').style.transform = i >= 1 ? 'translate(260px,0)' : 'none'; q('#s5cp').classList.toggle('s5-off', i < 1); }
        if (m === 'spoof') { q('#s5mask').classList.toggle('s5-off', i < 1); q('#s5fk').classList.toggle('s5-off', i < 1); q('#s5fk').style.transform = i >= 2 ? 'translate(150px,-60px)' : 'none'; q('#s5ok').classList.toggle('s5-off', i < 2); }
        if (m === 'xss') { q('#s5run').classList.toggle('s5-off', i < 1); q('#s5ck').classList.toggle('s5-off', i < 2); q('#s5ck').style.transform = i >= 2 ? 'translate(-290px,-50px)' : 'none'; }
        if (m === 'sql') { var t = stage.querySelector('#s5sqltxt'); t.textContent = i >= 1 ? "' OR 1=1 --" : '아이디 입력…'; t.setAttribute('fill', i >= 1 ? 'var(--bad)' : 'var(--ink)'); stage.querySelector('#s5sqldoor').classList.toggle('s5-off', i < 1); }
        if (m === 'buf') { var w = stage.querySelector('#s5water'); var over = i >= 1; w.setAttribute('y', over ? '62' : '150'); w.setAttribute('height', over ? '116' : '28'); w.setAttribute('fill', over ? 'var(--bad-soft)' : 'var(--c2-soft)'); stage.querySelector('#s5spill').classList.toggle('s5-off', !over); }
        return seq[i][0];
      } };
    }
  });

  /* ===== 10. 악성코드 · 사회공학 ===== */
  reg('악성코드 · 사회공학', {
    title: '악성코드 3종 · 피싱 vs 파밍', speed: 1900,
    modes: [['mal', '웜·바이러스·트로이'], ['soc', '피싱 vs 파밍']],
    init: function (stage, m) {
      if (m === 'soc') {
        stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
          person(70, 120, 'var(--c2)') + '<text x="70" y="170" text-anchor="middle" class="mut">사용자</text>' +
          // 진짜 집 / 가짜 집
          '<rect class="s5-hl" id="s5real" x="360" y="70" width="110" height="90" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2.5"/>' +
          '<path class="s5-hl" id="s5realr" d="M354 70 L415 40 L476 70 z" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2.5"/>' +
          '<text x="415" y="180" text-anchor="middle" class="mut">진짜 사이트</text>' +
          '<rect class="s5-f s5-off" id="s5fake" x="360" y="70" width="110" height="90" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2.5"/>' +
          '<path class="s5-f s5-off" id="s5faker" d="M354 70 L415 40 L476 70 z" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2.5"/>' +
          '<rect x="150" y="104" width="150" height="26" rx="4" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' +
          '<text id="s5url" x="160" y="122" font-family="monospace" font-size="12">bank.com</text>' +
          '<path id="s5path" d="M116 117 h40 M304 117 h50" stroke="var(--line)" stroke-width="2.5" marker-end="url(#s5a10)"/>' +
          '<text x="20" y="28" class="mut">주소 입력 → 어느 집으로?</text>' +
          '<defs><marker id="s5a10" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 z" fill="var(--line)"/></marker></defs></svg>';
        var url = stage.querySelector('#s5url');
        function fake(on) { ['#s5fake', '#s5faker'].forEach(function (id) { stage.querySelector(id).classList.toggle('s5-off', !on); }); }
        var S = [
          ['<b>피싱</b>: 가짜 메일·사이트로 유인해 비밀번호를 빼냅니다. 사용자가 가짜 주소를 클릭합니다.', 'phish.com', 0],
          ['<b>파밍</b>이 더 교묘합니다. <b>주소는 정상(bank.com)</b>을 입력했는데도…', 'bank.com', 0],
          ['DNS가 변조돼 있어 <b>가짜 집(사이트)</b>으로 안내됩니다. 주소만 믿을 수 없습니다.', 'bank.com', 1],
          ['정리: 피싱=가짜 미끼, <b>파밍=DNS 변조</b>(정상 주소→가짜). 문자면 스미싱, 특정인이면 스피어 피싱.', 'bank.com', 1]
        ];
        return { n: S.length, draw: function (i) {
          url.textContent = S[i][1]; url.setAttribute('fill', S[i][1] === 'phish.com' ? 'var(--bad)' : 'var(--ink)');
          fake(S[i][2]);
          return S[i][0];
        } };
      }
      // 악성코드 3종
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
        // 웜: 복제 전파
        '<g class="s5-hl" id="s5t-0">' +
        '<circle cx="70" cy="90" r="12" fill="var(--bad)"/>' +
        '<circle class="s5-f s5-off" id="s5w1" cx="110" cy="70" r="12" fill="var(--bad)"/>' +
        '<circle class="s5-f s5-off" id="s5w2" cx="110" cy="112" r="12" fill="var(--bad)"/>' +
        '<text x="90" y="150" text-anchor="middle" font-weight="700">웜</text><text x="90" y="166" text-anchor="middle" class="mut">스스로 복제</text></g>' +
        // 바이러스: 파일 기생
        '<g class="s5-hl" id="s5t-1"><rect x="220" y="64" width="60" height="76" rx="4" fill="var(--surface)" stroke="var(--line)" stroke-width="2.5"/>' +
        '<path d="M268 64 v16 h12" fill="none" stroke="var(--line)" stroke-width="2.5"/>' +
        '<circle cx="250" cy="104" r="9" fill="var(--bad)"/>' +
        '<text x="250" y="156" text-anchor="middle" font-weight="700">바이러스</text><text x="250" y="172" text-anchor="middle" class="mut">파일에 기생</text></g>' +
        // 트로이목마: 선물상자 속 병사
        '<g class="s5-hl" id="s5t-2"><rect x="400" y="86" width="80" height="56" rx="4" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2.5"/>' +
        '<rect x="396" y="72" width="88" height="18" rx="3" fill="var(--c4)"/>' + person(440, 118, 'var(--bad)') +
        '<text x="440" y="158" text-anchor="middle" font-weight="700">트로이 목마</text><text x="440" y="174" text-anchor="middle" class="mut">위장·복제 X</text></g>' +
        '<text x="20" y="26" class="mut">악성코드 비교</text></svg>';
      var T = [0, 1, 2].map(function (k) { return stage.querySelector('#s5t-' + k); });
      var S = [
        ['악성코드 3종을 비교합니다.', -1, 0],
        ['<b>웜</b>: 혼자서도 <b>스스로 복제·전파</b>합니다. 숙주 파일이 필요 없습니다.', 0, 1],
        ['<b>바이러스</b>: 다른 <b>파일에 기생</b>해 그 파일이 실행될 때 퍼집니다.', 1, 0],
        ['<b>트로이 목마</b>: 정상 프로그램으로 <b>위장</b>, 속에 공격 코드. <b>자기 복제는 안 합니다</b>.', 2, 0],
        ['정리: 웜=자가 복제, 바이러스=기생, 트로이 목마=위장(복제X). 랜섬웨어는 파일 암호화 후 금전 요구.', -1, 1]
      ];
      return { n: S.length, draw: function (i) {
        T.forEach(function (e, k) { e.classList.toggle('s5-dim', S[i][1] >= 0 && S[i][1] !== k); });
        stage.querySelector('#s5w1').classList.toggle('s5-off', !S[i][2]);
        stage.querySelector('#s5w2').classList.toggle('s5-off', !S[i][2]);
        return S[i][0];
      } };
    }
  });

  /* ===== 11. 보안 솔루션 (성) ===== */
  reg('보안 솔루션', {
    title: '성으로 보는 보안 장비', speed: 1800,
    init: function (stage) {
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
        // 성벽
        '<rect x="60" y="120" width="400" height="90" fill="var(--surface)" stroke="var(--line)" stroke-width="2.5"/>' +
        '<path d="M60 120 h20 v-14 h20 v14 h20 v-14 h20 v14 h20 v-14 h20 v14" fill="none" stroke="var(--line)" stroke-width="2.5"/>' +
        // 성문 (방화벽)
        '<g class="s5-f s5-off" id="s5fw"><rect x="230" y="150" width="60" height="60" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/>' +
        '<text x="260" y="186" text-anchor="middle" font-weight="700" font-size="12">방화벽</text></g>' +
        // IDS 카메라
        '<g class="s5-f s5-off" id="s5ids"><circle cx="110" cy="100" r="12" fill="none" stroke="var(--c2)" stroke-width="2.5"/><circle cx="110" cy="100" r="4" fill="var(--c2)"/>' +
        '<text x="110" y="92" text-anchor="middle" class="mut" font-size="11">IDS</text></g>' +
        // IPS 경비원
        '<g class="s5-f s5-off" id="s5ips">' + person(410, 100, 'var(--c3)') + '<text x="410" y="80" text-anchor="middle" class="mut" font-size="11">IPS</text></g>' +
        // VPN 지하 터널
        '<g class="s5-f s5-off" id="s5vpn"><path d="M60 205 q200 40 400 0" fill="none" stroke="var(--c4)" stroke-width="3" stroke-dasharray="6 4"/>' +
        '<text x="260" y="234" text-anchor="middle" class="mut" font-size="11">VPN 비밀 터널</text></g>' +
        // 허니팟
        '<g class="s5-f s5-off" id="s5hp"><rect x="150" y="150" width="46" height="46" rx="4" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<text x="173" y="178" text-anchor="middle" font-size="11">가짜</text></g>' +
        '<text x="20" y="26" class="mut">네트워크 = 지켜야 할 성</text></svg>';
      function sh(id, on) { stage.querySelector(id).classList.toggle('s5-off', !on); }
      var S = [
        ['네트워크를 <b>성</b>이라 봅시다. 여러 장비가 역할을 나눠 지킵니다.', [0, 0, 0, 0, 0]],
        ['<b>방화벽</b> = 성문. 내·외부 사이를 지나는 것을 통제합니다(패킷 필터링).', [1, 0, 0, 0, 0]],
        ['<b>IDS</b> = 감시 카메라. 침입을 <b>탐지만</b> 합니다(오용/이상 탐지).', [1, 1, 0, 0, 0]],
        ['<b>IPS</b> = 경비원. 탐지에 더해 <b>차단</b>까지 합니다.', [1, 1, 1, 0, 0]],
        ['<b>VPN</b> = 비밀 지하 터널. 공중망에 암호화된 사설 통로를 뚫습니다(IPSec·SSL).', [1, 1, 1, 1, 0]],
        ['<b>허니팟</b> = 가짜 보물창고. 침입자를 유인합니다. 정리: 성문·카메라·경비원·터널·미끼.', [1, 1, 1, 1, 1]]
      ];
      var ids = ['#s5fw', '#s5ids', '#s5ips', '#s5vpn', '#s5hp'];
      return { n: S.length, draw: function (i) {
        ids.forEach(function (id, k) { sh(id, S[i][1][k]); });
        return S[i][0];
      } };
    }
  });

  /* ===== 12. 시큐어 코딩 · Secure SDLC ===== */
  reg('시큐어 코딩 · Secure SDLC', {
    title: '집 안전 점검표 7가지', speed: 1700,
    init: function (stage) {
      var items = ['입력 데이터 검증·표현 (SQL삽입·XSS)', '보안 기능 (인증·권한·암호화)', '시간 및 상태 (경쟁 조건)',
        '에러 처리 (정보 노출)', '코드 오류 (널 포인터·자원)', '캡슐화 (디버그 코드)', 'API 오용'];
      stage.innerHTML = '<svg viewBox="0 0 520 250" class="svg s5">' +
        '<text x="20" y="24" font-weight="700">소프트웨어 보안 약점 7가지</text>' +
        items.map(function (t, k) {
          var y = 42 + k * 28;
          return '<g class="s5-hl" id="s5ck-' + k + '">' +
            '<rect x="24" y="' + y + '" width="18" height="18" rx="3" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>' +
            '<path class="s5-f s5-off" id="s5chk-' + k + '" d="M28 ' + (y + 9) + ' l5 5 l9 -11" fill="none" stroke="var(--ok)" stroke-width="2.5"/>' +
            '<text x="52" y="' + (y + 14) + '" font-size="12.5">' + t + '</text></g>';
        }).join('') + '</svg>';
      var grp = [[0], [1, 2], [3, 4], [5, 6]];
      var S = [
        ['안전한 코드는 집 짓기 전 <b>점검표</b>로 확인합니다. 7가지 약점 유형을 봅니다.', -1],
        ['① <b>입력 데이터 검증·표현</b> — SQL 삽입·XSS가 여기서 막힙니다. 가장 중요합니다.', 0],
        ['② 보안 기능, ③ 시간 및 상태(경쟁 조건·무한 루프)를 확인합니다.', 1],
        ['④ 에러 처리(정보 노출), ⑤ 코드 오류(널 포인터·자원 미해제)를 점검합니다.', 2],
        ['⑥ 캡슐화(디버그 코드), ⑦ API 오용까지. Secure SDLC: <b>CLASP·MS-SDL·Seven Touchpoints</b>.', 3]
      ];
      var done = [[], [0], [0, 1, 2], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4, 5, 6]];
      return { n: S.length, draw: function (i) {
        for (var k = 0; k < 7; k++) {
          stage.querySelector('#s5chk-' + k).classList.toggle('s5-off', done[i].indexOf(k) < 0);
          var cur = S[i][1] >= 0 && grp[S[i][1]].indexOf(k) >= 0;
          stage.querySelector('#s5ck-' + k).classList.toggle('s5-dim', S[i][1] >= 0 && !cur && done[i].indexOf(k) < 0);
        }
        return S[i][0];
      } };
    }
  });

  /* ===== 13. 클라우드 · 네트워크 신기술 (피자) ===== */
  reg('클라우드 · 네트워크 신기술', {
    title: '피자로 보는 IaaS·PaaS·SaaS', speed: 1800,
    init: function (stage) {
      var layers = [['주방·오븐', 'var(--line)'], ['재료(인프라)', 'var(--c2)'], ['도우(플랫폼)', 'var(--c4)'], ['완성 피자(SW)', 'var(--accent)']];
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
        '<rect x="24" y="14" width="18" height="16" rx="3" fill="var(--ok)" stroke="var(--ok)" stroke-width="2"/><text x="48" y="27">사업자가 맡음</text>' +
        '<rect x="170" y="14" width="18" height="16" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/><text x="194" y="27">내가 직접</text>' +
        // 4 columns: 온프레미스 / IaaS / PaaS / SaaS
        [['직접', 0], ['IaaS', 1], ['PaaS', 2], ['SaaS', 3]].map(function (col, c) {
          var x = 24 + c * 124;
          var cells = layers.map(function (ly, r) {
            var y = 168 - r * 36;
            return '<g class="s5-hl" id="s5pz-' + c + '-' + r + '"><rect x="' + x + '" y="' + y + '" width="104" height="30" rx="4" ' +
              'fill="var(--surface)" stroke="' + ly[1] + '" stroke-width="2"/>' +
              '<text x="' + (x + 52) + '" y="' + (y + 20) + '" text-anchor="middle">' + ly[0] + '</text></g>';
          }).join('');
          return cells + '<text x="' + (x + 52) + '" y="226" text-anchor="middle" font-weight="700">' + col[0] + '</text>';
        }).join('') + '</svg>';
      // 사업자가 아래부터 맡음: 직접 없음, IaaS 주방+재료(인프라), PaaS +도우(플랫폼), SaaS 전부(완성 SW)
      function paint(col, providerUpTo) {
        for (var r = 0; r < 4; r++) {
          var g = stage.querySelector('#s5pz-' + col + '-' + r);
          var prov = r <= providerUpTo;
          g.querySelector('rect').setAttribute('fill', prov ? 'var(--ok)' : 'var(--accent-soft)');
          g.querySelector('rect').setAttribute('stroke', prov ? 'var(--ok)' : 'var(--accent)');
          g.querySelector('text').setAttribute('fill', prov ? 'var(--on-c)' : 'var(--ink)');
          g.querySelector('text').setAttribute('font-weight', prov ? '700' : '400');
        }
      }
      var S = [
        ['클라우드는 <b>피자 먹는 방법</b>과 같습니다. 어디까지 남이 해주느냐의 차이입니다.', [-1, -1, -1, -1]],
        ['<b>직접(온프레미스)</b>: 주방부터 재료·도우까지 전부 내가. 아무것도 안 맡깁니다.', [-1, -1, -1, -1]],
        ['<b>IaaS</b>: 주방·재료(서버·스토리지)를 빌리고, 요리는 내가. 인프라만 제공.', [-1, 1, -1, -1]],
        ['<b>PaaS</b>: 도우(개발 플랫폼)까지 받고 토핑만 올립니다.', [-1, 1, 2, -1]],
        ['<b>SaaS</b>: 완성된 배달 피자(소프트웨어)를 그냥 씁니다. 전부 사업자가 맡습니다.', [-1, 1, 2, 3]],
        ['정리: IaaS=인프라, PaaS=플랫폼, SaaS=완성 SW. SDN은 네트워크를 소프트웨어로 제어합니다.', [-1, 1, 2, 3]]
      ];
      return { n: S.length, draw: function (i) {
        for (var c = 0; c < 4; c++) paint(c, S[i][1][c]);
        return S[i][0];
      } };
    }
  });

  /* ===== 14. 데이터 · 소프트웨어 신기술 ===== */
  reg('데이터 · 소프트웨어 신기술', {
    title: '블록체인 사슬 · 빅데이터 3V', speed: 1800,
    modes: [['chain', '블록체인'], ['v3', '빅데이터 3V']],
    init: function (stage, m) {
      if (m === 'v3') {
        var V = [['Volume', '양', 60], ['Velocity', '속도', 120], ['Variety', '다양성', 180]];
        stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
          '<line x1="60" y1="200" x2="470" y2="200" stroke="var(--line)" stroke-width="2.5"/>' +
          V.map(function (v, k) {
            var x = 90 + k * 130;
            return '<rect class="s5-box" id="s5v-' + k + '" x="' + x + '" y="200" width="80" height="0" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5" style="transition:y .6s,height .6s"/>' +
              '<text x="' + (x + 40) + '" y="218" text-anchor="middle" font-weight="700" font-size="12">' + v[0] + '</text>' +
              '<text x="' + (x + 40) + '" y="232" text-anchor="middle" class="mut">' + v[1] + '</text>';
          }).join('') +
          '<text x="20" y="28" class="mut">빅데이터 3V</text></svg>';
        var H = [120, 150, 110];
        var S = [['빅데이터의 특징은 <b>3V</b>입니다. 막대가 자라며 소개합니다.', 0],
          ['<b>Volume</b>: 데이터의 <b>양</b>이 매우 큽니다.', 1],
          ['<b>Velocity</b>: 데이터가 <b>빠르게</b> 생성·처리됩니다.', 2],
          ['<b>Variety</b>: 정형·비정형 등 <b>다양한</b> 형태.', 3],
          ['정리: Volume·Velocity·Variety (+Veracity·Value). 하둡=분산 처리(HDFS+맵리듀스).', 3]];
        return { n: S.length, draw: function (i) {
          for (var k = 0; k < 3; k++) { var b = stage.querySelector('#s5v-' + k); var on = k < S[i][1]; b.setAttribute('height', on ? H[k] : 0); b.setAttribute('y', on ? 200 - H[k] : 200); }
          return S[i][0];
        } };
      }
      // 블록체인
      var n = 4;
      var blocks = '';
      for (var b = 0; b < n; b++) {
        var x = 30 + b * 118;
        blocks += '<g class="s5-hl" id="s5bk-' + b + '"><rect x="' + x + '" y="90" width="92" height="70" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2.5"/>' +
          '<text x="' + (x + 46) + '" y="112" text-anchor="middle" font-weight="700" font-size="12">블록 ' + (b + 1) + '</text>' +
          '<text x="' + (x + 46) + '" y="134" text-anchor="middle" class="mut" font-family="monospace" font-size="10">#prev</text>' +
          '<text id="s5bh-' + b + '" x="' + (x + 46) + '" y="150" text-anchor="middle" font-family="monospace" font-size="10" fill="var(--ok)">ok</text></g>' +
          (b < n - 1 ? '<path d="M' + (x + 92) + ' 125 h26" stroke="var(--line)" stroke-width="2.5" marker-end="url(#s5a11)"/>' : '');
      }
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' + blocks +
        '<text x="20" y="28" class="mut">블록체인 = 해시로 이어진 사슬</text>' +
        '<defs><marker id="s5a11" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 z" fill="var(--line)"/></marker></defs></svg>';
      var S = [
        ['<b>블록체인</b>은 거래 기록(블록)을 사슬처럼 잇습니다. P2P 분산 원장입니다.', -1],
        ['각 블록은 <b>앞 블록의 해시(#prev)</b>를 품습니다. 그래서 순서가 고정됩니다.', -1],
        ['누군가 <b>블록 2</b>를 조작하면 그 해시가 바뀝니다.', 1],
        ['해시가 어긋나 <b>뒤의 블록들이 모두 깨집니다</b>. 그래서 위·변조가 어렵습니다.', 1],
        ['정리: 블록=기록, #prev=앞 해시, 사슬=분산 원장. 하나 바꾸면 뒤가 다 틀어집니다.', -1]
      ];
      return { n: S.length, draw: function (i) {
        var broken = S[i][1];
        for (var k = 0; k < n; k++) {
          var bad = broken >= 0 && k >= broken;
          var r = stage.querySelector('#s5bk-' + k).querySelector('rect');
          r.setAttribute('fill', bad ? 'var(--bad-soft)' : 'var(--ok-soft)');
          r.setAttribute('stroke', bad ? 'var(--bad)' : 'var(--ok)');
          var h = stage.querySelector('#s5bh-' + k);
          h.textContent = bad ? 'X' : 'ok'; h.setAttribute('fill', bad ? 'var(--bad)' : 'var(--ok)');
        }
        return S[i][0];
      } };
    }
  });

  /* ===== 15. 저장 · 가용성 · 백업 ===== */
  reg('저장 · 가용성 · 백업', {
    title: '전체 · 증분 · 차등 백업', speed: 1800,
    modes: [['full', '전체'], ['incr', '증분'], ['diff', '차등']],
    init: function (stage, m) {
      var days = ['월', '화', '수', '목', '금'];
      // sizes per day (relative). full: big each; incr: big mon then small; diff: big mon then growing
      var sizes = {
        full: [48, 48, 48, 48, 48],
        incr: [48, 16, 16, 16, 16],
        diff: [48, 16, 26, 36, 46]
      }[m];
      stage.innerHTML = '<svg viewBox="0 0 520 240" class="svg s5">' +
        '<text x="20" y="26" class="mut">월~금 백업 상자 크기</text>' +
        '<line x1="40" y1="170" x2="480" y2="170" stroke="var(--line)" stroke-width="2.5"/>' +
        days.map(function (d, k) {
          var x = 60 + k * 86;
          return '<rect class="s5-box" id="s5bx-' + k + '" x="' + x + '" y="170" width="54" height="0" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5" style="transition:y .6s,height .6s"/>' +
            '<text x="' + (x + 27) + '" y="190" text-anchor="middle" class="mut">' + d + '</text>';
        }).join('') +
        '<g class="s5-f s5-off" id="s5fail"><path d="M476 92 l-12 18 h10 l-8 18 l20 -24 h-10 l8 -12 z" fill="var(--bad)"/><text x="470" y="84" text-anchor="middle" font-weight="700" style="fill:var(--bad)">장애</text></g>' +
        '<g class="s5-f s5-off" id="s5need"><text x="260" y="220" text-anchor="middle" font-weight="700" style="fill:var(--ok)">복구에 필요한 백업: ' + { full: 1, incr: 5, diff: 2 }[m] + '개</text></g></svg>';
      var labels = {
        full: ['<b>전체 백업</b>: 월요일에 전부 백업합니다.',
          '매일 <b>전부 다시</b> 백업합니다. 상자가 늘 큽니다.',
          '복구가 가장 단순하지만 시간·용량이 많이 듭니다.',
          '금요일 백업 뒤 장애! 복구에는 <b>금요일 전체 백업 1개</b>면 됩니다.',
          '정리: 전체 백업 = 매번 통째로. 복구는 가장 단순하지만 가장 무겁습니다.'],
        incr: ['월요일에 <b>전체 백업</b>을 한 번 합니다.',
          '화요일부터는 <b>마지막 백업 이후 바뀐 것만</b> 담습니다.',
          '매일 상자가 작습니다. 백업은 빠르지만 복구 때 여러 개가 필요합니다.',
          '금요일 백업 뒤 장애! 월 전체 + 화·수·목·금 증분을 <b>차례로 모두</b> = <b>5개</b>가 필요합니다.',
          '정리: <b>증분</b> = 마지막 백업 이후 변경분. 상자 작음, 복구 복잡(전체 1 + 증분 전부).'],
        diff: ['월요일에 <b>전체 백업</b>을 합니다.',
          '이후엔 <b>마지막 전체 백업 이후</b> 바뀐 것을 담습니다.',
          '누적되므로 상자가 점점 커집니다.',
          '금요일 백업 뒤 장애! 월 전체 + <b>금요일 차등 하나</b> = <b>2개</b>면 됩니다(금요일 차등에 화~금 변경이 다 들어 있음).',
          '정리: <b>차등</b> = 마지막 전체 이후 누적. 상자는 커지지만 복구는 전체 + 마지막 차등 2개.']
      }[m];
      var show = [1, 2, 5, 5, 5]; // days revealed per step (5 = all)
      var need = { full: [4], incr: [0, 1, 2, 3, 4], diff: [0, 4] }[m];
      var fl = stage.querySelector('#s5fail'), nd = stage.querySelector('#s5need');
      return { n: labels.length, draw: function (i) {
        var upto = show[i], rec = i === 3;
        for (var k = 0; k < 5; k++) {
          var b = stage.querySelector('#s5bx-' + k);
          var on = k < upto;
          b.setAttribute('height', on ? sizes[k] : 0);
          b.setAttribute('y', on ? 170 - sizes[k] : 170);
          var nk = need.indexOf(k) > -1;
          b.setAttribute('fill', rec && nk ? 'var(--ok-soft)' : 'var(--accent-soft)');
          b.setAttribute('stroke', rec && nk ? 'var(--ok)' : 'var(--accent)');
          b.style.opacity = rec && !nk ? 0.25 : 1;
        }
        fl.classList.toggle('s5-off', !rec); nd.classList.toggle('s5-off', !rec);
        return labels[i];
      } };
    }
  });
})();
