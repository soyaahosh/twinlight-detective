// Twinlight Detective — shared layout, palette and tuning constants.
export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANEL_W = 580;
export const PANEL_H = 470;
export const PANEL_Y = 148;
export const PANEL_X = [36, 664]; // left (original) and right (altered twin)
export const MARK_RADIUS = 40; // generous click radius around each difference, in panel pixels
export const MAX_HEARTS = 3;
export const MAX_HINTS = 3;
export const WRONG_TIME_PENALTY = 5; // seconds docked per wrong mark
export const WRONG_SCORE_PENALTY = 40;

export const PALETTE = {
  ink: '#17233b',
  paper: '#fff7e8',
  gold: '#f5b942',
  coral: '#ff6b5e',
  teal: '#19b8a6',
  violet: '#6c5ce7',
  sky: '#8fd8f2',
  panelEdge: '#17233b',
  hud: '#1d2a4a',
  hudSoft: '#2a3a63',
  good: '#2ee6a8',
  bad: '#ff5d73',
};

export const FONT_DISPLAY = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
export const FONT_BODY = '"Segoe UI", system-ui, -apple-system, sans-serif';

/** Panel index (0 left / 1 right) for a view-space point, or -1 when outside both panels. */
export function panelAt(x, y) {
  if (y < PANEL_Y || y > PANEL_Y + PANEL_H) return -1;
  for (let i = 0; i < 2; i++) {
    if (x >= PANEL_X[i] && x <= PANEL_X[i] + PANEL_W) return i;
  }
  return -1;
}

/** Convert a view-space point into panel-local scene coordinates. */
export function toScene(panel, x, y) {
  return { x: x - PANEL_X[panel], y: y - PANEL_Y };
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
