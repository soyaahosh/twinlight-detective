// Case 2 — Lantern Market at dusk. variant 1 alters the nine listed spots.
import {
  circle, ellipse, flower, glow, line, poly, rect, roundRect, seeded, star, verticalGradient,
} from './paint-common.js';

function lantern(ctx, x, y, color, r = 13) {
  glow(ctx, x, y, r * 2.4, 'rgba(255,190,90,0.28)');
  ellipse(ctx, x, y, r * 0.82, r, color);
  line(ctx, x - r * 0.5, y - r * 0.8, x - r * 0.5, y + r * 0.8, 'rgba(0,0,0,0.18)', 2);
  line(ctx, x + r * 0.5, y - r * 0.8, x + r * 0.5, y + r * 0.8, 'rgba(0,0,0,0.18)', 2);
  rect(ctx, x - 5, y - r - 4, 10, 5, '#5b3a29');
  line(ctx, x, y + r, x, y + r + 9, '#f5b942', 2.5);
}

function awning(ctx, x, y, w, colors, altStripe = -1, altColor = null) {
  const stripes = 7;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    const c = i === altStripe ? altColor : colors[i % colors.length];
    poly(ctx, [[x + i * sw, y + 26], [x + (i + 1) * sw, y + 26], [x + (i + 1) * sw - 8, y], [x + i * sw + 8, y]], c);
    circle(ctx, x + i * sw + sw / 2, y + 27, sw / 2 - 1, c);
  }
  rect(ctx, x + 4, y - 4, w - 8, 7, 'rgba(0,0,0,0.18)');
}

function stallFrame(ctx, x, y, w) {
  rect(ctx, x + 8, y, 8, 150, '#6b4632');
  rect(ctx, x + w - 16, y, 8, 150, '#6b4632');
  roundRect(ctx, x, y + 104, w, 52, 5, '#8a5a3b');
  rect(ctx, x, y + 104, w, 10, '#a9713f');
  for (let i = 1; i < 5; i++) line(ctx, x + (w / 5) * i, y + 116, x + (w / 5) * i, y + 152, 'rgba(70,42,22,0.45)', 3);
}

function jar(ctx, x, y, color) {
  roundRect(ctx, x - 9, y - 22, 18, 24, 5, color);
  rect(ctx, x - 6, y - 27, 12, 6, '#5b3a29');
  rect(ctx, x - 9, y - 12, 18, 6, 'rgba(255,255,255,0.35)');
}

