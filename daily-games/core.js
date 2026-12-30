/* Shared by all three designs: the games, reset times, saved state, and the slide-in panel for adding and editing. */
"use strict";
const NY = "America/New_York", UTC = "UTC", TOKYO = "Asia/Tokyo", LA = "America/Los_Angeles", BRAZIL = "America/Sao_Paulo", SWEDEN = "Europe/Stockholm", UTC4 = "Etc/GMT+4"; // GeoRankle's Oceania day ends at 15:00 UTC, which is midnight in Tokyo
const GAMES = [
  { id:"krillion", name:"Krillion", about:"Rarer answers dive deeper", url:"https://krillion.io/", zone:NY, kind:"Rare answers", c:"#0e4f87", f:"#ffffff", icon:"cut" },
  { id:"farflung", name:"Farflung", about:"Rarer countries go further", url:"https://farflung.game/", zone:"local", kind:"Rare answers", c:"#ead7a8", f:"#14201b", icon:"full" },
  { id:"medrare", name:"MedRare", about:"Krillion, but medical", url:"https://medrare.io/", zone:NY, kind:"Rare answers", c:"#0d766e", f:"#ffffff", icon:"cut" },
  { id:"movidle", name:"Movidle", about:"Film poster in five pieces", url:"https://movidle.fun/", zone:NY, kind:"Film and music", c:"#1b1b1f", f:"#ffffff", icon:"full" },
  { id:"poster", name:"Framed Poster", about:"Guess the film by poster", url:"https://framed.wtf/poster", zone:"local", kind:"Film and music", c:"#b91c1c", f:"#ffffff", icon:"full" },
  { id:"bandle", name:"Bandle", about:"Name the song in layers", url:"https://bandle.app/", zone:"local", kind:"Film and music", c:"#1f5c3f", f:"#ffffff", icon:"full" },
  { id:"quordle", name:"Quordle", about:"Four Wordles at once", url:"https://www.merriam-webster.com/games/quordle/", zone:"local", kind:"Words", c:"#ffcc1f", f:"#14201b", icon:"full" },
  { id:"wordle", name:"Wordle", about:"Five letters, six guesses", url:"https://www.nytimes.com/games/wordle/index.html", zone:"local", kind:"Words", c:"#44763f", f:"#ffffff", icon:"cut" },
  { id:"waffle", name:"Waffle", about:"Swap letters to fix the grid", url:"https://wafflegame.net/daily", zone:UTC, kind:"Words", c:"#f59a3c", f:"#14201b", icon:"full" },
  { id:"timeguessr", extra:true, name:"TimeGuessr", about:"Place and date a photo", url:"https://timeguessr.com/", zone:UTC, unsure:true, kind:"Maps", c:"#a83f35", f:"#ffffff", icon:"cut" },
  { id:"clues", extra:true, name:"Clues by Sam", about:"Work out who’s guilty", url:"https://cluesbysam.com/", zone:NY, kind:"Logic and odd ones", c:"#4a3560", f:"#ffffff", icon:"full" },
  { id:"framed", extra:true, name:"Framed", about:"Name the film from six stills", url:"https://framed.wtf/", zone:"local", kind:"Film and music", c:"#8f1717", f:"#ffffff", icon:"full" },
  { id:"songless", extra:true, name:"Songless", about:"Name it from 0.1 seconds", url:"https://lessgames.com/songless", zone:NY, kind:"Film and music", c:"#ddc81f", f:"#14201b", icon:"full" },
  { id:"worldle", extra:true, name:"Worldle", about:"Country from its shape", url:"https://worldle.teuteuf.fr/", zone:"local", kind:"Maps", c:"#1d6fa5", f:"#ffffff", icon:"cut" },
  { id:"connections", extra:true, name:"Connections", about:"Sixteen words, four groups", url:"https://www.nytimes.com/games/connections", zone:"local", kind:"Words", c:"#b5a6f5", f:"#14201b", icon:"full" },
  { id:"uncommet", extra:true, name:"Uncommet", about:"Scored on what others say", url:"https://gamefinity.io/game/uncommet", zone:NY, kind:"Rare answers", c:"#b23a24", f:"#ffffff", icon:"cover" },
  { id:"wonderhop", extra:true, name:"Wonderhop", about:"Common, rare, old or new", url:"https://wonderhop.io/", zone:UTC, unsure:true, kind:"Rare answers", c:"#d8bfa0", f:"#14201b", icon:"full" },
  { id:"jinxed", extra:true, name:"Jinxed", about:"Avoid matching anyone", url:"https://jinxed.party/", zone:UTC, unsure:true, kind:"Rare answers", c:"#8a3fd1", f:"#ffffff", icon:"full" },
  { id:"cosmillion", extra:true, name:"Cosmillion", about:"Krillion, but in space", url:"https://cosmillion.com/", zone:NY, kind:"Rare answers", c:"#26326b", f:"#ffffff", icon:"full" },
  { id:"moonshot", extra:true, name:"Moonshot", about:"Common versus rare, daily", url:"https://moonshotdailygame.com/", zone:"local", kind:"Rare answers", c:"#f2dc8b", f:"#14201b", icon:"full" },
  { id:"seldom", extra:true, name:"Seldom", about:"One prompt, five guesses", url:"https://playseldom.com/", zone:UTC, kind:"Rare answers", c:"#f4bd3c", f:"#14201b", icon:"full" },
  { id:"untrodden", extra:true, name:"Untrodden", about:"Rare answers walk further", url:"https://untrodden.net/", zone:"local", kind:"Rare answers", c:"#16407a", f:"#ffffff", icon:"full" },
  { id:"canoedle", extra:true, name:"Canoedle", about:"Name as many as you can", url:"https://gamefinity.io/game/canoedle", zone:NY, kind:"Rare answers", c:"#52b8e6", f:"#14201b", icon:"cover" },
  { id:"echomost", extra:true, name:"Echomost", about:"Say what most people say", url:"https://gamefinity.io/game/echomost", zone:NY, kind:"Rare answers", c:"#f39a4a", f:"#14201b", icon:"cover" },
  { id:"actorle", extra:true, name:"Actorle", about:"Guess the actor from films", url:"https://actorle.com/", zone:"local", kind:"Film and music", c:"#ffc4cd", f:"#14201b", icon:"cut" },
  { id:"spotle", extra:true, name:"Spotle", about:"Guess the artist in ten", url:"https://spotle.io/", zone:"local", unsure:true, kind:"Film and music", c:"#6050c4", f:"#ffffff", icon:"full" },
  { id:"boxoffice", extra:true, name:"Box Office Game", about:"Name a weekend’s top five", url:"https://boxofficega.me/", zone:NY, unsure:true, kind:"Film and music", c:"#f5d9a3", f:"#14201b", icon:"cut" },
  { id:"georankle", extra:true, name:"GeoRankle", about:"Daily geography rankings", url:"https://georankle.io/", zone:TOKYO, kind:"Maps", c:"#1a66ae", f:"#ffffff", icon:"cut" },
  { id:"travle", extra:true, name:"Travle", about:"Link two countries by land", url:"https://travle.earth/", zone:UTC, unsure:true, kind:"Maps", c:"#1f4a47", f:"#ffffff", icon:"cut" },
  { id:"globle", extra:true, name:"Globle", about:"Hotter or colder countries", url:"https://globle-game.com/game", zone:"local", kind:"Maps", c:"#f0cdb8", f:"#14201b", icon:"cut" },
  { id:"chronophoto", extra:true, name:"Chronophoto", about:"Guess the year of a photo", url:"https://www.chronophoto.app/", zone:"local", kind:"History and trivia", c:"#cfd6dd", f:"#14201b", icon:"full" },
  { id:"octordle", extra:true, name:"Octordle", about:"Eight Wordles at once", url:"https://www.merriam-webster.com/games/octordle/", zone:"local", kind:"Words", c:"#263238", f:"#ffffff", icon:"cut" },
  { id:"strands", extra:true, name:"Strands", about:"Find the themed words", url:"https://www.nytimes.com/games/strands", zone:"local", kind:"Words", c:"#9fd6d0", f:"#14201b", icon:"full" },
  { id:"cryptic", extra:true, name:"Minute Cryptic", about:"One cryptic clue a day", url:"https://www.minutecryptic.com/", zone:"local", kind:"Words", c:"#d6c2ff", f:"#14201b", icon:"cut" },
  { id:"costcodle", extra:true, name:"Costcodle", about:"Guess the Costco price", url:"https://costcodle.com/", zone:"local", kind:"Logic and odd ones", c:"#0a5a9c", f:"#ffffff", icon:"cut" },
  { id:"boardle", extra:true, name:"Boardle", about:"Guess the board game", url:"https://boardle.app/", zone:BRAZIL, kind:"Logic and odd ones", c:"#0b1020", f:"#ffffff", icon:"full" },
  { id:"chessle", extra:true, name:"Chessle", about:"Guess the chess opening", url:"https://jackli.gg/chessle/", zone:LA, kind:"Logic and odd ones", c:"#1f7a36", f:"#ffffff", icon:"full" },
  { id:"maptap", extra:true, name:"MapTap", about:"Tap the city on a globe", url:"https://maptap.gg/", zone:"local", kind:"Maps", c:"#1b4965", f:"#ffffff", icon:"cut" },
  { id:"horse", extra:true, name:"enclose.horse", about:"Fence in the horse", url:"https://enclose.horse/", zone:"local", kind:"Logic and odd ones", c:"#186b3a", f:"#ffffff", icon:"full" },
  { id:"scrandle", extra:true, name:"Scrandle", about:"Which stadium food won?", url:"https://scrandle.com/", zone:UTC, kind:"Logic and odd ones", c:"#f3ead9", f:"#14201b", icon:"cut" },
  { id:"dialed", extra:true, name:"Dialed Color", about:"Match colours from memory", url:"https://dialed.gg/color", zone:NY, kind:"Logic and odd ones", c:"#0a0a0a", f:"#ffffff", icon:"cut" },
  { id:"catfishing", extra:true, name:"Catfishing", about:"Name the Wikipedia page", url:"https://catfishing.net/", zone:"local", kind:"History and trivia", c:"#00281c", f:"#ffffff", icon:"full" },
  { id:"haggle", extra:true, name:"Haggle", about:"Guess five prices", url:"https://haggle.gg/", zone:NY, kind:"Logic and odd ones", c:"#f4eee1", f:"#14201b", icon:"full" },
  { id:"squishy", extra:true, name:"Squishy Billiards", about:"One odd pool table a day", url:"https://squishybilliards.com/", zone:UTC4, kind:"Logic and odd ones", c:"#7accc8", f:"#14201b", icon:"full" },
  { id:"metazooa", extra:true, name:"Metazooa", about:"Find the animal by family", url:"https://metazooa.com/play/daily", zone:UTC, kind:"Logic and odd ones", c:"#f8dcc0", f:"#14201b", icon:"cut" },
  { id:"cinenerdle", extra:true, name:"CineNerdle", about:"Swap tiles to find films", url:"https://www.cinenerdle.app/", zone:NY, kind:"Film and music", c:"#242424", f:"#ffffff", icon:"full" },
  { id:"musictimeliner", extra:true, name:"Music Timeliner", about:"Put eight songs in order", url:"https://www.musictimeliner.com/", zone:SWEDEN, kind:"Film and music", c:"#0f1822", f:"#ffffff", icon:"full" },
  { id:"timeturtle", extra:true, name:"TimeTurtle", about:"Guess the year it happened", url:"https://timeturtle.org/", zone:"local", kind:"History and trivia", c:"#d9f2e4", f:"#14201b", icon:"full" },
  { id:"wikigame", extra:true, name:"Wiki Game", about:"Race between two pages", url:"https://www.thewikigamedaily.com/", zone:"local", kind:"History and trivia", c:"#46cb8c", f:"#14201b", icon:"full" },
  { id:"flickle", extra:true, name:"Flickle", about:"Film from a few seconds", url:"https://flickle.app/", zone:"local", kind:"Film and music", c:"#e9f0e2", f:"#14201b", icon:"cut" },
  { id:"guesssong", extra:true, name:"Guess the Song", about:"Five songs, tiny clips", url:"https://guessthesong.games/daily", zone:UTC, kind:"Film and music", c:"#1a0f16", f:"#ffffff", icon:"full" },
  { id:"oneup", extra:true, name:"One Up", about:"Sudoku, but friendlier", url:"https://oneuppuzzle.com/", zone:UTC, kind:"Logic and odd ones", c:"#f5a524", f:"#14201b", icon:"full" },
  { id:"puttday", extra:true, name:"putt.day", about:"One hole of mini golf", url:"https://putt.day/", zone:LA, kind:"Logic and odd ones", c:"#0b9f66", f:"#14201b", icon:"full" },
  { id:"gerrymandle", extra:true, name:"Gerrymandle", about:"Redraw districts to win", url:"https://gerrymandle.com/", zone:"local", kind:"Logic and odd ones", c:"#14213d", f:"#ffffff", icon:"full" },
  { id:"crossherd", extra:true, name:"Crossherd", about:"A quick mini crossword", url:"https://crossherd.clevergoat.com/", zone:NY, kind:"Words", c:"#ff8a1f", f:"#14201b", icon:"full" },
  { id:"tiledwords", extra:true, name:"Tiled Words", about:"Rebuild a broken crossword", url:"https://tiledwords.com/", zone:LA, kind:"Words", c:"#e8f2fa", f:"#14201b", icon:"full" },
  { id:"contexto", extra:true, name:"Contexto", about:"Hot or cold by meaning", url:"https://contexto.me/en/", zone:"local", kind:"Words", c:"#3a3550", f:"#ffffff", icon:"cut" },
  { id:"guessgame", extra:true, name:"GuessThe.Game", about:"Name the video game", url:"https://guessthe.game/", zone:"local", kind:"Logic and odd ones", c:"#c91a16", f:"#ffffff", icon:"round" },
];
const KINDS = ["Rare answers", "Film and music", "History and trivia", "Words", "Logic and odd ones", "Maps"];
const BIG = new Set("timeturtle flickle oneup gerrymandle crossherd tiledwords contexto maptap dialed haggle boardle chessle bandle boxoffice chronophoto cosmillion cryptic farflung framed georankle globle guessgame jinxed krillion medrare movidle octordle poster quordle seldom spotle timeguessr travle untrodden waffle wonderhop worldle".split(" "));
const $ = id => document.getElementById(id), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const icon = (id, big) => typeof ICONS === "object" ? (big && ICONS_BIG[id]) || ICONS[id] : `icons/${big && BIG.has(id) ? "big/" : ""}${id}.webp`;

