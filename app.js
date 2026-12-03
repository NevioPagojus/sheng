/* Shēng – Mandarin Phase 0 trainer. Vanilla JS, offline-first. */
{
const APP_VERSION = '1.0.0';
const SCHEMA = 1;
const KEY = 'sheng.save';
const PASS_LESSON = 0.8, PASS_TEST = 0.85, REVIEW_CAP = 20;
const SRS_INT = [0, 1, 2, 4, 7, 15, 30, 60];

/* ───────── utils ───────── */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const fmtDay = x => `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`;
const today = () => fmtDay(new Date(Date.now() - 4 * 3600e3)); // day starts at 04:00
const parseDay = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const x = parseDay(k); x.setDate(x.getDate() + n); return fmtDay(x); };
const diffDays = (a, b) => Math.round((parseDay(b) - parseDay(a)) / 864e5);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const W = window.WORDS, COURSE = window.COURSE;

/* ───────── pinyin ───────── */
const MARKS = { a:'āáǎà', e:'ēéěè', i:'īíǐì', o:'ōóǒò', u:'ūúǔù', 'ü':'ǖǘǚǜ' };
const split = s => { const m = /^([a-zü:v]+)([1-5])$/.exec(s); return m ? [m[1].replace(/u:|v/g, 'ü'), +m[2]] : [s, 5]; };
const vowelIdx = b => { const r = []; for (let i = 0; i < b.length; i++) if ('aeiouü'.includes(b[i])) r.push(i); return r; };
const markIdx = b => b.includes('a') ? b.indexOf('a') : b.includes('e') ? b.indexOf('e') : b.includes('ou') ? b.indexOf('o') : vowelIdx(b).pop();
const markAt = (b, i, t) => t > 4 || i == null ? b : b.slice(0, i) + MARKS[b[i]][t - 1] + b.slice(i + 1);
const mk = s => { const [b, t] = split(s); return markAt(b, markIdx(b), t); };
const toneOf = s => split(s)[1];
const wordPy = p => p.split(' ').map((s, i) => (i && /^[aoe]/.test(s) ? "'" : '') + mk(s)).join('');
const UNMARK = {}; for (const [v, m] of Object.entries(MARKS)) [...m].forEach((c, i) => UNMARK[c] = [v, i + 1]);
const normInput = raw => {
  let s = raw.trim().toLowerCase().replace(/\s+/g, '').replace(/u:|v/g, 'ü'), t = 0, out = '';
  for (const c of s) { if (UNMARK[c]) { out += UNMARK[c][0]; t = UNMARK[c][1]; } else out += c; }
  if (/[1-5]$/.test(out)) { t = +out.slice(-1); out = out.slice(0, -1); }
  return out + (t || 5);
};
const normAns = s => { const [b, t] = split(s); return b + t; };
const sameSyl = (a, b) => { const x = normAns(a), y = normAns(b); return x === y || x.replace(/([jqxy])ü/, '$1u') === y.replace(/([jqxy])ü/, '$1u'); };

/* ───────── i18n ───────── */
const STR = {
  de: { learn:'Lernen', review:'Wiederholen', stats:'Statistik', settings:'Einstellungen', today:'Heute', due:'fällig', newL:'Neue Lektionen',
    cont:'Weiter', start:'Starten', next:'Weiter', done:'Fertig', again:'Nochmal', back:'Zurück', close:'Schließen', cancel:'Abbrechen',
    g_limit:'Tageslimit erreicht – morgen geht es weiter.', g_review:'Erst die Wiederholung machen.', g_tomorrow:'Test ab morgen – erst eine Nacht drüber schlafen.',
    g_prev:'Erst das Vorherige abschließen.', locked:'Gesperrt', test:'Kapiteltest', practice:'Üben', allDone:'Alles für heute erledigt. 好！',
    reviewNone:'Nichts fällig. Komm morgen wieder.', reviewN:n => `${n} fällig`, revStart:'Wiederholung starten',
    q:'Frage', which:'Welche Silbe hörst du?', whichTone:'Welcher Ton?', typeIt:'Tippe, was du hörst (z. B. ma3)', check:'Prüfen',
    whereMark:'Wo steht das Tonzeichen?', spoken:'Wie wird es gesprochen?', pattern:'Welches Tonmuster?', meaning:'Was bedeutet das?', spell:'Wie schreibt man das?',
    correct:'Richtig', wrong:'Falsch', answer:'Lösung', written:'geschrieben', said:'gesprochen',
    passed:'Bestanden', failed:'Noch nicht ganz', need:p => `Zum Bestehen brauchst du ${p} %.`, score:'Ergebnis',
    lessonDone:'Lektion abgeschlossen. Die Inhalte kommen ab morgen in die Wiederholung.', testDone:'Kapitel geschafft – das nächste ist frei.',
    retry:'Wiederholen', leave:'Lektion abbrechen?', leaveBody:'Dein Fortschritt in dieser Lektion geht verloren.', leaveOk:'Abbrechen',
    listen:'Anhören', rec:'Aufnehmen', you:'Du', both:'Vergleich', micErr:'Kein Mikrofonzugriff. Erlaube ihn in den Browser-Einstellungen.',
    recHint:'Hör dir das Vorbild an, nimm dich auf, vergleiche. Aufnahmen bleiben nur in deinem Browser.',
    minutes:'Minuten', streak:'Tage in Folge', accuracy:'Trefferquote', total:'Gesamt', last14:'Letzte 14 Tage', activity:'Aktivität',
    progress:'Fortschritt', lessons:'Lektionen', items:'Gelernt', learning:'Lernend', young:'Jung', mature:'Gefestigt', upcoming:'Fällig in den nächsten 7 Tagen',
    lang:'Sprache', theme:'Design', sys:'System', light:'Hell', dark:'Dunkel', perDay:'Neue Lektionen pro Tag', perDayHint:'Weniger ist mehr: Wiederholung braucht Schlaf dazwischen.',
    both:'Bedeutung in beiden Sprachen', backup:'Sicherung', exp:'Exportieren', imp:'Importieren', copy:'Als Text kopieren', lastExp:'Letzter Export',
    never:'nie', impOk:'Import erfolgreich.', impBad:'Datei nicht lesbar.', impQ:'Spielstand ersetzen?', impBody:(n, d) => `${n} Lektionen, exportiert am ${d}. Dein aktueller Stand wird überschrieben.`,
    replace:'Ersetzen', reset:'Alles zurücksetzen', resetQ:'Wirklich alles löschen?', resetBody:'Fortschritt, Statistik und Einstellungen werden gelöscht. Exportiere vorher eine Sicherung.',
    del:'Löschen', backupNag:'Letzte Sicherung ist über 2 Wochen her.', update:'Update verfügbar', reload:'Neu laden', version:'Version', credits:'Audio',
    soon:'Bald', loading:'Audio wird geladen…', offlineReady:'Offline bereit', copied:'Kopiert', storageWarn:'Speichern nicht möglich – Browser-Speicher blockiert.',
    chapter:'Kapitel', newBadge:'neu', pinyin:'Pinyin' },
  en: { learn:'Learn', review:'Review', stats:'Stats', settings:'Settings', today:'Today', due:'due', newL:'New lessons',
    cont:'Continue', start:'Start', next:'Next', done:'Done', again:'Again', back:'Back', close:'Close', cancel:'Cancel',
    g_limit:'Daily limit reached – continue tomorrow.', g_review:'Do your review first.', g_tomorrow:'Test unlocks tomorrow – sleep on it first.',
    g_prev:'Finish the previous step first.', locked:'Locked', test:'Chapter test', practice:'Practice', allDone:'All done for today. 好!',
    reviewNone:'Nothing due. Come back tomorrow.', reviewN:n => `${n} due`, revStart:'Start review',
    q:'Question', which:'Which syllable do you hear?', whichTone:'Which tone?', typeIt:'Type what you hear (e.g. ma3)', check:'Check',
    whereMark:'Where does the tone mark go?', spoken:'How is it spoken?', pattern:'Which tone pattern?', meaning:'What does it mean?', spell:'How is it spelled?',
    correct:'Correct', wrong:'Wrong', answer:'Answer', written:'written', said:'spoken',
    passed:'Passed', failed:'Not quite yet', need:p => `You need ${p}% to pass.`, score:'Score',
    lessonDone:'Lesson complete. Its items enter your review from tomorrow.', testDone:'Chapter cleared – the next one is unlocked.',
    retry:'Retry', leave:'Leave lesson?', leaveBody:'Your progress in this lesson will be lost.', leaveOk:'Leave',
    listen:'Listen', rec:'Record', you:'You', both:'Compare', micErr:'No microphone access. Allow it in your browser settings.',
    recHint:'Listen to the model, record yourself, compare. Recordings stay in your browser only.',
    minutes:'minutes', streak:'day streak', accuracy:'accuracy', total:'total', last14:'Last 14 days', activity:'Activity',
    progress:'Progress', lessons:'Lessons', items:'Learned', learning:'Learning', young:'Young', mature:'Mature', upcoming:'Due in the next 7 days',
    lang:'Language', theme:'Theme', sys:'System', light:'Light', dark:'Dark', perDay:'New lessons per day', perDayHint:'Less is more: memory needs sleep in between.',
    both:'Show meaning in both languages', backup:'Backup', exp:'Export', imp:'Import', copy:'Copy as text', lastExp:'Last export',
    never:'never', impOk:'Import successful.', impBad:'Could not read file.', impQ:'Replace your progress?', impBody:(n, d) => `${n} lessons, exported on ${d}. Your current progress will be overwritten.`,
    replace:'Replace', reset:'Reset everything', resetQ:'Really delete everything?', resetBody:'Progress, stats and settings will be deleted. Export a backup first.',
    del:'Delete', backupNag:'Your last backup is over 2 weeks old.', update:'Update available', reload:'Reload', version:'Version', credits:'Audio',
    soon:'Soon', loading:'Loading audio…', offlineReady:'Ready offline', copied:'Copied', storageWarn:'Cannot save – browser storage is blocked.',
    chapter:'Chapter', newBadge:'new', pinyin:'Pinyin' },
};
const t = k => STR[S.settings.lang][k] ?? STR.en[k] ?? k;
const L = o => o ? (o[S.settings.lang] ?? o.en) : '';

