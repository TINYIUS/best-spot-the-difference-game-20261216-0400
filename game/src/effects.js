// effects.js — found markers, sparkle bursts, wrong-click ripples, the hint
// ring and floating score text, all drawn on one overlay canvas.
export class Effects {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.bursts = [];
    this.ripples = [];
    this.floaters = [];
    this.hintRings = [];
    this.reticle = null;
  }

  resize() {
    const parent = this.canvas.parentElement;
    const rect = parent.getBoundingClientRect();
    this.canvas.width = Math.round(rect.width);
    this.canvas.height = Math.round(rect.height);
  }

  burst(x, y, color = "#ffd98a") {
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
      const speed = 60 + Math.random() * 150;
      this.bursts.push({
        x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 40,
        life: 0, ttl: 0.65 + Math.random() * 0.35, color,
        size: 2 + Math.random() * 3.4,
      });
    }
  }

  ripple(x, y) {
    this.ripples.push({ x, y, life: 0, ttl: 0.55 });
  }

  floatText(x, y, text, color = "#1f7a6d") {
    this.floaters.push({ x, y, text, color, life: 0, ttl: 1.15 });
  }

  showHint(x, y, r) {
    this.hintRings.push({ x, y, r, life: 0, ttl: 1.6 });
  }

  // markers: [{x, y, r, born}] in overlay pixels, one per panel per find.
  draw(now, dt, markers) {
    const { ctx, canvas } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const m of markers) this.marker(m, now);
    this.hintRings = this.hintRings.filter((h) => h.life < h.ttl);
    for (const h of this.hintRings) {
      h.life += dt;
      const pulse = 1 + Math.sin(h.life * 10) * 0.08;
      ctx.save();
      ctx.strokeStyle = `rgba(255,250,235,${0.85 * Math.max(0, 1 - h.life / h.ttl)})`;
      ctx.lineWidth = 8;
      ctx.setLineDash([14, 7]);
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.r * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(224,163,46,${Math.max(0, 1 - h.life / h.ttl)})`;
      ctx.lineWidth = 4.6;
      ctx.lineDashOffset = -h.life * 40;
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.r * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      if (h.life >= h.ttl) this.hintRings = [];
    }
    this.bursts = this.bursts.filter((p) => (p.life += dt) < p.ttl);
    for (const p of this.bursts) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt;
      const fade = 1 - p.life / p.ttl;
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * fade + 0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    this.ripples = this.ripples.filter((p) => (p.life += dt) < p.ttl);
    for (const p of this.ripples) {
      const t = p.life / p.ttl;
      ctx.save();
      ctx.strokeStyle = `rgba(200,80,46,${1 - t})`;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 8 + t * 30, 0, Math.PI * 2);
      ctx.stroke();
      const s = 9;
      ctx.beginPath();
      ctx.moveTo(p.x - s, p.y - s); ctx.lineTo(p.x + s, p.y + s);
      ctx.moveTo(p.x + s, p.y - s); ctx.lineTo(p.x - s, p.y + s);
      ctx.stroke();
      ctx.restore();
    }
    this.floaters = this.floaters.filter((p) => (p.life += dt) < p.ttl);
    for (const p of this.floaters) {
      const t = p.life / p.ttl;
      ctx.save();
      ctx.globalAlpha = 1 - t * t;
      ctx.font = "bold 25px Georgia, serif";
      ctx.textAlign = "center";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(255,250,235,0.9)";
      const y = p.y - t * 52;
      ctx.strokeText(p.text, p.x, y);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, y);
      ctx.restore();
    }
    if (this.reticle) {
      const { x, y } = this.reticle;
      ctx.save();
      ctx.strokeStyle = "#c8502e";
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
      for (const [dx, dy] of [[0, -26], [0, 26], [-26, 0], [26, 0]]) {
        ctx.beginPath();
        ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
        ctx.lineTo(x + dx, y + dy);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  marker(m, now) {
    const { ctx } = this;
    const age = Math.min(1, (now - m.born) / 380);
    const pop = 1 + Math.sin(age * Math.PI) * 0.22;
    const r = m.r * pop;
    ctx.save();
    ctx.strokeStyle = "rgba(255,250,235,0.95)";
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(m.x, m.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#1f7a6d";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(m.x, m.y, r, 0, Math.PI * 2); ctx.stroke();
    // tick badge at the ring's shoulder
    const bx = m.x + r * 0.72, by = m.y - r * 0.72;
    ctx.fillStyle = "#1f7a6d";
    ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#fffaf0"; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(bx - 5, by);
    ctx.lineTo(bx - 1.5, by + 4);
    ctx.lineTo(bx + 5.5, by - 4.5);
    ctx.stroke();
    ctx.restore();
  }
}