/* ---- Time: each game's day in its own zone. "at:07:30" is a set time on this device's clock ---- */
const fmts = {};
function wall(zone, t) { // that zone's clock reading, as if it were UTC
  const f = fmts[zone] ??= new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle:"h23", year:"numeric", month:"numeric", day:"numeric", hour:"numeric", minute:"numeric", second:"numeric" });
  const o = Object.fromEntries(f.formatToParts(t).map(x => [x.type, +x.value]));
  return Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute, o.second);
}
function clock(zone, now) {
  if (zone.startsWith("at:")) {
    const [, h, m] = zone.split(":").map(Number), d = new Date(now), on = n => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, h, m);
    const n = on(0) > now ? 0 : 1, from = on(n - 1);
    return { day: [from.getFullYear(), from.getMonth()+1, from.getDate()].join("-"), next: on(n).getTime() };
  }
  if (zone === "local") {
    const d = new Date(now);
    return { day: [d.getFullYear(), d.getMonth()+1, d.getDate()].join("-"), next: new Date(d.getFullYear(), d.getMonth(), d.getDate()+1).getTime() };
  }
  const w = new Date(wall(zone, now)), target = Date.UTC(w.getUTCFullYear(), w.getUTCMonth(), w.getUTCDate()+1);
  let t = target - (wall(zone, now) - Math.floor(now/1000)*1000);
  t = target - (wall(zone, t) - t); // again, in case the clocks change in between
  return { day: [w.getUTCFullYear(), w.getUTCMonth()+1, w.getUTCDate()].join("-"), next: t };
}
const left = ms => { const s = Math.max(0, Math.ceil(ms/1000)), h = Math.floor(s/3600), m = Math.floor(s%3600/60);
  return h ? `${h}h ${String(m).padStart(2,"0")}m` : `${m}m ${String(s%60).padStart(2,"0")}s`; };
