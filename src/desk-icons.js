// Draggable desktop icons (desktop screens only). Positions are remembered per visitor.
const KEY = 'icon-positions';
const COL_W = 104, ROW_H = 92, PAD = 12, SNAP = 8;
const mq = window.matchMedia('(max-width: 767px)');

const nav = document.getElementById('icons');
const desktop = document.getElementById('desktop');
const icons = () => [...nav.querySelectorAll('[data-app]')];
const idOf = (b) => b.querySelector('span:last-child').textContent.trim();

let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { saved = {}; }
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* storage blocked */ } };

const bounds = () => ({ w: desktop.clientWidth, h: desktop.clientHeight });
const clamp = (b, x, y) => {
  const { w, h } = bounds();
  return [Math.max(0, Math.min(x, w - b.offsetWidth)), Math.max(0, Math.min(y, h - b.offsetHeight))];
};
const place = (b, x, y) => { [x, y] = clamp(b, x, y); b.style.left = x + 'px'; b.style.top = y + 'px'; return [x, y]; };

// Default Win95 layout: top-to-bottom columns from the left edge.
function defaultSpot(i) {
  const rows = Math.max(1, Math.floor((bounds().h - PAD) / ROW_H));
  return [PAD + Math.floor(i / rows) * COL_W, PAD + (i % rows) * ROW_H];
}

export function layoutIcons() {
  if (mq.matches) {
    nav.classList.remove('is-free');
    icons().forEach((b) => { b.style.left = b.style.top = ''; });
    return;
  }
  nav.classList.add('is-free');
  icons().forEach((b, i) => {
    const p = saved[idOf(b)] || defaultSpot(i);
    place(b, p[0], p[1]);
  });
}

export function arrangeIcons() {
  saved = {};
  persist();
  layoutIcons();
}

export function lineUpIcons() {
  icons().forEach((b) => {
    const x = Math.round((parseFloat(b.style.left) - PAD) / COL_W) * COL_W + PAD;
    const y = Math.round((parseFloat(b.style.top) - PAD) / ROW_H) * ROW_H + PAD;
    saved[idOf(b)] = place(b, x, y);
  });
  persist();
}

// Drag with the mouse; a 4px threshold keeps click / double-click working.
let drag = null;
nav.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('[data-app]');
  if (!b || mq.matches || e.pointerType !== 'mouse' || e.button !== 0) return;
  drag = { b, sx: e.clientX, sy: e.clientY, ox: parseFloat(b.style.left), oy: parseFloat(b.style.top), moved: false, id: e.pointerId };
});
window.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
  if (!drag.moved && Math.hypot(dx, dy) < 4) return;
  if (!drag.moved) { drag.moved = true; drag.b.classList.add('is-dragging'); drag.b.setPointerCapture?.(e.pointerId); }
  place(drag.b, drag.ox + dx, drag.oy + dy);
});
window.addEventListener('pointerup', () => {
  if (!drag) return;
  const { b, moved } = drag;
  drag = null;
  if (!moved) return;
  b.classList.remove('is-dragging');
  icons().forEach((o) => { o.dataset.selected = String(o === b); });
  const x = Math.round(parseFloat(b.style.left) / SNAP) * SNAP, y = Math.round(parseFloat(b.style.top) / SNAP) * SNAP;
  saved[idOf(b)] = place(b, x, y);
  persist();
  // Swallow the click (and a possible double-click) that follows a drag.
  const stop = (ev) => { ev.stopImmediatePropagation(); ev.preventDefault(); };
  b.addEventListener('click', stop, { capture: true, once: true });
  b.addEventListener('dblclick', stop, { capture: true, once: true });
  setTimeout(() => { b.removeEventListener('click', stop, true); b.removeEventListener('dblclick', stop, true); }, 400);
});

mq.addEventListener('change', layoutIcons);
window.addEventListener('resize', () => { if (!mq.matches) icons().forEach((b) => place(b, parseFloat(b.style.left) || 0, parseFloat(b.style.top) || 0)); });
