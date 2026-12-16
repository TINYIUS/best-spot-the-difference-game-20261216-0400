// paint.js — canvas primitives and the seeded detail scatter every scene shares.
// Both panels are painted by the same code with the same seed, so they match
// stroke for stroke except where a scene deliberately changes an element.

export const W = 640;
export const H = 480;

// Deterministic PRNG (mulberry32): same seed, same scatter, both panels.
export function rng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

// Soft paper grain + vignette, identical on both panels: the postcard feel.
export function finish(ctx, seed) {
  const rand = rng(seed * 7919 + 13);
  ctx.save();
  for (let i = 0; i < 900; i++) {
    const x = rand() * W, y = rand() * H;
    ctx.fillStyle = rand() > 0.5 ? "rgba(255,250,235,0.05)" : "rgba(60,40,20,0.045)";
    ctx.fillRect(x, y, 1.6, 1.6);
  }
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.86);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(43,30,16,0.20)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

// A little bird: two arcs. Used by several skies.
export function bird(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.4, s * 0.16);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x - s * 0.55, y, s * 0.55, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + s * 0.55, y, s * 0.55, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 13 * s, color);
  ellipse(ctx, x - 22 * s, y + 4 * s, 22 * s, 10 * s, color);
  ellipse(ctx, x + 24 * s, y + 4 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 2 * s, y - 8 * s, 20 * s, 12 * s, color);
}

export function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

// Pine tree with layered branches and a dusting of snow or light.
export function pine(ctx, x, y, h, dark, light) {
  ctx.fillStyle = "#5a4030";
  ctx.fillRect(x - h * 0.03, y - h * 0.14, h * 0.06, h * 0.14);
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const ty = y - h * 0.1 - (h * 0.78 * i) / tiers;
    const tw = h * 0.34 * (1 - i / (tiers + 1.4));
    poly(ctx, [[x - tw, ty], [x + tw, ty], [x, ty - h * 0.34]], i % 2 ? dark : light);
  }
}

export function windowPane(ctx, x, y, w, h, lit) {
  roundRect(ctx, x, y, w, h, 2, lit ? "#ffd98a" : "#39505e");
  if (lit) glow(ctx, x + w / 2, y + h / 2, w * 1.5, "rgba(255,205,110,0.35)");
  line(ctx, x + w / 2, y, x + w / 2, y + h, "rgba(70,50,30,0.55)", 1.6);
  line(ctx, x, y + h / 2, x + w, y + h / 2, "rgba(70,50,30,0.55)", 1.6);
}