const hour = t => new Intl.DateTimeFormat("en-AU", { hour: "numeric", minute: new Date(t).getMinutes() ? "2-digit" : undefined, hour12: true }).format(t).replace(/\s?([ap])\.?m\.?/i, (_, x) => ` ${x.toLowerCase()}m`);
const ZONES = [["local", "Midnight, my time"], [NY, "Midnight in New York"], [LA, "Midnight in Los Angeles"], [BRAZIL, "Midnight in São Paulo"], [UTC, "Midnight UTC"], ["Europe/London", "Midnight in London"], [SWEDEN, "Midnight in Stockholm"], [TOKYO, "Midnight in Tokyo"], [UTC4, "4 am UTC"]];

/* ---- Saved state ----
   late    2 once the changes in LATE and GONE have been made
   log     {id: {puzzle day: the day on your calendar you played it}}, both as day numbers
   list    ids of the games on the page, in order
   groups  category order
   own     games you made
   edits   {id: the fields you changed on a built-in game} */
const KEY = "daily-games-v3", OLD = "daily-games-v2";
let canSave = true; // false where the browser blocks storage: then this page keeps everything in memory
const link = s => { try { const u = new URL(/^[a-z][a-z\d+.-]*:/i.test(s) ? s : "https://" + s); return /^https?:$/.test(u.protocol) && u.hostname.includes(".") ? u.href : ""; } catch { return ""; } };
const text = (s, n) => typeof s === "string" ? s.replace(/\s+/g, " ").trim().slice(0, n) : "";
const kindNow = k => k === "Maps and history" ? "Maps" : k; // its name before history got a category of its own
function clean(g) { // keeps only fields that are safe to show
  const o = {}, put = (k, v) => { if (v) o[k] = v; };
  put("name", text(g?.name, 40)); put("url", typeof g?.url === "string" && link(g.url)); put("kind", kindNow(text(g?.kind, 30)));
  if (typeof g?.about === "string") o.about = text(g.about, 60);
  put("zone", (ZONES.some(z => z[0] === g?.zone) || /^at:([01]\d|2[0-3]):[0-5]\d$/.test(g?.zone)) && g.zone);
  put("c", /^#[\da-f]{6}$/i.test(g?.c) && g.c); put("img", /^data:image\/(webp|png|jpeg);base64,[\w+/=]+$/.test(g?.img) && g.img);
  return o;
}
const STARTERS = "krillion farflung medrare jinxed seldom movidle poster bandle framed songless spotle flickle timeturtle chronophoto catfishing wikigame quordle wordle waffle boardle chessle horse scrandle dialed oneup puttday".split(" "); // the list on a first visit
const LATE = "spotle boardle chessle seldom horse scrandle dialed flickle timeturtle chronophoto catfishing wikigame oneup puttday".split(" "), GONE = ["worldle", "travle", "connections"]; // changed after the page went live, so a list saved before then gets this once. Their streaks are kept
function read(s, old) {
  const list = x => Array.isArray(x) ? x : [], obj = x => x && typeof x === "object" && !Array.isArray(x) ? x : {};
  const own = list(s?.own).filter(g => /^own-\w+$/.test(g?.id)).map(g => ({ kind: "My games", about: "", zone: "local", c: "#2f5fb3", ...clean(g), id: g.id })).filter(g => g.name && g.url);
  const known = id => GAMES.some(g => g.id === id) || own.some(g => g.id === id);
  const start = old ? GAMES.filter(g => g.extra ? list(old.added).includes(g.id) : !list(old.removed).includes(g.id)) : STARTERS.map(id => GAMES.find(g => g.id === id));
  return { own, late: 2, list: Array.isArray(s?.list) ? [...new Set((s.late >= 2 ? s.list : [...s.list.filter(id => !GONE.includes(id)), ...LATE]).filter(known))] : start.map(g => g.id),
    groups: [...new Set([...list(s?.groups).map(k => kindNow(text(k, 30))).filter(Boolean), ...KINDS])],
    edits: Object.fromEntries(Object.entries(obj(s?.edits)).filter(([id]) => GAMES.some(g => g.id === id)).map(([id, e]) => [id, clean(e)])),
    log: Object.fromEntries(Object.entries(s?.log ? obj(s.log) : fromDone(obj((s ?? old)?.done))).filter(([id]) => known(id)).map(([id, l]) => [id, Object.fromEntries(Object.entries(obj(l)).filter(([d, on]) => /^\d{5}$/.test(d) && Number.isInteger(on) && on > 9999 && on < 1e5).slice(-3000))])) };
}
const dayNo = s => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d) / 864e5; }; // "2026-12-27" to a number that counts days
const fromDone = done => Object.fromEntries(Object.entries(done).filter(([, d]) => /^\d{4}-\d+-\d+$/.test(d)).map(([id, d]) => [id, { [dayNo(d)]: dayNo(d) }])); // before streaks, only the last day was kept
function load() {
  const get = k => { let r; try { r = localStorage.getItem(k); } catch { canSave = false; } try { return JSON.parse(r); } catch {} };
  const s = get(KEY), old = s ? null : get(OLD);
  return canSave ? read(s, old) : null;
}
let state = load() ?? read(), games = new Map();
function index() { games = new Map([...GAMES.map(g => ({ ...g, ...state.edits[g.id] })), ...state.own].map(g => [g.id, { ...g, own: g.id.startsWith("own-"), f: ink(g.c) }])); }
function save() { hideToast(); try { localStorage.setItem(KEY, JSON.stringify(state)); canSave = true; } catch { canSave = false; } index(); }

