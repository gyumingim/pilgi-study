// 계정 + 진도 동기화. 서버(배포판 worker.js 비밀 링크, 또는 로컬 server.js)가 있을 때만 보인다.
// 진도 = localStorage 의 pilgi-* 키 (차시 방문, 쪽지시험 점수, 오답, CBT 기록·설정, 학습 계획, 누적 정답률, 복습) + hideK
// 기기마다 따로인 키(마지막 차시·화면 접기·CBT 진행 중)는 빼고, 병합 규칙은 sync-merge.js (서버와 같은 규칙)
//  - 기록이 쌓이는 키: 항목별로 합침 (옛 상태의 기기가 덮어써도 잃지 않음)
//  - 설정 키: 키마다 더 늦게 바뀐 값이 이김
//  - 첫 서버 응답을 적용하기 전(페이지를 열 때 저절로 생기는 쓰기)에는 시각을 붙이지 않는다 → 서버의 새 값을 이기지 않음
//  - 값이 그대로인 쓰기는 무시, 보낼 때는 바뀐 키만
(function () {
  var M = window.PilgiMerge;
  var user = null, mode = '', timer = null, applying = false, ready = false, acted = false, statusEl, btn;
  var origSet = Storage.prototype.setItem, origRemove = Storage.prototype.removeItem, origGet = Storage.prototype.getItem;
  // 기기 기록 (동기화 안 함): 키마다 마지막으로 바뀐 시각 / 아직 서버에 안 보낸 키 / 첫 응답 전 쓰기
  var TKEY = 'syncTimes', DKEY = 'syncDirty', PKEY = 'syncPend';
  function rd(k) { try { return JSON.parse(origGet.call(localStorage, k) || '{}') || {}; } catch (e) { return {}; } }
  function wr(k, v) { try { origSet.call(localStorage, k, JSON.stringify(v)); } catch (e) {} }
  function getTimes() { return rd(TKEY); }
  // 기기 시계가 틀려도 순서가 맞게: 서버가 알려 준 시각(now)과의 차이를 기억해 모든 기록 시각에 더한다
  var offset = 0; try { offset = +origGet.call(localStorage, 'syncOffset') || 0; } catch (e) {}
  function now() { return Date.now() + offset; }
  function setOffset(srv, sentAt) {
    if (!srv || !(+srv.now > 0)) return;
    var mid = (sentAt + Date.now()) / 2, o = Math.round(+srv.now - mid);
    if (Math.abs(o) < 2000) o = 0;   // 2초 안쪽은 전송 지연과 구별 못 함
    offset = o; try { origSet.call(localStorage, 'syncOffset', String(o)); } catch (e) {}
  }
  function syncable(k) { return M ? M.syncable(k) : /^(pilgi-|hideK$)/.test(k); }
  function localKeys() { var out = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (syncable(k)) out.push(k); } } catch (e) {} return out; }
  // 사용자가 화면을 한 번이라도 만졌는지: 그 전의 쓰기는 '페이지를 열 때 저절로 생긴 것'으로 본다
  ['pointerdown', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { acted = true; }, { capture: true, passive: true }); });

  function changed(k, old, v) {
    if (old === v) return;                       // 값이 그대로면 동기화할 것 없음
    var tn = now();
    if (!ready) {                                // 첫 서버 응답 전: 시각을 붙이지 않고 적어만 둔다
      var P = rd(PKEY); P[k] = acted ? tn : (+P[k] || 0); wr(PKEY, P);
      return;
    }
    var t = getTimes(); t[k] = tn; wr(TKEY, t);
    var D = rd(DKEY); D[k] = 1; wr(DKEY, D);
    if (user) schedule();
  }
  Storage.prototype.setItem = function (k, v) {
    var hook = this === localStorage && !applying && syncable(k), old = hook ? origGet.call(this, k) : null;
    origSet.call(this, k, v);
    if (hook) changed(k, old, String(v));
  };
  Storage.prototype.removeItem = function (k) {
    var hook = this === localStorage && !applying && syncable(k), old = hook ? origGet.call(this, k) : null;
    origRemove.call(this, k);
    if (hook) changed(k, old, null);
  };

  // 서버 응답(전체 { keys, times })을 이 기기와 맞춘다. 화면에 보이는 값이 바뀌었으면 true
  function reconcile(srv) {
    if (!srv || typeof srv !== 'object') return false;
    var sk = srv.keys || {}, stm = srv.times || {}, t = getTimes(), D = rd(DKEY), P = rd(PKEY), ui = false, all = {};
    Object.keys(sk).concat(localKeys(), Object.keys(P), Object.keys(D)).forEach(function (k) { all[k] = 1; });
    applying = true;
    try {
      Object.keys(all).forEach(function (k) {
        if (!syncable(k)) { delete D[k]; return; }
        var lv = origGet.call(localStorage, k), has = Object.prototype.hasOwnProperty.call(sk, k), sv = has ? sk[k] : null, st = +stm[k] || 0;
        var lt = Math.max(+t[k] || 0, +P[k] || 0);
        if (M && M.mergeable(k)) {
          var m = M.mergeKey(k, lv, sv);
          if (m != null && m !== lv) { if (m !== M.mergeKey(k, lv, lv)) ui = true; origSet.call(localStorage, k, m); }   // 모양(키 순서)만 다르면 화면은 그대로
          if (m != null && m !== sv) D[k] = 1; else delete D[k];
          t[k] = Math.max(lt, st);
        } else if (has && (st > lt || (st === 0 && lt === 0))) {   // 다른 기기에서 더 늦게 바꿈(또는 둘 다 시각 모름) → 서버 값
          if (sv !== lv) { if (sv == null) origRemove.call(localStorage, k); else origSet.call(localStorage, k, sv); ui = true; }
          t[k] = st; delete D[k];
        } else if (lv !== sv && !(lv == null && !has)) {   // 이 기기 값이 더 새것 (또는 서버에 없음)
          t[k] = Math.max(lt || now(), st); D[k] = 1;
        } else { t[k] = Math.max(+t[k] || 0, st); delete D[k]; }
      });
    } catch (e) {}
    applying = false;
    wr(TKEY, t); wr(DKEY, D); try { origRemove.call(localStorage, PKEY); } catch (e) {}
    ready = true;
    return ui;
  }
  function body(keys) {
    var t = getTimes(), b = { keys: {}, times: {} };
    keys.forEach(function (k) { b.keys[k] = origGet.call(localStorage, k); b.times[k] = +t[k] || now(); });
    return b;
  }
  // 바뀐 키만 보낸다. 닫을 때(keepalive)는 64 KB 한도 → 작은 것부터 들어가는 만큼만 (나머지는 다음에 열 때)
  function push(keepalive) {
    if (!user || !ready) return Promise.resolve();
    var ks = Object.keys(rd(DKEY)).filter(syncable);
    if (!ks.length) return Promise.resolve();
    var b = body(ks), s = JSON.stringify(b);
    if (keepalive && utf8Len(s) > 60000) {
      var sz = ks.map(function (k) { return [k, utf8Len(JSON.stringify(b.keys[k])) + k.length + 40]; }).sort(function (x, y) { return x[1] - y[1]; });
      var pick = [], tot = 30; sz.forEach(function (x) { if (tot + x[1] < 60000) { pick.push(x[0]); tot += x[1]; } });
      if (!pick.length) return Promise.resolve();
      s = JSON.stringify(body(pick));
    }
    setStatus('저장 중…');
    var sentAt = Date.now();
    return fetch('/api/progress', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: s, keepalive: !!keepalive, credentials: 'same-origin' })
      .then(function (r) {
        if (!r.ok) throw r; var d = new Date(); setStatus('저장됨 ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2));
        if (!keepalive) return r.json().then(function (j) { setOffset(j, sentAt); return reconcile(j); }).then(function () { if (Object.keys(rd(DKEY)).length) schedule(); }).catch(function () {});
      })
      .catch(function () { if (!keepalive) { setStatus('저장 실패 · 다시 시도 중'); schedule(20000); } });
  }
  function utf8Len(s) { try { return new Blob([s]).size; } catch (e) { return s.length * 3; } }
  // 배포판(KV)은 하루 쓰기 횟수 제한이 있어 조금 모아서 보낸다
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(function () { timer = null; push(); }, ms || (mode === 'key' ? 4000 : 1500)); }
  // 같은 변화로 새로고침이 되풀이되지 않게 (10초 안에 두 번은 안 함)
  function reloadOnce() {
    var last = 0; try { last = +sessionStorage.getItem('syncReload') || 0; } catch (e) {}
    if (Date.now() - last < 10000) return;
    try { sessionStorage.setItem('syncReload', String(Date.now())); } catch (e) {}
    location.reload();
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden' && user && ready && Object.keys(rd(DKEY)).length) { clearTimeout(timer); timer = null; push(true); }
    // 다른 기기에서 풀고 돌아오면 최신 진도를 받아 온다 (시험 중이 아니면 화면을 새로 그림)
    if (document.visibilityState === 'visible' && user) {
      var sentAt = Date.now();
      api('/api/progress').then(function (srv) {
        setOffset(srv, sentAt);
        var ch = reconcile(srv);
        if (Object.keys(rd(DKEY)).length) schedule();
        if (ch && !document.body.classList.contains('cbt-on')) reloadOnce();
      }).catch(function () {});
    }
  });

  function api(p, method, data) {
    return fetch(p, { method: method || 'GET', headers: data ? { 'Content-Type': 'application/json' } : {}, body: data ? JSON.stringify(data) : undefined, credentials: 'same-origin' })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || '오류'); return j; }); });
  }
  function syncAfterLogin(reload) {
    var sentAt = Date.now();
    return api('/api/progress').then(function (srv) {
      setOffset(srv, sentAt);
      var ch = reconcile(srv);
      return push().then(function () { if (ch && reload) reloadOnce(); });
    });
  }
  window.PilgiSync = { now: now, reconcile: reconcile, push: push, state: function () { return { ready: ready, user: user, mode: mode, dirty: Object.keys(rd(DKEY)) }; } };

  /* ---------- 화면 ---------- */
  function setStatus(t) { if (statusEl) statusEl.textContent = t; }
  function renderBtn() {
    btn.textContent = user ? user : '로그인';
    btn.setAttribute('aria-label', user ? '계정: ' + user : '로그인');
    statusEl.hidden = !user;
  }
  function openDialog() {
    var ov = document.createElement('div');
    ov.className = 'acct-ov';
    ov.innerHTML = user
      ? (mode === 'key'
        ? '<div class="acct-box" role="dialog" aria-modal="true" aria-label="동기화"><h3>모든 기기 동기화 켜짐</h3><p>비밀 링크를 연 기기끼리 진도·푼 문제·쪽지시험 점수·오답 노트·CBT 기록·학습 계획이 자동으로 공유됩니다. 다른 기기에서 풀고 이 화면으로 돌아오면 최신으로 바뀝니다.</p>' +
          '<p class="acct-st">' + (statusEl.textContent || '') + '</p><div class="acct-btns"><button type="button" class="primary" data-a="sync">지금 저장</button><button type="button" data-a="close">닫기</button></div></div>'
        : '<div class="acct-box" role="dialog" aria-modal="true" aria-label="계정"><h3>' + user + '</h3><p>진도·쪽지시험 점수·오답 노트·CBT 기록·학습 계획이 이 계정에 저장됩니다. 다른 브라우저에서 같은 아이디로 로그인하면 이어서 볼 수 있습니다.</p>' +
          '<p class="acct-st">' + (statusEl.textContent || '') + '</p><div class="acct-btns"><button type="button" class="primary" data-a="sync">지금 저장</button><button type="button" data-a="out">로그아웃</button><button type="button" data-a="close">닫기</button></div></div>')
      : '<form class="acct-box" role="dialog" aria-modal="true" aria-label="로그인"><h3>로그인</h3><p>로그인하면 어디까지 했는지가 서버(이 컴퓨터의 JSON 파일)에 저장됩니다.</p>' +
        '<label for="acct-id">아이디</label><input id="acct-id" autocomplete="username" required minlength="2" maxlength="20">' +
        '<label for="acct-pw">비밀번호</label><input id="acct-pw" type="password" autocomplete="current-password" required minlength="4">' +
        '<p class="acct-err" aria-live="polite"></p><div class="acct-btns"><button type="submit" class="primary" data-a="login">로그인</button><button type="button" data-a="reg">회원가입</button><button type="button" data-a="close">닫기</button></div></form>';
    document.body.appendChild(ov);
    var box = ov.querySelector('.acct-box'), err = ov.querySelector('.acct-err');
    function close() { ov.remove(); btn.focus(); }
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    function go(kind) {
      var id = ov.querySelector('#acct-id').value.trim(), pw = ov.querySelector('#acct-pw').value;
      err.textContent = '';
      api(kind === 'reg' ? '/api/register' : '/api/login', 'POST', { id: id, password: pw })
        .then(function (r) { user = r.user; renderBtn(); close(); return syncAfterLogin(true); })
        .catch(function (e) { err.textContent = e.message; });
    }
    box.addEventListener('submit', function (e) { e.preventDefault(); go('login'); });
    box.addEventListener('click', function (e) {
      var a = e.target.closest('button') && e.target.closest('button').dataset.a;
      if (a === 'close') close();
      if (a === 'reg') { if (box.reportValidity && !box.reportValidity()) return; go('reg'); }
      if (a === 'sync') { push(); close(); }
      if (a === 'out') { clearTimeout(timer); push().then(function () { return api('/api/logout', 'POST'); }).then(function () { user = null; renderBtn(); close(); }); }
    });
    var f = ov.querySelector('input, .primary'); if (f) f.focus();
  }

  // 서버가 있을 때만 계정 버튼을 붙인다
  fetch('/api/me', { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
    var tools = document.querySelector('nav.bar .tools'); if (!tools) return;
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'acct-btn';
    statusEl = document.createElement('span'); statusEl.className = 'acct-status'; statusEl.hidden = true;
    tools.appendChild(btn); tools.appendChild(statusEl);
    btn.addEventListener('click', openDialog);
    user = j.user; mode = j.mode || ''; renderBtn();
    if (mode === 'key') btn.textContent = '동기화 켜짐';
    if (user) syncAfterLogin(true).catch(function () { setStatus('불러오기 실패'); });
  }).catch(function () { /* 공개 링크 등 서버 없음: 브라우저 저장만 사용 */ });
})();