/* ───────── save ───────── */
const defaults = () => ({ schema: SCHEMA, created: Date.now(),
  settings: { lang: (navigator.language || '').startsWith('de') ? 'de' : 'en', theme: 'system', perDay: 2, both: true },
  lessons: {}, tests: {}, srs: {}, days: {}, meta: { lastExport: null } });
const MIGRATIONS = {
  // 1: s => { /* transform schema 1 → 2 */ s.schema = 2; return s; },
};
const deepFill = (o, d) => { for (const k in d) { if (o[k] === undefined) o[k] = d[k]; else if (d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]) && typeof o[k] === 'object') deepFill(o[k], d[k]); } return o; };
const migrate = s => { if (!s || typeof s !== 'object' || typeof s.schema !== 'number') throw new Error('bad save');
  if (s.schema > SCHEMA) throw new Error('newer save'); while (s.schema < SCHEMA) s = MIGRATIONS[s.schema](s); return deepFill(s, defaults()); };
let storageOk = true;
const load = () => { for (const k of [KEY, KEY + '.bak']) { try { const r = localStorage.getItem(k); if (r) return migrate(JSON.parse(r)); } catch (e) { if (e.name === 'SecurityError') storageOk = false; } } return defaults(); };
let S = load(), saveT = 0;
const save = () => { clearTimeout(saveT); saveT = setTimeout(saveNow, 250); };
const saveNow = () => { try { const j = JSON.stringify(S); localStorage.setItem(KEY, j);
  const bd = localStorage.getItem(KEY + '.bakday'); if (bd !== today()) { localStorage.setItem(KEY + '.bak', j); localStorage.setItem(KEY + '.bakday', today()); } storageOk = true; } catch { storageOk = false; } };
const day = (k = today()) => S.days[k] ??= { sec: 0, ans: 0, ok: 0, les: 0, rev: 0, revS: 0 };
try { navigator.storage?.persist?.(); } catch {}

/* ───────── course helpers ───────── */
const PH0 = COURSE.phases.filter(p => !p.soon);
const SEQ = []; // ordered steps: lessons and tests
for (const ph of PH0) for (const c of ph.chapters) { c.lessons.forEach((l, i) => SEQ.push({ type: 'lesson', id: l.id, l, c, n: i + 1 })); SEQ.push({ type: 'test', id: 'T' + c.id, c }); }
const chNum = c => PH0.flatMap(p => p.chapters).indexOf(c) + 1;
const isDone = st => st.type === 'lesson' ? !!S.lessons[st.id]?.done : !!S.tests[st.c.id]?.passed;
const dueItems = (k = today()) => Object.entries(S.srs).filter(([, v]) => v.due <= k).map(([id]) => id);
const newToday = () => day().les;
const reviewGate = () => dueItems().length > 0 && !day().revS;
function gate(st) {
  if (isDone(st)) return 'done';
  const i = SEQ.indexOf(st); if (i > 0 && !isDone(SEQ[i - 1])) return 'locked';
  if (reviewGate()) return 'review';
  if (st.type === 'lesson' && newToday() >= S.settings.perDay) return 'limit';
  if (st.type === 'test') { const last = S.lessons[st.c.lessons.at(-1).id]?.done; if (last && last >= today()) return 'tomorrow'; }
  return 'open';
}
const nextStep = () => SEQ.find(s => !isDone(s));

