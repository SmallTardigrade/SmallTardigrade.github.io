/* The page itself: every category has its own time of day, over one line of hills. Games, saving and the panel are in core.js */
"use strict";
const date = (o) => new Intl.DateTimeFormat("en-AU", o).format(Date.now());
const label = g => esc(g.name).replace(".", ".<wbr>");
const long = g => Math.max(...g.name.split(/[\s.]+/).map(w => w.length)) > 9 ? " long" : "";
const card = (g, inner, after = "") => `<li data-card="${g.id}" class="${long(g)}" style="--c:${g.c};--f:${g.f}" title="${esc(g.about)}">${go(g, inner, "data-press")}${after}</li>`;
const ridge2 = (x, k) => k ? 70 + 30 * Math.sin(x * 5.2 + .6) + 16 * Math.sin(x * 13 + 2) : 128 + 24 * Math.sin(x * 4 + 3.4) + 12 * Math.sin(x * 11 + 1);
const range = k => { let d = "M0 240"; for (let i = 0; i <= 90; i++) d += `L${i * 16} ${ridge2(i / 90, k).toFixed(1)}`; return `<path class="r${k}" d="${d}L1440 240Z"/>`; };
const PUFF = `<svg class="puff" viewBox="0 0 200 80"><path d="M30 78a26 26 0 01-2-52 34 34 0 0162-10 28 28 0 0144 12 25 25 0 0138 50z"/></svg>`;
const NIGHT = `<svg class="dots" preserveAspectRatio="xMidYMin slice" viewBox="0 0 400 600">${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 147 + 30) % 400}" cy="${(i * i * 37 + i * 91) % 590}" r="${[1, 1.500, 2.200][i % 3]}"/>`).join("")}</svg>`;
const TIMES = ["dawn", "noon", "dusk", "dark", "mist"];
const flame = g => `<span class="fire num" data-streak="${g.id}" data-min="1"><b></b>${ico("flame")}${vh("in a row")}</span>`; // a flame and the streak, from the first day; orange once today is played
const html = () => `<div class="more skies"><header>${dateline()}${tools()}</header><main>${shelves().map(([k, gs], i, all) => `<section class="${TIMES[i % 5]}" style="--n:${gs.length}"><div class="view" aria-hidden="true"><i class="ball"></i>${TIMES[i % 5] === "dark" ? NIGHT : PUFF + PUFF}<svg class="range" viewBox="${i * 1440 / all.length} 0 ${1440 / all.length} 240" preserveAspectRatio="none">${range(1)}${range(0)}</svg></div><h2>${esc(k)}</h2><ul>${gs.map(g => card(g, `<span class="top">${art(g)}${flame(g)}</span><span class="name">${label(g)}</span>`, tick(g))).join("")}</ul></section>`).join("") || nothing()}</main></div>`;

// Scales the games up until they fill the window, so 15 games don't sit small in an empty page. Phones keep their own size
const fit = () => {
  const m = document.querySelector("#view main"), D = document.documentElement; if (!m) return;
  m.style.zoom = ""; if (innerWidth <= 768) return;
  for (let z = 1.8; z > 1; z -= .05) { m.style.zoom = z; if (D.scrollHeight <= innerHeight + 1 && m.scrollWidth <= m.clientWidth + 1 && D.scrollWidth <= innerWidth) return; }
  m.style.zoom = "";
};
let drawn; // the day on the page
function render() { // rebuilds the page, keeping keyboard focus where it was
  const f = $("view").contains(document.activeElement) ? document.activeElement.dataset : {}, key = ["tick", "open", "panel"].find(k => f[k]);
  drawn = here(); $("view").innerHTML = html(); fit(); paint();
  if (key) $("view").querySelector(`[data-${key}="${f[key]}"]:not([tabindex="-1"])`)?.focus({ preventScroll: true });
}

/* ---- Input ---- */
document.addEventListener("change", e => { const id = e.target.dataset?.tick; if (id) setDone(games.get(id), e.target.checked); });
const opened = e => { const id = e.target.closest?.("[data-open]")?.dataset.open; if (id && state.list.includes(id)) setDone(games.get(id), true); };
document.addEventListener("auxclick", e => { if (e.button === 1) opened(e); }); // middle-click opens a tab too
document.addEventListener("click", e => {
  opened(e);
  const p = e.target.closest("[data-panel]")?.dataset.panel; if (p) openPanel(p);
});
panel.addEventListener("close", () => { hideToast(); $("view").querySelector(`[data-panel="${page}"]`)?.focus({ preventScroll: true }); }); // the page was redrawn behind it
// Press feedback only once a finger has settled, never while scrolling
let press = null;
const lift = () => { if (!press) return; clearTimeout(press.t); press.el.classList.remove("pressed"); press = null; };
document.addEventListener("pointerdown", e => { lift(); const el = e.target.closest("[data-press]"); if (!el) return; press = { el, x: e.clientX, y: e.clientY, t: setTimeout(() => el.classList.add("pressed"), 100) }; });
document.addEventListener("pointermove", e => { if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 8) lift(); });
document.addEventListener("pointerup", () => { if (!press) return; const { el } = press; clearTimeout(press.t); el.classList.add("pressed"); press = null; setTimeout(() => el.classList.remove("pressed"), 110); });
document.addEventListener("pointercancel", lift); document.addEventListener("scroll", lift, { passive: true, capture: true });

const reload = () => { // another tab may have changed it
  if (drag) return; const was = JSON.stringify(state); state = load() ?? state; index(); render();
  if (panel.open && !editing && !renaming && was !== JSON.stringify(state)) drawPanel();
};
document.addEventListener("visibilitychange", () => { if (!document.hidden) reload(); });
addEventListener("storage", reload); addEventListener("resize", () => { fit(); paint(); }); document.fonts.ready.then(() => { fit(); paint(); });
render();
setInterval(() => { // a new day redraws the page
  if (here() === drawn) return paint();
  render(); if (panel.open && page === "streaks" && !editing) drawPanel();
}, 1000);
