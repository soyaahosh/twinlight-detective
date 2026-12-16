// All screen drawing: HUD, twin panels, markers, buttons and overlays.
// The scene art itself lives in the paint-*.js modules.
import {
  FONT_BODY, FONT_DISPLAY, PALETTE, PANEL_H, PANEL_W, PANEL_X, PANEL_Y,
  VIEW_H, VIEW_W, formatTime,
} from './config.js';
import { LEVELS } from './scenes.js';
import { level, remaining } from './game-state.js';
import { circle, ellipse, line, poly, roundRect, roundRectPath, seeded, star } from './paint-common.js';
import { isMuted } from './audio.js';

export function layoutButtons(state) {
  const buttons = [];
  const add = (id, x, y, w, h, label) => buttons.push({ id, x, y, w, h, label });
  add('mute', VIEW_W - 164, 18, 148, 40, isMuted() ? 'SOUND OFF' : 'SOUND ON');
  if (state.screen === 'title') {
    add('play', VIEW_W / 2 - 128, 528, 256, 66, '▶  PLAY CASE 1');
    LEVELS.forEach((lv, i) => add(`level-${i}`, 36 + i * 308, 672, 292, 104, lv.short));
  } else if (state.screen === 'playing') {
    add('hint', 452, 712, 172, 54, `HINT  × ${state.hintsLeft}`);
    add('pause', 640, 712, 150, 54, '❚❚  PAUSE');
    add('restart', 806, 712, 164, 54, '↻  RESTART');
    add('menu', 986, 712, 128, 54, 'MENU');
  } else if (state.screen === 'paused') {
    add('resume', VIEW_W / 2 - 150, 430, 300, 60, '▶  RESUME');
    add('restart', VIEW_W / 2 - 150, 506, 146, 54, '↻ RESTART');
    add('menu', VIEW_W / 2 + 4, 506, 146, 54, 'MENU');
  } else if (state.screen === 'complete') {
    add('next', VIEW_W / 2 - 170, 532, 340, 60, `NEXT CASE  ▶`);
    add('restart', VIEW_W / 2 - 170, 604, 164, 48, '↻ REPLAY');
    add('menu', VIEW_W / 2 + 6, 604, 164, 48, 'MENU');
  } else if (state.screen === 'failed') {
    add('restart', VIEW_W / 2 - 170, 532, 340, 60, '↻  TRY AGAIN');
    add('menu', VIEW_W / 2 - 90, 604, 180, 48, 'MENU');
  } else if (state.screen === 'champion') {
    add('play', VIEW_W / 2 - 170, 532, 340, 60, '▶  PLAY AGAIN');
    add('menu', VIEW_W / 2 - 90, 604, 180, 48, 'MENU');
  }
  return buttons;
}

function text(ctx, str, x, y, size, color, align = 'center', weight = 700, font = FONT_DISPLAY) {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function drawButton(ctx, b, mouse, primary = false) {
  const hover = mouse && mouse.x >= b.x && mouse.x <= b.x + b.w && mouse.y >= b.y && mouse.y <= b.y + b.h;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.4)';
  ctx.shadowBlur = hover ? 16 : 8;
  ctx.shadowOffsetY = hover ? 5 : 3;
  roundRect(ctx, b.x, b.y, b.w, b.h, 16, primary ? PALETTE.gold : hover ? PALETTE.hudSoft : PALETTE.hud);
  ctx.restore();
  ctx.strokeStyle = primary ? '#c98a1d' : 'rgba(255,247,232,0.35)';
  ctx.lineWidth = 2.5;
  roundRectPath(ctx, b.x, b.y, b.w, b.h, 16);
  ctx.stroke();
  text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.h > 58 ? 27 : 20,
    primary ? PALETTE.ink : PALETTE.paper);
}

