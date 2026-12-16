// game.js — one postcard round: timer, combo scoring, hints, win and lose.
// Pure state plus callbacks; main.js owns the DOM and the canvases.
export class Game {
  constructor(scene, hooks) {
    this.scene = scene;
    this.hooks = hooks;
    this.reset();
  }

  reset() {
    this.found = new Set();
    this.timeLeft = this.scene.time;
    this.score = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.misses = 0;
    this.hintsLeft = 3;
    this.hintsUsed = 0;
    this.playing = false;
    this.paused = false;
    this.finished = false;
    this.lastTickSecond = Math.ceil(this.timeLeft);
  }

  get total() { return this.scene.diffs.length; }
  get left() { return this.total - this.found.size; }
  get comboMultiplier() { return 1 + Math.min(this.combo, 10) * 0.5; }

  start() {
    this.playing = true;
    this.hooks.onChange(this);
  }

  // Advance the clock; returns true while the round is still live.
  tick(dt) {
    if (!this.playing || this.paused || this.finished) return false;
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    const second = Math.ceil(this.timeLeft);
    if (second !== this.lastTickSecond) {
      this.lastTickSecond = second;
      if (second <= 10 && second > 0) this.hooks.onTick(second);
    }
    if (this.timeLeft <= 0) {
      this.finish(false);
      return false;
    }
    this.hooks.onClock(this);
    return true;
  }

  // A click in scene coordinates. Returns "found" | "miss" | "already" | null.
  mark(x, y) {
    if (!this.playing || this.paused || this.finished) return null;
    let best = null;
    let bestDist = Infinity;
    for (const d of this.scene.diffs) {
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist < bestDist) { bestDist = dist; best = d; }
    }
    if (best && bestDist <= best.r + 14) {
      if (this.found.has(best.id)) return "already";
      this.found.add(best.id);
      this.combo += 1;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      const points = Math.round(100 * this.comboMultiplier);
      this.score += points;
      this.hooks.onFind(this, best, points);
      if (this.left === 0) this.finish(true);
      else this.hooks.onChange(this);
      return "found";
    }
    this.misses += 1;
    this.combo = 0;
    this.timeLeft = Math.max(0, this.timeLeft - 3);
    this.hooks.onMiss(this, x, y);
    if (this.timeLeft <= 0) this.finish(false);
    else this.hooks.onChange(this);
    return "miss";
  }

  // Reveal a ring around one unfound difference; costs score, not time.
  hint() {
    if (!this.playing || this.paused || this.finished || this.hintsLeft <= 0) return null;
    const remaining = this.scene.diffs.filter((d) => !this.found.has(d.id));
    if (!remaining.length) return null;
    const pick = remaining[Math.floor(Math.random() * remaining.length)];
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score - 60);
    this.combo = 0;
    this.hooks.onHint(this, pick);
    this.hooks.onChange(this);
    return pick;
  }

  togglePause() {
    if (!this.playing || this.finished) return this.paused;
    this.paused = !this.paused;
    this.hooks.onChange(this);
    return this.paused;
  }

  finish(won) {
    this.finished = true;
    this.playing = false;
    if (won) this.score += Math.round(this.timeLeft) * 8;
    this.hooks.onFinish(this, won);
  }

  // 1–3 stars: finishing at all, then speed and cleanliness.
  stars() {
    if (this.left > 0) return 0;
    let stars = 1;
    if (this.timeLeft >= this.scene.time * 0.28) stars += 1;
    if (this.misses <= 2 && this.hintsUsed === 0) stars += 1;
    return stars;
  }
}
