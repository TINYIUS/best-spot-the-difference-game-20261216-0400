// scenes.js — the six postcards. Each scene paints itself twice from the same
// seed; `alt(id)` is true only on postcard B, and only for the listed
// differences, so the pair is identical everywhere else by construction.
import { W, H, rng, sky, glow, circle, ellipse, poly, line, roundRect, bird, cloud, star, pine, windowPane } from "./paint.js";

/* ---------------- 1 · Harbor Dawn (5 differences) ---------------- */
function paintHarbor(ctx, alt) {
  sky(ctx, [[0, "#f9d976"], [0.45, "#f6a86b"], [0.62, "#e87a5d"], [1, "#7fb2b0"]]);
  glow(ctx, 520, 112, 150, "rgba(255,214,130,0.55)");
  circle(ctx, 520, 112, 38, "#fff3c4");
  circle(ctx, 520, 112, 31, "#ffe89a");
  cloud(ctx, 185, 68, 1.05, "rgba(255,240,220,0.92)");
  cloud(ctx, 400, 150, 0.7, "rgba(255,232,205,0.85)");
  if (alt("cloud")) cloud(ctx, 292, 44, 0.55, "rgba(255,240,220,0.9)");
  const gulls = [[352, 92, 11], [408, 66, 9], [300, 128, 10.5], [452, 118, 10]];
  gulls.forEach(([x, y, s], i) => { if (!(alt("gull") && i === 2)) bird(ctx, x, y, s, "#5d4a3a"); });

  // sea
  const sea = ctx.createLinearGradient(0, 298, 0, H);
  sea.addColorStop(0, "#e8906a"); sea.addColorStop(0.25, "#5e9ea6"); sea.addColorStop(1, "#2e6b7a");
  ctx.fillStyle = sea; ctx.fillRect(0, 298, W, H - 298);
  const rand = rng(101);
  for (let i = 0; i < 130; i++) {
    const y = 306 + rand() * 150, x = rand() * W, len = 8 + rand() * 26;
    line(ctx, x, y, x + len, y, rand() > 0.72 ? "rgba(255,220,160,0.5)" : "rgba(220,245,245,0.28)", 2);
  }
  // sun glitter path
  for (let i = 0; i < 46; i++) {
    const y = 304 + rand() * 140;
    line(ctx, 520 - 34 + rand() * 68, y, 520 - 20 + rand() * 40, y, "rgba(255,226,150,0.65)", 2.4);
  }

  // lighthouse on its rock
  poly(ctx, [[28, 322], [66, 292], [128, 292], [168, 322], [150, 340], [46, 340]], "#6b5a52");
  poly(ctx, [[52, 322], [84, 300], [120, 322]], "#7d6a60");
  const stripe = alt("stripe") ? "#1f7a6d" : "#c8502e";
  poly(ctx, [[76, 296], [120, 296], [114, 238], [82, 238]], "#fdf6e7");
  poly(ctx, [[80, 266], [116, 266], [114, 238], [82, 238]], stripe);
  poly(ctx, [[84, 212], [112, 212], [114, 238], [82, 238]], "#fdf6e7");
  poly(ctx, [[86, 188], [110, 188], [112, 212], [84, 212]], stripe);
  roundRect(ctx, 82, 176, 32, 14, 3, "#4a3b33");
  roundRect(ctx, 88, 152, 20, 26, 3, "#ffd98a");
  glow(ctx, 98, 165, 52, "rgba(255,215,130,0.5)");
  poly(ctx, [[84, 152], [112, 152], [98, 132]], "#8c3b26");
  roundRect(ctx, 92, 272, 12, 24, 5, "#4a3b33");

  // boats
  boat(ctx, 300, 338, 1.15, "#8c4a2f", "#fdf6e7", !alt("sail-star"));
  boat(ctx, 478, 368, 0.8, "#2e6b7a", "#f6d8a8", false);
  boat(ctx, 196, 386, 0.62, "#5d4a3a", "#f3e3c6", false);

  // dock foreground
  ctx.fillStyle = "#7a5a40"; ctx.fillRect(0, 432, W, 48);
  for (let x = 0; x < W; x += 46) line(ctx, x, 432, x, 480, "rgba(60,40,24,0.5)", 3);
  line(ctx, 0, 432, W, 432, "#5d4230", 4);
  crate(ctx, 36, 392, 44); crate(ctx, 84, 392, 44); crate(ctx, 60, 350, 42);
  barrel(ctx, 140, 396, "#a06a42"); barrel(ctx, 178, 400, "#8c5a38");
  // lamp post
  line(ctx, 588, 432, 588, 330, "#3d3330", 6);
  line(ctx, 588, 330, 562, 330, "#3d3330", 5);
  const lit = !alt("lamp");
  circle(ctx, 556, 342, 11, lit ? "#ffe9a8" : "#9aa5a0");
  if (lit) glow(ctx, 556, 342, 58, "rgba(255,222,140,0.55)");
  poly(ctx, [[542, 334], [570, 334], [556, 318]], "#3d3330");
  // rope coil + bucket
  ctx.strokeStyle = "#c9a86a"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(452, 452, 30, 10, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(452, 448, 20, 7, 0, 0, Math.PI * 2); ctx.stroke();
  poly(ctx, [[502, 430], [530, 430], [526, 458], [506, 458]], "#b5542f");
}
function boat(ctx, x, y, s, hull, sail, withStar) {
  line(ctx, x, y - 74 * s, x, y - 6 * s, "#4a3b33", 3.4 * s);
  poly(ctx, [[x + 3 * s, y - 72 * s], [x + 3 * s, y - 12 * s], [x + 44 * s, y - 12 * s]], sail);
  poly(ctx, [[x - 3 * s, y - 64 * s], [x - 3 * s, y - 12 * s], [x - 32 * s, y - 12 * s]], "#f0dfC0");
  if (withStar) star(ctx, x + 17 * s, y - 34 * s, 9 * s, "#c8502e");
  poly(ctx, [[x - 40 * s, y - 8 * s], [x + 48 * s, y - 8 * s], [x + 34 * s, y + 10 * s], [x - 26 * s, y + 10 * s]], hull);
  ellipse(ctx, x + 4 * s, y + 16 * s, 46 * s, 5 * s, "rgba(255,240,210,0.35)");
}
function crate(ctx, x, y, s) {
  ctx.fillStyle = "#b08254"; ctx.fillRect(x, y, s, s);
  ctx.strokeStyle = "#7a5a38"; ctx.lineWidth = 3; ctx.strokeRect(x + 2, y + 2, s - 4, s - 4);
  line(ctx, x, y, x + s, y + s, "#7a5a38", 2.4);
  line(ctx, x + s, y, x, y + s, "#7a5a38", 2.4);
}
function barrel(ctx, x, y, color) {
  ellipse(ctx, x, y, 17, 7, color);
  ctx.fillStyle = color; ctx.fillRect(x - 17, y, 34, 34);
  ellipse(ctx, x, y + 34, 17, 7, color);
  line(ctx, x - 17, y + 9, x + 17, y + 9, "rgba(60,40,24,0.6)", 3);
  line(ctx, x - 17, y + 25, x + 17, y + 25, "rgba(60,40,24,0.6)", 3);
}

/* ---------------- 2 · Alpine Village (6 differences) ---------------- */
function paintAlpine(ctx, alt) {
  sky(ctx, [[0, "#2c3e63"], [0.5, "#5a6fa3"], [0.78, "#c98a7d"], [1, "#e8b48f"]]);
  const rand = rng(202);
  for (let i = 0; i < 90; i++) circle(ctx, rand() * W, rand() * 190, rand() * 1.6 + 0.5, "rgba(255,248,225,0.85)");
  // moon: full on A, crescent on B
  glow(ctx, 548, 74, 74, "rgba(255,240,200,0.4)");
  circle(ctx, 548, 74, 27, "#fdf3d0");
  circle(ctx, 538, 66, 5, "#e8d9ae"); circle(ctx, 558, 84, 4, "#e8d9ae");
  if (alt("moon")) circle(ctx, 562, 64, 23, "#33477a");
  // peaks
  peak(ctx, -30, 320, 300, 210, "#46598a", alt("flag"));
  peak(ctx, 180, 330, 340, 260, "#3a4c7c", false);
  peak(ctx, 420, 320, 300, 190, "#4d6194", false);
  // snowy ground
  const g = ctx.createLinearGradient(0, 330, 0, H);
  g.addColorStop(0, "#f4ecfa"); g.addColorStop(1, "#cfd8ef");
  ctx.fillStyle = g; ctx.fillRect(0, 330, W, H - 330);
  ellipse(ctx, 120, 356, 190, 26, "rgba(255,255,255,0.55)");
  ellipse(ctx, 520, 372, 210, 30, "rgba(255,255,255,0.45)");
  // cabins
  cabin(ctx, 66, 402, 1.0, "#7a4a34", alt("window"));
  cabin(ctx, 252, 416, 1.18, "#6b4030", false);
  cabin(ctx, 452, 404, 0.92, "#84543a", false);
  smoke(ctx, 316, 322, alt("smoke") ? 2 : 3);
  smoke(ctx, 118, 338, 2);
  // pines
  pine(ctx, 30, 420, 120, "#274d43", "#31685a");
  pine(ctx, 206, 428, 96, "#274d43", "#31685a");
  pine(ctx, 414, 424, 108, "#274d43", "#31685a");
  pine(ctx, 596, 428, 128, "#22453c", "#2c5f52");
  if (alt("sapling")) pine(ctx, 556, 448, 52, "#31685a", "#3d7d6b");
  // sled in the foreground
  const sled = alt("sled") ? "#1f7a6d" : "#c8502e";
  ctx.strokeStyle = sled; ctx.lineWidth = 6; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(238, 462); ctx.lineTo(330, 462); ctx.quadraticCurveTo(352, 462, 350, 446); ctx.stroke();
  line(ctx, 252, 462, 252, 448, sled, 5); line(ctx, 318, 462, 318, 448, sled, 5);
  roundRect(ctx, 242, 438, 92, 11, 5, sled);
  roundRect(ctx, 262, 420, 44, 20, 6, "#e0a32e");
  // falling snow
  for (let i = 0; i < 70; i++) circle(ctx, rand() * W, rand() * H, rand() * 2 + 0.8, "rgba(255,255,255,0.75)");
  // footprints
  for (let i = 0; i < 7; i++) ellipse(ctx, 120 + i * 26, 458 - (i % 2) * 7, 6, 3.4, "rgba(150,165,205,0.55)", 0.4);
}
function peak(ctx, x, base, w, h, color, withFlag) {
  poly(ctx, [[x, base], [x + w / 2, base - h], [x + w, base]], color);
  const cx = x + w / 2, cy = base - h;
  poly(ctx, [[cx - w * 0.14, cy + h * 0.3], [cx, cy], [cx + w * 0.14, cy + h * 0.3],
             [cx + w * 0.05, cy + h * 0.22], [cx, cy + h * 0.3], [cx - w * 0.06, cy + h * 0.2]], "#f7f2fc");
  if (withFlag) {
    line(ctx, cx, cy, cx, cy - 26, "#3d3330", 3);
    poly(ctx, [[cx, cy - 26], [cx + 24, cy - 19], [cx, cy - 12]], "#c8502e");
  }
}
function cabin(ctx, x, y, s, wall, darkWindow) {
  ctx.fillStyle = wall; ctx.fillRect(x, y - 62 * s, 104 * s, 62 * s);
  for (let i = 1; i < 4; i++) line(ctx, x, y - 62 * s + i * 15 * s, x + 104 * s, y - 62 * s + i * 15 * s, "rgba(40,24,16,0.35)", 2);
  poly(ctx, [[x - 12 * s, y - 58 * s], [x + 52 * s, y - 104 * s], [x + 116 * s, y - 58 * s]], "#4a3428");
  poly(ctx, [[x - 12 * s, y - 58 * s], [x + 52 * s, y - 104 * s], [x + 116 * s, y - 58 * s],
             [x + 104 * s, y - 58 * s], [x + 52 * s, y - 94 * s], [x, y - 58 * s]], "#f7f2fc");
  ctx.fillStyle = "#5a4030"; ctx.fillRect(x + 76 * s, y - 96 * s, 14 * s, 30 * s);
  windowPane(ctx, x + 12 * s, y - 48 * s, 22 * s, 24 * s, !darkWindow);
  windowPane(ctx, x + 68 * s, y - 48 * s, 22 * s, 24 * s, true);
  roundRect(ctx, x + 42 * s, y - 42 * s, 20 * s, 42 * s, 8 * s, "#3d2a20");
  circle(ctx, x + 57 * s, y - 20 * s, 2.4 * s, "#e0a32e");
}
function smoke(ctx, x, y, rings) {
  for (let i = 0; i < rings; i++) {
    ctx.strokeStyle = `rgba(240,238,248,${0.75 - i * 0.18})`;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(x + i * 13, y - i * 17, 7 + i * 3.4, 0, Math.PI * 2);
    ctx.stroke();
  }
}

/* ---------------- 3 · Night Market (7 differences) ---------------- */
function paintMarket(ctx, alt) {
  sky(ctx, [[0, "#1d2440"], [0.55, "#3a3560"], [0.82, "#7a4a63"], [1, "#a85f52"]]);
  const rand = rng(303);
  for (let i = 0; i < 70; i++) circle(ctx, rand() * W, rand() * 150, rand() * 1.5 + 0.5, "rgba(255,248,225,0.8)");
  glow(ctx, 76, 62, 60, "rgba(255,240,200,0.35)");
  circle(ctx, 76, 62, 22, "#fdf3d0");
  circle(ctx, 86, 54, 19, "#232a4a");
  // rooftops silhouette
  poly(ctx, [[0, 210], [70, 168], [150, 210], [230, 176], [330, 210], [430, 170], [520, 210], [590, 182], [640, 210], [640, 480], [0, 480]], "#2a2444");
  for (let i = 0; i < 26; i++) {
    const x = rand() * W, y = 196 + rand() * 40;
    ctx.fillStyle = rand() > 0.4 ? "rgba(255,214,140,0.85)" : "rgba(120,130,170,0.5)";
    ctx.fillRect(x, y, 7, 9);
  }
  // lantern strings
  lanternString(ctx, -10, 96, 330, 150, 7, alt("lantern"));
  lanternString(ctx, 310, 140, 650, 92, 7, false);
  lanternString(ctx, 60, 176, 580, 196, 9, false);
  // ground
  ctx.fillStyle = "#4a3550"; ctx.fillRect(0, 408, W, 72);
  for (let i = 0; i < 40; i++) ellipse(ctx, rand() * W, 414 + rand() * 58, 16 + rand() * 22, 4, "rgba(255,205,150,0.10)");
  // stalls
  stall(ctx, 26, 408, "#c8502e", "#f3e3c6", alt("awning"));
  stall(ctx, 238, 416, "#1f7a6d", "#f6d8a8", false, alt("stall-jars"));
  stall(ctx, 450, 408, "#7a4a8c", "#f3e3c6", false);
  // fruit crates
  fruitCrate(ctx, 52, 408, "#e07b39", alt("fruit") ? 5 : 8);
  fruitCrate(ctx, 128, 412, "#c93b4a", 7);
  fruitCrate(ctx, 486, 410, "#e0a32e", 8);
  fruitCrate(ctx, 560, 414, "#7ab648", 6);
  // hanging sign: star on A, moon on B
  line(ctx, 320, 238, 320, 262, "#2c2440", 4);
  roundRect(ctx, 288, 262, 64, 52, 8, "#5a4030");
  roundRect(ctx, 293, 267, 54, 42, 6, "#6d4e38");
  if (alt("sign")) { circle(ctx, 320, 288, 13, "#ffd98a"); circle(ctx, 327, 283, 11, "#6d4e38"); }
  else star(ctx, 320, 288, 15, "#ffd98a");
  // cat on the middle crate, bell on its collar
  cat(ctx, 196, 398, !alt("cat-bell"));
  // paper umbrella leaning by the right stall (shifted on postcard B)
  const ux = alt("umbrella") ? 596 : 618;
  poly(ctx, [[ux, 330], [ux - 46, 392], [ux + 22, 392]], "#c93b4a");
  for (let i = 0; i < 5; i++) line(ctx, ux, 330, ux - 40 + i * 15, 392, "rgba(255,240,220,0.5)", 2);
  line(ctx, ux, 330, ux - 12, 428, "#4a3428", 4);
}
function lanternString(ctx, x1, y1, x2, y2, n, swapOne) {
  ctx.strokeStyle = "rgba(20,16,36,0.8)"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 34, x2, y2); ctx.stroke();
  const colors = ["#e85447", "#f2a541", "#e8d44d", "#4db6a2", "#e87ab0"];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 34) + t * t * y2;
    let color = colors[i % colors.length];
    if (swapOne && i === 3) color = "#4d7de8";
    glow(ctx, x, y + 16, 30, "rgba(255,200,110,0.30)");
    ellipse(ctx, x, y + 16, 11, 14, color);
    line(ctx, x - 10, y + 16, x + 10, y + 16, "rgba(90,40,20,0.45)", 2);
    ctx.fillStyle = "#8c6a2f"; ctx.fillRect(x - 5, y + 1, 10, 4); ctx.fillRect(x - 5, y + 28, 10, 4);
    line(ctx, x, y + 32, x, y + 40, "#e8d44d", 2.4);
  }
}
function stall(ctx, x, groundY, awning, trim, plainAwning, swapJar = false) {
  ctx.fillStyle = "#5a4030"; ctx.fillRect(x + 6, groundY - 92, 8, 92); ctx.fillRect(x + 146, groundY - 92, 8, 92);
  ctx.fillStyle = "#6d4e38"; ctx.fillRect(x, groundY - 58, 160, 14);
  ctx.fillStyle = "#54382a"; ctx.fillRect(x + 4, groundY - 44, 152, 44);
  // jars and bottles on the counter
  const rand = rng(x * 3 + 7);
  for (let i = 0; i < 6; i++) {
    const jx = x + 14 + i * 24, jh = 20 + rand() * 14;
    const jarColor = swapJar && i === 2 ? "#4d7de8" : ["#c96a4a", "#4db6a2", "#e0a32e", "#a85f8c"][i % 4];
    roundRect(ctx, jx, groundY - 58 - jh, 15, jh, 4, jarColor);
    ctx.fillStyle = "#3d2a20"; ctx.fillRect(jx + 3, groundY - 62 - jh, 9, 5);
  }
  // scalloped awning
  poly(ctx, [[x - 12, groundY - 118], [x + 80, groundY - 152], [x + 172, groundY - 118]], awning);
  if (!plainAwning) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - 12, groundY - 118); ctx.lineTo(x + 80, groundY - 152); ctx.lineTo(x + 172, groundY - 118);
    ctx.closePath(); ctx.clip();
    ctx.fillStyle = trim;
    for (let i = 0; i < 6; i++) ctx.fillRect(x + 2 + i * 30, groundY - 156, 14, 44);
    ctx.restore();
  }
  for (let i = 0; i < 7; i++) circle(ctx, x + 2 + i * 26, groundY - 118, 10, trim);
  for (let i = 0; i < 7; i++) circle(ctx, x + 2 + i * 26, groundY - 121, 10, awning);
}
function fruitCrate(ctx, x, y, color, count) {
  ctx.fillStyle = "#8a6238"; ctx.fillRect(x, y - 26, 64, 26);
  line(ctx, x, y - 17, x + 64, y - 17, "rgba(60,40,24,0.55)", 3);
  line(ctx, x, y - 8, x + 64, y - 8, "rgba(60,40,24,0.55)", 3);
  const spots = [[12, -30], [28, -34], [44, -30], [56, -27], [20, -40], [38, -42], [52, -38], [30, -28]];
  for (let i = 0; i < count; i++) {
    circle(ctx, x + spots[i][0], y + spots[i][1], 8.5, color);
    circle(ctx, x + spots[i][0] - 3, y + spots[i][1] - 3, 2.6, "rgba(255,255,255,0.55)");
  }
}
function cat(ctx, x, y, withBell) {
  ellipse(ctx, x, y, 21, 13, "#5b5474");
  circle(ctx, x + 19, y - 10, 11, "#5b5474");
  poly(ctx, [[x + 11, y - 17], [x + 14, y - 27], [x + 19, y - 18]], "#5b5474");
  poly(ctx, [[x + 21, y - 19], [x + 27, y - 27], [x + 29, y - 16]], "#5b5474");
  ctx.strokeStyle = "#5b5474"; ctx.lineWidth = 6; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 19, y + 2); ctx.quadraticCurveTo(x - 36, y - 6, x - 30, y - 24); ctx.stroke();
  circle(ctx, x + 22, y - 11, 1.9, "#ffd98a"); circle(ctx, x + 27, y - 11, 1.9, "#ffd98a");
  line(ctx, x + 12, y - 2, x + 27, y - 3, "#c8502e", 4);
  if (withBell) circle(ctx, x + 20, y + 3, 4.2, "#e0a32e");
}