const lum = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255).map(n => n <= .03928 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4).reduce((a, n, i) => a + n * [.2126, .7152, .0722][i], 0);
const ratio = (a, b) => (Math.max(lum(a), lum(b)) + .05) / (Math.min(lum(a), lum(b)) + .05);
const ink = c => ["#ffffff", "#14201b"].find(f => ratio(c, f) >= 4.5) ?? "#000000";
index();

const mine = () => state.list.map(id => games.get(id));
const kinds = () => { const ks = [...new Set(mine().map(g => g.kind))]; return [...state.groups.filter(k => ks.includes(k)), ...ks.filter(k => !state.groups.includes(k))]; };
const shelves = () => kinds().map(k => [k, mine().filter(g => g.kind === k)]);
const inOrder = () => shelves().flatMap(s => s[1]);
const today = g => dayNo(clock(g.zone, Date.now()).day), here = () => today({ zone: "local" }), isDone = g => state.log[g.id]?.[today(g)] !== undefined;
const mark = (g, day, on) => { const l = state.log[g.id] ??= {}; if (on) l[day] ??= here() + day - today(g); else delete l[day]; };
const setDone = (g, on) => { mark(g, today(g), on); save(); paint(); };

/* ---- Streaks: puzzle days in a row. One stays alive until the day after the last play is over ---- */
const run = (l = {}, now) => { let d = l[now] === undefined ? now - 1 : now, n = 0; while (l[d] !== undefined) d--, n++; return n; };
const best = (l = {}) => { let top = 0, n = 0, was; for (const d of Object.keys(l).map(Number).sort((a, b) => a - b)) { n = d === was + 1 ? n + 1 : 1; was = d; top = Math.max(top, n); } return top; };
const streak = g => run(state.log[g.id], today(g));
const played = () => { const days = {}; for (const l of Object.values(state.log)) for (const d of Object.values(l)) days[d] = (days[d] ?? 0) + 1; return days; }; // games played on each calendar day
function setRun(g, n) { // for a streak that began before this page did
  const end = isDone(g) ? today(g) : today(g) - 1; for (let i = 0; i < n; i++) mark(g, end - i, true); mark(g, end - n, false); if (!n) mark(g, today(g) - 1, false);
}
const days = n => `${n} ${n === 1 ? "day" : "days"}`;
function patch(id, to) { // changes one game; a built-in only stores what differs from the original
  const own = state.own.find(g => g.id === id);
  if (own) Object.assign(own, to);
  else { const base = GAMES.find(g => g.id === id), e = { ...state.edits[id], ...to }; for (const k in e) if (e[k] === base[k] || e[k] === undefined) delete e[k]; Object.keys(e).length ? state.edits[id] = e : delete state.edits[id]; }
  if (to.kind && !state.groups.includes(to.kind)) state.groups.push(to.kind);
}

/* ---- Pieces every design uses ---- */
const OUT = `<svg class="ico out" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9l6-6M4 3h5v5"/></svg>`;
const I = { plus: "M12 5v14M5 12h14", pencil: "M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3", close: "M6 6l12 12M18 6L6 18", back: "M14 6l-6 6 6 6", up: "M6 14l6-6 6 6", down: "M6 10l6 6 6-6", grip: "M9 6v.01M15 6v.01M9 12v.01M15 12v.01M9 18v.01M15 18v.01", tick: "M5 12.500l4.500 4.500L19 7.500", flame: "M12 3c.500 3.500 5.500 5.500 5.500 11a5.500 5.500 0 01-11 0c0-2 1-3.500 2-4.500.300 1.500 1 2.300 2 2.500C10 9 10.500 5.500 12 3z", next: "M10 6l6 6-6 6", search: "M10.500 17a6.500 6.500 0 100-13 6.500 6.500 0 000 13zM15.500 15.500L20 20", bin: "M5 7h14M9.500 7V4.500h5V7M7 7l1 12.500h8L17 7" };
const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const vh = s => `<span class="vh"> ${s}</span>`;
const found = {}; // which address had each custom game's icon
const sites = g => { const o = new URL(g.url).origin; return [`${o}/apple-touch-icon.png`, `${o}/favicon.ico`]; };
function art(g, big) {
  const own = g.img || g.own, src = g.img || (g.own ? found[g.url] ?? sites(g)[0] : icon(g.id, big));
  return `<span class="art ${own ? "own" : g.icon}${/^(farflung|medrare|wonderhop|jinxed)$/.test(g.id) ? " pix" : ""}" style="--c:${g.c};--f:${g.f}">${own ? `<b aria-hidden="true">${esc([...g.name][0].toUpperCase())}</b>` : ""}${src ? `<img src="${esc(src)}" alt="" draggable="false"${g.own && !g.img ? ` data-site="${esc(g.url)}"` : ""}>` : ""}</span>`;
}
// Custom games show their site's own icon if it has one, otherwise their first letter
document.addEventListener("error", e => { const i = e.target; if (!i.dataset?.site) return; const s = sites({ url: i.dataset.site }), n = s.indexOf(i.getAttribute("src")) + 1; if (s[n]) i.src = s[n]; else { found[i.dataset.site] = ""; i.remove(); } }, true);
document.addEventListener("load", e => { const i = e.target; if (!i.dataset?.site) return; found[i.dataset.site] = i.getAttribute("src"); i.classList.add("ok"); i.classList.toggle("tiny", i.naturalWidth < 64); }, true);
const go = (g, inner, attrs = "") => `<a href="${esc(g.url)}" target="_blank" rel="noopener" data-open="${g.id}" ${attrs}>${inner}${vh("(opens in a new tab)")}</a>`;
const tick = (g, words = "left") => `<label class="tick"><input type="checkbox" data-tick="${g.id}" aria-label="Played ${esc(g.name)}"><span class="num" data-${words}="${g.id}"></span></label>`;
const fire = (g, min = 2) => `<span class="fire num" data-streak="${g.id}" data-min="${min}"><b></b>${vh("in a row")}</span>`;
const runs = () => `<button class="runs" data-panel="streaks">${ico("flame")}<span><b class="num" data-run></b><i data-runword></i></span></button>`;
const headline = () => { const my = mine(), n = my.filter(g => !isDone(g)).length; return !my.length ? "No games yet" : n ? `${n} left` : "All played"; };
const dateline = () => `<div class="when"><h1>${date({ weekday: "long", day: "numeric", month: "long" })}</h1><p data-headline></p></div>`; // the date, and how many games are left today
const tools = (withRuns = true) => `<div class="tools">${withRuns ? runs() : ""}<button data-panel="mine">${ico("pencil")}Edit</button><button data-panel="add">${ico("plus")}Add</button></div>`;
const nothing = () => `<p class="empty">No games here yet. <button data-panel="add">Add some games</button></p>`;

