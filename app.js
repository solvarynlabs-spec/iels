"use strict";
/* =========================================================
   IELTS Pro — application (SPA sans dépendance)
   ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $("#app");
const KEY = "ielts-pro-v1";
const LETTERS = "ABCDE";
const ICONS = { grammar: "book", vocab: "cards", reading: "open", listening: "headphones", writing: "pen" };

/* ---------------- Icônes (SVG au trait) ---------------- */
const IC = {
  home: '<path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-7h6v7"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  cards: '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/>',
  open: '<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>',
  headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-7"/>',
  flame: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-4 5-4 7-1-1-2-2-2-4-2 2-3 5-3 9 0 4 3 7 7 7z"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  flask: '<path d="M9 2h6M10 2v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3L14 8V2"/><path d="M7 15h10"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  star: '<path d="m12 2 3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z"/>'
};
const ic = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ""}</svg>`;

/* ---------------- Photos (Unsplash) ---------------- */
// Photos de l'Angleterre (Londres)
const PH = {
  hero: "1520986606214-8b456906c813",      // Big Ben et bus rouge
  smileA: "1529655683826-aba9b3e77383",
  smileB: "1500380804539-4e1e8c1e7118",
  group: "1488747279002-c8523379faaa",     // Westminster et bus rouge
  test: "1533929736458-ca588d08c8be",      // Tower Bridge
  grad: "1529655683826-aba9b3e77383",      // Big Ben au coucher du soleil
  grammar: "1486299267070-83823f5448dd",   // Palais de Westminster
  vocab: "1543832923-44667a44c804",        // Tower Bridge au crépuscule
  reading: "1513635269975-59663e0ac1ad",   // la Tamise vue du ciel
  listening: "1517394834181-95ed159986c7", // cabine téléphonique rouge
  writing: "1505761671935-60b3a7427bad",   // pont de Westminster
  speaking: "1526129318478-62ed807ebdf9",  // rue pavoisée de drapeaux britanniques
  progress: "1494922275507-58dc039ed337",  // Westminster au lever du soleil
  friends: "1500380804539-4e1e8c1e7118",   // Big Ben
  toolkit: "1543832923-44667a44c804"
};

/* ---------------- Drapeaux (SVG) ---------------- */
let flagId = 0;
function flagUK() {
  const id = "uk" + (++flagId);
  return `<svg class="flag-svg" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Flag of the United Kingdom"><clipPath id="${id}a"><path d="M0,0 v30 h60 v-30 z"/></clipPath><clipPath id="${id}b"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><g clip-path="url(#${id}a)"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#${id}b)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></svg>`;
}
function flagDZ() {
  return `<svg class="flag-svg" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Flag of Algeria"><rect width="450" height="600" fill="#006233"/><rect x="450" width="450" height="600" fill="#fff"/><path d="M579.9 225a150 150 0 1 0 0 150a120 120 0 1 1 0-150" fill="#d21034"/><path d="M500 300l122-39.6-75.4 103.9v-128.6l75.4 103.9z" fill="#d21034"/></svg>`;
}
const flagPair = (cls = "") => `<span class="flag-pair ${cls}"><span class="flag">${flagDZ()}</span><span class="flag">${flagUK()}</span></span>`;

const photo = (k, w = 1200) => `https://images.unsplash.com/photo-${PH[k]}?w=${w}&q=75&auto=format&fit=crop`;
const pageHero = (img, tag, title, sub, right = "") => `<section class="page-hero">
  <img src="${photo(img, 1600)}" alt="" loading="eager">
  <div class="row" style="align-items:flex-end"><div style="flex:1;min-width:240px"><span class="tag">${tag}</span><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div>${right}</div>
</section>`;

/* ---------------- État & stockage ---------------- */
function defaults() {
  return { placement: null, history: [], level: null, done: {}, xp: 0, streak: { last: null, count: 0 }, writings: [], theme: null, known: {}, drafts: {}, activity: {} };
}
let S = (() => {
  try { return Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY)) || {}); }
  catch { return defaults(); }
})();
function save() {
  S.updatedAt = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* stockage indisponible */ }
  if (typeof scheduleCloud === "function") scheduleCloud();
}

const lvl = () => LEVELS.find(l => l.id === S.level);
const lvlIndex = id => LEVELS.findIndex(l => l.id === id);
// Chaque module contient plusieurs exercices ; le score du module = moyenne (exercices non faits = 0)
const itemsOf = (key, L = lvl()) => key === "speaking" ? L.speaking.cards : L[key];
const itemScore = (key, i, level = S.level) => S.done[`${level}:${key}:${i}`];
const score = (key, level = S.level) => {
  const L = LEVELS.find(l => l.id === level), n = itemsOf(key, L).length;
  let sum = 0, any = false;
  for (let i = 0; i < n; i++) { const s = itemScore(key, i, level); if (s !== undefined) { any = true; sum += s; } }
  return any ? Math.round(sum / n) : undefined;
};
const doneCount = (key, level = S.level) => itemsOf(key, LEVELS.find(l => l.id === level)).filter((_, i) => itemScore(key, i, level) !== undefined).length;
const validated = (key, level = S.level) => itemsOf(key, LEVELS.find(l => l.id === level)).every((_, i) => itemScore(key, i, level) >= 70);
const firstTodo = key => { const n = itemsOf(key).length; for (let i = 0; i < n; i++) if (itemScore(key, i) === undefined) return i; for (let i = 0; i < n; i++) if (itemScore(key, i) < 70) return i; return 0; };
const allItemsCount = L => MODULES.reduce((n, m) => n + itemsOf(m.key, L).length, 0);

/* ---------------- Utilitaires ---------------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const paras = t => t.split(/\n\s*\n/).map(p => `<p>${esc(p.trim())}</p>`).join("");
const fmt = sec => { sec = Math.max(0, Math.round(sec)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`; };
const today = () => new Date().toISOString().slice(0, 10);
function prep(q) { const order = q.o.map((_, i) => i); if (!q.noShuffle) shuffle(order); return { ...q, order }; }
const toBand = p => Math.min(9, Math.max(3.5, Math.round((3.5 + p * 5) * 2) / 2));
const bandToLevel = b => b < 5 ? "A2" : b < 6 ? "B1" : b < 7 ? "B2" : "C1";
const pctColor = p => p >= 70 ? "var(--good)" : p >= 45 ? "var(--warn)" : "var(--bad)";

let cleanups = [];
const onLeave = fn => cleanups.push(fn);

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600);
}

function addXP(n) { S.xp += n; S.activity = S.activity || {}; S.activity[today()] = (S.activity[today()] || 0) + n; }

function bumpStreak() {
  const d = today(); if (S.streak.last === d) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  S.streak.count = S.streak.last === y ? S.streak.count + 1 : 1;
  S.streak.last = d;
}

function award(key, i, pct) {
  const k = `${S.level}:${key}:${i}`; const prev = S.done[k]; const first = prev === undefined;
  S.done[k] = Math.max(prev ?? 0, pct);
  const gain = first ? Math.round(20 + pct / 2) : Math.round(5 + pct / 10);
  addXP(gain); bumpStreak(); save(); updateTop();
  toast(`Score saved: ${pct}%`);

  return gain;
}

/* ---------------- Synthèse vocale ---------------- */
let speakToken = 0;
function pickVoice() {
  const v = speechSynthesis.getVoices();
  return v.find(x => /en-GB/i.test(x.lang) && /Natural|Online|Google/i.test(x.name))
    || v.find(x => /en-GB/i.test(x.lang))
    || v.find(x => /^en/i.test(x.lang));
}
function speak(text, { rate = 1, onend } = {}) {
  if (!("speechSynthesis" in window)) { toast("Text-to-speech is not available in this browser"); onend && onend(); return; }
  speechSynthesis.cancel();
  const token = ++speakToken;
  const parts = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text]; // phrase par phrase (évite les coupures de Chrome)
  const voice = pickVoice();
  parts.forEach((p, i) => {
    const u = new SpeechSynthesisUtterance(p.trim());
    u.lang = "en-GB"; u.rate = rate; if (voice) u.voice = voice;
    if (i === parts.length - 1) u.onend = () => { if (token === speakToken && onend) onend(); };
    speechSynthesis.speak(u);
  });
}
function stopSpeak() { speakToken++; if ("speechSynthesis" in window) speechSynthesis.cancel(); }
if ("speechSynthesis" in window) speechSynthesis.getVoices();

function audioWidget(text, maxPlays = 2, withSpeed = false, onPlay = null) {
  const id = "a" + Math.random().toString(36).slice(2, 8);
  const html = `<div class="audio-box" id="${id}">
    <button class="play-btn" aria-label="Play audio">▶</button>
    <div class="wave">${"<i></i>".repeat(20)}</div>
    <div><b>Listen carefully</b><div class="muted small plays">${maxPlays > 0 ? maxPlays + " play(s) left" : "No plays left"}</div></div>
    ${withSpeed ? `<div class="spacer"></div><select class="speed" aria-label="Speed"><option value="0.8">Slow 0.8×</option><option value="1" selected>Normal 1×</option><option value="1.15">Fast 1.15×</option></select>` : ""}
  </div>`;
  const bind = () => {
    const box = $("#" + id); if (!box) return;
    let left = maxPlays, playing = false;
    const btn = $(".play-btn", box), wave = $(".wave", box), plays = $(".plays", box);
    if (left <= 0) btn.disabled = true;
    const end = () => { playing = false; btn.classList.remove("playing"); wave.classList.remove("playing-wave"); btn.textContent = "▶"; btn.disabled = left <= 0; };
    btn.onclick = () => {
      if (playing) { stopSpeak(); end(); return; }
      if (left <= 0) return;
      left--; onPlay && onPlay(); plays.textContent = left > 0 ? `${left} play(s) left` : "No plays left";
      playing = true; btn.classList.add("playing"); wave.classList.add("playing-wave"); btn.textContent = "■";
      const rate = withSpeed ? +$(".speed", box).value : 0.95;
      speak(text, { rate, onend: end });
    };
  };
  return { html, bind };
}

/* ---------------- Confettis ---------------- */
function confetti() { return;
  const c = $("#confetti"), ctx = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const colors = ["#5b4cf0", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#0ea5e9"];
  const P = Array.from({ length: 160 }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight / 3,
    vx: (Math.random() - .5) * 16, vy: Math.random() * -14 - 4, s: Math.random() * 8 + 4,
    r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: colors[Math.floor(Math.random() * colors.length)]
  }));
  let f = 0;
  (function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    P.forEach(p => { p.vy += .4; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); });
    if (++f < 180) requestAnimationFrame(tick); else ctx.clearRect(0, 0, c.width, c.height);
  })();
}

/* ---------------- Thème & barre du haut ---------------- */
function applyTheme() {
  const t = S.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.dataset.theme = t;
}
function toggleTheme() {
  S.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  save(); applyTheme(); updateTop();
}

const PAGE_TITLES = { dashboard: "Dashboard", grammar: "Grammar", vocab: "Vocabulary", reading: "Reading", listening: "Listening", writing: "Writing", speaking: "Speaking", progress: "My progress", toolkit: "Toolkit", books: "Collins books", book: "My study book", plans: "My plan", premium: "My plan", live: "Live classes", teach: "Teacher space", admin: "Admin", messages: "Messages", rank: "Weekly ranking", toefl: "TOEFL iBT", "toefl-test": "TOEFL test", "toefl-result": "TOEFL result", account: "My account", teacher: "Teacher correction" };
const brandHTML = `<a href="#/" class="brand"><span class="brand-logo">i</span><span>IELTS<b>Pro</b></span></a>`;

function updateTop() {
  const [route, p] = location.hash.replace(/^#\/?/, "").split("/");
  const isApp = !!S.level && (NEEDS_LEVEL.includes(route) || ["books", "book", "premium", "plans", "live", "teacher", "account", "teach", "admin", "messages", "rank", "toefl", "toefl-test", "toefl-result"].includes(route));
  document.body.classList.toggle("appmode", isApp);
  document.body.classList.toggle("public", !isApp);
  const dark = document.documentElement.dataset.theme === "dark";
  const themeBtn = prefsMenu(dark);

  if (isApp) {
    const L = lvl();
    const valid = MODULES.filter(m => validated(m.key)).length;
    const link = (r, icon, name, key, color) => {
      const active = r === route || (r === "book" && route === "book");
      const n = key ? itemsOf(key).length : 0, d = key ? doneCount(key) : 0;
      return `<a href="#/${r === "book" ? "book/" + S.level : r}" class="side-link ${active ? "active" : ""}" style="--mc:${color || "var(--accent)"}"><span class="side-ic">${ic(icon)}</span><span>${name}</span>${key ? `<span class="dot ${validated(key) ? "ok" : d ? "mid" : ""}">${d}/${n}</span>` : ""}</a>`;
    };
    $("#sidebar").innerHTML = `${brandHTML}
      <div class="side-label">General</div>
      ${link("dashboard", "grid", "Dashboard", null, "#8b5cf6")}
      ${link("progress", "chart", "My progress", null, "#10b981")}
      ${link("toolkit", "layers", "Toolkit", null, "#f43f5e")}
      ${link("book", "open", "My study book", null, "#e4002b")}
      ${link("books", "book", "Collins books", null, "#e4002b")}
      <div class="side-label">Premium</div>
      ${isAdmin() ? link("admin", "grid", "Admin dashboard", null, "#141414") : ""}
      ${isAdmin() || isTeacherAcc() ? link("teach", "group", "Teacher space", null, "#0ea5e9") : ""}
      ${link("toefl", "target", "TOEFL iBT", null, "#0f6fb5")}
      ${link("live", "play", "Live classes", null, "#e4002b")}
      ${PROFILE ? link("messages", "group", "Messages" + (window.__unread ? ` <b class="unread-dot">${window.__unread}</b>` : ""), null, "#0ea5e9") : ""}
      ${link("rank", "trophy", "Weekly ranking", null, "#f59e0b")}
      ${link("teacher", "pen", "Teacher correction", null, "#e4002b")}
      ${link("plans", "star", planRank() ? "My plan" : "Plans", null, "#e4002b")}
      <div class="side-label">${L.id} modules</div>
      ${MODULES.map(m => link(m.route, m.icon, m.name, m.key, m.color)).join("")}
      <div class="side-level">
        <div class="small" style="opacity:.9;font-weight:700">Current course</div>
        <div class="row" style="align-items:baseline;gap:8px"><span class="lv">${L.id}</span><b>${L.name}</b></div>
        <div class="bar"><div style="width:${valid / MODULES.length * 100}%"></div></div>
        <div class="row small"><span>${valid}/${MODULES.length} completed</span><div class="spacer"></div><a href="#/test">Retake the test</a></div>
      </div>`;
    $("#topbar").innerHTML = `<div class="page-title"><div class="crumb">${L.id} course · ${L.name}</div><h2>${PAGE_TITLES[route] || ""}</h2></div>
      <div class="top-actions">
        <span class="chip-stat fire" title="Study streak">${ic("calendar")}${S.streak.count} <span class="lbl">day${S.streak.count > 1 ? "s" : ""}</span></span>
        <span class="chip-stat xp" title="Activity points">${ic("chart")}${S.xp} <span class="lbl">pts</span></span>
        ${themeBtn}${fbUser ? `<a class="avatar" href="#/account" title="My account">${initials(fbUser.displayName || fbUser.email)}</a>` : `<a class="btn btn-ghost btn-sm" href="#/login">Log in</a>`}
      </div>`;
    $("#footer").innerHTML = `<div class="app-footer">IELTS Pro · made in Aïn Beïda by <a href="#/about">Solvarynlabs</a> · scores are estimates, not official results.</div>`;
  } else {
    $("#sidebar").innerHTML = "";
    const onHome = route === "";
    $("#topbar").innerHTML = `${brandHTML}
      <nav class="pubnav">${onHome ? [["format", "The exam"], ["score", "Score calculator"], ["criteres", "Criteria"], ["modules", "Practice"], ["faq", "FAQ"]].map(([id, n]) => `<button data-scroll="${id}">${n}</button>`).join("") : `<button data-go="">Home</button>`}<button data-go="books">Books</button><button data-go="about">About</button><button data-go="toefl" class="nav-toefl">TOEFL <em>new</em></button><button data-go="live">Live classes</button>${isAdmin() ? `<button data-go="admin">Admin</button>` : isTeacherAcc() ? `<button data-go="teach">Teacher space</button>` : `<button data-go="teach">Teach</button>`}<button data-go="plans" class="nav-premium">Plans</button></nav>
      <div class="top-actions">${themeBtn}${fbUser ? `<a class="avatar" href="#/account" title="My account">${initials(fbUser.displayName || fbUser.email)}</a>` : `<a class="btn btn-ghost btn-sm auth-link" href="#/login">Log in</a>`}
        ${S.level ? `<a class="btn btn-dark btn-sm" href="#/dashboard">My dashboard ${ic("arrow", "sm arrow")}</a>` : route === "test" ? "" : `<a class="btn btn-primary btn-sm" href="#/test">Take the test ${ic("arrow", "sm arrow")}</a>`}
      </div>`;
    $("#footer").innerHTML = onHome ? `<footer class="site-footer"><div class="wrap">
        <div class="foot-grid">
          <div>${brandHTML}${flagPair("foot")}<p style="max-width:320px;margin-top:14px">Complete IELTS Academic preparation: a placement test, a personalised course and progress tracking.</p></div>
          <div><h4>Get started</h4><a href="#/test">Placement test</a>${S.level ? `<a href="#/dashboard">Dashboard</a>` : ""}</div>
          <div><h4>Practice</h4><button data-scroll="modules">Reading & Listening</button><button data-scroll="modules">Writing</button><button data-scroll="modules">Speaking</button></div>
          <div><h4>Help</h4><button data-scroll="faq">FAQ</button><button data-scroll="levels">Levels</button><a href="#/about">About IELTS Pro</a></div>
        </div>
        <div class="foot-bottom"><span>© ${new Date().getFullYear()} IELTS Pro — made in Aïn Beïda, Algeria by <a href="#/about" style="color:#fff">Solvarynlabs</a>. An independent practice site, not affiliated with IELTS, the British Council, IDP or Cambridge.</span><span>Scores are estimates, not official results.</span></div>
      </div></footer>` : "";
  }
  bindPrefs();
}
const LANG_NAMES = { en: "English", fr: "Français", ar: "العربية" };
const globeSVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>`;
function prefsMenu(dark) {
  return `<div class="prefs">
    <button class="prefs-btn" id="prefsBtn" aria-haspopup="true" aria-expanded="false" aria-label="Language and display">${globeSVG}<span>${(typeof UI_LANG !== "undefined" ? UI_LANG : "en").toUpperCase()}</span><svg class="chev" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
    <div class="prefs-pop" id="prefsPop" hidden>
      <div class="prefs-label">Language</div>
      ${Object.keys(LANG_NAMES).map(k => `<button class="prefs-item ${typeof UI_LANG !== "undefined" && UI_LANG === k ? "on" : ""}" data-lang="${k}"><span>${LANG_NAMES[k]}</span>${typeof UI_LANG !== "undefined" && UI_LANG === k ? "✓" : ""}</button>`).join("")}
      <div class="prefs-sep"></div>
      <button class="prefs-item" id="themeBtn"><span>${dark ? "Light mode" : "Dark mode"}</span>${ic(dark ? "sun" : "moon", "sm")}</button>
      <button class="prefs-item install-btn" data-install><span>Install the app</span>📱</button>
    </div></div>`;
}
function bindPrefs() {
  const b = $("#prefsBtn"), pop = $("#prefsPop"); if (!b) return;
  const close = () => { pop.hidden = true; b.setAttribute("aria-expanded", "false"); };
  b.onclick = e => { e.stopPropagation(); pop.hidden = !pop.hidden; b.setAttribute("aria-expanded", String(!pop.hidden)); };
  $("#themeBtn").onclick = () => { close(); toggleTheme(); };
  document.addEventListener("click", e => { if (!e.target.closest(".prefs")) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}

/* Boutons de défilement et de navigation : une seule écoute globale,
   qui marche aussi pour les boutons affichés après le menu (contenu des pages). */
document.addEventListener("click", e => {
  const sc = e.target.closest("[data-scroll]");
  if (sc) {
    const id = sc.dataset.scroll;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (document.getElementById(id)) go(); else { location.hash = "#/"; setTimeout(go, 450); }
    return;
  }
  const g = e.target.closest("[data-go]");
  if (g) location.hash = "#/" + g.dataset.go;
});

/* ---------------- Animations : titres, barre de lecture, parallaxe ---------------- */
function splitTitles() {
  $$("h1.display", app).forEach(h => {
    if (h.dataset.split) return; h.dataset.split = 1;
    const words = h.textContent.trim().split(/\s+/);
    h.innerHTML = words.map((w, i) => `<span class="split-word"><span style="animation-delay:${.1 + i * .07}s">${esc(w)}</span></span>`).join(" ");
  });
}
addEventListener("scroll", () => {
  const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
  const bar = $("#scrollbar"); if (bar) bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
  $$(".hero-visual .hv-main, .exam-card img").forEach(el => {
    const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    el.style.translate = `0 ${((r.top + r.height / 2) - innerHeight / 2) * -0.06}px`;
  });
}, { passive: true });

/* ---------------- Animations : apparition au scroll, compteurs, ripple ---------------- */
let revealObs = null;
function initReveal() {
  revealObs && revealObs.disconnect();
  revealObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.dataset.count !== undefined) countUp(e.target);
    $$("[data-count]", e.target).forEach(countUp);
    revealObs.unobserve(e.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal, [data-count]", app).forEach(el => revealObs.observe(el));
}
function countUp(el) {
  if (el.dataset.counted) return; el.dataset.counted = 1;
  const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length, suf = el.dataset.suffix || "";
  const t0 = performance.now(), dur = 1400;
  (function f(t) { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = (end * e).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(f); })(t0);
}
document.addEventListener("pointerdown", e => {
  const b = e.target.closest(".btn"); if (!b) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), sp = document.createElement("span");
  sp.className = "ripple"; sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  b.appendChild(sp); setTimeout(() => sp.remove(), 650);
});
addEventListener("scroll", () => $("#topbar")?.classList.toggle("scrolled", scrollY > 10), { passive: true });

/* ---------------- Composants de quiz ---------------- */
function optionButtons(q) {
  return q.order.map((oi, k) => `<button class="option" data-oi="${oi}"><span class="key">${LETTERS[k]}</span><span>${esc(q.o[oi])}</span></button>`).join("");
}

// Quiz question par question avec correction immédiate
function stepQuiz(el, questions, onDone) {
  const qs = questions.map(prep); let i = 0, correct = 0;
  function show() {
    const q = qs[i];
    el.innerHTML = `<div class="card fade-in">
      <div class="test-head"><span class="tag">Question ${i + 1} / ${qs.length}</span><span class="muted small">✅ ${correct} correct</span></div>
      <div class="progress"><div style="width:${i / qs.length * 100}%"></div></div>
      <div class="question">${esc(q.q)}</div>
      <div class="options">${optionButtons(q)}</div>
      <div class="fb"></div>
      <p class="muted small" style="margin:14px 0 0">Tip: press <kbd>1</kbd>–<kbd>4</kbd> to answer and <kbd>Enter</kbd> to continue.</p>
    </div>`;
    $$(".option", el).forEach(b => b.onclick = () => answer(+b.dataset.oi));
  }
  function answer(oi) {
    const q = qs[i]; const ok = oi === q.a; if (ok) correct++;
    $$(".option", el).forEach(b => { b.disabled = true; const v = +b.dataset.oi; if (v === q.a) b.classList.add("correct"); else if (v === oi) b.classList.add("wrong"); });
    $(".fb", el).innerHTML = `<div class="explain ${ok ? "good" : "bad"}"><b>${ok ? "✅ Correct!" : "❌ Not quite."}</b> ${q.e ? esc(q.e) : ""}</div>
      <div class="row" style="margin-top:14px"><div class="spacer"></div><button class="btn btn-primary next">${i < qs.length - 1 ? "Next question →" : "See my score"}</button></div>`;
    $(".next", el).onclick = () => { i++; i < qs.length ? show() : onDone(Math.round(correct / qs.length * 100), correct, qs.length); };
  }
  show();
}

// Toutes les questions affichées, validation à la fin (Reading / Listening)
function formQuiz(el, questions, onSubmit) {
  const qs = questions.map(prep); const sel = {};
  el.innerHTML = qs.map((q, qi) => `<div class="qgroup card" style="margin-bottom:12px" data-qi="${qi}">
      <div style="font-weight:600;margin-bottom:10px">${qi + 1}. ${esc(q.q)}</div>
      <div class="options">${optionButtons(q)}</div></div>`).join("")
    + `<div class="row"><span class="muted small cnt">0 / ${qs.length} answered</span><div class="spacer"></div><button class="btn btn-primary submit" disabled>Check my answers</button></div>`;
  $$(".qgroup", el).forEach(g => {
    const qi = +g.dataset.qi;
    $$(".option", g).forEach(b => b.onclick = () => {
      sel[qi] = +b.dataset.oi;
      $$(".option", g).forEach(x => x.classList.toggle("selected", x === b));
      const n = Object.keys(sel).length;
      $(".cnt", el).textContent = `${n} / ${qs.length} answered`;
      $(".submit", el).disabled = n < qs.length;
    });
  });
  $(".submit", el).onclick = () => {
    let c = 0;
    $$(".qgroup", el).forEach(g => {
      const qi = +g.dataset.qi, q = qs[qi]; if (sel[qi] === q.a) c++;
      $$(".option", g).forEach(b => { b.disabled = true; b.classList.remove("selected"); const v = +b.dataset.oi;
        if (v === q.a) b.classList.add("correct"); else if (v === sel[qi]) b.classList.add("wrong"); });
    });
    $(".submit", el).closest(".row").remove();
    onSubmit(Math.round(c / qs.length * 100), c, qs.length);
  };
}

/* ---------------- Graphique (Writing Task 1) ---------------- */
function chartSVG(ch) {
  const W = 600, H = 320, L = 44, R = 12, T = 20, B = 70;
  const single = ch.years.length === 1;
  const palette = ["#6366f1", "#f59e0b", "#ec4899", "#10b981", "#06b6d4"];
  const colors = ["#fbbf24", "#6366f1", "#ec4899"];
  const max = ch.max || 100, unit = ch.unit || "";
  const gw = (W - L - R) / ch.series.length, bw = Math.min(single ? 60 : 30, (gw - 20) / ch.years.length);
  const y = v => T + (H - T - B) * (1 - v / max);
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Bar chart">`;
  for (let k = 0; k <= 5; k++) { const v = Math.round(max * k / 5 * 10) / 10; s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${v}${unit}</text>`; }
  ch.series.forEach((se, gi) => {
    const gx = L + gi * gw + (gw - bw * ch.years.length) / 2;
    se.values.forEach((v, yi) => {
      const x = gx + yi * bw;
      s += `<rect class="chart-bar" style="animation-delay:${(gi * 3 + yi) * 50}ms" x="${x}" y="${y(v)}" width="${bw - 4}" height="${y(0) - y(v)}" rx="6" fill="${single ? palette[gi % 5] : colors[yi]}"><title>${se.name} ${ch.years[yi]} : ${v}${unit}</title></rect>
            <text x="${x + (bw - 4) / 2}" y="${y(v) - 5}" text-anchor="middle" font-size="10" fill="var(--muted)">${v}</text>`;
    });
    s += `<text x="${L + gi * gw + gw / 2}" y="${H - B + 20}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text)">${se.name}</text>`;
  });
  const lx = W / 2 - ch.years.length * 40;
  if (!single) ch.years.forEach((yr, i) => { s += `<rect x="${lx + i * 80}" y="${H - 26}" width="14" height="14" rx="3" fill="${colors[i]}"/><text x="${lx + i * 80 + 20}" y="${H - 15}" font-size="12" fill="var(--text)">${yr}</text>`; });
  return s + "</svg>";
}

/* ---------------- Analyse Writing ---------------- */
const countWords = t => t.split(/\s+/).filter(w => /[a-z0-9]/i.test(w)).length; // comme à l'IELTS : les nombres comptent

function analyzeWriting(text, min, target = 7) {
  const lower = text.toLowerCase();
  const words = lower.match(/[a-z]+(?:'[a-z]+)?/g) || [];
  const wc = countWords(text);
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().split(/\s+/).length >= 3);
  const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 20).length;
  const avgSent = sentences.length ? wc / sentences.length : 0;
  const unique = new Set(words).size;
  const ttr = words.length ? unique / Math.sqrt(words.length * 2) : 0; // diversité lexicale corrigée (Guiraud)
  const longWords = words.filter(w => w.length >= 8).length;
  const has = w => new RegExp(`\\b${w.replace(/ /g, "\\s+")}\\b`).test(lower);
  const linkers = LINKERS.filter(has);
  const informal = INFORMAL.filter(has);
  const contractions = (lower.match(/\b\w+(n't|'re|'ll|'ve|'m|'d)\b/g) || []);
  const allVocab = LEVELS.slice(1).flatMap(l => l.vocab.flatMap(set => set.words).map(v => ({ w: v.w, lvl: l.id }))); // vocabulaire académique (B1+)
  const academic = allVocab.filter(v => lower.includes(v.w.slice(0, Math.max(5, v.w.length - 2))));
  const complex = [
    /\b(which|who|whose|whom)\b/g, /\b(is|are|was|were|been|be|being)\s+\w+ed\b/g, /\bif\b/g,
    /\b(although|whereas|while|despite|unless)\b/g, /\b(never|rarely|seldom|not only|only when|only after)\b\s+(do|does|did|have|has|had|is|are|was|were|can|could|should|would)\b/g
  ].reduce((n, r) => n + (lower.match(r) || []).length, 0);
  const clamp = x => Math.max(0, Math.min(1, x));
  const crit = {
    task: clamp(wc / min),
    coherence: (clamp(paragraphs / 4) + clamp(linkers.length / 8)) / 2,
    lexical: clamp((clamp((ttr - 4.5) / 3.5) + clamp((longWords / Math.max(1, words.length) - 0.06) / 0.16) + clamp(academic.length / 6)) / 3 - informal.length * 0.04 - contractions.length * 0.03),
    grammar: 0.65 * clamp(complex / Math.max(4, sentences.length * 0.7)) + 0.35 * (avgSent >= 12 && avgSent <= 26 ? 1 : avgSent >= 8 ? 0.6 : 0.3)
  };
  const raw = 3.5 + crit.task * 0.75 + crit.coherence * 1 + crit.lexical * 1.75 + crit.grammar * 1.5; // max 8.5
  const band = wc < 40 ? 3.5 : Math.round(raw * 2) / 2;
  const pctOut = Math.max(0, Math.min(100, Math.round((band - 3.5) / (target + 0.5 - 3.5) * 100))); // relatif à l'objectif du niveau
  const fb = [];
  fb.push(wc >= min ? ["✅", `Length OK: ${wc} words (min. ${min}).`] : ["⚠️", `Too short: ${wc} of ${min} words. Short answers lose marks for Task Achievement.`]);
  fb.push(paragraphs >= 4 ? ["✅", `${paragraphs} paragraphs: clear structure.`] : ["⚠️", `Only ${paragraphs} paragraph(s). Aim for an introduction, 2 body paragraphs and a conclusion (leave a blank line between them).`]);
  fb.push(linkers.length >= 6 ? ["✅", `Good range of linking words (${linkers.length}).`] : ["⚠️", `Few linking words (${linkers.length}). Try: however, moreover, as a result, whereas…`]);
  fb.push(avgSent > 28 ? ["⚠️", `Very long sentences (${avgSent.toFixed(0)} words on average): higher risk of errors. Split some of them.`] : avgSent < 10 ? ["⚠️", `Short sentences (${avgSent.toFixed(0)} words on average). Combine them with which, although, while…`] : ["✅", `Balanced sentence length (${avgSent.toFixed(0)} words on average).`]);
  fb.push(complex >= 5 ? ["✅", `Good range of complex structures (${complex} found: relative clauses, passives, conditionals…).`] : ["⚠️", `Few complex structures (${complex}). Add relative clauses, passives and conditionals.`]);
  fb.push(academic.length >= 4 ? ["✅", `Course vocabulary used: ${academic.length} word(s).`] : ["💡", `Reuse the vocabulary you have studied (${academic.length} word(s) found).`]);
  if (informal.length) fb.push(["⚠️", `Informal or vague words: ${informal.join(", ")}. Replace them with precise terms.`]);
  if (contractions.length) fb.push(["⚠️", `Avoid contractions in academic writing: ${[...new Set(contractions)].join(", ")}.`]);
  return { wc, paragraphs, sentences: sentences.length, avgSent, linkers, informal, academic, complex, crit, band, pct: pctOut, fb, ttr };
}

/* ---------------- Enregistreur (Speaking) ---------------- */
function recorder(el, { maxSec = 0, label = "🎙️ Start speaking", onResult } = {}) {
  el.innerHTML = `<div class="row"><button class="btn btn-primary rec">${label}</button><span class="status muted small"></span><div class="spacer"></div><span class="timer t">0:00${maxSec ? " / " + fmt(maxSec) : ""}</span></div>
    <div class="transcript" style="margin-top:12px"><span class="muted">Your answer will be transcribed here…</span></div><div class="res"></div>`;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const btn = $(".rec", el), status = $(".status", el), tr = $(".transcript", el), t = $(".t", el), res = $(".res", el);
  let rec = null, media = null, stream = null, chunks = [], running = false, startT = 0, finalText = "", iv = null;

  async function start() {
    running = true; finalText = ""; startT = Date.now(); res.innerHTML = "";
    btn.textContent = "⏹ Stop"; status.innerHTML = '<span class="rec-dot"></span> Recording…';
    tr.innerHTML = '<span class="muted">Speak in English…</span>';
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      media = new MediaRecorder(stream); chunks = [];
      media.ondataavailable = e => chunks.push(e.data); media.start();
    } catch { media = null; }
    if (SR) {
      rec = new SR(); rec.lang = "en-GB"; rec.continuous = true; rec.interimResults = true;
      rec.onresult = e => {
        let interim = "";
        for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) finalText += r[0].transcript + " "; else interim += r[0].transcript; }
        tr.innerHTML = esc(finalText) + `<span class="muted">${esc(interim)}</span>`;
      };
      rec.onend = () => { if (running) try { rec.start(); } catch { } };
      rec.onerror = e => { if (e.error === "not-allowed") status.textContent = "Microphone blocked — allow it in your browser."; };
      try { rec.start(); } catch { }
    } else {
      tr.innerHTML = '<span class="muted">Automatic transcription is not available here (use Chrome or Edge). Your voice is still recorded so you can listen back.</span>';
    }
    iv = setInterval(() => { const s = (Date.now() - startT) / 1000; t.textContent = fmt(s) + (maxSec ? " / " + fmt(maxSec) : ""); t.classList.toggle("low", maxSec && maxSec - s < 15); if (maxSec && s >= maxSec) stop(); }, 250);
  }
  function stop() {
    if (!running) return;
    running = false; clearInterval(iv); btn.textContent = "↻ Try again"; status.textContent = "Analysing…";
    try { rec && rec.stop(); } catch { }
    const dur = (Date.now() - startT) / 1000;
    const finish = url => setTimeout(() => showRes(url, dur), 700);
    if (media && media.state !== "inactive") {
      media.onstop = () => { stream.getTracks().forEach(x => x.stop()); finish(URL.createObjectURL(new Blob(chunks, { type: media.mimeType }))); };
      media.stop();
    } else finish(null);
  }
  function showRes(url, dur) {
    status.textContent = "";
    const text = finalText.trim(); const words = text.toLowerCase().match(/[a-z']+/g) || [];
    const wpm = dur > 5 ? Math.round(words.length / (dur / 60)) : 0;
    const lower = " " + text.toLowerCase() + " ";
    const fillers = FILLERS.reduce((n, f) => n + (lower.match(new RegExp(`\\b${f}\\b`, "g")) || []).length, 0);
    const unique = new Set(words).size;
    const linkers = LINKERS.filter(l => new RegExp(`\\b${l}\\b`).test(lower));
    let pct;
    if (words.length) {
      const fluency = Math.min(1, wpm / 120), fill = 1 - Math.min(1, fillers / Math.max(1, words.length) * 12), lex = Math.min(1, unique / Math.max(1, words.length) / 0.6), len = maxSec ? Math.min(1, dur / (maxSec * 0.75)) : 1;
      pct = Math.round((fluency + fill + lex + len) / 4 * 100);
    } else pct = dur >= 60 ? 70 : Math.round(dur / 60 * 70);
    res.innerHTML = `<div class="grid grid-4" style="margin-top:14px">
        <div class="metric"><div class="muted small">Duration</div><div class="v">${fmt(dur)}</div></div>
        <div class="metric"><div class="muted small">Words</div><div class="v">${words.length || "—"}</div></div>
        <div class="metric"><div class="muted small">Speed</div><div class="v">${wpm ? wpm + " <span class='small muted'>wpm</span>" : "—"}</div></div>
        <div class="metric"><div class="muted small">Fillers</div><div class="v">${words.length ? fillers : "—"}</div></div>
      </div>
      ${url ? `<div style="margin-top:12px"><div class="muted small">🔁 Listen back:</div><audio controls src="${url}" style="width:100%;margin-top:6px"></audio><a class="btn btn-ghost btn-sm" style="margin-top:8px" href="${url}" download="ielts-pro-speaking.webm">Download my recording</a></div>` : ""}
      <ul class="feedback-list" style="margin-top:12px">
        ${words.length ? `<li>${wpm >= 100 && wpm <= 170 ? "✅" : "⚠️"} Speed ${wpm} words/min — ideally between 110 and 160.</li>
        <li>${fillers <= 3 ? "✅" : "⚠️"} ${fillers} filler(s) (um, like, you know…). ${fillers > 3 ? "Replace them with a short pause." : ""}</li>
        <li>${linkers.length >= 2 ? "✅" : "💡"} Linking words used: ${linkers.length ? linkers.join(", ") : "none"}.</li>` : `<li>💡 No transcript: assess yourself by listening back. Did you speak without long pauses? Did you develop each point?</li>`}
        ${maxSec && dur < maxSec * 0.75 ? `<li>⚠️ You spoke for ${fmt(dur)}. In Part 2, try to keep going for 2 minutes.</li>` : ""}
      </ul>`;
    onResult && onResult({ pct, dur, words: words.length });
  }
  btn.onclick = () => running ? stop() : start();
  onLeave(() => {
    running = false; clearInterval(iv);
    try { rec && rec.abort(); } catch { }
    try { if (media && media.state !== "inactive") media.stop(); stream && stream.getTracks().forEach(x => x.stop()); } catch { }
  });
}

/* =========================================================
   VUES
   ========================================================= */

/* ---------- Expertise IELTS : format, barème, critères ---------- */
const EXAM_FORMAT = [
  ["listening", "#ec4899", "Listening", "30 min (+10 min transfer time on paper, 2 min on computer)", "40 questions · 4 parts", "Conversations and monologues from everyday and academic life. You hear each recording once."],
  ["reading", "#10b981", "Reading", "60 min", "40 questions · 3 passages", "Academic texts (journals, books, newspapers) of increasing difficulty, about 2,700 words in total."],
  ["writing", "#f97316", "Writing", "60 min", "2 tasks", "Task 1: describe a graph or a process (150 words, ~20 min). Task 2: an argumentative essay (250 words, ~40 min). Task 2 counts double."],
  ["speaking", "#06b6d4", "Speaking", "11–14 min", "3 parts", "A face-to-face interview with an examiner: personal questions, a 2-minute talk, then a discussion."]
];
const LR_TABLE = { // barème indicatif (Academic) — score brut sur 40 → band
  listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0]],
  reading: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0]]
};
const rawToBand = (skill, raw) => LR_TABLE[skill].find(([min]) => raw >= min)[1];
const overallBand = arr => { const avg = arr.reduce((a, b) => a + b, 0) / arr.length; const f = avg - Math.floor(avg); return Math.floor(avg) + (f < .25 ? 0 : f < .75 ? .5 : 1); };
const CRITERIA = {
  writing: [
    ["Task Achievement / Response", "Answer every part of the question, with a clear position (Task 2) or an overview of the main trends (Task 1)."],
    ["Coherence & Cohesion", "Logical paragraphs, one central idea per paragraph, and a range of linking words used appropriately."],
    ["Lexical Resource", "Precise, varied vocabulary, natural collocations and few errors in spelling or word formation."],
    ["Grammatical Range & Accuracy", "A mix of simple and complex sentences, with most sentences free of errors."]
  ],
  speaking: [
    ["Fluency & Coherence", "Speak at length without noticeable effort, with little hesitation and well-connected ideas."],
    ["Lexical Resource", "Discuss a range of topics with flexible vocabulary, including idiomatic language and paraphrasing."],
    ["Grammatical Range & Accuracy", "Use complex structures with ease and make few errors."],
    ["Pronunciation", "Be understood without effort: sounds, word stress, intonation. Your accent itself is not penalised."]
  ]
};
const BANDS = [
  [9, "Expert user", "Full command of the language: accurate, fluent and fully understood."],
  [8, "Very good user", "Fully operational command with only occasional inaccuracies, mostly in unfamiliar situations."],
  [7, "Good user", "Operational command with some errors; handles detailed reasoning well."],
  [6, "Competent user", "Generally effective command despite errors; comfortable in familiar situations."],
  [5, "Modest user", "Partial command; copes with overall meaning but makes many mistakes."],
  [4, "Limited user", "Basic competence limited to familiar situations; frequent problems in understanding."]
];

function calculatorHTML() {
  return `<div class="calc card" id="calc">
    <div class="calc-grid">
      <label class="calc-field" style="--mc:#ec4899"><span>Listening <small>correct answers / 40</small></span><input type="range" min="0" max="40" value="30" data-k="listening"><b data-o="listening"></b></label>
      <label class="calc-field" style="--mc:#10b981"><span>Reading <small>correct answers / 40</small></span><input type="range" min="0" max="40" value="28" data-k="reading"><b data-o="reading"></b></label>
      <label class="calc-field" style="--mc:#f97316"><span>Writing <small>estimated band</small></span><input type="range" min="4" max="9" step="0.5" value="6" data-k="writing"><b data-o="writing"></b></label>
      <label class="calc-field" style="--mc:#06b6d4"><span>Speaking <small>estimated band</small></span><input type="range" min="4" max="9" step="0.5" value="6.5" data-k="speaking"><b data-o="speaking"></b></label>
    </div>
    <div class="calc-result"><div><div class="small">Overall band score</div><div class="calc-band" id="calcOut" data-x="">—</div></div><div class="calc-explain small" id="calcExp"></div></div>
    <p class="muted small" style="margin:12px 0 0">Listening/Reading conversion is approximate (Academic) and varies slightly between test versions. The overall score is the average of the 4 sections, rounded to the nearest half band (x.25 → x.5 and x.75 → x+1).</p>
  </div>`;
}
function bindCalculator(root = document) {
  const calc = $("#calc", root); if (!calc) return;
  const upd = () => {
    const v = {}; $$("input[type=range]", calc).forEach(i => v[i.dataset.k] = +i.value);
    const b = { listening: rawToBand("listening", v.listening), reading: rawToBand("reading", v.reading), writing: v.writing, speaking: v.speaking };
    $("[data-o=listening]", calc).textContent = `${v.listening}/40 → ${b.listening.toFixed(1)}`;
    $("[data-o=reading]", calc).textContent = `${v.reading}/40 → ${b.reading.toFixed(1)}`;
    $("[data-o=writing]", calc).textContent = b.writing.toFixed(1);
    $("[data-o=speaking]", calc).textContent = b.speaking.toFixed(1);
    const avg = (b.listening + b.reading + b.writing + b.speaking) / 4, ov = overallBand(Object.values(b));
    const co = $("#calcOut"); if (co.textContent !== ov.toFixed(1)) { co.textContent = ov.toFixed(1); co.classList.remove("bump"); void co.offsetWidth; co.classList.add("bump"); }
    $("#calcExp").innerHTML = `(${b.listening} + ${b.reading} + ${b.writing} + ${b.speaking}) ÷ 4 = <b>${avg.toFixed(3)}</b> → rounded to <b>${ov.toFixed(1)}</b><br>Level: <b>${BANDS.find(x => ov >= x[0])?.[1] || "Limited user"}</b>`;
  };
  $$("input[type=range]", calc).forEach(i => i.addEventListener("input", upd)); upd();
}
function examSectionsHTML() {
  const durs = { listening: ["30", "min"], reading: ["60", "min"], writing: ["60", "min"], speaking: ["11–14", "min"] };
  const ladderRows = [9, 8.5, 8, 7.5, 7, 6.5, 6, 5.5, 5, 4.5, 4].map((b, k) => {
    const r = s => { const t = LR_TABLE[s], i = t.findIndex(x => x[1] === b); return i <= 0 ? `${t[i][0]}–40` : `${t[i][0]}–${t[i - 1][0] - 1}`; };
    return `<div class="rung"><span class="b">${b.toFixed(1)}</span><div class="track"><div class="fill" style="--w:${30 + (b - 4) / 5 * 70}%;--dd:${k * .07}s">Listening ${r("listening")} · Reading ${r("reading")}</div></div></div>`;
  }).join("");
  return `
    <section class="sec" id="format">
      <div class="wrap">
        <div class="sec-head reveal"><span class="eyebrow">The exam</span><h2>The four sections of IELTS Academic</h2><p>About 2 hours 45 minutes in total. Listening, Reading and Writing are taken on the same day with no break; Speaking can be up to 7 days before or after. Hover over a section to see the details.</p></div>
        <div class="exam-cards">
          ${EXAM_FORMAT.map(([k, c, n, d, q, t], i) => `<article class="exam-card reveal" style="--d:${i * .12}s">
            <img src="${photo(k, 700)}" alt="" loading="lazy">
            <div><div class="dur">${durs[k][0]}<small>${durs[k][1]}</small></div><h3>${n}</h3><div class="q">${q}</div><div class="more">${t}</div></div>
          </article>`).join("")}
        </div>
      </div>
    </section>

    <section class="sec sec-dark" id="score">
      <div class="wrap">
        <div class="grid grid-2" style="align-items:start;gap:60px">
          <div class="reveal">
            <span class="eyebrow">The score</span><h2 class="h2-sec">From correct answers to a band score</h2>
            <p class="muted">Each section is scored from 0 to 9 in half bands. In Listening and Reading, your correct answers out of 40 are converted using this scale. In Writing and Speaking, the examiner scores four equally weighted criteria.</p>
            <div class="ladder">${ladderRows}</div>
          </div>
          <div class="reveal" style="--d:.15s">
            <span class="eyebrow">Simulator</span><h2 class="h2-sec">Calculate your overall score</h2>
            <p class="muted">Move the sliders: the overall score is the average of the four sections, rounded to the nearest half band.</p>
            ${calculatorHTML()}
          </div>
        </div>
      </div>
    </section>

    <section class="sec" id="criteres">
      <div class="wrap">
        <div class="sec-head reveal"><span class="eyebrow">The criteria</span><h2>What examiners look for</h2><p>Writing and Speaking are marked on four public criteria, each worth 25%. Every exercise on this site is built around them.</p></div>
        <div class="crit-wrap">
          ${["writing", "speaking"].map((k, j) => `<div class="crit-col reveal" style="--d:${j * .15}s"><h3>${k === "writing" ? "Writing" : "Speaking"}</h3>
            ${CRITERIA[k].map(([n, d], i) => `<button class="crit" data-crit="${k}:${i}"><span class="crit-n">0${i + 1}</span><div><b>${n}</b><p>${d}</p></div><span class="crit-go">Explore ${ic("arrow", "sm")}</span></button>`).join("")}
          </div>`).join("")}
        </div>
      </div>
    </section>

    <section class="sec sec-grey" id="bands">
      <div class="wrap">
        <div class="sec-head reveal"><span class="eyebrow">The scale</span><h2>What does each band mean?</h2><p>Most universities in the UK, Australia and Canada ask for 6.0 to 7.0, often with a minimum in each section. Always check the exact requirement for your programme.</p></div>
        <div class="band-scroller reveal">
          ${BANDS.map(([b, n, d]) => `<div class="band-card"><div class="num">${b}</div><b>${n}</b><p>${d}</p></div>`).join("")}
        </div>
      </div>
    </section>`;
}

function viewHome() {
  const has = !!S.level;
  const exercises = LEVELS.reduce((n, l) => n + allItemsCount(l), 0);
  const words = LEVELS.reduce((n, l) => n + l.vocab.reduce((a, s) => a + s.words.length, 0), 0);
  const features = [
    ["reading", "#10b981", "open", "Reading", "Reading", "12 exam-style passages with the most common question types: multiple choice, True / False / Not Given and detailed comprehension. The timer follows the real pace (about 20 minutes per passage).", ["Every question corrected", "Built-in highlighter", "Suggested time per passage"], ["Reading 30/40", "≈ band 7.0"]],
    ["listening", "#ec4899", "headphones", "Listening", "Listening", "12 recordings in British English: announcements, conversations and lectures. You practise the classic traps, such as speakers correcting themselves and distractors.", ["Adjustable speed", "Limited number of plays", "Transcript after marking"], ["Listening 32/40", "≈ band 7.5"]],
    ["writing", "#f97316", "pen", "Writing", "Writing", "12 Task 1 (graphs) and Task 2 (essays) questions to write under time pressure. Each answer is analysed against the four official criteria and compared with a model answer.", ["Word counter and timer", "Analysis on the 4 criteria", "A model answer for every task"], ["Task 2", "4 criteria scored"]],
    ["speaking", "#06b6d4", "mic", "Speaking", "Speaking", "12 Part 2 cue cards and more than 50 Part 1 and 3 questions. One minute to prepare, two minutes to speak, then your transcript, speaking speed and a recording of your voice.", ["Live transcription", "Speed and fillers measured", "Play back your recording"], ["Part 2", "1 min + 2 min"]]
  ];
  const faq = [
    ["Academic or General Training: which one should I prepare?", "Academic is required for university study and some professional registrations. General Training is mainly for migration and work. Listening and Speaking are the same; Reading and Writing are different. This site prepares you for Academic."],
    ["Is the placement test score official?", "No. It is an estimate based on 21 questions weighted by difficulty. It helps choose your course; it does not replace the real exam."],
    ["How long does it take to improve by half a band?", "It depends on your starting level and how much you study. The higher you go, the longer it takes: moving from 6.5 to 7 usually needs more work than from 5 to 5.5. Regular daily practice works better than long, occasional sessions."],
    ["Which section loses candidates the most marks?", "For most candidates it is Writing: no overview in Task 1, an unclear position in Task 2, and repeated errors (articles, plurals, prepositions). The Toolkit explains them in detail."],
    ["Does Speaking practice work in every browser?", "Voice recording works everywhere. Automatic transcription works in Chrome and Edge."],
    ["Do I need an account?", "No. Your progress is saved in your browser. Always use the same browser to find it again."]
  ];
  app.innerHTML = `
  <div class="wrap">
    <section class="hero2">
      <div class="stagger">
        <span class="eyebrow">IELTS Academic preparation</span>
        <h1 class="display">Prepare for IELTS the way examiners mark it.</h1>
        <p class="lead">A 15-minute placement test or 5 full timed tests (Listening, Reading, Grammar, Writing), then ${exercises} corrected exercises aligned with the official marking criteria, from band 4 to band 8.</p>
        <div class="row" style="margin-top:30px">
          ${has ? `<a class="btn btn-primary btn-lg" href="#/dashboard">Continue my course ${ic("arrow", "arrow")}</a><a class="btn btn-ghost btn-lg" href="#/test">Take a full test</a>`
                : `<a class="btn btn-primary btn-lg" href="#/test">Take the placement test ${ic("arrow", "arrow")}</a><a class="btn btn-ghost btn-lg" href="#/test">5 full tests</a>`}
        </div>
        <div class="hero-facts">
          <div><b>5</b><span>full timed placement tests</span></div>
          <div><b>${exercises}</b><span>corrected exercises</span></div>
          <div><b>4</b><span>official criteria analysed</span></div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hv-shape"></div>
        <img class="hv-main" src="${photo("hero", 900)}" alt="Big Ben and a red London bus">
        <img class="hv-small hv-a" src="${photo("smileA", 400)}" alt="">
        <img class="hv-small hv-b" src="${photo("smileB", 400)}" alt="">
        <div class="float-card fc1"><span class="ic-box" style="--mc:#ec4899;width:40px;height:40px">${ic("headphones", "sm")}</span><div><span class="muted small">Listening 32/40</span><b>Band 7.5</b></div></div>
        <div class="float-card fc2"><span class="ic-box" style="--mc:#f97316;width:40px;height:40px">${ic("pen", "sm")}</span><div><span class="muted small">Writing Task 2</span><b>268 words</b></div></div>
        <div class="float-card fc3"><span class="ic-box" style="--mc:#10b981;width:40px;height:40px">${ic("target", "sm")}</span><div><span class="muted small">Score global</span><b>7.0</b></div></div>
      </div>
    </section>

    <section class="stats-band reveal">
      <div style="--mc:#6366f1"><div class="n" data-count="16">0</div><div class="l">grammar lessons</div></div>
      <div style="--mc:#f59e0b"><div class="n" data-count="${words}">0</div><div class="l">academic words</div></div>
      <div style="--mc:#10b981"><div class="n" data-count="24">0</div><div class="l">passages and recordings</div></div>
      <div style="--mc:#ec4899"><div class="n" data-count="24">0</div><div class="l">writing and speaking tasks</div></div>
    </section>


    <section class="toefl-band reveal">
      <div class="tb-badge">NEW</div>
      <div class="tb-copy"><span class="eyebrow">TOEFL iBT · 2026 format</span><h2>Preparing for TOEFL too?</h2>
        <p>Two complete practice tests with the 12 new task types — Complete the Words, Build a Sentence, Listen and Repeat, Take an Interview… — and your band from 1 to 6 for each section.</p></div>
      <div class="tb-scale">${[["1–2", "A1–A2"], ["3", "B1"], ["4", "B2"], ["5", "C1"], ["6", "C2"]].map(([b, c]) => `<div><b>${b}</b><span>${c}</span></div>`).join("")}</div>
      <a class="btn btn-primary btn-lg" href="#/toefl">Discover TOEFL ${ic("arrow", "arrow")}</a>
    </section>

    <section class="route reveal">
      <div class="route-copy">
        <span class="eyebrow">From Algeria to the UK</span>
        <h2>Your path to a British university starts here</h2>
        <p>IELTS Pro is built for Algerian students preparing for study in the United Kingdom: an English-only course, real exam formats and British English audio.</p>
        <div class="route-facts">
          <div><b>≈ 1,850 km</b><span>Aïn Beïda → London</span></div>
          <div><b>6.0 – 7.0</b><span>band most UK universities ask for</span></div>
        </div>
      </div>
      <div class="route-visual">
        <div class="route-node">
          <span class="route-flag">${flagDZ()}</span>
          <b>Aïn Beïda</b><small>Algeria</small>
        </div>
        <svg class="route-svg" viewBox="0 0 300 120" aria-hidden="true">
          <path id="routePath" d="M10 100 C 90 -10, 210 -10, 290 100" fill="none" stroke="var(--line-2)" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round"/>
          <path d="M10 100 C 90 -10, 210 -10, 290 100" fill="none" stroke="var(--red)" stroke-width="2.5" class="route-line"/>
          <g class="plane"><path d="M-9 -2 L4 -2 L9 0 L4 2 L-9 2 L-6 0 Z M-2 -2 L-5 -9 L-2 -9 L4 -2 Z M-2 2 L-5 9 L-2 9 L4 2 Z" fill="var(--red)"/>
            <animateMotion dur="4.5s" repeatCount="indefinite" rotate="auto"><mpath href="#routePath"/></animateMotion></g>
        </svg>
        <div class="route-node">
          <span class="route-flag">${flagUK()}</span>
          <b>London</b><small>United Kingdom</small>
        </div>
      </div>
    </section>
    <a class="made-strip reveal" href="#/about">
      ${stampSVG("stampStrip")}
      <div><b>Made in Aïn Beïda, Algeria — by Solvarynlabs</b><span>A free IELTS coach designed and built in eastern Algeria. Discover the project and share it with your friends.</span></div>
      <span class="btn btn-primary">Discover ${ic("arrow", "arrow")}</span>
    </a>
  </div>
    ${examSectionsHTML()}
  <div class="wrap">

    <section class="sec" id="modules" style="padding-top:0">
      <div class="sec-head reveal"><span class="eyebrow">Practice</span><h2>Every section, with real question formats</h2><p>On top of grammar (16 lessons) and vocabulary (${words} words in flashcards), every level covers all four sections.</p></div>
      ${features.map(([img, color, icon, tag, title, text, list, badge], fi) => `
        <div class="feature-row" style="--mc:${color}">
          <div class="fr-media reveal from-left">
            <div class="fr-blob"></div>
            <img src="${photo(img, 1000)}" alt="${tag}" loading="lazy">
            <div class="float-card badge-float"><span class="ic-box" style="width:40px;height:40px">${ic(icon, "sm")}</span><div><b>${badge[0]}</b><span class="muted small">${badge[1]}</span></div></div>
          </div>
          <div class="fr-text reveal from-right">
            <span class="mc-ic">${ic(icon, "lg")}</span>
            <h3 data-n="0${fi + 1} — ${tag.toUpperCase()}">${title}</h3><p>${text}</p>
            <ul class="checks">${list.map(x => `<li><button class="check-btn" data-demo="${img}" title="See it in action">${x}<span class="ck-arrow">${ic("arrow", "sm")}</span></button></li>`).join("")}</ul>
            <div class="row fr-actions">
              <button class="btn btn-primary" data-start="${img}">Start ${tag} practice ${ic("arrow", "arrow")}</button>
              <button class="btn btn-ghost" data-demo="${img}">${ic("play", "sm")} Try a sample</button>
            </div>
          </div>
        </div>`).join("")}
    </section>

    <section class="sec" id="levels" style="padding-top:0">
      <div class="sec-head reveal"><span class="eyebrow">The courses</span><h2>Four levels, from band 4 to band 8</h2><p>The test places you automatically. Each course contains ${allItemsCount(LEVELS[0])} exercises; you move up once every exercise reaches 70%.</p></div>
      <div class="level-cards">
        ${LEVELS.map((l, i) => `<div class="level-card reveal" style="--c:${l.solid};--d:${i * .1}s;background:${l.solid}">
          <div class="lv">${l.id}</div>
          <span class="band">Band ${l.band}</span>
          <h3>${l.name}</h3><p>${l.goal}</p>
          <div class="lc-count">Target: band ${l.target.toFixed(1)}</div></div>`).join("")}
      </div>
    </section>

    <section class="books-teaser reveal">
      <div><span class="eyebrow">Revise with books</span><h2>Collins English for IELTS</h2><p>Which Collins book to choose for your band, what each one covers, and how to combine it with the exercises on this site.</p>
        <a class="btn btn-primary" href="#/books">See the Collins books ${ic("arrow", "arrow")}</a></div>
      <div class="bt-stack">${BOOKS.filter((b, i) => [0, 4, 6, 10].includes(i)).map((b, i) => `<div class="mini-cover" style="--bc:${b.color};--i:${i}"><span>${esc(b.series)}</span><b>${esc(b.title)}</b></div>`).join("")}</div>
    </section>

    <section class="sec" id="faq" style="padding-top:0">
      <div class="sec-head center reveal"><span class="eyebrow">FAQ</span><h2>What candidates ask us</h2></div>
      <div class="faq reveal">${faq.map(([q, a], i) => `<details ${i === 0 ? "open" : ""}><summary>${q}<span class="pm">${ic("plus", "sm")}</span></summary><div class="ans">${a}</div></details>`).join("")}</div>
    </section>

    <section class="cta-band reveal zoom">
      <img src="${photo("friends", 1600)}" alt="" loading="lazy">
      <div>
        <span class="eyebrow" style="color:#fff">Get started</span>
        <h2>Know your level before you revise.</h2>
        <p>21 questions, about 15 minutes, a detailed result for each skill and a course that fits you.</p>
        <div class="row" style="margin-top:24px">
          <a class="btn btn-white btn-lg" href="#/${has ? "dashboard" : "test"}">${has ? "My dashboard" : "Take the test"} ${ic("arrow", "arrow")}</a>
          <button class="btn btn-outline-white btn-lg" data-scroll="score">Calculate my score</button>
        </div>
      </div>
    </section>
  </div>`;
  $$(".faq details").forEach(d => d.addEventListener("toggle", () => { if (d.open) $$(".faq details").forEach(o => o !== d && (o.open = false)); }));
  bindCalculator(app); bindCriteria(app);
  $$("[data-demo]", app).forEach(b => b.onclick = () => openDemo(b.dataset.demo));
  $$("[data-start]", app).forEach(b => b.onclick = () => startModule(b.dataset.start));
}

/* ---------------- Fenêtre (modal) ---------------- */
function openModal(html, cls = "") {
  closeModal();
  const m = document.createElement("div");
  m.id = "modal"; m.className = "modal " + cls;
  m.innerHTML = `<div class="modal-backdrop" data-close></div><div class="modal-box" role="dialog" aria-modal="true"><button class="icon-btn modal-x" data-close aria-label="Close">${ic("plus", "sm")}</button>${html}</div>`;
  document.body.appendChild(m); document.body.style.overflow = "hidden";
  requestAnimationFrame(() => m.classList.add("open"));
  $$("[data-close]", m).forEach(x => x.onclick = closeModal);
  const esc = e => { if (e.key === "Escape") closeModal(); };
  document.addEventListener("keydown", esc); m._esc = esc;
  return m;
}
function closeModal() {
  const m = $("#modal"); if (!m) return;
  stopSpeak(); clearInterval(m._iv);
  document.removeEventListener("keydown", m._esc);
  m.remove(); document.body.style.overflow = "";
}

// Ouvrir un module : directement si un niveau est choisi, sinon choix du niveau
function startModule(key) {
  if (S.level) { location.hash = `#/${key}/${firstTodo(key)}`; return; }
  const m = openModal(`<div class="modal-head" style="--img:url('${photo(key, 900)}')"><span class="eyebrow">${modOf(key).name} practice</span><h2>Choose your level first</h2><p>Take the 15-minute placement test, or pick a level yourself if you already know it.</p></div>
    <div class="modal-body">
      <div class="lvl-pick">${LEVELS.map(l => `<button class="lvl-opt" data-lv="${l.id}"><b>${l.id}</b><span>${l.name}</span><small>Band ${l.band}</small></button>`).join("")}</div>
      <div class="row" style="margin-top:20px"><a class="btn btn-primary" href="#/test" data-close>Take the placement test ${ic("arrow", "arrow")}</a><button class="btn btn-ghost" data-demo-in="${key}">${ic("play", "sm")} Try a sample first</button></div>
    </div>`);
  $$("[data-lv]", m).forEach(b => b.onclick = () => { S.level = b.dataset.lv; save(); closeModal(); location.hash = `#/${key}/0`; });
  $$("a[data-close]", m).forEach(a => a.onclick = () => closeModal());
  $("[data-demo-in]", m).onclick = () => openDemo(key);
}

// Mini-exercices interactifs
function openDemo(key) {
  const L = lvl() || LEVELS[1];
  const head = (title, sub) => `<div class="modal-head" style="--img:url('${photo(key, 900)}')"><span class="eyebrow">Sample · ${modOf(key).name}</span><h2>${title}</h2><p>${sub}</p></div>`;
  const foot = `<div class="modal-foot"><span class="muted small">This is a short sample. The full module has ${itemsOf(key, L).length} ${modOf(key).unit}s per level.</span><button class="btn btn-primary" data-go-mod>Open the full ${modOf(key).name} module ${ic("arrow", "arrow")}</button></div>`;
  let body = "", m;
  if (key === "reading") {
    const R = L.reading[0];
    body = head(esc(R.title), "Read the extract, answer the question, and try the highlighter: select any words in the text.") +
      `<div class="modal-body demo-split"><div class="passage demo-passage" id="dPas">${paras(R.text.split(/\n\s*\n/).slice(0, 2).join("\n\n"))}</div><div id="dQ"></div></div>` + foot;
    m = openModal(body, "wide");
    const pas = $("#dPas", m);
    pas.addEventListener("mouseup", () => { const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return; try { s.getRangeAt(0).surroundContents(document.createElement("mark")); } catch { } s.removeAllRanges(); });
    pas.addEventListener("click", e => { if (e.target.tagName === "MARK") e.target.replaceWith(...e.target.childNodes); });
    stepQuiz($("#dQ", m), [R.questions[0], R.questions[1]], (pct, c, n) => { $("#dQ", m).innerHTML = demoResult(pct, c, n); });
  }
  if (key === "listening") {
    const Li = L.listening[0]; const a = audioWidget(Li.script, 3, true);
    body = head(esc(Li.title), "Press play, listen carefully, then answer. Choose a slower speed if you need it.") +
      `<div class="modal-body">${a.html}<div id="dQ" style="margin-top:18px"></div><div id="dScript"></div></div>` + foot;
    m = openModal(body);
    a.bind();
    stepQuiz($("#dQ", m), [Li.questions[0], Li.questions[1]], (pct, c, n) => {
      $("#dQ", m).innerHTML = demoResult(pct, c, n);
      $("#dScript", m).innerHTML = `<h3 style="margin-top:18px">Transcript</h3><div class="passage" style="max-height:220px">${esc(Li.script)}</div>`;
    });
  }
  if (key === "writing") {
    const W = L.writing.find(w => w.chart) || L.writing[0];
    body = head(esc(W.type), "Start the timer and write a few sentences. The word counter updates as you type.") +
      `<div class="modal-body demo-split"><div><p class="demo-prompt">${esc(W.prompt)}</p>${W.chart ? chartSVG(W.chart) : ""}</div>
        <div><div class="row" style="margin-bottom:10px"><button class="btn btn-ghost btn-sm" id="dT">${ic("play", "sm")} Start 5-minute timer</button><span class="timer" id="dTime">5:00</span></div>
        <textarea id="dTxt" style="min-height:220px" placeholder="Write your introduction here…"></textarea>
        <div class="row" style="margin-top:10px"><span class="tag" id="dWc">0 words</span><span class="muted small" id="dTip">Tip: paraphrase the task in your first sentence.</span></div></div></div>` + foot;
    m = openModal(body, "wide");
    const ta = $("#dTxt", m);
    ta.oninput = () => { const n = countWords(ta.value); $("#dWc", m).textContent = `${n} word${n === 1 ? "" : "s"}`; $("#dWc", m).className = "tag " + (n >= 40 ? "good" : n >= 20 ? "warn" : ""); if (n >= 40) $("#dTip", m).textContent = "Good start! In the full module you get an analysis on the 4 criteria."; };
    let left = 300;
    $("#dT", m).onclick = () => { if (m._iv) return; ta.focus(); m._iv = setInterval(() => { left--; const t = $("#dTime", m); if (!t) return; t.textContent = fmt(left); t.classList.toggle("low", left < 30); if (left <= 0) { clearInterval(m._iv); toast("Time is up!"); } }, 1000); };
  }
  if (key === "speaking") {
    const card = L.speaking.cards[0];
    body = head("Part 2 cue card", "Read the card, prepare for one minute, then speak. You can record yourself in the full module.") +
      `<div class="modal-body demo-split"><div class="cue-card"><span class="tag warn">Cue card</span><h2 style="margin-top:12px">${esc(card.topic)}</h2><div class="muted">You should say:</div><ul>${card.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <button class="btn btn-ghost btn-sm" id="dSay">${ic("volume", "sm")} Listen to the task</button></div>
        <div style="text-align:center"><div class="muted small" style="font-weight:700">Preparation time</div><div class="big-timer" id="dPrep">1:00</div>
        <div class="prep-ring"><div id="dBar"></div></div>
        <button class="btn btn-primary" id="dGo" style="margin-top:16px">${ic("play", "sm")} Start preparation</button>
        <textarea id="dNotes" style="min-height:110px;margin-top:16px" placeholder="Your key words…"></textarea></div></div>` + foot;
    m = openModal(body, "wide");
    $("#dSay", m).onclick = () => speak(card.topic + " You should say: " + card.points.join(", "), { rate: .95 });
    let left = 60;
    $("#dGo", m).onclick = () => { if (m._iv) return; $("#dNotes", m).focus(); m._iv = setInterval(() => { left--; const t = $("#dPrep", m); if (!t) return; t.textContent = fmt(left); $("#dBar", m).style.width = ((60 - left) / 60 * 100) + "%"; if (left <= 0) { clearInterval(m._iv); t.textContent = "Speak!"; toast("Now speak for 1–2 minutes."); } }, 1000); };
  }
  $("[data-go-mod]", m).onclick = () => { closeModal(); startModule(key); };
}
function demoResult(pct, c, n) {
  return `<div class="demo-result fade-in"><div class="score-big" style="color:${pctColor(pct)}">${c}/${n}</div><p>${pct === 100 ? "Excellent — both answers correct." : "Check the corrections above, then try the full module."}</p></div>`;
}

/* ---------- Test de niveau ---------- */
let T = null;
function viewTest() {
  stopSpeak();
  const done = S.fullTests || {};
  app.innerHTML = `<div class="wrap" style="padding-top:30px;padding-bottom:60px"><div class="card test-intro">
    <div class="ti-img"><img src="${photo("test", 1100)}" alt="London"></div>
    <div class="ti-body stagger">
      <span class="eyebrow">Placement test</span>
      <h1 class="display" style="font-size:clamp(2.4rem,4.5vw,3.4rem);margin:12px 0">Find your <em>band score.</em></h1>
      <p class="muted">Answer honestly, without a dictionary. If you are unsure, go with your first instinct.</p>
      <div class="grid grid-2" style="margin:22px 0;gap:10px">
        ${["grammar", "vocab", "reading", "listening"].map(s => `<div class="metric row" style="gap:12px"><span class="ic-box" style="width:38px;height:38px">${ic(ICONS[s])}</span><div><b>${SKILL_NAMES[s]}</b><div class="muted small">${PLACEMENT.questions.filter(q => q.s === s).length} questions</div></div></div>`).join("")}
      </div>
      <div class="hero-meta" style="margin:0 0 24px"><span>${ic("clock", "sm")} About 15 min</span><span>${ic("volume", "sm")} Turn your sound on</span></div>
      <button class="btn btn-primary btn-lg" id="startTest">Start the quick test ${ic("arrow", "arrow")}</button>
    </div>
  </div>
  <section class="full-tests reveal">
    <div class="sec-head"><span class="eyebrow">Full placement tests</span><h2>5 complete tests — like the real exam</h2>
      <p>Each test has 4 timed parts: Listening (2 recordings, ${TEST_TIMES.listening} min), Reading (2 passages, ${TEST_TIMES.reading} min), Grammar &amp; Vocabulary (10 questions, ${TEST_TIMES.language} min) and a Writing task (${TEST_TIMES.writing} min, ${TEST_WRITING_MIN}+ words). About ${Object.values(TEST_TIMES).reduce((a, b) => a + b, 0)} minutes.</p></div>
    <div class="ft-grid">${TESTS.map((t, i) => {
      const r = done[t.id];
      return `<div class="ft-card" style="--d:${i * .06}s">
        <div class="ft-top"><span class="ft-id">Test ${t.id}</span>${r ? `<span class="tag">Band ${r.band.toFixed(1)}</span>` : `<span class="muted small">Not taken</span>`}</div>
        <ul class="ft-parts">
          <li>${ic("headphones", "sm")} ${esc(t.listening.map(l => l.title.replace(/^Part \d+ — /, "")).join(" · "))}</li>
          <li>${ic("open", "sm")} ${esc(t.reading.map(r => r.title).join(" · "))}</li>
          <li>${ic("book", "sm")} ${t.language.length} grammar &amp; vocabulary questions</li>
          <li>${ic("pen", "sm")} Writing task 2</li>
        </ul>
        <button class="btn ${r ? "btn-ghost" : "btn-primary"} btn-sm" data-full="${i}">${r ? "Retake" : "Start"} test ${t.id} ${ic("arrow", "sm arrow")}</button>
      </div>`;
    }).join("")}</div>
  </section></div>`;
  const tick = () => {
    if (!T) return;
    const e = $("#elapsed"); if (e) e.textContent = fmt((Date.now() - T.start) / 1000);
    if (T.full && T.secEnd) {
      const left = (T.secEnd - Date.now()) / 1000, c = $("#countdown");
      if (c) { c.textContent = fmt(left); c.classList.toggle("low", left < 60); }
      if (left <= 0) timeUp();
    }
  };
  const begin = qs => {
    renderTestQ();
    const iv = setInterval(tick, 1000);
    onLeave(() => { clearInterval(iv); T = null; });
  };
  $("#startTest").onclick = () => {
    T = { i: 0, ans: [], qs: PLACEMENT.questions.map(prep), start: Date.now(), sel: undefined };
    begin();
  };
  $$("[data-full]", app).forEach(b => b.onclick = () => {
    const t = TESTS[+b.dataset.full];
    T = { i: 0, ans: [], qs: buildFullTest(t), start: Date.now(), sel: undefined, full: t, plays: {}, sec: null, secEnd: null };
    begin();
  });
}

/* Transforme un test complet (tests.js) en liste de questions pour le moteur du test */
const SEC_OF = { listening: "listening", reading: "reading", grammar: "language", vocab: "language", writing: "writing" };
function buildFullTest(t) {
  const qs = [];
  t.listening.forEach((part, pi) => part.qs.forEach(q => qs.push(prep({ ...q, s: "listening", noShuffle: q.fixed, audio: part.script, part: "L" + pi, partTitle: part.title }))));
  t.reading.forEach((txt, pi) => txt.qs.forEach(q => qs.push(prep({ ...q, s: "reading", noShuffle: q.fixed, passage: { title: txt.title, text: txt.text }, part: "R" + pi, partTitle: "Passage " + (pi + 1) }))));
  t.language.forEach(q => qs.push(prep({ ...q, noShuffle: q.fixed, part: "G", partTitle: "Grammar & Vocabulary" })));
  qs.push({ s: "writing", writing: true, prompt: t.writing.prompt, part: "W", partTitle: "Writing task 2", d: 4 });
  return qs;
}
function timeUp() {
  stopSpeak();
  const sec = T.sec;
  if (sec === "writing") { const ta = $("#wText"); T.essay = ta ? ta.value : (T.essay || ""); finishTest(); return; }
  while (T.i < T.qs.length && SEC_OF[T.qs[T.i].s] === sec) { T.ans[T.i] = false; T.i++; }
  toast("Time is up for this part");
  if (T.i < T.qs.length) { renderTestQ(); scrollTo(0, 0); } else finishTest();
}

function renderTestQ() {
  const q = T.qs[T.i], n = T.qs.length;
  if (T.full) {
    const sec = SEC_OF[q.s];
    if (sec !== T.sec) { T.sec = sec; T.secEnd = Date.now() + TEST_TIMES[sec] * 60000; }
  }
  if (q.writing) return renderTestWriting(q);
  const used = T.full && q.audio ? (T.plays[q.part] || 0) : 0;
  const audio = q.audio ? audioWidget(q.audio, 2 - used, false, T.full ? () => { T.plays[q.part] = (T.plays[q.part] || 0) + 1; } : null) : null;
  const firstOfSection = T.i === 0 || T.qs[T.i - 1].s !== q.s;
  const firstOfPart = T.full && (T.i === 0 || T.qs[T.i - 1].part !== q.part);
  const passage = q.passage === true ? PLACEMENT.passage : q.passage;
  app.innerHTML = `<div class="wrap test-wrap fade-in" style="padding-bottom:60px">
    ${testHead(q, n)}
    ${firstOfSection && q.s === "listening" ? `<div class="explain" style="margin-top:16px">🎧 <b>Listening section</b> — click ▶ to listen. You can play each recording twice${T.full ? " (for all the questions of the part)" : ""}.</div>` : ""}
    ${firstOfSection && q.s === "reading" ? `<div class="explain" style="margin-top:16px">📖 <b>Reading section</b> — read the passage, then answer. The passage stays on screen for all 5 questions.</div>` : ""}
    ${firstOfPart && !firstOfSection ? `<div class="explain" style="margin-top:16px">➡️ <b>New part:</b> ${esc(q.partTitle)}</div>` : ""}
    <div style="margin-top:18px" class="${passage ? "split" : ""}">
      ${passage ? `<div class="passage"><h3>${esc(passage.title)}</h3>${paras(passage.text)}</div>` : ""}
      <div class="card" style="${passage ? "" : "max-width:760px;margin:0 auto"}">
        ${T.full && q.audio ? `<div class="muted small" style="font-weight:700;margin-bottom:8px">${esc(q.partTitle)}</div>` : ""}
        ${audio ? audio.html : ""}
        <div class="question">${esc(q.q)}</div>
        <div class="options">${optionButtons(q)}</div>
        <div class="row" style="margin-top:18px"><div class="spacer"></div><button class="btn btn-primary" id="nextBtn" disabled>${T.i < n - 1 ? "Next →" : "Finish the test"}</button></div>
      </div>
    </div></div>`;
  audio && audio.bind();
  T.sel = undefined;
  $$(".option", app).forEach(b => b.onclick = () => {
    T.sel = +b.dataset.oi;
    $$(".option", app).forEach(x => x.classList.toggle("selected", x === b));
    $("#nextBtn").disabled = false;
  });
  $("#nextBtn").onclick = () => {
    stopSpeak();
    T.ans[T.i] = T.sel === q.a;
    T.i++;
    if (T.i < n) { renderTestQ(); scrollTo(0, 0); } else finishTest();
  };
}

function testHead(q, n) {
  const label = q.writing ? "Writing" : SKILL_NAMES[q.s];
  return `<div class="test-head">
      <div class="row"><span class="tag">${ic(ICONS[q.s], "sm")} ${label}</span><span class="muted small" style="font-weight:700">${T.full ? `Test ${T.full.id} · ` : ""}Question ${T.i + 1} / ${n}</span></div>
      <div class="row muted small" style="font-weight:700;gap:6px">${T.full ? `<span class="countdown-wrap">Time left in this part <b id="countdown">${fmt((T.secEnd - Date.now()) / 1000)}</b></span>` : `${ic("clock", "sm")} <span id="elapsed">${fmt((Date.now() - T.start) / 1000)}</span>`}</div>
    </div>
    <div class="progress-steps">${T.qs.map((_, k) => `<i class="${k < T.i ? "done" : k === T.i ? "cur" : ""}"></i>`).join("")}</div>`;
}

function renderTestWriting(q) {
  const n = T.qs.length;
  app.innerHTML = `<div class="wrap test-wrap fade-in" style="padding-bottom:60px">
    ${testHead(q, n)}
    <div class="explain" style="margin-top:16px">✍️ <b>Writing task 2</b> — write at least ${TEST_WRITING_MIN} words. Give your opinion and support it with reasons and examples. Leave a blank line between paragraphs.</div>
    <div class="card" style="max-width:860px;margin:18px auto 0">
      <div class="question">${esc(q.prompt)}</div>
      <textarea id="wText" class="textarea" rows="14" placeholder="Write your answer here…" style="width:100%;margin-top:12px">${esc(T.essay || "")}</textarea>
      <div class="row" style="margin-top:14px"><span class="muted small" style="font-weight:700"><span id="wCount">0</span> / ${TEST_WRITING_MIN} words</span><div class="spacer"></div><button class="btn btn-primary" id="nextBtn">Finish the test</button></div>
    </div></div>`;
  const ta = $("#wText"), wc = $("#wCount");
  const upd = () => { T.essay = ta.value; wc.textContent = countWords(ta.value); };
  ta.oninput = upd; upd(); ta.focus();
  $("#nextBtn").onclick = () => {
    const btn = $("#nextBtn");
    if (countWords(ta.value) < 40 && !btn.dataset.sure) { btn.dataset.sure = "1"; btn.textContent = "Finish anyway"; toast("Your answer is very short. Click again to finish anyway."); return; }
    T.essay = ta.value; finishTest();
  };
}

function finishTest() {
  stopSpeak();
  const per = {}; let e = 0, t = 0;
  T.qs.forEach((q, i) => {
    if (q.writing) return;
    const p = per[q.s] = per[q.s] || { e: 0, t: 0, c: 0, n: 0 };
    p.t += q.d; p.n++; t += q.d;
    if (T.ans[i]) { p.e += q.d; p.c++; e += q.d; }
  });
  const skills = {};
  Object.entries(per).forEach(([k, p]) => skills[k] = { pct: Math.round(p.e / p.t * 100), band: toBand(p.e / p.t), c: p.c, n: p.n });
  let band = toBand(e / t), writing = null;
  if (T.full) {
    const w = analyzeWriting(T.essay || "", TEST_WRITING_MIN);
    writing = { band: w.band, wc: w.wc, fb: w.fb, prompt: T.full.writing.prompt };
    skills.writing = { pct: Math.round(Math.max(0, Math.min(1, (w.band - 3.5) / 5)) * 100), band: w.band, c: w.wc, n: TEST_WRITING_MIN };
    const sb = ["listening", "reading", "grammar", "vocab"].map(k => skills[k] ? skills[k].band : band);
    band = Math.round(((sb[0] + sb[1] + (sb[2] + sb[3]) / 2 + w.band) / 4) * 2) / 2; // moyenne des 4 parties, comme la note globale IELTS
  }
  const qn = T.qs.filter(q => !q.writing);
  S.placement = { band, level: bandToLevel(band), skills, date: new Date().toISOString(), duration: Math.round((Date.now() - T.start) / 1000), correct: qn.filter((q, i) => T.ans[T.qs.indexOf(q)]).length, total: qn.length, test: T.full ? T.full.id : null, writing };
  S.history.push({ band, level: S.placement.level, date: S.placement.date, test: S.placement.test });
  if (T.full) { S.fullTests = S.fullTests || {}; S.fullTests[T.full.id] = { band, date: S.placement.date }; }
  S.level = S.placement.level; // le parcours du niveau détecté est ouvert automatiquement
  save();
  T = null;
  if (planRank() >= 2) {
    // Préparation incluse : on emmène l'élève directement vers le cours de son niveau
    toast(`Your level: band ${band.toFixed(1)} · ${S.placement.level}. Your ${S.placement.level} course is ready!`);
    location.hash = "#/dashboard";
  } else location.hash = "#/result";
}

/* ---------- Plan d'amélioration : compétences de la plus faible à la plus forte ---------- */
const BOOK_CHAPTER = { grammar: 1, vocab: 5, reading: 7, listening: 8, writing: 9, speaking: 10 };
function skillEstimates() {
  const P = S.placement; if (!P) return null;
  const sk = k => P.skills[k] ? P.skills[k].pct : 50;
  // Writing et Speaking ne sont pas testés : on les estime à partir des compétences liées.
  return {
    grammar: sk("grammar"), vocab: sk("vocab"), reading: sk("reading"), listening: sk("listening"),
    writing: P.skills.writing ? P.skills.writing.pct : Math.round((sk("grammar") + sk("vocab")) / 2) - 5,
    speaking: Math.round((sk("listening") + sk("vocab")) / 2) - 5
  };
}
function improvementOrder() {
  const est = skillEstimates();
  const keys = MODULES.map(m => m.key);
  if (!est) return keys;
  return keys.slice().sort((a, b) => est[a] - est[b]);
}
const nextToImprove = () => { const order = improvementOrder(); return MODULES.find(m => m.key === order.find(k => !validated(k))) || MODULES[0]; };

/* ---------- Résultat ---------- */
function viewResult() {
  const P = S.placement;
  if (!P) { location.hash = "#/test"; return; }
  const L = LEVELS.find(l => l.id === P.level);
  const sorted = Object.entries(P.skills).sort((a, b) => b[1].pct - a[1].pct);
  const R = 100, C = 2 * Math.PI * R;
  app.innerHTML = `<div class="wrap fade-in" style="padding-top:24px;padding-bottom:60px">
    ${pageHero("grad", "Test result", "Well done, test complete!", "Here is your estimated level and the course we recommend.")}
    <div class="card" style="padding:32px">
      <div class="result-hero">
        <div class="ring">
          <svg width="240" height="240" viewBox="0 0 240 240">
            <defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#f2b33d"/><stop offset="1" stop-color="#e8613c"/></linearGradient></defs>
            <circle cx="120" cy="120" r="${R}" fill="none" stroke="var(--line)" stroke-width="16"/>
            <circle id="ringFg" cx="120" cy="120" r="${R}" fill="none" stroke="url(#rg)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="transition:stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)"/>
          </svg>
          <div class="center"><div><div class="muted small">Estimated band</div><div class="band" id="bandNum">0.0</div><div class="muted small">out of 9.0</div></div></div>
        </div>
        <div>
          <span class="tag">${P.test ? `Full test ${P.test} · ` : ""}Test result · ${P.correct}/${P.total} · ${fmt(P.duration)}</span>
          <h1 class="display" style="margin-top:12px;font-size:clamp(2.4rem,4vw,3.4rem)">Level ${L.id} — <em>${L.name}</em></h1>
          <p class="muted" style="font-size:1.05rem">${L.goal}</p>
          <p><b>Your target:</b> band <b>${L.target.toFixed(1)}</b>.
          Strongest skill: <b>${SKILL_NAMES[sorted[0][0]]}</b> · To work on: <b>${SKILL_NAMES[sorted[sorted.length - 1][0]]}</b>.</p>
          <div class="row" style="margin-top:16px">
            <button class="btn btn-primary btn-lg" id="go">Start improving: ${modOf(improvementOrder()[0]).name} ${ic("arrow", "arrow")}</button>
            <a class="btn btn-ghost btn-lg" href="#/book/${L.id}" id="goBook">Read my ${L.id} book</a>
            <button class="btn btn-ghost btn-lg" id="certBtn">${ic("trophy", "sm")} My certificate</button>
          </div>
          ${planRank() >= 2 ? `<p class="small muted" style="margin:12px 0 0">Your ${L.id} course is now open. We start with your weakest skill.</p>`
            : `<div class="plan-upsell"><b>Want to prepare for the exam at level ${L.id}?</b><span>Upgrade to IELTS preparation to open your ${L.id} course: 72 corrected exercises, your study book and a 7-day plan.</span><a class="btn btn-primary btn-sm" href="#/plans">Upgrade ${ic("arrow", "sm arrow")}</a></div>`}
        </div>
      </div>
    </div>
    ${P.writing ? `<div class="card wr-result" style="padding:28px;margin-top:20px">
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:16px"><div><span class="eyebrow">Writing task 2 · automatic feedback</span><h3 style="margin:8px 0 4px">${esc(P.writing.prompt)}</h3><p class="muted small">${P.writing.wc} words · estimate only — ask a teacher for a real correction.</p></div><div class="wr-band"><small>Writing band</small><b>${P.writing.band.toFixed(1)}</b></div></div>
      <ul class="wr-fb">${P.writing.fb.map(([i, t]) => `<li><span>${i}</span>${esc(t)}</li>`).join("")}</ul>
    </div>` : ""}

    <section class="improve-plan reveal">
      <div class="ip-head"><span class="eyebrow">Your improvement plan</span><h2>Work on your weakest skills first</h2>
        <p class="muted">Based on your test, here is the order that will raise your band fastest at level ${L.id}. Writing and Speaking are estimated from your grammar, vocabulary and listening.</p></div>
      <ol class="ip-steps">
        ${(() => { const est = skillEstimates(); return improvementOrder().map((k, i) => { const m = modOf(k), v = Math.max(5, Math.min(100, est[k])); return `<li class="ip-step ${i === 0 ? "first" : ""}" style="--d:${i * .08}s">
          <span class="ip-n">0${i + 1}</span>
          <div class="ip-main"><b>${m.name}</b><span class="ip-tag">${i === 0 ? "Start here" : i < 3 ? "Priority" : "Keep practising"}${["writing", "speaking"].includes(k) ? " · estimated" : ""}</span>
            <div class="bar"><div data-w="${v}" style="width:0;background:${pctColor(v)}"></div></div></div>
          <div class="ip-actions"><a class="btn btn-sm ${i === 0 ? "btn-primary" : "btn-ghost"}" href="#/${m.route}/0">Practise</a><a class="btn btn-sm btn-ghost" href="#/book/${L.id}/${BOOK_CHAPTER[k]}">Book chapter</a></div>
        </li>`; }).join(""); })()}
      </ol>
    </section>

    <div class="grid grid-2" style="margin-top:20px">
      <div class="card reveal"><h3>Results by skill</h3>
        ${sorted.map(([k, s]) => `<div class="skill-bar"><div class="label"><span class="row" style="gap:8px">${ic(ICONS[k], "sm")} ${SKILL_NAMES[k]}</span><span>${s.c}/${s.n} · band ≈ ${s.band.toFixed(1)}</span></div>
          <div class="bar"><div data-w="${s.pct}" style="width:0;background:${pctColor(s.pct)}"></div></div></div>`).join("")}
      </div>
      <div class="card reveal" style="--d:.1s"><h3>Levels</h3>
        ${LEVELS.map(l => `<div class="plan-day" style="${l.id === L.id ? "border-color:" + l.solid + ";border-width:2px" : ""}">
          <span class="check" style="background:${l.solid};border-color:${l.solid}">${l.id === L.id ? "★" : ""}</span>
          <span class="txt"><b>${l.id} · ${l.name}</b> <span class="muted small">— band ${l.band}</span></span><div class="spacer"></div>
          ${l.id !== L.id ? `<button class="btn btn-ghost btn-sm" data-pick="${l.id}">Choose</button>` : `<span class="tag good">Recommended</span>`}
        </div>`).join("")}
        <p class="muted small">You can choose another level if you think the test under- or overestimated you.</p>
      </div>
    </div></div>`;
  const pick = id => { S.level = id; save(); confetti(); location.hash = "#/dashboard"; };
  $("#certBtn").onclick = () => openCertificate(P, L);
  $("#go").onclick = () => { S.level = L.id; save(); const m = nextToImprove(); location.hash = `#/${m.route}/${firstTodo(m.key)}`; };
  $("#goBook").onclick = () => { S.level = L.id; save(); };
  $$("[data-pick]").forEach(b => b.onclick = () => pick(b.dataset.pick));
  setTimeout(() => {
    const fg = $("#ringFg"); if (fg) fg.style.strokeDashoffset = C * (1 - P.band / 9);
    $$(".bar > div[data-w]").forEach(b => b.style.width = b.dataset.w + "%");
    const el = $("#bandNum"); let v = 0;
    const iv = setInterval(() => { v = Math.min(P.band, v + 0.1); if (el) el.textContent = v.toFixed(1); if (v >= P.band) { clearInterval(iv); if (el) el.textContent = P.band.toFixed(1); } }, 1400 / (P.band * 10));
    onLeave(() => clearInterval(iv));
  }, 80);
  if (P.band >= 6) setTimeout(confetti, 900);
}

/* ---------- Graphiques du tableau de bord ---------- */
function lastDays(n) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.now() - (n - 1 - i) * 864e5); const k = d.toISOString().slice(0, 10);
    return { k, d, v: (S.activity || {})[k] || 0 };
  });
}
function barChart(days) {
  const W = 640, H = 230, L = 34, B = 30, T = 16, max = Math.max(40, ...days.map(d => d.v));
  const step = (W - L) / days.length, bw = step * 0.6;
  const y = v => T + (H - T - B) * (1 - v / max);
  const cols = ["#6366f1", "#f59e0b", "#10b981", "#ec4899", "#06b6d4", "#f97316", "#8b5cf6"];
  let s = `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Activity per day">`;
  [0, .5, 1].forEach(f => { const v = Math.round(max * f); s += `<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-dasharray="4 5"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--muted)">${v}</text>`; });
  days.forEach((d, i) => {
    const x = L + i * step + (step - bw) / 2, isToday = i === days.length - 1;
    const h = Math.max(d.v ? 6 : 3, y(0) - y(d.v));
    s += `<rect class="chart-bar" style="animation-delay:${i * 40}ms" x="${x}" y="${y(0) - h}" width="${bw}" height="${h}" rx="8" fill="${d.v ? cols[i % cols.length] : "var(--line)"}"><title>${d.d.toLocaleDateString("en-GB")} : ${d.v} pts</title></rect>`;
    if (d.v) s += `<text x="${x + bw / 2}" y="${y(0) - h - 6}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">${d.v}</text>`;
    s += `<text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="${isToday ? "var(--accent)" : "var(--muted)"}" font-weight="${isToday ? 800 : 600}">${isToday ? "Today" : d.d.toLocaleDateString("en-GB", { weekday: "short" }).slice(0, 3)}</text>`;
  });
  return s + "</svg>";
}
function radarChart(items) {
  const S0 = 300, c = S0 / 2, R = 100, n = items.length;
  const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [c + Math.cos(a) * r, c + Math.sin(a) * r]; };
  let s = `<svg class="chart-svg" viewBox="0 0 ${S0} ${S0}" width="100%" style="max-width:320px;display:block;margin:0 auto" role="img" aria-label="Skills profile">`;
  [.25, .5, .75, 1].forEach(f => s += `<polygon points="${items.map((_, i) => pt(i, R * f).join(",")).join(" ")}" fill="${f === 1 ? "var(--surface-2)" : "none"}" stroke="var(--line)" stroke-width="1.5"/>`);
  items.forEach((it, i) => { const [x, y] = pt(i, R); s += `<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="var(--line)"/>`;
    const [lx, ly] = pt(i, R + 26); s += `<text x="${lx}" y="${ly + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="${it.color}">${it.label}</text><text x="${lx}" y="${ly + 18}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">${it.v === null || it.v === undefined ? "—" : it.v + "%"}</text>`; });
  const poly = items.map((it, i) => pt(i, R * Math.max(.04, (it.v || 0) / 100)).join(",")).join(" ");
  s += `<polygon class="radar-poly" points="${poly}" fill="color-mix(in srgb, var(--accent) 25%, transparent)" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round"/>`;
  items.forEach((it, i) => { const [x, y] = pt(i, R * Math.max(.04, (it.v || 0) / 100)); s += `<circle class="radar-poly" cx="${x}" cy="${y}" r="6" fill="${it.color}" stroke="var(--surface)" stroke-width="2.5"/>`; });
  return s + "</svg>";
}
function sparkline(vals, color = "var(--accent)") {
  const W = 120, H = 46, max = Math.max(1, ...vals);
  const pts = vals.map((v, i) => [i * W / (vals.length - 1), H - 6 - (v / max) * (H - 14)]);
  const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d} L${W} ${H} L0 ${H}Z" fill="${color}" opacity=".15"/><path class="draw" d="${d}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/></svg>`;
}
function heatmap(weeks = 18) {
  const end = new Date(); const startOffset = (end.getDay() + 6) % 7;
  const total = weeks * 7 - (6 - startOffset);
  const days = lastDays(total);
  const lvlOf = v => v === 0 ? "" : v < 20 ? "l1" : v < 50 ? "l2" : v < 100 ? "l3" : "l4";
  return `<div class="heatmap">${days.map((d, i) => `<i class="${lvlOf(d.v)}" style="animation-delay:${i * 3}ms" title="${d.d.toLocaleDateString("en-GB")} : ${d.v} pts"></i>`).join("")}</div>`;
}

/* ---------- Composants communs aux modules ---------- */
const modOf = key => MODULES.find(m => m.key === key);
const itemTitle = (key, it) => key === "speaking" ? it.topic.replace(/^Describe /, "").replace(/\.$/, "") : key === "writing" ? it.type : it.title;
function clampIdx(p, key) { const n = itemsOf(key).length; const i = parseInt(p, 10); return Number.isFinite(i) && i >= 0 && i < n ? i : firstTodo(key); }
function picker(key, idx) {
  const m = modOf(key), items = itemsOf(key);
  return `<div class="picker" style="--mc:${m.color}">${items.map((it, i) => { const s = itemScore(key, i);
    return `<a href="#/${m.route}/${i}" class="pick ${i === idx ? "active" : ""} ${s >= 70 ? "ok" : ""}">
      <span class="pnum">${s >= 70 ? ic("check", "sm") : i + 1}</span>
      <span class="ptxt"><small>${m.unit} ${i + 1}</small><b>${esc(itemTitle(key, it))}</b></span>
      <span class="pscore">${s === undefined ? "" : s + "%"}</span></a>`; }).join("")}</div>`;
}
function scoreCard(pct, c, n, key, idx) {
  const m = modOf(key), total = itemsOf(key).length;
  const msg = pct === 100 ? "Perfect score." : pct >= 70 ? "Exercise completed." : pct >= 45 ? "Almost there: review the corrections and try again." : "Read the lesson again before retrying.";
  const next = idx + 1 < total ? `#/${m.route}/${idx + 1}` : "#/dashboard";
  return `<div class="card score-card fade-in" style="--mc:${m.color}">
    
    <div class="score-big" style="color:${pctColor(pct)}">${pct}%</div>
    <div class="muted" style="font-weight:700">${c} / ${n} correct answer(s)</div>
    <h3 style="margin-top:10px">${msg}</h3>
    <p class="muted small">You need at least 70% to complete the exercise.</p>
    <div class="row" style="justify-content:center;margin-top:10px">
      <button class="btn btn-ghost" onclick="render()">${ic("refresh", "sm")} Try again</button>
      <a class="btn btn-primary" href="${next}">${idx + 1 < total ? `Next ${m.unit}` : "Dashboard"} ${ic("arrow", "sm arrow")}</a>
    </div></div>`;
}

/* ---------- Tableau de bord ---------- */
function moduleSub(L, key) {
  const n = itemsOf(key, L).length, m = modOf(key);
  return `${n} ${m.unit}${n > 1 && m.unit !== "cue card" ? "s" : n > 1 ? "s" : ""}${key === "vocab" ? ` · ${L.vocab.reduce((a, s) => a + s.words.length, 0)} words` : ""}`;
}
function viewDashboard() {
  const L = lvl();
  const validN = MODULES.filter(m => validated(m.key)).length;
  const totalItems = allItemsCount(L);
  const doneItems = MODULES.reduce((a, m) => a + doneCount(m.key), 0);
  const scored = MODULES.map(m => score(m.key)).filter(s => s !== undefined);
  const avg = scored.length ? Math.round(MODULES.reduce((a, m) => a + (score(m.key) || 0), 0) / MODULES.length) : 0;
  const canUp = validN === MODULES.length;
  const next = LEVELS[lvlIndex(L.id) + 1];
  const tip = L.tips[new Date().getDate() % L.tips.length];
  const progress = Math.round(doneItems / totalItems * 100);
  // Prochain module : la compétence la plus faible (d'après le test) qui n'est pas encore validée
  const nextModule = canUp ? null : nextToImprove();
  const week = lastDays(7), weekXP = week.reduce((a, d) => a + d.v, 0);
  const P = S.placement, band = P ? P.band : null;
  const sk = k => P && P.skills[k] ? P.skills[k].pct : undefined;
  const mix = (a, b) => a === undefined ? (b ?? null) : b === undefined ? a : Math.round((a + b) / 2);
  const radar = [
    { label: "Grammar", color: "#6366f1", v: mix(score("grammar"), sk("grammar")) },
    { label: "Vocabulary", color: "#f59e0b", v: mix(score("vocab"), sk("vocab")) },
    { label: "Reading", color: "#10b981", v: mix(score("reading"), sk("reading")) },
    { label: "Listening", color: "#ec4899", v: mix(score("listening"), sk("listening")) },
    { label: "Writing", color: "#f97316", v: score("writing") ?? null },
    { label: "Speaking", color: "#06b6d4", v: score("speaking") ?? null }
  ];
  const hour = new Date().getHours();
  const dateStr = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const ringC = 2 * Math.PI * 70;
  const sDone = (k, i) => itemScore(k, i) !== undefined;
  const planOk = PLAN.map(p => p.check ? p.check(sDone) : canUp);
  const curPlan = planOk.findIndex(x => !x);

  app.innerHTML = `<div class="page-enter">
    <div class="welcome">
      <div>${flagPair("sm")}<span class="eyebrow" style="margin-left:10px">${dateStr}</span><h1>${hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"}, ready to study?</h1></div>
      <div class="row"><a class="btn btn-ghost" href="#/book/${L.id}">My ${L.id} study book</a><a class="btn btn-ghost" href="#/toolkit">${ic("layers", "sm")} Toolkit</a>
        ${nextModule ? `<a class="btn btn-primary" href="#/${nextModule.route}/${firstTodo(nextModule.key)}">Continue: ${nextModule.name} ${ic("arrow", "sm arrow")}</a>` : ""}</div>
    </div>

    ${canUp ? `<div class="card levelup-card reveal">
      <div class="row"><span class="mc-ic" style="--mc:#16a34a">${ic("trophy", "lg")}</span><div><h3 style="margin:0">Level ${L.id} completed — well done!</h3>
      <div class="muted">${next ? `You are ready for level ${next.id} — ${next.name}.` : "You have finished the most advanced course. Try a full IELTS mock test!"}</div></div>
      <div class="spacer"></div>${next ? `<button class="btn btn-primary" id="levelUp">Move up to ${next.id} ${ic("arrow", "sm arrow")}</button>` : `<a class="btn btn-primary" href="#/test">Retake the test</a>`}</div></div>` : ""}

    <div class="dash-grid">
      <section class="c-8 hero-card reveal">
        <img src="${photo("group", 1400)}" alt="London">
        <div><span class="tag">Level ${L.id} · band ${L.band}</span><h2>${L.name}</h2><p style="color:#eef1ff;max-width:440px;margin:0">${L.goal}</p></div>
        <div class="hc-bottom">
          <div class="hc-progress"><div class="row small" style="margin-bottom:8px;font-weight:800"><span>Course progress</span><div class="spacer"></div><span>${progress} %</span></div>
            <div class="bar"><div data-w="${progress}" style="width:0"></div></div>
            <div class="small" style="margin-top:8px;color:#eef1ff;font-weight:600">${doneItems} / ${totalItems} exercises done · ${validN} / ${MODULES.length} modules completed</div></div>
          ${nextModule ? `<a class="btn btn-white" href="#/${nextModule.route}/${firstTodo(nextModule.key)}">${ic(nextModule.icon, "sm")} ${nextModule.name} ${ic("arrow", "sm arrow")}</a>` : ""}
        </div>
      </section>

      <section class="c-4 card goal-card reveal" style="--d:.08s">
        <div class="card-head" style="width:100%"><span class="ic-box" style="--mc:#f43f5e">${ic("target")}</span><h3>Target band</h3></div>
        <div class="goal-ring">
          <svg width="170" height="170" viewBox="0 0 170 170"><defs><linearGradient id="gr1" x1="0" x2="1"><stop offset="0" stop-color="#f59e0b"/><stop offset="1" stop-color="#f43f5e"/></linearGradient></defs>
          <circle cx="85" cy="85" r="70" fill="none" stroke="var(--line)" stroke-width="16"/>
          <circle class="goal-fg" cx="85" cy="85" r="70" fill="none" stroke="url(#gr1)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${ringC}" stroke-dashoffset="${ringC}" data-off="${ringC * (1 - Math.min(1, (band || 0) / L.target))}" style="transition:stroke-dashoffset 1.6s var(--ease)"/></svg>
          <div class="center"><div><div class="big" ${band ? `data-count="${band.toFixed(1)}"` : ""}>${band ? "0" : "—"}</div><div class="muted small" style="font-weight:700">target ${L.target.toFixed(1)}</div></div></div>
        </div>
        <p class="muted small" style="margin:0;font-weight:600">${band ? (band >= L.target ? "Target reached in the test: aim for the next level." : `<b style="color:var(--accent)">+${(L.target - band).toFixed(1)}</b> to go to reach your target.`) : "Take the test to find your band."}</p>
      </section>

      <section class="c-3 card kpi lift reveal" style="--d:.05s;--mc:#6366f1"><div class="top"><span class="ic-box">${ic("chart")}</span><span class="trend">+${weekXP} / 7 days</span></div>
        <div class="val" data-count="${S.xp}">0</div><div class="lbl">Activity points</div>${sparkline(week.map(d => d.v), "#6366f1")}</section>
      <section class="c-3 card kpi lift reveal" style="--d:.1s;--mc:#f97316"><div class="top"><span class="ic-box">${ic("calendar")}</span>${S.streak.last === today() ? `<span class="trend">done today</span>` : `<span class="trend warn">to do</span>`}</div>
        <div class="val"><span data-count="${S.streak.count}">0</span> <span style="font-size:1.1rem" class="muted">day${S.streak.count > 1 ? "s" : ""}</span></div><div class="lbl">Study streak</div>${sparkline(week.map(d => d.v ? 1 : 0), "#f97316")}</section>
      <section class="c-3 card kpi lift reveal" style="--d:.15s;--mc:#10b981"><div class="top"><span class="ic-box">${ic("checkc")}</span></div>
        <div class="val"><span data-count="${doneItems}">0</span><span style="font-size:1.1rem" class="muted"> / ${totalItems}</span></div><div class="lbl">Exercises done</div>
        <div class="bar" style="margin-top:12px"><div data-w="${progress}" style="width:0;background:#10b981"></div></div></section>
      <section class="c-3 card kpi lift reveal" style="--d:.2s;--mc:#ec4899"><div class="top"><span class="ic-box">${ic("star")}</span></div>
        <div class="val"><span data-count="${avg}">0</span><span style="font-size:1.1rem" class="muted"> %</span></div><div class="lbl">Average score</div>
        <div class="bar" style="margin-top:12px"><div data-w="${avg}" style="width:0;background:#ec4899"></div></div></section>

      <section class="c-12 reveal">
        <div class="section-title" style="margin-top:6px"><h2>My modules</h2><span class="muted small" style="font-weight:700">Click a module to continue</span></div>
        <div class="mod-cards">
          ${MODULES.map((m, k) => { const n = itemsOf(m.key).length, d = doneCount(m.key), s = score(m.key), v = validated(m.key);
            return `<a class="mod-card" href="#/${m.route}/${firstTodo(m.key)}" style="--mc:${m.color};--d:${k * .05}s">
              <div class="mc-top"><span class="mc-ic">${ic(m.icon, "lg")}</span>${v ? `<span class="tag good">Completed ✓</span>` : d ? `<span class="tag warn">In progress</span>` : `<span class="tag neutral">To do</span>`}</div>
              <h3>${m.name}</h3><div class="muted small" style="font-weight:600">${moduleSub(L, m.key)}</div>
              <div class="mc-dots">${itemsOf(m.key).map((_, i) => { const x = itemScore(m.key, i); return `<i class="${x >= 70 ? "ok" : x !== undefined ? "mid" : ""}"></i>`; }).join("")}</div>
              <div class="row small" style="font-weight:800"><span>${d}/${n} done</span><div class="spacer"></div><span>${s === undefined ? "—" : s + " %"}</span></div>
            </a>`; }).join("")}
        </div>
      </section>

      <section class="c-8 card reveal">
        <div class="card-head"><span class="ic-box" style="--mc:#6366f1">${ic("chart")}</span><div><h3>Activity</h3><div class="muted small">Activity points over 14 days</div></div><div class="spacer"></div><span class="tag neutral">${lastDays(14).reduce((a, d) => a + d.v, 0)} pts</span></div>
        ${barChart(lastDays(14))}
      </section>
      <section class="c-4 card reveal" style="--d:.08s">
        <div class="card-head"><span class="ic-box" style="--mc:#10b981">${ic("layers")}</span><div><h3>Skills profile</h3><div class="muted small">Test + exercises</div></div></div>
        ${radarChart(radar)}
      </section>

      <section class="c-4 card reveal">
        <div class="card-head"><span class="ic-box" style="--mc:#f59e0b">${ic("calendar")}</span><div><h3>7-day plan</h3><div class="muted small">One goal per day</div></div></div>
        <div class="timeline">
          ${PLAN.map((p, i) => `<div class="tl-item ${planOk[i] ? "done" : i === curPlan ? "current" : ""}"><span class="tl-dot">${planOk[i] ? ic("check", "sm") : i + 1}</span><div><div class="d">${p.day}</div><div class="t">${p.txt}</div></div></div>`).join("")}
        </div>
      </section>
      <section class="c-8 card reveal" style="--d:.08s">
        <div class="card-head"><span class="ic-box" style="--mc:#f97316">${ic("calendar")}</span><div><h3>Consistency</h3><div class="muted small">Your study days over 18 weeks</div></div><div class="spacer"></div>
          <div class="heat-legend">Less <i style="background:var(--line)"></i><i style="background:color-mix(in srgb,var(--accent) 35%,var(--line))"></i><i style="background:color-mix(in srgb,var(--accent) 65%,var(--line))"></i><i style="background:var(--accent)"></i> More</div></div>
        ${heatmap(18)}
        <div class="tip-inline"><span class="ic-box" style="--mc:#d97706;width:40px;height:40px">${ic("bulb")}</span><div><b>Tip of the day</b><p style="margin:2px 0 0">${esc(tip)}</p></div></div>
        <div class="row" style="margin-top:16px"><span class="muted small" style="font-weight:800">Change level:</span>${LEVELS.map(l => `<button class="btn btn-sm ${l.id === L.id ? "btn-dark" : "btn-ghost"}" data-lv="${l.id}">${l.id}</button>`).join("")}</div>
      </section>
    </div></div>`;
  $$("[data-lv]").forEach(b => b.onclick = () => { S.level = b.dataset.lv; save(); render(); toast(`Level ${S.level} selected`); });
  const up = $("#levelUp");
  if (up) up.onclick = () => { S.level = next.id; addXP(100); save(); confetti(); toast(`Welcome to level ${next.id}! New course unlocked.`); render(); };
  setTimeout(() => {
    $$(".bar > div[data-w]", app).forEach(b => b.style.width = b.dataset.w + "%");
    const g = $(".goal-fg", app); if (g) g.style.strokeDashoffset = Math.max(0, +g.dataset.off);
  }, 150);
}

/* ---------- Grammaire ---------- */
function viewGrammar(p) {
  const L = lvl(); const idx = clampIdx(p, "grammar"); const G = L.grammar[idx];
  const best = itemScore("grammar", idx);
  app.innerHTML = `<div>
    ${pageHero("grammar", `Grammar · ${L.id}`, esc(G.title), "Read the lesson, listen to the examples, then practise with corrected exercises.")}
    ${picker("grammar", idx)}
    <div class="grid grid-2" style="align-items:start">
      <div class="card lesson reveal"><div class="card-head"><span class="ic-box" style="--mc:#6366f1">${ic("book")}</span><h3>The lesson</h3></div>${G.html}
        <h3 style="margin-top:18px">Examples</h3>${G.examples.map(e => `<div class="example row" style="gap:8px"><span style="flex:1">${esc(e)}</span><button class="icon-btn" style="width:36px;height:36px" data-say="${esc(e)}" aria-label="Listen">${ic("volume", "sm")}</button></div>`).join("")}
        <div class="tipbox"><b>⚠️ Common mistake:</b> ${esc(G.tip)}</div>
      </div>
      <div id="quizZone" class="reveal" style="--d:.1s"><div class="card start-card" style="--mc:#6366f1">
        <span class="mc-ic" style="margin:0 auto 14px">${ic("pen", "lg")}</span><h3>Exercises — ${G.quiz.length} questions</h3>
        <p class="muted">Read the lesson, then test yourself. Every answer is explained.</p>
        ${best !== undefined ? `<p>Best score: <b style="color:${pctColor(best)}">${best} %</b></p>` : ""}
        <button class="btn btn-primary btn-lg" id="startQ">Start the exercises ${ic("arrow", "sm arrow")}</button></div></div>
    </div></div>`;
  $$("[data-say]").forEach(b => b.onclick = () => speak(b.dataset.say, { rate: .95 }));
  $("#startQ").onclick = () => stepQuiz($("#quizZone"), G.quiz, (pct, c, n) => {
    award("grammar", idx, pct);
    $("#quizZone").innerHTML = scoreCard(pct, c, n, "grammar", idx);
  });
}

/* ---------- Vocabulaire ---------- */
function viewVocab(p, tab = "cards") {
  const L = lvl(); const idx = clampIdx(p, "vocab"); const SET = L.vocab[idx]; const V = SET.words;
  S.known[L.id] = S.known[L.id] || [];
  const knownN = V.filter(v => S.known[L.id].includes(v.w)).length;
  app.innerHTML = `<div class="fade-in">
    ${pageHero("vocab", `Vocabulary · ${L.id}`, esc(SET.title), "Flip the cards, listen to the pronunciation, then complete the set with the quiz.")}
    ${picker("vocab", idx)}
    <div class="row" style="margin-bottom:18px">
      <div class="tabs">
        <button data-t="cards" class="${tab === "cards" ? "active" : ""}">Flashcards</button>
        <button data-t="quiz" class="${tab === "quiz" ? "active" : ""}">Quiz</button>
        <button data-t="list" class="${tab === "list" ? "active" : ""}">List</button>
      </div><div class="spacer"></div>
      <span class="chip-stat">${knownN} / ${V.length} words learned</span>
    </div><div id="vz"></div></div>`;
  $$("[data-t]").forEach(b => b.onclick = () => { cleanups.forEach(f => f()); cleanups = []; viewVocab(String(idx), b.dataset.t); });
  const z = $("#vz");

  if (tab === "cards") {
    const order = [...V.filter(v => !S.known[L.id].includes(v.w)), ...V.filter(v => S.known[L.id].includes(v.w))];
    let i = 0;
    const show = () => {
      const v = order[i]; const known = S.known[L.id].includes(v.w);
      z.innerHTML = `<div class="flash-wrap">
        <div class="muted small" style="text-align:center;margin-bottom:10px;font-weight:700">Card ${i + 1} / ${order.length} · click (or press <kbd>Space</kbd>) to flip</div>
        <div class="flashcard" id="fc">
          <div class="face front" style="--fc:${["#6366f1", "#f59e0b", "#10b981", "#ec4899", "#06b6d4", "#f97316"][i % 6]}"><div class="small" style="opacity:.9;font-weight:800">${known ? "Learned" : "New word"}</div><div class="word">${esc(v.w)}</div><div style="opacity:.9;font-weight:600">What does this word mean?</div></div>
          <div class="face back"><div class="muted small" style="font-weight:800">${esc(v.w)}</div><h3 style="font-size:1.25rem">${esc(v.d)}</h3><div class="example" style="text-align:left">${esc(v.ex)}</div><div class="tag" style="margin-top:8px">French: ${esc(v.fr)}</div></div>
        </div>
        <div class="row" style="justify-content:center;margin-top:20px">
          <button class="btn btn-ghost" id="prev" aria-label="Previous">←</button>
          <button class="btn btn-ghost" id="say">${ic("volume", "sm")} Listen</button>
          <button class="btn btn-ghost" id="again">🔁 Review again</button>
          <button class="btn btn-primary" id="know">✓ I know it</button>
          <button class="btn btn-ghost" id="nxt" aria-label="Next">→</button>
        </div></div>`;
      const fc = $("#fc"); fc.onclick = () => fc.classList.toggle("flipped");
      $("#say").onclick = () => speak(v.w + ". " + v.ex, { rate: .9 });
      const go = d => { i = (i + d + order.length) % order.length; show(); };
      $("#prev").onclick = () => go(-1); $("#nxt").onclick = () => go(1);
      $("#again").onclick = () => { S.known[L.id] = S.known[L.id].filter(w => w !== v.w); save(); go(1); };
      $("#know").onclick = () => {
        if (!S.known[L.id].includes(v.w)) { S.known[L.id].push(v.w); addXP(2); bumpStreak(); save(); updateTop(); }
        if (V.every(x => S.known[L.id].includes(x.w))) { toast("Set learned: now take the quiz."); }
        go(1);
      };
    };
    show();
    const key = e => { if (e.code === "Space" && $("#fc") && !e.target.matches("button,textarea,input")) { e.preventDefault(); $("#fc").classList.toggle("flipped"); } };
    document.addEventListener("keydown", key); onLeave(() => document.removeEventListener("keydown", key));
  }

  if (tab === "quiz") {
    const pick = shuffle([...V]).slice(0, 10);
    const qs = pick.map((v, k) => {
      const others = shuffle(V.filter(x => x.w !== v.w)).slice(0, 3).map(x => x.w);
      if (k % 2 === 0) return { q: `Which word means: “${v.d}”?`, o: [v.w, ...others], a: 0, e: `${v.w} (French: ${v.fr}). Example: ${v.ex}` };
      const gap = v.ex.replace(new RegExp(v.w.split(" ")[0].slice(0, Math.max(4, v.w.split(" ")[0].length - 2)) + "\\w*( \\w+)?", "i"), m => v.w.includes(" ") ? "_____" : m.replace(/^\S+/, "_____"));
      return { q: `Complete the sentence: ${gap}`, o: [v.w, ...others], a: 0, e: `Answer: ${v.ex}` };
    });
    stepQuiz(z, qs, (pct, c, n) => { award("vocab", idx, pct); z.innerHTML = scoreCard(pct, c, n, "vocab", idx); });
  }

  if (tab === "list") {
    z.innerHTML = `<div class="vocab-grid">${V.map((v, k) => `<div class="vcard fade-in" style="animation-delay:${k * 40}ms"><div class="w"><b>${esc(v.w)}</b><button class="icon-btn" style="width:34px;height:34px" data-say="${esc(v.w)}" aria-label="Listen">${ic("volume", "sm")}</button></div><div class="d">${esc(v.d)}</div><div class="ex">${esc(v.ex)}</div><div class="fr">FR: ${esc(v.fr)}${S.known[L.id].includes(v.w) ? " · learned" : ""}</div></div>`).join("")}</div>`;
    $$("[data-say]", z).forEach(b => b.onclick = () => speak(b.dataset.say, { rate: .85 }));
  }
}

/* ---------- Reading ---------- */
function viewReading(p) {
  const L = lvl(), idx = clampIdx(p, "reading"), R = L.reading[idx];
  let left = R.time * 60, done = false;
  app.innerHTML = `<div class="fade-in">
    ${pageHero("reading", `Reading · ${L.id}`, esc(R.title), "Read the passage, answer the questions and keep an eye on the timer.",
      `<div class="hero-timer"><div class="small">Suggested time</div><span class="timer" id="rt">${fmt(left)}</span></div>`)}
    ${picker("reading", idx)}
    <p class="muted small" style="font-weight:600">Tip: select part of the passage with your mouse to <mark style="background:var(--mark);color:inherit;border-radius:4px;padding:0 4px">highlight</mark> it (click it again to remove the highlight).</p>
    <div class="split">
      <div class="passage" id="passage" style="max-height:none"><h3>${esc(R.title)}</h3>${paras(R.text)}</div>
      <div id="rq"></div>
    </div></div>`;
  const iv = setInterval(() => { if (done) return; left--; const el = $("#rt"); if (!el) return; el.textContent = fmt(left); el.classList.toggle("low", left < 60); if (left <= 0) { clearInterval(iv); el.textContent = "0:00"; toast("Suggested time is up — finish your answers."); } }, 1000);
  onLeave(() => clearInterval(iv));
  const pas = $("#passage");
  pas.addEventListener("mouseup", () => {
    const sel = getSelection(); if (!sel.rangeCount || sel.isCollapsed) return;
    const r = sel.getRangeAt(0); if (!pas.contains(r.commonAncestorContainer)) return;
    try { const m = document.createElement("mark"); r.surroundContents(m); } catch { toast("Highlight within a single paragraph"); }
    sel.removeAllRanges();
  });
  pas.addEventListener("click", e => { if (e.target.tagName === "MARK") e.target.replaceWith(...e.target.childNodes); });
  formQuiz($("#rq"), R.questions, (pct, c, n) => {
    done = true; award("reading", idx, pct);
    $("#rq").insertAdjacentHTML("beforeend", scoreCard(pct, c, n, "reading", idx));
  });
}

/* ---------- Listening ---------- */
function viewListening(p) {
  const L = lvl(), idx = clampIdx(p, "listening"), Li = L.listening[idx];
  const a = audioWidget(Li.script, 3, true);
  app.innerHTML = `<div class="fade-in">
    ${pageHero("listening", `Listening · ${L.id}`, esc(Li.title), "Read the questions, then play the recording. You can listen 3 times.")}
    ${picker("listening", idx)}
    <div class="grid grid-2" style="align-items:start">
      <div>
        ${a.html}
        <div class="card" style="margin-top:16px"><div class="card-head"><span class="ic-box" style="--mc:#ec4899">${ic("bulb")}</span><h3>IELTS method</h3></div>
          <ol class="method-list">
            <li>Read all the questions <b>before</b> you listen.</li>
            <li>Underline the key words (places, numbers, days…).</li>
            <li>Watch out for speakers <b>correcting themselves</b>: the last information is the right one.</li>
            <li>In the exam you hear each recording <b>only once</b> — practise at 1×.</li>
          </ol></div>
        <div id="script"></div>
      </div>
      <div id="lq"></div>
    </div></div>`;
  a.bind();
  formQuiz($("#lq"), Li.questions, (pct, c, n) => {
    award("listening", idx, pct);
    $("#lq").insertAdjacentHTML("beforeend", scoreCard(pct, c, n, "listening", idx));
    $("#script").innerHTML = `<div class="card" style="margin-top:16px"><h3>Transcript</h3><div class="passage" style="max-height:none">${esc(Li.script)}</div>
      <button class="btn btn-ghost btn-sm" style="margin-top:10px" id="replay">${ic("volume", "sm")} Listen again while reading</button></div>`;
    $("#replay").onclick = () => speak(Li.script, { rate: .95 });
  });
}

/* ---------- Writing ---------- */
function viewWriting(p) {
  const L = lvl(), idx = clampIdx(p, "writing"), W = L.writing[idx]; const dk = `${L.id}:${idx}`;
  let left = W.time * 60, iv = null;
  app.innerHTML = `<div class="fade-in">
    ${pageHero("writing", `Writing · ${esc(W.type)}`, "Timed writing", `Write at least ${W.minWords} words in ${W.time} minutes, then run the analysis.`,
      `<div class="hero-timer"><button class="btn btn-white btn-sm" id="tbtn">${ic("play", "sm")} Start the timer</button><span class="timer" id="wt">${fmt(left)}</span></div>`)}
    ${picker("writing", idx)}
    <div class="grid grid-2" style="align-items:start">
      <div>
        <div class="card"><div class="card-head"><span class="ic-box" style="--mc:#f97316">${ic("pen")}</span><h3>Task</h3></div><p style="font-family:Georgia,serif;font-size:1.06rem">${esc(W.prompt)}</p>
          ${W.chart ? `<div style="margin-top:8px">${chartSVG(W.chart)}</div>` : ""}
          <p class="muted small" style="margin-bottom:0;font-weight:700">Write at least ${W.minWords} words.</p></div>
        <div class="card" style="margin-top:16px"><div class="card-head"><span class="ic-box" style="--mc:#f59e0b">${ic("bulb")}</span><h3>Tips</h3></div><ul class="method-list">${W.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
        <div id="analysis"></div>
      </div>
      <div class="card">
        <textarea id="essay" placeholder="Write your answer here… (leave a blank line between paragraphs)">${esc(S.drafts[dk] || "")}</textarea>
        <div class="row" style="margin-top:12px">
          <span id="wc" class="tag">0 words</span><span class="muted small">draft saved</span><div class="spacer"></div>
          <button class="btn btn-ghost" id="model">Model answer</button>
          <button class="btn btn-ghost" id="askTeacher">Ask a teacher</button>
          <button class="btn btn-primary" id="analyze">${ic("chart", "sm")} Analyse</button>
        </div>
        <div id="modelZone"></div>
      </div>
    </div></div>`;
  const ta = $("#essay"), wc = $("#wc");
  const count = () => { const n = countWords(ta.value); wc.textContent = `${n} word${n === 1 ? "" : "s"}`; wc.className = "tag " + (n >= W.minWords ? "good" : n >= W.minWords * 0.7 ? "warn" : ""); };
  count();
  ta.addEventListener("input", () => { count(); S.drafts[dk] = ta.value; save(); });
  $("#tbtn").onclick = () => {
    if (iv) { clearInterval(iv); iv = null; $("#tbtn").innerHTML = `${ic("play", "sm")} Resume`; return; }
    $("#tbtn").textContent = "⏸ Pause"; ta.focus();
    iv = setInterval(() => { left--; const el = $("#wt"); if (!el) return; el.textContent = fmt(left); el.classList.toggle("low", left < 120);
      if (left <= 0) { clearInterval(iv); iv = null; el.textContent = "0:00"; toast("Time is up! Put your pen down and analyse your answer."); } }, 1000);
  };
  onLeave(() => clearInterval(iv));
  $("#askTeacher").onclick = () => { S.teacherDraft = { task: W.prompt, text: ta.value }; save(); location.hash = "#/teacher/writing"; };
  $("#model").onclick = () => {
    const z = $("#modelZone");
    z.innerHTML = z.innerHTML ? "" : `<hr><h3>Model answer (band ${L.target.toFixed(1)}+)</h3><div class="model-answer">${esc(W.model)}</div>`;
  };
  $("#analyze").onclick = () => {
    const text = ta.value.trim();
    if ((text.match(/[A-Za-z]+/g) || []).length < 30) { toast("Write at least 30 words before analysing."); return; }
    const A = analyzeWriting(text, W.minWords, L.target);
    award("writing", idx, A.pct);
    S.writings.unshift({ level: L.id, date: new Date().toISOString(), words: A.wc, band: A.band, pct: A.pct, task: W.type });
    S.writings = S.writings.slice(0, 30); save();
    const crit = [["Task Achievement", A.crit.task], ["Coherence & Cohesion", A.crit.coherence], ["Lexical Resource", A.crit.lexical], ["Grammatical Range", A.crit.grammar]];
    $("#analysis").innerHTML = `<div class="card fade-in" style="margin-top:16px">
      <div class="row"><h3 style="margin:0">Automatic analysis</h3><div class="spacer"></div><span class="muted small" style="font-weight:700">Estimated band</span><span class="score-big" style="font-size:2.4rem;color:${pctColor(A.pct)}">${A.band.toFixed(1)}</span></div>
      ${crit.map(([n, v]) => `<div class="skill-bar"><div class="label"><span>${n}</span><span>${Math.round(v * 100)}%</span></div><div class="bar"><div style="width:${v * 100}%;background:${pctColor(v * 100)}"></div></div></div>`).join("")}
      <ul class="feedback-list" style="margin-top:14px">${A.fb.map(([i, t]) => `<li><span>${i}</span><span>${esc(t)}</span></li>`).join("")}</ul>
      ${A.linkers.length ? `<div class="muted small" style="margin-top:8px;font-weight:700">Linking words found:</div><div>${A.linkers.map(l => `<span class="chip">${esc(l)}</span>`).join("")}</div>` : ""}
      ${A.academic.length ? `<div class="muted small" style="margin-top:8px;font-weight:700">Course vocabulary:</div><div>${A.academic.map(v => `<span class="chip">${esc(v.w)}</span>`).join("")}</div>` : ""}
      <p class="muted small" style="margin-bottom:0;margin-top:12px">⚠️ This estimate is based on indicators (length, structure, linking words, lexical variety). It does not check every grammar mistake, so compare your answer with the model answer too.</p>
    </div>`;
    $("#analysis").scrollIntoView({ behavior: "smooth", block: "start" });
  };
}

/* ---------- Speaking ---------- */
function viewSpeaking(p, part = "2") {
  const L = lvl(), Sp = L.speaking, idx = clampIdx(p, "speaking"), card = Sp.cards[idx];
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  app.innerHTML = `<div class="fade-in">
    ${pageHero("speaking", `Speaking · ${L.id}`, "Speaking: Parts 1, 2 and 3", "Listen to the question, prepare, then speak. Your answer is transcribed and analysed.")}
    ${picker("speaking", idx)}
    <div class="row" style="margin-bottom:14px">
      <div class="tabs">${[["1", "Part 1 · Questions"], ["2", "Part 2 · Cue card"], ["3", "Part 3 · Discussion"]].map(([k, n]) => `<button data-p="${k}" class="${k === part ? "active" : ""}">${n}</button>`).join("")}</div>
    </div>
    ${SR ? "" : `<div class="explain bad" style="margin-bottom:14px">Voice transcription works in <b>Chrome</b> or <b>Edge</b>. Here you can still record yourself and listen back.</div>`}
    <div id="sz"></div></div>`;
  $$("[data-p]").forEach(b => b.onclick = () => { stopSpeak(); cleanups.forEach(f => f()); cleanups = []; viewSpeaking(String(idx), b.dataset.p); });
  const z = $("#sz");

  if (part === "1" || part === "3") {
    const qs = part === "1" ? Sp.part1 : Sp.part3;
    z.innerHTML = `<div class="grid grid-2" style="align-items:start">
      <div class="card"><h3>${part === "1" ? "Part 1 — Introduction (4–5 min)" : "Part 3 — Discussion (4–5 min)"}</h3>
        <p class="muted small">${part === "1" ? "Simple questions about you. Answer in 2–3 sentences: answer + reason + example." : "Abstract questions. Give your opinion, qualify it and justify it: “It depends on…”, “On the whole…”."}</p>
        ${qs.map((q, i) => `<div class="plan-day"><span class="day">Q${i + 1}</span><span class="txt">${esc(q)}</span><div class="spacer"></div><button class="icon-btn" style="width:36px;height:36px" data-say="${esc(q)}" aria-label="Listen to the question">${ic("volume", "sm")}</button></div>`).join("")}
      </div>
      <div class="card"><h3>Your answer</h3><p class="muted small">Listen to a question, then record your answer. Repeat for each question.</p><div id="rec"></div></div>
    </div>`;
    $$("[data-say]", z).forEach(b => b.onclick = () => speak(b.dataset.say, { rate: .95 }));
    recorder($("#rec"), { maxSec: part === "1" ? 60 : 120 });
    return;
  }

  z.innerHTML = `<div class="grid grid-2" style="align-items:start">
    <div class="cue-card"><span class="tag warn">Part 2 — Cue card ${idx + 1}</span>
      <h2 style="margin-top:12px">${esc(card.topic)}</h2>
      <div class="muted" style="font-weight:700">You should say:</div>
      <ul>${card.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <button class="btn btn-ghost btn-sm" id="sayCue">${ic("volume", "sm")} Listen to the task</button>
      <hr><div class="small muted"><b>Method:</b> 1 minute to prepare (write key words, not sentences), then speak for 1 to 2 minutes without stopping. Follow the order of the points.</div>
    </div>
    <div class="card" id="p2"></div>
  </div>`;
  $("#sayCue").onclick = () => speak(card.topic + " You should say: " + card.points.join(", "), { rate: .95 });
  const p2 = $("#p2");
  p2.innerHTML = `<h3>Step 1 — Preparation</h3><div class="big-timer" id="prepT">1:00</div>
    <textarea id="notes" style="min-height:120px" placeholder="Your notes (key words)…"></textarea>
    <div class="row" style="margin-top:12px"><button class="btn btn-primary" id="prep">${ic("play", "sm")} Start preparation</button><button class="btn btn-ghost" id="ready">I'm ready ${ic("arrow", "sm arrow")}</button></div>`;
  let iv = null; onLeave(() => clearInterval(iv));
  const goSpeak = () => {
    clearInterval(iv);
    const notes = $("#notes").value;
    p2.innerHTML = `<h3>Step 2 — Speak for 2 minutes</h3>
      ${notes.trim() ? `<div class="example" style="white-space:pre-wrap;font-style:normal">${esc(notes)}</div>` : ""}
      <div id="rec" style="margin-top:12px"></div>`;
    recorder($("#rec"), { maxSec: 120, label: "Speak now", onResult: r => {
      if (r.dur < 20) { toast("Speak for at least 20 seconds to complete Part 2."); return; }
      award("speaking", idx, r.pct);
    } });
  };
  $("#prep").onclick = () => {
    let left = 60; $("#prep").disabled = true; $("#notes").focus();
    iv = setInterval(() => { left--; const t = $("#prepT"); if (!t) return; t.textContent = fmt(left); t.style.color = left <= 10 ? "var(--bad)" : ""; if (left <= 0) { toast("Your turn to speak!"); goSpeak(); } }, 1000);
  };
  $("#ready").onclick = goSpeak;
}

/* ---------- Boîte à outils ---------- */
function viewToolkit(p) {
  const exam = p === "exam"; const cur = TOOLKIT.find(t => t.id === p) || (exam ? { id: "exam", color: "#6366f1" } : TOOLKIT[0]);
  app.innerHTML = `<div class="fade-in">
    ${pageHero("toolkit", "Toolkit", "Useful phrases and official scoring", "Ready-to-use expressions for Writing and Speaking, plus common traps to avoid. Click the icon to listen.")}
    <div class="picker" style="--mc:${cur.color}"><a href="#/toolkit/exam" class="pick ${exam ? "active" : ""}" style="--mc:#6366f1"><span class="pnum">${ic("target", "sm")}</span><span class="ptxt"><small>Format, scoring, criteria</small><b>The exam & the score</b></span></a>${TOOLKIT.map(t => `<a href="#/toolkit/${t.id}" class="pick ${t.id === cur.id ? "active" : ""}" style="--mc:${t.color}"><span class="pnum">${ic(t.icon, "sm")}</span><span class="ptxt"><small>${t.groups.length} categories</small><b>${t.title}</b></span></a>`).join("")}</div>
    ${exam ? `<div class="wrap" style="padding:0">${examSectionsHTML()}</div>` : ""}<div class="tool-grid">
      ${(cur.groups || []).map((g, gi) => `<div class="card tool-card reveal" style="--mc:${cur.color};--d:${gi * .05}s">
        <h3>${esc(g.name)}</h3>
        ${g.items.map(([en, fr]) => `<div class="phrase"><div><b>${esc(en)}</b>${fr ? `<span>${esc(fr)}</span>` : ""}</div><button class="icon-btn" data-say="${esc(en.includes("✓") ? en.split("✓")[1] : en.replace(/^✗.*$/, ""))}" aria-label="Listen">${ic("volume", "sm")}</button></div>`).join("")}
      </div>`).join("")}
    </div></div>`;
  bindCalculator(app); bindCriteria(app);
  $$("[data-say]").forEach(b => b.onclick = () => b.dataset.say.trim() && speak(b.dataset.say.replace(/[…→]/g, " "), { rate: .9 }));
}

/* ---------- Progrès ---------- */
function viewProgress() {
  app.innerHTML = `<div>
    ${pageHero("progress", "Tracking", "My progress", "All your scores, tests and essays in one place.",
      `<div class="row"><a class="btn btn-white btn-sm" href="#/test">${ic("refresh", "sm")} Retake the test</a><button class="btn btn-outline-white btn-sm" id="reset">Reset everything</button></div>`)}
    <div class="grid grid-4">
      ${[["chart", "#0f2a4a", S.xp, "Activity points"], ["calendar", "#0f2a4a", S.streak.count, "Day streak"], ["checkc", "#10b981", Object.keys(S.done).length, "Exercises done"], ["pen", "#ec4899", S.writings.length, "Essays written"]]
        .map(([i, c, v, l], k) => `<div class="card kpi lift reveal" style="--d:${k * .06}s;--mc:${c}"><span class="ic-box">${ic(i)}</span><div class="val" data-count="${v}">0</div><div class="lbl">${l}</div></div>`).join("")}
    </div>

    <div class="section-title"><h2>Scores by level</h2></div>
    <div class="lvl-table reveal">${LEVELS.map(l => `<div class="lvl-row"><div class="lid ${l.id === S.level ? "cur" : ""}">${l.id}</div>${MODULES.map(m => { const sc = score(m.key, l.id), d = doneCount(m.key, l.id), n = itemsOf(m.key, l).length; return `<div class="lvl-cell"><small>${m.name}</small><b style="color:${sc === undefined ? "var(--muted)" : pctColor(sc)}">${sc === undefined ? "—" : sc + " %"}</b> <span class="muted small">${d}/${n}</span></div>`; }).join("")}</div>`).join("")}</div>

    <div class="grid grid-2" style="margin-top:28px;align-items:start">
      <div class="card reveal"><div class="card-head"><span class="ic-box" style="--mc:#8b5cf6">${ic("flask")}</span><h3>Test history</h3></div>
        ${S.history.length ? S.history.slice().reverse().map(h => `<div class="plan-day"><span class="tag">${h.level}</span><span class="txt">Band <b>${h.band.toFixed(1)}</b></span><div class="spacer"></div><span class="muted small">${new Date(h.date).toLocaleDateString("en-GB")}</span></div>`).join("") : '<p class="muted">No tests yet.</p>'}
      </div>
      <div class="card reveal" style="--d:.08s"><div class="card-head"><span class="ic-box" style="--mc:#f97316">${ic("pen")}</span><h3>Writing history</h3></div>
        ${S.writings.length ? S.writings.map(w => `<div class="plan-day"><span class="tag">${w.level}</span><span class="txt">${w.task ? esc(w.task) + " · " : ""}${w.words} words · band ≈ <b>${w.band.toFixed(1)}</b></span><div class="spacer"></div><span class="muted small">${new Date(w.date).toLocaleDateString("en-GB")}</span></div>`).join("") : '<p class="muted">No essays analysed yet.</p>'}
      </div>
    </div></div>`;
  $("#reset").onclick = () => {
    const btn = $("#reset");
    if (!btn.dataset.sure) { btn.dataset.sure = "1"; btn.textContent = "Click again to delete everything"; toast("This deletes your test, scores and essays. It cannot be undone."); return; }
    const theme = S.theme; S = defaults(); S.theme = theme; save(); location.hash = "#/"; render();
  };
}


/* ---------------- Critères : contenu détaillé ---------------- */
const CRIT_DETAILS = {
  writing: [
    {
      bands: {
        5: "Answers the question only partly; the position is unclear or the Task 1 overview is missing. Some ideas are irrelevant or not developed.",
        6: "Covers all parts of the task, but some ideas are not fully developed. A position is given, though it may not always be clear.",
        7: "Covers all parts of the task with a clear position throughout. Main ideas are extended and supported; Task 1 has a clear overview.",
        8: "Fully answers every part of the task with well-developed, relevant and well-supported ideas."
      },
      weak: "Technology is good and bad. Some people like it and some people don't like it. There are many things about technology.",
      strong: "While technology has made communication faster, I believe its effect on young people's concentration is largely negative, as I will explain.",
      why: "The strong version states a clear position and announces what the essay will argue. The weak version is vague and never answers the question.",
      tips: ["Underline every part of the question and check you answer each one.", "State your opinion in the introduction and repeat it in the conclusion.", "Task 1: always write an overview of the 2–3 main trends, without numbers."],
      quiz: [
        { q: "Task 2: “Do the advantages outweigh the disadvantages?” Which introduction ends better?", o: ["…In my view, the advantages clearly outweigh the drawbacks.", "…This essay will talk about this topic.", "…There are advantages and disadvantages.", "…Many people have different opinions."], a: 0, e: "It answers the exact question with a clear position." },
        { q: "Which sentence is a good Task 1 overview?", o: ["Overall, internet access rose sharply everywhere, with Japan highest throughout.", "In 2000, France had 14% and Japan had 30%.", "The chart is about the internet.", "I think the internet is very useful."], a: 0, e: "An overview summarises the main trends without detailed numbers or opinions." }
      ]
    },
    {
      bands: {
        5: "Some organisation, but paragraphs may be missing or confusing. Linking words are limited, repeated or wrong.",
        6: "Information is arranged logically, but linking can be mechanical or repetitive. Paragraphing is not always logical.",
        7: "Ideas are logically organised with clear progression. A range of linking devices is used, with some over- or under-use.",
        8: "Information is sequenced logically; cohesion is managed well and paragraphing is used skilfully."
      },
      weak: "Firstly, cars pollute. Secondly, cars are expensive. Thirdly, cars are dangerous. Fourthly, cars make noise.",
      strong: "Cars are a major source of pollution. This problem is made worse in cities, where traffic jams keep engines running for hours.",
      why: "The strong version links ideas through meaning (“This problem…”, “where…”), not just a list of “Firstly, Secondly”.",
      tips: ["One main idea per paragraph, introduced by a clear topic sentence.", "Use reference words (this, these, such, which) to connect sentences.", "Vary linking words, but never force them: “Moreover” in every sentence lowers your score."],
      quiz: [
        { q: "Which sentence links best to: “Prices rose by 30% in 2022.”?", o: ["This sharp increase led many families to cut spending.", "Moreover, prices rose.", "Firstly, families exist.", "In conclusion, prices."], a: 0, e: "“This sharp increase” refers back to the previous idea — real cohesion." },
        { q: "What is the main problem with “However, … Moreover, … However, … Furthermore, …” in every sentence?", o: ["Mechanical, over-used linking", "Too few linking words", "Spelling mistakes", "Wrong tense"], a: 0, e: "Examiners penalise linking that is mechanical or over-used." }
      ]
    },
    {
      bands: {
        5: "Limited vocabulary, often repeated. Noticeable spelling and word-formation errors that may cause difficulty for the reader.",
        6: "Adequate range for the task. Some less common words are attempted, with some errors in word choice or spelling.",
        7: "Enough range for flexibility and precision. Uses less common words and collocations, with occasional errors.",
        8: "A wide range used fluently and flexibly to convey precise meanings, with only rare errors."
      },
      weak: "There are a lot of bad things about pollution and it is a big problem for people's health.",
      strong: "Air pollution poses a serious threat to public health, contributing to respiratory diseases in densely populated areas.",
      why: "The strong version uses precise collocations (“poses a serious threat”, “densely populated”) instead of vague words like “bad things” and “big”.",
      tips: ["Replace vague words: thing, stuff, good, bad, big, a lot of.", "Learn collocations, not single words: “pose a threat”, “play a role”.", "Paraphrase the question instead of copying its words."],
      quiz: [
        { q: "Which is the most precise and academic?", o: ["Unemployment rose significantly.", "Unemployment got very big.", "There were a lot more jobless people.", "Unemployment became bad."], a: 0, e: "“rose significantly” is a natural, precise collocation." },
        { q: "Which collocation is correct?", o: ["to draw a conclusion", "to make a conclusion", "to do a conclusion", "to take a conclusion"], a: 0, e: "We “draw” or “reach” a conclusion." }
      ]
    },
    {
      bands: {
        5: "Mostly simple sentences; complex sentences are attempted but often inaccurate. Frequent errors in grammar and punctuation.",
        6: "A mix of simple and complex sentences, with some errors that rarely reduce communication.",
        7: "A variety of complex structures; frequent error-free sentences, with a few errors.",
        8: "A wide range of structures; the majority of sentences are error-free."
      },
      weak: "Many people move to cities. They want jobs. The cities become crowded. It is a problem.",
      strong: "Because many people move to cities in search of work, urban areas are becoming increasingly crowded, which puts pressure on housing.",
      why: "The strong version combines ideas with a subordinate clause, a passive-like structure and a relative clause — and stays accurate.",
      tips: ["Combine short sentences with because, although, which, while.", "Use a few passives and conditionals, but only if you can make them accurate.", "Keep 3 minutes at the end to check articles, plurals and verb agreement."],
      quiz: [
        { q: "Which sentence is both complex and correct?", o: ["Although prices rose, demand remained high.", "Although prices rose, but demand remained high.", "Prices rose, demand remained high although.", "Despite prices rose, demand remained high."], a: 0, e: "“Although” is not used with “but”, and “despite” needs a noun." },
        { q: "Which sentence has an error?", o: ["The informations are useful.", "The information is useful.", "This research is useful.", "The advice was useful."], a: 0, e: "“information” is uncountable: no -s, singular verb." }
      ]
    }
  ],
  speaking: [
    {
      bands: {
        5: "Usually keeps going, but relies on repetition, self-correction or slow speech. Simple linking is overused.",
        6: "Willing to speak at length, though coherence may be lost at times because of hesitation or repetition.",
        7: "Speaks at length without noticeable effort. Some hesitation, but uses a range of connectives flexibly.",
        8: "Speaks fluently with only rare repetition or self-correction; develops topics coherently."
      },
      weak: "Um… I like… um… my city. It's… er… nice. Yes.",
      strong: "I really like my city, mainly because it's right by the sea, so in summer I can go swimming after work, which is great for switching off.",
      why: "The strong answer keeps going naturally: answer + reason + example, linked with “because”, “so”, “which”.",
      tips: ["Use the formula: answer + reason + example.", "Replace “um” with a short silent pause or a phrase like “Let me think…”.", "Practise talking for 2 minutes non-stop with the Part 2 timer."],
      quiz: [
        { q: "“Do you like reading?” Which answer is most fluent?", o: ["Yes, especially novels — they help me relax after a long day at university.", "Yes.", "Um… yes… er… books.", "Reading is reading."], a: 0, e: "A direct answer, extended with a reason." },
        { q: "What is the best way to gain thinking time?", o: ["“That's an interesting question…”", "Saying “um” many times", "Staying silent for 10 seconds", "Changing the subject"], a: 0, e: "A natural phrase keeps you fluent while you think." }
      ]
    },
    {
      bands: {
        5: "Manages familiar topics, but with limited flexibility on unfamiliar ones. Rarely paraphrases.",
        6: "Has a wide enough vocabulary to discuss topics at length; generally paraphrases successfully.",
        7: "Uses vocabulary flexibly on many topics, with some less common and idiomatic words.",
        8: "A wide, flexible range used to convey precise meaning; skilful use of idiomatic language."
      },
      weak: "My hometown is good. There are good places and good food. People are good.",
      strong: "My hometown is quite laid-back — there's a lively old market, the food is fantastic, and people are really welcoming.",
      why: "The strong answer replaces “good” three times with precise, natural words (laid-back, lively, welcoming).",
      tips: ["Prepare topic vocabulary: hometown, work, studies, technology, environment.", "If you forget a word, paraphrase it: “the thing you use to…”.", "Use a few natural idioms, but never force them."],
      quiz: [
        { q: "Which word best replaces “very good” for a holiday?", o: ["unforgettable", "goodly", "very nice good", "ok"], a: 0, e: "Precise adjectives score higher than “very + basic word”." },
        { q: "You forget the word “umbrella”. What should you do?", o: ["Paraphrase: “the thing you hold over your head when it rains”", "Stop talking", "Say the word in French or Arabic", "Change topic"], a: 0, e: "Paraphrasing shows lexical flexibility." }
      ]
    },
    {
      bands: {
        5: "Basic sentence forms are fairly accurate; complex structures are limited and usually contain errors.",
        6: "A mix of simple and complex structures, with frequent mistakes in complex ones that rarely cause problems.",
        7: "A range of complex structures used with some flexibility; frequent error-free sentences.",
        8: "A wide range of structures used flexibly; most sentences are error-free."
      },
      weak: "When I was child, I go to my grandmother house every summer and we was very happy.",
      strong: "When I was a child, I used to spend every summer at my grandmother's house, which is where I learned to cook.",
      why: "The strong answer is accurate (past tenses, articles, possessive) and adds “used to” and a relative clause.",
      tips: ["Practise past tenses for Part 2 stories (past simple, used to, past continuous).", "Add relative clauses and conditionals naturally.", "Record yourself and note your 3 most frequent mistakes."],
      quiz: [
        { q: "Which sentence is correct?", o: ["If I had more time, I would travel more.", "If I would have more time, I travel more.", "If I have more time, I would travel more.", "If I had more time, I will travel more."], a: 0, e: "Second conditional: If + past simple, would + base verb." },
        { q: "Which sentence is correct?", o: ["I have lived here since 2018.", "I live here since 2018.", "I am living here since 2018.", "I lived here since 2018."], a: 0, e: "“since” + an action that continues → present perfect." }
      ]
    },
    {
      bands: {
        5: "Shows some features of good pronunciation, but mispronunciations often reduce clarity.",
        6: "Generally understood, though some words or sounds are mispronounced at times.",
        7: "Easy to understand; uses features like stress and intonation effectively, with some lapses.",
        8: "Easy to understand throughout; the accent has minimal effect on intelligibility."
      },
      weak: "I am inTERESted in phoTOgraphy. (stress on the wrong syllables, flat intonation)",
      strong: "I'm REALly INterested in phoTOGraphy — it's my FAvourite hobby. (natural stress, contractions, rising and falling intonation)",
      why: "Correct word stress and natural intonation make you easier to understand. Your accent itself is never penalised.",
      tips: ["Learn the stress of common words: PHOtograph, phoTOgraphy, photoGRAphic.", "Use contractions when speaking: I'm, it's, don't.", "Shadow native speakers: listen, then repeat at the same speed."],
      quiz: [
        { q: "Where is the stress in “photography”?", o: ["pho-TO-gra-phy", "PHO-to-gra-phy", "pho-to-GRA-phy", "pho-to-gra-PHY"], a: 0, e: "The stress is on the second syllable: phoTOgraphy." },
        { q: "Is a strong Algerian or French accent penalised?", o: ["No — only clarity matters", "Yes, always", "Only in Part 1", "Only for band 9"], a: 0, e: "Examiners judge how easy you are to understand, not your accent." }
      ]
    }
  ]
};

function bindCriteria(root = document) {
  $$("[data-crit]", root).forEach(b => b.onclick = () => { const [k, i] = b.dataset.crit.split(":"); openCriterion(k, +i); });
}
function openCriterion(k, i) {
  const [name, short] = CRITERIA[k][i], D = CRIT_DETAILS[k][i];
  const m = openModal(`<div class="modal-head" style="--img:url('${photo(k, 900)}')"><span class="eyebrow">${k === "writing" ? "Writing" : "Speaking"} · criterion 0${i + 1} · 25%</span><h2>${esc(name)}</h2><p>${esc(short)}</p></div>
    <div class="modal-body">
      <div class="crit-tabs" role="tablist">${["Band levels", "Weak vs strong", "How to improve", "Quick check"].map((t, j) => `<button data-ct="${j}" class="${j ? "" : "active"}">${t}</button>`).join("")}</div>
      <div class="crit-pane" data-cp="0">
        <p class="muted">Click a band to see what the examiner expects for <b>${esc(name)}</b>.</p>
        <div class="band-btns">${[5, 6, 7, 8].map(b => `<button data-b="${b}" class="${b === 7 ? "active" : ""}">Band ${b}</button>`).join("")}</div>
        <div class="band-desc" id="bDesc"></div>
      </div>
      <div class="crit-pane" data-cp="1" hidden>
        <div class="vs">
          <div class="vs-card weak"><span class="tag bad">Weaker answer</span><p>${esc(D.weak)}</p></div>
          <div class="vs-card strong"><span class="tag good">Stronger answer</span><p>${esc(D.strong)}</p>${k === "speaking" ? `<button class="btn btn-ghost btn-sm" id="sayStrong">${ic("volume", "sm")} Listen</button>` : ""}</div>
        </div>
        <div class="why"><b>Why it scores higher:</b> ${esc(D.why)}</div>
      </div>
      <div class="crit-pane" data-cp="2" hidden>
        <ol class="improve">${D.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ol>
      </div>
      <div class="crit-pane" data-cp="3" hidden><div id="cQuiz"></div></div>
    </div>
    <div class="modal-foot"><span class="muted small">${i > 0 ? `<button class="link-btn" data-nav="${i - 1}">← ${esc(CRITERIA[k][i - 1][0])}</button>` : ""}${i < 3 ? `<button class="link-btn" data-nav="${i + 1}">${esc(CRITERIA[k][i + 1][0])} →</button>` : ""}</span>
      <button class="btn btn-primary" id="cPractice">Practise ${k === "writing" ? "Writing" : "Speaking"} ${ic("arrow", "arrow")}</button></div>`, "wide");
  const showBand = b => { $$(".band-btns button", m).forEach(x => x.classList.toggle("active", +x.dataset.b === b)); const d = $("#bDesc", m); d.classList.remove("swap"); void d.offsetWidth; d.classList.add("swap"); d.innerHTML = `<div class="bd-num">${b}</div><p>${esc(D.bands[b])}</p>`; };
  $$(".band-btns button", m).forEach(x => x.onclick = () => showBand(+x.dataset.b)); showBand(7);
  let quizStarted = false;
  $$("[data-ct]", m).forEach(t => t.onclick = () => {
    $$("[data-ct]", m).forEach(x => x.classList.toggle("active", x === t));
    $$("[data-cp]", m).forEach(p => p.hidden = p.dataset.cp !== t.dataset.ct);
    if (t.dataset.ct === "3" && !quizStarted) { quizStarted = true; stepQuiz($("#cQuiz", m), D.quiz, (pct, c, n) => { $("#cQuiz", m).innerHTML = demoResult(pct, c, n); }); }
  });
  const say = $("#sayStrong", m); if (say) say.onclick = () => speak(D.strong.replace(/\(.*?\)/g, ""), { rate: .95 });
  $$("[data-nav]", m).forEach(b => b.onclick = () => openCriterion(k, +b.dataset.nav));
  $("#cPractice", m).onclick = () => { closeModal(); startModule(k); };
}


/* ---------------- Livres Collins English for IELTS ---------------- */
const COLLINS_SEARCH = q => `https://collins.co.uk/search?q=${encodeURIComponent(q)}`;
const BOOKS = [
  { id: "gr-reading", series: "Get Ready for IELTS", title: "Get Ready for IELTS Reading", tier: "start", band: "IELTS 4+ (A2+)", skill: "reading", color: "#0f766e",
    url: "https://collins.co.uk/products/9780007460649",
    about: "Builds the basic reading skills you need before IELTS-style passages: skimming, scanning and understanding the main question types step by step.",
    how: "Do one unit, then a Reading passage on this site at A2 or B1 level to apply the same strategy." },
  { id: "gr-listening", series: "Get Ready for IELTS", title: "Get Ready for IELTS Listening", tier: "start", band: "IELTS 4+ (A2+)", skill: "listening", color: "#0e7490",
    url: "https://collins.co.uk/products/9780008765422",
    about: "Comes with audio and trains you on everyday situations, numbers, spelling and short talks, for learners starting from around band 3–4.",
    how: "After each unit, practise a recording on this site at 0.8× speed, then again at 1×." },
  { id: "gr-writing", series: "Get Ready for IELTS", title: "Get Ready for IELTS Writing", tier: "start", band: "IELTS 4+ (A2+)", skill: "writing", color: "#b45309",
    url: COLLINS_SEARCH("Get Ready for IELTS Writing"),
    about: "Introduces Task 1 and Task 2 with simple models: organising paragraphs, describing a chart and giving a clear opinion.",
    how: "Write the matching Task on this site and use the automatic analysis to check length, paragraphs and linking words." },
  { id: "gr-speaking", series: "Get Ready for IELTS", title: "Get Ready for IELTS Speaking", tier: "start", band: "IELTS 4+ (A2+)", skill: "speaking", color: "#7c3aed",
    url: "https://collins.co.uk/products/9780008765446",
    about: "Comes with audio and helps you answer Part 1 questions, prepare a Part 2 talk and gain confidence speaking for longer.",
    how: "Record yourself on this site's Speaking module and compare your speed and fillers week by week." },
  { id: "sk-reading", series: "Collins English for IELTS", title: "Reading for IELTS", tier: "skills", band: "IELTS 5–6+ (B1+)", skill: "reading", color: "#047857",
    url: "https://collins.co.uk/products/9780008367503",
    about: "For learners whose reading is holding back their score: exam strategies, all the question types and timed practice on academic texts.",
    how: "Use it alongside the B1 and B2 Reading passages on this site and keep to 20 minutes per passage." },
  { id: "sk-listening", series: "Collins English for IELTS", title: "Listening for IELTS", tier: "skills", band: "IELTS 5–6+ (B1+)", skill: "listening", color: "#be185d",
    url: COLLINS_SEARCH("Listening for IELTS"),
    about: "Covers the four parts of the Listening test, with audio and strategies for predicting answers and avoiding distractors.",
    how: "Pair each unit with a B1/B2 recording on this site, listening only once at 1× speed." },
  { id: "sk-writing", series: "Collins English for IELTS", title: "Writing for IELTS", tier: "skills", band: "IELTS 5–6+ (B1+)", skill: "writing", color: "#c2410c",
    url: "https://collins.co.uk/products/9780008367534",
    about: "For Academic candidates at band 5–5.5 aiming for 6 or higher: Task 1 data description and Task 2 essay structure, with model answers.",
    how: "After each unit, write the same type of task here and compare with the model answer on this site." },
  { id: "sk-speaking", series: "Collins English for IELTS", title: "Speaking for IELTS", tier: "skills", band: "IELTS 5–6+ (B1+)", skill: "speaking", color: "#6d28d9",
    url: COLLINS_SEARCH("Speaking for IELTS"),
    about: "Topic-based units with audio for all three parts of the Speaking test, focusing on fluency and developing answers.",
    how: "Practise the same topic with a cue card on this site and check your transcript for repeated words." },
  { id: "sk-vocab", series: "Collins English for IELTS", title: "IELTS Vocabulary", tier: "skills", band: "IELTS 5–6+ (B1+)", skill: "vocab", color: "#a16207",
    url: "https://collins.co.uk/products/9780007456826",
    about: "Topic vocabulary for the exam, with answers and audio, aimed at learners around band 5–5.5 who want band 6 or higher.",
    how: "Add new words to your flashcard routine and reuse them in your next Writing task." },
  { id: "sk-grammar", series: "Collins English for IELTS", title: "IELTS Grammar", tier: "skills", band: "IELTS 5–6+ (B1+)", skill: "grammar", color: "#1d4ed8",
    url: "https://collins.co.uk/collections/all/products/9780007456833",
    about: "The grammar that matters most for IELTS, with answers, to improve accuracy and range in Writing and Speaking.",
    how: "Study a unit, then complete the matching grammar lesson on this site to test yourself." },
  { id: "practice", series: "Collins English for IELTS", title: "Practice Tests for IELTS", tier: "tests", band: "All levels", skill: "all", color: "#141414",
    url: COLLINS_SEARCH("Practice Tests for IELTS"),
    about: "Full practice tests in exam conditions, useful in the final weeks to check your timing and your overall band.",
    how: "Mark Listening and Reading out of 40, then use the score calculator on this site to estimate your overall band." }
];
const BOOK_TIERS = { start: "Starting out · band 4", skills: "Skills · band 5–6+", tests: "Exam practice" };
const SKILL_LABEL = { reading: "Reading", listening: "Listening", writing: "Writing", speaking: "Speaking", vocab: "Vocabulary", grammar: "Grammar", all: "All skills" };

function viewBooks() {
  S.books = S.books || {};
  const owned = BOOKS.filter(b => S.books[b.id]).length, done = BOOKS.filter(b => S.books[b.id] === "done").length;
  app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="${S.level ? "" : "padding-top:30px;padding-bottom:60px"}">
    ${pageHero("vocab", "Revise with books", "Collins English for IELTS", "A guide to the Collins books for IELTS: which one to choose for your level, what each covers, and how to use it with the exercises on this site.",
      `<div class="hero-timer"><div class="small">My reading list</div><span class="timer">${done}/${owned || 0}</span></div>`)}
    <div class="free-books"><div class="sec-head" style="margin-bottom:20px"><span class="eyebrow">Free</span><h2>IELTS Pro study books — free for every level</h2><p>Read online or save as PDF. Your placement test tells you which one to start with.</p></div>
      <div class="fb-grid">${LEVELS.map(l => `<a class="fb-card" href="#/book/${l.id}" style="--bc:${BOOK_COLORS[l.id]}"><div class="b3-cover small"><span>IELTS Pro · free</span><b>${l.id}</b><em>${l.name}</em></div><div><b>${l.id} study book</b><span>Band ${l.band} · ${S.placement && S.placement.level === l.id ? "recommended for you" : buildBook(l).length + " chapters"}</span></div></a>`).join("")}</div></div>
    <h2 class="paid-title">Collins English for IELTS <span>(paid books, optional)</span></h2>
    <div class="books-intro">
      <p>These books are sold by the publisher HarperCollins and are not included on this site. Use the links to see each book on <b>collins.co.uk</b>. Mark the ones you have so you can track your progress.</p>
      <div class="book-progress"><div class="row small" style="font-weight:700"><span>${owned} book${owned === 1 ? "" : "s"} in my list</span><div class="spacer"></div><span>${done} finished</span></div><div class="bar"><div style="width:${owned ? done / owned * 100 : 0}%;background:var(--red)"></div></div></div>
    </div>

    <div class="book-filters">
      <div class="filter-group"><span>Level</span>${[["all", "All"], ["start", "Band 4"], ["skills", "Band 5–6+"], ["tests", "Practice tests"]].map(([k, n], i) => `<button data-tier="${k}" class="${i ? "" : "active"}">${n}</button>`).join("")}</div>
      <div class="filter-group"><span>Skill</span>${[["all", "All"], ["reading", "Reading"], ["listening", "Listening"], ["writing", "Writing"], ["speaking", "Speaking"], ["vocab", "Vocabulary"], ["grammar", "Grammar"]].map(([k, n], i) => `<button data-skill="${k}" class="${i ? "" : "active"}">${n}</button>`).join("")}</div>
    </div>

    <div class="book-grid">
      ${BOOKS.map((b, i) => `<article class="book reveal" data-t="${b.tier}" data-s="${b.skill}" style="--bc:${b.color};--d:${(i % 4) * .06}s">
        <div class="cover"><span class="c-series">${esc(b.series)}</span><b>${esc(b.title)}</b><span class="c-band">${esc(b.band)}</span></div>
        <div class="book-body">
          <div class="row" style="gap:6px"><span class="tag neutral">${BOOK_TIERS[b.tier]}</span><span class="tag">${SKILL_LABEL[b.skill]}</span></div>
          <h3>${esc(b.title)}</h3>
          <p>${esc(b.about)}</p>
          <div class="book-how"><b>How to use it here:</b> ${esc(b.how)}</div>
          <div class="book-actions">
            <div class="own" role="group" aria-label="My list">
              <button data-own="${b.id}" data-v="have" class="${S.books[b.id] === "have" ? "on" : ""}">I have it</button>
              <button data-own="${b.id}" data-v="done" class="${S.books[b.id] === "done" ? "on" : ""}">Finished</button>
            </div>
            <a class="btn btn-ghost btn-sm" href="${b.url}" target="_blank" rel="noopener">View on collins.co.uk ${ic("arrow", "sm arrow")}</a>
            ${b.skill === "all" ? `<button class="btn btn-primary btn-sm" data-go-calc>Score calculator</button>` : `<button class="btn btn-primary btn-sm" data-practise="${b.skill}">Practise ${SKILL_LABEL[b.skill]}</button>`}
          </div>
        </div>
      </article>`).join("")}
    </div>

    <section class="sec" style="padding-bottom:0">
      <div class="sec-head reveal"><span class="eyebrow">Revision plan</span><h2>Books + this site, step by step</h2><p>A simple order to follow, depending on your band from the placement test.</p></div>
      <div class="plan-steps">
        ${[["01", "Band 3.5–4.5", "Get Ready for IELTS", "Start with the Get Ready books for your weakest skill. On this site, work through the A2 course and do one exercise a day.", "start"],
           ["02", "Band 5–6", "Skills books", "Move to Reading, Listening, Writing and Speaking for IELTS, plus IELTS Grammar and IELTS Vocabulary. On this site, follow the B1 then B2 course.", "skills"],
           ["03", "Final 4–6 weeks", "Practice Tests", "Do one full practice test per week in exam conditions, then revise your weak points with the C1 course and the Toolkit.", "tests"]]
          .map(([n, b, t, d, tier], i) => `<div class="pstep reveal" style="--d:${i * .12}s"><div class="pnum-big">${n}</div><span class="tag">${b}</span><h3>${t}</h3><p>${d}</p><button class="link-btn" data-tier-jump="${tier}">See these books →</button></div>`).join("")}
      </div>
    </section>
  </div>`;
  let tier = "all", skill = "all";
  const apply = () => $$(".book", app).forEach(c => { const ok = (tier === "all" || c.dataset.t === tier) && (skill === "all" || c.dataset.s === skill || c.dataset.s === "all"); c.classList.toggle("hide", !ok); if (ok) c.classList.add("in"); });
  $$("[data-tier]", app).forEach(b => b.onclick = () => { tier = b.dataset.tier; $$("[data-tier]", app).forEach(x => x.classList.toggle("active", x === b)); apply(); });
  $$("[data-skill]", app).forEach(b => b.onclick = () => { skill = b.dataset.skill; $$("[data-skill]", app).forEach(x => x.classList.toggle("active", x === b)); apply(); });
  $$("[data-tier-jump]", app).forEach(b => b.onclick = () => { $(`[data-tier="${b.dataset.tierJump}"]`, app).click(); $(".book-filters", app).scrollIntoView({ behavior: "smooth", block: "start" }); });
  $$("[data-own]", app).forEach(b => b.onclick = () => { const id = b.dataset.own, v = b.dataset.v; S.books[id] = S.books[id] === v ? undefined : v; if (!S.books[id]) delete S.books[id]; save(); const y = scrollY; viewBooks(); initReveal(); $$(".book", app).forEach(c => c.classList.add("in")); scrollTo(0, y); toast(S.books[id] === "done" ? "Book marked as finished" : S.books[id] ? "Added to your reading list" : "Removed from your list"); });
  $$("[data-practise]", app).forEach(b => b.onclick = () => startModule(b.dataset.practise));
  $$("[data-go-calc]", app).forEach(b => b.onclick = () => { location.hash = S.level ? "#/toolkit/exam" : "#/"; setTimeout(() => document.getElementById("score")?.scrollIntoView({ behavior: "smooth" }), 400); });
}


/* ---------------- Livres de révision gratuits (IELTS Pro) ---------------- */
const FREE_RESOURCES = [
  ["IELTS — official preparation resources", "Free sample questions and practice materials from the IELTS partners.", "https://ielts.org/take-a-test/preparation-resources"],
  ["IDP IELTS — Prepare", "Free practice tests, videos and preparation tips.", "https://ielts.idp.com/prepare"],
  ["BBC Learning English — 6 Minute English", "Short British English podcasts with transcripts, ideal for Listening.", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english"]
];
const BOOK_COLORS = { A2: "#0f766e", B1: "#1d4ed8", B2: "#c2410c", C1: "#7c3aed" };

function buildBook(L) {
  const ch = [];
  const answerBox = (txt) => `<details class="ans-box"><summary>Show answer</summary><div>${txt}</div></details>`;
  const quizBlock = (qs) => `<ol class="book-ex">${qs.map(q => `<li><p>${esc(q.q)}</p><div class="opts">${q.o.map((o, i) => `<span>${"abcd"[i]}) ${esc(o)}</span>`).join("")}</div>${answerBox(`<b>${esc(q.o[q.a])}</b>${q.e ? " — " + esc(q.e) : ""}`)}</li>`).join("")}</ol>`;
  // NB : dans les données, la bonne réponse est toujours la 1re option (elles sont mélangées à l'écran) → on mélange ici de façon stable.
  const shuffled = qs => qs.map((q, k) => { if (q.noShuffle) return q; const order = q.o.map((_, i) => i); const rot = (k * 3 + 1) % order.length; const o = order.slice(rot).concat(order.slice(0, rot)); return { ...q, o: o.map(i => q.o[i]), a: o.indexOf(q.a) }; });

  ch.push({ kicker: "Welcome", title: `Your ${L.id} study book`, html: `
    <p class="lead-p">This free book goes with the <b>${L.id} — ${L.name}</b> course on IELTS Pro (band ${L.band}). Your target is <b>band ${L.target.toFixed(1)}</b>.</p>
    <p>${esc(L.goal)}</p>
    <h3>How to use this book</h3>
    <ol><li>Read one chapter a day, in order.</li><li>Do the exercises <b>before</b> opening the answers.</li><li>After each chapter, do the matching exercise on the site to check your progress.</li><li>Keep a notebook of new words and your own mistakes.</li></ol>
    <h3>Your 7-day plan</h3>
    <ul class="plan-list">${PLAN.map(p => `<li><b>${p.day}</b> ${esc(p.txt)}</li>`).join("")}</ul>
    <h3>Key advice for your level</h3>
    <ul>${L.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` });

  L.grammar.forEach((g, i) => ch.push({ kicker: `Grammar ${i + 1}`, title: g.title, html: `
    ${g.html}
    <h3>Examples</h3>${g.examples.map(e => `<p class="ex-line">${esc(e)}</p>`).join("")}
    <div class="book-warn"><b>Common mistake:</b> ${esc(g.tip)}</div>
    <h3>Exercises</h3>${quizBlock(shuffled(g.quiz))}` }));

  L.vocab.forEach((set, i) => ch.push({ kicker: `Vocabulary ${i + 1}`, title: set.title, html: `
    <p>Learn each word with its example. Cover the definition and test yourself, then write your own sentence.</p>
    <div class="word-list">${set.words.map(v => `<div class="wl"><b>${esc(v.w)}</b><span class="fr">${esc(v.fr)}</span><p>${esc(v.d)}</p><em>${esc(v.ex)}</em></div>`).join("")}</div>
    <h3>Check yourself</h3>
    <ol class="book-ex">${set.words.slice(0, 6).map(v => `<li><p>Which word means: “${esc(v.d)}”?</p>${answerBox(`<b>${esc(v.w)}</b> — ${esc(v.ex)}`)}</li>`).join("")}</ol>` }));

  const R = L.reading[0];
  ch.push({ kicker: "Reading", title: "Reading strategies", html: `
    <h3>The method</h3>
    <ol><li><b>Read the questions first</b> and underline the key words.</li><li><b>Skim</b> the passage in 1–2 minutes to understand each paragraph's main idea.</li><li><b>Scan</b> for names, numbers and paraphrases of your key words.</li><li>For <b>True / False / Not Given</b>: False = the text says the opposite; Not Given = the text does not say.</li><li>Keep to about <b>20 minutes per passage</b>.</li></ol>
    <h3>Practice passage: ${esc(R.title)}</h3>
    <div class="book-passage">${paras(R.text)}</div>
    <h3>Questions</h3>${quizBlock(shuffled(R.questions))}` });

  const Li = L.listening[0];
  ch.push({ kicker: "Listening", title: "Listening strategies", html: `
    <h3>The method</h3>
    <ol><li>Use the reading time to <b>predict</b> the type of answer: a number, a name, a place?</li><li>Listen for <b>paraphrases</b>, not the exact words of the question.</li><li>Watch out for <b>corrections</b>: “sorry, I mean…” — the last information is the answer.</li><li>Check <b>spelling and plurals</b>: a wrong spelling is a wrong answer.</li></ol>
    <h3>Transcript practice: ${esc(Li.title)}</h3>
    <p>Play this recording on the site first. Then read the transcript and underline the answers.</p>
    <div class="book-passage">${esc(Li.script)}</div>
    <h3>Questions</h3>${quizBlock(shuffled(Li.questions))}` });

  ch.push({ kicker: "Writing", title: "Writing: tasks and model answers", html: `
    <p>Task 1 (about 20 minutes, 150+ words) describes data. Task 2 (about 40 minutes, 250+ words) is an essay and counts <b>double</b>.</p>
    ${L.writing.map((w, i) => `<h3>${i + 1}. ${esc(w.type)}</h3><p class="book-prompt">${esc(w.prompt)}</p>
      <ul>${w.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <p><b>Try it yourself first</b>, then compare with the model answer.</p>
      <details class="ans-box"><summary>Show model answer</summary><div class="model-answer">${esc(w.model)}</div></details>`).join("")}` });

  const SP = L.speaking;
  ch.push({ kicker: "Speaking", title: "Speaking: questions and cue cards", html: `
    <h3>Part 1 — about you (4–5 minutes)</h3><ul>${SP.part1.map(q => `<li>${esc(q)}</li>`).join("")}</ul>
    <h3>Part 2 — cue cards (1 minute to prepare, 2 minutes to speak)</h3>
    ${SP.cards.map(c => `<div class="book-cue"><b>${esc(c.topic)}</b><p>You should say:</p><ul>${c.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("")}
    <h3>Part 3 — discussion</h3><ul>${SP.part3.map(q => `<li>${esc(q)}</li>`).join("")}</ul>
    <h3>Useful phrases</h3>
    ${TOOLKIT.find(t => t.id === "speaking").groups.map(g => `<p><b>${esc(g.name)}:</b> ${g.items.map(x => esc(x[0])).join(" · ")}</p>`).join("")}` });

  const errs = TOOLKIT.find(t => t.id === "errors");
  ch.push({ kicker: "Accuracy", title: "Common mistakes to avoid", html: `
    <p>These mistakes appear again and again in IELTS answers. Learn the correct form and check your own writing for them.</p>
    ${errs.groups.map(g => `<h3>${esc(g.name)}</h3><ul>${g.items.map(([a, b]) => `<li>${esc(a)}${b ? ` <span class="muted">(${esc(b)})</span>` : ""}</li>`).join("")}</ul>`).join("")}
    <h3>Useful phrases for Writing</h3>
    ${["task1", "task2"].map(id => TOOLKIT.find(t => t.id === id)).map(t => `<p><b>${esc(t.title)}:</b> ${t.groups.map(g => g.items.slice(0, 2).map(x => esc(x[0])).join(" · ")).join(" · ")}</p>`).join("")}` });

  ch.push({ kicker: "Next steps", title: "Free official resources", html: `
    <p>When you finish this book, take a full practice test in exam conditions. These resources are <b>free</b>:</p>
    <div class="res-list">${FREE_RESOURCES.map(([t, d, u]) => `<a class="res" href="${u}" target="_blank" rel="noopener"><b>${esc(t)}</b><span>${esc(d)}</span><small>${u.replace(/^https:\/\//, "")}</small></a>`).join("")}</div>
    <p>Then come back to IELTS Pro, finish every exercise of your level at 70% and move up to the next level.</p>` });
  return ch;
}

function viewBook(p) {
  const parts = (location.hash.replace(/^#\/?/, "").split("/"));
  const L = LEVELS.find(l => l.id === (parts[1] || p)) || lvl() || LEVELS[0];
  const chapters = buildBook(L);
  S.bookRead = S.bookRead || {}; S.bookRead[L.id] = S.bookRead[L.id] || [];
  let cur = Math.min(chapters.length - 1, Math.max(0, parseInt(parts[2], 10) || S.bookRead[L.id].lastPage || 0));
  const color = BOOK_COLORS[L.id];
  app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="${S.level ? "" : "padding-top:30px;padding-bottom:60px"}">
    <div class="book-top" style="--bc:${color}">
      <div class="book-3d"><div class="b3-cover"><span>IELTS Pro · free study book</span><b>${L.id}</b><em>${L.name}</em><small>Band ${L.band} → ${L.target.toFixed(1)}</small></div></div>
      <div>
        <span class="eyebrow">Free study book</span><h1 class="book-h1">${L.id} — ${L.name}</h1>
        <p class="muted">${chapters.length} chapters · grammar, vocabulary, the four skills, model answers and an answer key. Free to read online or save as PDF.</p>
        <div class="bar" style="max-width:420px;margin:14px 0 6px"><div id="bookBar" style="background:var(--red)"></div></div>
        <div class="small muted" id="bookProg"></div>
        <div class="row" style="margin-top:16px">
          <button class="btn btn-primary" id="bkPdf">${ic("arrow", "sm")} Save as PDF</button>
          <div class="lvl-switch-books">${LEVELS.map(l => `<a href="#/book/${l.id}" class="${l.id === L.id ? "on" : ""}">${l.id}</a>`).join("")}</div>
        </div>
      </div>
    </div>
    <div class="reader">
      <nav class="toc" aria-label="Chapters">${chapters.map((c, i) => `<button data-ch="${i}"><span class="tn">${String(i + 1).padStart(2, "0")}</span><span><small>${esc(c.kicker)}</small>${esc(c.title)}</span><i class="tick-dot"></i></button>`).join("")}</nav>
      <div class="sheet-wrap">
        <article class="sheet" id="sheet"></article>
        <div class="sheet-nav"><button class="btn btn-ghost" id="bkPrev">← Previous</button><span class="small muted" id="bkCount"></span><button class="btn btn-primary" id="bkNext">Next →</button></div>
      </div>
    </div>
    <div id="printBook" class="print-only"></div>
  </div>`;
  const show = (i, dir = 0) => {
    cur = i; const c = chapters[i];
    if (!S.bookRead[L.id].includes(i)) S.bookRead[L.id].push(i);
    S.bookRead[L.id].lastPage = i; save();
    const sh = $("#sheet"); sh.className = "sheet " + (dir > 0 ? "turn-next" : dir < 0 ? "turn-prev" : "turn-in");
    sh.innerHTML = `<div class="sheet-kicker">Chapter ${i + 1} · ${esc(c.kicker)}</div><h2>${esc(c.title)}</h2>${c.html}<div class="sheet-foot">${L.id} study book · page ${i + 1}</div>`;
    $$(".toc button").forEach((b, k) => { b.classList.toggle("active", k === i); b.classList.toggle("read", S.bookRead[L.id].includes(k)); });
    $("#bkPrev").disabled = i === 0;
    $("#bkNext").textContent = i === chapters.length - 1 ? "Practise on the site →" : "Next →";
    $("#bkCount").textContent = `${i + 1} / ${chapters.length}`;
    const n = S.bookRead[L.id].length; $("#bookBar").style.width = (n / chapters.length * 100) + "%";
    $("#bookProg").textContent = `${n} of ${chapters.length} chapters read`;
    history.replaceState(null, "", `#/book/${L.id}/${i}`);
  };
  $$(".toc button").forEach(b => b.onclick = () => { show(+b.dataset.ch, +b.dataset.ch > cur ? 1 : -1); $(".sheet-wrap").scrollIntoView({ behavior: "smooth", block: "start" }); });
  $("#bkPrev").onclick = () => { if (cur > 0) { show(cur - 1, -1); $(".sheet-wrap").scrollIntoView({ behavior: "smooth", block: "start" }); } };
  $("#bkNext").onclick = () => { if (cur < chapters.length - 1) { show(cur + 1, 1); $(".sheet-wrap").scrollIntoView({ behavior: "smooth", block: "start" }); } else { if (!S.level) { S.level = L.id; save(); } location.hash = "#/dashboard"; } };
  const key = e => { if (e.target.matches("input,textarea")) return; if (e.key === "ArrowRight") $("#bkNext").click(); if (e.key === "ArrowLeft" && cur > 0) $("#bkPrev").click(); };
  document.addEventListener("keydown", key); onLeave(() => document.removeEventListener("keydown", key));
  $("#bkPdf").onclick = () => {
    $("#printBook").innerHTML = `<div class="pb-cover" style="--bc:${color}"><span>IELTS Pro · free study book</span><h1>${L.id} — ${L.name}</h1><p>Band ${L.band} → target ${L.target.toFixed(1)}</p></div>` +
      chapters.map((c, i) => `<section class="pb-ch"><div class="sheet-kicker">Chapter ${i + 1} · ${esc(c.kicker)}</div><h2>${esc(c.title)}</h2>${c.html}</section>`).join("");
    $$("#printBook details").forEach(d => d.open = true);
    toast("Choose “Save as PDF” in the print window");
    setTimeout(() => window.print(), 300);
  };
  show(cur);
}


/* ---------------- Page publicitaire : Solvarynlabs · Aïn Beïda ---------------- */
const SITE_URL = "https://solvarynlabs-spec.github.io/iels/";
const STUDIO = { name: "Solvarynlabs", city: "Aïn Beïda", region: "Oum El Bouaghi", country: "Algeria", github: "https://github.com/solvarynlabs-spec" };

function stampSVG(id = "stamp") {
  return `<svg class="stamp" viewBox="0 0 200 200" aria-hidden="true">
    <defs><path id="${id}" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs>
    <circle cx="100" cy="100" r="96" fill="var(--red)"/>
    <g class="stamp-ring"><text font-size="15.5" font-weight="800" letter-spacing="3.2" fill="#fff"><textPath href="#${id}">MADE IN AÏN BEÏDA · ALGERIA · BY SOLVARYNLABS ·</textPath></text></g>
    <text x="100" y="96" text-anchor="middle" font-size="30" font-weight="800" fill="#fff">IELTS</text>
    <text x="100" y="126" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">PRO</text>
  </svg>`;
}

// Scène de bureau dessinée (illustration originale) pour les cartes de l'équipe
function devScene(i) {
  const code = i === 0
    ? [[0, 70], [12, 110], [12, 84], [24, 120], [12, 64], [0, 40]]
    : [[0, 96], [12, 72], [24, 118], [24, 90], [12, 56], [0, 48]];
  return `<svg viewBox="0 0 360 200" class="scene-svg" aria-hidden="true">
    <rect width="360" height="200" fill="var(--dc)"/>
    <circle cx="300" cy="40" r="70" fill="#fff" opacity=".06"/><circle cx="40" cy="180" r="90" fill="#fff" opacity=".05"/>
    <g class="sc-window"><rect x="22" y="22" width="78" height="62" rx="4" fill="#fff" opacity=".12"/><path d="M61 22 V84 M22 53 H100" stroke="var(--dc)" stroke-width="4"/></g>
    <rect x="0" y="160" width="360" height="40" fill="var(--dc2)"/>
    <rect x="0" y="156" width="360" height="6" fill="#fff" opacity=".18"/>
    <g class="sc-laptop">
      <rect x="112" y="58" width="150" height="96" rx="8" fill="#1d1d1d"/>
      <rect x="120" y="66" width="134" height="80" rx="3" fill="#0f0f0f"/>
      ${code.map(([x, w], k) => `<rect class="code-ln" x="${128 + x}" y="${74 + k * 12}" width="${w * .9}" height="6" rx="3" fill="${k % 3 === 0 ? "#ff5c7a" : k % 3 === 1 ? "#ffffff" : "#8fb3dc"}" opacity=".9" style="animation-delay:${k * .45}s"/>`).join("")}
      <rect class="cursor" x="${128 + code[5][0] + code[5][1] * .9 + 4}" y="134" width="5" height="8" fill="#fff"/>
      <path d="M100 154 H274 L266 162 H108 Z" fill="#2a2a2a"/>
    </g>
    <g class="sc-mug"><rect x="284" y="128" width="26" height="30" rx="4" fill="#fff"/><path d="M310 134 q10 0 10 9 q0 9 -10 9" fill="none" stroke="#fff" stroke-width="4"/>
      <path class="steam" d="M290 122 q-6 -9 0 -18 q6 -9 0 -18" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>
      <path class="steam s2" d="M302 122 q-6 -9 0 -18 q6 -9 0 -18" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>
    <g class="sc-flag"><rect x="40" y="104" width="3" height="54" fill="#fff" opacity=".85"/>
      <g class="flag-cloth"><rect x="43" y="104" width="16" height="22" fill="#006233"/><rect x="59" y="104" width="16" height="22" fill="#fff"/><circle cx="59" cy="115" r="6" fill="#d21034"/><circle cx="61" cy="115" r="5" fill="#fff"/></g></g>
    <g class="sc-plant"><path d="M330 158 l-6 -24 h24 l-6 24 z" fill="#fff" opacity=".9"/><path d="M336 134 q-14 -16 -4 -30 M336 134 q2 -22 16 -28 M336 134 q-4 -10 -18 -12" fill="none" stroke="#7bd88f" stroke-width="4" stroke-linecap="round"/></g>
  </svg>`;
}

function viewAbout() {
  const exercises = LEVELS.reduce((n, l) => n + allItemsCount(l), 0);
  const share = encodeURIComponent(`IELTS Pro — find your IELTS level and prepare for the exam, made in Aïn Beïda by Solvarynlabs: ${SITE_URL}`);
  app.innerHTML = `
  <section class="ad-hero">
    <div class="ad-bg" aria-hidden="true">${["IELTS", "BAND 7", "READING", "WRITING", "SPEAKING", "LISTENING", "UK"].map((w, i) => `<span style="--i:${i}">${w}</span>`).join("")}</div>
    <div class="ad-glow" aria-hidden="true"></div>
    <div class="wrap ad-hero-in">
      <div class="ad-copy">
        <h1 class="display ad-title">Your <em>IELTS coach</em>, in your pocket.</h1>
        <p class="ad-lead">Find your real level, follow the course made for it and practise with real teachers in live video classes. Built by <b>${STUDIO.name}</b> for every student who wants to study in the UK and beyond.</p>
        <div class="row" style="margin-top:28px">
          <a class="btn btn-white btn-lg" href="#/test">Take the placement test ${ic("arrow", "arrow")}</a>
          <button class="btn btn-outline-white btn-lg" data-scroll="share">${ic("play", "sm")} Watch the video</button>
        </div>
        <div class="ad-badges"><span>5 full timed tests</span><span>Live video classes</span><span>Works on phone</span><span>British English</span></div>
      </div>
      <div class="ad-visual">
        <div class="ph-float ph-f1"><b>Band 7.0</b><span>Overall score</span></div>
        <div class="ph-float ph-f2"><i class="ph-dot"></i><span>Live class · 17:00</span></div>
        <div class="ph-float ph-f3"><b>✓</b><span>Writing corrected</span></div>
        <div class="ad-phone">
          <div class="ph-notch"></div>
          <div class="ad-screen">
            <div class="ph-status"><span>9:41</span><span class="ph-icons"><i></i><i></i><i></i></span></div>
            <div class="ph-app"><span class="ph-logo">i</span><b>IELTS<em>Pro</em></b><span class="ph-live">● LIVE</span></div>
            <div class="ph-video"><video id="heroVid" src="assets/ielts-pro-promo.mp4" poster="assets/ielts-pro-promo.jpg" autoplay muted loop playsinline preload="metadata" aria-label="IELTS Pro promotional video"></video>
              <button class="ph-sound" id="heroSound" aria-label="Turn the sound on">🔇</button></div>
            <div class="ph-card"><small>Your level</small><b>B2 · band 6.5</b><div class="ph-bar"><i></i></div><span>Target band 7.0</span></div>
            <div class="ph-cta">Start my course →</div>
          </div>
          <div class="ph-shine"></div>
        </div>
      </div>
    </div>
  </section>

  <div class="wrap">
    <section class="ad-strip reveal">
      ${[["5", "full timed placement tests"], [String(exercises), "corrected exercises"], ["Live", "video classes with teachers"], ["4", "study books"]].map(([n, l], i) => `<div style="--d:${i * .08}s"><b>${n}</b><span>${l}</span></div>`).join("")}
    </section>

    <section class="sec ad-where">
      <div class="reveal from-left">
        <span class="eyebrow">Where it's made</span>
        <h2 class="h2-sec">From ${STUDIO.city} to the world</h2>
        <p class="muted">${STUDIO.name} is a small studio based in <b>${STUDIO.city}</b> (${STUDIO.region}), in eastern Algeria. We built IELTS Pro because good IELTS preparation is often expensive and hard to find. Our goal: give every Algerian student a serious, affordable way to reach band 6.5 and 7 — the score most UK universities ask for.</p>
        <ul class="ad-list"><li>Designed and developed in ${STUDIO.city}</li><li>Content written for IELTS Academic, in English</li><li>Open to everyone, everywhere</li></ul>
        <a class="btn btn-ghost" href="${STUDIO.github}" target="_blank" rel="noopener">${STUDIO.name} on GitHub ${ic("arrow", "sm arrow")}</a>
      </div>
      <div class="ad-map reveal from-right">
        <div class="map-head"><span class="flag">${flagDZ()}</span><div><b>Aïn Beïda</b><span>Oum El Bouaghi · Algeria · 35.80° N, 7.39° E</span></div></div>
        <svg viewBox="-10 -14 420 420" class="map-svg" aria-label="Map of Algeria showing Aïn Beïda in the north-east">
          <text x="200" y="2" text-anchor="middle" class="sea-label">MEDITERRANEAN SEA</text>
          <path class="dz-shape" d="M384 291 L323 329.4 L271.5 369 L246.4 378 L226.7 379.9 L226.5 367.1 L218.3 363.8 L207.2 358.1 L202.9 348.6 L142.9 304.7 L82.9 260.7 L16 211.9 L16.3 208 L16.3 206.7 L16.2 182.8 L44.9 167.9 L62.7 164.8 L77.2 159.4 L84 149.3 L104.9 141.4 L105.6 126.4 L115.9 124.7 L124 117.2 L147.2 113.8 L150.5 106 L145.8 101.7 L139.7 80.5 L138.6 68.2 L131.9 55.3 L149 44.3 L168.2 40.8 L179.5 32.5 L196.6 26.3 L226.8 22.7 L256.2 21.1 L265.2 24.1 L281.9 16.2 L300.9 16 L308.2 20.7 L320.3 19.5 L316.7 29.8 L319.5 49 L315.4 65.6 L304.4 76.9 L306 92.1 L320.5 104.1 L320.7 108.9 L331.6 117.1 L339.2 153.2 L345 171 L345.9 180.4 L342.8 196.8 L344.1 206 L341.8 217 L343.4 229.7 L336.3 238.1 L346.8 252.8 L347.5 261.5 L353.8 272.7 L362.1 269 L376.2 278.4 L384 291 Z"/>
          <text x="215" y="235" text-anchor="middle" class="map-name">ALGERIA</text>
          <circle cx="224.9" cy="23.3" r="4" class="city-dot"/>
          <text x="219" y="40" text-anchor="end" class="city-label">Algiers</text>
          <circle class="pin-pulse" cx="302" cy="42.6" r="9"/>
          <circle class="pin-pulse p2" cx="302" cy="42.6" r="9"/>
          <circle cx="302" cy="42.6" r="6.5" fill="var(--red)" stroke="#fff" stroke-width="2.5"/>
          <g class="pin-tag"><rect x="318" y="48" width="86" height="26" rx="3"/><text x="361" y="66" text-anchor="middle">Aïn Beïda</text></g>
        </svg>
        <p class="map-src">Borders: Natural Earth (public domain).</p>
      </div>
    </section>

    <section class="sec" style="padding-top:0">
      <div class="sec-head center reveal"><span class="eyebrow">What you get</span><h2>Everything to pass IELTS, in one place</h2></div>
      <div class="ad-feats">
        ${[["01", "Placement test", "21 questions, 15 minutes, your estimated band and your level."], ["02", "Personal course", "Grammar, vocabulary, Reading, Listening, Writing and Speaking at your level."], ["03", "Free study books", "One book per level, readable online or saved as PDF."], ["04", "Writing analysis", "Your essays checked on the four official criteria, with model answers."], ["05", "Speaking practice", "Cue cards, timer, live transcription and your own recording."], ["06", "Score calculator", "See how each section changes your overall band."]]
          .map(([n, t, d], i) => `<div class="ad-feat reveal" style="--d:${(i % 3) * .1}s"><span>${n}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}
      </div>
    </section>

    <section class="sec team" id="team" style="padding-top:0">
      <div class="sec-head center reveal"><span class="eyebrow">The team</span><h2>Meet the developers</h2><p>IELTS Pro is designed and developed by the Solvarynlabs team in Aïn Beïda, Algeria.</p></div>
      <div class="team-grid">
        ${[["BENABOUD", "Roqia", "RB", "#e4002b", "#7a0017"], ["SALEM", "Abderrahim", "AS", "#141414", "#3a3a3a"]].map(([last, first, ini, c1, c2], i) => `
        <article class="dev-card2 reveal" style="--d:${i * .15}s;--dc:${c1};--dc2:${c2}">
          <div class="dev-scene">${devScene(i)}</div>
          <div class="dev-medal"><span>${ini}</span></div>
          <div class="dev-body">
            <span class="dev-role">Developer · ${STUDIO.name}</span>
            <h3><span class="dev-first">${first}</span> <span class="dev-last">${last}</span></h3>
            <p class="dev-place"><span class="flag">${flagDZ()}</span> ${STUDIO.city}, ${STUDIO.country}</p>
            <div class="dev-line"><span>0${i + 1}</span><i></i><span>IELTS Pro</span></div>
          </div>
        </article>`).join("")}
      </div>
    </section>

    <section class="sec ad-share" id="share" style="padding-top:0">
      <div class="ad-poster-wrap ad-video-wrap reveal zoom">
        <video id="promoVid" src="assets/ielts-pro-promo.mp4" poster="assets/ielts-pro-promo.jpg" autoplay muted loop playsinline preload="metadata" aria-label="IELTS Pro promotional video"></video>
        <button class="vid-sound" id="vidSound" aria-label="Turn the sound on"><span class="vs-ic">🔇</span><span class="vs-txt">Tap for sound</span></button>
        <button class="vid-toggle" id="vidToggle" aria-label="Pause the video">❚❚</button>
        <canvas id="poster" width="1080" height="1080" hidden></canvas>
      </div>
      <div class="reveal">
        <span class="eyebrow">Spread the word</span>
        <h2 class="h2-sec">Share IELTS Pro</h2>
        <p class="muted">Help a friend, a cousin or your classmates prepare for IELTS. Download the video or the poster for Instagram, Facebook, TikTok or WhatsApp status, or share the link directly.</p>
        <div class="share-grid">
          <a class="share-btn" href="assets/ielts-pro-promo.mp4" download="ielts-pro-solvarynlabs.mp4"><b>Download video</b><span>MP4 · 1080 × 1080 · 16 s · with music</span></a>
          <button class="share-btn" id="dlPoster"><b>Download poster</b><span>PNG · 1080 × 1080</span></button>
          <a class="share-btn" href="https://wa.me/?text=${share}" target="_blank" rel="noopener"><b>WhatsApp</b><span>Send to a contact</span></a>
          <a class="share-btn" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SITE_URL)}" target="_blank" rel="noopener"><b>Facebook</b><span>Share on your page</span></a>
          <a class="share-btn" href="https://t.me/share/url?url=${encodeURIComponent(SITE_URL)}&text=${encodeURIComponent("IELTS Pro — find your IELTS level and prepare for the exam, made in Aïn Beïda by Solvarynlabs")}" target="_blank" rel="noopener"><b>Telegram</b><span>Share in a group</span></a>
          <button class="share-btn" id="copyLink"><b>Copy link</b><span>${SITE_URL.replace("https://", "")}</span></button>
        </div>
      </div>
    </section>

    <section class="cta-band reveal zoom">
      <img src="${photo("friends", 1600)}" alt="" loading="lazy">
      <div>
        <span class="eyebrow" style="color:#fff">IELTS Pro · by ${STUDIO.name}</span>
        <h2>Made in ${STUDIO.city}. Built for your future.</h2>
        <p>Create your account, find your level and start the course for your level.</p>
        <div class="row" style="margin-top:24px"><a class="btn btn-white btn-lg" href="#/test">Take the test ${ic("arrow", "arrow")}</a></div>
      </div>
    </section>
  </div>`;
  drawPoster($("#poster"));
  const hv = $("#heroVid"), hs = $("#heroSound");
  if (hv && hs) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) hv.pause();
    hs.onclick = () => { hv.muted = !hv.muted; if (!hv.muted) { hv.currentTime = 0; hv.play(); } hs.textContent = hv.muted ? "🔇" : "🔊"; hs.setAttribute("aria-label", hv.muted ? "Turn the sound on" : "Turn the sound off"); };
    onLeave(() => hv.pause());
  }
  const vid = $("#promoVid"), vt = $("#vidToggle");
  if (vid && vt) {
    vt.onclick = () => { if (vid.paused) { vid.play(); vt.textContent = "❚❚"; vt.setAttribute("aria-label", "Pause the video"); } else { vid.pause(); vt.textContent = "▶"; vt.setAttribute("aria-label", "Play the video"); } };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { vid.pause(); vid.removeAttribute("autoplay"); vt.textContent = "▶"; }
    const vs = $("#vidSound");
    vs.onclick = () => {
      vid.muted = !vid.muted;
      if (!vid.muted) { vid.currentTime = 0; vid.play(); vt.textContent = "❚❚"; }
      vs.classList.toggle("on", !vid.muted);
      vs.querySelector(".vs-ic").textContent = vid.muted ? "🔇" : "🔊";
      vs.querySelector(".vs-txt").textContent = vid.muted ? "Tap for sound" : "Sound on";
      vs.setAttribute("aria-label", vid.muted ? "Turn the sound on" : "Turn the sound off");
    };
    onLeave(() => { vid.pause(); });
  }
  $("#dlPoster").onclick = () => { const a = document.createElement("a"); a.download = "ielts-pro-solvarynlabs.png"; a.href = $("#poster").toDataURL("image/png"); a.click(); toast("Poster downloaded"); };
  $("#copyLink").onclick = async () => { try { await navigator.clipboard.writeText(SITE_URL); toast("Link copied"); } catch { toast(SITE_URL); } };
}

// Affiche carrée pour les réseaux sociaux (dessinée sur un canvas)
function drawPoster(c) {
  if (!c) return;
  const x = c.getContext("2d"), W = 1080, F = "Barlow, Arial, sans-serif";
  x.fillStyle = "#e4002b"; x.fillRect(0, 0, W, W);
  x.fillStyle = "#141414"; x.beginPath(); x.moveTo(0, 700); x.lineTo(W, 560); x.lineTo(W, W); x.lineTo(0, W); x.fill();
  // grands mots en filigrane
  x.save(); x.globalAlpha = .1; x.fillStyle = "#fff"; x.font = `800 150px ${F}`;
  ["READING", "WRITING", "SPEAKING"].forEach((w, i) => x.fillText(w, -40 + i * 60, 210 + i * 150)); x.restore();
  x.fillStyle = "#fff"; x.font = `800 46px ${F}`; x.fillText("ONLINE · IN ENGLISH", 80, 120);
  x.font = `800 190px ${F}`; x.fillText("IELTS", 70, 330); x.fillText("PRO", 70, 500);
  x.font = `600 46px ${F}`; x.fillText("Placement test · 72 exercises", 80, 580);
  x.fillText("5 full tests · Band 7 method", 80, 640);
  // drapeau algérien
  const fx = 80, fy = 780, fw = 150, fh = 100;
  x.fillStyle = "#006233"; x.fillRect(fx, fy, fw / 2, fh); x.fillStyle = "#fff"; x.fillRect(fx + fw / 2, fy, fw / 2, fh);
  x.fillStyle = "#d21034"; x.beginPath(); x.arc(fx + fw / 2, fy + fh / 2, 30, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#fff"; x.beginPath(); x.arc(fx + fw / 2 + 8, fy + fh / 2, 25, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#d21034"; x.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 7 : 16, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(fx + fw / 2 + 18 + Math.cos(a) * r, fy + fh / 2 + Math.sin(a) * r); } x.fill();
  x.fillStyle = "#fff"; x.font = `800 54px ${F}`; x.fillText("Made in Aïn Beïda", 260, 830);
  x.font = `600 40px ${F}`; x.fillStyle = "#ffb3c0"; x.fillText("by Solvarynlabs", 260, 880);
  x.fillStyle = "#fff"; x.font = `700 38px ${F}`; x.fillText(SITE_URL.replace("https://", ""), 80, 1000);
}


/* ---------------- Premium (SofizPay) et correction par un professeur ---------------- */
const PC = typeof PREMIUM_CONFIG !== "undefined" ? PREMIUM_CONFIG : { price: 5000, currency: "DA", priceNote: "one payment", sofizpayLink: "", whatsapp: "", email: "", codeHashes: [] };
const PLAN_LIST = typeof PLANS !== "undefined" ? PLANS : [];
const planOf = id => PLAN_LIST.find(p => p.id === id);
// Rang de l'offre active : 0 = aucune, 1 = niveau, 2 = préparation, 3 = préparation + professeur
const planRank = () => S.ownerTest || isAdmin() ? 3 : PROFILE && planOf(PROFILE.plan) ? planOf(PROFILE.plan).rank : 0;
const isPremium = () => planRank() >= 3;
const LIVE_LIST = typeof LIVE_PACKS !== "undefined" ? LIVE_PACKS : [];
const LC = typeof LIVE_CONFIG !== "undefined" ? LIVE_CONFIG : { teacher: "Your teacher", minutes: 60, closedDays: [5], slots: ["17:00"], roomBase: "https://meet.jit.si/" };
const offerOf = id => planOf(id) || LIVE_LIST.find(p => p.id === id);
const liveState = () => (S.live = S.live || { credits: 0, sessions: [], used: [] });
const money = n => `${Number(n).toLocaleString("fr-FR").replace(/\s/g, " ")} ${PC.currency}`;
const priceTxt = () => `${PC.price.toLocaleString("fr-FR").replace(/ /g, " ")} ${PC.currency}`;
async function sha256Hex(txt) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(txt));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
const waLink = text => PC.whatsapp ? `https://wa.me/${PC.whatsapp}?text=${encodeURIComponent(text)}` : "";
const mailLink = (subject, body) => PC.email ? `mailto:${PC.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : "";
const contactButtons = (subject, body) => {
  const wa = waLink(`${subject}\n\n${body}`), ml = mailLink(subject, body);
  if (!wa && !ml) return `<p class="pm-soon">Sending will be available very soon.</p>`;
  return `${wa ? `<a class="btn btn-primary" href="${wa}" target="_blank" rel="noopener">Send by WhatsApp</a>` : ""}${ml ? `<a class="btn btn-ghost" href="${ml}">Send by email</a>` : ""}`;
};

// Paiement SofizPay : l'élève est envoyé vers la page CIB / Edahabia de SofizPay (même appel que makeCIBTransaction du kit officiel)
// offer = { kind: "plan"|"live"|"teacher", value, name, price }
function openPayForm(offer) {
  if (!PROFILE) { toast("Log in first"); location.hash = "#/login"; return; }
  let promo = null;
  const m = openModal(`<div class="modal-head" style="--img:url('${photo("grad", 900)}')"><span class="eyebrow">Secure payment · SofizPay</span><h2>${esc(offer.name)}</h2><p>Pay by CIB or Edahabia card on SofizPay's page. Your plan is activated automatically as soon as the payment is confirmed.</p></div>
    <form class="modal-body pay-form" id="payForm" autocomplete="on">
      <div class="pay-total"><span>Total</span><b id="payAmount">${money(offer.price)}</b><s id="payOld" hidden>${money(offer.price)}</s></div>
      <div class="promo-row"><input id="promoIn" placeholder="Promo code (optional)" maxlength="20" aria-label="Promo code"><button type="button" class="btn btn-ghost btn-sm" id="promoBtn">Apply</button></div>
      <p class="small" id="promoMsg"></p>
      <label>Full name<input name="full_name" required minlength="3" autocomplete="name" placeholder="First name and last name" value="${esc(PROFILE.name || "")}"></label>
      <label>Phone<input name="phone" required type="tel" autocomplete="tel" placeholder="+213 5XX XX XX XX" pattern="[+0-9 ().\-]{9,22}" title="Your phone number, for example +213 555 12 34 56 or 0555 12 34 56"></label>
      <label>Email<input name="email" required type="email" autocomplete="email" placeholder="you@example.com" value="${esc(PROFILE.email || "")}"></label>
      <div class="row"><button class="btn btn-primary btn-lg" type="submit" id="payGo">Pay now ${ic("arrow", "arrow")}</button><span class="pm-cards"><span>CIB</span><span>Edahabia</span></span></div>
      <p class="small" id="payMsg"></p>
    </form>`);
  $("#promoBtn", m).onclick = async () => {
    const code = $("#promoIn").value.trim(), msg = $("#promoMsg");
    if (!code) return;
    try {
      const r = await api("checkPromo", { code });
      promo = r.code;
      $("#payAmount").textContent = money(Math.round(offer.price * (100 - r.percent) / 100)); $("#payOld").hidden = false;
      msg.textContent = `✓ −${r.percent} % applied`; msg.className = "small ok-txt";
    } catch (e) { promo = null; $("#payAmount").textContent = money(offer.price); $("#payOld").hidden = true; msg.textContent = e.message; msg.className = "small pm-err"; }
  };
  $("#payForm", m).onsubmit = async e => {
    e.preventDefault();
    const f = new FormData(e.target), btn = $("#payGo"), msg = $("#payMsg");
    btn.disabled = true; msg.textContent = "Preparing your payment…"; msg.className = "small";
    try {
      const o = await api("createOrder", { kind: offer.kind, value: String(offer.value), promo });
      S.pendingOrder = { ref: o.ref, name: offer.name, amount: o.amount, at: Date.now() }; save();
      const params = new URLSearchParams({
        account: o.account, amount: String(o.amount),
        full_name: f.get("full_name").trim(), phone: f.get("phone").replace(/\s+/g, ""), email: f.get("email").trim(),
        memo: o.memo, return_url: o.returnUrl, redirect: "yes"
      });
      location.href = `${PC.sofizpayEndpoint}?${params.toString()}`;
    } catch (err) { msg.textContent = err.message; msg.className = "small pm-err"; btn.disabled = false; }
  };
}
// Vérifie une commande en attente (retour de SofizPay ou paiement fait sur un autre onglet)
function watchOrder(ref, box) {
  let tries = 0, stopped = false;
  onLeave(() => { stopped = true; });
  const tick = async () => {
    if (stopped) return;
    tries++;
    try {
      const d = await api("checkOrder", { ref });
      if (d.order.status === "paid") {
        setProfile(d.profile); S.pendingOrder = null; save(); confetti();
        if (box) box.innerHTML = `<b>✓ Payment confirmed — your purchase is active!</b><span>${d.order.kind === "live" ? `<a href="#/live">Book your live class →</a>` : d.order.kind === "teacher" ? `<a href="#/teach">Open my teacher space →</a>` : `<a href="${S.level ? "#/dashboard" : "#/test"}">Continue →</a>`}</span>`;
        toast("Payment confirmed!"); updateTop(); return;
      }
    } catch { }
    if (tries < 24) setTimeout(tick, 10000);
    else if (box) box.innerHTML = `<b>We have not received the confirmation yet.</b><span>If you paid, send your receipt (step 2): we activate your purchase by hand. Reference: <code>${esc(ref)}</code></span>`;
  };
  tick();
}

// Page des offres : affichée après la création du compte, avant le test
function viewPlans(p) {
  const rank = planRank(), cur = PROFILE && planOf(PROFILE.plan);
  const canPay = !!(PC.sofizpayAccount || PC.sofizpayLink);
  const payRet = /^paid-(paid|pending)-([A-Z0-9]+)$/.exec(p || "");
  const backFromPay = !!payRet || p === "paid";
  const pending = S.payStarted && offerOf(S.payStarted.plan);
  const name = fbUser ? (fbUser.displayName || "").split(" ")[0] : "";
  app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="${S.level ? "" : "padding-top:30px;padding-bottom:60px"}">
    ${backFromPay ? `<div class="pay-back fade-in" id="payStatus">${payRet && payRet[1] === "paid" ? `<b>✓ Payment confirmed — your purchase is active!</b><span><a href="${S.level ? "#/dashboard" : "#/test"}">Continue →</a></span>` : `<b>Checking your payment…</b><span>This takes a few seconds after SofizPay confirms it. Keep this page open.</span>`}</div>` : ""}
    <section class="plans-head fade-in">
      <span class="eyebrow">${name ? `Welcome, ${esc(name)}` : "Choose your plan"}</span>
      <h1 class="display">What do you want to do?</h1>
      <p class="lead">Only want your IELTS band? Or want to prepare for the exam at your level? Choose a plan: you take the test right after, and the course for your level opens automatically.</p>
      <p class="plan-both">✅ Every plan includes <b>IELTS and TOEFL iBT</b> — the two TOEFL practice tests (2026 format) are included. <a href="#/toefl">See TOEFL →</a></p>
      ${cur ? `<div class="plan-current">${ic("check", "sm")} Your plan: <b>${esc(cur.name)}</b> ${PROFILE.plan_since ? " · since " + new Date(PROFILE.plan_since).toLocaleDateString("en-GB") : ""}${!S.level ? ` · <a href="#/test">Take the test now →</a>` : ` · <a href="#/dashboard">Open my course →</a>`}</div>` : ""}
    </section>

    <section class="plan-grid">
      ${PLAN_LIST.map((pl, i) => {
        const owned = rank >= pl.rank, upgrade = rank > 0 && !owned;
        return `<article class="plan-card ${pl.best ? "best" : ""} ${owned ? "owned" : ""}" style="--d:${i * .08}s">
          ${pl.best ? `<span class="plan-badge">Most chosen</span>` : ""}
          <h3>${esc(pl.name)}</h3>
          <p class="plan-tag">${esc(pl.tagline)}</p>
          <div class="plan-price">${Number(pl.price).toLocaleString("fr-FR").replace(/\s/g, " ")}<small>${PC.currency}</small></div>
          <span class="plan-note">one payment · CIB or Edahabia</span>
          <ul>${pl.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
          ${owned ? `<button class="btn btn-ghost" disabled>${ic("check", "sm")} Included in your plan</button>`
            : canPay ? `<button class="btn ${pl.best ? "btn-primary" : "btn-dark"}" data-plan="${pl.id}">${upgrade ? "Upgrade" : "Choose"} · ${money(pl.price)} ${ic("arrow", "sm arrow")}</button>`
            : `<button class="btn btn-ghost" disabled>Online payment coming soon</button>`}
        </article>`;
      }).join("")}
    </section>

    <section class="live-offer" id="live">
      <div class="live-offer-head">
        <div>
          <span class="eyebrow">Live classes · video call</span>
          <h2 class="h2-sec">Study face to face with a teacher, online.</h2>
          <p class="muted">A private video class, like Zoom, between you and your IELTS teacher. Practise Speaking for real, review your Writing on screen and ask all your questions. Works on phone and computer, nothing to install.</p>
        </div>
        ${liveCallMock()}
      </div>
      <div class="plan-grid">
        ${LIVE_LIST.map((pk, i) => `<article class="plan-card ${pk.best ? "best" : ""}" style="--d:${i * .08}s">
          ${pk.best ? `<span class="plan-badge">Best value</span>` : ""}
          <h3>${esc(pk.name)}</h3>
          <p class="plan-tag">${esc(pk.tagline)}</p>
          <div class="plan-price">${Number(pk.price).toLocaleString("fr-FR").replace(/\s/g, " ")}<small>${PC.currency}</small></div>
          <span class="plan-note">${pk.sessions > 1 ? `${money(Math.round(pk.price / pk.sessions))} per session · ` : ""}${LC.minutes} min each</span>
          <ul>${pk.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
          ${canPay ? `<button class="btn ${pk.best ? "btn-primary" : "btn-dark"}" data-live="${pk.id}">Book · ${money(pk.price)} ${ic("arrow", "sm arrow")}</button>` : `<button class="btn btn-ghost" disabled>Online payment coming soon</button>`}
        </article>`).join("")}
      </div>
      ${PROFILE && PROFILE.live_credits ? `<p class="plan-current" style="display:flex">${ic("check", "sm")} You have <b>${PROFILE.live_credits}</b> live session(s) left · <a href="#/live">Book or join a class →</a></p>` : ""}
    </section>

    <section class="school-offer">
      <div><span class="eyebrow">Language schools</span><h2 class="h2-sec">IELTS Pro for your school</h2>
        <p class="muted">Buy accounts for a whole class (from 10 students) at a group price. Your students join with one school code, and you follow their level, scores and weekly work from your school space.</p></div>
      <div class="school-facts"><div><b>−25 %</b><span>from 10 students</span></div><div><b>1</b><span>code for the whole class</span></div><div><b>Live</b><span>progress of each student</span></div></div>
      <div class="row">${contactButtons("IELTS Pro — school offer", "Hello, we are a language school and we are interested in IELTS Pro accounts for our students. Number of students: ")}</div>
    </section>

    <section class="pm-steps">
      <h2 class="h2-sec">How it works</h2>
      <ol>
        <li><span class="pm-n">01</span><div><b>Choose a plan and pay with SofizPay</b><p>Pay by CIB or Edahabia card. The payment page is run by SofizPay: IELTS Pro never sees your card details. <b>Your purchase is activated automatically</b> when the payment is confirmed.</p></div></li>
        <li><span class="pm-n">02</span><div><b>Not activated after a few minutes?</b><p>Send a screenshot of your receipt${pending ? ` for <b>${esc(pending.name)}</b>` : ""}. We reply with your personal activation code.</p><div class="row">${contactButtons("IELTS Pro — payment receipt", `Hello, I have paid for IELTS Pro (${pending ? pending.name : "plan"}). Here is my receipt (attached). My name: ${fbUser ? fbUser.displayName : ""} · ${fbUser ? fbUser.email : ""}`)}</div></div></li>
        <li><span class="pm-n">03</span><div><b>Enter your activation code</b><p>The code unlocks your plan or your live classes. Then you take the placement test and go straight to the course for your level.</p>
          <form class="pm-code" id="codeForm" autocomplete="off"><input id="codeIn" placeholder="IELTS-XXXX-XXXX or LIVE-XXXX-XXXX" maxlength="20" aria-label="Activation code"><button class="btn btn-primary">Activate</button></form>
          <p class="small" id="codeMsg"></p></div></li>
      </ol>
    </section>
  </div>`;
  $$("[data-live]", app).forEach(b => b.onclick = () => {
    if (!fbUser) { toast("Create your account first"); location.hash = "#/signup"; return; }
    const pk = offerOf(b.dataset.live); openPayForm({ kind: "live", value: pk.sessions, name: pk.name, price: pk.price });
  });
  if (p === "live") setTimeout(() => $("#live")?.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
  $$("[data-plan]", app).forEach(b => b.onclick = () => {
    if (!fbUser) { toast("Create your account first"); location.hash = "#/signup"; return; }
    const pl = planOf(b.dataset.plan); openPayForm({ kind: "plan", value: pl.id, name: pl.name, price: pl.price });
  });
  if (payRet && payRet[1] === "paid") { refreshMe(); S.pendingOrder = null; save(); confetti(); }
  else if (payRet && PROFILE) watchOrder(payRet[2], $("#payStatus"));
  else if (S.pendingOrder && PROFILE && Date.now() - S.pendingOrder.at < 864e5) {
    const box = document.createElement("div"); box.className = "pay-back"; box.innerHTML = `<b>Checking your last payment (${esc(S.pendingOrder.name)})…</b>`;
    $(".plans-head").before(box); watchOrder(S.pendingOrder.ref, box);
  }
  $("#codeForm").onsubmit = async e => {
    e.preventDefault();
    const code = $("#codeIn").value.trim().toUpperCase().replace(/\s+/g, "");
    const msg = $("#codeMsg");
    if (/^SOLV-\d{6}$/.test(code)) {
      let oh = ""; try { oh = await sha256Hex(code); } catch { }
      if (typeof OWNER_PIN_HASH !== "undefined" && oh === OWNER_PIN_HASH) {
        S.ownerTest = { since: new Date().toISOString() }; save(); toast("Test mode ON — everything is unlocked on this device"); location.hash = "#/owner"; return;
      }
      msg.textContent = "Wrong owner PIN."; msg.className = "small pm-err"; return;
    }
    if (!PROFILE) { toast("Log in first to use your code"); location.hash = "#/login"; return; }
    if (!/^(IELTS|LIVE|TEACH|SCHOOL)-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) { msg.textContent = "The code should look like IELTS-XXXX-XXXX, LIVE-XXXX-XXXX, TEACH-XXXX-XXXX or SCHOOL-XXXX-XXXX."; msg.className = "small pm-err"; return; }
    const btn = $("#codeForm button"); btn.disabled = true; msg.textContent = "Checking your code…"; msg.className = "small";
    try {
      const d = await api("redeem", { code });
      setProfile(d.profile); S.payStarted = null; save(); confetti();
      if (d.kind === "live") { toast(`${d.value} live session(s) added!`); location.hash = "#/live"; }
      else if (d.kind === "teacher") { toast(`Teacher subscription active for ${d.value} month(s)!`); location.hash = "#/teach"; }
      else if (d.kind === "school") { toast(`Welcome to ${d.school}! Your plan is active.`); location.hash = S.level ? "#/dashboard" : "#/test"; }
      else { toast(`${planOf(d.value).name} activated!`); location.hash = S.level ? (planRank() >= 2 ? "#/dashboard" : "#/result") : "#/test"; }
    } catch (err) { msg.textContent = err.message; msg.className = "small pm-err"; btn.disabled = false; }
  };
}
const viewPremium = viewPlans;

/* ---------- Mode test du propriétaire : #/owner ---------- */
function viewOwner() {
  const on = !!S.ownerTest;
  app.innerHTML = `<div class="wrap" style="padding-top:40px;padding-bottom:60px"><div class="owner-card fade-in">
    <span class="eyebrow">Solvarynlabs · owner</span>
    <h1>Test mode</h1>
    <p class="muted">Unlocks everything on <b>this device only</b> so you can test the site without paying: placement tests, the course, books, live classes and teacher correction. Students stay locked.</p>
    ${on ? `<div class="owner-on">${ic("check", "sm")} Test mode is ON on this device.</div>
      <div class="row" style="margin-top:18px"><a class="btn btn-primary" href="#/test">Test the placement test</a><a class="btn btn-dark" href="#/live">Test live classes</a><a class="btn btn-ghost" href="#/plans">See the plans page</a></div>
      <button class="btn btn-ghost" id="ownerOff" style="margin-top:22px">Turn test mode off</button>`
    : `<form class="pm-code" id="ownerForm" autocomplete="off" style="margin-top:18px"><input id="ownerPin" type="password" placeholder="Owner PIN" aria-label="Owner PIN"><button class="btn btn-primary">Unlock</button></form><p class="small" id="ownerMsg"></p>`}
  </div></div>`;
  const f = $("#ownerForm");
  if (f) f.onsubmit = async e => {
    e.preventDefault();
    const pin = $("#ownerPin").value.trim().toUpperCase(), msg = $("#ownerMsg");
    let h = ""; try { h = await sha256Hex(pin); } catch { msg.textContent = "Needs a secure connection (https)."; msg.className = "small pm-err"; return; }
    if (typeof OWNER_PIN_HASH === "undefined" || h !== OWNER_PIN_HASH) { msg.textContent = "Wrong PIN."; msg.className = "small pm-err"; return; }
    S.ownerTest = { since: new Date().toISOString() };
    const L = liveState(); if (L.credits < 10) L.credits = 10;
    save(); toast("Test mode ON — everything is unlocked on this device"); render();
  };
  const off = $("#ownerOff");
  if (off) off.onclick = () => { S.ownerTest = null; if (fbUser && fbUser.uid === "owner-test") fbUser = null; save(); toast("Test mode OFF"); location.hash = "#/"; };
}

/* ---------- Cours en direct (vidéo) ---------- */
function liveCallMock() {
  const me = fbUser ? initials(fbUser.displayName || fbUser.email) : "YOU";
  return `<div class="call-mock" aria-hidden="true">
    <div class="cm-top"><span class="cm-live">● LIVE</span><span>IELTS Speaking · Part 2</span><span class="cm-time">24:18</span></div>
    <div class="cm-tiles">
      <div class="cm-tile cm-teacher"><div class="cm-av">T</div><span class="cm-name">${esc(LC.teacher)}</span><i class="cm-wave">${"<b></b>".repeat(5)}</i></div>
      <div class="cm-tile cm-me"><div class="cm-av">${esc(me)}</div><span class="cm-name">You</span></div>
    </div>
    <div class="cm-card"><small>Cue card</small><b>Describe a place you would like to visit in the UK.</b></div>
    <div class="cm-bar"><span>🎙️</span><span>📷</span><span>🖥️</span><span>💬</span><span class="cm-end">Leave</span></div>
  </div>`;
}
const pad2 = n => String(n).padStart(2, "0");
const isoDay = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const sessionStart = ss => new Date(`${ss.day}T${ss.slot}:00`);
const roomUrl = ss => LC.roomBase + ss.room;
const fmtSession = ss => sessionStart(ss).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) + " · " + ss.slot;
function sessionMessage(ss) {
  return `Hello, I booked an IELTS Pro live class.\n\nStudent: ${fbUser ? fbUser.displayName : ""} (${fbUser ? fbUser.email : ""})\nLevel: ${S.level || "not tested yet"}\nDate: ${fmtSession(ss)} (${LC.minutes} min)\nTopic: ${ss.topic}\nVideo room: ${roomUrl(ss)}\n\nPlease confirm. Thank you!`;
}
function camTestHTML() {
  return `<section class="live-block live-check">
      <div><h2 class="h2-sec">Check your camera and microphone</h2><p class="muted">Test them before your class, so you don't lose time. Allow access when your browser asks.</p>
        <button class="btn btn-dark" id="camTest">${ic("play", "sm")} Start the test</button><p class="small" id="camMsg"></p></div>
      <div class="cam-box"><video id="camVid" playsinline muted></video><div class="mic-meter"><i id="micBar"></i></div><span class="cam-ph" id="camPh">Camera preview</span></div>
    </section>`;
}
function bindCamTest() {
  let stream = null, raf = 0, actx = null;
  const stop = () => { cancelAnimationFrame(raf); if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; if (actx) actx.close(); actx = null; };
  onLeave(stop);
  const btn = $("#camTest"); if (!btn) return;
  btn.onclick = async () => {
    const msg = $("#camMsg");
    if (stream) { stop(); btn.innerHTML = `${ic("play", "sm")} Start the test`; $("#camPh").hidden = false; return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      const v = $("#camVid"); v.srcObject = stream; await v.play(); $("#camPh").hidden = true;
      actx = new AudioContext(); const an = actx.createAnalyser(); an.fftSize = 256; actx.createMediaStreamSource(stream).connect(an);
      const buf = new Uint8Array(an.frequencyBinCount);
      const tick = () => { an.getByteTimeDomainData(buf); let m = 0; for (const x of buf) m = Math.max(m, Math.abs(x - 128)); $("#micBar").style.width = Math.min(100, m * 1.6) + "%"; raf = requestAnimationFrame(tick); };
      tick();
      msg.textContent = "✓ Camera and microphone work. Say something: the red bar moves."; msg.className = "small ok-txt";
      btn.innerHTML = "Stop the test";
    } catch { msg.textContent = "Your browser blocked the camera or microphone. Allow access in the address bar, then try again."; msg.className = "small pm-err"; }
  };
}
const bkStart = b => new Date(`${b.day}T${b.slot}:00`);
const bkWhen = b => bkStart(b).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) + " · " + b.slot;
function bookingCard(b, asTeacher) {
  const st = bkStart(b).getTime(), now = Date.now(), open = now >= st - 15 * 60000;
  const mins = Math.round((st - now) / 60000);
  const when = mins > 1440 ? `in ${Math.round(mins / 1440)} day(s)` : mins > 60 ? `in ${Math.round(mins / 60)} h` : mins > 0 ? `in ${mins} min` : "now";
  const who = asTeacher ? `${esc(b.student.name)}${b.student.summary && b.student.summary.level ? ` · level ${esc(b.student.summary.level)}${b.student.summary.band ? " · band " + Number(b.student.summary.band).toFixed(1) : ""}` : " · not tested yet"}` : `with ${esc(b.teacher.name)}`;
  return `<article class="sess-card ${open ? "open" : ""}">
    <div class="sess-date"><b>${bkStart(b).getDate()}</b><span>${bkStart(b).toLocaleDateString("en-GB", { month: "short" })}</span></div>
    <div class="sess-info"><b>${esc(bkWhen(b))}</b><span>${who} · ${esc(b.topic)} · <em>${when}</em></span><code>${esc((LC.roomBase + b.room).replace("https://", ""))}</code></div>
    <div class="sess-actions">
      <a class="btn ${open ? "btn-primary" : "btn-dark"} btn-sm" href="${LC.roomBase + b.room}" target="_blank" rel="noopener">${ic("play", "sm")} ${open ? "Join the class now" : "Open the class room"}</a>
      ${asTeacher ? `<button class="btn btn-ghost btn-sm" data-done="${b.id}">Mark as done</button>` : ""}
      <a class="btn btn-ghost btn-sm" href="#/messages/${asTeacher ? b.student_id : b.teacher_id}">Message</a>
      <button class="link-btn" data-cancel="${b.id}">Cancel</button>
    </div>
  </article>`;
}
function bindBookingActions(reload) {
  $$("[data-cancel]").forEach(b => b.onclick = async () => {
    if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "Click again to cancel"; return; }
    try { await api("cancelBooking", { id: b.dataset.cancel }); toast("Class cancelled · the session goes back to the student"); await refreshMe(); reload(); } catch (e) { toast(e.message); }
  });
  $$("[data-done]").forEach(b => b.onclick = async () => { try { await api("markDone", { id: b.dataset.done }); toast("Class marked as done"); reload(); } catch (e) { toast(e.message); } });
}

function viewLive(p) {
  const wrapCls = S.level ? "" : "wrap", wrapSty = S.level ? "" : "padding-top:30px;padding-bottom:60px";
  const credits = PROFILE ? PROFILE.live_credits || 0 : 0;
  app.innerHTML = `<div class="${wrapCls}" style="${wrapSty}">
    <section class="live-hero fade-in">
      <div>
        <span class="eyebrow" style="color:#fff">Live classes · video call</span>
        <h1 class="display">Your class with a real teacher.</h1>
        <p>Choose a teacher, pick a free time and book a ${LC.minutes}-minute video class. At the time of your class, click "Join": it opens in your browser, on phone or computer. Nothing to install.</p>
        <div class="live-credits"><b>${credits}</b><span>session(s) left</span>${credits ? "" : `<a class="btn btn-white btn-sm" href="#/plans/live">Buy live sessions ${ic("arrow", "sm arrow")}</a>`}</div>
      </div>
      ${liveCallMock()}
    </section>
    <div id="liveBody"><p class="muted" style="margin-top:30px">Loading teachers and your classes…</p></div>
    ${camTestHTML()}
  </div>`;
  bindCamTest();
  if (!PROFILE) { $("#liveBody").innerHTML = `<div class="pm-lock" style="margin-top:30px"><h3>Log in to book a class</h3><p class="muted">Live classes are linked to your account, so your teacher sees your booking.</p><a class="btn btn-primary" href="#/login">Log in with Google</a></div>`; return; }
  const load = async () => {
    const body = $("#liveBody"); if (!body) return;
    let T, B;
    try { [T, B] = await Promise.all([api("teachers"), api("myBookings")]); }
    catch (e) { body.innerHTML = `<p class="pm-err" style="margin-top:30px">${esc(e.message)}</p>`; return; }
    const now = Date.now();
    B.bookings = B.bookings || [];
    const upcoming = B.bookings.filter(b => b.status === "booked" && bkStart(b).getTime() + LC.minutes * 60000 > now);
    const past = B.bookings.filter(b => b.status === "done" || (b.status === "booked" && bkStart(b).getTime() + LC.minutes * 60000 <= now));
    const teachers = T.teachers || [];
    const topics = ["Speaking practice", "Writing review", "Listening & Reading strategies", "Full mock test", "TOEFL Speaking", "TOEFL Writing", "My questions"];
    body.innerHTML = `
      ${upcoming.length ? `<section class="live-block"><h2 class="h2-sec">My next classes</h2><div class="sess-list">${upcoming.map(b => bookingCard(b, false)).join("")}</div></section>` : ""}
      <section class="live-block live-book">
        <h2 class="h2-sec">Book a class</h2>
        ${!teachers.length ? `<div class="pm-lock" style="margin:0"><h3>No teacher available yet</h3><p class="muted">Teachers are joining IELTS Pro. Come back soon.</p></div>`
        : !PROFILE.live_credits ? `<div class="pm-lock" style="margin:0"><h3>No live session left</h3><p class="muted">Buy a session or a pack to book your video class with a teacher.</p><a class="btn btn-primary" href="#/plans/live">See live class prices ${ic("arrow", "sm arrow")}</a></div>`
        : `<form id="bookForm">
          <p class="small muted" style="margin:0">1. Choose your teacher</p>
          <div class="teacher-row">${teachers.map((t, i) => `<label class="teacher-pick"><input type="radio" name="teacher" value="${t.id}" ${i === 0 ? "checked" : ""}><span>
            ${t.photo ? `<img src="${esc(t.photo)}" alt="" referrerpolicy="no-referrer">` : `<i>${initials(t.name)}</i>`}<b>${esc(t.name)} ${t.reviews ? `<em class="stars-sm">★ ${t.rating.toFixed(1)} <small>(${t.reviews})</small></em>` : `<em class="stars-sm new">New</em>`}</b><small>${esc((t.bio || "IELTS teacher").slice(0, 110))}</small>${t.lastReviews && t.lastReviews[0] ? `<q>${esc(t.lastReviews[0].comment.slice(0, 90))}</q>` : ""}</span></label>`).join("")}</div>
          <p class="small muted">2. Choose a day</p>
          <div class="chip-row" id="dayRow"></div>
          <p class="small muted">3. Choose a time</p>
          <div class="chip-row" id="slotRow"></div>
          <p class="small muted">4. What do you want to work on?</p>
          <div class="chip-row">${topics.map((t, i) => `<label class="chip chip-wide"><input type="radio" name="topic" value="${esc(t)}" ${i === 0 ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div>
          <button class="btn btn-primary btn-lg" type="submit">Book this class · 1 session ${ic("arrow", "arrow")}</button>
          <p class="small" id="bookMsg"></p>
        </form>`}
      </section>
      ${past.length ? `<section class="live-block"><h2 class="h2-sec">Past classes</h2><ul class="past-list">${past.map(b => `<li><span>${esc(bkWhen(b))} · ${esc(b.topic)} · with ${esc(b.teacher.name)}</span>${b.my_stars ? `<span class="stars-sm">${"★".repeat(b.my_stars)}${"☆".repeat(5 - b.my_stars)}</span>` : `<button class="btn btn-ghost btn-sm" data-rate="${b.id}" data-tname="${esc(b.teacher.name)}">Rate this class</button>`} <a class="link-btn" href="#/messages/${b.teacher_id}">Message</a></li>`).join("")}</ul></section>` : ""}`;
    $$("[data-rate]").forEach(btn => btn.onclick = () => openRating(btn.dataset.rate, btn.dataset.tname, load));
    bindBookingActions(load);
    const bf = $("#bookForm"); if (!bf) return;
    const teacherOf = () => teachers.find(t => t.id === $("input[name=teacher]:checked").value);
    const drawDays = () => {
      const t = teacherOf(), days = [];
      for (let i = 1; days.length < 12 && i < 40; i++) { const d = new Date(); d.setDate(d.getDate() + i); if (!(t.closed || []).includes(d.getDay())) days.push(d); }
      $("#dayRow").innerHTML = days.map((d, i) => `<label class="chip"><input type="radio" name="day" value="${isoDay(d)}" ${i === 0 ? "checked" : ""}><span><small>${d.toLocaleDateString("en-GB", { weekday: "short" })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString("en-GB", { month: "short" })}</small></span></label>`).join("");
      $$("input[name=day]").forEach(r => r.onchange = drawSlots); drawSlots();
    };
    const drawSlots = () => {
      const t = teacherOf(), day = ($("input[name=day]:checked") || {}).value, busy = new Set(t.busy || []);
      $("#slotRow").innerHTML = (t.slots || []).length ? t.slots.map(sl => { const b = busy.has(day + " " + sl); return `<label class="chip ${b ? "busy" : ""}"><input type="radio" name="slot" value="${sl}" ${b ? "disabled" : ""}><span><b>${sl}</b><small>${b ? "booked" : LC.minutes + " min"}</small></span></label>`; }).join("") : `<p class="muted small">This teacher has no hours yet.</p>`;
      const first = $("#slotRow input[name=slot]:not(:disabled)"); if (first) first.checked = true;
    };
    $$("input[name=teacher]").forEach(r => r.onchange = drawDays); drawDays();
    bf.onsubmit = async e => {
      e.preventDefault();
      const d = new FormData(bf), msg = $("#bookMsg");
      if (!d.get("slot")) { msg.textContent = "Choose a free time."; msg.className = "small pm-err"; return; }
      const btn = $("button[type=submit]", bf); btn.disabled = true; msg.textContent = "Booking…"; msg.className = "small";
      try {
        await api("book", { teacherId: d.get("teacher"), day: d.get("day"), slot: d.get("slot"), topic: d.get("topic") });
        confetti(); toast("Class booked! Your teacher sees it in their space."); await refreshMe(); viewLive();
      } catch (err) { msg.textContent = err.message; msg.className = "small pm-err"; btn.disabled = false; }
    };
  };
  load();
}
function reqCard(r, asTeacher) {
  const nl = t => esc(t).replace(/\n/g, "<br>");
  return `<article class="req-card ${r.status}">
    <div class="req-top"><span class="tag">${esc(r.kind)}</span><b>${esc((r.task || "Answer").slice(0, 90))}</b><div class="spacer"></div>
      ${r.status === "answered" ? `<span class="req-band">Band ${r.band != null ? Number(r.band).toFixed(1) : "—"}</span>` : `<span class="muted small">${asTeacher ? esc(r.student_name) + (r.student_level ? " · " + esc(r.student_level) : "") + " · " : "Waiting for a teacher · "}sent ${new Date(r.created_at).toLocaleDateString("en-GB")}</span>`}</div>
    ${r.audio_url ? `<audio controls preload="none" src="${esc(r.audio_url)}" style="width:100%"></audio>` : ""}
    ${r.content ? (asTeacher ? `<p class="req-text">${nl(r.content)}</p>` : `<details><summary>My answer</summary><p class="req-text">${nl(r.content)}</p></details>`) : ""}
    ${r.status === "answered" ? `<div class="req-fb"><small>Feedback${r.teacher_name ? " from " + esc(r.teacher_name) : ""}</small><p>${nl(r.feedback)}</p></div>`
      : asTeacher ? `<form class="req-answer" data-req="${r.id}"><label>Your feedback (Task, Coherence, Vocabulary, Grammar)<textarea name="feedback" required minlength="20" style="min-height:140px"></textarea></label>
        <div class="row"><label class="band-in">Band <input name="band" type="number" min="0" max="9" step="0.5" required></label><button class="btn btn-primary btn-sm">Send the correction</button></div></form>` : ""}
  </article>`;
}
function viewTeacher(p) {
  const prem = isPremium();
  const L = lvl() || LEVELS[0];
  const tab = p === "speaking" ? "speaking" : "writing";
  if (!prem) {
    app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="${S.level ? "" : "padding-top:30px;padding-bottom:60px"}">
      ${pageHero("writing", "Premium", "Teacher correction", "Send your Writing and Speaking to a teacher and get personal feedback on the four official criteria.")}
      <div class="pm-lock">
        <div class="pm-lock-ic">${ic("trophy", "lg")}</div>
        <h2>This feature is part of Premium</h2>
        <p class="muted">Your essays and recordings are corrected by a teacher, with clear advice on Task Achievement, Coherence, Vocabulary and Grammar. Premium costs ${priceTxt()} (${esc(PC.priceNote)}).</p>
        <a class="btn btn-primary btn-lg" href="#/plans">See the plans ${ic("arrow", "arrow")}</a>
      </div>
    </div>`;
    return;
  }
  S.teacherSent = S.teacherSent || [];
  const draft = S.teacherDraft || {};
  const tasks = L.writing;
  const ref = `Account: ${PROFILE ? PROFILE.email : "not logged in"}`;
  app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="${S.level ? "" : "padding-top:30px;padding-bottom:60px"}">
    ${pageHero("writing", "Premium", "Teacher correction", "Choose Writing or Speaking, then send your work to the teacher in one click.")}
    <div class="row" style="margin-bottom:18px"><div class="tabs">
      <button data-tt="writing" class="${tab === "writing" ? "active" : ""}">Writing</button>
      <button data-tt="speaking" class="${tab === "speaking" ? "active" : ""}">Speaking</button></div></div>
    <div id="tz"></div>
    <div id="myReq"></div>
  </div>`;
  const loadReq = async () => {
    const box = $("#myReq"); if (!box || !PROFILE) return;
    try {
      const { requests } = await api("myRequests");
      const mine = requests.filter(r => r.student_id === PROFILE.id);
      box.innerHTML = mine.length ? `<section class="live-block"><h2 class="h2-sec">My corrections</h2><div class="req-list">${mine.map(r => reqCard(r, false)).join("")}</div></section>` : "";
    } catch (e) { box.innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; }
  };
  loadReq();
  $$("[data-tt]").forEach(b => b.onclick = () => { location.hash = `#/teacher/${b.dataset.tt}`; });
  const z = $("#tz");
  if (tab === "writing") {
    const sel = Math.max(0, tasks.findIndex(t => t.prompt === draft.task));
    z.innerHTML = `<div class="grid grid-2" style="align-items:start">
      <div class="card"><h3>1. Choose the task</h3>
        <select id="tTask" style="width:100%;margin:8px 0 14px">${tasks.map((t, i) => `<option value="${i}" ${i === sel ? "selected" : ""}>${esc(t.type)} — ${esc(t.prompt.slice(0, 60))}…</option>`).join("")}<option value="own">My own task</option></select>
        <p class="book-prompt" id="tPrompt"></p>
        <h3 style="margin-top:16px">2. Paste or write your answer</h3>
        <textarea id="tText" style="min-height:260px" placeholder="Your essay…">${esc(draft.text || "")}</textarea>
        <div class="row" style="margin-top:8px"><span class="tag" id="tWc">0 words</span></div>
      </div>
      <div class="card"><h3>3. Send to the teacher</h3>
        <p class="muted">Your essay goes to the IELTS Pro teachers. The correction appears on this page, with your band and advice on the 4 criteria.</p>
        <div class="row" id="tSend"></div>
        <div class="tipbox" style="margin-top:18px">Tip: run the automatic analysis on the Writing page first and fix the easy mistakes. The teacher can then focus on what really matters.</div>
      </div></div>`;
    const upd = () => {
      const i = $("#tTask").value, t = i === "own" ? null : tasks[+i], txt = $("#tText").value.trim(), n = countWords(txt);
      $("#tPrompt").textContent = t ? t.prompt : "Write the task you answered at the top of your essay.";
      $("#tWc").textContent = `${n} word${n === 1 ? "" : "s"}`;
      const subject = `IELTS Pro — Writing correction (${L.id})`;
      const body = `${ref}\nLevel: ${L.id}\nTask: ${t ? t.type + " — " + t.prompt : "own task"}\nWords: ${n}\n\n${txt}`;
      $("#tSend").innerHTML = n < 50 ? `<p class="muted small">Write at least 50 words to send your essay.</p>` : `<button class="btn btn-primary" id="sendReq">Send to the teacher ${ic("arrow", "sm arrow")}</button>`;
      const sb = $("#sendReq");
      if (sb) sb.onclick = async () => {
        if (!PROFILE) { toast("Log in first"); location.hash = "#/login"; return; }
        sb.disabled = true; sb.textContent = "Sending…";
        try { await api("requestCorrection", { kind: "writing", task: t ? t.type + " — " + t.prompt : "Own task", content: txt }); S.teacherDraft = null; $("#tText").value = ""; save(); toast("Sent! The correction will appear below."); upd(); loadReq(); }
        catch (e) { toast(e.message); sb.disabled = false; sb.textContent = "Send to the teacher"; }
      };
    };
    $("#tTask").onchange = upd; $("#tText").oninput = () => { S.teacherDraft = { ...(S.teacherDraft || {}), text: $("#tText").value }; save(); upd(); };
    upd();
  } else {
    z.innerHTML = `<div class="grid grid-2" style="align-items:start">
      <div class="card"><h3>1. Choose a cue card</h3>
        <select id="sCard" style="width:100%;margin:8px 0 14px">${L.speaking.cards.map((c, i) => `<option value="${i}">${esc((c.topic || c.title || c.q || "Cue card " + (i + 1)).toString().slice(0, 80))}</option>`).join("")}</select>
        <p class="book-prompt" id="sPrompt"></p>
        <p class="muted small">Prepare for 1 minute, then speak for up to 2 minutes.</p></div>
      <div class="card"><h3>2. Record your answer and send it</h3>
        <div class="rec-box"><button class="btn btn-primary" id="recBtn">🎙️ Start recording</button><span class="rec-time" id="recTime">0:00 / 2:00</span></div>
        <audio id="recPlay" controls hidden style="width:100%;margin-top:12px"></audio>
        <p class="small muted" style="margin-top:10px">Or choose an audio file: <input type="file" id="recFile" accept="audio/*"></p>
        <button class="btn btn-dark" id="recSend" disabled style="margin-top:12px">Send to the teacher ${ic("arrow", "sm arrow")}</button>
        <p class="small" id="recMsg"></p></div></div>`;
    const card = () => L.speaking.cards[+$("#sCard").value];
    const showCard = () => { const c = card(); $("#sPrompt").textContent = [c.topic || c.title || c.q, ...(c.points || c.bullets || [])].filter(Boolean).join(" · "); };
    $("#sCard").onchange = showCard; showCard();
    let blob = null, ext = "webm", rec = null, chunks = [], t0 = 0, iv = 0;
    const setBlob = (b, e) => { blob = b; ext = e; const a = $("#recPlay"); a.src = URL.createObjectURL(b); a.hidden = false; $("#recSend").disabled = false; };
    const stopRec = () => { if (rec && rec.state !== "inactive") rec.stop(); clearInterval(iv); };
    onLeave(stopRec);
    $("#recBtn").onclick = async () => {
      if (rec && rec.state === "recording") { stopRec(); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        rec = new MediaRecorder(stream); chunks = [];
        rec.ondataavailable = e => chunks.push(e.data);
        rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); const type = rec.mimeType || "audio/webm"; setBlob(new Blob(chunks, { type }), type.includes("ogg") ? "ogg" : type.includes("mp4") ? "m4a" : "webm"); $("#recBtn").textContent = "🎙️ Record again"; };
        rec.start(); t0 = Date.now(); $("#recBtn").textContent = "■ Stop";
        iv = setInterval(() => { const sec = (Date.now() - t0) / 1000; $("#recTime").textContent = `${fmt(sec)} / 2:00`; if (sec >= 120) stopRec(); }, 250);
      } catch { const m = $("#recMsg"); m.textContent = "Your browser blocked the microphone. Allow it, or choose an audio file."; m.className = "small pm-err"; }
    };
    $("#recFile").onchange = e => { const f = e.target.files[0]; if (!f) return; if (f.size > 15e6) { toast("The file is too big (15 MB max)"); return; } setBlob(f, (f.name.split(".").pop() || "webm").toLowerCase()); };
    $("#recSend").onclick = async () => {
      if (!PROFILE) { toast("Log in first"); location.hash = "#/login"; return; }
      const b = $("#recSend"), msg = $("#recMsg"); b.disabled = true; msg.textContent = "Uploading your recording…"; msg.className = "small";
      try {
        const u = await api("uploadUrl", { ext });
        const r = await fetch(u.url, { method: "PUT", headers: { "content-type": blob.type || "audio/webm" }, body: blob });
        if (!r.ok) throw new Error("The upload failed. Try again.");
        const c = card();
        await api("requestCorrection", { kind: "speaking", task: "Speaking Part 2 — " + (c.topic || c.title || c.q || ""), content: "", audioPath: u.path });
        msg.textContent = "✓ Sent! The teacher's feedback will appear below."; msg.className = "small ok-txt"; loadReq();
      } catch (err) { msg.textContent = err.message; msg.className = "small pm-err"; b.disabled = false; }
    };
  }
}


/* ---------------- Comptes (élève / professeur / admin) ----------------
   Connexion « Se connecter avec Google » (ID client public), vérifiée par le serveur Supabase.
   Le serveur garde le rôle, l'offre, les séances, les réservations et la progression. */
const G_ON = typeof GOOGLE_CLIENT_ID !== "undefined" && /\.apps\.googleusercontent\.com$/.test(GOOGLE_CLIENT_ID);
const API_ON = typeof SUPABASE_URL !== "undefined" && !!SUPABASE_URL;
const USER_KEY = KEY + ":google-user", SESSION_KEY = KEY + ":session";
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const lsSet = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { } };
let PROFILE = lsGet(USER_KEY);                    // profil renvoyé par le serveur (rôle, offre, séances…)
let fbUser = PROFILE ? { uid: PROFILE.id, displayName: PROFILE.name, email: PROFILE.email, photoURL: PROFILE.photo } : null;
let gReady = null, cloudTimer = null, lastSync = null;
const currentRoute = () => location.hash.replace(/^#\/?/, "").split("/")[0];
const role = () => PROFILE ? PROFILE.role : null;
const isAdmin = () => role() === "admin";
const isTeacherAcc = () => role() === "teacher";

async function api(action, body = {}) {
  if (!API_ON) throw new Error("The server is not configured.");
  let r;
  try {
    r = await fetch(SUPABASE_URL + "/functions/v1/api", { method: "POST",
      headers: { "content-type": "application/json", apikey: SUPABASE_KEY, "x-session": lsGet(SESSION_KEY) || "" },
      body: JSON.stringify({ action, ...body }) });
  } catch { throw new Error("No internet connection. Check your connection and try again."); }
  const data = await r.json().catch(() => ({}));
  if (r.status === 401 && action !== "login") { signOutLocal(); toast("Please log in again"); location.hash = "#/login"; }
  if (!r.ok) throw new Error(data.error || "Server error. Please try again.");
  return data;
}
function setProfile(p) {
  PROFILE = p; lsSet(USER_KEY, p);
  fbUser = p ? { uid: p.id, displayName: p.name, email: p.email, photoURL: p.photo } : null;
}
function signOutLocal() { lsSet(SESSION_KEY, null); setProfile(null); }
// progression : la version la plus récente gagne (appareil ou compte)
function mergeServerState(state, updated) {
  if (state && (updated || 0) > (S.updatedAt || 0)) {
    const theme = S.theme, owner = S.ownerTest;
    S = Object.assign(defaults(), state); S.theme = theme || S.theme; S.ownerTest = owner; S.updatedAt = updated;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { }
    applyTheme(); return true;
  }
  return false;
}
async function refreshMe() {
  if (!lsGet(SESSION_KEY)) return;
  try {
    const d = await api("me"); setProfile(d.profile);
    const changed = mergeServerState(d.state, d.state_updated);
    if (!changed && (S.updatedAt || 0) > (d.state_updated || 0)) scheduleCloud();
    updateTop(); if (changed || ["plans", "live", "teach", "admin", "account", "teacher"].includes(currentRoute())) render();
  } catch (e) { console.warn(e); }
}
function scheduleCloud() {
  if (!PROFILE || !lsGet(SESSION_KEY)) return;
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(async () => {
    try { await api("saveState", { state: JSON.parse(JSON.stringify(S)), updated: S.updatedAt || Date.now() }); lastSync = new Date(); } catch (e) { console.warn(e); }
  }, 1500);
}

function loadScript(src) {
  return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.async = true; s.onload = res; s.onerror = () => rej(new Error("Could not load " + src)); document.head.appendChild(s); });
}
function initGoogle() {
  if (!G_ON) return Promise.resolve(null);
  if (gReady) return gReady;
  gReady = loadScript("https://accounts.google.com/gsi/client").then(() => {
    google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: onGoogleCredential, auto_select: false, ux_mode: "popup" });
    return google;
  }).catch(e => { console.warn(e); gReady = null; return null; });
  return gReady;
}
async function onGoogleCredential(resp) {
  const m = $("#authMsg"); if (m) { m.textContent = "Signing you in…"; m.className = "auth-msg"; }
  try {
    const d = await api("login", { idToken: resp.credential, as: S.signupAs || "student", ref: S.refCode || "" });
    lsSet(SESSION_KEY, d.session); setProfile(d.profile);
    if (!mergeServerState(d.state, d.state_updated)) save(); // envoie la progression de cet appareil
    toast(`Welcome, ${(PROFILE.name || "").split(" ")[0] || "back"}!`);
    updateTop();
    location.hash = homeForRole();
  } catch (e) { if (m) { m.textContent = e.message; m.className = "auth-msg err"; } else toast(e.message); }
}
function homeForRole() {
  if (isAdmin()) return "#/admin";
  if (isTeacherAcc()) return "#/teach";
  return planRank() < 1 ? "#/plans" : !S.level ? "#/test" : planRank() >= 2 ? "#/dashboard" : "#/result";
}

const initials = name => (name || "?").trim().split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();

function authShell(kind, title, sub, formHtml) {
  const teacher = kind === "signup" && S.signupAs === "teacher";
  const perks = teacher
    ? ["Students book live video classes with you", "Your own timetable and profile", "See each student's level and progress", "Monthly subscription from " + money(TEACHER_PLANS[0].price)]
    : ["One click with your Google account", "No new password to remember", "Your level and scores saved online", "Continue on phone and computer"];
  return `<div class="wrap auth-wrap">
    <div class="auth-card fade-in">
      <aside class="auth-side">
        <img src="${photo(kind === "signup" ? "hero" : "reading", 900)}" alt="">
        <div class="auth-side-in">
          <span class="eyebrow" style="color:#fff">IELTS Pro account</span>
          <h2>${teacher ? "Teach IELTS online." : kind === "signup" ? "Start your journey to band 7." : "Welcome back."}</h2>
          <ul>${perks.map(p => `<li>${p}</li>`).join("")}</ul>
          <div class="flag-pair foot"><span class="flag">${flagDZ()}</span><span class="flag">${flagUK()}</span></div>
        </div>
      </aside>
      <section class="auth-main">
        ${G_ON && API_ON ? "" : `<div class="auth-off"><b>Accounts are coming soon.</b> You can already use the whole site without an account; your progress is saved in this browser.</div>`}
        <h1>${title}</h1><p class="muted">${sub}</p>
        ${formHtml}
      </section>
    </div>
  </div>`;
}
function googleSignIn(kind) {
  if (kind === "login") S.signupAs = "student";
  const as = S.signupAs || "student";
  app.innerHTML = authShell(kind, kind === "signup" ? "Create your account" : "Log in",
    kind === "signup" ? "Free. Choose your account type, then use your Google account." : "Log in with your Google account. Students, teachers and admin use the same button.", `
    <div class="auth-form">
      ${kind === "signup" ? `<div class="role-pick" role="radiogroup" aria-label="Account type">
        <button type="button" class="role-opt ${as === "student" ? "on" : ""}" data-as="student"><b>I'm a student</b><span>Find my level and prepare for IELTS</span></button>
        <button type="button" class="role-opt ${as === "teacher" ? "on" : ""}" data-as="teacher"><b>I'm a teacher</b><span>Teach live classes and correct students</span></button>
      </div>` : ""}
      <div id="gBtn" class="g-btn-slot"><div class="muted small">Loading Google sign-in…</div></div>
      <p class="auth-msg" id="authMsg" role="status"></p>
      <p class="small muted">We only receive your name, email and profile photo from Google. We never see your Google password.</p>
      <p class="auth-switch">${kind === "signup" ? `Already have an account? <a href="#/login">Log in</a>` : `No account yet? <a href="#/signup">Create a free account</a> · <a href="#/signup" data-as-link="teacher">Sign up as a teacher</a>`}</p>
      ${kind === "login" ? `<p class="small" style="margin:0"><a href="#/adminlogin" class="adm-link">Administrator? Log in with email and password →</a></p>` : ""}
    </div>`);
  $$("[data-as]").forEach(b => b.onclick = () => { S.signupAs = b.dataset.as; save(); googleSignIn("signup"); });
  $$("[data-as-link]").forEach(a => a.onclick = () => { S.signupAs = a.dataset.asLink; save(); });
  if (!G_ON || !API_ON) { $("#gBtn").innerHTML = ""; return; }
  initGoogle().then(g => {
    const slot = $("#gBtn"); if (!slot) return;
    if (!g) { slot.innerHTML = ""; const m = $("#authMsg"); m.textContent = "Google sign-in could not load. Check your connection and reload the page."; m.className = "auth-msg err"; return; }
    slot.innerHTML = "";
    google.accounts.id.renderButton(slot, { type: "standard", theme: document.documentElement.dataset.theme === "dark" ? "filled_black" : "outline", size: "large", text: kind === "signup" ? "signup_with" : "continue_with", shape: "pill", width: Math.min(360, slot.clientWidth || 360), locale: "en" });
  });
}
const viewLogin = () => googleSignIn("login");
// Connexion admin par e-mail + mot de passe
function viewAdminLogin() {
  if (isAdmin()) { location.hash = "#/admin"; return; }
  app.innerHTML = `<div class="wrap auth-wrap"><div class="auth-card admin-login fade-in">
    <aside class="auth-side"><img src="${photo("progress", 900)}" alt=""><div class="auth-side-in">
      <span class="eyebrow" style="color:#fff">Solvarynlabs</span><h2>Administration</h2>
      <ul><li>Students, teachers and payments</li><li>Activation codes</li><li>Live classes and corrections</li></ul></div></aside>
    <section class="auth-main"><h1>Admin login</h1><p class="muted">Reserved for the IELTS Pro administrator.</p>
      <form class="auth-form" id="admForm" autocomplete="on">
        <label>Email<input name="email" type="email" required autocomplete="username" placeholder="admin@example.com"></label>
        <label>Password<span class="pw-wrap"><input name="password" type="password" required autocomplete="current-password"><button type="button" class="pw-toggle" aria-label="Show password">Show</button></span></label>
        <button class="btn btn-primary btn-lg" type="submit">Log in ${ic("arrow", "arrow")}</button>
        <p class="auth-msg" id="authMsg" role="status"></p>
        <p class="auth-switch"><a href="#/login">← Student or teacher login</a></p>
      </form></section></div></div>`;
  const f = $("#admForm");
  $(".pw-toggle", f).onclick = e => { const i = e.target.previousElementSibling, show = i.type === "password"; i.type = show ? "text" : "password"; e.target.textContent = show ? "Hide" : "Show"; };
  f.onsubmit = async e => {
    e.preventDefault(); const d = new FormData(f), msg = $("#authMsg"), btn = $("button[type=submit]", f);
    btn.disabled = true; msg.textContent = "Checking…"; msg.className = "auth-msg";
    try {
      const r = await api("adminPasswordLogin", { email: d.get("email"), password: d.get("password") });
      lsSet(SESSION_KEY, r.session); setProfile(r.profile); mergeServerState(r.state, r.state_updated);
      toast("Welcome, administrator"); updateTop(); location.hash = "#/admin";
    } catch (err) { msg.textContent = err.message; msg.className = "auth-msg err"; btn.disabled = false; }
  };
}
const viewSignup = () => googleSignIn("signup");
const viewForgot = () => { location.hash = "#/login"; };

function logout() {
  scheduleCloud(); signOutLocal();
  if (window.google && google.accounts) google.accounts.id.disableAutoSelect();
  toast("You are logged out"); updateTop(); location.hash = "#/";
}
const roleLabel = r => ({ student: "Student", teacher: "Teacher", admin: "Admin" })[r] || "Student";

function viewAccount() {
  if (!PROFILE) {
    app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="padding-top:30px"><div class="pm-lock"><h2>You are not logged in</h2><p class="muted">Log in with Google to save your level and scores online.</p><div class="row" style="justify-content:center"><a class="btn btn-primary" href="#/login">Log in with Google</a></div></div></div>`;
    return;
  }
  const L = lvl(), name = PROFILE.name || PROFILE.email;
  app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="${S.level ? "" : "padding-top:30px;padding-bottom:60px"}">
    <section class="acc-head fade-in">
      <div class="acc-avatar">${PROFILE.photo ? `<img src="${esc(PROFILE.photo)}" alt="" referrerpolicy="no-referrer">` : initials(name)}</div>
      <div><span class="eyebrow">My account · <span class="role-badge r-${PROFILE.role}">${roleLabel(PROFILE.role)}</span></span><h1>${esc(name)}</h1><p class="muted">${esc(PROFILE.email || "")}</p></div>
      <div class="spacer"></div><button class="btn btn-ghost" id="logout">Log out</button>
    </section>
    ${isAdmin() ? `<div class="pay-back" style="margin-top:18px"><b>You are the administrator.</b><span><a href="#/admin">Open the admin dashboard →</a> · <a href="#/teach">Teacher space →</a></span></div>` : ""}
    ${isTeacherAcc() ? `<div class="pay-back" style="margin-top:18px"><b>Teacher account · ${PROFILE.teacher_active ? "active until " + new Date(PROFILE.teacher_until).toLocaleDateString("en-GB") : PROFILE.teacher_status === "pending" ? "waiting for your subscription" : PROFILE.teacher_status}</b><span><a href="#/teach">Open my teacher space →</a></span></div>` : ""}
    <div class="grid grid-3" style="margin-top:20px">
      <div class="card acc-stat"><small>Level</small><b>${L ? L.id + " · " + L.name : "Not tested yet"}</b>${L ? `<a href="#/dashboard">Open my dashboard →</a>` : `<a href="#/test">Take the placement test →</a>`}</div>
      <div class="card acc-stat"><small>My plan</small><b>${planRank() ? esc((planOf(PROFILE.plan) || { name: isAdmin() ? "Admin · everything" : "—" }).name) : "No plan yet"}</b><a href="#/plans">${planRank() ? "See the plans →" : "Choose a plan →"}</a></div>
      <div class="card acc-stat"><small>Live sessions left</small><b>${PROFILE.live_credits || 0}</b><a href="#/live">Live classes →</a></div>
    </div>
    <p class="small muted" style="margin-top:16px">Your level, scores and progress are saved in your account and loaded on every device where you log in.${lastSync ? " Last saved " + lastSync.toLocaleTimeString("en-GB") + "." : ""}</p>
    <div class="grid grid-2 acc-tools">
      <div class="card"><h3>📱 IELTS Pro on your phone</h3><p class="muted small">Install the app on your home screen: it opens in one tap, full screen.</p><button class="btn btn-dark btn-sm" data-install>Install the app</button></div>
      <div class="card"><h3>🔔 Class reminders</h3><p class="muted small">Get a notification 15 minutes before each live class (while IELTS Pro is open), and a reminder bar on the site 24 h before.</p><button class="btn btn-dark btn-sm" id="notifBtn">${"Notification" in window && Notification.permission === "granted" ? "Reminders are on ✓" : "Turn on reminders"}</button></div>
    </div>
    <div id="refBox"></div><div id="schoolBox"></div>
  </div>`;
  $("#logout").onclick = logout;
  fillReferral($("#refBox")); fillSchool($("#schoolBox"));
  $("#notifBtn").onclick = async () => {
    if (!("Notification" in window)) { toast("Your browser does not support notifications"); return; }
    const r = await Notification.requestPermission();
    $("#notifBtn").textContent = r === "granted" ? "Reminders are on ✓" : "Turn on reminders";
    if (r === "granted") { toast("Reminders are on"); checkReminders(); } else toast("Notifications are blocked in your browser settings");
  };
}


/* =========================================================
   ESPACE PROFESSEUR : #/teach
   ========================================================= */
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const ALL_SLOTS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
function teacherPlansHTML(withCode) {
  return `<div class="plan-grid tplans">${TEACHER_PLANS.map((tp, i) => `<article class="plan-card ${tp.best ? "best" : ""}" style="--d:${i * .08}s">
      ${tp.best ? `<span class="plan-badge">${esc(tp.note)}</span>` : ""}
      <h3>Teacher · ${esc(tp.name)}</h3><p class="plan-tag">${tp.best ? "Three months of classes" : esc(tp.note)}</p>
      <div class="plan-price">${Number(tp.price).toLocaleString("fr-FR").replace(/\s/g, " ")}<small>${PC.currency}</small></div>
      <span class="plan-note">${tp.months > 1 ? money(Math.round(tp.price / tp.months)) + " per month" : "per month"}</span>
      <ul>${TEACHER_FEATURES.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      ${withCode ? `<button class="btn ${tp.best ? "btn-primary" : "btn-dark"}" data-tplan="${tp.months}">Subscribe · ${money(tp.price)} ${ic("arrow", "sm arrow")}</button>` : ""}
    </article>`).join("")}</div>`;
}
function viewTeach() {
  const wrapCls = S.level ? "" : "wrap", wrapSty = S.level ? "" : "padding-top:30px;padding-bottom:60px";
  if (!PROFILE) { location.hash = "#/login"; return; }
  if (!isTeacherAcc() && !isAdmin()) {
    app.innerHTML = `<div class="${wrapCls}" style="${wrapSty}">
      <section class="plans-head fade-in"><span class="eyebrow">Teach on IELTS Pro</span><h1 class="display">Are you an IELTS teacher?</h1>
        <p class="lead">Get your own teacher space: students book live video classes with you and send you their Writing to correct.</p>
        <button class="btn btn-primary btn-lg" id="becomeT">Switch my account to teacher ${ic("arrow", "arrow")}</button></section>
      ${teacherPlansHTML(false)}</div>`;
    $("#becomeT").onclick = async () => { try { const d = await api("becomeTeacher", {}); setProfile(d.profile); toast("Your account is now a teacher account"); render(); } catch (e) { toast(e.message); } };
    return;
  }
  const P = PROFILE, active = P.teacher_active || isAdmin();
  const until = P.teacher_until ? new Date(P.teacher_until) : null;
  const daysLeft = until ? Math.ceil((until - Date.now()) / 864e5) : 0;
  app.innerHTML = `<div class="${wrapCls}" style="${wrapSty}">
    <section class="teach-head fade-in">
      <div class="acc-avatar">${P.photo ? `<img src="${esc(P.photo)}" alt="" referrerpolicy="no-referrer">` : initials(P.name)}</div>
      <div><span class="eyebrow">Teacher space</span><h1>${esc(P.name)}</h1>
        <p class="muted">${active ? `<span class="st st-ok">Active</span>${until ? ` until ${until.toLocaleDateString("en-GB")} · ${daysLeft} day(s) left` : " · admin"}` : `<span class="st st-wait">${P.teacher_status === "suspended" ? "Suspended" : "Waiting for subscription"}</span> Students cannot see you yet.`}</p></div>
    </section>
    ${active ? `<div class="teach-stats" id="tStats"></div>` : ""}
    ${!active || daysLeft <= 7 ? `<section class="live-block"><h2 class="h2-sec">${active ? "Renew your subscription" : "Activate your teacher subscription"}</h2>
      <p class="muted">Pay with SofizPay, send your receipt, then enter your <b>TEACH-XXXX-XXXX</b> code below.</p>
      ${teacherPlansHTML(true)}
      <form class="pm-code" id="tCode" autocomplete="off"><input id="tCodeIn" placeholder="TEACH-XXXX-XXXX" maxlength="20" aria-label="Teacher code"><button class="btn btn-primary">Activate</button></form><p class="small" id="tCodeMsg"></p>
    </section>` : ""}
    <section class="live-block"><h2 class="h2-sec">My classes</h2><div id="tBook"><p class="muted">Loading…</p></div></section>
    <section class="live-block"><h2 class="h2-sec">Corrections to do</h2><div id="tReq"><p class="muted">Loading…</p></div></section>
    <section class="live-block live-book"><h2 class="h2-sec">My profile and timetable</h2>
      <form id="tProf">
        <label class="tp-label">About me (students read this)<textarea name="bio" maxlength="1500" style="min-height:110px" placeholder="e.g. CELTA teacher, 8 years of IELTS preparation, band 8.5. I help you with Speaking and Writing Task 2.">${esc(P.teacher_bio || "")}</textarea></label>
        <p class="small muted">Days off</p>
        <div class="chip-row">${DAY_NAMES.map((d, i) => `<label class="chip chip-wide"><input type="checkbox" name="closed" value="${i}" ${(P.teacher_closed || []).includes(i) ? "checked" : ""}><span>${d}</span></label>`).join("")}</div>
        <p class="small muted">Hours you teach (each class is ${LC.minutes} min)</p>
        <div class="chip-row">${ALL_SLOTS.map(h => `<label class="chip chip-wide"><input type="checkbox" name="slots" value="${h}" ${(P.teacher_slots || []).includes(h) ? "checked" : ""}><span>${h}</span></label>`).join("")}</div>
        <button class="btn btn-primary" type="submit">Save my profile</button>
      </form>
    </section>
    ${camTestHTML()}
  </div>`;
  bindCamTest();
  $$("[data-tplan]").forEach(b => b.onclick = () => { const tp = TEACHER_PLANS.find(x => String(x.months) === b.dataset.tplan); openPayForm({ kind: "teacher", value: tp.months, name: "Teacher subscription · " + tp.name, price: tp.price }); });
  const tc = $("#tCode");
  if (tc) tc.onsubmit = async e => {
    e.preventDefault(); const msg = $("#tCodeMsg");
    try { const d = await api("redeem", { code: $("#tCodeIn").value }); setProfile(d.profile); confetti(); toast("Teacher subscription activated!"); render(); }
    catch (err) { msg.textContent = err.message; msg.className = "small pm-err"; }
  };
  $("#tProf").onsubmit = async e => {
    e.preventDefault(); const f = new FormData(e.target);
    try { const d = await api("updateTeacher", { bio: f.get("bio"), slots: f.getAll("slots"), closed: f.getAll("closed").map(Number) }); setProfile(d.profile); toast("Profile saved"); }
    catch (err) { toast(err.message); }
  };
  const loadBook = async () => {
    const box = $("#tBook"); if (!box) return;
    try {
      const { bookings } = await api("myBookings");
      const now = Date.now();
      const up = bookings.filter(b => b.status === "booked" && bkStart(b).getTime() + LC.minutes * 60000 > now);
      const done = bookings.filter(b => b.status === "done");
      const students = {}; bookings.forEach(b => { if (b.student) students[b.student_id] = b.student; });
      const st = $("#tStats");
      if (st) st.innerHTML = [["Next classes", up.length], ["Classes given", done.length], ["My students", Object.keys(students).length], ["Hours / week", (P.teacher_slots || []).length * (7 - (P.teacher_closed || []).length)]].map(([l, v]) => `<div><b>${v}</b><span>${l}</span></div>`).join("");
      box.innerHTML = (up.length ? `<div class="sess-list">${up.map(b => bookingCard(b, true)).join("")}</div>` : `<p class="muted">No class booked yet. ${active ? "Students see your profile and your free hours on the Live classes page." : "Activate your subscription so students can book you."}</p>`)
        + (Object.keys(students).length ? `<h3 style="margin-top:22px">My students</h3><div class="stu-grid">${Object.values(students).map(x => `<div class="stu-card"><b>${esc(x.name)}</b><span>${x.summary && x.summary.level ? "Level " + esc(x.summary.level) + (x.summary.band ? " · band " + Number(x.summary.band).toFixed(1) : "") : "Not tested yet"}</span><small>${x.summary ? x.summary.fullTests + " full test(s) · " + x.summary.xp + " XP" : ""}</small></div>`).join("")}</div>` : "");
      bindBookingActions(loadBook);
    } catch (e) { box.innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; }
  };
  const loadReq = async () => {
    const box = $("#tReq"); if (!box) return;
    try {
      const { requests } = await api("myRequests");
      const open = requests.filter(r => r.status === "open"), answered = requests.filter(r => r.status === "answered").slice(0, 10);
      box.innerHTML = (open.length ? `<div class="req-list">${open.map(r => reqCard(r, true)).join("")}</div>` : `<p class="muted">No correction waiting. 👍</p>`)
        + (answered.length ? `<details style="margin-top:16px"><summary>Recently corrected (${answered.length})</summary><div class="req-list" style="margin-top:12px">${answered.map(r => reqCard(r, true)).join("")}</div></details>` : "");
      $$(".req-answer").forEach(f => f.onsubmit = async e => {
        e.preventDefault(); const d = new FormData(f);
        try { await api("answerRequest", { id: f.dataset.req, feedback: d.get("feedback"), band: d.get("band") }); toast("Correction sent to the student"); loadReq(); }
        catch (err) { toast(err.message); }
      });
    } catch (e) { box.innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; }
  };
  loadBook(); loadReq();
}

/* =========================================================
   TABLEAU DE BORD ADMIN : #/admin
   ========================================================= */
const CODE_TYPES = [
  ["plan", "level", "Student · Know my level"], ["plan", "prep", "Student · IELTS preparation"], ["plan", "premium", "Student · Preparation + Teacher"],
  ["live", "1", "Live · 1 session"], ["live", "4", "Live · pack 4 sessions"], ["live", "8", "Live · pack 8 sessions"],
  ["teacher", "1", "Teacher · 1 month"], ["teacher", "3", "Teacher · 3 months"], ["teacher", "12", "Teacher · 12 months"]
];
function viewAdmin(p) {
  if (!isAdmin()) { app.innerHTML = `<div class="wrap" style="padding-top:40px"><div class="pm-lock"><h2>Admin only</h2><p class="muted">Log in with the administrator's Google account.</p><a class="btn btn-primary" href="#/login">Log in</a></div></div>`; return; }
  const tab = ["sales", "users", "orders", "promos", "schools", "codes", "classes", "log", "security"].includes(p) ? p : "sales";
  app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="${S.level ? "" : "padding-top:30px;padding-bottom:60px"}">
    <section class="admin-head fade-in"><div><span class="eyebrow">Solvarynlabs · administration</span><h1>Admin dashboard</h1><p class="muted">Students, teachers, payments, codes and classes in one place.</p></div>
      <div class="row"><a class="btn btn-ghost btn-sm" href="#/teach">Teacher space</a><a class="btn btn-ghost btn-sm" href="#/dashboard">Student view</a></div></section>
    <div class="admin-stats" id="aStats"><p class="muted">Loading…</p></div>
    <div class="tabs admin-tabs">${[["sales", "Sales"], ["users", "Users"], ["orders", "Payments"], ["promos", "Promo codes"], ["schools", "Schools"], ["codes", "Activation codes"], ["classes", "Live classes"], ["log", "Log"], ["security", "Password"]].map(([k, l]) => `<button data-atab="${k}" class="${tab === k ? "active" : ""}">${l}</button>`).join("")}</div>
    <div id="aBody"><p class="muted">Loading…</p></div>
  </div>`;
  $$("[data-atab]").forEach(b => b.onclick = () => { location.hash = "#/admin/" + b.dataset.atab; });
  api("adminStats").then(st => {
    const box = $("#aStats"); if (!box) return;
    box.innerHTML = [["Users", st.users, `${st.newThisWeek} new this week`], ["Students", st.students, `${st.activeToday} active today`], ["Teachers", st.teachers, `${st.teachersPending} waiting`],
      ["Plans sold", st.plans.level + st.plans.prep + st.plans.premium, `${st.plans.level} level · ${st.plans.prep} prep · ${st.plans.premium} teacher`], ["Live classes", st.bookingsActive, `${st.bookingsDone} done`], ["Corrections", st.openRequests, "waiting"]]
      .map(([l, v, sub]) => `<div class="a-stat"><small>${l}</small><b>${v}</b><span>${esc(sub)}</span></div>`).join("");
    window.__codeStats = st.codeStats;
  }).catch(e => { const b = $("#aStats"); if (b) b.innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; });
  const body = $("#aBody");
  if (tab === "users") adminUsers(body);
  else if (tab === "codes") adminCodes(body);
  else if (tab === "classes") adminClasses(body);
  else if (tab === "security") adminSecurity(body);
  else if (tab === "sales") adminSales(body);
  else if (tab === "orders") adminOrdersTab(body);
  else if (tab === "promos") adminPromosTab(body);
  else if (tab === "schools") adminSchools(body);
  else adminLog(body);
}
function adminUsers(body, search = "", roleF = "") {
  body.innerHTML = `<form class="a-search" id="aSearch"><input name="q" placeholder="Search a name or an email" value="${esc(search)}" aria-label="Search users">
      <select name="role" aria-label="Role"><option value="">All roles</option>${["student", "teacher", "admin"].map(r => `<option value="${r}" ${roleF === r ? "selected" : ""}>${roleLabel(r)}s</option>`).join("")}</select><button class="btn btn-dark btn-sm">Search</button></form>
    <div id="aUsers"><p class="muted">Loading…</p></div>`;
  $("#aSearch").onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); adminUsers(body, f.get("q"), f.get("role")); };
  api("adminUsers", { search, role: roleF }).then(({ users }) => {
    const box = $("#aUsers"); if (!box) return;
    if (!users.length) { box.innerHTML = `<p class="muted">No user found.</p>`; return; }
    box.innerHTML = `<div class="a-table-wrap"><table class="a-table"><thead><tr><th>User</th><th>Role</th><th>Plan</th><th>Live</th><th>Teacher</th><th>Level</th><th>Last seen</th><th></th></tr></thead><tbody>
      ${users.map(u => `<tr>
        <td><b>${esc(u.name || "—")}</b><small>${esc(u.email)}</small></td>
        <td><span class="role-badge r-${u.role}">${roleLabel(u.role)}</span></td>
        <td>${u.plan ? esc(planOf(u.plan).name) : "—"}</td>
        <td>${u.live_credits}</td>
        <td>${u.role === "teacher" ? (u.teacher_active ? `<span class="st st-ok">active</span><small>until ${new Date(u.teacher_until).toLocaleDateString("en-GB")}</small>` : `<span class="st st-wait">${esc(u.teacher_status)}</span>`) : "—"}</td>
        <td>${u.summary && u.summary.level ? esc(u.summary.level) + (u.summary.band ? " · " + Number(u.summary.band).toFixed(1) : "") : "—"}</td>
        <td><small>${new Date(u.last_seen).toLocaleDateString("en-GB")}</small></td>
        <td><button class="btn btn-ghost btn-sm" data-edit="${u.id}">Manage</button></td></tr>`).join("")}
    </tbody></table></div>`;
    $$("[data-edit]").forEach(b => b.onclick = () => adminEditUser(users.find(u => u.id === b.dataset.edit), () => adminUsers(body, search, roleF)));
  }).catch(e => { $("#aUsers").innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; });
}
function adminEditUser(u, done) {
  const m = openModal(`<div class="modal-head" style="--img:url('${photo("grad", 900)}')"><span class="eyebrow">Manage user</span><h2>${esc(u.name || u.email)}</h2><p>${esc(u.email)} · ${roleLabel(u.role)}</p></div>
    <form class="modal-body a-edit" id="aEdit">
      <p class="small muted">Use this when a student or teacher sends you a payment receipt: give the plan, sessions or subscription directly, without a code.</p>
      <label>Role<select name="role">${["student", "teacher", "admin"].map(r => `<option value="${r}" ${u.role === r ? "selected" : ""}>${roleLabel(r)}</option>`).join("")}</select></label>
      <label>Student plan<select name="plan"><option value="">No plan</option>${PLAN_LIST.map(pl => `<option value="${pl.id}" ${u.plan === pl.id ? "selected" : ""}>${esc(pl.name)} · ${money(pl.price)}</option>`).join("")}</select></label>
      <label>Add live sessions (now ${u.live_credits})<select name="addCredits"><option value="0">No change</option>${[1, 4, 8, -1].map(n => `<option value="${n}">${n > 0 ? "+" + n : n} session${Math.abs(n) > 1 ? "s" : ""}</option>`).join("")}</select></label>
      <label>Teacher subscription<select name="teacherMonths"><option value="0">No change</option>${TEACHER_PLANS.map(tp => `<option value="${tp.months}">+ ${esc(tp.name)} · ${money(tp.price)}</option>`).join("")}</select></label>
      <label>Teacher status<select name="teacherStatus"><option value="">No change</option>${["pending", "active", "suspended", "none"].map(x => `<option value="${x}">${x}</option>`).join("")}</select></label>
      <label>Note (e.g. receipt number)<input name="note" maxlength="200"></label>
      <div class="row"><button class="btn btn-primary">Save</button><span class="small" id="aEditMsg"></span></div>
    </form>`);
  $("#aEdit", m).onsubmit = async e => {
    e.preventDefault(); const f = new FormData(e.target), msg = $("#aEditMsg");
    const bodyU = { id: u.id, note: f.get("note") };
    if (f.get("role") !== u.role) bodyU.role = f.get("role");
    if ((f.get("plan") || null) !== (u.plan || null)) bodyU.plan = f.get("plan") || null;
    if (+f.get("addCredits")) bodyU.addCredits = +f.get("addCredits");
    if (+f.get("teacherMonths")) bodyU.teacherMonths = +f.get("teacherMonths");
    if (f.get("teacherStatus")) bodyU.teacherStatus = f.get("teacherStatus");
    if (Object.keys(bodyU).length <= 2) { msg.textContent = "Nothing to change."; return; }
    try { await api("adminUpdateUser", bodyU); closeModal(); toast("Saved"); done(); } catch (err) { msg.textContent = err.message; msg.className = "small pm-err"; }
  };
}
function adminCodes(body) {
  const cs = window.__codeStats || {};
  body.innerHTML = `<div class="grid grid-2" style="align-items:start">
    <form class="card a-gen" id="aGen"><h3>Create activation codes</h3>
      <p class="muted small">Each code works once. Give one code per person after their payment. Codes are shown only now: copy them.</p>
      <label>Type<select name="type">${CODE_TYPES.map(([k, v, l]) => `<option value="${k}:${v}">${esc(l)}</option>`).join("")}</select></label>
      <label>How many<input name="n" type="number" min="1" max="100" value="10"></label>
      <button class="btn btn-primary">Create the codes</button>
      <div id="aCodesOut"></div>
    </form>
    <div class="card"><h3>Codes in stock</h3><table class="a-table small-t"><thead><tr><th>Type</th><th>Created</th><th>Used</th><th>Left</th></tr></thead><tbody>
      ${CODE_TYPES.map(([k, v, l]) => { const c = cs[k + ":" + v] || { total: 0, used: 0 }; return `<tr><td>${esc(l)}</td><td>${c.total}</td><td>${c.used}</td><td><b>${c.total - c.used}</b></td></tr>`; }).join("")}
    </tbody></table></div></div>`;
  $("#aGen").onsubmit = async e => {
    e.preventDefault(); const f = new FormData(e.target), [kind, value] = f.get("type").split(":"), out = $("#aCodesOut");
    out.innerHTML = `<p class="muted small">Creating…</p>`;
    try {
      const { codes } = await api("adminGenCodes", { kind, value, n: +f.get("n") });
      out.innerHTML = `<pre class="sess-msg" id="codesTxt">${codes.map(esc).join("\n")}</pre><button type="button" class="btn btn-ghost btn-sm" id="copyCodes">Copy all</button>`;
      $("#copyCodes").onclick = async () => { try { await navigator.clipboard.writeText(codes.join("\n")); toast("Codes copied"); } catch { toast("Select the codes and copy them"); } };
    } catch (err) { out.innerHTML = `<p class="pm-err small">${esc(err.message)}</p>`; }
  };
}
function adminSecurity(body) {
  body.innerHTML = `<form class="card a-edit" id="aPw" style="max-width:520px"><h3>Change the admin password</h3>
    <p class="muted small">At least 10 characters, with letters and numbers. You stay logged in on this device.</p>
    <label>Current password<input name="current" type="password" required autocomplete="current-password"></label>
    <label>New password<input name="newPassword" type="password" required minlength="10" autocomplete="new-password"></label>
    <label>Repeat the new password<input name="again" type="password" required minlength="10" autocomplete="new-password"></label>
    <div class="row"><button class="btn btn-primary">Change the password</button><span class="small" id="aPwMsg"></span></div></form>`;
  $("#aPw").onsubmit = async e => {
    e.preventDefault(); const f = new FormData(e.target), msg = $("#aPwMsg");
    if (f.get("newPassword") !== f.get("again")) { msg.textContent = "The two new passwords are different."; msg.className = "small pm-err"; return; }
    try { await api("adminSetPassword", { current: f.get("current"), newPassword: f.get("newPassword") }); e.target.reset(); msg.textContent = "Password changed."; msg.className = "small ok-txt"; }
    catch (err) { msg.textContent = err.message; msg.className = "small pm-err"; }
  };
}
function adminClasses(body) {
  api("adminBookings").then(({ bookings }) => {
    body.innerHTML = bookings.length ? `<div class="a-table-wrap"><table class="a-table"><thead><tr><th>Date</th><th>Student</th><th>Teacher</th><th>Topic</th><th>Status</th><th>Room</th></tr></thead><tbody>
      ${bookings.map(b => `<tr><td><b>${esc(b.day)}</b><small>${esc(b.slot)}</small></td><td>${esc(b.student_name || "—")}</td><td>${esc(b.teacher_name || "—")}</td><td>${esc(b.topic)}</td><td><span class="st ${b.status === "booked" ? "st-wait" : b.status === "done" ? "st-ok" : ""}">${esc(b.status)}</span></td><td><a href="${LC.roomBase + b.room}" target="_blank" rel="noopener">Open</a></td></tr>`).join("")}
    </tbody></table></div>` : `<p class="muted">No class booked yet.</p>`;
  }).catch(e => { body.innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; });
}
function adminLog(body) {
  api("adminGrants").then(({ grants }) => {
    body.innerHTML = grants.length ? `<div class="a-table-wrap"><table class="a-table"><thead><tr><th>Date</th><th>What</th><th>By</th><th>Note</th></tr></thead><tbody>
      ${grants.map(g => `<tr><td><small>${new Date(g.created_at).toLocaleString("en-GB")}</small></td><td><b>${esc(g.kind)}</b> · ${esc(g.value)}</td><td>${g.granted_by === "code" ? "activation code" : "admin"}</td><td>${esc(g.note)}</td></tr>`).join("")}
    </tbody></table></div>` : `<p class="muted">Nothing yet. Every code used and every change you make appears here.</p>`;
  }).catch(e => { body.innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; });
}


/* =========================================================
   NOUVELLES FONCTIONS : avis, certificat, classement, parrainage,
   messagerie, école, ventes, promos, commandes, application, rappels, langues
   ========================================================= */
// ---------- 6. Avis ----------
function openRating(bookingId, tname, done) {
  const m = openModal(`<div class="modal-head" style="--img:url('${photo("speaking", 900)}')"><span class="eyebrow">Your opinion</span><h2>How was your class with ${esc(tname)}?</h2><p>Your stars help other students choose their teacher.</p></div>
    <form class="modal-body rate-form" id="rateForm"><div class="stars-in" role="radiogroup" aria-label="Stars">${[5, 4, 3, 2, 1].map(n => `<label><input type="radio" name="stars" value="${n}" ${n === 5 ? "checked" : ""}><span aria-label="${n} stars">★</span></label>`).join("")}</div>
      <label>Comment (optional)<textarea name="comment" maxlength="600" style="min-height:90px" placeholder="What did you like? What can be better?"></textarea></label>
      <div class="row"><button class="btn btn-primary">Send my review</button><span class="small" id="rateMsg"></span></div></form>`);
  $("#rateForm", m).onsubmit = async e => {
    e.preventDefault(); const f = new FormData(e.target);
    try { await api("review", { bookingId, stars: f.get("stars"), comment: f.get("comment") }); closeModal(); toast("Thank you for your review!"); done && done(); }
    catch (err) { $("#rateMsg").textContent = err.message; $("#rateMsg").className = "small pm-err"; }
  };
}

// ---------- 7. Certificat (PNG + PDF) ----------
function drawCertificate(c, P, L, name) {
  const x = c.getContext("2d"), W = 1600, H = 1131, F = "Barlow, Arial, sans-serif";
  x.fillStyle = "#fff"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#e4002b"; x.fillRect(0, 0, W, 26); x.fillRect(0, H - 26, W, 26);
  x.strokeStyle = "#141414"; x.lineWidth = 3; x.strokeRect(60, 70, W - 120, H - 140);
  x.strokeStyle = "#e4002b"; x.lineWidth = 1.5; x.strokeRect(78, 88, W - 156, H - 176);
  x.fillStyle = "#e4002b"; x.beginPath(); x.moveTo(130, 140); x.lineTo(214, 140); x.lineTo(214, 209); x.lineTo(199, 224); x.lineTo(130, 224); x.fill();
  x.fillStyle = "#fff"; x.font = `900 62px ${F}`; x.textAlign = "center"; x.fillText("i", 172, 205);
  x.textAlign = "left"; x.fillStyle = "#141414"; x.font = `800 52px ${F}`; x.fillText("IELTS", 236, 200); const w = x.measureText("IELTS").width; x.fillStyle = "#e4002b"; x.fillText("Pro", 236 + w, 200);
  x.textAlign = "center"; x.fillStyle = "#e4002b"; x.font = `800 26px ${F}`; x.fillText("CERTIFICATE OF LEVEL", W / 2, 330);
  x.fillStyle = "#141414"; x.font = `600 30px ${F}`; x.fillText("This certifies that", W / 2, 400);
  x.font = `900 92px ${F}`; x.fillText(name, W / 2, 510, W - 300);
  x.fillStyle = "#e4002b"; x.fillRect(W / 2 - 160, 540, 320, 5);
  x.fillStyle = "#141414"; x.font = `600 30px ${F}`; x.fillText(`completed the IELTS Pro ${P.test ? "full placement test " + P.test : "placement test"} with an estimated band of`, W / 2, 610);
  x.font = `900 150px ${F}`; x.fillStyle = "#e4002b"; x.fillText(P.band.toFixed(1), W / 2, 780);
  x.fillStyle = "#141414"; x.font = `800 40px ${F}`; x.fillText(`Level ${L.id} — ${L.name}`, W / 2, 845);
  const sk = Object.entries(P.skills || {}).map(([k, v]) => `${SKILL_NAMES[k] || k} ${Number(v.band).toFixed(1)}`).join("   ·   ");
  x.fillStyle = "#555"; x.font = `600 24px ${F}`; x.fillText(sk, W / 2, 900, W - 260);
  x.textAlign = "left"; x.fillStyle = "#141414"; x.font = `700 24px ${F}`; x.fillText("Date: " + new Date(P.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), 140, 990);
  x.textAlign = "right"; x.fillText("Solvarynlabs · Aïn Beïda", W - 140, 990);
  x.textAlign = "center"; x.fillStyle = "#888"; x.font = `500 18px ${F}`; x.fillText("Estimated band from an IELTS Pro practice test — not an official IELTS result. " + SITE_URL.replace("https://", ""), W / 2, 1040);
}
function openCertificate(P, L) {
  const m = openModal(`<div class="modal-head" style="--img:url('${photo("grad", 900)}')"><span class="eyebrow">Certificate</span><h2>Your level certificate</h2><p>Download it and share it with your friends and family.</p></div>
    <div class="modal-body"><label class="cert-name">Name on the certificate<input id="certName" maxlength="60" value="${esc((PROFILE && PROFILE.name) || "")}" placeholder="Your full name"></label>
      <canvas id="certCv" width="1600" height="1131" class="cert-cv"></canvas>
      <div class="row" style="margin-top:14px"><button class="btn btn-primary" id="certPdf">Download PDF</button><button class="btn btn-ghost" id="certPng">Download image (PNG)</button></div></div>`, "modal-wide");
  const cv = $("#certCv", m), draw = () => drawCertificate(cv, P, L, $("#certName").value.trim() || "IELTS Pro student");
  document.fonts.ready.then(draw); $("#certName").oninput = draw;
  const file = () => "ielts-pro-certificate-" + (($("#certName").value || "student").replace(/[^a-z0-9]+/gi, "-").toLowerCase());
  $("#certPng").onclick = () => { const a = document.createElement("a"); a.download = file() + ".png"; a.href = cv.toDataURL("image/png"); a.click(); };
  $("#certPdf").onclick = async () => {
    try {
      if (!window.jspdf) await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
      const pdf = new window.jspdf.jsPDF({ orientation: "landscape", unit: "px", format: [1600, 1131] });
      pdf.addImage(cv.toDataURL("image/jpeg", .95), "JPEG", 0, 0, 1600, 1131); pdf.save(file() + ".pdf");
    } catch { toast("PDF is not available — download the image instead"); }
  };
}

// ---------- 8. Classement + défi de la semaine ----------
function weekDaysActive() { let n = 0; for (let i = 0; i < 7; i++) { const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10); if ((S.activity || {})[d]) n++; } return n; }
function viewRank() {
  const days = weekDaysActive(), goal = 5;
  app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="${S.level ? "" : "padding-top:30px;padding-bottom:60px"}">
    ${pageHero("progress", "This week", "Weekly ranking", "Earn points with every exercise. The ranking starts again every 7 days.")}
    <div class="grid grid-3 rank-cards">
      <div class="card acc-stat"><small>Study streak</small><b>${(S.streak && S.streak.count) || 0} day(s)</b><span class="muted small">Study every day to keep it.</span></div>
      <div class="card acc-stat"><small>Weekly challenge</small><b>${Math.min(days, goal)} / ${goal} days</b><div class="ph-bar" style="margin-top:6px"><i style="width:${Math.min(100, days / goal * 100)}%;animation:none"></i></div><span class="muted small">${days >= goal ? "Challenge complete! 🏆" : "Study 5 different days this week."}</span></div>
      <div class="card acc-stat"><small>My rank</small><b id="myRank">…</b><span class="muted small" id="myXP"></span></div>
    </div>
    <section class="live-block"><h2 class="h2-sec">Top 20 this week</h2><div id="rankBody"><p class="muted">Loading…</p></div>
      <label class="small rank-hide"><input type="checkbox" id="hideRank" ${S.hideRank ? "checked" : ""}> Hide my name from the ranking</label></section>
  </div>`;
  $("#hideRank").onchange = e => { S.hideRank = e.target.checked; save(); toast(S.hideRank ? "You are hidden from the ranking" : "You appear in the ranking"); };
  api("leaderboard").then(d => {
    $("#myRank").textContent = d.me ? "#" + d.me.rank : "—"; $("#myXP").textContent = d.me ? `${d.me.xp} points this week · ${d.players} players` : "Do an exercise to enter the ranking.";
    $("#rankBody").innerHTML = d.top.length ? `<ol class="rank-list">${d.top.map(r => `<li class="${r.me ? "me" : ""} ${r.rank <= 3 ? "top" + r.rank : ""}"><span class="rk">${r.rank <= 3 ? ["🥇", "🥈", "🥉"][r.rank - 1] : r.rank}</span><b>${esc(r.name)}${r.me ? " (you)" : ""}</b><span class="muted small">${r.level ? "Level " + esc(r.level) : ""}${r.streak ? " · 🔥 " + r.streak : ""}</span><span class="rk-xp">${r.xp} pts</span></li>`).join("")}</ol>` : `<p class="muted">Nobody has points yet this week. Be the first!</p>`;
  }).catch(e => { $("#rankBody").innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; });
}

// ---------- 9. Parrainage (section du compte) ----------
async function fillReferral(box) {
  try {
    const d = await api("referrals");
    const link = SITE_URL + "?ref=" + d.code;
    const msg = `I prepare IELTS with IELTS Pro. Create your account with my link: ${link}`;
    box.innerHTML = `<div class="ref-card"><div><span class="eyebrow">Invite your friends</span><h3>Get a free live class</h3><p class="muted">When a friend creates an account with your link and buys a plan, you get <b>1 free live session</b> with a teacher.</p></div>
      <div class="ref-link"><input readonly value="${esc(link)}" aria-label="Your invitation link" id="refLink"><button class="btn btn-dark btn-sm" id="refCopy">Copy</button><a class="btn btn-primary btn-sm" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Share on WhatsApp</a></div>
      ${d.friends.length ? `<ul class="ref-friends">${d.friends.map(f => `<li><b>${esc(f.name)}</b><span class="st ${f.paid ? "st-ok" : "st-wait"}">${f.paid ? "bought · +1 session" : "signed up"}</span></li>`).join("")}</ul>` : `<p class="small muted">No friend invited yet.</p>`}</div>`;
    $("#refCopy").onclick = async () => { try { await navigator.clipboard.writeText(link); toast("Link copied"); } catch { $("#refLink").select(); } };
  } catch (e) { box.innerHTML = ""; }
}
async function fillSchool(box) {
  try {
    const { schools } = await api("mySchool");
    if (!schools.length) return;
    box.innerHTML = schools.map(sc => `<section class="live-block"><h2 class="h2-sec">My school · ${esc(sc.name)}</h2><p class="muted">${sc.members.length} / ${sc.seats} students · plan ${esc(planOf(sc.plan).name)}</p>
      <div class="a-table-wrap"><table class="a-table"><thead><tr><th>Student</th><th>Level</th><th>Band</th><th>Full tests</th><th>Points this week</th><th>Last seen</th></tr></thead><tbody>
      ${sc.members.map(m => `<tr><td><b>${esc(m.name)}</b><small>${esc(m.email)}</small></td><td>${m.summary && m.summary.level ? esc(m.summary.level) : "—"}</td><td>${m.summary && m.summary.band ? Number(m.summary.band).toFixed(1) : "—"}</td><td>${m.summary ? m.summary.fullTests : 0}</td><td>${m.weekXP}</td><td><small>${new Date(m.last_seen).toLocaleDateString("en-GB")}</small></td></tr>`).join("") || `<tr><td colspan="6" class="muted">No student yet. Give them your school code.</td></tr>`}
      </tbody></table></div></section>`).join("");
  } catch { }
}

// ---------- 14. Messagerie ----------
function viewMessages(withId) {
  app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="${S.level ? "" : "padding-top:30px;padding-bottom:60px"}">
    <div class="chat-wrap"><aside class="chat-list" id="chatList"><p class="muted small" style="padding:14px">Loading…</p></aside>
      <section class="chat-main" id="chatMain"><div class="chat-empty"><h3>Your messages</h3><p class="muted">Write to your teacher (or your students) before or after a class. Choose a conversation on the left.</p></div></section></div></div>`;
  let poll = 0; onLeave(() => clearTimeout(poll));
  const loadList = async () => {
    try {
      const { chats } = await api("chatList");
      const box = $("#chatList"); if (!box) return;
      box.innerHTML = chats.length ? chats.map(c => `<a class="chat-item ${c.id === withId ? "on" : ""}" href="#/messages/${c.id}">${c.photo ? `<img src="${esc(c.photo)}" alt="" referrerpolicy="no-referrer">` : `<i>${initials(c.name)}</i>`}<span><b>${esc(c.name)}</b><small>${c.last ? (c.last.fromMe ? "You: " : "") + esc(c.last.body.slice(0, 40)) : roleLabel(c.role)}</small></span>${c.unread ? `<em>${c.unread}</em>` : ""}</a>`).join("")
        : `<p class="muted small" style="padding:14px">Book a live class first: you can then write to your teacher here.</p>`;
    } catch (e) { $("#chatList").innerHTML = `<p class="pm-err small" style="padding:14px">${esc(e.message)}</p>`; }
  };
  const loadThread = async (scroll) => {
    if (!withId) return;
    try {
      const d = await api("chatGet", { with: withId });
      const main = $("#chatMain"); if (!main) return;
      if (!$("#chatForm")) main.innerHTML = `<header class="chat-head"><b>${esc(d.with ? d.with.name : "")}</b><span class="muted small">${d.with ? roleLabel(d.with.role) : ""}</span></header><div class="chat-msgs" id="chatMsgs"></div>
        <form class="chat-form" id="chatForm"><textarea id="chatIn" rows="2" maxlength="2000" placeholder="Write a message…" aria-label="Message"></textarea><button class="btn btn-primary">Send</button></form>`;
      const box = $("#chatMsgs"), atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 60;
      box.innerHTML = d.messages.length ? d.messages.map(m => `<div class="msg ${m.fromMe ? "me" : ""}"><p>${esc(m.body).replace(/\n/g, "<br>")}</p><time>${new Date(m.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</time></div>`).join("") : `<p class="muted small" style="text-align:center">No message yet. Say hello 👋</p>`;
      if (scroll || atBottom) box.scrollTop = box.scrollHeight;
      const f = $("#chatForm");
      if (!f.dataset.bound) {
        f.dataset.bound = "1";
        const send = async e => { e && e.preventDefault(); const t = $("#chatIn").value.trim(); if (!t) return; $("#chatIn").value = ""; try { await api("chatSend", { to: withId, body: t }); loadThread(true); loadList(); } catch (err) { toast(err.message); } };
        f.onsubmit = send;
        $("#chatIn").onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) send(e); };
      }
    } catch (e) { $("#chatMain").innerHTML = `<div class="chat-empty"><p class="pm-err">${esc(e.message)}</p></div>`; }
  };
  const loop = async () => { await loadThread(false); poll = setTimeout(loop, 8000); };
  loadList(); if (withId) { loadThread(true).then(() => { poll = setTimeout(loop, 8000); }); }
}
async function pollUnread() {
  if (!PROFILE) return;
  try { const { unread } = await api("unread"); if (unread !== window.__unread) { window.__unread = unread; updateTop(); } } catch { }
  setTimeout(pollUnread, 60000);
}

// ---------- 3. Rappels de cours (sur le site + notification) ----------
async function checkReminders() {
  if (!PROFILE) return;
  try {
    const { bookings } = await api("myBookings");
    const now = Date.now();
    const soon = bookings.filter(b => b.status === "booked" && bkStart(b).getTime() > now - 10 * 60000 && bkStart(b).getTime() - now < 24 * 3600e3)
      .sort((a, b) => bkStart(a) - bkStart(b))[0];
    let bar = $("#classBar");
    if (!soon) { if (bar) bar.remove(); return; }
    const mins = Math.round((bkStart(soon).getTime() - now) / 60000);
    if (!bar) { bar = document.createElement("div"); bar.id = "classBar"; document.body.appendChild(bar); }
    bar.innerHTML = `<span>📅 ${mins > 0 ? `Your live class starts in <b>${mins > 60 ? Math.round(mins / 60) + " h" : mins + " min"}</b>` : "<b>Your live class is now</b>"} · ${esc(soon.slot)} · ${esc((soon.teacher && soon.teacher.name) || (soon.student && soon.student.name) || "")}</span>
      <a class="btn btn-white btn-sm" href="${LC.roomBase + soon.room}" target="_blank" rel="noopener">${mins <= 15 ? "Join now" : "Open the room"}</a><button class="cb-x" aria-label="Hide">×</button>`;
    $(".cb-x", bar).onclick = () => bar.remove();
    // notification du navigateur 15 min avant, si l'élève l'a autorisée
    if ("Notification" in window && Notification.permission === "granted" && mins > 15 && mins < 24 * 60) {
      clearTimeout(window.__remT);
      window.__remT = setTimeout(() => { try { new Notification("IELTS Pro · your class starts in 15 min", { body: soon.topic + " · " + soon.slot, icon: "assets/icon-192.png" }); } catch { } }, (mins - 15) * 60000);
    }
  } catch { }
}

// ---------- 4. Application installable ----------
let installEvt = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; document.body.classList.add("can-install"); });
window.addEventListener("appinstalled", () => { installEvt = null; document.body.classList.remove("can-install"); toast("IELTS Pro is installed on your phone!"); });
async function installApp() {
  if (installEvt) { installEvt.prompt(); await installEvt.userChoice; installEvt = null; document.body.classList.remove("can-install"); return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  openModal(`<div class="modal-head" style="--img:url('${photo("hero", 900)}')"><span class="eyebrow">Install the app</span><h2>IELTS Pro on your home screen</h2><p>Open IELTS Pro like an app, in one tap, full screen.</p></div>
    <div class="modal-body"><ol class="method-list">${ios ? `<li>Open this site in <b>Safari</b>.</li><li>Tap the <b>Share</b> button (square with an arrow).</li><li>Tap <b>Add to Home Screen</b>, then <b>Add</b>.</li>`
      : `<li>Open this site in <b>Chrome</b>.</li><li>Tap the menu <b>⋮</b> at the top right.</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li>`}</ol></div>`);
}
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => { });

// ---------- 2. Bouton de contact flottant ----------
function contactFab() {
  if (!PC.whatsapp || $("#contactFab")) return;
  const a = document.createElement("a"); a.id = "contactFab"; a.href = waLink("Hello IELTS Pro, "); a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", "Contact us on WhatsApp");
  a.innerHTML = `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.1-4.7-4.1-4.8-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.6-.1 1.2z"/></svg>`;
  document.body.appendChild(a);
}

// ---------- 12. Admin : ventes ----------
const OFFER_NAMES = { "plan:level": "Know my level", "plan:prep": "IELTS preparation", "plan:premium": "Preparation + Teacher", "live:1": "Live · 1 session", "live:4": "Live · 4 sessions", "live:8": "Live · 8 sessions", "teacher:1": "Teacher · 1 month", "teacher:3": "Teacher · 3 months", "teacher:12": "Teacher · 12 months" };
function adminSales(body) {
  api("adminRevenue").then(d => {
    const months = []; for (let i = 5; i >= 0; i--) { const dt = new Date(); dt.setDate(1); dt.setMonth(dt.getMonth() - i); months.push(dt.toISOString().slice(0, 7)); }
    const vals = months.map(m => d.months[m] || { paid: 0, codes: 0 }), max = Math.max(10000, ...vals.map(v => v.paid + v.codes));
    const total = vals.reduce((a, v) => a + v.paid + v.codes, 0), thisM = vals[5].paid + vals[5].codes;
    const W = 640, H = 240, bw = 60, gap = (W - 60 - bw * 6) / 5;
    const offers = Object.entries(d.offers).sort((a, b) => b[1] - a[1]), omax = Math.max(1, ...offers.map(o => o[1]));
    body.innerHTML = `<div class="grid grid-2" style="align-items:start">
      <div class="card"><h3>Money per month</h3><p class="muted small">Last 6 months · ${money(total)} in total · ${money(thisM)} this month</p>
        <div class="chart-wrap"><svg viewBox="0 0 ${W} ${H + 40}" class="sales-chart" role="img" aria-label="Money per month">
          ${[0, .5, 1].map(f => `<line x1="50" x2="${W}" y1="${10 + H * (1 - f)}" y2="${10 + H * (1 - f)}" class="grid-l"/><text x="44" y="${14 + H * (1 - f)}" text-anchor="end" class="ax">${Math.round(max * f / 1000)}k</text>`).join("")}
          ${vals.map((v, i) => { const x = 60 + i * (bw + gap), hp = H * v.paid / max, hc = H * v.codes / max; return `<rect x="${x}" y="${10 + H - hp}" width="${bw}" height="${hp}" class="bar-paid"><title>${money(v.paid)} paid online</title></rect><rect x="${x}" y="${10 + H - hp - hc}" width="${bw}" height="${hc}" class="bar-codes"><title>${money(v.codes)} with codes</title></rect><text x="${x + bw / 2}" y="${H + 34}" text-anchor="middle" class="ax">${new Date(months[i] + "-01").toLocaleDateString("en-GB", { month: "short" })}</text>`; }).join("")}
        </svg></div><p class="small"><span class="lg lg-paid"></span> Paid online <span class="lg lg-codes"></span> Codes and schools (estimated with your prices)</p></div>
      <div class="card"><h3>Best-selling offers</h3>${offers.length ? offers.map(([k, n]) => `<div class="hbar"><span>${esc(OFFER_NAMES[k] || k)}</span><div><i style="width:${n / omax * 100}%"></i></div><b>${n}</b></div>`).join("") : `<p class="muted">No sale yet.</p>`}
        <h3 style="margin-top:22px">Most booked teachers</h3>${d.topTeachers.length ? d.topTeachers.map(t => `<div class="hbar"><span>${esc(t.name)}${t.rating ? ` · ★ ${t.rating}` : ""}</span><div><i style="width:${t.classes / d.topTeachers[0].classes * 100}%"></i></div><b>${t.classes}</b></div>`).join("") : `<p class="muted">No class booked yet.</p>`}</div></div>`;
  }).catch(e => { body.innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; });
}
// ---------- 1. Admin : commandes ----------
function adminOrdersTab(body) {
  api("adminOrders").then(({ orders }) => {
    body.innerHTML = `<p class="muted small">Online payments. Paid orders are activated automatically. If a student paid but the order stays "pending", check the SofizPay receipt, then click "Mark as paid".</p>` + (orders.length ? `<div class="a-table-wrap"><table class="a-table"><thead><tr><th>Date</th><th>Reference</th><th>Student</th><th>Offer</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>
      ${orders.map(o => `<tr><td><small>${new Date(o.created_at).toLocaleString("en-GB")}</small></td><td><code>${esc(o.id)}</code></td><td><b>${esc(o.name || "—")}</b><small>${esc(o.email || "")}</small></td><td>${esc(OFFER_NAMES[o.kind + ":" + o.value] || o.kind)}</td><td>${money(o.amount)}${o.promo ? `<small>promo ${esc(o.promo)}</small>` : ""}</td><td><span class="st ${o.status === "paid" ? "st-ok" : "st-wait"}">${esc(o.status)}</span>${o.source ? `<small>${esc(o.source)}</small>` : ""}</td><td>${o.status === "pending" ? `<button class="btn btn-ghost btn-sm" data-paid="${o.id}">Mark as paid</button>` : ""}</td></tr>`).join("")}
    </tbody></table></div>` : `<p class="muted">No online payment yet.</p>`);
    $$("[data-paid]").forEach(b => b.onclick = async () => {
      if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "Click again to confirm"; return; }
      try { await api("adminMarkPaid", { ref: b.dataset.paid }); toast("Order activated"); adminOrdersTab(body); } catch (e) { toast(e.message); }
    });
  }).catch(e => { body.innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; });
}
// ---------- 10. Admin : codes promo ----------
function adminPromosTab(body, created) {
  api("adminPromos", created ? { create: created } : {}).then(({ promos }) => {
    body.innerHTML = `<div class="grid grid-2" style="align-items:start">
      <form class="card a-edit" id="promoForm"><h3>Create a promo code</h3>
        <label>Code<input name="code" required maxlength="20" placeholder="RAMADAN20" style="text-transform:uppercase"></label>
        <label>Discount (%)<input name="percent" type="number" min="1" max="90" value="20" required></label>
        <label>Maximum uses (empty = unlimited)<input name="maxUses" type="number" min="1"></label>
        <label>Ends on (optional)<input name="expires" type="date"></label>
        <div class="row"><button class="btn btn-primary">Create</button><span class="small" id="promoAMsg"></span></div></form>
      <div class="card"><h3>My promo codes</h3>${promos.length ? `<table class="a-table small-t"><thead><tr><th>Code</th><th>−%</th><th>Used</th><th>Ends</th><th></th></tr></thead><tbody>
        ${promos.map(pr => `<tr><td><b>${esc(pr.code)}</b></td><td>${pr.percent} %</td><td>${pr.used}${pr.max_uses ? " / " + pr.max_uses : ""}</td><td><small>${pr.expires_at ? new Date(pr.expires_at).toLocaleDateString("en-GB") : "—"}</small></td><td><button class="btn btn-ghost btn-sm" data-ptog="${esc(pr.code)}">${pr.active ? "Turn off" : "Turn on"}</button></td></tr>`).join("")}</tbody></table>` : `<p class="muted">No promo code yet.</p>`}</div></div>`;
    $("#promoForm").onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); adminPromosTab(body, { code: f.get("code"), percent: f.get("percent"), maxUses: f.get("maxUses") || null, expires: f.get("expires") ? f.get("expires") + "T23:59:59Z" : null }); };
    $$("[data-ptog]").forEach(b => b.onclick = () => api("adminPromos", { toggle: b.dataset.ptog }).then(() => adminPromosTab(body)));
  }).catch(e => { if (created) { adminPromosTab(body); setTimeout(() => toast(e.message), 300); } else body.innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; });
}
// ---------- 11. Admin : écoles ----------
function adminSchools(body, created) {
  api("adminGroups", created ? { create: created } : {}).then(({ groups, newCode }) => {
    body.innerHTML = `<div class="grid grid-2" style="align-items:start">
      <form class="card a-edit" id="schoolForm"><h3>Add a school</h3>
        <p class="muted small">The school pays you for a number of places. Its students enter the school code on the Plans page. The manager logs in with Google (with the email below) and follows the students from "My account".</p>
        <label>School name<input name="name" required maxlength="120"></label>
        <label>Manager email (Google account)<input name="email" type="email" required></label>
        <label>Plan for the students<select name="plan">${PLAN_LIST.map(pl => `<option value="${pl.id}" ${pl.id === "prep" ? "selected" : ""}>${esc(pl.name)}</option>`).join("")}</select></label>
        <label>Number of places<input name="seats" type="number" min="1" value="20" required></label>
        <div class="row"><button class="btn btn-primary">Create the school</button></div>
        ${newCode ? `<div class="pay-back" style="margin:0"><b>School code (shown once): <code>${esc(newCode)}</code></b><span>Give it to the school. Each student enters it on the Plans page.</span></div>` : ""}</form>
      <div class="card"><h3>Schools</h3>${groups.length ? groups.map(g => `<div class="hbar"><span><b>${esc(g.name)}</b><small>${esc(g.manager_email)} · ${esc(planOf(g.plan).name)}</small></span><div><i style="width:${g.members / g.seats * 100}%"></i></div><b>${g.members}/${g.seats}</b></div>`).join("") : `<p class="muted">No school yet.</p>`}</div></div>`;
    $("#schoolForm").onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); adminSchools(body, { name: f.get("name"), email: f.get("email"), plan: f.get("plan"), seats: f.get("seats") }); };
  }).catch(e => { body.innerHTML = `<p class="pm-err">${esc(e.message)}</p>`; });
}

// ---------- 13. Langues de l'interface (English / Français / العربية) ----------
const UI_LANGS = { en: "EN", fr: "FR", ar: "ع" };
let UI_LANG = (() => { try { return localStorage.getItem(KEY + ":lang") || "en"; } catch { return "en"; } })();
const I18N_ORIG = new WeakMap();
function translateNode(root) {
  if (UI_LANG === "en" || typeof I18N === "undefined") return;
  const dict = I18N[UI_LANG]; if (!dict) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && !n.parentElement.closest("script,style,textarea,code,pre,.passage,.no-tr,.question,.option,.req-text,.msg,.sess-msg,.book-sheet,.sheet-wrap,.reading-text") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  // titres composés de plusieurs morceaux (ex. un mot en couleur) : traduits en entier
  (root.querySelectorAll ? [...root.querySelectorAll("h1,h2,h3,.h2-sec")] : []).forEach(h => {
    if (h.closest(".passage,.no-tr,.question")) return;
    const t = h.textContent.replace(/\s+/g, " ").trim(), tr = dict[t];
    if (tr && h.children.length) h.textContent = tr;
  });
  const pats = (typeof I18N_PATTERNS !== "undefined" && I18N_PATTERNS[UI_LANG]) || [];
  nodes.forEach(n => {
    if (!n.isConnected) return;
    const raw = n.nodeValue, t = raw.replace(/\s+/g, " ").trim(); if (!t) return;
    let tr = dict[t];
    if (!tr) for (const [re, rep] of pats) { if (re.test(t)) { tr = t.replace(re, rep); break; } }
    if (tr) { if (!I18N_ORIG.has(n)) I18N_ORIG.set(n, raw); n.nodeValue = raw.replace(raw.trim(), tr); }
  });
  root.querySelectorAll && root.querySelectorAll("[placeholder]").forEach(el => { const t = el.getAttribute("placeholder"), tr = dict[t]; if (tr) el.setAttribute("placeholder", tr); });
}
let trBusy = false;
const trObserver = new MutationObserver(muts => {
  if (trBusy || UI_LANG === "en") return;
  trBusy = true;
  try { muts.forEach(m => m.addedNodes.forEach(nd => { if (nd.nodeType === 1) translateNode(nd); else if (nd.nodeType === 3 && nd.parentElement) translateNode(nd.parentElement); })); }
  finally { trBusy = false; }
});
function setLang(l) {
  UI_LANG = l; try { localStorage.setItem(KEY + ":lang", l); } catch { }
  document.documentElement.lang = l === "ar" ? "ar" : l === "fr" ? "fr" : "en";
  document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", l === "ar");
  render();
}
function langSwitch() { return `<div class="lang-sw" role="group" aria-label="Language">${Object.entries(UI_LANGS).map(([k, v]) => `<button data-lang="${k}" class="${UI_LANG === k ? "on" : ""}" aria-pressed="${UI_LANG === k}">${v}</button>`).join("")}</div>`; }
document.addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b) setLang(b.dataset.lang); const ins = e.target.closest("[data-install]"); if (ins) installApp(); });


/* =========================================================
   TOEFL iBT (format 2026) : présentation #/toefl, test #/toefl-test/A, résultat #/toefl-result
   ========================================================= */
const toeflBand = pct => Math.max(1, Math.min(6, Math.round((1 + clamp01(pct / 100) * 5) * 2) / 2));
function clamp01(v) { return Math.max(0, Math.min(1, v)); }
const toeflRow = b => TOEFL_BANDS.reduce((best, r) => Math.abs(r[0] - b) < Math.abs(best[0] - b) ? r : best, TOEFL_BANDS[0]);
const normWords = s => (s || "").toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
function wordMatch(target, said) { // part des mots de la phrase retrouvés dans l'ordre (LCS)
  const a = normWords(target), b = normWords(said); if (!a.length) return 0;
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[a.length][b.length] / a.length;
}

function viewToefl() {
  const last = S.toefl;
  app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="${S.level ? "" : "padding-top:30px;padding-bottom:60px"}">
    <section class="toefl-hero fade-in">
      <div>
        <span class="eyebrow" style="color:#fff">New on IELTS Pro</span>
        <h1 class="display">TOEFL iBT, the 2026 format.</h1>
        <p>Since 21 January 2026, the TOEFL iBT is shorter, with 12 new task types and scores from 1 to 6. Practise every task in real conditions, get your band for each section, and see your CEFR level and IELTS equivalent.</p>
        <div class="row" style="margin-top:22px">${TOEFL_TESTS.map((tt, i) => `<a class="btn ${i ? "btn-outline-white" : "btn-white"} btn-lg" href="#/toefl-test/${tt.id}">${S.toeflDone && S.toeflDone[tt.id] ? "Retake" : "Start"} TOEFL test ${tt.id} ${ic("arrow", "arrow")}</a>`).join("")}</div>
        <p class="small" style="opacity:.85;margin-top:14px">About 1 h 30 · turn your sound on · microphone needed for Speaking. Included in every IELTS Pro plan.</p>
      </div>
      <div class="toefl-score-card">
        <small>${last ? "Your last TOEFL result" : "Example result"}</small>
        <b>${last ? last.overall.toFixed(1) : "4.5"}</b><span>out of 6 · CEFR ${last ? last.cefr : "B2"}</span>
        <div class="tsc-bars">${["reading", "listening", "writing", "speaking"].map(k => { const v = last ? last.bands[k] : { reading: 5, listening: 4.5, writing: 4, speaking: 4.5 }[k]; return `<div><i style="height:${v / 6 * 100}%"></i><em>${v.toFixed(1)}</em><span>${k[0].toUpperCase()}</span></div>`; }).join("")}</div>
        ${last ? `<a href="#/toefl-result">See the details →</a>` : ""}
      </div>
    </section>

    <section class="live-block">
      <span class="eyebrow">The test</span><h2 class="h2-sec">4 sections, 12 task types</h2>
      <div class="toefl-grid">${TOEFL_FORMAT.map(sec => `<article class="toefl-sec" style="--sc:${sec.color}">
        <header><b>${sec.name}</b><span>${sec.time}</span></header>
        <ol>${sec.tasks.map(([n, d]) => `<li><b>${n}</b><span>${d}</span></li>`).join("")}</ol></article>`).join("")}</div>
      <p class="small muted">Reading and Listening are adaptive in the real test: the second part gets easier or harder depending on your first answers.</p>
    </section>

    <section class="live-block">
      <span class="eyebrow">The score</span><h2 class="h2-sec">From 1 to 6 — and what it means</h2>
      <p class="muted" style="max-width:760px">Each section gets a band from 1 to 6 in half points; the overall score is the average. During the transition, ETS also gives a comparable score on the old 0–120 scale. The equivalents below are estimates to help you plan, not official conversions.</p>
      <div class="a-table-wrap"><table class="a-table toefl-table"><thead><tr><th>TOEFL band</th><th>CEFR</th><th>≈ old score /120</th><th>≈ IELTS band</th></tr></thead><tbody>
        ${TOEFL_BANDS.map(([b, cefr, old, ielts]) => `<tr class="${last && Math.abs(last.overall - b) < .01 ? "me" : ""}"><td><b>${b.toFixed(1)}</b></td><td>${cefr}</td><td>${old}</td><td>${ielts.toFixed(1)}</td></tr>`).join("")}
      </tbody></table></div>
    </section>

    <section class="live-block toefl-vs">
      <div><span class="eyebrow">IELTS or TOEFL?</span><h2 class="h2-sec">Which one should you take?</h2></div>
      <div class="grid grid-2">
        <div class="card"><h3>IELTS</h3><ul class="ad-list"><li>Preferred by most UK universities and for UK visas</li><li>Speaking face to face with an examiner</li><li>Bands from 0 to 9</li></ul></div>
        <div class="card"><h3>TOEFL iBT</h3><ul class="ad-list"><li>Widely accepted in the USA and Canada, and by many UK universities</li><li>Fully on computer, about 1 h 30</li><li>Bands from 1 to 6</li></ul></div>
      </div>
      <p class="small muted">Always check which test and which score your university asks for.</p>
    </section>
  </div>`;
}

/* ---------- le test ---------- */
let TT = null;
function buildToeflSteps(t) {
  const st = [];
  st.push({ sec: "reading", kind: "cw", title: "Complete the Words" });
  t.daily.forEach((d, i) => st.push({ sec: "reading", kind: "mcq", title: "Read in Daily Life", passage: { title: `${d.kind} · ${d.title}`, text: d.text }, qs: d.qs, key: "daily" + i }));
  st.push({ sec: "reading", kind: "mcq", title: "Read an Academic Passage", passage: t.academic, qs: t.academic.qs, key: "academic" });
  t.choose.forEach((c, i) => st.push({ sec: "listening", kind: "mcq", title: "Listen and Choose a Response", audio: c.say, qs: [{ q: "Choose the best response.", o: c.o, a: c.a }], key: "choose" + i, sub: `${i + 1} / ${t.choose.length}` }));
  st.push({ sec: "listening", kind: "mcq", title: "Listen to a Conversation", audio: t.conversation.script, qs: t.conversation.qs, key: "conv" });
  st.push({ sec: "listening", kind: "mcq", title: "Listen to an Announcement", audio: t.announcement.script, qs: t.announcement.qs, key: "ann" });
  st.push({ sec: "listening", kind: "mcq", title: "Listen to an Academic Talk", audio: t.talk.script, qs: t.talk.qs, key: "talk" });
  t.build.forEach((b, i) => st.push({ sec: "writing", kind: "build", title: "Build a Sentence", item: b, key: "build" + i, sub: `${i + 1} / ${t.build.length}` }));
  st.push({ sec: "writing", kind: "email", title: "Write an Email", minutes: 7, min: 80 });
  st.push({ sec: "writing", kind: "disc", title: "Write for an Academic Discussion", minutes: 10, min: 100 });
  t.repeat.forEach((r, i) => st.push({ sec: "speaking", kind: "repeat", title: "Listen and Repeat", text: r, key: "rep" + i, sub: `${i + 1} / ${t.repeat.length}` }));
  t.interview.forEach((q, i) => st.push({ sec: "speaking", kind: "interview", title: "Take an Interview", text: q, key: "int" + i, sub: `Question ${i + 1} / ${t.interview.length}` }));
  return st;
}
function viewToeflTest(id) {
  stopSpeak();
  const t = TOEFL_TESTS.find(x => x.id === id) || TOEFL_TESTS[0];
  TT = { t, steps: buildToeflSteps(t), i: 0, ans: {}, sec: null, secEnd: 0, start: Date.now() };
  const iv = setInterval(() => {
    if (!TT) return;
    const c = $("#tCount"); if (!c) return;
    const left = (TT.secEnd - Date.now()) / 1000; c.textContent = fmt(left); c.classList.toggle("low", left < 60);
    if (left <= 0) toeflTimeUp();
  }, 1000);
  onLeave(() => { clearInterval(iv); stopSpeak(); TT = null; });
  renderToeflStep();
}
function toeflTimeUp() {
  stopSpeak(); const sec = TT.sec; toast("Time is up for this section");
  while (TT.i < TT.steps.length && TT.steps[TT.i].sec === sec) TT.i++;
  if (TT.i < TT.steps.length) renderToeflStep(); else finishToefl();
}
function toeflNext() { stopSpeak(); TT.i++; if (TT.i < TT.steps.length) { renderToeflStep(); scrollTo(0, 0); } else finishToefl(); }

function renderToeflStep() {
  const s = TT.steps[TT.i], n = TT.steps.length, t = TT.t;
  if (s.sec !== TT.sec) { TT.sec = s.sec; TT.secEnd = Date.now() + TOEFL_TIMES[s.sec] * 60000; }
  const secName = TOEFL_FORMAT.find(f => f.key === s.sec);
  const head = `<div class="test-head">
      <div class="row"><span class="tag" style="background:${secName.color};color:#fff">${secName.name}</span><span class="muted small" style="font-weight:700">TOEFL test ${t.id} · ${esc(s.title)}${s.sub ? " · " + s.sub : ""}</span></div>
      <div class="row muted small" style="font-weight:700;gap:6px"><span class="countdown-wrap">Time left in ${secName.name} <b id="tCount">${fmt((TT.secEnd - Date.now()) / 1000)}</b></span></div>
    </div>
    <div class="progress-steps">${TT.steps.map((x, k) => `<i class="${k < TT.i ? "done" : k === TT.i ? "cur" : ""}"></i>`).join("")}</div>`;
  const nextBtn = (label = TT.i < n - 1 ? "Next →" : "Finish the test", dis = false) => `<div class="row" style="margin-top:18px"><div class="spacer"></div><button class="btn btn-primary" id="tNext" ${dis ? "disabled" : ""}>${label}</button></div>`;
  let body = "";
  if (s.kind === "cw") {
    let k = 0;
    const html = esc(t.cw).replace(/\{([^}]+)\}/g, (m, miss) => `<input class="cw-in" data-k="${k++}" maxlength="${miss.length}" style="width:${miss.length * 0.66 + .35}em" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Missing letters">`);
    body = `<div class="explain" style="margin-top:16px">✍️ <b>Complete the Words</b> — type the missing letters to complete each word.</div>
      <div class="card" style="max-width:860px;margin:18px auto 0"><p class="cw-text">${html}</p>${nextBtn()}</div>`;
  } else if (s.kind === "mcq") {
    const audio = s.audio ? audioWidget(s.audio, s.title.startsWith("Listen and Choose") ? 1 : 2) : null;
    body = `${s.audio && (TT.i === 0 || TT.steps[TT.i - 1].title !== s.title) ? `<div class="explain" style="margin-top:16px">🎧 <b>${esc(s.title)}</b> — listen, then answer. ${s.title.startsWith("Listen and Choose") ? "You hear the sentence once." : "You can listen twice."}</div>` : ""}
      <div style="margin-top:18px" class="${s.passage ? "split" : ""}">
        ${s.passage ? `<div class="passage"><h3>${esc(s.passage.title)}</h3>${paras(s.passage.text)}</div>` : ""}
        <div class="card" style="${s.passage ? "" : "max-width:760px;margin:0 auto"}">${audio ? audio.html : ""}
          ${s.qs.map((q, qi) => { const pq = prep({ ...q, noShuffle: false }); TT.cur = TT.cur || {}; TT.cur[qi] = pq; return `<div class="t-q"><div class="question">${s.qs.length > 1 ? `${qi + 1}. ` : ""}${esc(q.q)}</div><div class="options" data-qi="${qi}">${optionButtons(pq)}</div></div>`; }).join("")}
          ${nextBtn(undefined, true)}</div></div>`;
    TT.cur = null;
    app.innerHTML = `<div class="wrap test-wrap fade-in" style="padding-bottom:60px">${head}${body}</div>`;
    audio && audio.bind();
    const picks = {};
    $$(".options", app).forEach(box => $$(".option", box).forEach(b => b.onclick = () => {
      picks[box.dataset.qi] = +b.dataset.oi; $$(".option", box).forEach(x => x.classList.toggle("selected", x === b));
      $("#tNext").disabled = Object.keys(picks).length < s.qs.length;
    }));
    $("#tNext").onclick = () => { s.qs.forEach((q, qi) => TT.ans[`${s.key}_${qi}`] = picks[qi] === q.a); toeflNext(); };
    return;
  } else if (s.kind === "build") {
    body = `<div class="explain" style="margin-top:16px">🧩 <b>Build a Sentence</b> — click the words in the right order to answer.</div>
      <div class="card" style="max-width:820px;margin:18px auto 0">
        <div class="bs-prompt"><span>🗨️</span>${esc(s.item.prompt)}</div>
        <div class="bs-answer" id="bsAns"><span class="muted small">Your answer appears here…</span></div>
        <div class="bs-tiles" id="bsTiles"></div>
        <div class="row" style="margin-top:12px"><button class="link-btn" id="bsReset">Reset</button><div class="spacer"></div><button class="btn btn-primary" id="tNext" disabled>${TT.i < n - 1 ? "Next →" : "Finish the test"}</button></div></div>`;
    app.innerHTML = `<div class="wrap test-wrap fade-in" style="padding-bottom:60px">${head}${body}</div>`;
    const words = s.item.words.map((w, i) => ({ w, i })); let order = shuffle(words.slice()); if (order.every((o, k) => o.i === k)) order.reverse();
    const chosen = [];
    const draw = () => {
      $("#bsAns").innerHTML = chosen.length ? chosen.map((o, k) => `<button class="bs-tile on" data-r="${k}">${esc(o.w)}</button>`).join("") + `<span class="bs-end">.</span>` : `<span class="muted small">Your answer appears here…</span>`;
      $("#bsTiles").innerHTML = order.map((o, k) => chosen.includes(o) ? `<span class="bs-tile ghost">${esc(o.w)}</span>` : `<button class="bs-tile" data-a="${k}">${esc(o.w)}</button>`).join("");
      $$("[data-a]").forEach(b => b.onclick = () => { chosen.push(order[+b.dataset.a]); draw(); });
      $$("[data-r]").forEach(b => b.onclick = () => { chosen.splice(+b.dataset.r, 1); draw(); });
      $("#tNext").disabled = chosen.length < words.length;
    };
    draw(); $("#bsReset").onclick = () => { chosen.length = 0; draw(); };
    $("#tNext").onclick = () => { TT.ans[s.key] = chosen.map(o => o.w).join(" ") === s.item.words.join(" "); toeflNext(); };
    return;
  } else if (s.kind === "email" || s.kind === "disc") {
    const task = s.kind === "email" ? `<p class="book-prompt">${esc(t.email.situation)}</p><p class="small muted" style="margin:8px 0 4px">In your email, do the following:</p><ul class="ad-list">${t.email.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>`
      : `<div class="disc"><div class="disc-prof"><b>Professor</b><p>${esc(t.discussion.professor)}</p></div>${t.discussion.students.map(st => `<div class="disc-st"><b>${esc(st.name)}</b><p>${esc(st.text)}</p></div>`).join("")}</div><p class="small muted">Write a post that gives your opinion and adds something new to the discussion.</p>`;
    body = `<div class="explain" style="margin-top:16px">✍️ <b>${esc(s.title)}</b> — ${s.minutes} minutes. Aim for at least ${s.min} words.</div>
      <div class="grid grid-2" style="align-items:start;margin-top:18px"><div class="card">${task}</div>
      <div class="card"><div class="row"><span class="tag" id="wTimer">${fmt(s.minutes * 60)}</span><div class="spacer"></div><span class="muted small" style="font-weight:700"><span id="wCount">0</span> words</span></div>
        <textarea id="wText" style="min-height:300px;margin-top:10px" placeholder="${s.kind === "email" ? "Dear …," : "I think…"}"></textarea>${nextBtn()}</div></div>`;
    app.innerHTML = `<div class="wrap test-wrap fade-in" style="padding-bottom:60px">${head}${body}</div>`;
    const ta = $("#wText"), end = Date.now() + s.minutes * 60000;
    ta.oninput = () => { $("#wCount").textContent = countWords(ta.value); }; ta.focus();
    const wiv = setInterval(() => { const l = (end - Date.now()) / 1000, w = $("#wTimer"); if (!w) { clearInterval(wiv); return; } w.textContent = fmt(l); if (l <= 0) { clearInterval(wiv); $("#tNext").click(); } }, 500);
    onLeave(() => clearInterval(wiv));
    $("#tNext").onclick = () => { clearInterval(wiv); TT.ans[s.kind] = ta.value; toeflNext(); };
    return;
  } else if (s.kind === "repeat" || s.kind === "interview") {
    const isRep = s.kind === "repeat";
    body = `${TT.i === 0 || TT.steps[TT.i - 1].kind !== s.kind ? `<div class="explain" style="margin-top:16px">🎙️ <b>${esc(s.title)}</b> — ${isRep ? "listen to the sentence, then repeat it exactly." : "listen to the question, then answer for about 45 seconds."} Allow the microphone when your browser asks.</div>` : ""}
      <div class="card sp-card" style="max-width:760px;margin:18px auto 0">
        ${isRep ? `<p class="muted small" style="margin:0">Sentence ${s.sub}</p><div class="sp-hidden" id="spText">${"•".repeat(Math.min(40, s.text.length))}</div>` : `<div class="question">${esc(s.text)}</div>`}
        <div class="row" style="margin-top:14px"><button class="btn btn-dark" id="spPlay">▶ ${isRep ? "Listen" : "Hear the question"}</button><button class="btn btn-primary" id="spRec" disabled>🎙️ ${isRep ? "Repeat" : "Answer"}</button><span class="rec-time" id="spTime"></span></div>
        <div class="transcript" id="spOut" style="margin-top:14px"><span class="muted">Your words will appear here…</span></div>
        ${nextBtn(undefined, true)}</div>`;
    app.innerHTML = `<div class="wrap test-wrap fade-in" style="padding-bottom:60px">${head}${body}</div>`;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition, maxS = isRep ? 10 : 45;
    let rec = null, said = "", t0 = 0, tiv = 0, running = false, played = false;
    $("#spPlay").onclick = () => { speak(s.text, { rate: .95, onend: () => { $("#spRec").disabled = false; } }); played = true; if (isRep) $("#spPlay").disabled = true; setTimeout(() => { $("#spRec").disabled = false; }, 2500); };
    const stop = () => {
      if (!running) return; running = false; clearInterval(tiv); try { rec && rec.stop(); } catch { }
      const dur = (Date.now() - t0) / 1000;
      setTimeout(() => {
        const w = normWords(said).length;
        let score;
        if (!SR || (!said.trim() && dur > 1.5)) score = dur > 1.5 ? .55 : 0; // pas de transcription : note estimée
        else if (isRep) score = wordMatch(s.text, said);
        else { const wpm = dur > 5 ? w / (dur / 60) : 0; score = clamp01(Math.min(w / 70, 1) * .6 + Math.min(wpm / 110, 1) * .25 + Math.min(dur / 35, 1) * .15); }
        TT.ans[s.key] = score;
        if (isRep && $("#spText")) $("#spText").textContent = s.text;
        $("#spOut").innerHTML = (said ? esc(said) : `<span class="muted">${SR ? "No words were recognised." : "Automatic transcription works in Chrome or Edge."}</span>`) + `<div class="small" style="margin-top:8px;font-weight:700">${isRep ? `Accuracy: ${Math.round(score * 100)} %` : `${w} words · ${fmt(dur)}`}</div>`;
        $("#spRec").textContent = "🎙️ Again"; $("#spRec").disabled = false; $("#tNext").disabled = false;
      }, 600);
    };
    $("#spRec").onclick = () => {
      if (running) { stop(); return; }
      said = ""; running = true; t0 = Date.now(); $("#spRec").textContent = "⏹ Stop"; $("#spOut").innerHTML = `<span class="muted">Listening…</span>`;
      if (SR) { rec = new SR(); rec.lang = "en-US"; rec.continuous = true; rec.interimResults = true; rec.onresult = e => { let fin = "", tmp = ""; for (let k = 0; k < e.results.length; k++) { if (e.results[k].isFinal) fin += e.results[k][0].transcript + " "; else tmp += e.results[k][0].transcript; } said = fin + tmp; $("#spOut").textContent = said; }; rec.onend = () => { if (running) try { rec.start(); } catch { } }; try { rec.start(); } catch { } }
      tiv = setInterval(() => { const sec = (Date.now() - t0) / 1000; $("#spTime").textContent = `${fmt(sec)} / ${fmt(maxS)}`; if (sec >= maxS) stop(); }, 250);
    };
    onLeave(() => { running = false; clearInterval(tiv); try { rec && rec.abort(); } catch { } });
    $("#tNext").onclick = () => { if (running) { stop(); setTimeout(toeflNext, 700); } else toeflNext(); };
    return;
  }
  app.innerHTML = `<div class="wrap test-wrap fade-in" style="padding-bottom:60px">${head}${body}</div>`;
  if (s.kind === "cw") {
    const missing = [...t.cw.matchAll(/\{([^}]+)\}/g)].map(m => m[1].toLowerCase());
    const ins = $$(".cw-in");
    ins.forEach((inp, k) => inp.oninput = () => { if (inp.value.length >= missing[k].length && ins[k + 1]) ins[k + 1].focus(); });
    ins[0] && ins[0].focus();
    $("#tNext").onclick = () => { ins.forEach((inp, k) => TT.ans["cw" + k] = inp.value.trim().toLowerCase() === missing[k]); toeflNext(); };
  }
}

function finishToefl() {
  const a = TT.ans, t = TT.t, keys = Object.keys(a);
  const pct = pred => { const ks = keys.filter(pred); return ks.length ? ks.reduce((s, k) => s + (a[k] === true ? 1 : typeof a[k] === "number" ? a[k] : 0), 0) / ks.length * 100 : 0; };
  const cwN = (t.cw.match(/\{/g) || []).length;
  // Reading : mots à compléter + questions (les tâches non faites comptent 0)
  const rTotal = cwN + t.daily.reduce((s, d) => s + d.qs.length, 0) + t.academic.qs.length;
  const rGood = keys.filter(k => /^(cw|daily|academic)/.test(k) && a[k] === true).length;
  const lTotal = t.choose.length + t.conversation.qs.length + t.announcement.qs.length + t.talk.qs.length;
  const lGood = keys.filter(k => /^(choose|conv|ann|talk)/.test(k) && a[k] === true).length;
  const bGood = keys.filter(k => /^build/.test(k) && a[k] === true).length / t.build.length;
  const we = a.email ? analyzeWriting(a.email, 80) : null, wd = a.disc ? analyzeWriting(a.disc, 100) : null;
  const wPct = (bGood * .3 + (we ? clamp01((we.band - 3.5) / 4.5) : 0) * .35 + (wd ? clamp01((wd.band - 3.5) / 4.5) : 0) * .35) * 100;
  const rep = t.repeat.map((_, i) => a["rep" + i] || 0), itv = t.interview.map((_, i) => a["int" + i] || 0);
  const sPct = (rep.reduce((p, q) => p + q, 0) / rep.length * .5 + itv.reduce((p, q) => p + q, 0) / itv.length * .5) * 100;
  const bands = { reading: toeflBand(rGood / rTotal * 100), listening: toeflBand(lGood / lTotal * 100), writing: toeflBand(wPct), speaking: toeflBand(sPct) };
  const overall = Math.round((bands.reading + bands.listening + bands.writing + bands.speaking) / 4 * 2) / 2;
  const row = toeflRow(overall);
  S.toefl = { test: t.id, date: new Date().toISOString(), bands, overall, cefr: row[1], comparable: row[2], ielts: row[3], duration: Math.round((Date.now() - TT.start) / 1000),
    detail: { reading: `${rGood}/${rTotal}`, listening: `${lGood}/${lTotal}`, build: `${Math.round(bGood * t.build.length)}/${t.build.length}`, emailWords: we ? we.wc : 0, discWords: wd ? wd.wc : 0 },
    writingFb: [...(we ? we.fb.slice(0, 3) : []), ...(wd ? wd.fb.slice(0, 3) : [])] };
  S.toeflDone = S.toeflDone || {}; S.toeflDone[t.id] = { overall, date: S.toefl.date };
  S.toeflHistory = S.toeflHistory || []; S.toeflHistory.push({ test: t.id, overall, date: S.toefl.date });
  addXP(60); save(); TT = null; location.hash = "#/toefl-result";
}

function viewToeflResult() {
  const R = S.toefl; if (!R) { location.hash = "#/toefl"; return; }
  const secs = TOEFL_FORMAT;
  const weakest = secs.slice().sort((p, q) => R.bands[p.key] - R.bands[q.key])[0];
  const advice = { reading: "Practise skimming short everyday texts and filling missing letters: read one article a day and note new words.", listening: "Listen to short campus conversations and lectures at normal speed; answer before reading the transcript.", writing: "Practise 7-minute emails and 10-minute discussion posts: give a clear opinion and one example.", speaking: "Repeat sentences out loud every day and answer interview questions for 45 seconds without stopping." };
  app.innerHTML = `<div class="${S.level ? "" : "wrap"}" style="${S.level ? "" : "padding-top:24px;padding-bottom:60px"}">
    ${pageHero("grad", `TOEFL test ${R.test} · result`, "Your TOEFL iBT estimate", "Scores from 1 to 6 for each section, like the real 2026 test.")}
    <section class="card toefl-res">
      <div class="tr-main"><small>Overall</small><b>${R.overall.toFixed(1)}</b><span>out of 6</span></div>
      <div class="tr-eq"><div><small>CEFR level</small><b>${R.cefr}</b></div><div><small>≈ old score</small><b>${R.comparable}<em>/120</em></b></div><div><small>≈ IELTS band</small><b>${R.ielts.toFixed(1)}</b></div></div>
      <div class="tr-secs">${secs.map(sx => `<div style="--sc:${sx.color}"><span>${sx.name}</span><div class="tr-bar"><i style="width:${R.bands[sx.key] / 6 * 100}%"></i></div><b>${R.bands[sx.key].toFixed(1)}</b><small>${sx.key === "reading" ? R.detail.reading + " correct" : sx.key === "listening" ? R.detail.listening + " correct" : sx.key === "writing" ? `${R.detail.build} sentences · ${R.detail.emailWords}+${R.detail.discWords} words` : "repeat + interview"}</small></div>`).join("")}</div>
    </section>
    <div class="grid grid-2" style="margin-top:20px;align-items:start">
      <div class="card"><h3>Work on ${weakest.name} first</h3><p class="muted">${advice[weakest.key]}</p>
        <div class="row"><a class="btn btn-primary" href="#/live">Practise with a teacher ${ic("arrow", "sm arrow")}</a><a class="btn btn-ghost" href="#/toefl">Take another test</a></div></div>
      <div class="card"><h3>Writing feedback</h3>${R.writingFb.length ? `<ul class="wr-fb">${R.writingFb.map(([i, x]) => `<li><span>${i}</span>${esc(x)}</li>`).join("")}</ul>` : `<p class="muted">No writing was submitted.</p>`}</div>
    </div>
    <p class="small muted" style="margin-top:16px">Estimate from an IELTS Pro practice test — not an official ETS score. CEFR, 0–120 and IELTS equivalents are approximate.</p>
  </div>`;
}

/* =========================================================
   ROUTEUR
   ========================================================= */
const ROUTES = {
  "": viewHome, test: viewTest, result: viewResult,
  dashboard: viewDashboard, grammar: viewGrammar, vocab: p => viewVocab(p, "cards"), toolkit: viewToolkit, books: viewBooks, book: viewBook, about: viewAbout, premium: viewPremium, plans: viewPlans, live: viewLive, owner: viewOwner, teach: viewTeach, admin: viewAdmin, adminlogin: viewAdminLogin, messages: viewMessages, rank: viewRank, toefl: viewToefl, "toefl-test": viewToeflTest, "toefl-result": viewToeflResult, teacher: viewTeacher, login: viewLogin, signup: viewSignup, forgot: viewForgot, account: viewAccount,
  reading: viewReading, listening: viewListening, writing: viewWriting, speaking: p => viewSpeaking(p, "2"), progress: viewProgress
};
const NEEDS_LEVEL = ["toolkit", "dashboard", "grammar", "vocab", "reading", "listening", "writing", "speaking", "progress"];

function render() {
  cleanups.forEach(f => { try { f(); } catch { } }); cleanups = [];
  closeModal();
  stopSpeak();
  const [r, p] = location.hash.replace(/^#\/?/, "").split("/");
  // Parcours : compte Google → choix de l'offre → test de niveau → préparation de son niveau
  const needsTest = ["test", "result", "toefl-test", "toefl-result"].includes(r), needsPrep = NEEDS_LEVEL.includes(r) || ["books", "book"].includes(r);
  if (S.ownerTest && !fbUser) fbUser = { uid: "owner-test", displayName: "Owner Test", email: "", photoURL: "" };
  if (["teach", "admin"].includes(r) && !PROFILE) { if (r === "teach") { S.signupAs = "teacher"; toast("Create your teacher account"); location.hash = "#/signup"; } else { location.hash = "#/adminlogin"; } return; }
  if (["messages", "rank"].includes(r) && !PROFILE) { toast("Log in first"); location.hash = "#/login"; return; }
  if (r === "live" && !fbUser) { toast("Create your free account first"); location.hash = "#/signup"; return; }
  if ((needsTest || needsPrep) && !fbUser) { toast("Create your free account first"); location.hash = "#/signup"; return; }
  if (needsTest && planRank() < 1 && !isTeacherAcc()) { toast("Choose a plan to take the test"); location.hash = "#/plans"; return; }
  if (needsPrep && planRank() < 2) { toast("The course is in the IELTS preparation plan"); location.hash = "#/plans"; return; }
  if (NEEDS_LEVEL.includes(r) && !S.level) { toast("Take the placement test first"); location.hash = "#/test"; return; }
  updateTop();
  (ROUTES[r] || viewHome)(p);
  let ob = $("#ownerBanner");
  if (S.ownerTest && !ob) { ob = document.createElement("a"); ob.id = "ownerBanner"; ob.href = "#/owner"; ob.textContent = "TEST MODE · everything unlocked · manage"; document.body.appendChild(ob); }
  if (!S.ownerTest && ob) ob.remove();
  app.classList.remove("page-enter"); void app.offsetWidth; app.classList.add("page-enter");
  if (UI_LANG !== "en") translateNode(document.body); // avant le découpage des titres en mots
  initReveal();
  splitTitles();
  scrollTo(0, 0);
}

// Raccourcis clavier : 1-4 / A-D pour répondre, Entrée pour continuer
document.addEventListener("keydown", e => {
  if (e.target.matches("textarea, input, select") || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toUpperCase();
  let idx = "1234".indexOf(k); if (idx < 0 && k.length === 1) idx = "ABCD".indexOf(k);
  if (idx >= 0 && k.length === 1 && !$(".qgroup", app)) {
    const opts = $$(".option", app);
    if (opts.length && opts[idx] && !opts[idx].disabled) opts[idx].click();
  }
  if (e.key === "Enter" && !(document.activeElement && document.activeElement.tagName === "BUTTON")) {
    const n = $(".next", app) || $("#nextBtn:not(:disabled)", app);
    if (n) { e.preventDefault(); n.click(); }
  }
});

window.addEventListener("hashchange", render);
(() => { const ref = new URLSearchParams(location.search).get("ref"); if (ref && /^R[A-Z0-9]{2,8}$/i.test(ref)) { S.refCode = ref.toUpperCase(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } } })();
if (UI_LANG !== "en") { document.documentElement.lang = UI_LANG; document.documentElement.dir = UI_LANG === "ar" ? "rtl" : "ltr"; document.body.classList.toggle("rtl", UI_LANG === "ar"); }
trObserver.observe(document.body, { childList: true, subtree: true });
refreshMe().then(() => { pollUnread(); checkReminders(); setInterval(checkReminders, 5 * 60000); });
contactFab();
applyTheme();
render();
