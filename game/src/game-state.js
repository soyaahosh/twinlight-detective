// Game rules and state transitions. Rendering and sound live elsewhere;
// markAt/useHint/tick return event names so main.js can play feedback.
import { LEVELS } from './scenes.js';
import {
  MARK_RADIUS, MAX_HEARTS, MAX_HINTS, WRONG_SCORE_PENALTY, WRONG_TIME_PENALTY,
} from './config.js';

export function createGame() {
  const state = {
    screen: 'title', // title | playing | paused | complete | failed | champion
    levelIndex: 0,
    found: new Set(),
    foundAt: new Map(),
    mistakes: [], // {panel, x, y, at}
    hearts: MAX_HEARTS,
    hintsLeft: MAX_HINTS,
    hintTarget: null, // {index, until}
    timeLeft: LEVELS[0].seconds,
    score: 0,
    levelScore: 0,
    streak: 0,
    bestStreak: 0,
    totalFound: 0,
    totalMistakes: 0,
    message: '',
    messageUntil: 0,
    reticle: { panel: 0, x: 290, y: 235, visible: false },
    hover: null, // {panel, x, y}
    lastTickSecond: -1,
    frozen: false, // screenshot mode: no timer, fixed animation clock
    shotNow: 0,
    stars: 0,
    unlocked: 1,
    completedLevels: new Set(),
  };
  return state;
}

export function level(state) {
  return LEVELS[state.levelIndex];
}

export function remaining(state) {
  return level(state).differences.length - state.found.size;
}

export function startLevel(state, index, keepScore = false) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.screen = 'playing';
  state.found = new Set();
  state.foundAt = new Map();
  state.mistakes = [];
  state.hearts = MAX_HEARTS;
  state.hintsLeft = MAX_HINTS;
  state.hintTarget = null;
  state.timeLeft = level(state).seconds;
  state.levelScore = 0;
  state.streak = 0;
  state.lastTickSecond = -1;
  state.message = `${level(state).name} — find ${level(state).differences.length} differences!`;
  state.messageUntil = performance.now() + 2600;
  if (!keepScore) {
    state.score = 0;
    state.totalFound = 0;
    state.totalMistakes = 0;
  }
}

/**
 * Try to mark a difference at panel-local (x, y).
 * Returns 'found' | 'wrong' | 'already' | 'ignored'.
 */
export function markAt(state, panel, x, y, now) {
  if (state.screen !== 'playing') return 'ignored';
  const diffs = level(state).differences;
  let nearest = -1;
  let nearestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < nearestDist) { nearestDist = dist; nearest = i; }
  });
  if (nearestDist <= MARK_RADIUS) {
    if (state.found.has(nearest)) return 'already';
    state.found.add(nearest);
    state.foundAt.set(nearest, now);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    state.levelScore += gained;
    state.totalFound += 1;
    if (state.hintTarget && state.hintTarget.index === nearest) state.hintTarget = null;
    state.message = `Found! ${diffs[nearest].label}  (+${gained})`;
    state.messageUntil = now + 2400;
    if (state.found.size === diffs.length) completeLevel(state, now);
    return 'found';
  }
  // Wrong mark: lose a heart, time and points; the X fades after a moment.
  state.mistakes.push({ panel, x, y, at: now });
  state.hearts -= 1;
  state.streak = 0;
  state.totalMistakes += 1;
  state.timeLeft = Math.max(0, state.timeLeft - WRONG_TIME_PENALTY);
  const docked = Math.min(state.score, WRONG_SCORE_PENALTY);
  state.score -= docked;
  state.levelScore -= docked;
  state.message = `Not there — −${WRONG_TIME_PENALTY}s and a heart lost.`;
  state.messageUntil = now + 2000;
  if (state.hearts <= 0 || state.timeLeft <= 0) failLevel(state);
  return 'wrong';
}

export function completeLevel(state, now) {
  const timeBonus = Math.ceil(state.timeLeft) * 10;
  const heartBonus = state.hearts * 150;
  state.score += timeBonus + heartBonus;
  state.levelScore += timeBonus + heartBonus;
  state.timeBonus = timeBonus;
  state.heartBonus = heartBonus;
  state.stars = state.hearts >= 3 && state.timeLeft > level(state).seconds * 0.25
    ? 3
    : state.hearts >= 2 ? 2 : 1;
  state.completedLevels.add(state.levelIndex);
  state.unlocked = Math.max(state.unlocked, Math.min(LEVELS.length, state.levelIndex + 2));
  state.screen = state.levelIndex === LEVELS.length - 1 ? 'champion' : 'complete';
  state.message = '';
  state.messageUntil = now;
}

export function failLevel(state) {
  state.screen = 'failed';
  state.message = '';
}

/** Spend a hint: pulses a ring around one unfound difference on both panels. */
export function useHint(state, now) {
  if (state.screen !== 'playing' || state.hintsLeft <= 0) return false;
  const unfound = level(state).differences
    .map((_, i) => i)
    .filter((i) => !state.found.has(i));
  if (unfound.length === 0) return false;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintTarget = { index: pick, until: now + 3200 };
  state.message = 'Hint: watch the pulsing ring…';
  state.messageUntil = now + 2000;
  return true;
}

/** Advance the clock. Returns 'tick' in the final ten seconds, 'timeout' on expiry. */
export function tick(state, dtSeconds, now) {
  if (state.screen !== 'playing' || state.frozen) return null;
  state.timeLeft -= dtSeconds;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    failLevel(state);
    return 'timeout';
  }
  const whole = Math.ceil(state.timeLeft);
  if (whole <= 10 && whole !== state.lastTickSecond) {
    state.lastTickSecond = whole;
    return 'tick';
  }
  if (state.hintTarget && now > state.hintTarget.until) state.hintTarget = null;
  state.mistakes = state.mistakes.filter((m) => now - m.at < 1100);
  return null;
}