function paint() { // runs every second: only text and ticks, and only where they changed
  const now = Date.now(), set = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  for (const g of mine()) {
    const on = isDone(g), t = left(clock(g.zone, now).next - now);
    $$(`[data-left="${g.id}"]`).forEach(e => set(e, (g.unsure ? "~" : "") + t));
    const n = streak(g); $$(`[data-streak="${g.id}"]`).forEach(e => { set(e.firstChild, String(n)); e.hidden = n < e.dataset.min; e.dataset.size = String(n).length; });
    $$(`[data-tick="${g.id}"]`).forEach(e => e.checked = on);
    $$(`[data-card="${g.id}"]`).forEach(e => e.classList.toggle("done", on));
  }
  $$("[data-headline]").forEach(e => set(e, headline()));
  const n = run(played(), here()); $$("[data-run]").forEach(e => set(e, n ? String(n) : "")); $$("[data-runword]").forEach(e => set(e, n ? (n === 1 ? " day in a row" : " days in a row") : "Streaks"));
  $("blocked").hidden = canSave;
  view.paint?.(now);
}

/* ---- Panel: your games, add games, and the form for one game ---- */
const panel = $("panel"), calm = matchMedia("(prefers-reduced-motion: reduce)");
let page = "mine", query = "", editing = null, renaming = null, undo = null;
const say = s => { $("status").textContent = s; };
const pressable = 'data-press';

function openPanel(p) { page = p; query = ""; month = 0; editing = renaming = null; hideToast(); drawPanel(); if (!panel.open) panel.showModal(); $("panel-title").focus(); panel.querySelector(".scroll").scrollTop = 0; }
const mineRow = g => `<li data-row="${g.id}"><button class="grip" data-grip="${g.id}" aria-label="Move ${esc(g.name)}, up and down arrow keys">${ico("grip")}</button>${art(g)}<div class="who"><b>${esc(g.name)}</b><small>${esc(g.about)}</small></div><button class="sq" data-edit="${g.id}" aria-label="Edit ${esc(g.name)}">${ico("pencil")}</button><button class="sq" data-remove="${g.id}" aria-label="Remove ${esc(g.name)}">${ico("bin")}</button></li>`;
const mineView = () => shelves().map(([k, gs], i, a) => `<section class="cat">${renaming === k
    ? `<form class="rename" data-rename-form><label class="vh" for="cat-name">Category name</label><input id="cat-name" value="${esc(k)}" maxlength="30" required><button class="main">Save</button></form>`
    : `<div class="cathead"><h3>${esc(k)}</h3><button class="sq" data-rename="${esc(k)}" aria-label="Rename ${esc(k)}">${ico("pencil")}</button><button class="sq" data-cat="-1" data-kind="${esc(k)}" aria-label="Move ${esc(k)} up"${i ? "" : " disabled"}>${ico("up")}</button><button class="sq" data-cat="1" data-kind="${esc(k)}" aria-label="Move ${esc(k)} down"${i < a.length - 1 ? "" : " disabled"}>${ico("down")}</button></div>`}
    <ul data-kind-list="${esc(k)}">${gs.map(mineRow).join("")}</ul></section>`).join("") + (mine().length ? `<p class="hint">Drag a game by its dots to move it, even into another category. To make a new category, edit a game and choose “New category”. A category goes away when its last game leaves.</p>` : `<p class="hint">No games yet. Use “Add games” above.</p>`);
function addList() {
  const q = query.toLowerCase().trim(), host = q.includes(".") && link(q) ? new URL(link(q)).hostname.replace(/^www\./, "") : "";
  const all = [...games.values()].filter(g => !q || `${g.name} ${g.about} ${g.kind}`.toLowerCase().includes(q) || (host && new URL(g.url).hostname.endsWith(host)));
  const ks = [...new Set([...state.groups, ...all.map(g => g.kind)])].map(k => [k, all.filter(g => g.kind === k)]).filter(x => x[1].length);
  return ks.map(([k, gs]) => `<section class="cat"><div class="cathead"><h3>${esc(k)}</h3></div><ul>${gs.map(g => { const on = state.list.includes(g.id); return `<li>${art(g)}<div class="who">${go(g, `<b>${esc(g.name)}</b>${OUT}`)}<small>${esc(g.about)}</small></div><button class="add" data-add="${g.id}" aria-pressed="${on}" aria-label="${on ? "Added" : "Add"} ${esc(g.name)}">${on ? ico("tick") + "Added" : "Add"}</button></li>`; }).join("")}</ul></section>`).join("")
    || `<p class="hint">No match for “${esc(query)}”. <button class="text" data-own>Add it as your own game</button></p>`;
}
const addView = () => `<div class="find">${ico("search")}<input id="find" type="search" placeholder="Search games or paste a link" aria-label="Search games or paste a link" value="${esc(query)}" autocomplete="off"></div>
  <button class="wide" data-own>${ico("plus")}<span><b>Make your own</b><small>Any website with a daily puzzle</small></span></button><div id="found">${addList()}</div>`;

/* Streaks page: the run across all games, a month, and each game's last seven days */
let month = 0;
const dated = (n, o) => new Intl.DateTimeFormat("en-AU", { timeZone: UTC, ...o }).format(n * 864e5);
function monthView() {
  const by = played(), t = here(), d = new Date(t * 864e5), a = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + month, 1) / 864e5, z = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + month + 1, 1) / 864e5, first = Math.min(...Object.keys(by).map(Number), t), all = mine().length;
  return `<div class="cathead"><h3>${dated(a, { month: "long", year: "numeric" })}</h3><button class="sq" data-month="-1" aria-label="Earlier month"${first < a ? "" : " disabled"}>${ico("back")}</button><button class="sq" data-month="1" aria-label="Later month"${month < 0 ? "" : " disabled"}>${ico("next")}</button></div>
    <div class="week" aria-hidden="true">${[..."MTWTFSS"].map(x => `<span>${x}</span>`).join("")}</div><ol class="month num" style="--from:${(new Date(a * 864e5).getUTCDay() + 6) % 7 + 1}">${Array.from({ length: z - a }, (_, i) => { const n = by[a + i] ?? 0; return `<li class="${n ? n >= all ? "l3" : n * 2 >= all ? "l2" : "l1" : ""}${a + i === t ? " now" : ""}"><span aria-hidden="true">${i + 1}</span>${vh(`${dated(a + i, { day: "numeric", month: "long" })}: ${n} played`)}</li>`; }).join("")}</ol>
    <p class="key" aria-hidden="true"><i class="l1"></i>Some games<i class="l2"></i>Half or more<i class="l3"></i>All of them</p>`;
}
const total = () => { const by = played(), n = run(by, here()); return `<p class="total"><b class="num">${n}</b><span>${n === 1 ? "day" : "days"} in a row with a game played</span></p><p class="hint">Longest run ${days(best(by))}. ${Object.values(by).reduce((a, b) => a + b, 0)} games played altogether.</p>`; };
const runRow = g => { const t = today(g), l = state.log[g.id] ?? {}, off = here() - t; return `<li data-runrow="${g.id}">${art(g)}<div class="who"><b>${esc(g.name)}</b><small>Longest ${days(best(l))}</small></div><p class="now num"><b>${streak(g)}</b> ${streak(g) === 1 ? "day" : "days"}</p>
  <div class="seven" role="group" aria-label="${esc(g.name)}, last seven days">${[6, 5, 4, 3, 2, 1, 0].map(i => `<button data-day="${t - i}" aria-pressed="${l[t - i] !== undefined}" aria-label="${dated(t - i + off, { weekday: "long", day: "numeric", month: "long" })}"><span>${dated(t - i + off, { weekday: "narrow" })}</span>${ico("tick")}</button>`).join("")}</div></li>`; };
