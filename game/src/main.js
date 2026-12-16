// Twinlight Detective — boot, main loop and action routing.
// A spot-the-difference game: two near-identical pictures side by side,
// click either one to ring a difference before the clock runs out.
import { VIEW_H, VIEW_W } from './config.js';
import { createGame, level, markAt, remaining, startLevel, tick, useHint } from './game-state.js';
import { drawGame } from './render.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';
import { isMuted, setMuted, sfx } from './audio.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const state = createGame();

// Title-screen preview: two differences already ringed on the harbor twins.
state.found = new Set([2, 4]);

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) applyShot(state, shot);

let lastStatus = '';
function announce() {
  const text = state.screen === 'playing'
    ? `${level(state).name}. ${remaining(state)} differences left. ${state.message}`
    : state.screen;
  if (text !== lastStatus) {
    lastStatus = text;
    status.textContent = text;
  }
}

function handleButton(id) {
  const now = performance.now();
  if (id === 'mute') {
    setMuted(!isMuted());
    if (!isMuted()) sfx.click();
    return;
  }
  if (id === 'play') {
    startLevel(state, 0, false);
    sfx.levelStart();
  } else if (id.startsWith('level-')) {
    startLevel(state, Number(id.slice(6)), false);
    sfx.levelStart();
  } else if (id === 'next') {
    if (state.screen === 'complete') {
      startLevel(state, state.levelIndex + 1, true);
      sfx.levelStart();
    }
  } else if (id === 'hint') {
    if (useHint(state, now)) sfx.hint();
  } else if (id === 'pause') {
    if (state.screen === 'playing') { state.screen = 'paused'; sfx.click(); }
  } else if (id === 'resume') {
    if (state.screen === 'paused') { state.screen = 'playing'; sfx.click(); }
  } else if (id === 'restart') {
    if (state.screen !== 'title') {
      startLevel(state, state.levelIndex, true);
      sfx.levelStart();
    }
  } else if (id === 'menu') {
    state.screen = 'title';
    state.levelIndex = 0;
    state.found = new Set([2, 4]);
    state.foundAt = new Map();
    state.mistakes = [];
    state.hintTarget = null;
    state.message = '';
    sfx.click();
  }
}

function handleMark(panel, x, y) {
  const now = performance.now();
  const before = state.screen;
  const result = markAt(state, panel, x, y, now);
  if (result === 'found') {
    if (state.screen === 'complete' || state.screen === 'champion') sfx.win();
    else sfx.found(state.streak);
  } else if (result === 'wrong') {
    if (state.screen === 'failed' && before === 'playing') sfx.lose();
    else sfx.wrong();
  }
}

const mouse = attachInput(canvas, state, {
  button: handleButton,
  mark: handleMark,
  unlockAudio: () => sfx.unlock(),
});

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
}
window.addEventListener('resize', resize);
resize();

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  const event = tick(state, dt, now);
  if (event === 'tick') sfx.tick();
  if (event === 'timeout') sfx.lose();

  const scale = Math.min(canvas.width / VIEW_W, canvas.height / VIEW_H);
  const offsetX = (canvas.width - VIEW_W * scale) / 2;
  const offsetY = (canvas.height - VIEW_H * scale) / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0b1226';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
  drawGame(ctx, state, state.frozen ? state.shotNow : now, mouse);
  announce();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
