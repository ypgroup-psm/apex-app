/* Apex Financial Hub: screens.
 * This file is public. It holds no figures, names or passwords: everything
 * shown comes from the private server after sign-in and stays in memory only. */
'use strict';
{
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const COL = { me: 'var(--you)', a: 'var(--a)', b: 'var(--b)', c: 'var(--c)', n: 'var(--rest)', f: 'var(--f)', in: 'var(--in)' };
const TOP = ['var(--you)', 'var(--a)', 'var(--b)', 'var(--c)'];
const TINT = ['cream', 'blue', 'pink', 'olive'];
const MIN_PASSWORD = 10;
const ROUNDS = 600000;

// Icons: Streamline Core (CC BY 4.0), https://www.streamlinehq.com
const ICON = {
  home: 'M.5 7L7 .5L13.5 7m-11 1.5v5h9v-5',
  tx: 'M.5 10.5l10-10H6m7.5 3l-10 10H8',
  acc: 'M12.5 2.25h-11a1 1 0 0 0-1 1v7.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-7.5a1 1 0 0 0-1-1m-12 3.5h13m-4 3.5H11',
  ins: 'M7.36 13.43h0a1 1 0 0 1-.72 0h0A9.57 9.57 0 0 1 .5 4.49v-3a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v3a9.57 9.57 0 0 1-6.14 8.94Z',
  rep: 'M1.24 6.54l11.5-5.23M10.59.5l2.15.81l-.8 2.15m1.31 10.04h-2.5v-7a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 .5.5zm-5 0h-2.5V8a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 .5.5zm-5 0H.75v-4a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 .5.5z',
  people: 'M5 6.5a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5m-4.5 7h9v-.542A4.51 4.51 0 0 0 4.796 8.5A4.51 4.51 0 0 0 .5 12.958zm8.5-7a2.5 2.5 0 0 0 0-5m2.5 12h2v-.542A4.51 4.51 0 0 0 10 8.61',
  mine: 'M11 5.5H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1m-.5 0V4a3.5 3.5 0 1 0-7 0v1.5M7 10a.5.5 0 1 0 0-1a.5.5 0 0 0 0 1',
  out: 'M9.5 10.5v2a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v2M6.5 7h7m-2-2l2 2l-2 2',
  menu: 'M1.5.5h11a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1M5 .5v13',
  left: 'M12 10.5v2a1 1 0 0 1-1 1H1.5a1 1 0 0 1-1-1V5a3 3 0 0 1 3-3H10v2.5M13 7.5H9.5A.5.5 0 0 0 9 8v2a.5.5 0 0 0 .5.5H13a.5.5 0 0 0 .5-.5V8a.5.5 0 0 0-.5-.5m-1 0v-2a1 1 0 0 0-1-1H3.5',
  coins: 'M9 7.5c2.485 0 4.5-.895 4.5-2s-2.015-2-4.5-2s-4.5.895-4.5 2s2.015 2 4.5 2M4.5 5.5v6c0 1.1 2 2 4.5 2s4.5-.9 4.5-2v-6M13.5 8.5c0 1.1-2 2-4.5 2s-4.5-.9-4.5-2m4.4-6.991a6.77 6.77 0 0 0-3.9-1c-2.49 0-4.5.9-4.5 2c0 .59.58 1.12 1.5 1.5M2 10.009c-.92-.38-1.5-.91-1.5-1.5v-6M2 7.009c-.92-.38-1.5-.91-1.5-1.5',
  cash: 'M.896 2.681c.254.68.736 1.195 1.229 1.56m4.625.661H4.896m4.938 1.502a.25.25 0 1 1 0-.5m0 .5a.25.25 0 0 0 0-.5M10.604 1.277V3.35c1.563.65 1.844 1.761 1.844 3.213l.875.719v2.219c-.516 1.109-1.469 1.687-2.719 2.13v.984a.5.5 0 0 1-.5.5h-1.75a.5.5 0 0 1-.5-.5v-.984h-3.14v.906a.5.5 0 0 1-.5.5H2.448a.5.5 0 0 1-.5-.5v-1.77c0-.047-.092-.303-.211-.699C1.389 8.91.81 6.954 1.642 5.112c.697-1.543 2.383-2.721 6.025-2.517c.522-1.38 1.906-1.741 2.612-1.71c.201.01.325.19.325.392',
  up: 'M9.5 3.5h4v4M13.5 3.5L7.85 9.15a.5.5 0 0 1-.7 0l-2.3-2.3a.5.5 0 0 0-.7 0L.5 10.5'
};

const SAY = {
  E_FAMILY_KEY: () => 'That family key is not right.',
  E_NO_FAMILY_KEY: () => 'No family key is set yet. Add FAMILY_KEY, at least 12 characters, in the Apps Script project settings.',
  E_WRONG: n => 'That name or password is not right.' + (n ? ' ' + n + (n === '1' ? ' try' : ' tries') + ' left before a short lock.' : ''),
  E_LOCKED: n => 'Locked after too many wrong tries. Try again in ' + n + (n === '1' ? ' minute.' : ' minutes.'),
  E_SETUP_CODE: () => 'That setup code is not right, or it has expired. Run makeSetupCode again to get a new one.',
  E_NAME: () => 'Enter a name of up to 40 letters.',
  E_NAME_TAKEN: () => 'Someone already has that name.',
  E_OLD_PASSWORD: () => 'Your current password is not right.',
  E_SAME_PASSWORD: () => 'Choose a password that differs from the current one.',
  E_LAST_ADMIN: () => 'Apex needs at least one admin who can sign in.',
  E_REMOVE_ME: () => 'You can’t remove yourself.',
  E_ADMIN_ONLY: () => 'Only an admin can do that.',
  E_NO_SHEET_ID: p => 'The sheet is not connected yet. Add ' + p + ' in the Apps Script project settings.',
  E_NO_TAB: n => 'The sheet has no tab called ' + n + '.',
  E_BUSY: () => 'The server is busy. Try again in a moment.',
  E_OFFLINE: () => 'Apex can’t reach the server. Check your internet and try again.',
  E_SERVER: () => 'Something went wrong on the server. Try again, and tell Claude if it keeps happening.'
};
const say = e => (SAY[e.code] || SAY.E_SERVER)(e.info || '');

/* ---------- helpers ---------- */
const root = document.getElementById('app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const baht = n => { const r = Math.round(n); return (r < 0 ? '\u2212' : '') + '\u0E3F' + Math.abs(r).toLocaleString('en-US'); };
const exact = n => (n < 0 ? '\u2212' : '') + '\u0E3F' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const short = n => {
  const a = Math.abs(n), s = n < 0 ? '\u2212' : '';
  const cut = (x, d) => String(Number(x.toFixed(d)));
  return a >= 1e6 ? s + cut(a / 1e6, a < 1e7 ? 2 : 1) + 'M' : a >= 1000 ? s + cut(a / 1000, a < 1e4 ? 1 : 0) + 'K' : s + Math.round(a);
};
const sum = (a, f) => a.reduce((x, y) => x + f(y), 0);
const day = iso => iso ? Number(iso.slice(8)) + ' ' + MON[Number(iso.slice(5, 7)) - 1] + ' ' + iso.slice(0, 4) : '';
const icon = (d, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="${d}"/></svg>`;
const dot = c => `<span class="dot" style="background:${c}"></span>`;
const logo = '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" style="flex:none"><rect width="36" height="36" rx="10" fill="var(--btn)"/><path d="M7 26 16 11l5 8 2.5-3.5L30 26Z" fill="var(--btnink)"/></svg>';
const store = {
  get(k) { try { return localStorage.getItem('apex-' + k); } catch { return null; } },
  set(k, v) { try { v === null ? localStorage.removeItem('apex-' + k) : localStorage.setItem('apex-' + k, v); } catch { /* private mode */ } }
};

/* ---------- talking to the server ---------- */
let token = store.get('token'), family = store.get('family');

async function call(action, fields) {
  let r;
  try {
    // text/plain keeps this a simple request, which Apps Script can answer.
    const res = await (APEX.fetch || fetch)(APEX.server, {
      method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...fields, action, token, family })
    });
    r = await res.json();
  } catch { throw { code: 'E_OFFLINE' }; }
  if (r.ok) return r.data;
  if (r.error === 'E_FAMILY_KEY') {
    // The key was changed on the server, or this device has a wrong one.
    family = null;
    store.set('family', null);
    if (view.name !== 'family') { show('family', { msg: 'The family key was changed. Enter the new one.' }); throw { code: r.error, handled: true }; }
  }
  if (r.error === 'E_SIGNED_OUT') { leave('You were signed out. Sign in again.'); throw { code: r.error, handled: true }; }
  throw { code: r.error, info: r.info };
}

const toHex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const newSalt = () => toHex(crypto.getRandomValues(new Uint8Array(16)));

/** Turns the password into a key on this device, so the password itself is never sent. */
async function derive(password, salt) {
  if (APEX.derive) return APEX.derive(password, salt);
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']);
  const bytes = Uint8Array.from(salt.match(/../g), h => parseInt(h, 16));
  return toHex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes, iterations: ROUNDS }, base, 256));
}
async function newKey(password) { const salt = newSalt(); return { salt, key: await derive(password, salt) }; }

/* ---------- state ---------- */
const start = { page: 'home', yr: null, q: '', f: 'all', drill: null, n: 50, ins: true, fam: '', rep: true, rg: null, edit: null, people: null, msg: '', err: '' };
let S = { ...start }, me = null, H = null, view = { name: 'loading' }, busy = false;
let dark = store.get('dark') === null ? matchMedia('(prefers-color-scheme: dark)').matches : store.get('dark') === '1';
let shut = store.get('shut') === '1';

const set = more => { S = { ...S, ...more }; render(); };
const go = (page, more) => { set({ page, n: 50, q: '', f: 'all', drill: null, rg: null, edit: null, msg: '', err: '', ...more }); scrollTo(0, 0); root.querySelector('h1')?.focus(); };
const show = (name, more) => { view = { name, ...more }; render(); root.querySelector('input,button')?.focus(); };

function leave(msg) {
  token = null; me = null; H = null; S = { ...start };
  store.set('token', null);
  show('signin', { msg });
}
function enter(r, stay) {
  token = r.token;
  // Without "keep me signed in", the sign-in ends when the app is closed.
  store.set('token', stay ? token : null);
  me = r.me;
  return me.mustChange ? show('firstpass') : load();
}
async function load() {
  show('loading');
  try {
    const r = await call('history');
    me = r.me;
    H = prepare(r.history);
    S.yr = H.years[H.years.length - 1].y;
    view = { name: 'app' };
    render();
  } catch (e) {
    if (e.handled) return;
    if (e.code === 'E_MUST_CHANGE') return show('firstpass');
    show('trouble', { msg: say(e) });
  }
}
async function begin() {
  if (!APEX.server && !APEX.fetch) return show('trouble', { msg: 'Apex isn’t connected to its server yet.', final: true });
  if (!family) return show('family');
  if (token) return load();
  show('loading');
  try { show((await call('hello')).needsSetup ? 'setup' : 'signin'); } catch (e) { show('trouble', { msg: say(e) }); }
}
function prepare(h) {
  h.owner = Object.fromEntries(h.owners.map(o => [o.k, o.name]));
  h.cards = h.accounts.filter(a => a.card);
  h.banks = h.accounts.filter(a => !a.card);
  h.isCard = Object.fromEntries(h.cards.map(a => [a.name, true]));
  h.tx.forEach((t, i) => { t.id = i; });
  // People in the order of the sheet's Family Members tab, then anyone else.
  h.people = [...new Set([...(h.family || []), ...h.policies.map(p => p.who)])].filter(n => h.policies.some(p => p.who === n));
  return h;
}

/* ---------- sums ---------- */
const spent = a => sum(a, t => t.cost);
const income = a => sum(a.filter(t => t.kind === 'in'), t => t.amt);
function by(a, k) {
  const m = {};
  a.forEach(t => { if (t.kind === 'buy' && t.cost) m[t[k]] = (m[t[k]] || 0) + t.cost; });
  return Object.entries(m).sort((x, y) => y[1] - x[1]);
}
function scale(lo, hi) {
  if (hi <= lo) hi = lo + 1000;
  const raw = (hi - lo) / 4, p = 10 ** Math.floor(Math.log10(raw)), st = [1, 2, 2.5, 5, 10].map(x => x * p).find(x => x >= raw * .99);
  const a = Math.floor(lo / st) * st, b = Math.ceil(hi / st) * st, y = v => (v - a) / (b - a) * 100, ticks = [];
  for (let v = a; v <= b + st / 9; v += st) ticks.push({ t: short(Math.round(v)), y: y(v) });
  return { y, ticks };
}

/* ---------- pieces ---------- */
let acts = [];
/** Registers a click and returns the attribute for it. The list is rebuilt on each render. */
const on = fn => `data-on="${acts.push(fn) - 1}"`;
const pill = (label, pressed, fn) => `<button type="button" class="pill" aria-pressed="${!!pressed}" ${on(fn)}>${esc(label)}</button>`;

function chart(sc, pts, inner, height, over = '') {
  return `<div class="chart" style="min-height:${height}px"><div class="axis soft num">${sc.ticks.map(k => `<span style="bottom:${k.y}%">${k.t}</span>`).join('')}</div>
<div class="stack" style="flex:1"><div class="plot">${sc.ticks.map(k => `<span class="grid" style="bottom:${k.y}%"></span>`).join('')}${over}${pts.map(inner).join('')}</div>
<div class="names soft${S.yr === 'all' ? '' : ' months'}">${pts.map(p => `<span>${esc(p.name[0])}<i>${esc(p.name.slice(1))}</i></span>`).join('')}</div></div></div>`;
}
const column = (p, tip, body) => `<button type="button" class="col" aria-label="${esc(tip.join(', '))}" ${on(p.open)}><span class="tip">${tip.map(esc).join('<br>')}</span>${body}</button>`;
const bar = (h, c, one) => `<span class="bar${one ? ' one' : ''}" style="height:${Math.max(0, h)}%;background:${c}"></span>`;

function slots() {
  if (S.yr === 'all') return H.years.map(o => ({ name: '\u2019' + String(o.y).slice(2), full: String(o.y), a: H.tx.filter(t => t.y === o.y), pos: endOf(o.y), y: o.y, open: () => pickYear(o.y) }));
  return MON.map((name, m) => ({ name, full: name + ' ' + S.yr, m, a: H.tx.filter(t => t.y === S.yr && t.m === m), pos: H.pos[S.yr + '-' + m], open: () => go('tx', { drill: { m } }) }));
}
const lastMonth = y => Number(H.years.find(o => o.y === y).last.slice(5, 7)) - 1;
const endOf = y => H.pos[y + '-' + lastMonth(y)];
const pickYear = yr => set({ yr, n: 50, drill: null, rg: null });

function flowChart(height) {
  const pts = slots().map(o => ({ ...o, i: income(o.a), o: spent(o.a) }));
  const sc = scale(0, Math.max(...pts.map(p => Math.max(p.i, p.o))));
  return chart(sc, pts, p => column(p, [p.full, 'In ' + baht(p.i), 'Spent ' + baht(p.o)], bar(sc.y(p.i), 'var(--in)') + bar(sc.y(p.o), 'var(--you)')), height);
}
const flowLegend = `<div class="row sm"><span class="row" style="gap:6px">${dot('var(--in)')}In</span><span class="row" style="gap:6px">${dot('var(--you)')}Spent</span></div>`;

function premiumsIn() { return H.premiums.filter(p => p.y && (S.yr === 'all' || p.y === S.yr)); }
function premiumChart(height) {
  const pts = slots().map(o => ({ ...o, v: sum(H.premiums.filter(p => S.yr === 'all' ? p.y === o.y : p.y === S.yr && p.m === o.m), p => p.amt) }));
  const sc = scale(0, Math.max(...pts.map(p => p.v)));
  return chart(sc, pts.map(p => ({ ...p, name: S.yr === 'all' ? p.name : p.name[0], open: () => go('ins', { ins: true }) })), p => column(p, [p.full + ': ' + (p.v ? baht(p.v) : 'none')], bar(sc.y(p.v), 'var(--you)', true)), height);
}

/* ---------- pages ---------- */
function home(c) {
  const inn = income(c.list), out = spent(c.list), left = inn - out;
  const inv = -sum(c.list.filter(t => t.kind === 'inv'), t => t.amt);
  const tile = (style, ic, label, value, note, fn) => `<button type="button" class="tile" style="${style}" ${on(fn)}><span class="row sm" style="gap:8px">${icon(ICON[ic], 16)}${label}</span><strong class="mid num">${value}</strong><small>${esc(note)}</small></button>`;
  const vs = (v, f) => { if (!c.prev) return c.period; const p = f(c.prev), d = p ? Math.round((v / p - 1) * 100) : 0; return d ? Math.abs(d) + '% ' + (d > 0 ? 'more' : 'less') + ' than ' + (S.yr - 1) : 'Same as ' + (S.yr - 1); };

  const pts = slots(), known = pts.filter(o => o.pos);
  const ws = scale(Math.min(...known.map(o => o.pos.net)), Math.max(...known.map(o => o.pos.net))), W = 600 / pts.length;
  const line = known.map((o, i) => (i ? 'L' : 'M') + ((i + .5) * W).toFixed(1) + ' ' + (100 - ws.y(o.pos.net)).toFixed(1)).join('');
  const lineSvg = `<svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%"><path d="${line}L${(known.length - .5) * W} 100L${W / 2} 100Z" fill="var(--you)" opacity=".1"/><path d="${line}" fill="none" stroke="var(--you)" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
  const net = chart(ws, pts, o => o.pos ? column({ open: () => go('acc') }, [o.full + ': ' + baht(o.pos.net)], `<span style="position:absolute;bottom:${ws.y(o.pos.net)}%;left:50%;width:10px;height:10px;margin:0 0 -5px -5px;border-radius:50%;background:var(--you);box-shadow:0 0 0 2px var(--sheet)"></span>`) : '<span style="flex:1"></span>', 224, lineSvg);

  const groups = by(c.list, 'group').filter(g => g[1] > 0), total = sum(groups, g => g[1]) || 1, LEN = 2 * Math.PI * 80;
  const parts = groups.slice(0, 4).map((g, i) => ({ name: g[0], v: g[1], color: TOP[i], rg: g[0] }));
  const rest = sum(groups.slice(4), g => g[1]);
  if (rest) parts.push({ name: 'Everything else', v: rest, color: 'var(--f)', rg: null });
  let at = 0;
  const rings = parts.map(p => { const len = p.v / total * LEN, d = Math.max(1, len - 3), o = `<circle cx="95" cy="95" r="80" fill="none" stroke="${p.color}" stroke-width="20" stroke-dasharray="${d.toFixed(1)} ${(LEN - d).toFixed(1)}" stroke-dashoffset="${(-at).toFixed(1)}" transform="rotate(-90 95 95)"/>`; at += len; return o; }).join('');

  const cards = cardTotals(c.list), cmax = Math.max(1, ...cards.map(x => x.total)), used = new Set(cards.flatMap(x => x.parts.map(p => p.k)));
  const force = H.policies.filter(p => p.inForce && p.counted), prem = sum(premiumsIn(), p => p.amt);
  return `<div class="tiles">
${tile('background:var(--btn);color:var(--btnink)', 'left', left < 0 ? 'Spent more than came in' : 'Left over', baht(Math.abs(left)), inn ? Math.round(Math.abs(left) / inn * 100) + '% of money in' : c.period, () => go('rep'))}
${tile('background:var(--t2)', 'coins', 'Money in', baht(inn), vs(inn, income), () => go('tx', { f: 'in' }))}
${tile('background:var(--t3)', 'acc', 'You spent', baht(out), vs(out, spent), () => go('rep'))}
${tile('background:var(--t4)', 'cash', 'Cash in bank', baht(c.end.cash), c.asOf, () => go('acc'))}
${tile('background:var(--t5)', 'up', inv >= 0 ? 'Out of investments' : 'Into investments', baht(Math.abs(inv)), inv >= 0 ? 'Sold, so not extra to your cash' : 'Bought more than you sold', () => go('ins', { ins: false }))}
</div>
<div class="two">
<section class="glass stack" style="gap:10px"><div class="between" style="flex-wrap:wrap"><div><h2>Money in and your spending</h2><span class="soft" style="font-size:13px">${S.yr === 'all' ? 'Choose a year to open it' : 'Choose a month to see its transactions'}</span></div>${flowLegend}</div>${flowChart(224)}</section>
<section class="glass stack" style="gap:10px"><div class="between" style="flex-wrap:wrap"><div><h2>Cash after bills</h2><span class="soft" style="font-size:13px">Bank cash and money owed to you, minus card bills. Investments are not in it.</span></div><strong class="mid num">${baht(c.end.net)}</strong></div>${net}</section>
</div>
<div class="three">
<section class="glass stack" style="gap:12px"><div class="between"><h2>Your spending</h2><button type="button" class="link sm" ${on(() => go('rep'))}>See all</button></div>
<div style="position:relative;width:150px;height:150px;margin:0 auto"><svg width="150" height="150" viewBox="0 0 190 190" aria-hidden="true">${rings}</svg><div class="stack" style="position:absolute;inset:0;align-items:center;justify-content:center"><strong class="num" style="font-size:18px">\u0E3F${short(out)}</strong></div></div>
<div class="stack">${parts.map(p => `<button type="button" class="barbtn sm" style="display:flex;align-items:center;justify-content:space-between;min-height:36px;padding:4px 10px" ${on(() => go('rep', { rg: p.rg }))}><span class="row" style="gap:8px">${dot(p.color)}${esc(p.name)}</span><strong class="num">${Math.round(p.v / total * 100)}%</strong></button>`).join('')}</div></section>
<section class="glass stack" style="gap:16px"><div class="between"><h2>Whose card spending</h2><button type="button" class="link sm" ${on(() => go('acc'))}>See all</button></div>
${cards.slice(0, 5).map(x => `<div class="stack" style="gap:6px"><div class="between sm"><span>${esc(x.name)}</span><strong class="num">${baht(x.total)}</strong></div>${segments(x, (x.total / cmax * 100).toFixed(1) + '%')}</div>`).join('')}
<div class="wrap legend" style="gap:4px 14px">${H.owners.filter(o => used.has(o.k)).map(o => `<span class="row" style="gap:6px">${dot(COL[o.k])}${esc(o.name)}</span>`).join('')}</div>
<div class="between" style="border-top:1px solid var(--line);padding-top:14px;margin-top:auto"><div class="sm"><strong>${owedWords(c.end.owed.company + c.end.owed.f)}</strong><div class="soft" style="font-size:13px">${c.asOf}</div></div><strong class="num">${baht(Math.abs(c.end.owed.company + c.end.owed.f))}</strong></div></section>
<section class="glass stack" style="gap:8px"><div class="between"><h2>Family insurance</h2><button type="button" class="link sm" ${on(() => go('ins'))}>See all</button></div>
<div class="soft sm">Premiums paid, ${c.period}</div><strong class="mid num">${baht(prem)}</strong>${premiumChart(130)}
<div class="between" style="border-top:1px solid var(--line);padding-top:14px;margin-top:6px"><div class="sm"><strong>Life cover in force</strong><div class="soft" style="font-size:13px">${force.length} policies</div></div><strong class="num">${baht(sum(force, p => p.cover))}</strong></div></section>
</div>`;
}
const owedWords = n => n < 0 ? 'Paid to you ahead' : 'Still owed to you';

function cardTotals(list) {
  return H.cards.map(a => {
    const m = {};
    list.forEach(t => { if (t.kind === 'buy' && t.from === a.name) m[t.who] = (m[t.who] || 0) + t.amt; });
    const parts = H.owners.filter(o => m[o.k] > 0).map(o => ({ k: o.k, name: o.name, v: m[o.k] }));
    return { name: a.name, total: sum(Object.values(m), x => x), parts };
  }).filter(x => x.total > 0).sort((x, y) => y.total - x.total);
}
const segments = (x, w = '100%') => `<div class="seg" role="img" aria-label="${esc(x.parts.map(p => p.name + ' ' + baht(p.v)).join(', '))}" style="width:${w}">${x.parts.map(p => `<span style="flex:${p.v} 1 0;background:${COL[p.k]}"></span>`).join('')}</div>`;

const KIND = { back: 'Paid back', card: 'Card payment', inv: 'Investment', move: 'Own accounts' };
function transactions(c) {
  const q = S.q.trim().toLowerCase(), d = S.drill, co = ['a', 'b', 'c', 'n'];
  const keep = { all: () => true, me: t => t.kind === 'buy' && t.who === 'me', in: t => t.kind === 'in', biz: t => co.includes(t.who), f: t => t.who === 'f' }[S.f];
  const found = c.list.filter(keep)
    .filter(t => !d || ((d.m === undefined || t.m === d.m) && (!d.g || (t.kind === 'buy' && t.cost && t.group === d.g)) && (!d.sub || t.sub === d.sub)))
    .filter(t => !q || [t.what, t.from, t.to, t.group, t.sub, H.owner[t.who], KIND[t.kind]].join(' ').toLowerCase().includes(q))
    .sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : b.id - a.id);
  const drill = d && [d.m !== undefined ? MON[d.m] + ' ' + S.yr : '', d.g, d.sub].filter(Boolean).join(', ');
  const cost = spent(found);
  return `<section class="glass stack" style="gap:18px">
<div class="wrap"><label style="flex:1 1 240px"><span class="hide">Search transactions</span><input id="q" class="search" type="search" placeholder="Search shop, card or group" value="${esc(S.q)}"></label>
${[['all', 'All'], ['me', 'Mine'], ['in', 'Money in'], ['biz', 'Companies'], ['f', 'Friends & family']].map(([k, l]) => pill(l, S.f === k, () => set({ f: k, n: 50 }))).join('')}</div>
${drill ? `<div class="wrap"><span>Showing only <strong>${esc(drill)}</strong></span><button type="button" class="link" ${on(() => set({ drill: null, n: 50 }))}>Show everything</button></div>` : ''}
<span class="soft sm" role="status">${found.length.toLocaleString('en-US')} ${found.length === 1 ? 'transaction' : 'transactions'} in ${c.period}${cost ? ', your cost ' + exact(cost) : ''}</span>
${found.length ? `<div class="scroll"><table class="t" style="min-width:860px"><thead><tr><th style="width:11%">Date</th><th style="width:28%">What</th><th style="width:16%">Account</th><th style="width:15%">For</th><th style="width:14%">Group</th><th class="r" style="width:8%">Amount</th><th class="r" style="width:8%">Your cost</th></tr></thead><tbody>
${found.slice(0, S.n).map(t => {
    const who = t.kind === 'in' ? 'Money in' : t.who ? H.owner[t.who] : 'My money', color = t.kind === 'in' ? COL.in : COL[t.who] || 'var(--line)';
    const acct = t.kind === 'back' ? (t.to || 'Cash') : t.from + (t.to && t.kind !== 'in' && t.kind !== 'buy' ? ' to ' + t.to : '');
    return `<tr><td class="num">${day(t.d)}</td><th scope="row" style="overflow-wrap:anywhere">${esc(t.what)}</th><td>${esc(acct)}</td><td><span class="row" style="gap:8px">${dot(color)}${esc(who)}</span></td><td>${esc(t.sub || t.group || KIND[t.kind] || 'Paid for others')}</td><td class="r">${t.kind === 'in' || t.kind === 'back' ? '+' : ''}${exact(t.amt)}</td><td class="r"><strong>${t.kind === 'buy' ? exact(t.cost) : ''}</strong></td></tr>`;
  }).join('')}</tbody></table></div>` : '<p class="soft">Nothing matches. Clear the search or choose All.</p>'}
${found.length > S.n ? `<div><button type="button" class="pill" ${on(() => set({ n: S.n + 50 }))}>Show 50 more</button></div>` : ''}</section>`;
}

function accounts(c) {
  const row = (k, name, f) => {
    const lent = sum(c.list.filter(t => t.kind === 'buy' && f(t.who)), t => t.amt - t.cost), back = sum(c.list.filter(t => t.kind === 'back' && f(t.who)), t => t.amt);
    return { k, name, lent: round(lent), back: round(back) };
  };
  const round = n => Math.round(n * 100) / 100, co = ['a', 'b', 'c', 'n'];
  const first = S.yr === 'all' ? H.years[0] : H.years.find(o => o.y === S.yr);
  const some = r => r.lent || r.back, before = first.owedBefore;
  const total = (name, r, was, now) => `<tr><th scope="row">${name}</th><td class="r">${baht(was)}</td><td class="r">${baht(r.lent)}</td><td class="r">${baht(r.back)}</td><td class="r"><strong>${now < 0 ? baht(-now) + ' ahead' : baht(now)}</strong></td></tr>`;
  const cards = cardTotals(c.list);
  const owes = sum(H.cards, a => Math.max(0, c.end.acc[a.name] || 0)), sold = c.list.some(t => t.kind === 'inv' && t.amt < 0);
  // Accounts under their bank, biggest bank first. The bank's name isn't repeated on each account.
  const banks = {};
  H.banks.forEach(b => { if (c.end.acc[b.name] !== undefined) (banks[b.bank || 'Other'] ||= []).push({ n: b.name.startsWith(b.bank + ' - ') ? b.name.slice(b.bank.length + 3) : b.name, v: c.end.acc[b.name] }); });
  const groups = Object.entries(banks).map(([name, list]) => ({ name, list: list.sort((x, y) => y.v - x.v), v: sum(list, b => b.v) })).sort((x, y) => y.v - x.v);
  return `<section class="glass stack" style="gap:4px"><div style="margin-bottom:8px"><h2>How much money do you have?</h2><span class="soft sm">${c.asOf}</span></div>
<div class="between money"><span>Cash in your banks</span><strong class="num">${baht(c.end.cash)}</strong></div>
<div class="between money"><span>Investments today<small class="soft">The sheet doesn’t say what they are worth now</small></span><strong class="soft">Not known yet</strong></div>
<div class="between money"><strong>Total so far, without investments</strong><strong class="mid num">${baht(c.end.cash)}</strong></div>
<p class="soft sm" style="margin-top:8px">${owes >= 1 ? `You still have ${baht(owes)} to pay on your cards, which will come out of this.` : 'You have nothing left to pay on your cards.'}${sold ? ' Money from investments you sold went into your accounts, so don’t add it again.' : ''}</p></section>
<section class="glass stack" style="gap:16px"><div class="between" style="flex-wrap:wrap"><div><h2>Bank accounts</h2><span class="soft sm">${c.asOf}</span></div><strong class="mid num">${baht(c.end.cash)}</strong></div>
<div class="banks">${groups.map(g => `<section class="bank"><div class="between"><h3>${esc(g.name)}</h3><strong class="num">${baht(g.v)}</strong></div>${g.list.map(b => `<div class="between sm"><span>${esc(b.n)}</span><span class="num">${exact(b.v)}</span></div>`).join('')}</section>`).join('')}</div></section>
<div><h2>Bought on each card, ${c.period}</h2><p class="soft sm" style="margin-top:4px">Everything bought on the card, for you and for others. This is not what you owe. What is left to pay is under each card.</p></div>
<div class="cardgrid">${cards.map((x, i) => {
    const bill = c.end.acc[x.name] || 0;
    return `<section class="glass stack" style="gap:14px;background:linear-gradient(var(--${TINT[i % 4]}) 0 134px,var(--glass) 134px)"><h2>${esc(x.name)}</h2><div style="margin-bottom:10px"><div class="mid num" style="font-size:28px">${baht(x.total)}</div><span class="soft sm">Bought, ${c.period}</span></div>${segments(x)}
<div class="stack sm" style="gap:6px">${x.parts.map(p => `<div class="between"><span class="row" style="gap:8px">${dot(COL[p.k])}${esc(p.name)}</span><strong class="num">${baht(p.v)}</strong></div>`).join('')}</div>
<div class="between sm" style="border-top:1px solid var(--line);padding-top:12px;margin-top:auto"><span>Left to pay<br><small class="soft">${c.asOf}</small></span><strong class="num">${Math.abs(bill) < 1 ? 'Nothing' : bill < 0 ? baht(-bill) + ' in credit' : baht(bill)}</strong></div></section>`;
  }).join('')}</div>
<section class="glass stack" style="gap:14px"><div><h2>What you paid for others</h2><span class="soft sm">Paybacks never count as income. "Not named" means the note in the sheet doesn’t say which company.</span></div>
<div class="scroll"><table class="t"><thead><tr><th style="width:28%">Who</th><th class="r">Owed before</th><th class="r">You paid</th><th class="r">Paid back</th><th class="r">Still owed</th></tr></thead><tbody>
${co.map(k => row(k, H.owner[k], w => w === k)).filter(some).map(r => `<tr><th scope="row" style="padding-left:28px;font-weight:500"><span class="row" style="gap:8px">${dot(COL[r.k])}${esc(r.name)}</span></th><td></td><td class="r">${baht(r.lent)}</td><td class="r">${baht(r.back)}</td><td></td></tr>`).join('')}
${total('All companies', row('', '', w => co.includes(w)), before.company, c.end.owed.company)}
${total(`<span class="row" style="gap:8px">${dot(COL.f)}${esc(H.owner.f)}</span>`, row('', '', w => w === 'f'), before.f, c.end.owed.f)}
</tbody></table></div></section>`;
}

function insurance(c) {
  const tabs = `<div class="wrap">${pill('Insurance', S.ins, () => set({ ins: true }))}${pill('Investments', !S.ins, () => set({ ins: false }))}</div>`;
  if (!S.ins) {
    const m = {};
    c.list.filter(t => t.kind === 'inv').forEach(t => { const o = m[t.sub] ||= { put: 0, got: 0 }; if (t.amt > 0) o.put += t.amt; else o.got -= t.amt; });
    const rows = Object.entries(m).sort((x, y) => y[1].put + y[1].got - x[1].put - x[1].got), put = sum(rows, r => r[1].put), got = sum(rows, r => r[1].got);
    const line = (n, o, w) => `<tr><th scope="row" style="font-weight:${w}">${esc(n)}</th><td class="r">${baht(o.put)}</td><td class="r">${baht(o.got)}</td><td class="r"><strong>${o.got > o.put ? baht(o.got - o.put) + ' out' : baht(o.put - o.got) + ' in'}</strong></td></tr>`;
    const ul = H.policies.filter(p => /unit link/i.test(p.type) && p.inForce);
    return `<div class="between" style="flex-wrap:wrap"><span class="soft">Money moved in and out of investments</span>${tabs}</div>
<p class="note">The sheet records what you bought and sold, but not what each investment is worth today. So Apex shows no value, gain or loss.</p>
<section class="glass stack" style="gap:14px"><h2>Bought and sold, ${c.period}</h2>${rows.length ? `<div class="scroll"><table class="t" style="min-width:520px"><thead><tr><th>Type</th><th class="r">You put in</th><th class="r">You took out</th><th class="r">Net</th></tr></thead><tbody>${rows.map(([n, o]) => line(n, o, 500)).join('')}${line('Total', { put, got }, 700)}</tbody></table></div>` : '<p class="soft">Nothing bought or sold.</p>'}</section>
<section class="glass stack" style="gap:14px"><h2>Unit-linked policies in force</h2>${policyTable(ul, c, true)}</section>`;
  }
  const paid = premiumsIn(), prem = sum(paid, p => p.amt), nodate = H.premiums.filter(p => !p.y), loose = paid.filter(p => !p.known);
  const list = H.policies.filter(p => !S.fam || p.who === S.fam), live = list.filter(p => p.inForce), ended = list.filter(p => !p.inForce), force = live.filter(p => p.counted);
  const twice = list.some(p => p.twice);
  return `<div class="between" style="flex-wrap:wrap"><span class="soft">Cover and premiums for the whole family, whoever pays</span>${tabs}</div>
<section class="glass stack" style="gap:8px"><div class="between" style="flex-wrap:wrap"><div><h2>Premiums paid, ${c.period}</h2><span class="soft sm">From the Payment Log</span></div><span class="mid num">${baht(prem)}</span></div>${premiumChart(200)}</section>
<section class="glass stack" style="gap:14px"><div class="between" style="flex-wrap:wrap"><div><h2>Policies in force</h2><span class="soft sm">${force.length} policies, life cover ${baht(sum(force, p => p.cover))}</span></div><div class="wrap">${pill('Everyone', !S.fam, () => set({ fam: '' }))}${H.people.map(n => pill(n, S.fam === n, () => set({ fam: n }))).join('')}</div></div>
${policyTable(live, c, false, true)}
${twice ? '<p class="soft sm">A policy marked "Listed twice" is in the sheet two times with different details. Both rows are shown, but its cover is added up once.</p>' : ''}
${nodate.length ? `<p class="soft sm">${nodate.length === 1 ? 'One premium' : nodate.length + ' premiums'} in the log (${baht(sum(nodate, p => p.amt))}) ${nodate.length === 1 ? 'has' : 'have'} no date, so no year counts ${nodate.length === 1 ? 'it' : 'them'}.</p>` : ''}</section>
${loose.length ? `<section class="glass stack" style="gap:14px"><div><h2>Payments with no matching policy</h2><span class="soft sm">The policy number in the Payment Log isn’t in the Policy Tracker.</span></div><div class="scroll"><table class="t" style="min-width:520px"><thead><tr><th>Date</th><th>Policy</th><th>Number</th><th>Covers</th><th class="r">Paid</th></tr></thead><tbody>${loose.map(p => `<tr><td class="num">${day(p.d)}</td><th scope="row">${esc(p.name)}</th><td>${esc(p.no)}</td><td>${esc(p.who)}</td><td class="r"><strong>${baht(p.amt)}</strong></td></tr>`).join('')}</tbody></table></div></section>` : ''}
${ended.length ? `<section class="glass stack off" style="gap:14px"><h2>Ended, lapsed or cancelled</h2>${policyTable(ended, c, false, true)}</section>` : ''}`;
}
/** byPerson puts each person's policies under their name. */
function policyTable(list, c, value, byPerson) {
  if (!list.length) return '<p class="soft">No policies here.</p>';
  const seen = {}, paid = {};
  premiumsIn().forEach(p => { paid[p.no] = (paid[p.no] || 0) + p.amt; });
  list = H.people.flatMap(n => list.filter(p => p.who === n));
  const title = p => {
    const own = list.filter(x => x.who === p.who && x.counted);
    return `<tr class="who"><th scope="rowgroup" colspan="5">${esc(p.who)}<span class="soft">${own.length} ${own.length === 1 ? 'policy' : 'policies'}</span></th><td class="r"><strong>${baht(sum(own, x => x.cover))}</strong></td><td></td><td></td></tr>`;
  };
  return `<div class="scroll"><table class="t" style="min-width:860px"><thead><tr><th style="width:28%">Policy</th><th>Covers</th><th>Paid by</th><th>Since</th><th>Status</th><th class="r">Life cover</th><th class="r">${value ? 'Value today' : 'Yearly premium'}</th><th class="r">Paid, ${c.period}</th></tr></thead><tbody>
${list.map((p, i) => {
    const mine = seen[p.no] ? 0 : paid[p.no] || 0;
    seen[p.no] = true;
    return `${byPerson && p.who !== list[i - 1]?.who ? title(p) : ''}<tr><th scope="row">${esc(p.name)}<div class="soft" style="font-size:13px;font-weight:500">${esc([p.insurer, p.no].filter(Boolean).join(' '))}</div>${p.twice ? '<span class="tag">Listed twice</span>' : ''}</th><td>${esc(p.who)}</td><td>${esc(p.by)}</td><td class="num">${esc(p.since)}</td><td>${esc(p.status)}</td><td class="r">${p.cover ? baht(p.cover) : ''}</td><td class="r">${value ? (p.value ? baht(p.value) : '<span class="soft">No data</span>') : p.premium ? baht(p.premium) : ''}</td><td class="r"><strong>${mine ? baht(mine) : ''}</strong></td></tr>`;
  }).join('')}</tbody></table></div>`;
}

function reports(c) {
  const head = `<div class="between" style="flex-wrap:wrap"><span class="soft">${c.period}, your own spending only</span><div class="wrap">${pill('Summary', S.rep, () => set({ rep: true }))}${pill('Detail', !S.rep, () => set({ rep: false }))}</div></div>`;
  if (S.rep) {
    const rows = S.rg ? by(c.list.filter(t => t.group === S.rg), 'sub') : by(c.list, 'group'), mx = Math.max(1, ...rows.map(r => r[1]));
    return `${head}<div class="two">
<section class="glass stack" style="gap:14px"><div class="between" style="flex-wrap:wrap"><h2>Money in and your spending</h2>${flowLegend}</div>${flowChart(280)}</section>
<section class="glass stack" style="gap:4px"><div class="between" style="min-height:44px"><h2>${esc(S.rg || 'Your spending by group')}</h2>${S.rg ? `<button type="button" class="pill" ${on(() => set({ rg: null }))}>Back to all groups</button>` : ''}</div>
${rows.map(([n, v]) => `<button type="button" class="barbtn" ${on(() => S.rg ? go('tx', { drill: { g: S.rg, sub: n } }) : set({ rg: n }))}><span class="between sm" style="margin-bottom:6px"><span>${esc(n)}</span><strong class="num">${baht(v)}</strong></span><span class="track" style="display:block"><span class="fill" style="display:block;width:${Math.max(0, v / mx * 100).toFixed(1)}%"></span></span></button>`).join('')}
<p class="soft sm" style="margin-top:8px">${S.rg ? 'Choose one to see its transactions.' : 'Choose a group to see what is inside.'}</p></section></div>
<section class="glass stack" style="gap:4px"><h2 style="min-height:36px">Where money came from</h2>${incomeRows(c)}</section>`;
  }
  const all = S.yr === 'all', ys = H.years.map(o => o.y), months = all ? 0 : lastMonth(S.yr) + 1;
  const cell = (list, g, sub) => spent(list.filter(t => (!g || t.group === g) && (!sub || t.sub === sub)));
  const cols = all ? ys.map(y => [String(y), (g, s) => baht(cell(H.tx.filter(t => t.y === y), g, s))])
    : [[c.period, (g, s) => baht(cell(c.list, g, s))], ['A month, on average', (g, s) => baht(cell(c.list, g, s) / months)],
      ...(c.prev ? [[String(S.yr - 1), (g, s) => baht(cell(c.prev, g, s))], ['Change', (g, s) => { const d = cell(c.list, g, s) - cell(c.prev, g, s); return (d > 0 ? '+' : '') + baht(d); }]] : [])];
  const tr = (n, g, s) => `<tr><th scope="row" style="${s ? 'padding-left:36px;font-weight:500' : ''}">${esc(n)}</th>${cols.map(k => `<td class="r" style="font-weight:${s ? 500 : 700}">${k[1](g, s)}</td>`).join('')}</tr>`;
  return `${head}<section class="glass"><div class="scroll"><table class="t" style="min-width:${all ? 900 : 480}px"><thead><tr><th>Group</th>${cols.map(k => `<th class="r">${esc(k[0])}</th>`).join('')}</tr></thead><tbody>
${by(c.list, 'group').map(([g]) => tr(g, g) + by(c.list.filter(t => t.group === g), 'sub').map(([s]) => tr(s, g, s)).join('')).join('')}${tr('Total')}</tbody></table></div></section>`;
}
function incomeRows(c) {
  const m = {};
  c.list.filter(t => t.kind === 'in').forEach(t => { m[t.group] = (m[t.group] || 0) + t.amt; });
  const rows = Object.entries(m).sort((x, y) => y[1] - x[1]), mx = Math.max(1, ...rows.map(r => r[1]));
  return rows.map(([n, v]) => `<button type="button" class="barbtn" ${on(() => go('tx', { f: 'in', q: n }))}><span class="between sm" style="margin-bottom:6px"><span>${esc(n)}</span><strong class="num">${baht(v)}</strong></span><span class="track" style="display:block"><span class="fill" style="display:block;background:var(--in);width:${Math.max(0, v / mx * 100).toFixed(1)}%"></span></span></button>`).join('');
}

/* ---------- people and passwords ---------- */
const passField = (id, label, auto, hint = '') => `<label class="field" for="${id}">${label}<input id="${id}" name="${id}" type="password" autocomplete="${auto}" required ${auto === 'new-password' ? `minlength="${MIN_PASSWORD}"` : ''}>${hint ? `<small>${hint}</small>` : ''}</label>`;
const HINT = `At least ${MIN_PASSWORD} characters. A few words together is easy to remember. Don’t reuse your email or bank password.`;
const problem = () => `<p class="error" role="alert"${S.err ? '' : ' hidden'}>${esc(S.err)}</p>`;
const submit = label => `<button type="submit" class="main" ${busy ? 'disabled' : ''}>${busy ? 'Please wait' : label}</button>`;
const roleField = role => `<label class="field" for="role">Can do<select id="role" name="role"><option value="admin"${role === 'admin' ? ' selected' : ''}>Admin, can manage people</option><option value="viewer"${role === 'viewer' ? ' selected' : ''}>Viewer, can only look</option></select></label>`;

function people() {
  if (!S.people) return `<p class="soft">Loading people.</p>${problem()}`;
  const e = S.edit;
  const act = (label, fn) => `<button type="button" class="pill" ${busy ? 'disabled' : ''} ${on(fn)}>${label}</button>`;
  return `<div class="between" style="flex-wrap:wrap"><span class="soft">Only the people listed here can open Apex.</span>${e?.is === 'add' ? '' : `<button type="button" class="main" ${on(() => set({ edit: { is: 'add' }, err: '', msg: '' }))}>Add a person</button>`}</div>
${S.msg ? `<p class="note" role="status">${esc(S.msg)}</p>` : ''}${e ? '' : problem()}
${e?.is === 'add' ? `<form class="glass stack" style="gap:18px" data-form="add"><h2>Add a person</h2><div class="form"><label class="field" for="name">Name<input id="name" name="name" maxlength="40" autocomplete="off" required><small>They type this to sign in.</small></label>${passField('pass', 'First password', 'new-password', HINT)}${roleField('admin')}</div>
<label class="check"><input type="checkbox" name="must" checked>Ask them to choose their own password the first time</label>${problem()}<div class="wrap">${submit('Add person')}${act('Cancel', () => set({ edit: null, err: '' }))}</div></form>` : ''}
${S.people.map(p => `<section class="glass stack" style="gap:16px"><div class="person"><div><h2>${esc(p.name)}${p.isMe ? ' (you)' : ''}</h2><span class="soft sm">${p.role === 'admin' ? 'Admin' : 'Viewer'}, ${p.active ? (p.devices ? 'signed in on ' + p.devices + (p.devices === 1 ? ' device' : ' devices') : 'not signed in') : 'turned off'}${p.locked ? ', locked for a few minutes' : ''}${p.mustChange ? ', must choose a password' : ''}${p.lastIn ? '. Last sign-in ' + new Date(p.lastIn).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}</span></div>
<div class="wrap">${act('Edit', () => set({ edit: { is: 'edit', id: p.id }, err: '', msg: '' }))}${p.isMe ? act('Change my password', () => go('mine')) : act('Set new password', () => set({ edit: { is: 'pass', id: p.id }, err: '', msg: '' })) + act(p.active ? 'Turn off' : 'Turn on', () => manage('updatePerson', { ...p, active: !p.active }, p.name + (p.active ? ' can no longer sign in.' : ' can sign in again.')))}${p.devices && !p.isMe ? act('Sign out everywhere', () => manage('signOutPerson', { id: p.id }, p.name + ' was signed out on every device.')) : ''}${p.isMe ? '' : act('Remove', () => set({ edit: { is: 'remove', id: p.id }, err: '', msg: '' }))}</div></div>
${e?.id === p.id ? { edit: `<form class="stack" style="gap:18px" data-form="edit"><div class="form"><label class="field" for="name">Name<input id="name" name="name" maxlength="40" value="${esc(p.name)}" required></label>${roleField(p.role)}</div>${problem()}<div class="wrap">${submit('Save')}${act('Cancel', () => set({ edit: null, err: '' }))}</div></form>`,
    pass: `<form class="stack" style="gap:18px" data-form="reset"><div class="form">${passField('pass', 'New password for ' + esc(p.name), 'new-password', HINT)}</div><label class="check"><input type="checkbox" name="must" checked>Ask them to choose their own password the next time</label><p class="soft sm">This also signs them out on every device.</p>${problem()}<div class="wrap">${submit('Set password')}${act('Cancel', () => set({ edit: null, err: '' }))}</div></form>`,
    remove: `<div class="stack" style="gap:14px"><p>Remove ${esc(p.name)}? They lose access at once. No financial records are deleted.</p>${problem()}<div class="wrap"><button type="button" class="main" ${busy ? 'disabled' : ''} ${on(() => manage('removePerson', { id: p.id }, p.name + ' was removed.'))}>Remove ${esc(p.name)}</button>${act('Cancel', () => set({ edit: null, err: '' }))}</div></div>` }[e.is] : ''}</section>`).join('')}`;
}
const mine = () => `<form class="glass stack" style="gap:18px;max-width:520px" data-form="mine"><p class="soft">Changing it signs you out on your other devices.</p>${passField('old', 'Current password', 'current-password')}${passField('pass', 'New password', 'new-password', HINT)}${passField('again', 'New password again', 'new-password')}${S.msg ? `<p class="note" role="status">${esc(S.msg)}</p>` : ''}${problem()}<div>${submit('Change password')}</div></form>`;

/** Runs one server call with the buttons off. Fields keep what was typed if it fails. */
async function work(fn) {
  if (busy) return;
  busy = true; S.err = ''; S.msg = ''; mark();
  try { await fn(); busy = false; return true; }
  catch (e) { busy = false; if (!e.handled) { S.err = e.text || say(e); mark(); } }
}
function mark() {
  root.querySelectorAll('.main,.person button,form button').forEach(b => { b.disabled = busy; });
  root.querySelectorAll('.error').forEach(p => { p.textContent = S.err; p.hidden = !S.err; });
}
async function manage(action, fields, msg) {
  if (await work(async () => { S.people = await call(action, fields); })) set({ edit: null, msg });
}
async function loadPeople() {
  if (await work(async () => { S.people = await call('people'); })) render();
}
const SETUP_CODE = /^[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/i;
const same = d => { if (d.pass !== d.again) throw { text: 'The two passwords are not the same.' }; };

const FORMS = {
  async family(d) {
    family = d.family.trim();
    await call('hello');
    store.set('family', family);
    busy = false;
    begin();
  },
  async signin(d) {
    if (SETUP_CODE.test(d.pass.trim())) throw { text: 'That looks like a setup code, not a password. Choose “Use a setup code” below.' };
    const { salt } = await call('salt', { name: d.name });
    const r = await call('login', { name: d.name, key: await derive(d.pass, salt), stay: !!d.stay });
    busy = false;
    enter(r, d.stay);
  },
  async setup(d) {
    same(d);
    // The whole line from the log works too, not only the code.
    const code = (d.code.match(/[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}/i) || [d.code])[0];
    const r = await call('setup', { code, name: d.name, stay: !!d.stay, ...await newKey(d.pass) });
    busy = false;
    enter(r, d.stay);
  },
  async change(d) {
    same(d);
    const { salt } = await call('salt', { name: me.name });
    return call('password', { oldKey: await derive(d.old, salt), ...await newKey(d.pass) });
  },
  async firstpass(d) { me = await FORMS.change(d); busy = false; load(); },
  async mine(d) { await FORMS.change(d); busy = false; set({ msg: 'Your password is changed.' }); },
  async add(d) { S.people = await call('addPerson', { name: d.name, role: d.role, mustChange: !!d.must, ...await newKey(d.pass) }); busy = false; set({ edit: null, msg: d.name + ' was added. Tell them their name and first password in person.' }); },
  async edit(d) { const p = S.people.find(x => x.id === S.edit.id); S.people = await call('updatePerson', { ...p, name: d.name, role: d.role }); busy = false; set({ edit: null, msg: 'Saved.' }); },
  async reset(d) { const p = S.people.find(x => x.id === S.edit.id); S.people = await call('resetPassword', { id: p.id, mustChange: !!d.must, ...await newKey(d.pass) }); busy = false; set({ edit: null, msg: p.name + ' has a new password.' }); }
};

/* ---------- screens before sign-in ---------- */
const brand = `<div class="row">${logo}<span><b style="font-size:20px">Apex</b><br><small class="soft">Financial Hub</small></span></div>`;
const stay = '<label class="check"><input type="checkbox" name="stay" checked>Keep me signed in on this device for 30 days</label>';
const GATE = {
  loading: () => `<div class="glass" style="text-align:center" role="status">${brand}<p class="soft">Opening Apex.</p></div>`,
  trouble: v => `<div class="glass">${brand}<p>${esc(v.msg)}</p>${v.final ? '' : `<button type="button" class="main" ${on(begin)}>Try again</button>`}</div>`,
  family: v => `<form class="glass" data-form="family">${brand}<div><h1 tabindex="-1" style="font-size:26px">Family key</h1><p class="soft sm" style="margin-top:6px">${esc(v.msg || 'This device asks for it once, then remembers it.')}</p></div>${APEX.hint ? `<p class="note">${esc(APEX.hint)}</p>` : ''}${passField('family', 'Family key', 'off')}${problem()}${submit('Continue')}</form>`,
  signin: v => `<form class="glass" data-form="signin">${brand}<h1 tabindex="-1" style="font-size:26px">Sign in</h1>${APEX.hint ? `<p class="note">${esc(APEX.hint)}</p>` : ''}${v.msg ? `<p class="soft">${esc(v.msg)}</p>` : ''}<label class="field" for="name">Name<input id="name" name="name" autocomplete="username" autocapitalize="none" required></label>${passField('pass', 'Password', 'current-password')}${stay}${problem()}${submit('Sign in')}<p class="soft sm">Forgot your password? Another admin can set a new one for you, or use a setup code from the Apps Script page.</p><button type="button" class="pill" ${on(() => { S.err = ''; show('setup', { again: true }); })}>Use a setup code</button></form>`,
  setup: v => `<form class="glass" data-form="setup">${brand}<div><h1 tabindex="-1" style="font-size:26px">${v.again ? 'Use a setup code' : 'Create the first admin'}</h1><p class="soft sm" style="margin-top:6px">Run makeSetupCode on the Apps Script page to get the code. It works once, for one hour.</p></div><label class="field" for="code">Setup code<input id="code" name="code" autocomplete="off" autocapitalize="characters" required></label><label class="field" for="name">Your name<input id="name" name="name" maxlength="40" autocomplete="username" required>${v.again ? '<small>Type your name as before to get your account back. A different name adds another admin.</small>' : ''}</label>${passField('pass', v.again ? 'New password' : 'Password', 'new-password', HINT)}${passField('again', v.again ? 'New password again' : 'Password again', 'new-password')}${stay}${problem()}${submit(v.again ? 'Save and sign in' : 'Create and sign in')}${v.again ? `<button type="button" class="pill" ${on(() => { S.err = ''; show('signin'); })}>Back to sign in</button>` : ''}</form>`,
  firstpass: () => `<form class="glass" data-form="firstpass">${brand}<div><h1 tabindex="-1" style="font-size:26px">Choose your own password</h1><p class="soft sm" style="margin-top:6px">So that only you know it.</p></div>${passField('old', 'Password you were given', 'current-password')}${passField('pass', 'New password', 'new-password', HINT)}${passField('again', 'New password again', 'new-password')}${problem()}${submit('Save and open Apex')}</form>`
};

/* ---------- drawing ---------- */
const TITLE = { home: 'Home', tx: 'Transactions', acc: 'Accounts and cards', ins: 'Insurance and funds', rep: 'Reports', people: 'People', mine: 'My password' };
const PAGE = { home, tx: transactions, acc: accounts, ins: insurance, rep: reports, people, mine };

function render() {
  const f = document.activeElement, keep = f && f.id === 'q' ? [f.selectionStart, f.selectionEnd] : null;
  acts = [];
  root.className = 'app' + (dark ? ' dark' : '') + (shut ? ' shut' : '');
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#161d30' : '#fffdf5');
  root.innerHTML = view.name === 'app' ? shell() : `<main class="gate">${GATE[view.name](view)}</main>`;
  if (keep) { const q = document.getElementById('q'); q?.focus(); q?.setSelectionRange(...keep); }
}

function shell() {
  const all = S.yr === 'all', y = all ? H.years[H.years.length - 1].y : S.yr, last = H.years.find(o => o.y === y).last;
  const c = {
    list: H.tx.filter(t => all || t.y === S.yr), period: all ? H.years[0].y + ' to ' + y : String(y), end: endOf(y), asOf: 'On ' + day(last),
    prev: !all && H.years.some(o => o.y === y - 1) ? H.tx.filter(t => t.y === y - 1) : null
  };
  const nav = (k, label) => `<button type="button" class="nav" aria-label="${label}" title="${shut ? label : ''}" aria-current="${S.page === k ? 'page' : 'false'}" ${on(() => { go(k, { ins: true, rep: true }); if (k === 'people') loadPeople(); })}>${icon(ICON[k])}<span class="txt">${label}</span></button>`;
  const fold = shut ? 'Open the menu' : 'Collapse the menu', money = !['people', 'mine'].includes(S.page);
  return `<div class="shell"><aside class="side" id="menu">
<div class="brand">${logo}<span class="txt"><b>Apex</b><small>Financial Hub</small></span><button type="button" class="fold" aria-controls="menu" aria-expanded="${!shut}" aria-label="${fold}" title="${fold}" ${on(() => { shut = !shut; store.set('shut', shut ? '1' : '0'); render(); })}>${icon(ICON.menu)}</button></div>
<nav aria-label="Main" class="stack" style="gap:4px">${nav('home', 'Home')}${nav('tx', 'Transactions')}${nav('acc', 'Accounts and cards')}${nav('ins', 'Insurance and funds')}${nav('rep', 'Reports')}${me.role === 'admin' ? nav('people', 'People') : ''}${nav('mine', 'My password')}
<button type="button" class="nav" aria-label="Sign out" title="${shut ? 'Sign out' : ''}" ${on(signOut)}>${icon(ICON.out)}<span class="txt">Sign out</span></button></nav>
<div class="foot txt stack sm soft" style="margin-top:auto;gap:6px;padding:0 8px"><span>Signed in as ${esc(me.name)}</span>${APEX.note ? `<span>${esc(APEX.note)}</span>` : ''}<a href="https://www.streamlinehq.com" target="_blank" rel="noreferrer" style="font-size:13px">Icons by Streamline</a></div></aside>
<main class="body stack" style="gap:20px"><header class="between" style="flex-wrap:wrap"><h1 tabindex="-1">${TITLE[S.page]}</h1><button type="button" class="pill" ${on(() => { dark = !dark; store.set('dark', dark ? '1' : '0'); render(); })}>${dark ? 'Light' : 'Dark'}</button></header>
${money ? `<div class="years" role="group" aria-label="Year">${H.years.length > 1 ? pill('All years', all, () => pickYear('all')) : ''}${H.years.slice().reverse().map(o => pill(String(o.y), S.yr === o.y, () => pickYear(o.y))).join('')}</div>` : ''}
${money && H.mismatch.length ? `<p class="note">Check the sheet: ${H.mismatch.length === 1 ? 'one account balance differs' : H.mismatch.length + ' account balances differ'} from what the transactions add up to (${esc(H.mismatch.map(m => m.account).join(', '))}).</p>` : ''}
${PAGE[S.page](c)}</main></div>`;
}
async function signOut() { try { await call('logout'); } catch (e) { if (e.handled) return; } leave('You are signed out.'); }

root.addEventListener('click', e => { const b = e.target.closest('[data-on]'); if (b && !b.disabled) acts[b.dataset.on](); });
root.addEventListener('input', e => { if (e.target.id === 'q') set({ q: e.target.value, n: 50 }); });
root.addEventListener('submit', e => { e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f)); work(() => FORMS[f.dataset.form](d)); });