/* ───────── audio ───────── */
const A = { ctx: null, idx: null, buf: null, cache: new Map(), cur: [], ready: null, prog: 0 };
A.ready = (async () => {
  try {
    A.idx = await (await fetch('audio/pack.json')).json();
    const r = await fetch('audio/pack.bin'); const len = +r.headers.get('content-length') || 7.6e6;
    if (r.body && r.body.getReader) { const rd = r.body.getReader(), parts = []; let got = 0;
      for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; A.prog = Math.min(1, got / len); paintLoad(); }
      const u = new Uint8Array(got); let o = 0; for (const p of parts) { u.set(p, o); o += p.length; } A.buf = u.buffer;
    } else A.buf = await r.arrayBuffer();
    A.prog = 1; paintLoad(); return true;
  } catch (e) { console.warn('audio load failed', e); A.prog = -1; paintLoad(); return false; }
})();
function paintLoad() { const el = $('#load'); if (!el) return; if (A.prog >= 1 || A.prog < 0) el.hidden = true; else { el.hidden = false; el.querySelector('i').style.width = (A.prog * 100) + '%'; } }
const ctx = () => { if (!A.ctx) { const C = window.AudioContext || window.webkitAudioContext; A.ctx = new C(); } if (A.ctx.state !== 'running') A.ctx.resume().catch(() => {}); return A.ctx; };
const has = k => !!A.idx?.[k];
async function decode(k) {
  if (A.cache.has(k)) return A.cache.get(k);
  await A.ready; const e = A.idx?.[k]; if (!e) return null;
  const p = new Promise((res, rej) => ctx().decodeAudioData(A.buf.slice(e[0], e[0] + e[1]), res, rej)).catch(() => null);
  A.cache.set(k, p); return p;
}
const wordKeys = h => { if (A.idx?.['w:' + h]) return ['w:' + h]; const w = W[h]; return (w.aud || w.say || w.p).split(' ').map(s => 's:' + s); };
const keysOf = ref => ref.startsWith('w:') ? wordKeys(ref.slice(2)) : [ref];
function stopAudio() { for (const s of A.cur) try { s.stop(); } catch {} A.cur = []; }
async function play(refs, onStart) {
  const c = ctx(); stopAudio(); const keys = (Array.isArray(refs) ? refs : [refs]).flatMap(keysOf);
  const bufs = (await Promise.all(keys.map(decode))).filter(Boolean);
  if (!bufs.length) { tts(refs); return 0; }
  let at = c.currentTime + 0.02; const t0 = at;
  for (const b of bufs) { const s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(at); A.cur.push(s); at += b.duration + 0.04; }
  onStart?.(at - t0); return at - t0;
}
function tts(refs) { // last-resort fallback for words only
  const r = (Array.isArray(refs) ? refs : [refs]).find(x => x.startsWith('w:')); if (!r || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(r.slice(2)); u.lang = 'zh-CN'; u.rate = .8; speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const prewarm = refs => { if (A.ctx) refs.flatMap(keysOf).forEach(decode); };

/* ───────── recorder ───────── */
const REC = { map: new Map(), mr: null, key: null, timer: 0 };
async function recToggle(key, rerender) {
  if (REC.mr) { REC.mr.stop(); return; }
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true } }); }
  catch { toast(t('micErr')); return; }
  stopAudio(); const chunks = []; const mr = new MediaRecorder(stream); REC.mr = mr; REC.key = key;
  mr.ondataavailable = e => e.data.size && chunks.push(e.data);
  mr.onstop = async () => { clearTimeout(REC.timer); stream.getTracks().forEach(x => x.stop()); REC.mr = null; REC.key = null;
    const blob = new Blob(chunks, { type: mr.mimeType }); let buf = null;
    try { buf = await ctx().decodeAudioData(await blob.arrayBuffer()); } catch { buf = null; }
    REC.map.set(key, { blob, buf }); rerender(); };
  mr.start(); REC.timer = setTimeout(() => mr.state === 'recording' && mr.stop(), 4000); rerender();
}
async function playRec(key) {
  const r = REC.map.get(key); if (!r) return 0;
  if (r.buf) { const c = ctx(); stopAudio(); const s = c.createBufferSource(); s.buffer = r.buf; s.connect(c.destination); s.start(); A.cur.push(s); return r.buf.duration; }
  const a = new Audio(URL.createObjectURL(r.blob)); a.play(); return 2;
}

/* ───────── icons ───────── */
const ic = (p, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  play: s => `<svg width="${s||20}" height="${s||20}" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor"/></svg>`,
  mic: s => ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', s),
  stop: s => `<svg width="${s||20}" height="${s||20}" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>`,
  check: s => ic('<path d="M5 12.5l4.5 4.5L19 7.5"/>', s), lock: s => ic('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', s),
  x: s => ic('<path d="M6 6l12 12M18 6L6 18"/>', s), chev: s => ic('<path d="M9 6l6 6-6 6"/>', s),
  learn: s => ic('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>', s),
  rev: s => ic('<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5"/>', s),
  chart: s => ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', s), gear: s => ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>', s),
  flag: s => ic('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', s), dl: s => ic('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', s), ul: s => ic('<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>', s),
  user: s => ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', s), cmp: s => ic('<path d="M7 4v16M17 4v16M3 8l4-4 4 4M13 16l4 4 4-4"/>', s),
};

/* tone contour paths on a 200×120 box: level L (1..5) → y = 110 − (L−1)·25 */
const CONTOUR = { 1: 'M20 14 L180 14', 2: 'M20 60 Q120 56 180 12', 3: 'M20 84 Q85 132 180 36', 4: 'M20 12 Q100 30 180 108', 5: 'M90 70 L110 70' };
const miniTone = (tn, w = 34) => `<svg class="mini t${tn}" width="${w}" height="${w * .6}" viewBox="0 0 200 120" aria-hidden="true"><path d="${CONTOUR[tn]}" fill="none" stroke="currentColor" stroke-width="${tn == 5 ? 22 : 16}" stroke-linecap="round"/></svg>`;

/* ───────── rendering bits ───────── */
const syl = (s, extra = '') => `<button class="chip t${toneOf(s)} ${extra}" data-s="${esc(s)}">${esc(mk(s))}</button>`;
const pyColor = p => p.split(' ').map((s, i) => `<span class="t${toneOf(s)}">${(i && /^[aoe]/.test(s) ? "'" : '') + esc(mk(s))}</span>`).join('');
const meaning = h => { const w = W[h], o = S.settings.lang === 'de' ? 'en' : 'de'; return `${esc(w[S.settings.lang])}${S.settings.both ? ` <span class="muted">· ${esc(w[o])}</span>` : ''}`; };
const wchip = h => `<button class="chip w" data-w="${esc(h)}"><span class="hz">${esc(h)}</span> ${pyColor(W[h].p)}</button>`;
const rich = s => s.split('\n').map(p => '<p>' + esc(p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\{s:(\w+)\}/g, (_, x) => syl(x)).replace(/\{w:([^}]+)\}/g, (_, x) => wchip(x)) + '</p>').join('');

