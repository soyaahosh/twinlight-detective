// Case 4 — The Glasshouse. variant 1 alters the twelve listed spots.
import {
  circle, ellipse, flower, glow, leafCluster, line, poly, rect, roundRect, seeded, star, verticalGradient,
} from './paint-common.js';

function hangingPlant(ctx, x, y, scale, seed) {
  line(ctx, x, 0, x, y - 16 * scale, 'rgba(70,90,70,0.7)', 2.5);
  poly(ctx, [[x - 20 * scale, y - 18 * scale], [x + 20 * scale, y - 18 * scale], [x + 13 * scale, y + 8 * scale], [x - 13 * scale, y + 8 * scale]], '#c95f4a');
  leafCluster(ctx, x, y - 24 * scale, scale, ['#2f9e5f', '#57c47e', '#1f7a4a'], 8, seed);
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 9 * scale, y + 4 * scale);
    ctx.quadraticCurveTo(x + i * 13 * scale, y + 30 * scale, x + i * 10 * scale, y + 48 * scale);
    ctx.strokeStyle = '#2f9e5f';
    ctx.lineWidth = 3;
    ctx.stroke();
    ellipse(ctx, x + i * 10 * scale, y + 50 * scale, 7 * scale, 4 * scale, '#57c47e', i * 0.4);
  }
}

function butterfly(ctx, x, y, color, t, phase) {
  const flap = 0.55 + Math.abs(Math.sin(t * 7 + phase)) * 0.6;
  ellipse(ctx, x - 13 * flap, y - 7, 14 * flap, 9, color, -0.6);
  ellipse(ctx, x + 13 * flap, y - 7, 14 * flap, 9, color, 0.6);
  ellipse(ctx, x - 10 * flap, y + 8, 11 * flap, 7, color, 0.6);
  ellipse(ctx, x + 10 * flap, y + 8, 11 * flap, 7, color, -0.6);
  ellipse(ctx, x, y, 4, 13, '#3a3f58');
  circle(ctx, x, y - 14, 4.5, '#3a3f58');
  line(ctx, x, y - 17, x - 8, y - 26, '#3a3f58', 2);
  line(ctx, x, y - 17, x + 8, y - 26, '#3a3f58', 2);
}

function pottedPlant(ctx, x, y, scale, potColor, stripe) {
  poly(ctx, [[x - 26 * scale, y], [x + 26 * scale, y], [x + 19 * scale, y + 38 * scale], [x - 19 * scale, y + 38 * scale]], potColor);
  rect(ctx, x - 28 * scale, y - 8 * scale, 56 * scale, 10 * scale, potColor);
  if (stripe) rect(ctx, x - 23 * scale, y + 14 * scale, 46 * scale, 8 * scale, '#ffd166');
  leafCluster(ctx, x, y - 30 * scale, scale * 1.15, ['#2f9e5f', '#57c47e', '#8fe388'], 9, x);
}

