// Case 1 — Harbor Dawn. variant 0 = original, variant 1 = altered twin;
// the seven altered spots match the difference list in scenes.js.
import {
  circle, cloud, ellipse, glow, line, poly, rect, roundRect, seeded, star, verticalGradient,
} from './paint-common.js';

function gull(ctx, x, y, s, color) {
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y);
  ctx.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
  ctx.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function barrel(ctx, x, y, body, band) {
  roundRect(ctx, x - 17, y - 24, 34, 48, 9, body);
  rect(ctx, x - 17, y - 14, 34, 5, band);
  rect(ctx, x - 17, y + 9, 34, 5, band);
  ellipse(ctx, x, y - 24, 17, 6, band);
}

function crate(ctx, x, y, w, h, fill) {
  roundRect(ctx, x, y, w, h, 3, fill);
  line(ctx, x + 3, y + 3, x + w - 3, y + h - 3, 'rgba(90,55,25,0.55)', 3);
  line(ctx, x + w - 3, y + 3, x + 3, y + h - 3, 'rgba(90,55,25,0.55)', 3);
  ctx.strokeStyle = 'rgba(90,55,25,0.7)';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
}

export function paintHarbor(ctx, variant, t) {
  const alt = variant === 1;
  // Sky and dawn sun
  rect(ctx, 0, 0, 580, 470, verticalGradient(ctx, 0, 310, [[0, '#7ec8ee'], [0.55, '#cdeef7'], [1, '#ffe3ba']]));
  glow(ctx, 168, 92, 96, 'rgba(255,196,86,0.55)');
  circle(ctx, 168, 92, 34, '#ffd166');
  circle(ctx, 168, 92, 27, '#ffe29a');
  cloud(ctx, 66, 52, 0.85, 'rgba(255,255,255,0.92)');
  cloud(ctx, 300, 44, 0.7, 'rgba(255,255,255,0.85)');
  cloud(ctx, 540, 118, 0.62, 'rgba(255,244,224,0.9)');
  if (!alt) cloud(ctx, 468, 64, 0.72, 'rgba(255,255,255,0.95)'); // DIFF: cloud gone
  // Distant headlands
  poly(ctx, [[0, 292], [120, 218], [238, 292]], '#7fa8c9');
  poly(ctx, [[150, 292], [300, 232], [430, 292]], '#93b8d4');
  poly(ctx, [[380, 292], [500, 240], [580, 292]], '#7fa8c9');
  // Sea
  rect(ctx, 0, 290, 580, 180, verticalGradient(ctx, 290, 470, [[0, '#3aa7c9'], [1, '#1668a8']]));
  for (let i = 0; i < 46; i++) {
    const x = seeded(i + 3) * 570 + 5;
    const y = 302 + seeded(i + 60) * 128;
    const w = 14 + seeded(i + 90) * 30;
    const bob = Math.sin(t * 1.4 + i * 1.7) * 2;
    line(ctx, x, y + bob, x + w, y + bob, 'rgba(255,255,255,0.35)', 2.4);
  }
  // Sun reflection path
  for (let i = 0; i < 9; i++) {
    const y = 300 + i * 16;
    const w = 26 + i * 7;
    line(ctx, 168 - w / 2 + Math.sin(t * 2 + i) * 4, y, 168 + w / 2, y, 'rgba(255,209,102,0.5)', 4);
  }
  // Gulls (one missing in the twin)
  gull(ctx, 330, 92, 1, '#33506e');
  gull(ctx, 356, 122, 0.8, '#33506e');
  if (!alt) gull(ctx, 392, 104, 1.05, '#223d59'); // DIFF: gull missing
  gull(ctx, 428, 132, 0.75, '#33506e');
  gull(ctx, 250, 140, 0.7, '#4a6a8a');

  // Rocky point + lighthouse (left)
  poly(ctx, [[8, 348], [52, 306], [128, 306], [168, 348], [150, 372], [28, 372]], '#5d6b7d');
  poly(ctx, [[30, 348], [70, 318], [118, 330], [96, 356]], '#71839a');
  // tower with stripes
  poly(ctx, [[74, 306], [110, 306], [104, 178], [80, 178]], '#fff6ea');
  poly(ctx, [[77, 262], [107, 262], [105, 232], [79, 232]], '#e4574f');
  poly(ctx, [[79, 212], [105, 212], [104, 188], [80, 188]], '#e4574f');
  roundRect(ctx, 84, 272, 16, 24, 7, '#33506e'); // door
  circle(ctx, 92, 222, 6, '#33506e');
  // gallery + lamp room
  rect(ctx, 70, 170, 44, 8, '#33506e');
  if (!alt) glow(ctx, 92, 158, 52, 'rgba(255,214,110,0.75)');
  roundRect(ctx, 78, 142, 28, 30, 4, alt ? '#8b98a8' : '#ffd166'); // DIFF: lamp dark
  line(ctx, 92, 142, 92, 172, '#33506e', 3);
  poly(ctx, [[72, 144], [112, 144], [92, 122]], '#c73e3a');
  circle(ctx, 92, 120, 4, '#33506e');

  // Shore cottages (right)
  poly(ctx, [[438, 300], [486, 252], [580, 258], [580, 310], [438, 310]], '#69a86b');
  const cottage = (x, y, wall, roof) => {
    rect(ctx, x, y, 62, 48, wall);
    poly(ctx, [[x - 6, y + 2], [x + 68, y + 2], [x + 31, y - 26]], roof);
    roundRect(ctx, x + 24, y + 22, 15, 26, 3, '#6b4632');
  };
  cottage(452, 238, '#ffe8c9', '#b8544a');
  cottage(516, 226, '#d9ecff', '#4a6fa5');
  roundRect(ctx, 462, 250, 14, 14, 2, '#ffd166');
  // DIFF: this cottage window is lit in the original, dark in the twin
  roundRect(ctx, 521, 241, 15, 15, 2, alt ? '#33506e' : '#ffd166');
  roundRect(ctx, 560, 241, 13, 13, 2, '#ffd166');
  circle(ctx, 446, 282, 16, '#3f8f57');
  circle(ctx, 572, 288, 18, '#3f8f57');
  rect(ctx, 443, 288, 6, 18, '#6b4632');

  // Sailboat (centre)
  const bobY = Math.sin(t * 1.6) * 3;
  line(ctx, 286, 198 + bobY, 286, 348 + bobY, '#6b4632', 5);
  poly(ctx, [[292, 206 + bobY], [292, 332 + bobY], [356, 332 + bobY]], '#ffffff');
  poly(ctx, [[280, 222 + bobY], [280, 332 + bobY], [228, 332 + bobY]], '#ffe8c9');
  poly(ctx, [[292, 206 + bobY], [356, 332 + bobY], [292, 332 + bobY]], 'rgba(126,200,238,0.35)');
  // DIFF: sail emblem colour
  circle(ctx, 312, 282 + bobY, 17, alt ? '#19b8a6' : '#e4574f');
  star(ctx, 312, 282 + bobY, 11, '#fff7e8');
  poly(ctx, [[226, 340 + bobY], [360, 340 + bobY], [338, 368 + bobY], [248, 368 + bobY]], '#b8544a');
  rect(ctx, 226, 340 + bobY, 134, 7, '#8c3a34');
  circle(ctx, 268, 354 + bobY, 5, '#ffd166');
  circle(ctx, 296, 354 + bobY, 5, '#ffd166');
  circle(ctx, 324, 354 + bobY, 5, '#ffd166');
  poly(ctx, [[286, 198 + bobY], [314, 206 + bobY], [286, 214 + bobY]], '#f5b942');

  // Fishing boat (right)
  const bob2 = Math.sin(t * 1.6 + 2) * 2.5;
  poly(ctx, [[418, 372 + bob2], [552, 372 + bob2], [532, 398 + bob2], [440, 398 + bob2]], '#d96c47');
  rect(ctx, 418, 372 + bob2, 134, 7, '#a34a2e');
  roundRect(ctx, 452, 338 + bob2, 52, 36, 4, '#fff6ea');
  roundRect(ctx, 462, 346 + bob2, 14, 14, 2, '#7ec8ee');
  roundRect(ctx, 482, 346 + bob2, 14, 14, 2, '#7ec8ee');
  line(ctx, 482, 318 + bob2, 482, 372 + bob2, '#6b4632', 4);
  if (!alt) poly(ctx, [[482, 320 + bob2], [512, 330 + bob2], [482, 340 + bob2]], '#ff8a3d'); // DIFF: pennant gone
  circle(ctx, 530, 386 + bob2, 9, '#ffffff');
  circle(ctx, 530, 386 + bob2, 5, '#e4574f');
  crate(ctx, 512, 350 + bob2, 30, 22, '#c98d54');

  // Buoy
  const buoyY = 392 + Math.sin(t * 2 + 1) * 3;
  poly(ctx, [[382, buoyY - 16], [396, buoyY + 8], [368, buoyY + 8]], '#e4574f');
  rect(ctx, 368, buoyY - 2, 28, 6, '#ffffff');
  circle(ctx, 382, buoyY - 20, 5, '#ffd166');

  // Pier foreground
  rect(ctx, 0, 412, 580, 58, '#8a5a3b');
  for (let x = 0; x < 580; x += 46) line(ctx, x, 412, x, 470, 'rgba(70,42,22,0.5)', 3);
  line(ctx, 0, 412, 580, 412, '#6b4632', 5);
  line(ctx, 0, 440, 580, 440, 'rgba(70,42,22,0.35)', 3);
  for (const px of [24, 214, 404, 556]) rect(ctx, px, 398, 10, 30, '#6b4632');
  // bunting between pier posts
  const flagColors = ['#ff6b5e', '#f5b942', '#19b8a6', '#6c5ce7', '#ff8a3d'];
  for (let span = 0; span < 3; span++) {
    const x0 = [29, 219, 409][span];
    const x1 = [214, 404, 556][span];
    ctx.beginPath();
    ctx.moveTo(x0, 402);
    ctx.quadraticCurveTo((x0 + x1) / 2, 428, x1, 402);
    ctx.strokeStyle = 'rgba(23,35,59,0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();
    for (let i = 1; i < 7; i++) {
      const u = i / 7;
      const x = x0 + (x1 - x0) * u;
      const y = 402 + Math.sin(u * Math.PI) * 15;
      poly(ctx, [[x - 8, y], [x + 8, y], [x, y + 16]], flagColors[(i + span) % flagColors.length]);
    }
  }
  barrel(ctx, 92, 434, '#2a7f9e', '#1d5f78');
  barrel(ctx, 150, 428, alt ? '#7b5ea7' : '#19b8a6', '#33506e'); // DIFF: barrel colour
  barrel(ctx, 208, 436, '#c98d54', '#8a5a3b');
  crate(ctx, 262, 424, 44, 36, '#d9a05f');
  crate(ctx, 276, 396, 36, 30, '#c98d54');
  // coiled rope + lantern on the pier
  ctx.beginPath();
  ctx.arc(356, 442, 17, 0, Math.PI * 2);
  ctx.strokeStyle = '#e8d8ae';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(356, 442, 8, 0, Math.PI * 2);
  ctx.stroke();
  glow(ctx, 470, 428, 34, 'rgba(255,205,100,0.5)');
  roundRect(ctx, 460, 412, 20, 30, 5, '#33506e');
  roundRect(ctx, 464, 417, 12, 18, 3, '#ffd166');
  line(ctx, 462, 412, 478, 412, '#33506e', 4);
  // perched gull on a post
  ellipse(ctx, 561, 390, 13, 9, '#ffffff', -0.3);
  circle(ctx, 572, 382, 6.5, '#ffffff');
  poly(ctx, [[578, 382], [588, 385], [578, 388]], '#f5a623');
  circle(ctx, 574, 381, 1.8, '#17233b');
}
