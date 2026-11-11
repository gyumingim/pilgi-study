// 그림 정리: CardVisual[차시 제목] 이 있으면 카드에 그림을 넣고, 원래 글 정리는 "글로 자세히 보기" 안에 접는다.
// 순서: 제목 → 빈출 → 그림 비유·애니메이션 → [그림 정리] → [글로 자세히 보기] → 쪽지시험
(function () {
  var V = window.CardVisual || {}, OPEN = 'pilgi-textopen';
  var open = false; try { open = localStorage.getItem(OPEN) === '1'; } catch (e) {}
  var n = 0;
  [].forEach.call(document.querySelectorAll('section.subj:not(#s6) .card'), function (card) {
    var t = card.dataset.title, html = V[t];
    if (!html) return;
    // 글 정리 접기 (차시 번호줄과 제목만 남기고 나머지 원래 내용 전부)
    var det = document.createElement('details');
    det.className = 'vz-text'; det.open = open;
    det.innerHTML = '<summary>글로 자세히 보기 (표·문장 정리, 시험 직전 확인용)</summary>';
    [].slice.call(card.childNodes).forEach(function (nd) {
      // 제목·번호줄과, 이미 붙은 애니메이션·빈출·쪽지시험은 그대로 둔다 (처음 열린 차시는 이 스크립트보다 먼저 그려짐)
      if (nd.nodeType === 1 && (nd.matches('h3') || nd.classList.contains('lesson-no') || nd.classList.contains('anim') ||
          nd.classList.contains('freq') || nd.classList.contains('quiz'))) return;
      det.appendChild(nd);
    });
    det.addEventListener('toggle', function () { try { localStorage.setItem(OPEN, det.open ? '1' : '0'); } catch (e) {} });
    var wrap = document.createElement('section');
    wrap.className = 'vz-wrap';
    wrap.innerHTML = '<div class="vz-head"><span class="vz-badge">그림 정리</span><b>' + t + ' 한눈에 보기</b></div>' + html;
    card.appendChild(wrap);
    card.appendChild(det);
    n++;
  });
  window.CardVisualCount = n;
})();
