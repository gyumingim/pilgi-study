// 화면 편의: '정리만 보기'(그림·애니메이션 접기) 토글, 폰에서 아래로 스크롤하면 위쪽 막대 접기
(function () {
  var KEY = 'pilgi-summary';
  var tools = document.querySelector('nav.bar .tools');
  if (tools) {
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'sumBtn';
    function set(on) {
      document.body.classList.toggle('summary', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? '그림 보기' : '정리만 보기';
      b.title = on ? '그림·애니메이션을 다시 보여 줍니다' : '아는 차시는 그림·애니메이션을 접고 정리와 쪽지시험만 봅니다';
      try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
    }
    b.addEventListener('click', function () { set(!document.body.classList.contains('summary')); });
    var hide = document.getElementById('hideBtn');
    tools.insertBefore(b, hide ? hide.nextSibling : null);
    var init = false; try { init = localStorage.getItem(KEY) === '1'; } catch (e) {}
    set(init);
  }
  // 폰: 아래로 내리면 검색·버튼 줄을 접고, 위로 올리면 다시 보여 준다
  // 깜빡임 방지: 접고 펼 때 머리 높이가 바뀌어 스크롤 위치가 저절로 튀는데, 그걸 사용자 스크롤로 보고
  // 다시 펴고 접기를 반복하던 문제 → 바꾼 직후 잠깐은 무시하고, 방향이 확실히(40px 이상) 바뀔 때만 바꾼다
  var lastY = window.scrollY, anchorY = lastY, dir = 0, lockUntil = 0;
  window.addEventListener('scroll', function () {
    if (window.innerWidth > 600) return;
    var y = window.scrollY, now = Date.now(), min = document.body.classList.contains('navmin');
    if (now < lockUntil) { lastY = anchorY = y; return; }
    var d = y > lastY ? 1 : y < lastY ? -1 : 0;
    if (d && d !== dir) { dir = d; anchorY = lastY; }  // 방향이 바뀐 지점부터 잰다
    var want = y < 120 ? false : (y - anchorY > 40 ? true : (anchorY - y > 40 ? false : min));
    if (want !== min) { document.body.classList.toggle('navmin', want); lockUntil = now + 350; anchorY = y; }
    lastY = y;
  }, { passive: true });
})();

// 차시 '완료' 체크박스: 체크하면 왼쪽 차시 목록 이름에 줄을 긋고, 학습 계획에서도 완료로 친다 (pilgi-done = {차시 제목: 체크한 시각(+) / 끈 시각(−)})
(function () {
  // 값: 체크한 시각(+), 체크를 끈 시각(−) — 기기끼리 합칠 때 끈 것이 되살아나지 않게 (progress.js)
  var PD = window.PilgiData;
  function on_(t) { return PD.doneAt(t) > 0; }
  function strike() {
    document.querySelectorAll('.toc button[data-id]').forEach(function (b) {
      var c = document.getElementById(b.dataset.id);
      b.classList.toggle('manual-done', !!(c && on_(c.dataset.title)));
    });
  }
  function attach(card) {
    if (!card || card.closest('#s6')) { strike(); return; }
    var box = card.querySelector('.done-box');
    if (!box) {
      box = document.createElement('label');
      box.className = 'done-box';
      box.innerHTML = '<input type="checkbox" id="done-' + card.id + '"><span>이 차시 완료</span><small>체크하면 차시 목록에 줄이 그어집니다</small>';
      box.querySelector('input').addEventListener('change', function () {
        PD.setDone(card.dataset.title, this.checked); strike(); card.classList.toggle('is-done', this.checked);
      });
    }
    var on = on_(card.dataset.title);
    box.querySelector('input').checked = on; card.classList.toggle('is-done', on);
    // 쪽지시험·기출 풀기가 나중에 붙어도 항상 카드 맨 아래에 있게
    card.appendChild(box); strike();
    if (!card._doneObs && window.MutationObserver) {
      card._doneObs = new MutationObserver(function () { if (card.lastElementChild !== box) card.appendChild(box); });
      card._doneObs.observe(card, { childList: true });
    }
  }
  // 완료 규칙(쪽지 80% · 기출 60%)을 채우면 study.js 가 자동으로 체크한다 (자동 체크는 켜기만, 끄지는 않음)
  function mark(title, on) {
    if (!PD.setDone(title, on)) return false;
    strike();
    [].forEach.call(document.querySelectorAll('.card'), function (c) {
      if (c.dataset.title !== title) return;
      c.classList.toggle('is-done', on);
      var i = c.querySelector('.done-box input'); if (i) i.checked = on;
    });
    document.dispatchEvent(new CustomEvent('pilgi-progress'));
    return true;
  }
  window.PilgiDone = { mark: mark, has: on_, strike: strike };
  document.addEventListener('change', function (e) { if (e.target.closest && e.target.closest('.done-box')) document.dispatchEvent(new CustomEvent('pilgi-progress')); });
  document.addEventListener('lesson-shown', function (e) { attach(e.detail); });
  var cur = document.querySelector('section.subj:not([hidden]) .card:not([hidden])');
  if (cur) attach(cur);
})();