/* ---------- updates ---------- */
/** An installed app can stay open for days, so it asks for the newest version whenever it is looked at. */
let checked = Date.now();
async function checkVersion(back) {
  if (!APEX.version || APEX.fetch || document.getElementById('update')) return;
  checked = Date.now();
  let found;
  try { found = (await (await fetch('config.js', { cache: 'no-store' })).text()).match(/version: '([^']+)'/)?.[1]; } catch { return; }
  if (!found || found === APEX.version) return;
  // Reloading must not lose typed text or a sign-in that ends with the page, and must not loop.
  const typed = [...root.querySelectorAll('form input:not([type=checkbox])')].some(i => i.value);
  const keepsIn = view.name !== 'app' || store.get('token');
  if (back && !busy && !typed && keepsIn && reloadedFor() !== found) return reload(found);
  const bar = document.createElement('div');
  bar.id = 'update';
  bar.className = root.className;
  bar.setAttribute('role', 'status');
  bar.innerHTML = `<span>A new version of Apex is ready.${keepsIn ? '' : ' You will sign in again.'}</span><button type="button" class="main">Update</button>`;
  bar.querySelector('button').onclick = () => reload(found);
  document.body.append(bar);
}
const reloadedFor = () => { try { return sessionStorage.getItem('apex-reloaded'); } catch { return null; } };
function reload(v) { try { sessionStorage.setItem('apex-reloaded', v); } catch { /* private mode */ } location.reload(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - checked > 60000) checkVersion(true); });
setInterval(() => { if (!document.hidden) checkVersion(false); }, 15 * 60000);

if ('serviceWorker' in navigator && !APEX.fetch && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
begin();
checkVersion(true);
}