export function paintGlasshouse(ctx, variant, t) {
  const alt = variant === 1;
  rect(ctx, 0, 0, 580, 470, verticalGradient(ctx, 0, 470, [[0, '#bfeef2'], [0.5, '#e4f7df'], [1, '#cdeac0']]));
  // Sun through the glass + rays
  glow(ctx, 492, 62, 90, 'rgba(255,220,130,0.65)');
  circle(ctx, 492, 62, 27, '#ffd166');
  for (let i = 0; i < 4; i++) {
    poly(ctx, [[430 + i * 42, 0], [462 + i * 42, 0], [330 + i * 42, 470], [272 + i * 42, 470]], 'rgba(255,240,190,0.13)');
  }
  // Glass dome frame
  ctx.beginPath();
  ctx.arc(290, 470, 452, Math.PI, 0);
  ctx.strokeStyle = 'rgba(90,140,150,0.75)';
  ctx.lineWidth = 7;
  ctx.stroke();
  for (const r of [360, 268, 176]) {
    ctx.beginPath();
    ctx.arc(290, 470, r, Math.PI, 0);
    ctx.strokeStyle = 'rgba(90,140,150,0.4)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    line(ctx, 290, 470, 290 + Math.cos(a) * 452, 470 + Math.sin(a) * 452, 'rgba(90,140,150,0.35)', 4);
  }
  circle(ctx, 290, 18, 10, '#5a8c96');
  // Distant trees seen through glass
  for (let i = 0; i < 8; i++) {
    const x = 30 + i * 76;
    leafCluster(ctx, x, 238 + seeded(i + 3) * 30, 1.7, ['rgba(90,170,110,0.5)', 'rgba(120,200,140,0.45)'], 7, i * 13);
  }
  // Ground and beds
  rect(ctx, 0, 356, 580, 114, verticalGradient(ctx, 356, 470, [[0, '#7cc46a'], [1, '#4e9e52']]));
  ellipse(ctx, 104, 402, 128, 42, '#5da85c');
  ellipse(ctx, 482, 402, 128, 42, '#5da85c');
  for (let i = 0; i < 60; i++) {
    const x = seeded(i + 301) * 580;
    const y = 368 + seeded(i + 360) * 96;
    line(ctx, x, y, x + 3, y - 9, 'rgba(46,125,60,0.65)', 2.2);
  }
  // Stepping-stone path (pattern on the left stone — DIFF 78,428)
  const stones = [[78, 428, 40], [168, 444, 46], [290, 452, 54], [414, 444, 46], [500, 428, 40]];
  for (const [sx, sy, sr] of stones) {
    ellipse(ctx, sx, sy, sr, sr * 0.34, '#d8cfb8');
    ellipse(ctx, sx, sy - 3, sr * 0.86, sr * 0.28, '#ece2c8');
  }
  if (!alt) star(ctx, 78, 426, 11, '#b8a888', 5);
  else circle(ctx, 78, 426, 6, '#b8a888');

  // Hanging plants (centre one missing — DIFF 290,58)
  hangingPlant(ctx, 120, 74, 0.95, 21);
  if (!alt) hangingPlant(ctx, 290, 66, 1.05, 47);
  hangingPlant(ctx, 452, 78, 0.9, 73);

  // Birdhouse + bird (DIFF 96,128)
  rect(ctx, 92, 168, 8, 150, '#6b4632');
  roundRect(ctx, 68, 116, 56, 58, 7, '#e4574f');
  poly(ctx, [[60, 120], [132, 120], [96, 92]], '#8c3a34');
  circle(ctx, 96, 140, 13, '#5e2a26');
  line(ctx, 84, 162, 108, 162, '#6b4632', 5);
  if (!alt) {
    ellipse(ctx, 96, 128, 13, 11, '#3aa7c9', -0.25);
    circle(ctx, 106, 118, 8.5, '#3aa7c9');
    poly(ctx, [[114, 118], [124, 121], [114, 125]], '#f5a623');
    circle(ctx, 108, 116, 2, '#17233b');
    ellipse(ctx, 92, 128, 8, 5, '#2a7f9e', -0.5);
    poly(ctx, [[84, 134], [70, 146], [86, 144]], '#2a7f9e');
  }
  // Tall flower (DIFF colour 178,196)
  line(ctx, 178, 316, 178, 208, '#2f7a4a', 5);
  ellipse(ctx, 162, 268, 17, 8, '#57c47e', -0.6);
  ellipse(ctx, 194, 244, 17, 8, '#2f9e5f', 0.6);
  flower(ctx, 178, 196, alt ? '#6c5ce7' : '#ff6b9d', '#ffd166', 21);
  // Companion tall flowers
  for (const [fx, fy, fc] of [[138, 232, '#ffd166'], [222, 222, '#ff8a3d'], [368, 228, '#ff8ac2'], [408, 252, '#ffd166']]) {
    line(ctx, fx, 330, fx, fy + 12, '#2f7a4a', 4);
    ellipse(ctx, fx - 13, fy + 52, 14, 7, '#57c47e', -0.6);
    flower(ctx, fx, fy, fc, '#fff1d6', 15);
  }
  // Big leaf cluster right of fountain (one leaf missing — DIFF 410,214)
  line(ctx, 410, 330, 410, 232, '#2f7a4a', 6);
  leafCluster(ctx, 410, 214, 1.5, ['#2f9e5f', '#57c47e', '#1f7a4a'], alt ? 5 : 8, 99);
  if (!alt) ellipse(ctx, 436, 196, 24, 11, '#57c47e', -0.7);
  leafCluster(ctx, 150, 306, 1.25, ['#2f9e5f', '#57c47e', '#8fe388'], 8, 55);
  leafCluster(ctx, 470, 300, 1.3, ['#1f7a4a', '#2f9e5f', '#57c47e'], 8, 66);

  // Fountain (spray shape — DIFF 290,292)
  ellipse(ctx, 290, 404, 96, 26, '#9fb4c8');
  ellipse(ctx, 290, 398, 88, 22, '#7ec8ee');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ellipse(ctx, 290 + Math.cos(a) * 52, 398 + Math.sin(a) * 12, 14, 4, 'rgba(255,255,255,0.5)');
  }
  rect(ctx, 280, 330, 20, 62, '#b8c8d8');
  ellipse(ctx, 290, 332, 46, 13, '#9fb4c8');
  ellipse(ctx, 290, 328, 40, 11, '#7ec8ee');
  rect(ctx, 286, 292, 8, 34, '#b8c8d8');
  circle(ctx, 290, 288, 9, '#9fb4c8');
  const sprayArcs = alt ? [-0.45, 0.45] : [-1, -0.5, 0, 0.5, 1];
  for (const spread of sprayArcs) {
    ctx.beginPath();
    ctx.moveTo(290, 284);
    ctx.quadraticCurveTo(290 + spread * 44, 252, 290 + spread * 72, 330);
    ctx.strokeStyle = 'rgba(126,200,238,0.85)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();
    for (let d = 0; d < 4; d++) {
      const u = 0.25 + d * 0.22 + (Math.sin(t * 3 + d) * 0.02);
      const x = 290 + spread * 72 * u * u + spread * 20 * u * (1 - u);
      const y = 284 + (330 - 284) * u * u - 66 * u * (1 - u);
      circle(ctx, x, y, 3.2, '#bfe8ff');
    }
  }
  // Frog at the basin edge (DIFF: hopped away, 352,408)
  if (!alt) {
    ellipse(ctx, 352, 410, 17, 12, '#57c47e');
    circle(ctx, 343, 398, 6.5, '#57c47e');
    circle(ctx, 361, 398, 6.5, '#57c47e');
    circle(ctx, 343, 397, 3, '#ffffff');
    circle(ctx, 361, 397, 3, '#ffffff');
    circle(ctx, 343, 397, 1.6, '#17233b');
    circle(ctx, 361, 397, 1.6, '#17233b');
    ctx.beginPath();
    ctx.arc(352, 408, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = '#1f7a4a';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ellipse(ctx, 334, 418, 10, 5, '#2f9e5f', 0.4);
    ellipse(ctx, 370, 418, 10, 5, '#2f9e5f', -0.4);
  }
  // Mushrooms (spots — DIFF 118,330)
  const mushroom = (x, y, s, spotted) => {
    roundRect(ctx, x - 7 * s, y, 14 * s, 26 * s, 6 * s, '#fff1d6');
    ctx.beginPath();
    ctx.arc(x, y + 2 * s, 24 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#e4574f';
    ctx.fill();
    if (spotted) {
      circle(ctx, x - 11 * s, y - 10 * s, 4.5 * s, '#fff7e8');
      circle(ctx, x + 8 * s, y - 15 * s, 5.5 * s, '#fff7e8');
      circle(ctx, x + 2 * s, y - 5 * s, 3.5 * s, '#fff7e8');
    }
  };
  mushroom(118, 332, 1.05, !alt);
  mushroom(66, 356, 0.7, true);
  mushroom(168, 360, 0.55, true);
  // Watering can (DIFF colour 462,338)
  const canColor = alt ? '#e4574f' : '#2a9d8f';
  roundRect(ctx, 438, 322, 50, 38, 9, canColor);
  poly(ctx, [[438, 334], [408, 312], [414, 304], [442, 322]], canColor);
  circle(ctx, 410, 308, 9, canColor);
  ctx.beginPath();
  ctx.arc(492, 340, 17, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = canColor;
  ctx.lineWidth = 7;
  ctx.stroke();
  line(ctx, 446, 322, 446, 308, canColor, 6);
  line(ctx, 446, 308, 478, 308, canColor, 6);
  // Potted plants (stripe — DIFF 206,392)
  pottedPlant(ctx, 206, 384, 1, '#c95f4a', !alt);
  pottedPlant(ctx, 512, 372, 0.85, '#4a6fa5', true);
  pottedPlant(ctx, 36, 396, 0.8, '#7a4a7e', true);
  // Flower beds
  const bedColors = ['#ff6b9d', '#ffd166', '#ff8a3d', '#b388ff', '#ffffff'];
  for (let i = 0; i < 22; i++) {
    const x = 18 + seeded(i + 401) * 210;
    const y = 392 + seeded(i + 440) * 62;
    if (Math.abs(x - 206) < 42 && y < 436) continue;
    if (Math.hypot(x - 78, y - 428) < 54) continue; // keep the patterned stone clear
    flower(ctx, x, y, bedColors[i % bedColors.length], '#ffd166', 7.5);
  }
  for (let i = 0; i < 18; i++) {
    const x = 372 + seeded(i + 501) * 196;
    const y = 396 + seeded(i + 540) * 58;
    if (Math.hypot(x - 508, y - 428) < 34) continue; // keep the lone flower clear
    flower(ctx, x, y, bedColors[(i + 2) % bedColors.length], '#fff1d6', 7.5);
  }
  // The lone small flower (DIFF: missing, 508,428) — drawn over the bed
  if (!alt) {
    line(ctx, 508, 448, 508, 436, '#2f7a4a', 3.5);
    flower(ctx, 508, 428, '#3aa7c9', '#ffffff', 12);
  }
  // Butterflies (one recoloured — DIFF 486,132)
  butterfly(ctx, 502, 154 + Math.sin(t * 1.8) * 5, alt ? '#ff8a3d' : '#6c5ce7', t, 0);
  butterfly(ctx, 238, 128 + Math.cos(t * 1.5) * 6, '#ff6b9d', t, 2.4);
  butterfly(ctx, 344, 176 + Math.sin(t * 2.1 + 1) * 5, '#f5b942', t, 4.1);
}
