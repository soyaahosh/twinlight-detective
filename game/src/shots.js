// Deterministic screenshot poses (?shot=cover|harbor|market|observatory|glasshouse|champion|failed).
// Each pose is a real game state rendered by the normal draw path, frozen
// on a fixed animation clock so screenshots are reproducible.
import { LEVELS } from './scenes.js';

const SHOT_NOW = 2400;

function pose(state, setup) {
  state.frozen = true;
  state.shotNow = SHOT_NOW;
  state.foundAt = new Map([...state.found].map((i) => [i, SHOT_NOW - 6000]));
  state.messageUntil = SHOT_NOW + 999999;
  if (setup) setup(state);
  return true;
}

export function applyShot(state, name) {
  if (name === 'cover') {
    state.screen = 'title';
    state.levelIndex = 0;
    state.found = new Set([2, 4]); // lamp + sail emblem already ringed
    state.timeLeft = LEVELS[0].seconds;
    state.score = 0;
    return pose(state);
  }
  if (name === 'harbor') {
    state.screen = 'playing';
    state.levelIndex = 0;
    state.found = new Set([0, 2, 4]); // cloud, lamp, sail — 4 still hiding
    state.timeLeft = 62;
    state.score = 375;
    state.levelScore = 375;
    state.streak = 2;
    state.hintsLeft = 2;
    state.hearts = 3;
    state.hintTarget = { index: 5, until: SHOT_NOW + 999999 };
    state.message = 'Found! the sail emblem changed colour  (+150)';
    state.reticle = { panel: 1, x: 392, y: 104, visible: true }; // aiming at the missing gull
    return pose(state, (s) => s.foundAt.set(4, SHOT_NOW - 280)); // sparkle burst
  }
  if (name === 'market') {
    state.screen = 'playing';
    state.levelIndex = 1;
    state.found = new Set([1, 4, 5, 7]); // lantern, sign, awning, bottle — 5 left
    state.timeLeft = 74;
    state.score = 650;
    state.levelScore = 650;
    state.streak = 3;
    state.hintsLeft = 2;
    state.hearts = 2;
    state.mistakes = [{ panel: 0, x: 300, y: 302, at: SHOT_NOW - 420 }];
    state.message = 'Found! a bottle on the counter changed colour  (+175)';
    return pose(state);
  }

  if (name === 'observatory') {
    state.screen = 'playing';
    state.levelIndex = 2;
    state.found = new Set([0, 2, 4, 5, 7, 9]); // star, crater, dome window, telescope, smoke, lantern
    state.timeLeft = 71;
    state.score = 1425;
    state.levelScore = 1425;
    state.streak = 4;
    state.hintsLeft = 1;
    state.hearts = 3;
    state.hintTarget = { index: 6, until: SHOT_NOW + 999999 }; // the owl
    state.message = 'Found! the telescope changed colour  (+200)';
    return pose(state);
  }
  if (name === 'glasshouse') {
    state.screen = 'playing';
    state.levelIndex = 3;
    state.found = new Set([1, 3, 5, 8, 10]);
    state.timeLeft = 88;
    state.score = 2210;
    state.levelScore = 2210;
    state.streak = 2;
    state.hintsLeft = 2;
    state.hearts = 3;
    state.message = 'Found! the fountain spray changed  (+150)';
    return pose(state);
  }
  if (name === 'failed') {
    state.screen = 'failed';
    state.levelIndex = 1;
    state.found = new Set([1, 4, 7]);
    state.timeLeft = 0;
    state.hearts = 0;
    state.score = 410;
    state.message = '';
    return pose(state);
  }
  if (name === 'champion') {
    state.screen = 'champion';
    state.levelIndex = 3;
    state.found = new Set(LEVELS[3].differences.map((_, i) => i));
    state.completedLevels = new Set([0, 1, 2, 3]);
    state.timeLeft = 64;
    state.hearts = 3;
    state.stars = 3;
    state.timeBonus = 640;
    state.heartBonus = 450;
    state.levelScore = 2740;
    state.score = 8935;
    state.message = '';
    return pose(state);
  }
  return false;
}