function magnifier(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = r * 0.32;
  ctx.stroke();
  line(ctx, x + r * 0.72, y + r * 0.72, x + r * 1.45, y + r * 1.45, color, r * 0.36);
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.42, Math.PI * 0.9, Math.PI * 1.5);
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = r * 0.18;
  ctx.stroke();
}

function heart(ctx, x, y, s, filled) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.85);
  ctx.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.75, y - s * 1.25, x, y - s * 0.45);
  ctx.bezierCurveTo(x + s * 0.75, y - s * 1.25, x + s * 1.5, y - s * 0.1, x, y + s * 0.85);
  ctx.closePath();
  ctx.fillStyle = filled ? PALETTE.coral : 'rgba(255,247,232,0.18)';
  ctx.fill();
  if (filled) ellipse(ctx, x - s * 0.42, y - s * 0.42, s * 0.28, s * 0.18, 'rgba(255,255,255,0.55)', -0.6);
}

function drawBackdrop(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#141f3d');
  g.addColorStop(0.6, '#1d2a4a');
  g.addColorStop(1, '#101830');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  for (let i = 0; i < 70; i++) {
    const x = seeded(i + 900) * VIEW_W;
    const y = seeded(i + 990) * VIEW_H;
    const tw = 0.12 + 0.3 * Math.abs(Math.sin(t * 1.2 + i * 2.1));
    circle(ctx, x, y, 1.7, `rgba(255,235,190,${tw})`);
  }
}

function drawHud(ctx, state, now) {
  const lv = level(state);
  if (state.screen === 'title') {
    magnifier(ctx, 118, 58, 26, PALETTE.gold);
    text(ctx, 'Spot every difference between the twin pictures — before the clock runs out!',
      640, 112, 24, '#cfe0ff', 'center', 600, FONT_BODY);
    return;
  }
  // Left: brand + case name
  magnifier(ctx, 62, 48, 19, PALETTE.gold);
  text(ctx, 'TWINLIGHT DETECTIVE', 96, 40, 25, PALETTE.paper, 'left');
  text(ctx, lv.name, 96, 74, 23, lv.accent, 'left');
  text(ctx, lv.tagline, 96, 104, 16.5, '#aebfe6', 'left', 500, FONT_BODY);
  // Centre: the remaining counter — the biggest thing on screen
  const left = remaining(state);
  roundRect(ctx, 492, 16, 296, 104, 22, left === 0 ? '#14532d' : '#fff7e8');
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  roundRectPath(ctx, 492, 16, 296, 104, 22);
  ctx.stroke();
  text(ctx, left === 0 ? 'ALL FOUND!' : `${left} LEFT`, 640, 58, left === 0 ? 42 : 56, left === 0 ? '#2ee6a8' : PALETTE.ink);
  text(ctx, `${state.found.size} of ${lv.differences.length} differences found`, 640, 100, 19,
    left === 0 ? '#c9f7e3' : '#5a6a8f', 'center', 600, FONT_BODY);
  // Right: timer, score, hearts (mute button sits above these)
  const urgent = state.timeLeft <= 15 && state.screen === 'playing';
  const pulse = urgent ? 1 + Math.sin(now / 130) * 0.06 : 1;
  ctx.save();
  ctx.translate(928, 92);
  ctx.scale(pulse, pulse);
  text(ctx, `◷ ${formatTime(state.timeLeft)}`, 0, 0, 44, urgent ? PALETTE.bad : PALETTE.paper);
  ctx.restore();
  text(ctx, `SCORE ${state.score.toLocaleString('en-US')}`, 928, 126, 20, PALETTE.gold);
  for (let i = 0; i < 3; i++) heart(ctx, 1052 + i * 44, 92, 15, i < state.hearts);
  text(ctx, 'HEARTS', 1096, 126, 15, '#aebfe6', 'center', 600, FONT_BODY);
  // Timer bar
  const frac = Math.max(0, Math.min(1, state.timeLeft / lv.seconds));
  roundRect(ctx, 36, 132, VIEW_W - 72, 9, 5, 'rgba(255,247,232,0.16)');
  if (frac > 0) roundRect(ctx, 36, 132, (VIEW_W - 72) * frac, 9, 5, urgent ? PALETTE.bad : PALETTE.teal);
}