/* ───────── questions ───────── */
function cycle(items, n) { const out = []; let pool = []; while (out.length < n) { if (!pool.length) pool = shuffle(items); let x = pool.pop(); if (out.length && pool.length && JSON.stringify(x) === JSON.stringify(out.at(-1))) { pool.unshift(x); x = pool.pop(); } out.push(x); } return out; }
const tonesOfWord = h => (W[h].say || W[h].p).split(' ').map(toneOf);
const patLabel = ts => ts.map(x => `<span class="t${x}">${x == 5 ? '·' : x}</span>`).join('<i>–</i>');
function makeQ(kind, item, spec = {}, pool = []) {
  switch (kind) {
    case 'tone': { const ts = spec.tones || [1, 2, 3, 4];
      return { kind, title: t('whichTone'), audio: ['s:' + item], item: 's:' + item, answer: toneOf(item),
        opts: ts.map(x => ({ v: x, h: `${miniTone(x)}<span>${x}</span>` })), reveal: syl(item, 'big') }; }
    case 'choose': { const tg = pick(item);
      return { kind, title: t('which'), audio: ['s:' + tg], item: 's:' + tg, answer: tg,
        opts: shuffle(item).map(x => ({ v: x, h: `<span class="py t${toneOf(x)}">${esc(mk(x))}</span>` })), reveal: syl(tg, 'big') }; }
    case 'dictate': return { kind, title: t('typeIt'), audio: ['s:' + item], item: 's:' + item, answer: item, input: true, reveal: syl(item, 'big') };
    case 'mark': { const [b, tn] = split(item), vi = vowelIdx(b), ci = markIdx(b);
      const o = [...new Set([ci, ...vi])].slice(0, 3).map(i => markAt(b, i, tn));
      return { kind, title: t('whereMark'), prompt: `<div class="big mono">${esc(b)} <span class="t${tn}">${tn}</span></div>`, item: 's:' + item, answer: markAt(b, ci, tn), after: ['s:' + item],
        opts: shuffle(o).map(x => ({ v: x, h: `<span class="py">${esc(x)}</span>` })), reveal: syl(item, 'big') }; }
    case 'mc': return { kind, title: t('spell'), prompt: `<div class="big mono">${esc(item.q)}</div>`, item: null, answer: item.a,
        opts: shuffle(item.o).map(x => ({ v: x, h: `<span class="py">${esc(x)}</span>` })) };
    case 'sandhi': { const w = W[item], say = (w.say || w.p).split(' '), [b0] = split(say[0]);
      const vars = [1, 2, 3, 4].map(x => [b0 + x, ...say.slice(1)].join(' ')); const right = say.join(' ');
      const o = shuffle([right, ...shuffle(vars.filter(v => v !== right)).slice(0, 2)]);
      return { kind, title: t('spoken'), prompt: `<div class="hz big">${esc(item)}</div><div class="sub">${t('written')}: ${pyColor(w.p)}</div>`, item: 'w:' + item, answer: right, after: ['w:' + item],
        opts: o.map(v => ({ v, h: `<span class="py">${pyColor(v)}</span>` })), reveal: wreveal(item, true) }; }
    case 'pattern': { const ts = tonesOfWord(item), right = ts.join('-'), set = new Set([right]);
      let guard = 0; while (set.size < 4 && guard++ < 50) { const v = ts.slice(), i = Math.random() * v.length | 0; v[i] = pick([1, 2, 3, 4, ...(i ? [5] : [])]); set.add(v.join('-')); }
      return { kind, title: t('pattern'), audio: ['w:' + item], item: 'w:' + item, answer: right,
        opts: shuffle([...set]).map(v => ({ v, h: `<span class="pat">${patLabel(v.split('-').map(Number))}</span>` })), reveal: wreveal(item) }; }
    case 'meaning': { const others = shuffle((pool.length >= 4 ? pool : Object.keys(W)).filter(h => h !== item && W[h][S.settings.lang] !== W[item][S.settings.lang])).slice(0, 3);
      return { kind, title: t('meaning'), audio: ['w:' + item], item: 'w:' + item, answer: item,
        opts: shuffle([item, ...others]).map(h => ({ v: h, h: `<span>${esc(W[h][S.settings.lang])}</span>` })), reveal: wreveal(item) }; }
  }
}
const wreveal = (h, sandhi) => { const w = W[h]; return `<button class="wreveal" data-w="${esc(h)}"><span class="hz">${esc(h)}</span><span>${pyColor(w.p)}${sandhi && w.say ? ` <span class="muted">→ ${pyColor(w.say)}</span>` : ''}</span><span class="m">${meaning(h)}</span></button>`; };
const genDrill = (spec) => cycle(spec.items, spec.n || 10).map(it => makeQ(spec.kind, it, spec, spec.items));
function reviewQ(id) {
  if (id.startsWith('s:')) { const s = id.slice(2); return Math.random() < .65 ? makeQ('tone', s) : makeQ('dictate', s); }
  const h = id.slice(2), learned = Object.keys(S.srs).filter(x => x.startsWith('w:')).map(x => x.slice(2));
  return (W[h].p.includes(' ') && Math.random() < .4) ? makeQ('pattern', h) : makeQ('meaning', h, {}, learned.length >= 4 ? learned : Object.keys(W));
}

/* ───────── SRS ───────── */
const srsAdd = ids => ids.forEach(id => { if (!S.srs[id]) S.srs[id] = { b: 1, due: addDays(today(), 1), n: 0, ok: 0 }; });
function srsAnswer(id, ok) { const r = S.srs[id]; if (!r) return; r.n++; if (ok) { r.ok++; r.b = Math.min(r.b + 1, SRS_INT.length - 1); } else r.b = 1; r.due = addDays(today(), SRS_INT[r.b]); }

/* ───────── app shell ───────── */
const root = document.documentElement, view = $('#view'), nav = $('#nav');
function applyTheme() { const th = S.settings.theme === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : S.settings.theme;
  root.dataset.theme = th; root.lang = S.settings.lang === 'de' ? 'de' : 'en'; $('meta[name=theme-color]').content = th === 'dark' ? '#0d0d0f' : '#f6f6f3'; }
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
function toast(msg, action) { const el = document.createElement('div'); el.className = 'toast'; el.innerHTML = `<span>${esc(msg)}</span>${action ? `<button class="btn sm">${esc(action.label)}</button>` : ''}`;
  if (action) el.querySelector('button').onclick = () => { action.fn(); el.remove(); };
  $('#toasts').append(el); setTimeout(() => el.classList.add('in'), 10); if (!action) setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.remove(), 300); }, 2600); }
