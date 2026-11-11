// 과목 1 빈 곳 채우기 카드용 그림 비유 장면. 규격: SCENES_GUIDE.md, GAP_GUIDE.md (접두사 g1-)
(function () {
  var css = document.createElement('style');
  css.textContent = [
    '.g1-sc text{font-size:13px;fill:var(--ink)}',
    '.g1-sc .g1-m{fill:var(--muted);font-size:12px}',
    '.g1-sc .g1-b{font-weight:700}',
    '.g1-sc .g1-l{font-size:15px}',
    '.g1-sc [data-v],.g1-sc [data-m],.g1-sc [data-h]{transition:opacity .5s ease,transform .7s ease}',
    '.g1-sc .g1-off{opacity:0}',
    '.g1-box{fill:var(--surface);stroke:var(--line);stroke-width:2;transition:fill .4s,stroke .4s}',
    '.g1-a{fill:var(--accent-soft);stroke:var(--accent)}',
    '.g1-c2{fill:var(--c2-soft);stroke:var(--c2)}',
    '.g1-c4{fill:var(--c4-soft);stroke:var(--c4)}',
    '.g1-ok{fill:var(--ok-soft);stroke:var(--ok)}',
    '.g1-bd{fill:var(--bad-soft);stroke:var(--bad)}',
    '.g1-pp{fill:var(--paper);stroke:var(--line)}',
    '.g1-sc .g1-hl>.g1-box,.g1-sc .g1-hl>g>.g1-box{fill:var(--accent-soft);stroke:var(--accent)}',
    '.g1-sc .g1-hl>text{font-weight:700}',
    '.g1-sc .g1-hl .g1-warm{fill:var(--c4-soft);stroke:var(--c4)}',
    '.g1-sc .g1-hl .g1-red{fill:var(--bad-soft);stroke:var(--bad)}',
    '.g1-ln{stroke:var(--muted);stroke-width:2;fill:none}',
    '.g1-sc .g1-hl.g1-ln,.g1-sc .g1-hl>.g1-ln{stroke:var(--accent);stroke-width:3}',
    '.g1-dash{stroke-dasharray:5 4}',
    '.g1-pulse{animation:g1p 1.1s ease-in-out infinite}',
    '@keyframes g1p{50%{opacity:.35}}',
    '.g1-needle{transform-box:fill-box;transform-origin:50% 100%;transition:transform .8s ease}',
    '@media (prefers-reduced-motion:reduce){.g1-sc *{animation:none!important;transition:none!important}}'
  ].join('');
  document.head.appendChild(css);

  /* ---------- 그리기 도우미 ---------- */
  var uid = 0, MK = 'g1mk0';
  function begin(h) {
    MK = 'g1mk' + (++uid);
    return '<svg viewBox="0 0 520 ' + (h || 240) + '" class="svg g1-sc"><defs><marker id="' + MK +
      '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
      '<path d="M0,0L10,5L0,10z" fill="var(--muted)"/></marker></defs>';
  }
  function at(v, h, m) {
    var s = '';
    if (v != null) s += ' data-v="' + v + '"';
    if (h != null) s += ' data-h="' + h + '"';
    if (m != null) s += ' data-m="' + m + '"';
    return s;
  }
  function G(a, inner) { return '<g' + (a || '') + '>' + inner + '</g>'; }
  function T(x, y, s, cls, anc) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anc || 'middle') + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + s + '</text>';
  }
  function R(x, y, w, h, cls, rx) {
    return '<rect class="g1-box ' + (cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 8 : rx) + '"/>';
  }
  // 상자 + 가운데 글자 (여러 줄은 | 로 구분)
  function BX(x, y, w, h, label, cls, a, tcls) {
    var lines = String(label).split('|'), n = lines.length, out = R(x, y, w, h, cls);
    for (var k = 0; k < n; k++) out += T(x + w / 2, y + h / 2 + 5 + (k - (n - 1) / 2) * 16, lines[k], tcls);
    return G(a, out);
  }
  // 사람: 머리 중심 (x,y)
  function P(x, y, a, col) {
    col = col || 'c2';
    return G(a, '<circle cx="' + x + '" cy="' + y + '" r="8" fill="var(--' + col + ')"/>' +
      '<rect x="' + (x - 11) + '" y="' + (y + 11) + '" width="22" height="24" rx="8" fill="var(--' + col + '-soft)" stroke="var(--' + col + ')" stroke-width="2"/>');
  }
  function L(x1, y1, x2, y2, a, arrow, cls) {
    return '<line' + (a || '') + ' class="g1-ln ' + (cls || '') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' +
      (arrow ? ' marker-end="url(#' + MK + ')"' : '') + '/>';
  }
  function PATH(d, a, arrow, cls) {
    return '<path' + (a || '') + ' class="g1-ln ' + (cls || '') + '" d="' + d + '"' + (arrow ? ' marker-end="url(#' + MK + ')"' : '') + '/>';
  }
  function CK(x, y, a) {
    return '<path' + (a || '') + ' d="M' + x + ',' + y + ' l6,7 l12,-15" stroke="var(--ok)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function XX(x, y, a) {
    return '<path' + (a || '') + ' d="M' + x + ',' + y + ' l14,14 M' + (x + 14) + ',' + y + ' l-14,14" stroke="var(--bad)" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  }
  // 단계 엔진: data-v="a" 또는 "a-b" (보이는 단계), data-h="1,2" (강조 단계), data-m="x,y;x,y" (단계별 이동, 끝 값 유지)
  function engine(stage, caps, extra) {
    var vs = [].slice.call(stage.querySelectorAll('[data-v]')),
      hs = [].slice.call(stage.querySelectorAll('[data-h]')),
      ms = [].slice.call(stage.querySelectorAll('[data-m]'));
    return {
      n: caps.length,
      draw: function (i) {
        vs.forEach(function (e) {
          var r = e.getAttribute('data-v').split('-'), a = +r[0], b = r.length > 1 ? +r[1] : 99;
          e.classList.toggle('g1-off', !(i >= a && i <= b));
        });
        hs.forEach(function (e) {
          e.classList.toggle('g1-hl', e.getAttribute('data-h').split(',').indexOf(String(i)) >= 0);
        });
        ms.forEach(function (e) {
          var p = e.getAttribute('data-m').split(';'), q = p[Math.min(i, p.length - 1)].split(',');
          e.style.transform = 'translate(' + q[0] + 'px,' + q[1] + 'px)';
        });
        if (extra) extra(i);
        return caps[i];
      }
    };
  }
  function add(title, def) {
    def.pic = true;
    window.AnimExtra = window.AnimExtra || [];
    window.AnimExtra.push([title, def]);
  }

  /* ---------- 1. 요구 분석 자동화 · 관리 도구 : 식당 주문서 비서 ---------- */
  add('요구 분석 자동화 · 관리 도구', {
    title: '주문서 정리 비서와 장부', speed: 1900,
    init: function (stage) {
      var s = begin(240);
      s += P(40, 70, '') + T(40, 125, '손님', 'g1-m');
      s += G(at(null, '1'), BX(80, 30, 110, 34, '주문1: 국수', '', ''));
      s += G(at(null, '1'), BX(80, 80, 110, 34, '주문2: 맵게', 'g1-red', ''));
      s += G(at(null, '1'), BX(80, 130, 110, 34, '주문3: 안 맵게', 'g1-red', ''));
      s += G(at('3'), BX(165, 72, 34, 18, 'v2', 'g1-c4', '', 'g1-m'));
      s += G(at('1'), BX(220, 150, 90, 60, '점검 비서|(CASE)', 'g1-c2', ''));
      s += G(at('1'), L(192, 150, 218, 170, '', true));
      s += XX(196, 115, at('2-2'));
      s += G(at('2-2'), T(135, 190, '모순 발견!', 'g1-b'));
      s += G(at('4'), BX(350, 40, 70, 34, '설계', 'g1-a', '') + BX(440, 40, 70, 34, '테스트', 'g1-ok', '') +
        L(190, 47, 348, 57, '', true) + L(190, 97, 348, 62, '', true) + L(420, 57, 438, 57, '', true));
      s += G(at('3'), BX(330, 130, 170, 60, '장부: 주문2|v1 → v2 변경 기록', 'g1-c4', ''));
      stage.innerHTML = s + '</svg>';
      // 모순 표시 강조: 2단계에서 주문2·3 붉게
      var reds = [].slice.call(stage.querySelectorAll('.g1-red'));
      return engine(stage, [
        '손님이 주문을 말합니다. 주문서 한 장 = <b>요구사항</b> 하나입니다.',
        '점검 비서가 주문서를 모아 <b>표준 양식</b>으로 정리하고 검사합니다.',
        '"맵게"와 "안 맵게"가 부딪힙니다. 비서가 <b>일관성 검사</b>로 모순을 찾아냅니다.',
        '손님이 주문2를 고치면 장부에 <b>v1 → v2</b> 변경 이력이 남습니다.',
        '주문서마다 어떤 설계·테스트로 이어지는지 선으로 잇습니다 = <b>추적표(RTM)</b>.',
        '정리: 점검 비서 = <b>분석 자동화 도구(CASE)</b>, 장부 = <b>요구사항 관리 도구</b>, 연결선 = <b>추적성</b>.'
      ], function (i) {
        reds.forEach(function (r) { r.parentNode.classList.toggle('g1-hl', i === 2); });
      });
    }
  });

  /* ---------- 2. UI 표준 · 지침 · 감성공학 : 같은 회사 앱 세 화면 ---------- */
  add('UI 표준 · 지침 · 감성공학', {
    title: '세 화면의 공통 규칙과 느낌', speed: 1900,
    init: function (stage) {
      var s = begin(240), xs = [30, 165, 300], off = ['-15,45', '0,0', '15,25'];
      xs.forEach(function (x, k) {
        s += G(at(null, '3,4'), R(x, 20, 110, 180, 'g1-pp g1-warm', 12)) +
          G(at('1'), R(x + 8, 30, 94, 22, 'g1-a', 6) + T(x + 55, 46, '메뉴', 'g1-m')) +
          R(x + 14, 66, 82, 10, 'g1-c2', 4) + R(x + 14, 84, 60, 10, 'g1-c2', 4) +
          G(at(null, null, off[k] + ';0,0'), R(x + 25, 110, 60, 26, 'g1-ok', 13) + T(x + 55, 128, '확인', 'g1-m'));
      });
      s += G(at('2'), L(452, 30, 452, 120, '') + L(446, 30, 458, 30, '') + L(446, 120, 458, 120, '') +
        T(452, 140, '글자 12 이상', 'g1-m') + T(452, 156, '대비 충분히', 'g1-m'));
      s += G(at('3'), '<circle cx="470" cy="195" r="20" fill="var(--c4-soft)" stroke="var(--c4)" stroke-width="2"/>' +
        '<circle cx="463" cy="190" r="2.5" fill="var(--ink)"/><circle cx="477" cy="190" r="2.5" fill="var(--ink)"/>' +
        '<path d="M461,201 q9,8 18,0" stroke="var(--ink)" stroke-width="2" fill="none"/>' + T(470, 232, '"따뜻해요"', 'g1-m'));
      s += G(at('0-0'), T(470, 200, '버튼이 제각각', 'g1-m'));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        '한 회사의 앱 화면 세 개입니다. 버튼 위치가 제각각이라 쓰는 사람이 헷갈립니다.',
        '모든 화면에 같은 메뉴 막대·같은 버튼 자리를 적용합니다 = <b>UI 표준</b>(전체 공통 규칙).',
        '만들 때 꼭 지켜야 할 조건(글자 크기, 대비)을 적어 둡니다 = <b>UI 지침</b>.',
        '사용자가 원하는 "따뜻한" 느낌을 조사해 색으로 바꿔 넣습니다 = <b>감성공학</b>.',
        '정리: 같은 자리 규칙 = UI 표준, 지켜야 할 조건 = UI 지침, 느낌 → 디자인 요소 = 감성공학.'
      ]);
    }
  });

  /* ---------- 3. 인터페이스 요구사항 검증 : 두 회사의 약속 문서 ---------- */
  add('인터페이스 요구사항 검증', {
    title: '두 회사의 약속 문서 검토', speed: 2000,
    init: function (stage) {
      var s = begin(240);
      s += BX(15, 60, 90, 70, 'A 회사|(송신)', 'g1-c2', '') + BX(415, 60, 90, 70, 'B 회사|(수신)', 'g1-c2', '');
      s += L(107, 95, 168, 95, '', true) + L(352, 95, 413, 95, '', true);
      s += R(170, 15, 180, 170, 'g1-pp', 6) + T(260, 38, '약속 문서', 'g1-b');
      s += G(at(null, '1'), R(180, 50, 160, 26, 'g1-a', 5) + T(260, 68, '보낼 것: 주문 정보', 'g1-m'));
      s += G(at(null, '1'), R(180, 84, 160, 26, 'g1-c4', 5) + T(260, 102, '응답 2초, 암호화', 'g1-m'));
      s += R(180, 118, 160, 26, '', 5);
      s += G(at('0-2'), T(260, 136, '주기: (비어 있음)', 'g1-m'));
      s += G(at('3'), T(260, 136, '주기: 매일 1회', 'g1-m'));
      s += XX(318, 124, at('2-2')) + CK(316, 128, at('3'));
      s += G(at('2-3'), P(205, 200, '', 'c4') + P(260, 200, '', 'c4') + P(315, 200, '', 'c4'));
      s += G(at('4'), '<rect x="362" y="150" width="34" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="2"/>' +
        '<path d="M370,150 v-8 a9,9 0 0 1 18,0 v8" stroke="var(--ok)" stroke-width="2.5" fill="none"/>' + T(260, 210, '확정본(베이스라인)', 'g1-b'));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        'A 회사와 B 회사가 데이터를 주고받기로 했습니다. 약속을 적은 문서 = <b>인터페이스 요구사항</b>입니다.',
        '"무엇을 보내나"는 <b>기능적</b>, "2초 안에, 암호화해서"는 <b>비기능적</b> 요구사항입니다.',
        '작성자가 아닌 전문가들이 정해진 절차로 검사합니다 = <b>인스펙션</b>. 주기가 비어 있습니다(완전성 위반).',
        '빠진 내용을 채워 고칩니다 = <b>검토 및 오류 수정</b>.',
        '확정본에 자물쇠를 채웁니다 = <b>베이스라인 설정</b>. 이후 변경은 정식 절차로만 합니다.',
        '정리: 약속 문서 = 요구사항 명세, 전문가 검사 = 인스펙션, 자물쇠 = 베이스라인. 순서는 계획 → 검토·수정 → 베이스라인.'
      ]);
    }
  });

  /* ---------- 4. 인터페이스 송수신 · 명세화 : 담장 너머 vs 우체국 ---------- */
  add('인터페이스 송수신 · 명세화', {
    title: '담장 너머 건네기와 우체국', speed: 2000,
    init: function (stage) {
      var s = begin(240);
      function house(x, label) {
        return '<path d="M' + x + ',90 l45,-35 l45,35 z" fill="var(--c2-soft)" stroke="var(--c2)" stroke-width="2"/>' +
          R(x + 8, 90, 74, 60, 'g1-c2', 4) + T(x + 45, 126, label, 'g1-b');
      }
      s += house(15, 'A 집') + house(415, 'B 집');
      s += G(at('1-5'), PATH('M110,80 Q260,20 410,80', '', true, 'g1-dash'));
      s += G(at('2'), BX(205, 170, 110, 46, '우체국|(EAI·ESB)', 'g1-c4', ''));
      s += G(at('2-5'), L(105, 150, 203, 185, '', true) + L(317, 185, 415, 150, '', true));
      // 직접 편지
      s += G(at('1-5', null, '0,0;0,0;265,0'), R(100, 60, 34, 22, 'g1-a', 3) + '<path d="M100,60 l17,11 l17,-11" class="g1-ln"/>');
      // 간접 편지
      s += G(at('2-5', null, '0,0;0,0;0,0;140,-50'), R(243, 140, 34, 22, 'g1-ok', 3) + '<path d="M243,140 l17,11 l17,-11" class="g1-ln"/>');
      // 전문 구조
      s += G(at('3-3'), R(150, 8, 220, 40, 'g1-pp', 6) + BX(155, 13, 60, 30, '헤더', 'g1-a', '', 'g1-m') +
        BX(220, 13, 90, 30, '데이터', 'g1-ok', '', 'g1-m') + BX(315, 13, 50, 30, '테일', 'g1-c4', '', 'g1-m'));
      // 반송과 로그
      s += G(at('4-4'), R(300, 100, 34, 22, 'g1-bd', 3) + PATH('M300,111 Q220,140 140,120', '', true) +
        BX(15, 170, 110, 46, '오류 로그|1건: 주소 오류', 'g1-bd', '', 'g1-m') + T(245, 150, '반송 → 재전송', 'g1-b'));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        'A 집에서 B 집으로 편지(데이터)를 보내려 합니다.',
        '담장 너머로 바로 건넵니다 = <b>직접 연계</b>(DB Link, API, JDBC). 빠르지만 두 집이 꽉 묶입니다.',
        '우체국을 거쳐 보냅니다 = <b>간접 연계</b>(EAI, ESB, 소켓). 우체국 규칙만 알면 어느 집과도 통합니다.',
        '편지의 모양을 정해 둡니다 = <b>데이터 명세화</b>. 전문 = 헤더(공통부) + 데이터(개별부) + 테일(종료부).',
        '주소가 틀려 반송되면 정해 둔 대로 <b>재전송</b>하고 <b>오류 로그</b>에 적습니다 = 오류 처리방안.',
        '정리: 담장 = 직접 연계, 우체국 = 간접 연계, 편지 양식 = 데이터 명세, 반송 대처 = 오류 처리방안 명세.'
      ]);
    }
  });

  /* ---------- 5. 개발 표준 · 프레임워크 : 교범, 공구함, 밀키트 ---------- */
  add('개발 표준 · 프레임워크', {
    title: '공구함과 밀키트', speed: 2000,
    init: function (stage) {
      var s = begin(240);
      function book(x, y, w, h, label, cls) {
        return R(x, y, w, h, cls, 4) + L(x + 10, y + 4, x + 10, y + h - 4, '') + T(x + w / 2 + 5, y + h / 2 + 5, label, 'g1-m');
      }
      s += G(at('0-1', '0'), book(20, 30, 90, 70, '표준 교범', 'g1-c2'));
      s += G(at('1-1'), L(115, 65, 155, 65, '', true) + book(160, 40, 80, 56, '우리 반판', 'g1-c4') + T(200, 120, '테일러링', 'g1-b'));
      s += G(at('2-5'), P(260, 90, '') + T(260, 150, '나', 'g1-m'));
      // 공구함
      s += G(at('2-5', '2'), R(30, 150, 120, 60, 'g1-c4', 6) + T(90, 185, '공구함', 'g1-b') + T(90, 228, '라이브러리', 'g1-m'));
      s += G(at('2-5', '2'), L(240, 125, 155, 170, '', true) + T(185, 135, '내가 꺼내 씀', 'g1-m'));
      // 밀키트
      s += G(at('3-5', '3,4'), R(360, 130, 140, 80, 'g1-ok', 6) + T(430, 150, '밀키트 순서표', 'g1-b') +
        BX(370, 162, 36, 34, '1', '', '') + BX(412, 162, 36, 34, '2', '', '') + BX(454, 162, 36, 34, '3', '', '') + T(430, 228, '프레임워크', 'g1-m'));
      s += G(at('3-5', '4'), L(358, 150, 282, 110, '', true) + T(340, 100, '순서표가 나를 부름', 'g1-m'));
      s += G(at('4'), T(400, 40, '제어의 역흐름', 'g1-b g1-l') + T(400, 60, '(IoC)', 'g1-m'));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        '요리 학교에는 모든 반이 따르는 <b>표준 교범</b>이 있습니다 = 개발 표준(ISO/IEC 12207 등).',
        '우리 반 사정에 맞게 교범을 다듬어 씁니다 = <b>테일러링</b>.',
        '<b>공구함</b>: 요리 순서는 내가 정하고, 필요할 때 도구를 꺼내 씁니다 = 라이브러리.',
        '<b>밀키트</b>: 순서표가 흐름을 정하고, 나는 정해진 칸에 재료만 넣습니다 = 프레임워크.',
        '흐름의 주인이 나에서 순서표로 바뀌었습니다 = <b>제어의 역흐름(IoC)</b>.',
        '정리: 교범 = 개발 표준, 다듬기 = 테일러링, 공구함 = 라이브러리, 밀키트 = 프레임워크(Spring, 전자정부 표준프레임워크).'
      ]);
    }
  });

  /* ---------- 6. 단위 모듈 구현 · IDE · 협업 도구 : 블록 공방 ---------- */
  add('단위 모듈 구현 · IDE · 협업 도구', {
    title: '블록 공방의 작업대와 게시판', speed: 1900,
    init: function (stage) {
      var s = begin(240);
      var blocks = [['로그인', 'g1-a'], ['검색', 'g1-c2'], ['결제', 'g1-c4']];
      blocks.forEach(function (b, k) {
        s += G(at(null, k === 2 ? '1' : null, k === 2 ? '0,0;-80,60;-80,60;-80,60;-80,60' : null), BX(30 + k * 80, 30, 70, 40, b[0], b[1], ''));
      });
      s += G(at('1'), R(110, 85, 120, 50, 'g1-pp g1-dash', 6) + T(170, 150, '가짜 이웃(스텁·드라이버)', 'g1-m') + CK(200, 100, ''));
      s += G(at('2-4', '2'), R(280, 20, 225, 90, 'g1-c2', 8) + T(392, 40, '작업대 (IDE)', 'g1-b') +
        BX(290, 52, 64, 40, '편집', '', '', 'g1-m') + BX(360, 52, 64, 40, '컴파일', '', '', 'g1-m') + BX(430, 52, 64, 40, '디버깅', '', '', 'g1-m'));
      s += G(at('3-4', '3'), R(280, 130, 225, 100, 'g1-c4', 8) + T(392, 150, '팀 게시판 (협업 도구)', 'g1-b') +
        BX(292, 160, 60, 30, '일정', 'g1-pp', '', 'g1-m') + BX(362, 160, 60, 30, '할 일', 'g1-pp', '', 'g1-m') + BX(432, 160, 60, 30, '대화', 'g1-pp', '', 'g1-m') +
        P(320, 200, '', 'c2') + P(390, 200, '', 'ok') + P(460, 200, '', 'accent'));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        '블록 하나는 한 가지 기능만 합니다 = <b>단위 모듈</b>. 따로 만들고 바꿔 끼울 수 있습니다.',
        '결제 블록만 꺼내 따로 검사합니다. 아직 없는 이웃은 가짜로 대신합니다 = <b>단위 모듈 테스트</b>.',
        '편집·컴파일·디버깅 도구가 한 작업대에 다 있습니다 = <b>IDE</b>(Eclipse, Visual Studio).',
        '팀원들은 게시판에 일정·할 일을 붙이고 대화합니다 = <b>협업 도구</b>(Jira, Slack).',
        '정리: 블록 = 단위 모듈, 따로 검사 = 단위 테스트(xUnit), 작업대 = IDE, 게시판 = 협업 도구.'
      ]);
    }
  });

  /* ---------- 7. 애플리케이션 배포 · 모니터링 도구 : 택배와 계기판 ---------- */
  add('애플리케이션 배포 · 모니터링 도구', {
    title: '포장, 배송, 계기판', speed: 1900,
    init: function (stage) {
      var s = begin(240);
      s += G(at('0-0'), BX(20, 40, 50, 30, '기능1', 'g1-a', '', 'g1-m') + BX(80, 40, 50, 30, '기능2', 'g1-a', '', 'g1-m'));
      s += G(at(null, null, '0,0;0,0;0,0;140,0'), G(at('0-5'),
        R(30, 90, 100, 70, 'g1-c4', 6) + T(80, 118, '설치 상자', 'g1-b') +
        G(at('1-5'), R(30, 132, 100, 18, 'g1-a', 0) + T(80, 146, '봉인', 'g1-m'))) +
        G(at('2-5'), R(10, 165, 140, 40, 'g1-c2', 8) + '<circle cx="40" cy="210" r="11" fill="var(--muted)"/><circle cx="120" cy="210" r="11" fill="var(--muted)"/>' + T(80, 190, '배포 트럭', 'g1-b')));
      s += G(at('3-5'), R(290, 60, 110, 90, 'g1-pp', 8) + T(345, 110, '사용자 PC', 'g1-b'));
      // 계기판
      s += G(at('3-5'), '<path d="M420,190 a45,45 0 0 1 90,0" fill="none" stroke="var(--ok)" stroke-width="8"/>' +
        '<path d="M495,158 a45,45 0 0 1 15,32" fill="none" stroke="var(--bad)" stroke-width="8"/>' +
        '<rect class="g1-needle" x="463" y="152" width="4" height="38" rx="2" fill="var(--ink)"/>' + T(465, 215, '응답 시간', 'g1-m'));
      s += G(at('5'), T(260, 30, '상자 = 패키징 · 봉인 = 암호화 · 트럭 = 배포 · 계기판 = 모니터링', 'g1-m'));
      stage.innerHTML = s + '</svg>';
      var nd = stage.querySelector('.g1-needle');
      return engine(stage, [
        '기능을 확인하고 하나로 묶어 설치 상자를 만듭니다 = <b>패키징</b>.',
        '상자에 봉인을 붙입니다 = 콘텐츠 <b>암호화·보안 처리</b>(배포 도구, DRM).',
        '트럭에 싣습니다. 빌드 → 테스트 → 배포를 자동으로 하면 <b>CI/CD</b>입니다.',
        '사용자 PC에 도착! 이제 계기판으로 응답 시간·부하를 지켜봅니다 = <b>모니터링(APM)</b>.',
        '바늘이 빨간 구간에 들어갔습니다. 느려진 곳을 찾아 고칩니다(Jennifer, Scouter).',
        '정리: 상자 = 패키징, 봉인 = 암호화, 트럭 = <b>배포 도구</b>, 계기판 = <b>모니터링 도구</b>.'
      ], function (i) { nd.style.transform = 'rotate(' + (i === 4 ? 70 : i >= 3 ? -30 : -80) + 'deg)'; });
    }
  });

  /* ---------- 8. 제품 SW 매뉴얼 작성 : 가구 조립 설명서 ---------- */
  add('제품 SW 매뉴얼 작성', {
    title: '책장 조립 설명서', speed: 1900,
    init: function (stage) {
      var s = begin(240);
      s += R(20, 60, 90, 110, 'g1-c4', 6) + T(65, 120, '책장 상자', 'g1-b');
      s += G(at('1-5', '1'), R(130, 20, 370, 60, 'g1-pp', 6) + T(150, 40, '설치', 'g1-b', 'start') +
        BX(200, 32, 80, 40, '1 판 세우기', 'g1-a', '', 'g1-m') + BX(295, 32, 80, 40, '2 나사 조이기', 'g1-a', '', 'g1-m') + BX(390, 32, 100, 40, '3 설치 후 확인', 'g1-ok', '', 'g1-m'));
      s += G(at('2-5', '2'), R(130, 90, 370, 50, 'g1-pp', 6) + T(150, 110, '문제', 'g1-b', 'start') +
        BX(200, 98, 130, 34, '분해(Uninstall)', 'g1-bd', '', 'g1-m') + BX(340, 98, 150, 34, '나사가 남으면? FAQ', 'g1-c4', '', 'g1-m'));
      s += G(at('3-5', '3'), R(130, 150, 370, 50, 'g1-pp', 6) + T(150, 170, '사용', 'g1-b', 'start') +
        BX(200, 158, 130, 34, '선반 높이 바꾸기', 'g1-c2', '', 'g1-m') + BX(340, 158, 150, 34, '제품 번호 v1.2', 'g1-c2', '', 'g1-m'));
      s += G(at('4-5'), P(65, 190, '', 'ok') + CK(85, 200, ''));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        '새 책장을 샀습니다. 상자 안 설명서 = <b>제품 소프트웨어 매뉴얼</b>입니다.',
        '조립 순서를 그림과 함께 1 → 2 → 3 단계로, 끝나면 확인까지 = <b>설치 매뉴얼</b>.',
        '분해하는 법과 "나사가 남으면?" 같은 문제 대처 = <b>Uninstall·이상 Case·FAQ</b>.',
        '쓰는 법, 주의사항, 제품 번호 = <b>사용자 매뉴얼</b>(버전·빌드 번호 같은 관리 정보 포함).',
        '설명서는 만든 사람이 아니라 <b>처음 보는 사용자</b> 눈높이로 씁니다.',
        '정리: 조립 순서 = 설치 매뉴얼, 분해·문제 대처 = Uninstall·FAQ, 사용법·제품 번호 = 사용자 매뉴얼.'
      ]);
    }
  });

  /* ---------- 9. 버전 관리 방식 · 빌드 도구 : 바구니, 내 금고, 은행 ---------- */
  add('버전 관리 방식 · 빌드 도구', {
    title: '바구니, 내 금고, 공동 금고', speed: 1900,
    init: function (stage) {
      var s = begin(240), xs = [15, 140, 265, 390], nm = ['책상|(작업 폴더)', '바구니|(스테이징)', '내 금고|(로컬 저장소)', '공동 금고|(원격 저장소)'],
        cl = ['g1-pp', 'g1-c4', 'g1-a', 'g1-ok'];
      xs.forEach(function (x, k) {
        s += G(at(null, String(k)), BX(x, 110, 115, 60, nm[k], cl[k], ''));
        if (k < 3) s += L(x + 117, 140, x + 123, 140, '', true);
      });
      s += G(at('1-5'), T(135, 100, 'add', 'g1-b'));
      s += G(at('2-5'), T(260, 100, 'commit', 'g1-b'));
      s += G(at('3-5'), T(385, 100, 'push', 'g1-b'));
      s += G(at(null, null, '0,0;125,0;250,0;375,0'), R(55, 60, 34, 42, 'g1-pp', 3) + L(62, 72, 82, 72, '') + L(62, 82, 82, 82, '') + T(72, 55, '문서', 'g1-m'));
      s += G(at('3-5'), P(480, 190, '', 'accent') + T(445, 236, '팀원이 pull', 'g1-m'));
      s += G(at('4-5'), T(215, 205, '공동 금고 하나만 = CVS·SVN / 각자 금고 + 공동 금고 = Git', 'g1-m'));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        '내 책상 위에서 문서를 고칩니다 = <b>작업 폴더</b>.',
        '<b>add</b>: 보낼 문서를 바구니에 담습니다 = 스테이징 영역.',
        '<b>commit</b>: 바구니를 내 금고에 넣고 기록합니다 = 로컬 저장소. 아직 팀원은 모릅니다.',
        '<b>push</b>: 공동 금고에 올립니다 = 원격 저장소. 이제 팀원이 pull로 받습니다.',
        '공동 금고 하나만 쓰면 클라이언트/서버(CVS·SVN), 각자 금고까지 있으면 <b>분산 저장소</b>(Git)입니다.',
        '정리: 바구니 = 스테이징(add), 내 금고 = 로컬(commit), 공동 금고 = 원격(push).'
      ]);
    }
  });

  /* ---------- 10. 테스트 시나리오 · 지식 체계 : 놀이공원 코스 ---------- */
  add('테스트 시나리오 · 지식 체계', {
    title: '놀이공원 한 바퀴 코스', speed: 1900,
    init: function (stage) {
      var s = begin(240), rides = [[60, '매표소'], [190, '회전목마'], [320, '관람차'], [450, '출구']];
      s += G(at('1-5'), PATH('M60,100 L450,100', '', false, 'g1-dash'));
      rides.forEach(function (r, k) {
        s += G(at(null, k === 1 ? '0' : null), '<circle cx="' + r[0] + '" cy="100" r="30" class="g1-box g1-c2"/>' + T(r[0], 105, r[1], 'g1-m'));
      });
      s += G(at('0-0'), T(190, 160, '기구 하나 = 케이스 하나', 'g1-b'));
      s += G(at('1-2', null, '0,0;0,0;260,0'), P(60, 140, '', 'accent'));
      s += G(at('1-2'), T(260, 40, '코스 = 시나리오', 'g1-b g1-l'));
      s += G(at('3-3'), P(290, 150, '', 'c4') + P(315, 150, '', 'c4') + P(340, 150, '', 'c4') + P(365, 150, '', 'c4') + T(320, 40, '한꺼번에 몰림 = 강도', 'g1-b'));
      s += G(at('4-4'), XX(313, 50, '') + T(320, 160, '정전 후 다시 돌아가나? = 회복', 'g1-b') + T(320, 180, '옛 기구와 같은 손님으로 비교 = 병행', 'g1-m'));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        '회전목마 한 번 타 보기 = <b>테스트 케이스</b> 하나(입력 → 기대 결과).',
        '여러 기구를 동선 순서대로 묶은 코스 = <b>테스트 시나리오</b>.',
        '손님이 코스를 끝까지 돌았습니다. 시나리오는 업무 흐름이 끝까지 정상인지 봅니다.',
        '손님이 한꺼번에 몰려도 버틸까? = <b>강도(Stress) 테스트</b>.',
        '정전 뒤 다시 잘 돌아가나 = <b>회복 테스트</b>, 옛 기구와 같은 손님으로 비교 = <b>병행 테스트</b>.',
        '정리: 기구 = 테스트 케이스, 코스 = 테스트 시나리오, 몰림 = 강도, 정전 복구 = 회복, 비교 = 병행.'
      ]);
    }
  });

  /* ---------- 11. 결함 관리 · 테스트 자동화 : 병원 접수 ---------- */
  add('결함 관리 · 테스트 자동화', {
    title: '버그 환자의 병원 동선', speed: 1800,
    init: function (stage) {
      var s = begin(240), st = [['접수', 'Open'], ['진찰', 'Reviewed'], ['배정', 'Assigned'], ['치료', 'Resolved'], ['퇴원', 'Closed']];
      st.forEach(function (x, k) {
        s += G(at(null, String(k)), BX(10 + k * 102, 50, 90, 50, x[0] + '|' + x[1], k === 4 ? 'g1-ok' : 'g1-c2', '', 'g1-m'));
        if (k < 4) s += L(101 + k * 102, 75, 111 + k * 102, 75, '', true);
      });
      s += G(at(null, null, '0,0;102,0;204,0;306,0;408,0;408,0;408,0'),
        '<circle cx="55" cy="125" r="12" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>' + T(55, 130, '버그', 'g1-m'));
      s += G(at('1-6'), T(440, 155, '심각도 ≠ 우선순위', 'g1-m'));
      s += G(at('5-6', '5'), BX(60, 175, 150, 44, '보류(Deferred)|나중에 고침', 'g1-c4', '', 'g1-m') + PATH('M157,100 Q150,140 135,173', '', true));
      s += G(at('5-6', '5'), BX(230, 175, 150, 44, '해제(Clarified)|병이 아님', 'g1-pp', '', 'g1-m') + PATH('M165,100 Q250,130 300,173', '', true));
      s += G(at('6'), BX(395, 175, 115, 44, '접수 장부|Mantis·Redmine', 'g1-a', '', 'g1-m'));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        '버그를 환자라고 생각해 봅시다. 먼저 <b>접수(Open)</b>합니다.',
        '진찰로 상태를 봅니다 = <b>검토(Reviewed)</b>. 얼마나 심한가(심각도)와 얼마나 급한가(우선순위)를 따로 정합니다.',
        '담당 의사를 정합니다 = <b>할당(Assigned)</b>.',
        '치료합니다 = <b>수정(Resolved)</b>. 다시 검사해 확인합니다.',
        '다 나았으면 퇴원 = <b>종료(Closed)</b>.',
        '다른 길: 급하지 않아 미룸 = <b>보류(Deferred)</b>, 진찰해 보니 병이 아님 = <b>해제(Clarified)</b>.',
        '이 동선을 기록하는 접수 장부 = <b>결함 관리 도구</b>(Mantis, Trac, Redmine, Jira).'
      ]);
    }
  });

  /* ---------- 12. 소스코드 품질 분석 · 최적화 : 자동차 점검 ---------- */
  add('소스코드 품질 분석 · 최적화', {
    title: '세워서 보기, 달려서 보기', speed: 2000,
    init: function (stage) {
      var s = begin(240);
      var car = R(40, 70, 130, 40, 'g1-c2', 10) + R(70, 50, 70, 26, 'g1-c2', 8) +
        '<circle cx="70" cy="114" r="12" fill="var(--muted)"/><circle cx="140" cy="114" r="12" fill="var(--muted)"/>';
      s += G(at(null, null, '0,0;0,0;200,0;200,0;200,0;200,0'), car +
        G(at('2-2'), '<circle cx="45" cy="135" r="4" fill="var(--bad)"/><circle cx="25" cy="138" r="4" fill="var(--bad)"/>' + T(35, 160, '기름 샘!', 'g1-b')));
      s += G(at('1-1'), '<circle cx="190" cy="70" r="22" fill="none" stroke="var(--accent)" stroke-width="3"/>' + L(206, 86, 226, 106, '') +
        T(300, 60, '세워 둔 채 훑어보기', 'g1-b') + T(300, 80, '= 정적 분석', 'g1-m'));
      s += G(at('2-2'), T(140, 40, '달려 보며 확인 = 동적 분석', 'g1-b'));
      s += G(at('3-3'), P(250, 170, '', 'c4') + P(300, 170, '', 'c4') + P(350, 170, '', 'c4') + T(300, 228, '정해진 순서로 함께 점검 = 인스펙션', 'g1-m'));
      s += G(at('4-5'), PATH('M60,170 C90,140 110,220 140,170 S190,150 200,200', '', false) + T(130, 228, '엉킨 배선', 'g1-m'));
      s += G(at('4-5'), L(380, 160, 500, 160, '') + L(380, 180, 500, 180, '') + L(380, 200, 500, 200, '') + T(440, 228, '역할별로 정리', 'g1-m') + L(220, 185, 370, 185, '', true));
      s += G(at('5'), T(260, 20, '훑어보기 = 정적 · 달리기 = 동적 · 배선 정리 = 코드 최적화', 'g1-m'));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        '차(프로그램)를 점검하는 방법이 두 가지 있습니다.',
        '세워 둔 채 볼트·배선을 훑어봅니다 = <b>정적 분석</b>(실행 없이: PMD, Cppcheck, Checkstyle).',
        '실제로 달려 보며 기름이 새는지 봅니다 = <b>동적 분석</b>(실행하며: Valgrind, Avalanche).',
        '정비사 여럿이 정해진 순서로 함께 점검합니다 = <b>코드 인스펙션</b>.',
        '엉킨 배선을 역할별로 묶고 중복을 뺍니다 = <b>코드 최적화</b>(한 클래스 한 역할, 느슨한 결합).',
        '정리: 훑어보기 = 정적 분석, 달려 보기 = 동적 분석, 배선 정리 = 코드 최적화.'
      ]);
    }
  });

  /* ---------- 13. 인터페이스 기능 · 데이터 표준 확인 : 코드 짝 맞추기와 지문 ---------- */
  add('인터페이스 기능 · 데이터 표준 확인', {
    title: '말 맞추기와 서류 지문', speed: 2000,
    init: function (stage) {
      var s = begin(240);
      s += BX(15, 20, 120, 50, '송신 회사', 'g1-c2', '') + BX(385, 20, 120, 50, '수신 회사', 'g1-c2', '');
      s += G(at('1-5'), BX(40, 90, 70, 30, '남', 'g1-a', '') + BX(40, 130, 70, 30, '여', 'g1-a', '') +
        BX(410, 90, 70, 30, 'M', 'g1-ok', '') + BX(410, 130, 70, 30, 'F', 'g1-ok', ''));
      s += G(at('1-1'), T(260, 130, '서로 못 알아들음', 'g1-b'));
      s += G(at('2-5', '2'), L(112, 105, 408, 105, '', true) + L(112, 145, 408, 145, '', true) + T(260, 95, '데이터 표준·매핑', 'g1-b'));
      s += G(at('3-3'), BX(200, 175, 120, 50, '공용 우편함|(송수신 테이블)', 'g1-c4', '', 'g1-m') + T(260, 165, 'JSON 편지 또는 우편함', 'g1-m'));
      s += G(at('4-5'), '<circle cx="230" cy="200" r="16" fill="none" stroke="var(--accent)" stroke-width="2"/><circle cx="230" cy="200" r="9" fill="none" stroke="var(--accent)" stroke-width="2"/>' +
        '<circle cx="290" cy="200" r="16" fill="none" stroke="var(--accent)" stroke-width="2"/><circle cx="290" cy="200" r="9" fill="none" stroke="var(--accent)" stroke-width="2"/>' +
        T(260, 232, '보낼 때 지문 = 받을 때 지문?', 'g1-m') + CK(252, 190, ''));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        '송신 회사와 수신 회사가 회원 정보를 주고받습니다. 기능이 설계서대로인지 확인합니다.',
        '송신은 성별을 "남/여", 수신은 "M/F"로 씁니다. 그대로 보내면 못 알아듣습니다.',
        '항목 이름·길이·코드를 맞추고 짝을 정합니다(남↔M, 여↔F) = <b>데이터 표준 확인·매핑</b>.',
        '주고받는 길은 둘: 바로 건네는 <b>데이터 통신</b>(JSON·XML), 공용 우편함에 넣는 <b>인터페이스 엔티티</b>(송수신 테이블).',
        '서류의 지문(해시)을 적어 두고 나중에 비교해 바뀌었는지 봅니다 = <b>무결성 검사</b>(Tripwire).',
        '정리: 코드 짝 맞추기 = 데이터 표준 확인, 우편함 = 인터페이스 엔티티, 지문 비교 = 인터페이스 보안(무결성).'
      ]);
    }
  });

  /* ---------- 14. 연계 테스트 · 인터페이스 명세서 : 수도관 ---------- */
  add('연계 테스트 · 인터페이스 명세서', {
    title: '물탱크 세 곳을 잇는 수도관', speed: 1900,
    init: function (stage) {
      var s = begin(240);
      s += BX(15, 50, 100, 80, '송신|물탱크', 'g1-c2', '') + BX(210, 50, 100, 80, '중계|펌프장', 'g1-c4', '') + BX(405, 50, 100, 80, '수신|물탱크', 'g1-c2', '');
      s += '<rect x="115" y="84" width="95" height="12" fill="var(--line)"/><rect x="310" y="84" width="95" height="12" fill="var(--line)"/>';
      s += G(at('1-1'), CK(55, 20, '') + CK(445, 20, '') + T(260, 30, '탱크마다 꼭지만 따로', 'g1-b'));
      var mv = ['0,0;0,0;390,0', '0,0;0,0;390,0', '0,0;0,0;390,0', '0,0;0,0;390,0', '0,0;0,0;390,0;250,35;250,35;250,35'];
      for (var k = 0; k < 5; k++) {
        s += G(at(null, k === 4 ? '3,4' : null, mv[k]), '<circle cx="' + (30 + k * 17) + '" cy="150" r="7" class="g1-box g1-a g1-red"/>');
      }
      s += G(at('2-5'), T(65, 180, '5방울 보냄', 'g1-m'));
      s += G(at('3-5'), T(455, 180, '4방울 도착', 'g1-b') + XX(341, 100, '') + T(360, 128, '중간에 샘', 'g1-m'));
      s += G(at('4-5'), R(150, 200, 220, 36, 'g1-pp', 6) + T(260, 223, '배관 도면 = 인터페이스 명세서', 'g1-m'));
      stage.innerHTML = s + '</svg>';
      return engine(stage, [
        '송신 물탱크 → 중계 펌프장 → 수신 물탱크로 물(데이터)이 흐릅니다.',
        '먼저 탱크마다 꼭지만 따로 틀어 봅니다 = <b>송·수신 단위 테스트</b>.',
        '전 구간에 물을 흘립니다 = <b>연계 테스트</b>. 5방울을 보냈으면 5방울이 와야 합니다.',
        '세어 보니 4방울! 결과 검증에서 <b>송신 건수 ≠ 수신 건수</b>를 찾았습니다.',
        '배관 도면(관 이름, 연결 지점, 흐름 주기)으로 새는 곳을 찾습니다 = <b>인터페이스 명세서</b>.',
        '정리: 케이스 작성 → 환경 구축 → 수행 → 결과 검증. 물방울 수 = 송수신 건수, 도면 = 명세서.'
      ]);
    }
  });
})();