function drawTitle(ctx) {
  // Two-tone title centred as one line.
  ctx.font = `800 66px ${FONT_DISPLAY}`;
  const a = 'TWINLIGHT ';
  const b = 'DETECTIVE';
  const wa = ctx.measureText(a).width;
  const wb = ctx.measureText(b).width;
  const x0 = 640 - (wa + wb) / 2;
  text(ctx, a, x0, 54, 66, PALETTE.gold, 'left', 800);
  text(ctx, b, x0 + wa, 54, 66, PALETTE.paper, 'left', 800);
}

function drawPanels(ctx, state, now, t) {
  const lv = level(state);
  const labels = ['ORIGINAL', 'THE TWIN — what changed?'];
  // Shake briefly after a wrong mark.
  let shakeX = 0;
  const lastMistake = state.mistakes[state.mistakes.length - 1];
  if (lastMistake && now - lastMistake.at < 320) {
    shakeX = Math.sin((now - lastMistake.at) / 28) * 5 * (1 - (now - lastMistake.at) / 320);
  }
  for (let panel = 0; panel < 2; panel++) {
    const x = PANEL_X[panel] + shakeX;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    roundRect(ctx, x, PANEL_Y, PANEL_W, PANEL_H, 18, '#000');
    ctx.restore();
    ctx.save();
    roundRectPath(ctx, x, PANEL_Y, PANEL_W, PANEL_H, 18);
    ctx.clip();
    ctx.translate(x, PANEL_Y);
    lv.paint(ctx, panel, t);
    ctx.restore();
    ctx.strokeStyle = panel === 0 ? '#8fd8f2' : PALETTE.gold;
    ctx.lineWidth = 4;
    roundRectPath(ctx, x, PANEL_Y, PANEL_W, PANEL_H, 18);
    ctx.stroke();
    // Panel label tab
    const labelW = panel === 0 ? 150 : 300;
    roundRect(ctx, x + 16, PANEL_Y + 14, labelW, 36, 18, panel === 0 ? 'rgba(23,35,59,0.88)' : 'rgba(120,72,10,0.92)');
    text(ctx, labels[panel], x + 16 + labelW / 2, PANEL_Y + 33, 19, '#fff7e8');
  }
  // Centre divider badge
  circle(ctx, 640, 383, 34, PALETTE.hud);
  ctx.beginPath();
  ctx.arc(640, 383, 34, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  ctx.stroke();
  magnifier(ctx, 633, 376, 14, PALETTE.gold);
  if (state.screen === 'title') {
    roundRect(ctx, 548, 424, 184, 44, 22, PALETTE.coral);
    text(ctx, `${remaining(state)} TO FIND`, 640, 447, 24, '#ffffff');
  }
}

function drawMarkers(ctx, state, now) {
  const lv = level(state);
  // Found rings on BOTH panels, with a pop-in and a check badge.
  state.found.forEach((index) => {
    const d = lv.differences[index];
    const age = state.foundAt.has(index) ? now - state.foundAt.get(index) : 9999;
    const pop = age < 380 ? 1 + Math.sin((age / 380) * Math.PI) * 0.45 : 1;
    for (let panel = 0; panel < 2; panel++) {
      const x = PANEL_X[panel] + d.x;
      const y = PANEL_Y + d.y;
      const r = 31 * pop;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.95)';
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = PALETTE.good;
      ctx.lineWidth = 4.5;
      ctx.stroke();
      circle(ctx, x + r * 0.78, y - r * 0.78, 13, PALETTE.good);
      ctx.beginPath();
      ctx.moveTo(x + r * 0.78 - 6, y - r * 0.78);
      ctx.lineTo(x + r * 0.78 - 1.5, y - r * 0.78 + 5);
      ctx.lineTo(x + r * 0.78 + 7, y - r * 0.78 - 5.5);
      ctx.strokeStyle = '#0b3d2a';
      ctx.lineWidth = 3.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
    // Sparkle burst on a fresh find
    if (age < 650) {
      const u = age / 650;
      for (let panel = 0; panel < 2; panel++) {
        const x = PANEL_X[panel] + d.x;
        const y = PANEL_Y + d.y;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + u * 1.2;
          const dist = 34 + u * 42;
          star(ctx, x + Math.cos(a) * dist, y + Math.sin(a) * dist, 7 * (1 - u) + 2, PALETTE.gold, 4);
        }
      }
    }
  });
  // Hint pulse on both panels.
  if (state.hintTarget && state.screen === 'playing') {
    const d = lv.differences[state.hintTarget.index];
    for (let panel = 0; panel < 2; panel++) {
      const x = PANEL_X[panel] + d.x;
      const y = PANEL_Y + d.y;
      for (let ring = 0; ring < 2; ring++) {
        const phase = ((now / 700) + ring * 0.5) % 1;
        ctx.beginPath();
        ctx.arc(x, y, 18 + phase * 46, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245,185,66,${0.95 - phase * 0.8})`;
        ctx.lineWidth = 5;
        ctx.setLineDash([10, 8]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      circle(ctx, x, y, 6, PALETTE.gold);
    }
  }
  // Revealed answers after a loss.
  if (state.screen === 'failed') {
    lv.differences.forEach((d, i) => {
      if (state.found.has(i)) return;
      for (let panel = 0; panel < 2; panel++) {
        const x = PANEL_X[panel] + d.x;
        const y = PANEL_Y + d.y;
        ctx.beginPath();
        ctx.arc(x, y, 31, 0, Math.PI * 2);
        ctx.strokeStyle = PALETTE.gold;
        ctx.lineWidth = 4.5;
        ctx.setLineDash([9, 7]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    });
  }
  // Wrong-mark X marks, fading.
  for (const m of state.mistakes) {
    const age = now - m.at;
    if (age > 1100) continue;
    const alpha = 1 - age / 1100;
    const x = PANEL_X[m.panel] + m.x;
    const y = PANEL_Y + m.y;
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,93,115,${alpha})`;
    ctx.lineWidth = 5;
    ctx.stroke();
    line(ctx, x - 11, y - 11, x + 11, y + 11, `rgba(255,93,115,${alpha})`, 6);
    line(ctx, x + 11, y - 11, x - 11, y + 11, `rgba(255,93,115,${alpha})`, 6);
  }
  // Hover ring / keyboard reticle.
  if (state.screen === 'playing') {
    const aim = state.reticle.visible
      ? { panel: state.reticle.panel, x: state.reticle.x, y: state.reticle.y }
      : state.hover;
    if (aim) {
      const x = PANEL_X[aim.panel] + aim.x;
      const y = PANEL_Y + aim.y;
      ctx.beginPath();
      ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      circle(ctx, x, y, 3.5, 'rgba(255,255,255,0.9)');
      if (state.reticle.visible) {
        roundRect(ctx, x - 74, y + 34, 148, 30, 15, 'rgba(23,35,59,0.9)');
        text(ctx, 'ENTER = MARK', x, y + 50, 15, '#fff7e8');
      }
    }
  }
}

function drawBottomBar(ctx, state, now, mouse, buttons) {
  const lv = level(state);
  if (state.screen === 'title') {
    text(ctx, 'Click either picture to mark a difference  ·  Wrong marks cost a heart and 5 seconds  ·  3 hints per case',
      640, 648, 20, '#cfe0ff', 'center', 600, FONT_BODY);
    LEVELS.forEach((item, i) => {
      const b = buttons.find((btn) => btn.id === `level-${i}`);
      const hover = mouse && mouse.x >= b.x && mouse.x <= b.x + b.w && mouse.y >= b.y && mouse.y <= b.y + b.h;
      roundRect(ctx, b.x, b.y, b.w, b.h, 18, hover ? PALETTE.hudSoft : PALETTE.hud);
      ctx.strokeStyle = item.accent;
      ctx.lineWidth = 3;
      roundRectPath(ctx, b.x, b.y, b.w, b.h, 18);
      ctx.stroke();
      circle(ctx, b.x + 38, b.y + 40, 24, item.accent);
      text(ctx, String(i + 1), b.x + 38, b.y + 41, 27, PALETTE.ink);
      text(ctx, item.short, b.x + 76, b.y + 32, item.short.length > 15 ? 20 : 23, PALETTE.paper, 'left');
      text(ctx, `${item.differences.length} differences · ${formatTime(item.seconds)}`,
        b.x + 76, b.y + 62, 17.5, '#aebfe6', 'left', 600, FONT_BODY);
      if (state.completedLevels.has(i)) {
        circle(ctx, b.x + b.w - 30, b.y + 30, 15, PALETTE.good);
        text(ctx, '✓', b.x + b.w - 30, b.y + 31, 19, '#0b3d2a');
      }
      text(ctx, 'PLAY ▶', b.x + b.w - 52, b.y + 82, 16, item.accent);
    });
    return;
  }
  // Found pips (left)
  text(ctx, 'FOUND', 52, 652, 17, '#aebfe6', 'left', 700, FONT_BODY);
  lv.differences.forEach((_, i) => {
    const x = 56 + i * 42;
    const found = state.found.has(i);
    circle(ctx, x, 692, 17, found ? PALETTE.good : 'rgba(255,247,232,0.14)');
    if (found) text(ctx, '✓', x, 693, 19, '#0b3d2a');
    else text(ctx, String(i + 1), x, 693, 16, '#aebfe6');
  });
  if (state.streak >= 2 && state.screen === 'playing') {
    text(ctx, `STREAK ×${state.streak}`, 52, 736, 20, PALETTE.gold, 'left');
  }
  // Message toast (centre)
  if (state.message && now < state.messageUntil) {
    ctx.font = `600 20px ${FONT_BODY}`;
    const w = Math.min(760, ctx.measureText(state.message).width + 52);
    roundRect(ctx, 640 - w / 2, 636, w, 44, 22, 'rgba(255,247,232,0.96)');
    text(ctx, state.message, 640, 659, 20, PALETTE.ink, 'center', 600, FONT_BODY);
  }
  // Controls help (under buttons)
  if (state.screen === 'playing') {
    text(ctx, 'Click either picture · Arrow keys + Enter · H hint · P pause · R restart · M mute',
      640, 786, 16.5, '#8fa3cc', 'center', 500, FONT_BODY);
  }
  for (const b of buttons) {
    if (b.id === 'mute') continue;
    drawButton(ctx, b, mouse, b.id === 'hint' && state.hintsLeft > 0);
  }
}

function drawOverlay(ctx, state, mouse, buttons) {
  const lv = level(state);
  ctx.fillStyle = 'rgba(10,16,36,0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const cardW = 600;
  const cardH = state.screen === 'paused' ? 380 : 500;
  const cardX = 640 - cardW / 2;
  const cardY = state.screen === 'paused' ? 210 : 158;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 12;
  roundRect(ctx, cardX, cardY, cardW, cardH, 28, '#fff7e8');
  ctx.restore();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  roundRectPath(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.stroke();

  if (state.screen === 'paused') {
    text(ctx, '❚❚  PAUSED', 640, cardY + 84, 52, PALETTE.ink);
    text(ctx, `${lv.name} — ${remaining(state)} still hiding.`, 640, cardY + 140, 22, '#5a6a8f', 'center', 600, FONT_BODY);
    text(ctx, `Time left ${formatTime(state.timeLeft)} · Score ${state.score.toLocaleString('en-US')}`,
      640, cardY + 180, 22, '#5a6a8f', 'center', 600, FONT_BODY);
  } else if (state.screen === 'complete' || state.screen === 'champion') {
    const champion = state.screen === 'champion';
    text(ctx, champion ? '🏆  MASTER DETECTIVE!' : 'CASE CLOSED!', 640, cardY + 62, 48, PALETTE.ink);
    text(ctx, champion
      ? 'All four cases solved — every twin picture cracked.'
      : `${lv.name} — all ${lv.differences.length} differences found.`,
    640, cardY + 108, 21, '#5a6a8f', 'center', 600, FONT_BODY);
    for (let i = 0; i < 3; i++) {
      star(ctx, 640 + (i - 1) * 86, cardY + 172, i === 1 ? 42 : 34,
        i < state.stars ? PALETTE.gold : '#ddd2ba');
    }
    const rows = [
      ['Time bonus', `+${(state.timeBonus || 0).toLocaleString('en-US')}`],
      ['Heart bonus', `+${(state.heartBonus || 0).toLocaleString('en-US')}`],
      ['Case score', (state.levelScore || 0).toLocaleString('en-US')],
      ['Total score', state.score.toLocaleString('en-US')],
    ];
    rows.forEach(([label, value], i) => {
      const y = cardY + 242 + i * 40;
      text(ctx, label, cardX + 92, y, 22, '#5a6a8f', 'left', 600, FONT_BODY);
      text(ctx, value, cardX + cardW - 92, y, 24, PALETTE.ink, 'right');
    });
  } else if (state.screen === 'failed') {
    text(ctx, 'CASE GONE COLD', 640, cardY + 62, 48, PALETTE.ink);
    text(ctx, state.hearts <= 0
      ? 'Three wrong marks — the trail went cold.'
      : 'Time ran out with differences still hiding.',
    640, cardY + 108, 21, '#5a6a8f', 'center', 600, FONT_BODY);
    text(ctx, 'The dashed gold rings reveal what you missed.',
      640, cardY + 142, 21, '#8a6a1d', 'center', 600, FONT_BODY);
    const rows = [
      ['Found', `${state.found.size} of ${lv.differences.length}`],
      ['Still hiding', String(remaining(state))],
      ['Score', state.score.toLocaleString('en-US')],
    ];
    rows.forEach(([label, value], i) => {
      const y = cardY + 210 + i * 46;
      text(ctx, label, cardX + 92, y, 22, '#5a6a8f', 'left', 600, FONT_BODY);
      text(ctx, value, cardX + cardW - 92, y, 24, PALETTE.ink, 'right');
    });
  }
  for (const b of buttons) {
    if (b.id === 'mute') continue;
    drawButton(ctx, b, mouse, b.id === 'next' || b.id === 'play' || b.id === 'resume' || b.id === 'restart' && state.screen === 'failed');
  }
}

export function drawGame(ctx, state, now, mouse) {
  const t = state.frozen ? state.shotNow / 1000 : now / 1000;
  const buttons = layoutButtons(state);
  drawBackdrop(ctx, t);
  drawHud(ctx, state, now);
  if (state.screen === 'title') drawTitle(ctx);
  drawPanels(ctx, state, now, t);
  drawMarkers(ctx, state, now);
  drawBottomBar(ctx, state, now, mouse, buttons);
  if (['paused', 'complete', 'failed', 'champion'].includes(state.screen)) {
    drawOverlay(ctx, state, mouse, buttons);
  }
  if (state.screen === 'title') {
    const play = buttons.find((b) => b.id === 'play');
    drawButton(ctx, play, mouse, true);
  }
  const mute = buttons.find((b) => b.id === 'mute');
  drawButton(ctx, mute, mouse, false);
}