function modal({ title, body, actions }) { const bg = document.createElement('div'); bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><h3>${esc(title)}</h3><p>${esc(body)}</p><div class="acts">${actions.map((a, i) => `<button class="btn ${a.kind || ''}" data-i="${i}">${esc(a.label)}</button>`).join('')}</div></div>`;
  bg.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { bg.remove(); actions[+b.dataset.i].fn?.(); } else if (e.target === bg) bg.remove(); };
  document.body.append(bg); bg.querySelector('.btn:last-child').focus(); }

let session = null; // active lesson/test/review runner
function route() {
  const h = location.hash.slice(1) || 'home'; stopAudio();
  if (session && !h.startsWith('run')) session = null;
  const [r, arg] = h.split('-');
  nav.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.r === r));
  document.body.classList.toggle('running', r === 'run');
  if (r === 'run' && !session) { location.replace('#home'); return; }
  ({ home: vHome, review: vReview, stats: vStats, settings: vSettings, run: vRun }[r] || vHome)(arg);
  if (r !== 'run') window.scrollTo(0, 0);
}
function paintNav() { nav.innerHTML = [['home', I.learn(), t('learn')], ['review', I.rev(), t('review')], ['stats', I.chart(), t('stats')], ['settings', I.gear(), t('settings')]]
  .map(([r, i, l]) => `<a href="#${r}" data-r="${r}">${i}<span>${esc(l)}</span>${r === 'review' && dueItems().length ? `<b class="dot">${dueItems().length}</b>` : ''}</a>`).join(''); }

/* ───────── views ───────── */
const GATE_MSG = { review: 'g_review', limit: 'g_limit', tomorrow: 'g_tomorrow', locked: 'g_prev' };
const stepTitle = st => st.type === 'lesson' ? `${chNum(st.c)}.${st.n} · ${esc(L(st.l.title))}` : `${t('test')} · ${esc(L(st.c.title))}`;
function vHome() {
  paintNav(); const nx = nextStep(), g = nx ? gate(nx) : null, due = dueItems().length, d = day();
  const nag = Object.keys(S.lessons).length && diffDays(S.meta.lastExport || fmtDay(new Date(S.created)), today()) > 14;
  let todayCard;
  const rev = due ? `<div class="trow"><div><b>${t('review')}</b><span class="muted">${t('reviewN')(due)}</span></div><a class="btn ${d.revS ? '' : 'primary'}" href="#review">${t('start')}</a></div>` : '';
  if (!nx) todayCard = rev || `<p class="lead">${t('allDone')}</p>`;
  else {
    const nxt = `<div class="trow"><div><b>${stepTitle(nx)}</b><span class="muted">${g === 'open' ? (nx.type === 'lesson' ? `${t('newL')}: ${d.les}/${S.settings.perDay}` : t('test')) : esc(t(GATE_MSG[g]))}</span></div>
      <button class="btn ${g === 'open' ? 'primary' : ''}" data-go="${nx.id}" ${g === 'open' ? '' : 'disabled'}>${g === 'open' ? t('start') : I.lock(18)}</button></div>`;
    todayCard = (g === 'review' ? rev + nxt : nxt + rev);
  }
  const chapters = PH0.map(ph => `<section class="phase"><h2>${esc(L(ph.title))}</h2><p class="muted">${esc(L(ph.desc))}</p>${ph.chapters.map(c => {
    const steps = SEQ.filter(s => s.c === c), dn = steps.filter(isDone).length;
    return `<details class="chap" ${steps.some(s => s === nx) ? 'open' : ''}><summary><span class="cn">${chNum(c)}</span><span class="ct">${esc(L(c.title))}</span><span class="cp">${dn}/${steps.length}</span>${I.chev(16)}</summary>
      <div class="meter"><i style="width:${dn / steps.length * 100}%"></i></div>
      <ul>${steps.map(s => { const st = gate(s), best = s.type === 'lesson' ? S.lessons[s.id]?.best : S.tests[s.c.id]?.best;
        const icon = st === 'done' ? I.check(16) : st === 'open' ? I.play(14) : s.type === 'test' ? I.flag(16) : I.lock(16);
        return `<li><button class="lrow ${st}" data-go="${s.id}" ${st === 'done' || st === 'open' ? '' : 'disabled'}><span class="st">${icon}</span><span class="lt">${s.type === 'lesson' ? `<span class="muted">${chNum(c)}.${s.n}</span> ` : ''}${esc(s.type === 'lesson' ? L(s.l.title) : t('test'))}</span>${best != null ? `<span class="best">${Math.round(best * 100)}%</span>` : ''}</button></li>`; }).join('')}</ul></details>`; }).join('')}</section>`).join('');
  const soon = COURSE.phases.filter(p => p.soon).map(p => `<section class="phase soon"><h2>${esc(L(p.title))} <span class="tag">${t('soon')}</span></h2><p class="muted">${esc(L(p.desc))}</p></section>`).join('');
  view.innerHTML = `<header class="top"><div><h1>Shēng <span class="hz">声</span></h1><p class="muted">${esc(L(PH0[0].title))}</p></div><div class="pill">${Math.round(d.sec / 60)} min</div></header>
    ${storageOk ? '' : `<div class="warn">${t('storageWarn')}</div>`}
    ${nag ? `<a class="warn" href="#settings">${t('backupNag')}</a>` : ''}
    <section class="card today"><h3>${t('today')}</h3>${todayCard}</section>${chapters}${soon}`;
}
view.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g && !g.disabled) startStep(g.dataset.go); });
function startStep(id) {
  const st = SEQ.find(s => s.id === id); if (!st) return; const g = gate(st);
  if (g !== 'open' && g !== 'done') { toast(t(GATE_MSG[g])); return; }
  ctx();
  if (st.type === 'lesson') session = { type: 'lesson', st, practice: g === 'done', steps: st.l.blocks, i: 0, res: [] };
  else session = { type: 'test', st, practice: g === 'done', steps: st.c.test.map(d => ({ t: 'drill', ...d })), i: 0, res: [] };
  location.hash = 'run';
}
function vReview() {
  paintNav(); const due = dueItems(), d = day(), fc = [];
  for (let i = 1; i <= 7; i++) { const k = addDays(today(), i); fc.push([k, Object.values(S.srs).filter(v => v.due === k).length]); }
  const mx = Math.max(1, ...fc.map(x => x[1]));
  view.innerHTML = `<header class="top"><div><h1>${t('review')}</h1><p class="muted">${due.length ? t('reviewN')(due.length) : t('reviewNone')}</p></div></header>
    <section class="card center"><div class="bignum">${due.length}</div><p class="muted">${t('due')}</p>
      <button class="btn primary wide" id="revgo" ${due.length ? '' : 'disabled'}>${t('revStart')}</button></section>
    <section class="card"><h3>${t('upcoming')}</h3><div class="bars sm">${fc.map(([k, n]) => `<div class="bar"><i style="height:${n / mx * 100}%"></i><b>${n || ''}</b><span>${dow(k)}</span></div>`).join('')}</div></section>`;
  $('#revgo')?.addEventListener('click', () => { ctx(); const q = shuffle(due).slice(0, REVIEW_CAP);
    session = { type: 'review', steps: [{ t: 'review', qs: q.map(reviewQ) }], i: 0, res: [] }; location.hash = 'run'; });
}
const dow = k => parseDay(k).toLocaleDateString(S.settings.lang, { weekday: 'short' }).slice(0, 2);
function streak() { let n = 0, k = today(); if (!(S.days[k]?.sec >= 60 || S.days[k]?.ans)) k = addDays(k, -1);
  while (S.days[k] && (S.days[k].sec >= 60 || S.days[k].ans)) { n++; k = addDays(k, -1); } return n; }
function vStats() {
  paintNav(); const tk = today(), last14 = [], tot = Object.values(S.days).reduce((a, d) => (a.sec += d.sec, a.ans += d.ans, a.ok += d.ok, a), { sec: 0, ans: 0, ok: 0 });
  for (let i = 13; i >= 0; i--) { const k = addDays(tk, -i); last14.push([k, Math.round((S.days[k]?.sec || 0) / 60)]); }
  let a7 = { ans: 0, ok: 0 }; for (let i = 0; i < 7; i++) { const d = S.days[addDays(tk, -i)]; if (d) { a7.ans += d.ans; a7.ok += d.ok; } }
  const mx = Math.max(5, ...last14.map(x => x[1]));
  const start = addDays(tk, -(7 * 16 - 1) - ((parseDay(tk).getDay() + 6) % 7) + 6); const cells = [];
  for (let i = 0; i < 7 * 16; i++) { const k = addDays(start, i); const m = (S.days[k]?.sec || 0) / 60; cells.push(`<i class="l${k > tk ? 'x' : m === 0 ? 0 : m < 5 ? 1 : m < 15 ? 2 : m < 30 ? 3 : 4}" title="${k}: ${Math.round(m)} min"></i>`); }
  const srs = Object.values(S.srs), lv = [srs.filter(r => r.b <= 2).length, srs.filter(r => r.b > 2 && r.b <= 4).length, srs.filter(r => r.b > 4).length];
  const nl = SEQ.filter(s => s.type === 'lesson'), dl = nl.filter(isDone).length;
  view.innerHTML = `<header class="top"><div><h1>${t('stats')}</h1></div></header>
    <section class="kpis"><div class="kpi"><b>${Math.round((S.days[tk]?.sec || 0) / 60)}</b><span>${t('minutes')} · ${t('today').toLowerCase()}</span></div>
      <div class="kpi"><b>${streak()}</b><span>${t('streak')}</span></div>
      <div class="kpi"><b>${a7.ans ? Math.round(a7.ok / a7.ans * 100) + '%' : '–'}</b><span>${t('accuracy')} · 7d</span></div>
      <div class="kpi"><b>${(tot.sec / 3600).toFixed(1)} h</b><span>${t('total')}</span></div></section>
    <section class="card"><h3>${t('last14')} <span class="muted">(${t('minutes')})</span></h3><div class="bars">${last14.map(([k, m]) => `<div class="bar ${k === tk ? 'now' : ''}"><i style="height:${m / mx * 100}%"></i><b>${m || ''}</b><span>${dow(k)}</span></div>`).join('')}</div></section>
    <section class="card"><h3>${t('activity')}</h3><div class="heat">${cells.join('')}</div></section>
    <section class="card"><h3>${t('progress')}</h3>
      <div class="prow"><span>${t('lessons')}</span><div class="meter"><i style="width:${dl / nl.length * 100}%"></i></div><b>${dl}/${nl.length}</b></div>
      <div class="prow"><span>${t('items')}</span><div class="stack3">${lv.map((n, i) => `<i class="s${i}" style="flex:${n || 0}"></i>`).join('')}</div><b>${srs.length}</b></div>
      <p class="legend"><span class="s0"></span>${t('learning')} ${lv[0]} <span class="s1"></span>${t('young')} ${lv[1]} <span class="s2"></span>${t('mature')} ${lv[2]}</p></section>`;
}
function vSettings() {
  paintNav(); const s = S.settings;
  const seg = (k, opts) => `<div class="seg" data-k="${k}">${opts.map(([v, l]) => `<button class="${s[k] == v ? 'on' : ''}" data-v="${v}">${esc(l)}</button>`).join('')}</div>`;
  view.innerHTML = `<header class="top"><div><h1>${t('settings')}</h1></div></header>
    <section class="card form"><label>${t('lang')}</label>${seg('lang', [['de', 'Deutsch'], ['en', 'English']])}
      <label>${t('theme')}</label>${seg('theme', [['system', t('sys')], ['light', t('light')], ['dark', t('dark')]])}
      <label>${t('perDay')}</label>${seg('perDay', [[1, '1'], [2, '2'], [3, '3']])}<p class="muted small">${t('perDayHint')}</p>
      <label class="tog"><input type="checkbox" id="both" ${s.both ? 'checked' : ''}><span>${t('both')}</span></label></section>
    <section class="card form"><h3>${t('backup')}</h3><p class="muted small">${t('lastExp')}: ${S.meta.lastExport || t('never')}</p>
      <div class="btns"><button class="btn primary" id="exp">${I.dl(18)} ${t('exp')}</button><button class="btn" id="imp">${I.ul(18)} ${t('imp')}</button><button class="btn ghost" id="cpy">${t('copy')}</button></div>
      <input type="file" id="file" accept="application/json,.json" hidden></section>
    <section class="card form"><button class="btn danger" id="rst">${t('reset')}</button></section>
    <section class="about muted small"><p>Shēng · ${t('version')} ${APP_VERSION} · save schema ${SCHEMA} · <span id="sw">${navigator.serviceWorker?.controller ? t('offlineReady') : ''}</span></p>
      <p>${t('credits')}: <a href="https://github.com/hugolpz/audio-cmn">audio-cmn</a> – syllables by Chen Wang, words by Yue Tan (Shtooka), CC BY-SA. Processed (trimmed, normalized).</p></section>`;
  view.querySelectorAll('.seg').forEach(g => g.onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = g.dataset.k; S.settings[k] = k === 'perDay' ? +b.dataset.v : b.dataset.v; save(); applyTheme(); vSettings(); });
  $('#both').onchange = e => { S.settings.both = e.target.checked; save(); };
  $('#exp').onclick = exportSave; $('#imp').onclick = () => $('#file').click(); $('#file').onchange = e => importFile(e.target.files[0]);
  $('#cpy').onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(wrapSave())); toast(t('copied')); } catch { toast('✗'); } };
  $('#rst').onclick = () => modal({ title: t('resetQ'), body: t('resetBody'), actions: [{ label: t('cancel') }, { label: t('del'), kind: 'danger', fn: () => { S = defaults(); saveNow(); applyTheme(); location.hash = 'home'; route(); } }] });
}
const wrapSave = () => ({ app: 'sheng', schema: SCHEMA, appVersion: APP_VERSION, exported: new Date().toISOString(), data: S });
function exportSave() {
  S.meta.lastExport = today(); saveNow();
  const b = new Blob([JSON.stringify(wrapSave(), null, 1)], { type: 'application/json' }), a = document.createElement('a');
  a.href = URL.createObjectURL(b); a.download = `sheng-backup-${today()}.json`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); vSettings();
}
async function importFile(f) {
  if (!f) return; let data;
  try { const j = JSON.parse(await f.text()); data = migrate(structuredClone(j.data || j)); } catch { toast(t('impBad')); return; }
  modal({ title: t('impQ'), body: t('impBody')(Object.keys(data.lessons).length, (data.meta.lastExport || '?')), actions: [{ label: t('cancel') },
    { label: t('replace'), kind: 'primary', fn: () => { S = data; saveNow(); applyTheme(); toast(t('impOk')); route(); } }] });
}

/* ───────── runner (lesson / test / review) ───────── */
function vRun() {
  const ss = session, blk = ss.steps[ss.i];
  const pct = ss.done ? 100 : (ss.i / ss.steps.length) * 100 + (blk?.qs ? (blk.qi || 0) / blk.qs.length / ss.steps.length * 100 : 0);
  const title = ss.type === 'review' ? t('review') : stepTitle(ss.st);
  view.innerHTML = `<div class="runbar"><button class="icon" id="quit" aria-label="${t('close')}">${I.x(22)}</button><div class="meter"><i style="width:${pct}%"></i></div><span class="muted small">${ss.practice ? t('practice') : ''}</span></div>
    <div class="runtitle muted small">${title}</div><div id="stage" class="stage"></div>`;
  $('#quit').onclick = () => (ss.done || (ss.i === 0 && !blk?.qi && !ss.res.length)) ? (session = null, location.hash = ss.type === 'review' ? 'review' : 'home')
    : modal({ title: t('leave'), body: t('leaveBody'), actions: [{ label: t('cancel') }, { label: t('leaveOk'), kind: 'danger', fn: () => { session = null; location.hash = 'home'; } }] });
  const stage = $('#stage');
  if (ss.done) return renderResult(stage);
  if (blk.t === 'drill' || blk.t === 'review') return renderDrill(stage, blk);
  stage.innerHTML = `<div class="block">${renderBlock(blk)}</div><div class="foot"><button class="btn primary wide" id="nx">${t('next')}</button></div>`;
  wireBlock(stage, blk); $('#nx').onclick = advance; $('#nx').focus({ preventScroll: true });
}
function advance() { const ss = session; ss.i++; if (ss.i >= ss.steps.length) finish(); vRun(); window.scrollTo(0, 0); }
function renderBlock(b) {
  switch (b.t) {
    case 'text': return `<div class="prose">${rich(L(b))}</div>`;
    case 'rule': return `<div class="rule"><h4>${esc(L(b.title))}</h4>${rich(L(b))}</div>`;
    case 'grid': return `<div class="sgrid">${b.rows.map(r => `<div class="srow">${r.map(s => syl(s)).join('')}</div>`).join('')}</div><p class="muted small center">${S.settings.lang === 'de' ? 'Tippe zum Anhören' : 'Tap to listen'}</p>`;
    case 'contour': return `<div class="contour"><svg viewBox="0 0 200 120" class="cv">${[1, 2, 3, 4, 5].map(l => `<line x1="12" x2="188" y1="${110 - (l - 1) * 25}" y2="${110 - (l - 1) * 25}" class="gl"/><text x="2" y="${114 - (l - 1) * 25}" class="gt">${l}</text>`).join('')}
        ${[1, 2, 3, 4].map(x => `<path d="${CONTOUR[x]}" class="tc t${x}" data-c="${x}" pathLength="1"/>`).join('')}</svg>
        <div class="srow">${[1, 2, 3, 4].map(x => syl(b.syl + x, 'cbtn')).join('')}</div></div>`;
    case 'words': return `<div class="wcards">${b.items.map(h => `<button class="wcard" data-w="${esc(h)}"><span class="hz">${esc(h)}</span><span class="py">${pyColor(W[h].p)}</span>${b.sandhi && W[h].say ? `<span class="said">${t('said')}: ${pyColor(W[h].say)}</span>` : ''}<span class="m">${meaning(h)}</span></button>`).join('')}</div>`;
    case 'speak': { const its = [...(b.items || []).map(s => 's:' + s), ...(b.words || []).map(h => 'w:' + h)];
      return `<h3 class="bh">${I.mic(18)} ${S.settings.lang === 'de' ? 'Nachsprechen' : 'Shadowing'}</h3><p class="muted small">${t('recHint')}</p><div class="speak">${its.map(id => speakRow(id)).join('')}</div>`; }
  }
  return '';
}
const speakRow = id => { const isW = id.startsWith('w:'), x = id.slice(2), r = REC.map.get(id), on = REC.key === id;
  return `<div class="sp" data-id="${esc(id)}"><span class="lab">${isW ? `<span class="hz">${esc(x)}</span> ${pyColor(W[x].p)}` : `<span class="py t${toneOf(x)}">${esc(mk(x))}</span>`}</span>
    <button class="icon" data-a="model" aria-label="${t('listen')}">${I.play(18)}</button>
    <button class="icon rec ${on ? 'live' : ''}" data-a="rec" aria-label="${t('rec')}">${on ? I.stop(16) : I.mic(18)}</button>
    <button class="icon" data-a="me" ${r ? '' : 'disabled'} aria-label="${t('you')}">${I.user(18)}</button>
    <button class="icon" data-a="cmp" ${r ? '' : 'disabled'} aria-label="${t('both')}">${I.cmp(18)}</button></div>`; };
function wireBlock(stage, b) {
  if (b.t === 'speak') stage.querySelector('.speak').onclick = async e => {
    const btn = e.target.closest('[data-a]'); if (!btn) return; const row = btn.closest('.sp'), id = row.dataset.id;
    const rr = () => { const n = stage.querySelector(`.sp[data-id="${CSS.escape(id)}"]`); if (n) n.outerHTML = speakRow(id); };
    if (btn.dataset.a === 'model') play(id); else if (btn.dataset.a === 'rec') recToggle(id, rr); else if (btn.dataset.a === 'me') playRec(id);
    else { const d = await play(id); setTimeout(() => playRec(id), d * 1000 + 250); }
  };
  if (b.t === 'contour') stage.querySelector('.contour').addEventListener('click', e => {
    const c = e.target.closest('[data-s]'); if (!c) return; const tn = toneOf(c.dataset.s), p = stage.querySelector(`.tc[data-c="${tn}"]`);
    stage.querySelectorAll('.tc').forEach(x => x.classList.remove('on', 'anim'));
    play(c.dataset.s, d => { p.style.setProperty('--d', Math.max(.35, d) + 's'); void p.getBoundingClientRect(); p.classList.add('on', 'anim'); });
  }, true);
}
/* global taps on syllable/word chips */
document.addEventListener('click', e => { const c = e.target.closest('[data-s],[data-w]'); if (!c || c.closest('.contour') || c.closest('.opts')) return; play(c.dataset.s ? 's:' + c.dataset.s : 'w:' + c.dataset.w); });

function renderDrill(stage, blk) {
  if (!blk.qs) blk.qs = genDrill(blk);
  blk.qi ??= 0; blk.ok ??= 0;
  const q = blk.qs[blk.qi];
  stage.innerHTML = `<div class="q"><div class="qhead muted small">${t('q')} ${blk.qi + 1}/${blk.qs.length}</div><h2 class="qt">${esc(q.title)}</h2>
    ${q.prompt || ''}${q.audio ? `<button class="playbig" id="rep" aria-label="${t('listen')}">${I.play(34)}</button>` : ''}
    ${q.input ? `<form class="inp" id="inf"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text" placeholder="ma3"><button class="btn primary">${t('check')}</button></form>`
      : `<div class="opts n${q.opts.length}">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd>${o.h}</button>`).join('')}</div>`}
    <div class="reveal" id="rv"></div></div><div class="foot"><button class="btn primary wide" id="nx" hidden>${t('next')}</button></div>`;
  const rep = $('#rep'); if (rep) { rep.onclick = () => { play(q.audio); rep.classList.remove('pulse'); void rep.offsetWidth; rep.classList.add('pulse'); }; play(q.audio); }
  const nq = blk.qs[blk.qi + 1]; if (nq) prewarm([...(nq.audio || []), ...(nq.after || [])]);
  let answered = false;
  const answer = v => {
    if (answered) return; answered = true;
    const ok = q.input ? sameSyl(normInput(v), q.answer) : v === q.answer;
    const d = day(); d.ans++; if (ok) { d.ok++; blk.ok++; } save();
    session.res.push({ item: q.item, ok });
    if (session.type === 'review' && q.item && !q.retry) { srsAnswer(q.item, ok); d.rev++; if (!ok) blk.qs.push({ ...reviewQ(q.item), retry: true }); }
    if (q.input) { const f = $('#ans'); f.disabled = true; f.classList.add(ok ? 'ok' : 'bad'); $('#inf button').hidden = true; }
    else stage.querySelectorAll('.opt').forEach((b, i) => { b.disabled = true; const o = q.opts[i].v; if (o === q.answer) b.classList.add('ok'); else if (o === v) b.classList.add('bad'); });
    $('#rv').innerHTML = `<div class="verdict ${ok ? 'ok' : 'bad'}">${ok ? I.check(18) + t('correct') : I.x(18) + t('wrong')}</div>${q.reveal || ''}`;
    if (q.after) play(q.after); else if (!ok && q.audio) setTimeout(() => play(q.audio), 350);
    const nx = $('#nx'); nx.hidden = false; nx.onclick = nextQ; nx.focus({ preventScroll: true });
    if (ok && !q.after) blk.auto = setTimeout(nextQ, 900);
  };
  const nextQ = () => { clearTimeout(blk.auto); blk.qi++; if (blk.qi >= blk.qs.length) { session.i++; if (session.i >= session.steps.length) finish(); } vRun(); };
  if (q.input) { $('#inf').onsubmit = e => { e.preventDefault(); const v = $('#ans').value; if (v.trim()) answer(v); }; setTimeout(() => $('#ans')?.focus(), 50); }
  else stage.querySelector('.opts').onclick = e => { const b = e.target.closest('.opt'); if (b) answer(q.opts[+b.dataset.i].v); };
  stage.onkeydown = null; session.key = e => {
    if (e.target.tagName === 'INPUT' && !answered) return;
    if (!q.input && /^[1-4]$/.test(e.key) && q.opts[+e.key - 1] && !answered) answer(q.opts[+e.key - 1].v);
    else if (e.key === ' ' && q.audio) { e.preventDefault(); play(q.audio); }
    else if (e.key === 'Enter' && answered) { e.preventDefault(); nextQ(); }
  };
}
document.addEventListener('keydown', e => { if (session?.key && document.body.classList.contains('running') && !$('.modal-bg')) session.key(e); });