export function paintMarket(ctx, variant, t) {
  const alt = variant === 1;
  rect(ctx, 0, 0, 580, 470, verticalGradient(ctx, 0, 470, [[0, '#2c2a5e'], [0.45, '#7a4a7e'], [0.72, '#c96f5a'], [1, '#5e3a4a']]));
  for (let i = 0; i < 42; i++) {
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.5 + i * 2.3));
    circle(ctx, seeded(i + 7) * 580, seeded(i + 80) * 150, 1.6, `rgba(255,255,255,${tw})`);
  }
  // Moon: crescent in the original, full in the twin (DIFF)
  glow(ctx, 532, 56, 52, 'rgba(255,236,180,0.35)');
  circle(ctx, 532, 56, 24, '#ffe9b0');
  if (!alt) circle(ctx, 544, 48, 21, '#35306b');
  else { circle(ctx, 524, 50, 5, '#e8cf8e'); circle(ctx, 540, 64, 4, '#e8cf8e'); }

  // Back buildings
  rect(ctx, 0, 96, 150, 286, '#4a3566');
  rect(ctx, 150, 130, 280, 252, '#5d4070');
  rect(ctx, 430, 104, 150, 278, '#46325f');
  poly(ctx, [[-8, 100], [158, 100], [75, 58]], '#37254e');
  poly(ctx, [[422, 108], [588, 108], [505, 66]], '#37254e');
  rect(ctx, 112, 62, 18, 34, '#37254e');
  for (let i = 0; i < 26; i++) {
    const col = i % 6;
    const row = Math.floor(i / 6);
    const x = 24 + col * 92 + (row % 2) * 22;
    const y = 140 + row * 52;
    if (x > 540 || (x > 36 && x < 112 && y > 140 && y < 200)) continue;
    roundRect(ctx, x, y, 22, 30, 9, seeded(i + 5) > 0.35 ? '#ffd166' : '#3a2c55');
    line(ctx, x + 11, y, x + 11, y + 30, 'rgba(55,37,78,0.7)', 2.5);
  }
  // Window with a plant (DIFF: plant gone in twin)
  roundRect(ctx, 56, 146, 38, 46, 10, '#ffd166');
  line(ctx, 75, 146, 75, 192, 'rgba(55,37,78,0.7)', 3);
  rect(ctx, 52, 190, 46, 8, '#37254e');
  if (!alt) {
    poly(ctx, [[64, 190], [86, 190], [82, 176], [68, 176]], '#c95f4a');
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.45;
      ellipse(ctx, 75 + Math.cos(a) * 13, 168 + Math.sin(a) * 11, 11, 5, '#3fae6a', a);
    }
  }

  // Cobblestone ground
  rect(ctx, 0, 380, 580, 90, '#6e4a56');
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 12; col++) {
      const x = col * 52 + (row % 2) * 26 + 8;
      const y = 394 + row * 20;
      ellipse(ctx, x, y, 22, 8, row % 2 ? '#7d5663' : '#64424f');
    }
  }
  ellipse(ctx, 290, 438, 190, 24, 'rgba(255,190,110,0.16)');

  // String lanterns across the top (one recoloured — DIFF at 178,108)
  const lanternColors = ['#ff6b5e', '#f5b942', '#19b8a6', '#ff8ac2', '#ffd166'];
  for (let row = 0; row < 2; row++) {
    const yBase = 84 + row * 44;
    ctx.beginPath();
    ctx.moveTo(-6, yBase - 26);
    ctx.quadraticCurveTo(290, yBase + 34, 586, yBase - 26);
    ctx.strokeStyle = 'rgba(20,16,40,0.75)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    for (let i = 0; i < 9; i++) {
      const u = (i + 0.5) / 9;
      const x = -6 + 592 * u;
      const y = yBase - 26 + Math.sin(u * Math.PI) * 30 + 16;
      let color = lanternColors[(i + row * 2) % lanternColors.length];
      if (row === 0 && i === 2) { color = alt ? '#6c5ce7' : '#ff6b5e'; }
      // nudge the diff lantern exactly onto its listed spot
      if (row === 0 && i === 2) lantern(ctx, 178, 108, color, 15);
      else lantern(ctx, x, y, color, 12.5);
    }
  }

  // Left stall — awning stripe recoloured (DIFF at 128,238), fruit swapped (DIFF 214,368)
  stallFrame(ctx, 36, 252, 196);
  awning(ctx, 28, 218, 212, ['#e4574f', '#fff1d6'], alt ? 3 : -1, '#19b8a6');
  // hanging herbs + garlic strings
  for (const hx of [64, 96, 196]) {
    line(ctx, hx, 252, hx, 282, '#3fae6a', 2.5);
    for (let i = 0; i < 4; i++) ellipse(ctx, hx + (i % 2 ? 6 : -6), 264 + i * 9, 8, 5, '#57c47e', i % 2 ? 0.7 : -0.7);
  }
  // bread loaves
  for (let i = 0; i < 3; i++) {
    ellipse(ctx, 76 + i * 34, 348, 17, 10, '#e0a458');
    line(ctx, 68 + i * 34, 343, 76 + i * 34, 348, '#b97c36', 2.5);
    line(ctx, 80 + i * 34, 342, 88 + i * 34, 347, '#b97c36', 2.5);
  }
  // fruit pile: oranges vs apples
  poly(ctx, [[182, 392], [246, 392], [238, 362], [190, 362]], '#8a5a3b');
  const fruit = alt ? '#d64550' : '#ff9435';
  const fruitPositions = [[198, 358], [216, 358], [234, 358], [207, 344], [225, 344], [216, 332]];
  // centre the pile on the diff spot visually (214,368 is the crate mouth)
  for (const [fx, fy] of fruitPositions) {
    circle(ctx, fx - 2, fy + 14, 11, fruit);
    ellipse(ctx, fx + 3, fy + 4, 6, 3, '#3fae6a', -0.6);
  }
  jar(ctx, 58, 396, '#c95f4a');
  jar(ctx, 84, 398, '#7a4a7e');

  // Centre stall — sign star (DIFF 322,188), bottle colour (DIFF 356,392)
  stallFrame(ctx, 246, 258, 172);
  awning(ctx, 238, 224, 188, ['#2a9d8f', '#fff1d6']);
  line(ctx, 300, 224, 306, 202, '#5b3a29', 3);
  line(ctx, 344, 224, 338, 202, '#5b3a29', 3);
  roundRect(ctx, 288, 168, 68, 40, 8, '#5b3a29');
  roundRect(ctx, 293, 173, 58, 30, 6, '#7a4a2e');
  if (!alt) star(ctx, 322, 188, 13, '#ffd166'); // DIFF: star gone
  else circle(ctx, 322, 188, 5, '#a9713f');
  // jars and bottles on the counter
  jar(ctx, 276, 364, '#e4574f');
  jar(ctx, 302, 366, '#f5b942');
  jar(ctx, 328, 364, '#2a9d8f');
  // tall bottle at the diff spot
  roundRect(ctx, 347, 372, 18, 34, 6, alt ? '#6c5ce7' : '#19b8a6');
  rect(ctx, 352, 358, 8, 16, alt ? '#6c5ce7' : '#19b8a6');
  rect(ctx, 351, 354, 10, 6, '#5b3a29');
  rect(ctx, 350, 384, 12, 10, 'rgba(255,255,255,0.4)');
  jar(ctx, 386, 366, '#ff8ac2');
  // flower buckets in front
  for (const [bx, petal] of [[262, '#ff8ac2'], [398, '#ffd166']]) {
    poly(ctx, [[bx - 15, 428], [bx + 15, 428], [bx + 11, 398], [bx - 11, 398]], '#4a6fa5');
    flower(ctx, bx - 8, 390, petal, '#fff1d6', 8);
    flower(ctx, bx + 7, 384, '#ff6b5e', '#ffd166', 8);
    flower(ctx, bx, 396, petal, '#fff1d6', 7);
  }

  // Right stall + balloons (one balloon missing — DIFF 502,152)
  stallFrame(ctx, 434, 262, 132);
  awning(ctx, 428, 228, 144, ['#6c5ce7', '#fff1d6']);
  for (let i = 0; i < 4; i++) jar(ctx, 462 + i * 28, 368, lanternColors[i % lanternColors.length]);
  // stacked rugs / fabrics
  roundRect(ctx, 448, 388, 52, 12, 4, '#e4574f');
  roundRect(ctx, 452, 400, 46, 12, 4, '#2a9d8f');
  roundRect(ctx, 456, 412, 40, 12, 4, '#f5b942');
  const sway = Math.sin(t * 1.3) * 4;
  const balloons = [
    [470, 168, '#ff6b5e'], [502, 152, '#19b8a6'], [532, 172, '#f5b942'], [488, 196, '#ff8ac2'],
  ];
  for (const [bx, by, bc] of balloons) {
    if (alt && bx === 502) continue; // DIFF: balloon floated off
    line(ctx, bx + sway, by + 24, 500, 268, 'rgba(255,255,255,0.55)', 1.8);
    ellipse(ctx, bx + sway, by, 19, 24, bc);
    ellipse(ctx, bx + sway - 6, by - 8, 6, 9, 'rgba(255,255,255,0.45)', -0.4);
    poly(ctx, [[bx + sway - 4, by + 24], [bx + sway + 4, by + 24], [bx + sway, by + 30]], bc);
  }

  // Market cat sitting by the centre stall (DIFF: missing in twin)
  if (!alt) {
    const cx = 438;
    const cy = 430;
    ellipse(ctx, cx, cy + 8, 17, 15, '#3a3f58');
    circle(ctx, cx, cy - 14, 13, '#3a3f58');
    poly(ctx, [[cx - 12, cy - 22], [cx - 4, cy - 34], [cx - 1, cy - 20]], '#3a3f58');
    poly(ctx, [[cx + 12, cy - 22], [cx + 4, cy - 34], [cx + 1, cy - 20]], '#3a3f58');
    circle(ctx, cx - 5, cy - 15, 2.2, '#ffd166');
    circle(ctx, cx + 5, cy - 15, 2.2, '#ffd166');
    ctx.beginPath();
    ctx.moveTo(cx + 15, cy + 16);
    ctx.quadraticCurveTo(cx + 34, cy + 12, cx + 30, cy - 8 + Math.sin(t * 2.2) * 3);
    ctx.strokeStyle = '#3a3f58';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.stroke();
    ellipse(ctx, cx - 8, cy + 22, 8, 4, '#2e3348');
    ellipse(ctx, cx + 8, cy + 22, 8, 4, '#2e3348');
  }
  // Bicycle wheel leaning at far left
  ctx.beginPath();
  ctx.arc(24, 428, 26, 0, Math.PI * 2);
  ctx.strokeStyle = '#d9dee8';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    line(ctx, 24, 428, 24 + Math.cos(a) * 25, 428 + Math.sin(a) * 25, 'rgba(217,222,232,0.7)', 1.8);
  }
}
