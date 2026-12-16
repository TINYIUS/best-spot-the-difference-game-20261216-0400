// main.js — boot, gallery, panel wiring, keyboard reticle, screenshot states.
import { SCENES, paintScene } from "./scenes.js";
import { W, H, finish } from "./paint.js";
import { Game } from "./game.js";
import { Effects } from "./effects.js";
import { playFind, playMiss, playHint, playTick, playWin, playLose } from "./audio.js";

const $ = (id) => document.getElementById(id);
const els = {
  hud: $("hud"), hudLevel: $("hud-level"), hudLeft: $("hud-left"),
  hudScore: $("hud-score"), hudCombo: $("hud-combo"),
  gallery: $("gallery"), cards: $("cards"), play: $("play"),
  panels: $("panels"), canvasA: $("canvas-a"), canvasB: $("canvas-b"),
  timerFill: $("timer-fill"), timerText: $("timer-text"),
  hint: $("btn-hint"), hintCount: $("hint-count"), dots: $("found-dots"),
  pause: $("btn-pause"), restart: $("btn-restart"), toGallery: $("btn-gallery"),
  message: $("message"), overlay: $("overlay"), overlayTitle: $("overlay-title"),
  overlayStars: $("overlay-stars"), overlayStats: $("overlay-stats"),
  next: $("btn-next"), replay: $("btn-replay"), overlayGallery: $("btn-overlay-gallery"),
};
const fx = new Effects($("fx"));
const params = new URLSearchParams(location.search);
const shotMode = params.get("shot");

let progress = loadProgress();
let sceneIndex = 0;
let game = null;
let reticle = { x: W / 2, y: H / 2, shown: false };
let lastFrame = performance.now();

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem("twin-postcards") || "{}");
  } catch {
    return {};
  }
}
function saveProgress() {
  try {
    localStorage.setItem("twin-postcards", JSON.stringify(progress));
  } catch { /* hosted copies may refuse storage; the game still plays */ }
}

function paintPanel(canvas, scene, variant) {
  const ctx = canvas.getContext("2d");
  paintScene(ctx, scene, variant);
  finish(ctx, scene.seed);
}

function starRow(n) {
  let html = "";
  for (let i = 0; i < 3; i++) html += i < n ? "★" : '<span class="dim">★</span>';
  return html;
}

function buildGallery() {
  els.cards.innerHTML = "";
  SCENES.forEach((scene, i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    const thumb = document.createElement("canvas");
    thumb.width = W; thumb.height = H;
    paintPanel(thumb, scene, 0);
    const title = document.createElement("div");
    title.className = "card-title";
    title.innerHTML = `<h3>${i + 1}. ${scene.title}</h3><span class="card-stars">${starRow(progress[scene.id]?.stars || 0)}</span>`;
    const meta = document.createElement("div");
    meta.className = "card-meta";
    const best = progress[scene.id]?.score;
    meta.textContent = scene.subtitle + (best ? ` · best ${best}` : "");
    card.append(thumb, title, meta);
    card.addEventListener("click", () => startLevel(i));
    els.cards.append(card);
  });
}

function showGallery() {
  game = null;
  els.play.hidden = true;
  els.overlay.hidden = true;
  els.hud.hidden = true;
  els.gallery.hidden = false;
  buildGallery();
}

function startLevel(i) {
  sceneIndex = i;
  const scene = SCENES[i];
  els.gallery.hidden = true;
  els.overlay.hidden = true;
  els.play.hidden = false;
  els.hud.hidden = false;
  paintPanel(els.canvasA, scene, 0);
  paintPanel(els.canvasB, scene, 1);
  els.hudLevel.textContent = `${i + 1} · ${scene.title}`;
  els.dots.innerHTML = scene.diffs.map(() => '<span class="dot"></span>').join("");
  reticle = { x: W / 2, y: H / 2, shown: false };
  game = new Game(scene, hooks);
  setMessage(`Find ${scene.diffs.length} differences between the twin postcards.`, "");
  requestAnimationFrame(() => fx.resize());
  game.start();
}

function setMessage(text, kind) {
  els.message.textContent = text;
  els.message.className = kind || "";
}