function finish() {
  const ss = session; ss.done = true; const tot = ss.res.length, ok = ss.res.filter(r => r.ok).length; ss.score = tot ? ok / tot : 1;
  const d = day(), k = today();
  if (ss.type === 'review') { d.revS++; }
  else if (ss.type === 'lesson') { const r = S.lessons[ss.st.id] ??= { done: null, best: 0, tries: 0 }; r.tries++; r.best = Math.max(r.best, ss.score);
    ss.passed = ss.score >= PASS_LESSON; if (ss.passed && !r.done) { r.done = k; d.les++; srsAdd(ss.st.l.learn); ss.fresh = true; } }
  else { const r = S.tests[ss.st.c.id] ??= { passed: null, best: 0, tries: 0 }; r.tries++; r.best = Math.max(r.best, ss.score);
    ss.passed = ss.score >= PASS_TEST; if (ss.passed && !r.passed) { r.passed = k; ss.fresh = true; } }
  saveNow();
}
function renderResult(stage) {
  const ss = session, p = Math.round(ss.score * 100), isRev = ss.type === 'review', pass = isRev || ss.passed;
  const need = ss.type === 'test' ? PASS_TEST : PASS_LESSON, R = 52, C = 2 * Math.PI * R;
  const wrong = [...new Set(ss.res.filter(r => !r.ok && r.item).map(r => r.item))];
  stage.innerHTML = `<div class="result"><svg class="ring" viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R}" class="rb"/><circle cx="60" cy="60" r="${R}" class="rf ${pass ? 'ok' : 'bad'}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - ss.score)}"/><text x="60" y="68">${p}%</text></svg>
    <h2>${isRev ? t('done') : pass ? t('passed') : t('failed')}</h2>
    <p class="muted">${isRev ? `${ss.res.filter(r => r.ok).length}/${ss.res.length} ${t('correct').toLowerCase()}` : pass ? (ss.fresh ? (ss.type === 'test' ? t('testDone') : t('lessonDone')) : '') : t('need')(need * 100)}</p>
    ${wrong.length ? `<div class="wrong">${wrong.slice(0, 12).map(id => id.startsWith('s:') ? syl(id.slice(2)) : wchip(id.slice(2))).join('')}</div>` : ''}</div>
    <div class="foot two">${!pass ? `<button class="btn" id="again">${t('retry')}</button>` : ''}<button class="btn primary wide" id="fin">${t('done')}</button></div>`;
  $('#fin').onclick = () => { session = null; location.hash = isRev ? 'review' : 'home'; };
  $('#again')?.addEventListener('click', () => { const st = ss.st; session = null; startStep(st.id); route(); });
  $('#fin').focus({ preventScroll: true });
}

