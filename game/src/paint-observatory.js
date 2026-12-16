// Case 3 — Observatory Night. variant 1 alters the eleven listed spots.
import {
  circle, ellipse, glow, line, pineTree, poly, rect, roundRect, seeded, star, verticalGradient,
} from './paint-common.js';

function pathLantern(ctx, x, y, lit) {
  rect(ctx, x - 3, y, 6, 44, '#4a3a2e');
  if (lit) glow(ctx, x, y - 8, 40, 'rgba(255,205,100,0.55)');
  roundRect(ctx, x - 10, y - 20, 20, 24, 4, '#2e3348');
  roundRect(ctx, x - 6, y - 16, 12, 16, 3, lit ? '#ffd166' : '#5a6478');
  poly(ctx, [[x - 13, y - 20], [x + 13, y - 20], [x, y - 30]], '#2e3348');
}

export function paintObservatory(ctx, variant, t) {
  const alt = variant === 1;
  rect(ctx, 0, 0, 580, 470, verticalGradient(ctx, 0, 470, [[0, '#0d1440'], [0.55, '#1d2a63'], [1, '#33477e']]));
  // Aurora ribbons
  for (let band = 0; band < 2; band++) {
    ctx.beginPath();
    for (let x = 0; x <= 580; x += 20) {
      const y = 52 + band * 30 + Math.sin(x / 90 + t * 0.35 + band * 2) * 16;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    for (let x = 580; x >= 0; x -= 20) {
      const y = 92 + band * 30 + Math.sin(x / 90 + t * 0.35 + band * 2) * 16;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = band ? 'rgba(64,224,190,0.13)' : 'rgba(120,240,200,0.18)';
    ctx.fill();
  }
  // Stars
  for (let i = 0; i < 110; i++) {
    const x = seeded(i + 11) * 580;
    const y = seeded(i + 140) * 260;
    const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.8 + i * 1.9));
    circle(ctx, x, y, seeded(i + 31) > 0.85 ? 2.2 : 1.3, `rgba(255,255,255,${tw})`);
  }
  // Bright named star (DIFF: vanished)
  if (!alt) {
    glow(ctx, 196, 74, 30, 'rgba(190,220,255,0.6)');
    star(ctx, 196, 74, 13, '#eaf4ff', 4);
    circle(ctx, 196, 74, 3.5, '#ffffff');
  }
  // Constellation with one link missing in the twin (DIFF at 286,150)
  const cons = [[238, 118], [268, 138], [286, 150], [312, 132], [338, 156]];
  for (let i = 0; i < cons.length - 1; i++) {
    if (alt && i === 1) continue; // the link into the middle star
    line(ctx, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], 'rgba(170,200,255,0.65)', 2);
  }
  for (const [sx, sy] of cons) {
    glow(ctx, sx, sy, 14, 'rgba(170,200,255,0.45)');
    star(ctx, sx, sy, 7, '#dbeaff', 4);
  }
  // Comet (DIFF: gone)
  if (!alt) {
    const cx = 452;
    const cy = 84;
    for (let i = 0; i < 5; i++) {
      line(ctx, cx, cy, cx - 58 - i * 9, cy - 30 - i * 4, `rgba(160,225,255,${0.55 - i * 0.09})`, 5 - i * 0.7);
    }
    glow(ctx, cx, cy, 30, 'rgba(190,235,255,0.7)');
    circle(ctx, cx, cy, 9, '#eaf9ff');
    circle(ctx, cx - 2, cy - 2, 4, '#ffffff');
  }
  // Moon with an extra crater in the twin (DIFF at 540,140)
  glow(ctx, 528, 132, 64, 'rgba(235,240,255,0.32)');
  circle(ctx, 528, 132, 31, '#eef2ff');
  circle(ctx, 516, 120, 6, '#ccd6ee');
  circle(ctx, 536, 150, 4.5, '#ccd6ee');
  if (alt) circle(ctx, 540, 140, 7, '#b9c6e4');
  // Mountains
  poly(ctx, [[0, 330], [110, 226], [210, 330]], '#26355e');
  poly(ctx, [[86, 252], [110, 226], [134, 252], [118, 244], [104, 254]], '#e8efff');
  poly(ctx, [[330, 330], [450, 238], [580, 330]], '#222f56');
  poly(ctx, [[426, 262], [450, 238], [474, 262], [458, 254], [444, 264]], '#e8efff');
  // Snow ground
  rect(ctx, 0, 330, 580, 140, verticalGradient(ctx, 330, 470, [[0, '#c9d9f2'], [1, '#eef4ff']]));
  ellipse(ctx, 120, 420, 190, 42, 'rgba(255,255,255,0.55)');
  ellipse(ctx, 470, 448, 190, 36, 'rgba(190,210,240,0.5)');
  for (let i = 0; i < 36; i++) {
    circle(ctx, seeded(i + 201) * 580, 348 + seeded(i + 260) * 112, 1.6, 'rgba(255,255,255,0.9)');
  }
  // Back pine forest
  for (let i = 0; i < 12; i++) {
    const x = 18 + i * 50 + seeded(i + 9) * 16;
    if (x > 130 && x < 400) continue;
    pineTree(ctx, x, 356, 74 + seeded(i + 4) * 30, '#173d33', '#1f5240');
  }

  // Observatory building + dome
  roundRect(ctx, 140, 262, 230, 108, 8, '#e8e2d4');
  rect(ctx, 140, 262, 230, 14, '#cbbfa5');
  for (const wx of [164, 238, 312]) {
    roundRect(ctx, wx, 318, 26, 34, 11, '#ffd166');
    line(ctx, wx + 13, 318, wx + 13, 352, 'rgba(90,70,40,0.6)', 2.5);
  }
  roundRect(ctx, 240, 322, 30, 48, 13, '#6b4632');
  circle(ctx, 263, 348, 3, '#ffd166');
  // dome
  ctx.beginPath();
  ctx.arc(255, 264, 104, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#9fb4d8';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(255, 264, 104, Math.PI, 0);
  ctx.strokeStyle = '#7186ad';
  ctx.lineWidth = 4;
  ctx.stroke();
  for (const a of [0.35, 0.7, 1.05, 2.1, 2.45, 2.8]) {
    line(ctx, 255, 264, 255 + Math.cos(Math.PI + a) * -104 * Math.cos(a) * 0 + Math.cos(a + Math.PI) * 104, 264 + Math.sin(a + Math.PI) * 104, 'rgba(113,134,173,0.55)', 2.5);
  }
  // dome slit + round window (DIFF: window dark at 196,196)
  poly(ctx, [[292, 168], [322, 182], [306, 264], [282, 264]], '#2a3a63');
  if (!alt) glow(ctx, 196, 196, 30, 'rgba(255,205,100,0.5)');
  circle(ctx, 196, 196, 15, '#7186ad');
  circle(ctx, 196, 196, 11, alt ? '#2a3a63' : '#ffd166');
  line(ctx, 185, 196, 207, 196, '#7186ad', 2.5);
  line(ctx, 196, 185, 196, 207, '#7186ad', 2.5);
  // Telescope poking from the slit (DIFF: tube colour at 330,214)
  ctx.save();
  ctx.translate(330, 214);
  ctx.rotate(-0.62);
  roundRect(ctx, -52, -13, 104, 26, 12, alt ? '#7b5ea7' : '#c98d3d');
  roundRect(ctx, 34, -16, 22, 32, 7, alt ? '#5e4685' : '#a9713f');
  circle(ctx, 52, 0, 9, '#bfe8ff');
  rect(ctx, -58, -6, 12, 12, '#4a3a2e');
  ctx.restore();
  line(ctx, 306, 238, 288, 276, '#4a3a2e', 5);
  line(ctx, 306, 238, 326, 276, '#4a3a2e', 5);
  // Small satellite dish
  line(ctx, 118, 370, 118, 338, '#7186ad', 5);
  ctx.beginPath();
  ctx.arc(128, 330, 24, Math.PI * 0.65, Math.PI * 1.55);
  ctx.strokeStyle = '#dbe6f7';
  ctx.lineWidth = 6;
  ctx.stroke();
  line(ctx, 118, 338, 140, 318, '#7186ad', 3);
  circle(ctx, 141, 317, 4, '#ff6b5e');

  // Foreground pine + owl (DIFF: owl gone at 84,292)
  pineTree(ctx, 52, 448, 210, '#12332a', '#1a4a38');
  line(ctx, 58, 306, 112, 296, '#4a3a2e', 7);
  if (!alt) {
    ellipse(ctx, 84, 292, 15, 19, '#8a6a4a');
    ellipse(ctx, 84, 298, 10, 12, '#e8d8ae');
    circle(ctx, 84, 276, 13, '#8a6a4a');
    poly(ctx, [[73, 268], [76, 256], [82, 266]], '#8a6a4a');
    poly(ctx, [[95, 268], [92, 256], [86, 266]], '#8a6a4a');
    circle(ctx, 79, 276, 5.5, '#fff7e8');
    circle(ctx, 89, 276, 5.5, '#fff7e8');
    const blink = Math.sin(t * 0.9) > 0.96;
    circle(ctx, 79, 276, blink ? 0.8 : 2.6, '#17233b');
    circle(ctx, 89, 276, blink ? 0.8 : 2.6, '#17233b');
    poly(ctx, [[81, 282], [87, 282], [84, 287]], '#f5a623');
  }
  pineTree(ctx, 548, 452, 150, '#12332a', '#1a4a38');
  pineTree(ctx, 416, 430, 104, '#173d33', '#1f5240');

  // Cabin (right) — smoke (DIFF 470,300) and window (DIFF 512,356)
  rect(ctx, 446, 330, 112, 76, '#7a4a2e');
  for (let i = 0; i < 4; i++) line(ctx, 446, 348 + i * 17, 558, 348 + i * 17, 'rgba(70,42,22,0.55)', 3);
  poly(ctx, [[434, 334], [570, 334], [502, 292]], '#4a3a5e');
  poly(ctx, [[434, 334], [570, 334], [502, 292]], 'rgba(255,255,255,0.16)');
  rect(ctx, 462, 300, 16, 30, '#5d6478'); // chimney
  rect(ctx, 459, 296, 22, 8, '#454e63');
  if (!alt) {
    for (let i = 0; i < 3; i++) {
      const rise = (t * 9 + i * 16) % 44;
      circle(ctx, 470 + Math.sin(t + i * 2) * 4 + rise * 0.22, 288 - rise, 8 + rise * 0.22, `rgba(235,240,255,${0.75 - rise / 70})`);
    }
  }
  roundRect(ctx, 500, 344, 25, 25, 4, alt ? '#2a3a63' : '#ffd166'); // DIFF window
  line(ctx, 512, 344, 512, 369, 'rgba(70,42,22,0.65)', 2.5);
  roundRect(ctx, 460, 356, 26, 50, 5, '#4a3220');
  circle(ctx, 480, 382, 3, '#ffd166');
  // wood pile + sled
  for (let i = 0; i < 5; i++) {
    circle(ctx, 532 + (i % 3) * 15, 398 - Math.floor(i / 3) * 14, 7.5, '#a9713f');
    circle(ctx, 532 + (i % 3) * 15, 398 - Math.floor(i / 3) * 14, 3.5, '#d9b078');
  }
  // Winding path + footprints
  ctx.beginPath();
  ctx.moveTo(252, 470);
  ctx.quadraticCurveTo(300, 420, 392, 428);
  ctx.quadraticCurveTo(450, 434, 472, 408);
  ctx.strokeStyle = 'rgba(160,185,225,0.65)';
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.stroke();
  for (let i = 0; i < 7; i++) {
    ellipse(ctx, 272 + i * 28, 452 - i * 5 + (i % 2) * 7, 6, 3.5, 'rgba(140,165,210,0.8)', 0.4);
  }
  // Path lanterns (left one out in the twin — DIFF 150,398)
  pathLantern(ctx, 150, 398, !alt);
  pathLantern(ctx, 430, 402, true);
  // Signpost with a flipped arrow (DIFF 392,424)
  rect(ctx, 388, 404, 8, 52, '#6b4632');
  if (!alt) {
    poly(ctx, [[368, 414], [408, 414], [420, 424], [408, 434], [368, 434]], '#a9713f');
    star(ctx, 384, 424, 7, '#ffd166', 4);
  } else {
    poly(ctx, [[416, 414], [376, 414], [364, 424], [376, 434], [416, 434]], '#a9713f');
    star(ctx, 400, 424, 7, '#ffd166', 4);
  }
  circle(ctx, 392, 402, 5, '#8a5a3b');
  // Deer silhouette at the treeline
  ellipse(ctx, 96, 372, 20, 12, '#26355e');
  line(ctx, 112, 364, 124, 346, '#26355e', 7);
  ellipse(ctx, 128, 344, 9, 6, '#26355e', -0.4);
  line(ctx, 130, 338, 138, 324, '#26355e', 3);
  line(ctx, 136, 330, 146, 326, '#26355e', 2.5);
  for (const lx of [84, 94, 106, 114]) line(ctx, lx, 380, lx - 2, 402, '#26355e', 4);
}