function bump(id) {
  const chip = $(id);
  chip.classList.remove("bump");
  void chip.offsetWidth;
  chip.classList.add("bump");
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function refreshHud() {
  if (!game) return;
  els.hudLeft.textContent = game.left;
  els.hudScore.textContent = game.score;
  els.hudCombo.textContent = `×${game.comboMultiplier.toFixed(1).replace(/\.0$/, "")}`;
  els.hintCount.textContent = `(${game.hintsLeft} left)`;
  els.hint.disabled = game.hintsLeft <= 0 || game.finished;
  els.pause.textContent = game.paused ? "Resume" : "Pause";
  [...els.dots.children].forEach((dot, i) => dot.classList.toggle("on", i < game.found.size));
  refreshClock();
}

function refreshClock() {
  if (!game) return;
  const frac = game.timeLeft / game.scene.time;
  els.timerFill.style.width = `${frac * 100}%`;
  els.timerFill.classList.toggle("low", game.timeLeft <= 30);
  els.timerText.textContent = formatTime(game.timeLeft);
  els.timerText.classList.toggle("low", game.timeLeft <= 10 && !game.finished);
}

// Scene coordinates -> overlay pixels for a given panel canvas.
function toOverlay(canvas, x, y) {
  const panelRect = canvas.getBoundingClientRect();
  const wrapRect = els.panels.getBoundingClientRect();
  return {
    x: panelRect.left - wrapRect.left + (x / W) * panelRect.width,
    y: panelRect.top - wrapRect.top + (y / H) * panelRect.height,
    scale: panelRect.width / W,
  };
}

const markerBorn = new Map();
function currentMarkers(now) {
  if (!game) return [];
  const markers = [];
  for (const d of game.scene.diffs) {
    if (!game.found.has(d.id)) continue;
    const born = markerBorn.get(d.id) ?? now;
    for (const canvas of [els.canvasA, els.canvasB]) {
      const p = toOverlay(canvas, d.x, d.y);
      markers.push({ x: p.x, y: p.y, r: Math.max(20, d.r * p.scale * 0.82), born });
    }
  }
  return markers;
}

const hooks = {
  onChange() { refreshHud(); },
  onClock() { refreshClock(); },
  onTick() { playTick(); },
  onFind(g, diff, points) {
    markerBorn.set(diff.id, performance.now());
    playFind(g.combo);
    for (const canvas of [els.canvasA, els.canvasB]) {
      const p = toOverlay(canvas, diff.x, diff.y);
      fx.burst(p.x, p.y, g.combo >= 3 ? "#e0a32e" : "#ffd98a");
    }
    const p = toOverlay(els.canvasB, diff.x, diff.y);
    fx.floatText(p.x, p.y - 34, `+${points}`);
    setMessage(g.left > 0 ? `${diff.label} — ${g.left} to go!` : `${diff.label}!`, "good");
    bump("chip-left"); bump("chip-score");
    if (g.combo >= 2) bump("chip-combo");
    refreshHud();
  },
  onMiss(g, x, y) {
    playMiss();
    const p = toOverlay(els.canvasA, x, y);
    fx.ripple(p.x, p.y);
    const q = toOverlay(els.canvasB, x, y);
    fx.ripple(q.x, q.y);
    els.panels.classList.remove("shake");
    void els.panels.offsetWidth;
    els.panels.classList.add("shake");
    setMessage("Not a difference — 3 seconds gone, combo reset.", "bad");
    refreshHud();
  },
  onHint(g, diff) {
    playHint();
    for (const canvas of [els.canvasA, els.canvasB]) {
      const p = toOverlay(canvas, diff.x, diff.y);
      fx.showHint(p.x, p.y, Math.max(30, diff.r * p.scale));
    }
    setMessage("The gold ring is hiding something…", "");
    refreshHud();
  },
  onFinish(g, won) {
    refreshHud();
    if (won) {
      playWin();
      const stars = g.stars();
      const prev = progress[g.scene.id] || { stars: 0, score: 0 };
      progress[g.scene.id] = {
        stars: Math.max(prev.stars, stars),
        score: Math.max(prev.score, g.score),
      };
      saveProgress();
      showOverlay(true, stars);
    } else {
      playLose();
      showOverlay(false, 0);
    }
  },
};

function showOverlay(won, stars) {
  const g = game;
  els.overlayTitle.textContent = won
    ? (sceneIndex === SCENES.length - 1 ? "Every postcard solved!" : "Postcard complete!")
    : "Out of time";
  els.overlayStars.innerHTML = won ? starRow(stars) : "";
  const rows = [
    ["Differences found", `${g.found.size} of ${g.total}`],
    ["Time left", formatTime(g.timeLeft)],
    ["Best combo", `×${(1 + Math.min(g.bestCombo, 10) * 0.5).toFixed(1).replace(/\.0$/, "")}`],
    ["Wrong clicks", g.misses],
    ["Hints used", g.hintsUsed],
    ["Score", g.score],
  ];
  els.overlayStats.innerHTML = rows
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  els.next.hidden = !won || sceneIndex >= SCENES.length - 1;
  els.overlay.hidden = false;
}

// ---- input: clicks on either panel, keyboard reticle, buttons ----
function panelClick(canvas, event) {
  if (!game) return;
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * W;
  const y = ((event.clientY - rect.top) / rect.height) * H;
  game.mark(x, y);
}
els.canvasA.addEventListener("click", (e) => panelClick(els.canvasA, e));
els.canvasB.addEventListener("click", (e) => panelClick(els.canvasB, e));

els.hint.addEventListener("click", () => game && game.hint());
els.pause.addEventListener("click", () => {
  if (!game) return;
  const paused = game.togglePause();
  setMessage(paused ? "Paused. The postcards wait." : "Back to the hunt!", "");
  refreshHud();
});
els.restart.addEventListener("click", () => startLevel(sceneIndex));
els.toGallery.addEventListener("click", showGallery);
els.next.addEventListener("click", () => startLevel(sceneIndex + 1));
els.replay.addEventListener("click", () => startLevel(sceneIndex));
els.overlayGallery.addEventListener("click", showGallery);

window.addEventListener("keydown", (event) => {
  if (!game || els.play.hidden) return;
  const step = event.shiftKey ? 26 : 11;
  const moves = {
    ArrowLeft: [-step, 0], ArrowRight: [step, 0],
    ArrowUp: [0, -step], ArrowDown: [0, step],
  };
  if (moves[event.key]) {
    reticle.shown = true;
    reticle.x = Math.min(W - 8, Math.max(8, reticle.x + moves[event.key][0]));
    reticle.y = Math.min(H - 8, Math.max(8, reticle.y + moves[event.key][1]));
    event.preventDefault();
  } else if (event.key === "Enter" || event.key === " ") {
    if (reticle.shown) { game.mark(reticle.x, reticle.y); event.preventDefault(); }
  } else if (event.key === "h" || event.key === "H") {
    game.hint();
  } else if (event.key === "p" || event.key === "P" || event.key === "Escape") {
    els.pause.click();
  } else if (event.key === "r" || event.key === "R") {
    startLevel(sceneIndex);
  }
});
window.addEventListener("resize", () => fx.resize());

// ---- render loop: clock, markers and effects ----
function frame(now) {
  const dt = shotMode ? 0 : Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (game && !els.play.hidden) {
    if (!shotMode) game.tick(dt);
    if (reticle.shown) {
      const p = toOverlay(els.canvasA, reticle.x, reticle.y);
      fx.reticle = { x: p.x, y: p.y };
    } else {
      fx.reticle = null;
    }
    fx.draw(now, dt, currentMarkers(now));
  }
  requestAnimationFrame(frame);
}

// ---- screenshot states: ?shot=cover|gallery|hint|win freezes a real round ----
function setupShot() {
  if (shotMode === "gallery") {
    progress = {
      harbor: { stars: 3, score: 1240 },
      alpine: { stars: 2, score: 980 },
      market: { stars: 1, score: 760 },
    };
    showGallery();
    return;
  }
  if (shotMode === "cover") {
    startLevel(2); // Night Market, mid-hunt
    freezeRound(["lantern", "awning", "sign"], 107, 1150, 3,
      "The sign swapped star for moon — 4 to go!");
    return;
  }
  if (shotMode === "hint") {
    startLevel(3); // Coral Reef with the hint ring showing
    freezeRound(["fish-color", "turtle-spots"], 96, 640, 2,
      "The gold ring is hiding something…");
    const diff = game.scene.diffs.find((d) => d.id === "bubbles");
    fx.resize();
    for (const canvas of [els.canvasA, els.canvasB]) {
      const p = toOverlay(canvas, diff.x, diff.y);
      fx.showHint(p.x, p.y, Math.max(34, diff.r * p.scale * 1.25));
    }
    for (const ring of fx.hintRings) ring.life = 0.35;
    return;
  }
  if (shotMode === "win") {
    startLevel(5); // Winter Fair, just solved
    freezeRound(game.scene.diffs.map((d) => d.id), 74, 2380, 6, "Every difference found — the twins match at last!");
    game.bestCombo = 6; game.misses = 1; game.hintsUsed = 0; game.hintsLeft = 3;
    game.finished = true; game.playing = false;
    refreshHud();
    showOverlay(true, 3);
    return;
  }
  showGallery();
}

function freezeRound(foundIds, timeLeft, score, combo, message) {
  const born = performance.now() - 2000;
  for (const id of foundIds) {
    game.found.add(id);
    markerBorn.set(id, born);
  }
  game.timeLeft = timeLeft;
  game.score = score;
  game.combo = combo;
  game.bestCombo = combo;
  game.hintsLeft = 2;
  game.hintsUsed = 1;
  refreshHud();
  if (message) setMessage(message, "good");
}

setupShot();
requestAnimationFrame(frame);
