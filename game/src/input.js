// Mouse and keyboard input. Converts screen points to design coordinates,
// routes button clicks, panel marks and the keyboard reticle.
import { PANEL_H, PANEL_W, panelAt, toScene } from './config.js';
import { layoutButtons } from './render.js';

export function attachInput(canvas, state, handlers) {
  const mouse = { x: -100, y: -100 };

  function toDesign(event) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / 1280, rect.height / 800);
    const offsetX = (rect.width - 1280 * scale) / 2;
    const offsetY = (rect.height - 800 * scale) / 2;
    return {
      x: (event.clientX - rect.left - offsetX) / scale,
      y: (event.clientY - rect.top - offsetY) / scale,
    };
  }

  canvas.addEventListener('pointermove', (event) => {
    const p = toDesign(event);
    mouse.x = p.x;
    mouse.y = p.y;
    const panel = panelAt(p.x, p.y);
    state.hover = panel >= 0 ? { panel, ...toScene(panel, p.x, p.y) } : null;
    if (panel >= 0) state.reticle.visible = false;
    canvas.style.cursor = panel >= 0 && state.screen === 'playing' ? 'crosshair' : 'pointer';
  });

  canvas.addEventListener('pointerdown', (event) => {
    handlers.unlockAudio();
    const p = toDesign(event);
    mouse.x = p.x;
    mouse.y = p.y;
    for (const b of layoutButtons(state)) {
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
        handlers.button(b.id);
        return;
      }
    }
    const panel = panelAt(p.x, p.y);
    if (panel >= 0) {
      const scene = toScene(panel, p.x, p.y);
      state.reticle = { panel, x: scene.x, y: scene.y, visible: false };
      handlers.mark(panel, scene.x, scene.y);
    }
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 52 : 18;
    const move = (dx, dy) => {
      state.reticle.visible = true;
      state.reticle.x = Math.max(8, Math.min(PANEL_W - 8, state.reticle.x + dx));
      state.reticle.y = Math.max(8, Math.min(PANEL_H - 8, state.reticle.y + dy));
      event.preventDefault();
    };
    handlers.unlockAudio();
    if (key === 'arrowleft' || key === 'a') move(-step, 0);
    else if (key === 'arrowright' || key === 'd') move(step, 0);
    else if (key === 'arrowup' || key === 'w') move(0, -step);
    else if (key === 'arrowdown' || key === 's') move(0, step);
    else if (key === 'tab') {
      state.reticle.panel = 1 - state.reticle.panel;
      state.reticle.visible = true;
      event.preventDefault();
    } else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      if (state.screen === 'playing') {
        handlers.mark(state.reticle.panel, state.reticle.x, state.reticle.y);
      } else if (state.screen === 'title' || state.screen === 'champion') handlers.button('play');
      else if (state.screen === 'complete') handlers.button('next');
      else if (state.screen === 'failed') handlers.button('restart');
      else if (state.screen === 'paused') handlers.button('resume');
    } else if (key === 'h') handlers.button('hint');
    else if (key === 'p' || key === 'escape') {
      if (state.screen === 'playing') handlers.button('pause');
      else if (state.screen === 'paused') handlers.button('resume');
      else if (key === 'escape') handlers.button('menu');
    } else if (key === 'r') handlers.button('restart');
    else if (key === 'm') handlers.button('mute');
    else if (key === 'n' && state.screen === 'complete') handlers.button('next');
    else if (['1', '2', '3', '4'].includes(key)) handlers.button(`level-${Number(key) - 1}`);
  });

  return mouse;
}