const streaksView = () => `<div id="total">${total()}</div><section class="cat" id="month">${monthView()}</section>
  ${mine().length ? `<section class="cat"><div class="cathead"><h3>Each game</h3></div><p class="hint tight">Opening a game counts as playing it. Tap a day to fix it. For a streak you already had, edit the game and type the number in.</p><ul>${[...mine()].sort((a, b) => streak(b) - streak(a)).map(runRow).join("")}</ul></section>` : ""}
  <section class="cat"><div class="cathead"><h3>Keep a copy</h3></div><p class="hint tight">Streaks live in this browser only. Save a copy to keep them safe, or load it on another device.</p><div class="foot"><button class="main" data-export>Save a copy</button><label class="file">Load a copy<input type="file" id="import" accept=".json,application/json" class="vh"></label></div></section>`;

const COLOURS = [["Navy", "#16407a"], ["Blue", "#2f7dd1"], ["Teal", "#0d766e"], ["Green", "#2d8a4e"], ["Lime", "#b9d94a"], ["Yellow", "#ffcc1f"], ["Orange", "#f5893c"], ["Red", "#c62f2f"], ["Pink", "#f59ab5"], ["Purple", "#6b4bc0"], ["Black", "#1b1b1f"], ["Sand", "#e6d3ae"]];
function formView() {
  const g = editing, at = g.zone.startsWith("at:"), now = Date.now(), ks = [...new Set([...kinds(), ...state.groups, g.kind])], known = COLOURS.some(c => c[1] === g.c.toLowerCase());
  return `<form id="form" novalidate>
    <div class="look"><div id="look"></div><div class="lookbtns"><label class="file">Choose picture<input type="file" id="img" accept="image/*" class="vh"></label><button type="button" class="text" data-noimg ${g.img ? "" : "hidden"}>Use its own icon</button></div></div>
    <div class="field"><label for="f-url">Link</label><input id="f-url" type="url" inputmode="url" autocapitalize="off" spellcheck="false" autocomplete="off" value="${esc(g.url ?? "")}" placeholder="https://" aria-describedby="e-url"><p class="err" id="e-url"></p></div>
    <div class="field"><label for="f-name">Name</label><input id="f-name" maxlength="40" autocomplete="off" value="${esc(g.name ?? "")}" aria-describedby="e-name"><p class="err" id="e-name"></p></div>
    <div class="field"><label for="f-about">Short description <span>(optional)</span></label><input id="f-about" maxlength="60" autocomplete="off" value="${esc(g.about ?? "")}"></div>
    <div class="field"><label for="f-kind">Category</label><select id="f-kind">${ks.map(k => `<option${k === g.kind ? " selected" : ""}>${esc(k)}</option>`).join("")}<option value="+">New category…</option></select>
      <div class="more" id="newkind" inert><div><label for="f-new">New category’s name</label><input id="f-new" maxlength="30" autocomplete="off" aria-describedby="e-new"><p class="err" id="e-new"></p></div></div></div>
    <div class="field"><label for="f-zone">New puzzle at</label><select id="f-zone">${ZONES.map(([z, w]) => `<option value="${z}"${z === g.zone ? " selected" : ""}>${w}${z === "local" ? "" : ` (${hour(clock(z, now).next)} for you)`}</option>`).join("")}<option value="at"${at ? " selected" : ""}>Another time…</option></select>
      <div class="more${at ? " open" : ""}" id="settime"${at ? "" : " inert"}><div><label for="f-at">Time on your clock</label><input id="f-at" type="time" value="${at ? g.zone.slice(3) : "09:00"}"></div></div></div>
    <div class="field"><label for="f-run">Current streak, in days</label><input id="f-run" type="number" inputmode="numeric" min="0" max="2500" value="${g.id ? streak(games.get(g.id)) : 0}"></div>
    <fieldset class="field"><legend>Colour</legend><div class="dots">${COLOURS.map(([n, c]) => `<label style="--c:${c};--f:${ink(c)}"><input type="radio" name="c" value="${c}" aria-label="${n}"${c === g.c.toLowerCase() ? " checked" : ""}>${ico("tick")}</label>`).join("")}<label class="any" style="--c:${g.c};--f:${ink(g.c)}"><input type="radio" name="c" value="any" aria-label="Other colour"${known ? "" : " checked"}>${ico("tick")}</label></div>
      <label class="pick">Other colour <input type="color" id="f-any" value="${g.c}"></label></fieldset>
    <div class="foot"><button class="main">${g.id ? "Save" : "Add game"}</button><button type="button" data-back>Cancel</button>${g.own && g.id ? `<button type="button" class="text danger" data-remove="${g.id}">Delete game</button>` : g.id && state.edits[g.id] ? `<button type="button" class="text" data-restore="${g.id}">Undo my changes</button>` : ""}</div></form>`;
}
function drawPanel() {
  const form = !!editing;
  panel.dataset.page = page;
  $("panel-title").textContent = form ? (editing.id ? `Edit ${editing.name}` : "Your own game") : page === "streaks" ? "Streaks" : "Games";
  $("panel-back").hidden = !form; $("tabs").hidden = form || page === "streaks";
  $$("#tabs input").forEach(i => i.checked = i.value === page);
  $("panel-body").innerHTML = form ? formView() : page === "mine" ? mineView() : page === "streaks" ? streaksView() : addView();
  if (form) look();
}
function look() { const g = editing, h = { ...g, name: $("f-name").value || "?", f: ink(g.c) }; try { new URL(g.url); } catch { h.url = "https://x.invalid"; if (h.own) found[h.url] = ""; } $("look").innerHTML = art(h, true); $("panel-body").querySelector("[data-noimg]").hidden = !g.img; const a = $("panel-body").querySelector(".any"); a.style.setProperty("--c", $("f-any").value); a.style.setProperty("--f", ink($("f-any").value)); }
function edit(id, from = {}) { editing = id ? { ...games.get(id) } : { own: true, zone: "local", kind: kinds()[0] ?? KINDS[0], c: COLOURS[Math.floor(Math.random() * 10)][1], about: "", ...from }; hideToast(); drawPanel(); $("panel-title").focus(); panel.querySelector(".scroll").scrollTop = 0; }
const guess = u => { const h = new URL(u).hostname.replace(/^(www|play)\./, "").split(".")[0]; return h[0].toUpperCase() + h.slice(1); };
function submit() {
  const g = editing, v = id => $(id).value.trim(), errs = {}; let first;
  const url = link(v("f-url")), kind = $("f-kind").value === "+" ? text(v("f-new"), 30) : $("f-kind").value;
  errs["url"] = url ? "" : v("f-url") ? "That doesn’t look like a web address. Try something like https://example.com" : "Paste the game’s web address";
  errs["name"] = v("f-name") ? "" : "Give the game a name"; errs["new"] = kind ? "" : "Give the category a name";
  for (const k in errs) { $(`e-${k}`).textContent = errs[k]; const f = $(`f-${k}`); f.toggleAttribute("aria-invalid", !!errs[k]); if (errs[k]) { f.setAttribute("aria-invalid", "true"); first ??= f; } }
  if (first) return first.focus();
  const to = { name: text(v("f-name"), 40), url, about: text(v("f-about"), 60), kind, zone: $("f-zone").value === "at" ? `at:${v("f-at") || "00:00"}` : $("f-zone").value, c: g.c, img: g.img }, id = g.id || "own-" + Date.now().toString(36), fresh = !games.has(id), was = fresh ? 0 : streak(games.get(id)); // also fresh if another tab deleted it meanwhile
  if (fresh) { state.own.push({ id }); state.list.push(id); }
  patch(id, to);
  index(); const n = Math.min(2500, Math.max(0, Math.floor(+v("f-run")) || 0)); if (n !== was) setRun(games.get(id), n);
  save(); editing = null; page = "mine"; drawPanel(); render(); say(g.id ? `${to.name} saved` : `${to.name} added`);
  const row = panel.querySelector(`[data-row="${id}"]`); row?.scrollIntoView({ block: "center" }); row?.classList.add("new"); panel.querySelector(`[data-edit="${id}"]`)?.focus();
}
function toast(msg, snap) { undo = snap; $("toast-undo").hidden = !snap; $("toast-text").textContent = msg; $("toast").classList.add("show"); $("toast").inert = false; say(msg); clearTimeout(toast.t); toast.t = setTimeout(hideToast, 10000); }
function hideToast() { // any later change hides it too, because undo puts everything back as it was
  const had = $("toast").contains(document.activeElement); $("toast").classList.remove("show"); $("toast").inert = true; if (had) $("panel-title").focus();
}