/* ───────── activity timer ───────── */
let lastAct = Date.now();
['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, () => lastAct = Date.now(), { passive: true }));
setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - lastAct < 60e3) { day().sec += 5; save(); const p = $('.top .pill'); if (p) p.textContent = Math.round(day().sec / 60) + ' min'; } }, 5000);
let lastDay = today();
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveNow(); else if (!session) route(); });
setInterval(() => { if (today() !== lastDay) { lastDay = today(); if (!session) route(); } }, 30e3);
addEventListener('pagehide', saveNow);

/* ───────── service worker ───────── */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    const offer = w => toast(t('update'), { label: t('reload'), fn: () => w.postMessage('skip') });
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
    reg.addEventListener('updatefound', () => { const w = reg.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); }); });
    setInterval(() => reg.update().catch(() => {}), 60 * 60e3);
  }).catch(() => {});
  const hadCtrl = !!navigator.serviceWorker.controller; let reloaded = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadCtrl && !reloaded) { reloaded = true; saveNow(); location.reload(); } });
}

/* ───────── boot ───────── */
applyTheme(); addEventListener('hashchange', route); route(); paintLoad();
window.__sheng = { get S() { return S; }, get session() { return session; }, A, SEQ, gate, makeQ, normInput, sameSyl, mk, wordPy, dueItems, addDays, today };
}
