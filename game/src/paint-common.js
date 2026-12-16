// Shared drawing primitives for the scene painters. Everything is drawn in
// code on canvas — no images, no network. Helpers take panel-local coords.

/** Deterministic pseudo-random in [0,1) from an integer seed (stable per frame). */
export function seeded(i) {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function star(ctx, x, y, r, fill, points = 5, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rotation + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function cloud(ctx, x, y, scale, fill) {
  ellipse(ctx, x, y, 34 * scale, 15 * scale, fill);
  ellipse(ctx, x - 24 * scale, y + 5 * scale, 24 * scale, 12 * scale, fill);
  ellipse(ctx, x + 26 * scale, y + 5 * scale, 26 * scale, 12 * scale, fill);
  ellipse(ctx, x + 2 * scale, y - 10 * scale, 24 * scale, 14 * scale, fill);
}

export function pineTree(ctx, x, y, h, dark, light) {
  rect(ctx, x - 3, y - h * 0.16, 6, h * 0.16, '#5b3a29');
  for (let i = 0; i < 3; i++) {
    const w = h * (0.52 - i * 0.11);
    const top = y - h * (0.34 + i * 0.26);
    const bottom = y - h * (0.06 + i * 0.24);
    poly(ctx, [[x - w / 2, bottom], [x + w / 2, bottom], [x, top]], i % 2 ? light : dark);
  }
}

export function leafCluster(ctx, x, y, scale, colors, count = 7, seedBase = 0) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + seeded(seedBase + i) * 0.5;
    const d = 14 * scale * (0.5 + seeded(seedBase + i + 40));
    ellipse(
      ctx,
      x + Math.cos(a) * d,
      y + Math.sin(a) * d * 0.7,
      16 * scale,
      8 * scale,
      colors[i % colors.length],
      a,
    );
  }
  circle(ctx, x, y, 10 * scale, colors[0]);
}

export function flower(ctx, x, y, petal, center, r = 9) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, petal);
  }
  circle(ctx, x, y, r * 0.45, center);
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function verticalGradient(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}