// Moves rows and slides the others into place
function flip(fn, skip) {
  const at = new Map($$("[data-row],.cathead", panel).map(e => [e.dataset.row ?? e.textContent, e.getBoundingClientRect().top])); fn();
  if (!calm.matches) for (const e of $$("[data-row],.cathead", panel)) { const was = at.get(e.dataset.row ?? e.textContent), d = was - e.getBoundingClientRect().top; if (e.dataset.row !== skip && was !== undefined && Math.abs(d) > 1) e.animate([{ transform: `translateY(${d}px)` }, { transform: "none" }], { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)" }); }
}
function fromRows() { // the panel's rows are the truth after a drag or key move
  const order = []; for (const ul of $$("[data-kind-list]", panel)) for (const li of ul.children) { order.push(li.dataset.row); if (games.get(li.dataset.row).kind !== ul.dataset.kindList) patch(li.dataset.row, { kind: ul.dataset.kindList }); }
  state.groups = [...new Set([...kinds(), ...state.groups])]; state.list = order; save(); drawPanel(); render();
}
function step(li, d) { // one place up or down, across categories
  const sib = d < 0 ? li.previousElementSibling : li.nextElementSibling; if (sib) return d < 0 ? sib.before(li) : sib.after(li);
  const uls = $$("[data-kind-list]", panel), ul = uls[uls.indexOf(li.parentElement) + d]; if (ul) d < 0 ? ul.append(li) : ul.prepend(li);
}
let drag = null;
let pressedOn = null; // where the last press began
panel.addEventListener("pointerdown", e => {
  pressedOn = e.target; if (drag || e.button || !e.isPrimary) return;
  const row = e.target.closest("[data-row]"), byName = e.pointerType === "mouse" && !e.target.closest("button"); // a mouse can take the whole row; a finger there scrolls
  const h = e.target.closest("[data-grip]") ?? (byName ? row?.querySelector("[data-grip]") : null); if (!h) return;
  e.preventDefault(); h.focus(); $("panel-body").setPointerCapture(e.pointerId); const li = h.closest("li"), r = li.getBoundingClientRect();
  drag = { li, id: e.pointerId, off: e.clientY - r.top, y: e.clientY }; li.classList.add("drag"); drag.raf = requestAnimationFrame(dragFrame);
});
panel.addEventListener("pointermove", e => { if (e.pointerId === drag?.id) drag.y = e.clientY; });
function dragFrame() {
  if (!drag) return; const { li, y, off } = drag, sc = panel.querySelector(".scroll"), b = sc.getBoundingClientRect();
  if (y < b.top + 60) sc.scrollTop -= 9; else if (y > b.bottom - 60) sc.scrollTop += 9;
  li.style.translate = ""; const natural = () => li.getBoundingClientRect().top;
  for (const d of [-1, 1]) { const want = y - off, h = li.offsetHeight, rows = $$("[data-row]", panel), i = rows.indexOf(li), sib = rows[i + d], sameList = d < 0 ? li.previousElementSibling : li.nextElementSibling;
    const uls = $$("[data-kind-list]", panel), target = sameList ?? uls[uls.indexOf(li.parentElement) + d]; if (!target) continue;
    const t = sameList ? target.getBoundingClientRect() : target.closest(".cat").querySelector(".cathead")?.getBoundingClientRect() ?? target.getBoundingClientRect(), own = li.closest(".cat").querySelector(".cathead")?.getBoundingClientRect();
    const cross = sameList ? (d < 0 ? want < t.top + t.height / 2 : want + h > t.top + t.height / 2) : d < 0 ? own && want < own.top : want > t.top;
    if (cross) { flip(() => step(li, d), li.dataset.row); break; } }
  li.style.translate = `0 ${y - off - natural()}px`; drag.raf = requestAnimationFrame(dragFrame);
}
const rowOf = id => panel.querySelector(`[data-row="${id}"]`);
function drop(keep) { // lets go: keeps the new place, or puts the game back
  if (!drag) return; const { li, raf } = drag, id = li.dataset.row, from = li.getBoundingClientRect().top; cancelAnimationFrame(raf); drag = null;
  flip(keep ? fromRows : drawPanel, id); const now = rowOf(id); if (!now) return;
  if (!calm.matches) now.animate([{ transform: `translateY(${from - now.getBoundingClientRect().top}px)` }, { transform: "none" }], { duration: 180, easing: "ease-out" });
  if (keep) where(now); now.querySelector("[data-grip]").focus();
}
panel.addEventListener("pointerup", e => { if (e.pointerId === drag?.id) drop(true); });
for (const t of ["pointercancel", "lostpointercapture"]) panel.addEventListener(t, e => { if (e.pointerId === drag?.id) drop(false); });
function stepBack() { // Escape undoes one thing at a time before it closes the panel
  if (drag) { drop(false); return true; }
  if (renaming) { const was = renaming; renaming = null; drawPanel(); $$("[data-rename]", panel).find(b => b.dataset.rename === was)?.focus(); return true; }
  if (editing) { const id = editing.id; editing = null; drawPanel(); (panel.querySelector(`[data-edit="${id}"]`) ?? $("panel-title")).focus(); return true; }
  return false;
}
panel.addEventListener("cancel", e => { if (e.target === panel && stepBack()) e.preventDefault(); }); // a phone's back button
panel.addEventListener("keydown", e => { if (e.key === "Escape" && !e.isComposing && stepBack()) e.preventDefault(); });
panel.addEventListener("close", () => drop(false));
const where = li => say(`${games.get(li.dataset.row).name}: ${[...li.parentElement.children].indexOf(li) + 1} of ${li.parentElement.children.length} in ${li.parentElement.dataset.kindList}`);
panel.addEventListener("keydown", e => { const h = e.target.closest?.("[data-grip]"); if (!h || !["ArrowUp", "ArrowDown"].includes(e.key)) return; e.preventDefault(); if (drag) return;
  const li = h.closest("li"); flip(() => { step(li, e.key === "ArrowUp" ? -1 : 1); fromRows(); });
  const now = rowOf(li.dataset.row); where(now); now.querySelector("[data-grip]").focus(); now.scrollIntoView({ block: "nearest" }); });

panel.addEventListener("click", e => {
  if (e.target === panel) { if (pressedOn === panel) panel.close(); return; } // not when selecting text ends out here
  const t = e.target.closest("button"), d = t?.dataset; if (!t) return;
  if (t.id === "panel-close") panel.close();
  else if (t.id === "panel-back" || "back" in d) { editing = null; drawPanel(); $("panel-title").focus(); }
  else if (t.id === "toast-undo") { state = read(JSON.parse(undo)); save(); hideToast(); drawPanel(); render(); say("Put back"); $("panel-title").focus(); }
  else if ("own" in d) { const u = query.includes(".") && link(query); edit(null, u ? { url: u, name: guess(u) } : { name: text(query, 40) }); }
  else if (d.edit) edit(d.edit);
  else if (d.add) { const g = games.get(d.add), on = !state.list.includes(d.add); if (!on && g.own) return remove(d.add); state.list = on ? [...state.list, d.add] : state.list.filter(x => x !== d.add); if (!state.groups.includes(g.kind)) state.groups.push(g.kind); save(); render(); t.setAttribute("aria-pressed", on); t.setAttribute("aria-label", `${on ? "Added" : "Add"} ${g.name}`); t.innerHTML = on ? ico("tick") + "Added" : "Add"; say(`${g.name} ${on ? "added" : "removed"}`); }
  else if (d.remove) remove(d.remove);
  else if (d.restore) { delete state.edits[d.restore]; save(); editing = null; drawPanel(); render(); say("Back to the original"); $("panel-title").focus(); }
  else if (d.rename) { renaming = d.rename; drawPanel(); $("cat-name").select(); }
  else if (d.cat) { const ks = kinds(), i = ks.indexOf(d.kind), j = i + +d.cat; [ks[i], ks[j]] = [ks[j], ks[i]]; state.groups = [...new Set([...ks, ...state.groups])]; save(); flip(drawPanel); render(); say(`${d.kind} is now ${j + 1} of ${ks.length}`); const b = $$("[data-cat]", panel).filter(x => x.dataset.kind === d.kind); (b.find(x => x.dataset.cat === d.cat && !x.disabled) ?? b.find(x => !x.disabled))?.focus(); }
  else if (d.day) { const row = t.closest("[data-runrow]"), g = games.get(row.dataset.runrow), on = t.getAttribute("aria-pressed") !== "true"; mark(g, +d.day, on); save(); render(); t.setAttribute("aria-pressed", on); row.querySelector(".now").innerHTML = `<b>${streak(g)}</b> ${streak(g) === 1 ? "day" : "days"}`; row.querySelector("small").textContent = `Longest ${days(best(state.log[g.id]))}`; $("total").innerHTML = total(); $("month").innerHTML = monthView(); say(`${g.name}: ${days(streak(g))} in a row`); }
  else if (d.month) { month += +d.month; $("month").innerHTML = monthView(); const b = panel.querySelector(`[data-month="${d.month}"]`); (b.disabled ? panel.querySelector("[data-month]:not(:disabled)") : b)?.focus(); say($("month").querySelector("h3").textContent); }
  else if ("export" in d) { const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([JSON.stringify(state)], { type: "application/json" })), download: "daily-games.json" }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); say("Copy saved"); }
  else if ("noimg" in d) { delete editing.img; look(); }
});
function remove(id) { const g = games.get(id), snap = JSON.stringify(state); state.list = state.list.filter(x => x !== id); state.own = state.own.filter(x => x.id !== id); if (g.own) delete state.log[id]; save(); editing = null; flip(drawPanel); render(); toast(`${g.name} ${g.own ? "deleted" : "removed"}`, snap); $("toast-undo").focus({ preventScroll: true }); }
panel.addEventListener("submit", e => {
  e.preventDefault(); if (e.target.id === "form") return submit();
  const to = text($("cat-name").value, 30), was = renaming; renaming = null;
  if (to && to !== was) { state.groups = [...new Set(state.groups.map(k => k === was ? to : k))]; for (const g of [...games.values()]) if (g.kind === was) patch(g.id, { kind: to }); save(); render(); say(`${was} is now ${to}`); }
  drawPanel(); $$("[data-rename]", panel).find(b => b.dataset.rename === (to || was))?.focus();
});
const fold = (id, on) => { $(id).classList.toggle("open", on); $(id).inert = !on; if (on) $(id).querySelector("input").focus(); };
panel.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "find") { query = t.value; $("found").innerHTML = addList(); }
  if (t.name === "page") { page = t.value; renaming = null; query = ""; drawPanel(); panel.querySelector(".scroll").scrollTop = 0; }
  if (!editing) return;
  if (t.id === "f-kind") fold("newkind", t.value === "+"); if (t.id === "f-zone") fold("settime", t.value === "at");
  if (t.name === "c") editing.c = t.value === "any" ? $("f-any").value : t.value;
  if (t.id === "f-any") { editing.c = t.value; panel.querySelector('[value=any]').checked = true; }
  if (t.name === "c" || t.id === "f-any" || t.id === "f-name") look();
});
panel.addEventListener("change", async e => {
  if (e.target.id === "f-url") { const u = link(e.target.value.trim()); if (u) { e.target.value = editing.url = u; if (!$("f-name").value) $("f-name").value = guess(u); look(); } }
  if (e.target.id === "import" && e.target.files[0]) { // takes the copy's games and settings, and adds its played days to the ones here
    let s; try { s = JSON.parse(await e.target.files[0].text()); } catch {} e.target.value = "";
    if (!Array.isArray(s?.list)) return toast("That file isn’t a copy from this page");
    const snap = JSON.stringify(state), log = state.log; state = read(s); for (const id in log) if (state.log[id] || GAMES.some(g => g.id === id)) state.log[id] = { ...log[id], ...state.log[id] };
    save(); drawPanel(); render(); toast("Copy loaded", snap);
  }
  if (e.target.id === "img" && e.target.files[0]) try { const b = await createImageBitmap(e.target.files[0]), s = Math.min(b.width, b.height), c = Object.assign(document.createElement("canvas"), { width: 256, height: 256 }); c.getContext("2d").drawImage(b, (b.width - s) / 2, (b.height - s) / 2, s, s, 0, 0, 256, 256); editing.img = c.toDataURL("image/webp", .85); look(); } catch { e.target.value = ""; toast("That file isn’t a picture this browser can read"); }
});