/* ---------------- 4 · Coral Reef (8 differences) ---------------- */
function paintReef(ctx, alt) {
  sky(ctx, [[0, "#7fd4d9"], [0.4, "#3fa7bd"], [0.75, "#226d8c"], [1, "#174e6e"]]);
  // light rays
  ctx.save();
  ctx.globalAlpha = 0.16; ctx.fillStyle = "#eafff5";
  for (const [x, w] of [[90, 60], [240, 90], [420, 55], [540, 80]]) {
    poly(ctx, [[x, 0], [x + w, 0], [x + w + 90, 480], [x + 40, 480]], "#eafff5");
  }
  ctx.restore();
  const rand = rng(404);
  for (let i = 0; i < 60; i++) circle(ctx, rand() * W, rand() * H, rand() * 1.8 + 0.6, "rgba(235,255,250,0.5)");
  // distant reef silhouettes
  poly(ctx, [[0, 480], [0, 380], [90, 350], [170, 392], [260, 360], [380, 398], [480, 356], [570, 390], [640, 366], [640, 480]], "rgba(20,80,105,0.55)");
  // sandy floor
  const sand = ctx.createLinearGradient(0, 416, 0, H);
  sand.addColorStop(0, "#e8d9a8"); sand.addColorStop(1, "#c9b078");
  ctx.fillStyle = sand; ctx.fillRect(0, 428, W, 52);
  ellipse(ctx, 160, 430, 220, 16, "#e8d9a8"); ellipse(ctx, 500, 434, 200, 15, "#e2cf9c");
  // corals and seaweed
  coral(ctx, 66, 448, "#e87ab0", 1.15);
  coral(ctx, 556, 452, "#f28c5a", 1.0);
  if (!alt("coral")) coral(ctx, 150, 458, "#b07fe8", 0.7);
  seaweed(ctx, 104, 470, 92, "#2e8c6a"); seaweed(ctx, 596, 472, 110, "#27795c");
  seaweed(ctx, 470, 474, 64, "#35a37c"); seaweed(ctx, 238, 476, 56, "#2e8c6a");
  anemone(ctx, 330, 452, "#e87ab0"); anemone(ctx, 428, 460, "#f2a541");
  // treasure chest with a gem
  chest(ctx, 268, 448, alt("gem") ? "#4db6a2" : "#e85447");
  // shell with pearl: open on A, closed on B
  shell(ctx, 512, 456, !alt("pearl"));
  if (!alt("starfish")) star(ctx, 196, 452, 17, "#f28c5a");
  star(ctx, 392, 464, 12, "#e87ab0");
  // turtle
  turtle(ctx, 452, 150, alt("turtle-spots") ? 3 : 5);
  // jellyfish
  jelly(ctx, 120, 108, "#e8a2d8"); jelly(ctx, 566, 84, "#9fd8e8");
  // fish school
  const school = [[210, 120], [248, 102], [286, 122], [228, 148], [268, 150], [306, 140], [190, 150], [330, 112]];
  school.forEach(([x, y], i) => {
    if (alt("school") && i === 6) return;
    fish(ctx, x, y, 0.72, i === 2 && alt("fish-color") ? "#4d7de8" : "#f2a541", 1);
  });
  fish(ctx, 96, 238, 1.25, "#e85447", 1);
  fish(ctx, 548, 262, 1.1, "#e8d44d", -1);
  fish(ctx, 356, 238, 0.9, "#4db6a2", 1);
  // bubbles
  const bubbles = alt("bubbles") ? 5 : 8;
  for (let i = 0; i < bubbles; i++) {
    const bx = 128 + (i % 3) * 13, by = 212 - i * 17;
    ctx.strokeStyle = "rgba(235,255,250,0.8)"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(bx, by, 4 + (i % 3) * 1.8, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, bx - 2, by - 2, 1.4, "rgba(255,255,255,0.9)");
  }
}
function fish(ctx, x, y, s, color, dir) {
  ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
  ellipse(ctx, 0, 0, 21, 11, color);
  poly(ctx, [[-18, 0], [-32, -11], [-32, 11]], color);
  poly(ctx, [[-2, -9], [8, -17], [12, -8]], color);
  ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(2, -10, 5, 20);
  circle(ctx, 13, -3, 2.6, "#17303e");
  ctx.restore();
}
function turtle(ctx, x, y, spots) {
  ellipse(ctx, x - 52, y + 16, 20, 9, "#5a9e7a", 0.6);
  ellipse(ctx, x + 40, y + 22, 19, 9, "#5a9e7a", -0.5);
  ellipse(ctx, x, y, 58, 34, "#3d7d5c");
  ellipse(ctx, x, y - 4, 48, 27, "#4d9470");
  const pts = [[-26, -12], [0, -18], [26, -12], [-14, 4], [16, 4]];
  for (let i = 0; i < spots; i++) ellipse(ctx, x + pts[i][0], y + pts[i][1], 11, 8, "#2e5f45");
  circle(ctx, x + 66, y - 8, 14, "#6ab08a");
  circle(ctx, x + 71, y - 11, 2.6, "#17303e");
  ctx.strokeStyle = "#2e5f45"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + 70, y - 3, 5, 0.2, 1.5); ctx.stroke();
}
function jelly(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, 24, Math.PI, 0); ctx.closePath(); ctx.fill();
  ellipse(ctx, x, y + 2, 24, 6, color);
  ctx.strokeStyle = color; ctx.lineWidth = 3.4; ctx.lineCap = "round";
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * 9, y + 5);
    ctx.quadraticCurveTo(x + i * 9 + 7, y + 26, x + i * 9 - 3, y + 46); ctx.stroke();
  }
  circle(ctx, x - 8, y - 12, 4, "rgba(255,255,255,0.55)");
}
function coral(ctx, x, y, color, s) {
  ctx.strokeStyle = color; ctx.lineCap = "round";
  const branch = (bx, by, len, ang, wdt, depth) => {
    if (depth === 0 || len < 7) { circle(ctx, bx, by, wdt * 0.75, color); return; }
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    ctx.lineWidth = wdt;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
    branch(ex, ey, len * 0.74, ang - 0.42, wdt * 0.72, depth - 1);
    branch(ex, ey, len * 0.74, ang + 0.38, wdt * 0.72, depth - 1);
  };
  branch(x, y, 34 * s, -Math.PI / 2, 9 * s, 4);
  branch(x - 16 * s, y, 24 * s, -Math.PI / 2 - 0.4, 7 * s, 3);
  branch(x + 16 * s, y, 24 * s, -Math.PI / 2 + 0.4, 7 * s, 3);
}
function seaweed(ctx, x, y, h, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.lineCap = "round";
  for (const off of [-12, 0, 12]) {
    ctx.beginPath(); ctx.moveTo(x + off, y);
    ctx.bezierCurveTo(x + off - 14, y - h * 0.35, x + off + 14, y - h * 0.65, x + off - 4, y - h);
    ctx.stroke();
  }
}
function anemone(ctx, x, y, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.lineCap = "round";
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + i * 6, y - 16, x + i * 8, y - 26 - (4 - Math.abs(i)) * 3);
    ctx.stroke();
    circle(ctx, x + i * 8, y - 26 - (4 - Math.abs(i)) * 3, 3.4, color);
  }
  ellipse(ctx, x, y + 3, 20, 7, "#c96a9e");
}
function chest(ctx, x, y, gem) {
  ctx.fillStyle = "#7a4a2c"; ctx.fillRect(x - 38, y - 26, 76, 30);
  ctx.fillStyle = "#8c5a34";
  ctx.beginPath(); ctx.arc(x, y - 26, 38, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#e0a32e";
  ctx.fillRect(x - 40, y - 30, 80, 7); ctx.fillRect(x - 5, y - 62, 10, 66);
  circle(ctx, x - 22, y - 34, 6, "#f2d06b"); circle(ctx, x + 20, y - 36, 6, "#f2d06b");
  circle(ctx, x + 2, y - 40, 5, "#f2d06b");
  poly(ctx, [[x, y - 22], [x + 9, y - 12], [x, y - 2], [x - 9, y - 12]], gem);
}
function shell(ctx, x, y, open) {
  if (open) {
    ellipse(ctx, x, y - 12, 26, 15, "#e8a2c0", -0.5);
    ellipse(ctx, x, y + 2, 28, 13, "#f2c4d8");
    circle(ctx, x, y - 4, 8, "#fdf6ff");
    circle(ctx, x - 3, y - 7, 2.6, "#ffffff");
  } else {
    ellipse(ctx, x, y, 28, 16, "#e8a2c0");
    for (let i = -2; i <= 2; i++) line(ctx, x, y + 12, x + i * 11, y - 13, "rgba(160,90,130,0.6)", 2.4);
  }
}

/* ---------------- 5 · Desert Oasis (9 differences) ---------------- */
function paintDesert(ctx, alt) {
  sky(ctx, [[0, "#f7c873"], [0.5, "#f2a65e"], [0.78, "#e07f52"], [1, "#c96a4a"]]);
  glow(ctx, 118, 96, 130, "rgba(255,226,150,0.55)");
  circle(ctx, 118, 96, 40, "#fff0bc");
  if (!alt("sun-ring")) {
    ctx.strokeStyle = "rgba(255,240,200,0.75)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(118, 96, 54, 0, Math.PI * 2); ctx.stroke();
  }
  cloud(ctx, 420, 70, 0.9, "rgba(255,236,210,0.9)");
  cloud(ctx, 560, 128, 0.65, "rgba(255,230,200,0.85)");
  const birds = [[300, 84, 10], [348, 62, 10.5], [262, 116, 8]];
  birds.forEach(([x, y, s], i) => { if (!(alt("bird") && i === 1)) bird(ctx, x, y, s, "#7a4a34"); });
  // dunes
  poly(ctx, [[0, 300], [180, 238], [400, 292], [640, 244], [640, 480], [0, 480]], "#e8a86a");
  poly(ctx, [[0, 356], [220, 300], [470, 352], [640, 316], [640, 480], [0, 480]], "#dd9455");
  ctx.strokeStyle = "rgba(255,230,190,0.65)"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 356); ctx.quadraticCurveTo(220, 300, 470, 352); ctx.stroke();
  const rand = rng(505);
  for (let i = 0; i < 60; i++) {
    const x = rand() * W, y = 330 + rand() * 140;
    line(ctx, x, y, x + 12 + rand() * 20, y - 2, "rgba(190,120,70,0.4)", 2);
  }
  // oasis pond
  ellipse(ctx, 452, 424, 128, 34, "#3fa7a0");
  ellipse(ctx, 452, 418, 112, 27, "#5cc0b4");
  for (let i = 0; i < 22; i++) {
    const x = 360 + rand() * 185, y = 404 + rand() * 34;
    line(ctx, x, y, x + 14 + rand() * 18, y, "rgba(235,255,250,0.55)", 2.2);
  }
  if (!alt("lily")) {
    ellipse(ctx, 410, 420, 17, 8, "#2e8c6a");
    circle(ctx, 410, 414, 6, "#e87ab0"); circle(ctx, 410, 414, 2.6, "#ffd98a");
  }
  ellipse(ctx, 508, 434, 14, 7, "#2e8c6a");
  // palms
  palm(ctx, 330, 430, 168, 1, !alt("dates"));
  palm(ctx, 566, 438, 140, -1, true);
  palm(ctx, 96, 420, 118, 1, false);
  // tent with flag
  tent(ctx, 128, 428, alt("tent-flag") ? "#1f7a6d" : "#c8502e");
  // camels
  camel(ctx, 238, 404, 0.92, alt("blanket") ? "#7a4a8c" : "#c93b4a");
  camel(ctx, 548, 372, 0.66, "#1f7a6d");
  // jars by the tent
  jar(ctx, 66, 446, "#b5542f"); jar(ctx, 94, 452, "#a06a42");
  if (!alt("jar")) jar(ctx, 214, 450, "#c96a4a");
  // cactus with a flower
  cactus(ctx, 606, 452, !alt("cactus-flower"));
  // footprints to the pond
  for (let i = 0; i < 6; i++) ellipse(ctx, 250 + i * 24, 458 - (i % 2) * 8, 6.5, 3.4, "rgba(160,100,60,0.55)", 0.35);
  // saddle bag on the sand
  roundRect(ctx, 452, 356, 40, 28, 7, alt("bag") ? "#2e6b7a" : "#8c5a34");
  line(ctx, 452, 366, 492, 366, "rgba(60,40,24,0.5)", 3);
  circle(ctx, 472, 376, 4, "#e0a32e");
}
function palm(ctx, x, y, h, lean, withDates) {
  ctx.strokeStyle = "#8a6238"; ctx.lineWidth = 11; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + lean * h * 0.1, y - h * 0.55, x + lean * h * 0.24, y - h);
  ctx.stroke();
  ctx.strokeStyle = "rgba(90,60,36,0.6)"; ctx.lineWidth = 2.4;
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    line(ctx, x + lean * h * 0.2 * t - 6, y - h * t, x + lean * h * 0.2 * t + 6, y - h * t - 3, "rgba(90,60,36,0.6)", 2.4);
  }
  const tx = x + lean * h * 0.24, ty = y - h;
  ctx.strokeStyle = "#2e8c5a"; ctx.lineWidth = 6;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * h * 0.34, ty - Math.sin(a) * h * 0.3,
                         tx + Math.cos(a) * h * 0.52, ty - Math.sin(a) * h * 0.3 + h * 0.16);
    ctx.stroke();
  }
  if (withDates) {
    for (const [dx, dy] of [[-12, 12], [0, 17], [12, 12], [-6, 24], [7, 24]])
      circle(ctx, tx + dx, ty + dy, 6, "#e07b39");
  }
}
function tent(ctx, x, y, flag) {
  poly(ctx, [[x - 78, y], [x, y - 92], [x + 78, y]], "#e8d3ac");
  poly(ctx, [[x - 78, y], [x, y - 92], [x - 20, y]], "#dcc294");
  poly(ctx, [[x - 22, y], [x, y - 52], [x + 22, y]], "#6d4e38");
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    line(ctx, x - 78 + 78 * t, y - 92 * t, x - 58 + 58 * t, y - 92 * t, "rgba(160,120,80,0.5)", 2.4);
  }
  line(ctx, x, y - 92, x, y - 122, "#6d4e38", 4);
  poly(ctx, [[x, y - 122], [x + 30, y - 113], [x, y - 104]], flag);
  line(ctx, x - 78, y, x - 98, y + 14, "#8a6238", 2.6);
  line(ctx, x + 78, y, x + 98, y + 14, "#8a6238", 2.6);
}
function camel(ctx, x, y, s, blanket) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = "#c98d54";
  ellipse(ctx, 0, -44, 52, 26, "#c98d54");
  ellipse(ctx, -18, -66, 20, 15, "#c98d54");
  ellipse(ctx, 22, -64, 18, 14, "#c98d54");
  ctx.strokeStyle = "#c98d54"; ctx.lineWidth = 15; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(44, -56); ctx.quadraticCurveTo(66, -84, 74, -104); ctx.stroke();
  ellipse(ctx, 80, -106, 15, 9, "#c98d54", 0.25);
  circle(ctx, 84, -109, 2.4, "#4a3428");
  poly(ctx, [[66, -114], [72, -124], [76, -112]], "#b57f47");
  ctx.lineWidth = 9;
  for (const lx of [-38, -22, 30, 44]) {
    ctx.beginPath(); ctx.moveTo(lx, -28); ctx.lineTo(lx + (lx < 0 ? -3 : 3), 0); ctx.stroke();
  }
  ctx.strokeStyle = "#b57f47"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-50, -52); ctx.quadraticCurveTo(-62, -30, -56, -12); ctx.stroke();
  // saddle blanket
  roundRect(ctx, -26, -78, 52, 34, 6, blanket);
  ctx.fillStyle = "rgba(255,240,210,0.85)";
  for (let i = 0; i < 4; i++) poly(ctx, [[-18 + i * 13, -66], [-12 + i * 13, -56], [-6 + i * 13, -66], [-12 + i * 13, -76]], "rgba(255,240,210,0.85)");
  ctx.restore();
}
function jar(ctx, x, y, color) {
  ellipse(ctx, x, y - 16, 15, 19, color);
  ctx.fillStyle = color; ctx.fillRect(x - 7, y - 42, 14, 12);
  ellipse(ctx, x, y - 42, 9, 4, "#6d4e38");
  line(ctx, x - 14, y - 20, x + 14, y - 20, "rgba(255,240,210,0.6)", 3);
}
function cactus(ctx, x, y, withFlower) {
  ctx.strokeStyle = "#2e8c5a"; ctx.lineCap = "round";
  ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 66); ctx.stroke();
  ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(x, y - 40); ctx.quadraticCurveTo(x - 24, y - 40, x - 24, y - 62); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.quadraticCurveTo(x + 22, y - 30, x + 22, y - 50); ctx.stroke();
  if (withFlower) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ellipse(ctx, x + Math.cos(a) * 7, y - 74 + Math.sin(a) * 7, 6, 4, "#e87ab0", a);
    }
    circle(ctx, x, y - 74, 4, "#ffd98a");
  }
}

