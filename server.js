// 학습 페이지 로컬 서버: 정적 파일 + 계정 + 진도 저장 (JSON 파일, 외부 패키지 없음)
// 실행: node server.js  (기본 http://127.0.0.1:8765, PORT·HOST 환경변수로 변경)
// 데이터: data/users.json (아이디, 솔트, scrypt 해시), data/sessions.json, data/progress/<아이디>.json
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const Merge = require('./sync-merge.js');   // 진도 병합 규칙 (worker.js 와 같음)

const ROOT = __dirname;
const DATA = path.join(ROOT, 'data');
const PROG = path.join(DATA, 'progress');
const PORT = +process.env.PORT || 8765;
const HOST = process.env.HOST || '127.0.0.1';
fs.mkdirSync(PROG, { recursive: true });

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.md': 'text/plain; charset=utf-8' };
// 바깥으로 내보내지 않을 경로 (계정 데이터, 도구, 백업)
const PRIVATE = [/^data\//, /^tools\//, /^\.claude\//, /\.py$/, /^server\.js$/];

function readJSON(f, d) { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } }
function writeJSON(f, v) { const tmp = f + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(v)); fs.renameSync(tmp, f); }
const USERS = path.join(DATA, 'users.json'), SESS = path.join(DATA, 'sessions.json');
let users = readJSON(USERS, {}), sessions = readJSON(SESS, {});
const SESSION_DAYS = 30;

function hash(pw, salt) { return crypto.scryptSync(pw, salt, 64).toString('hex'); }
function send(res, code, obj, headers) {
  res.writeHead(code, Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, headers || {}));
  res.end(JSON.stringify(obj));
}
function body(req) {
  return new Promise((ok, bad) => {
    let n = 0; const chunks = [];
    req.on('data', c => { n += c.length; if (n > 2e6) { bad(new Error('too big')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { ok(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch (e) { bad(e); } });
  });
}
function cookie(req, name) {
  const m = (req.headers.cookie || '').match(new RegExp('(?:^|; )' + name + '=([^;]+)'));
  return m ? decodeURIComponent(m[1]) : null;
}
function who(req) {
  const t = cookie(req, 'pilgi_sid'); const s = t && sessions[t];
  if (!s) return null;
  if (s.exp < Date.now()) { delete sessions[t]; writeJSON(SESS, sessions); return null; }
  return users[s.user] ? s.user : null;
}
function newSession(res, user) {
  const t = crypto.randomBytes(32).toString('hex');
  sessions[t] = { user, exp: Date.now() + SESSION_DAYS * 864e5 };
  writeJSON(SESS, sessions);
  return { 'Set-Cookie': `pilgi_sid=${t}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_DAYS * 86400}` };
}
const progFile = u => path.join(PROG, u + '.json');

async function api(req, res, p) {
  try {
    if (p === '/api/register' && req.method === 'POST') {
      const { id, password } = await body(req);
      if (!/^[a-zA-Z0-9_가-힣]{2,20}$/.test(id || '')) return send(res, 400, { error: '아이디는 2~20자 한글·영문·숫자·_ 만 됩니다.' });
      if (typeof password !== 'string' || password.length < 4) return send(res, 400, { error: '비밀번호는 4자 이상이어야 합니다.' });
      if (users[id]) return send(res, 409, { error: '이미 있는 아이디입니다.' });
      const salt = crypto.randomBytes(16).toString('hex');
      users[id] = { salt, hash: hash(password, salt), created: new Date().toISOString() };
      writeJSON(USERS, users);
      return send(res, 200, { user: id }, newSession(res, id));
    }
    if (p === '/api/login' && req.method === 'POST') {
      const { id, password } = await body(req);
      const u = users[id];
      const ok = u && typeof password === 'string' && crypto.timingSafeEqual(Buffer.from(hash(password, u.salt), 'hex'), Buffer.from(u.hash, 'hex'));
      if (!ok) return send(res, 401, { error: '아이디나 비밀번호가 맞지 않습니다.' });
      return send(res, 200, { user: id }, newSession(res, id));
    }
    if (p === '/api/logout' && req.method === 'POST') {
      const t = cookie(req, 'pilgi_sid'); if (t) { delete sessions[t]; writeJSON(SESS, sessions); }
      return send(res, 200, { ok: true }, { 'Set-Cookie': 'pilgi_sid=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0' });
    }
    if (p === '/api/me') { const u = who(req); return send(res, 200, { user: u }); }
    if (p === '/api/progress') {
      const u = who(req); if (!u) return send(res, 401, { error: '로그인이 필요합니다.' });
      const cur = readJSON(progFile(u), { keys: {}, times: {} });
      if (req.method === 'GET') return send(res, 200, { keys: cur.keys || {}, times: cur.times || {}, now: Date.now() });
      if (req.method === 'PUT') {
        const b = await body(req);
        if (!b || typeof b.keys !== 'object') return send(res, 400, { error: '형식이 맞지 않습니다.' });
        // 키마다 합치기: 쌓이는 기록은 항목별 병합, 설정은 더 늦게 바뀐 값 (예전 파일 { keys, t } 도 그대로 읽힘)
        if (Merge.applyPut(cur, b)) { delete cur.t; writeJSON(progFile(u), cur); }
        return send(res, 200, { keys: cur.keys, times: cur.times, now: Date.now() });
      }
    }
    return send(res, 404, { error: '없는 API' });
  } catch (e) { return send(res, 400, { error: '요청을 읽지 못했습니다.' }); }
}

function serveStatic(req, res, p) {
  let rel = decodeURIComponent(p).replace(/^\/+/, '') || 'index.html';
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT + path.sep) || PRIVATE.some(r => r.test(rel.replace(/\\/g, '/')))) { res.writeHead(404); return res.end('Not found'); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(file).pipe(res);
  });
}

http.createServer((req, res) => {
  const p = new URL(req.url, 'http://x').pathname;
  if (p.startsWith('/api/')) return api(req, res, p);
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  serveStatic(req, res, p);
}).listen(PORT, HOST, () => console.log(`정보처리기사 학습 서버: http://${HOST}:${PORT}`));