/* ---------------- 6 · Winter Fair (10 differences) ---------------- */
function paintFair(ctx, alt) {
  sky(ctx, [[0, "#26355e"], [0.55, "#4a5a8c"], [0.85, "#8c7aa8"], [1, "#c9a8b8"]]);
  const rand = rng(606);
  for (let i = 0; i < 80; i++) circle(ctx, rand() * W, rand() * 170, rand() * 1.5 + 0.5, "rgba(255,248,225,0.85)");
  glow(ctx, 574, 58, 58, "rgba(255,240,200,0.35)");
  circle(ctx, 574, 58, 21, "#fdf3d0");
  if (alt("moon")) circle(ctx, 585, 50, 18, "#2c3c68");
  // ferris wheel
  ferris(ctx, 168, 196, 118, alt("cabin"));
  // snowy ground and ice rink
  const g = ctx.createLinearGradient(0, 356, 0, H);
  g.addColorStop(0, "#f2eef8"); g.addColorStop(1, "#c3cdea");
  ctx.fillStyle = g; ctx.fillRect(0, 356, W, H - 356);
  const rinkScale = alt("rink") ? 0.8 : 1;
  ellipse(ctx, 452, 436, 168 * rinkScale, 36 * rinkScale, "#a8c8e0");
  ellipse(ctx, 452, 432, 152 * rinkScale, 30 * rinkScale, "#c2dcf0");
  for (let i = 0; i < 14; i++) {
    const x = 330 + rand() * 240, y = 416 + rand() * 34;
    line(ctx, x, y, x + 16 + rand() * 22, y - 3, "rgba(255,255,255,0.7)", 2);
  }
  skater(ctx, 404, 428, "#c8502e", alt("skater-hat") ? "#e0a32e" : "#1f7a6d");
  skater(ctx, 508, 442, "#4d7de8", "#c93b4a");
  // big decorated pine
  pine(ctx, 316, 412, 176, "#22453c", "#2c5f52");
  const orns = [[316, 262], [298, 292], [334, 296], [288, 330], [344, 334], [306, 362], [330, 368], [316, 322]];
  orns.forEach(([x, y], i) => {
    if (alt("ornament") && i === 4) return;
    circle(ctx, x, y, 6, ["#e85447", "#e0a32e", "#4db6a2", "#e87ab0"][i % 4]);
    circle(ctx, x - 2, y - 2, 1.8, "rgba(255,255,255,0.8)");
  });
  if (!alt("tree-star")) star(ctx, 316, 232, 13, "#ffd98a");
  // cocoa cart
  cart(ctx, 556, 412, alt("cart-sign") ? "#1f7a6d" : "#c8502e", !alt("steam"));
  // snowman
  snowman(ctx, 74, 452, alt("scarf") ? "#7a4a8c" : "#c8502e");
  // bunting across the top
  bunting(ctx, -6, 118, 330, 84, alt("bunting"));
  bunting(ctx, 330, 84, 646, 122, false);
  // falling snow
  for (let i = 0; i < 80; i++) circle(ctx, rand() * W, rand() * H, rand() * 2.1 + 0.8, "rgba(255,255,255,0.8)");
  // lanterns on posts
  for (const x of [252, 648 - 40]) {
    line(ctx, x, 420, x, 348, "#3d3330", 5);
    circle(ctx, x, 340, 9, "#ffe9a8");
    glow(ctx, x, 340, 40, "rgba(255,222,140,0.45)");
  }
}
function ferris(ctx, cx, cy, r, swapCabin) {
  line(ctx, cx, cy, cx - 58, cy + r + 44, "#3d4468", 8);
  line(ctx, cx, cy, cx + 58, cy + r + 44, "#3d4468", 8);
  ctx.strokeStyle = "#e8e2f2"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2); ctx.stroke();
  const colors = ["#e85447", "#f2a541", "#4db6a2", "#4d7de8", "#e87ab0", "#e8d44d"];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.26;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    line(ctx, cx, cy, x, y, "rgba(232,226,242,0.75)", 2.4);
    let color = colors[i % colors.length];
    if (swapCabin && i === 10) color = "#8c5ae8";
    roundRect(ctx, x - 13, y - 2, 26, 20, 6, color);
    poly(ctx, [[x - 15, y - 2], [x + 15, y - 2], [x, y - 14]], "#f2eef8");
    circle(ctx, x, y + 8, 3.4, "rgba(255,240,210,0.9)");
    const bx = cx + Math.cos(a + 0.26) * r, by = cy + Math.sin(a + 0.26) * r;
    circle(ctx, bx, by, 3.6, "#ffd98a");
  }
  circle(ctx, cx, cy, 13, "#e0a32e");
  star(ctx, cx, cy, 9, "#fff3c4");
}
function skater(ctx, x, y, coat, hat) {
  line(ctx, x, y - 26, x - 12, y, "#3d4468", 5);
  line(ctx, x, y - 26, x + 14, y - 2, "#3d4468", 5);
  line(ctx, x - 18, y + 1, x - 4, y + 1, "#8c97b8", 2.6);
  line(ctx, x + 8, y - 1, x + 22, y - 1, "#8c97b8", 2.6);
  poly(ctx, [[x - 9, y - 26], [x + 9, y - 26], [x + 6, y - 52], [x - 6, y - 52]], coat);
  line(ctx, x - 4, y - 46, x - 20, y - 34, coat, 5);
  line(ctx, x + 4, y - 46, x + 19, y - 56, coat, 5);
  circle(ctx, x, y - 60, 8.5, "#f2c9a0");
  ctx.fillStyle = hat;
  ctx.beginPath(); ctx.arc(x, y - 62, 9, Math.PI, 0); ctx.closePath(); ctx.fill();
  circle(ctx, x, y - 72, 3.6, "#fdf6ff");
}
function cart(ctx, x, y, sign, withSteam) {
  ctx.fillStyle = "#6d4e38"; ctx.fillRect(x - 52, y - 54, 104, 44);
  ctx.fillStyle = "#54382a"; ctx.fillRect(x - 52, y - 54, 104, 10);
  poly(ctx, [[x - 62, y - 86], [x, y - 112], [x + 62, y - 86]], "#c93b4a");
  for (let i = 0; i < 5; i++) circle(ctx, x - 48 + i * 24, y - 84, 12, i % 2 ? "#f3e3c6" : "#c93b4a");
  roundRect(ctx, x - 30, y - 44, 60, 24, 5, sign);
  ctx.fillStyle = "#fff3da";
  ctx.font = "bold 15px Georgia, serif"; ctx.textAlign = "center";
  ctx.fillText("COCOA", x, y - 27);
  circle(ctx, x - 34, y - 2, 13, "#3d3330"); circle(ctx, x + 34, y - 2, 13, "#3d3330");
  circle(ctx, x - 34, y - 2, 5, "#8c97b8"); circle(ctx, x + 34, y - 2, 5, "#8c97b8");
  // mug on the counter
  roundRect(ctx, x + 30, y - 72, 17, 15, 3, "#4db6a2");
  if (withSteam) {
    ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    for (const off of [35, 43]) {
      ctx.beginPath(); ctx.moveTo(x + off, y - 76);
      ctx.quadraticCurveTo(x + off - 5, y - 86, x + off, y - 96); ctx.stroke();
    }
  }
}
function snowman(ctx, x, y, scarf) {
  ellipse(ctx, x, y - 4, 34, 10, "rgba(160,175,215,0.5)");
  circle(ctx, x, y - 26, 27, "#fdfaff");
  circle(ctx, x, y - 64, 19, "#fdfaff");
  circle(ctx, x, y - 94, 14, "#fdfaff");
  circle(ctx, x - 5, y - 97, 2.2, "#33302a"); circle(ctx, x + 5, y - 97, 2.2, "#33302a");
  poly(ctx, [[x, y - 93], [x + 17, y - 89], [x, y - 87]], "#e07b39");
  circle(ctx, x, y - 68, 2.8, "#33302a"); circle(ctx, x, y - 56, 2.8, "#33302a");
  ctx.strokeStyle = scarf; ctx.lineWidth = 8; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 13, y - 82); ctx.quadraticCurveTo(x, y - 76, x + 13, y - 82); ctx.stroke();
  line(ctx, x + 10, y - 80, x + 16, y - 58, scarf, 8);
  ctx.strokeStyle = "#6d4e38"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x - 17, y - 66); ctx.lineTo(x - 38, y - 84); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 17, y - 66); ctx.lineTo(x + 36, y - 80); ctx.stroke();
  ctx.fillStyle = "#33302a"; ctx.fillRect(x - 13, y - 122, 26, 17);
  ctx.fillRect(x - 19, y - 108, 38, 5);
}
function bunting(ctx, x1, y1, x2, y2, swapOne) {
  ctx.strokeStyle = "rgba(30,28,52,0.8)"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 30, x2, y2); ctx.stroke();
  const colors = ["#e85447", "#f2a541", "#4db6a2", "#e87ab0", "#4d7de8"];
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 30) + t * t * y2;
    let color = colors[i % colors.length];
    if (swapOne && i === 4) color = "#e8d44d";
    poly(ctx, [[x - 11, y], [x + 11, y], [x, y + 24]], color);
  }
}

/* ---------------- the level table ---------------- */
// diffs: id matches alt(id) in the painter; x/y/r is the click target on
// either panel, in scene coordinates.
export const SCENES = [
  {
    id: "harbor", title: "Harbor Dawn", subtitle: "5 differences · gentle start",
    time: 150, seed: 101, paint: paintHarbor,
    diffs: [
      { id: "cloud", x: 292, y: 44, r: 30, label: "An extra cloud drifted in" },
      { id: "gull", x: 300, y: 128, r: 24, label: "A gull flew away" },
      { id: "stripe", x: 98, y: 252, r: 30, label: "The lighthouse changed its stripes" },
      { id: "sail-star", x: 320, y: 299, r: 28, label: "The sail lost its star" },
      { id: "lamp", x: 556, y: 342, r: 34, label: "The dock lamp went out" },
    ],
  },
  {
    id: "alpine", title: "Alpine Village", subtitle: "6 differences · dusk",
    time: 150, seed: 202, paint: paintAlpine,
    diffs: [
      { id: "moon", x: 548, y: 74, r: 32, label: "The moon is waning" },
      { id: "flag", x: 120, y: 97, r: 28, label: "A flag appeared on the peak" },
      { id: "window", x: 89, y: 366, r: 28, label: "A cabin window went dark" },
      { id: "smoke", x: 342, y: 288, r: 32, label: "One smoke ring is missing" },
      { id: "sled", x: 288, y: 450, r: 36, label: "The sled was repainted" },
      { id: "sapling", x: 556, y: 428, r: 30, label: "A sapling sprouted" },
    ],
  },
  {
    id: "market", title: "Night Market", subtitle: "7 differences · lantern light",
    time: 165, seed: 303, paint: paintMarket,
    diffs: [
      { id: "lantern", x: 160, y: 165, r: 32, label: "One lantern changed colour" },
      { id: "awning", x: 106, y: 272, r: 44, label: "The awning lost its stripes" },
      { id: "fruit", x: 84, y: 374, r: 36, label: "Fruit went missing from the crate" },
      { id: "sign", x: 320, y: 288, r: 34, label: "The sign swapped star for moon" },
      { id: "cat-bell", x: 216, y: 398, r: 30, label: "The cat lost its bell" },
      { id: "umbrella", x: 606, y: 362, r: 36, label: "The umbrella moved" },
      { id: "stall-jars", x: 310, y: 336, r: 36, label: "A jar changed on the counter" },
    ],
  },
  {
    id: "reef", title: "Coral Reef", subtitle: "8 differences · underwater",
    time: 165, seed: 404, paint: paintReef,
    diffs: [
      { id: "bubbles", x: 140, y: 118, r: 34, label: "Fewer bubbles are rising" },
      { id: "school", x: 190, y: 150, r: 30, label: "A fish left the school" },
      { id: "fish-color", x: 286, y: 122, r: 30, label: "One fish changed colour" },
      { id: "turtle-spots", x: 452, y: 140, r: 44, label: "The turtle lost two spots" },
      { id: "coral", x: 150, y: 428, r: 36, label: "A coral branch vanished" },
      { id: "starfish", x: 196, y: 452, r: 28, label: "The starfish wandered off" },
      { id: "gem", x: 268, y: 436, r: 30, label: "The chest gem changed" },
      { id: "pearl", x: 512, y: 448, r: 32, label: "The shell closed over its pearl" },
    ],
  },
  {
    id: "desert", title: "Desert Oasis", subtitle: "9 differences · golden hour",
    time: 180, seed: 505, paint: paintDesert,
    diffs: [
      { id: "sun-ring", x: 118, y: 96, r: 56, label: "The sun lost its halo" },
      { id: "bird", x: 348, y: 62, r: 26, label: "A bird is missing" },
      { id: "tent-flag", x: 143, y: 313, r: 30, label: "The tent flag changed colour" },
      { id: "dates", x: 370, y: 278, r: 34, label: "The palm dates are gone" },
      { id: "blanket", x: 238, y: 343, r: 38, label: "The camel blanket changed" },
      { id: "jar", x: 214, y: 434, r: 30, label: "A jar disappeared" },
      { id: "bag", x: 472, y: 370, r: 32, label: "The saddle bag changed colour" },
      { id: "lily", x: 410, y: 418, r: 30, label: "The water lily closed" },
      { id: "cactus-flower", x: 606, y: 378, r: 30, label: "The cactus flower fell" },
    ],
  },
  {
    id: "fair", title: "Winter Fair", subtitle: "10 differences · the hard one",
    time: 180, seed: 606, paint: paintFair,
    diffs: [
      { id: "bunting", x: 162, y: 132, r: 32, label: "One bunting flag changed" },
      { id: "moon", x: 574, y: 58, r: 30, label: "The moon is waning" },
      { id: "cabin", x: 253, y: 122, r: 34, label: "A ferris cabin changed colour" },
      { id: "tree-star", x: 316, y: 232, r: 28, label: "The tree lost its star" },
      { id: "ornament", x: 344, y: 334, r: 28, label: "An ornament fell off" },
      { id: "scarf", x: 80, y: 382, r: 34, label: "The snowman swapped scarves" },
      { id: "skater-hat", x: 404, y: 362, r: 30, label: "A skater changed hats" },
      { id: "cart-sign", x: 556, y: 380, r: 38, label: "The cocoa sign changed colour" },
      { id: "steam", x: 596, y: 332, r: 30, label: "The cocoa stopped steaming" },
      { id: "rink", x: 452, y: 436, r: 62, label: "The ice rink shrank" },
    ],
  },
];

export function paintScene(ctx, scene, variant) {
  const ids = new Set(scene.diffs.map((d) => d.id));
  scene.paint(ctx, (id) => variant === 1 && ids.has(id));
}
