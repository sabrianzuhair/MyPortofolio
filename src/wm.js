// Window manager: creates windows from definitions, plus focus, drag, minimize/maximize/close and taskbar tabs.
//
// A window definition: { id, title, icon, width, height?, menu?, autofocus?, position?(el), render() -> html, mount?(el), onClose?() }
// The body returned by render() should mark its scrollable area with class "win-body".

const TASKBAR_H = 40;
const mq = window.matchMedia('(max-width: 767px)');
const defs = new Map();
let topZ = 50;
let cascade = 0;
let activeId = null;

export const isMobile = () => mq.matches;
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// Shared markup bits the windows reuse
export const chip = (t) => `<span class="px-1.5 py-0.5 bg-white border border-[#808080] font-mono text-[11px] text-black font-semibold">[${esc(t)}]</span>`;
export const statusBar = (...cells) =>
  `<div class="h-6 px-1 bg-[#c0c0c0] flex items-center gap-1 text-[12px] font-sans text-black border-t border-[#dfdfdf] shrink-0">${cells
    .map((c) => `<div class="px-2 win-inset bg-[#c0c0c0] truncate ${c.cls || 'flex-1'}">${c.html ?? esc(c)}</div>`)
    .join('')}</div>`;
const $ = (id) => document.getElementById(id);
const tabOf = (id) => document.querySelector(`[data-tab="${id}"]`);
const clamp = (n, min, max) => Math.min(Math.max(n, min), Math.max(min, max));

export function register(...list) {
  list.forEach((d) => defs.set(d.id, d));
}

export const isOpen = (id) => !!$(id);
export const isVisible = (id) => isOpen(id) && !$(id).classList.contains('hidden');

/** Open a window, or restore and bring it to the front if it already exists. */
export function open(id) {
  const el = $(id) || create(defs.get(id));
  el.classList.remove('hidden');
  focus(id);
  (el.querySelector('[data-autofocus]') || el).focus({ preventScroll: true });
  document.dispatchEvent(new CustomEvent('win:open', { detail: el }));
  return el;
}

export function close(id) {
  const el = $(id);
  if (!el) return;
  el.remove();
  tabOf(id)?.remove();
  if (activeId === id) focusNext();
  defs.get(id).onClose?.();
}

export function minimize(id) {
  document.dispatchEvent(new CustomEvent('win:minimize', { detail: { el: $(id), tab: tabOf(id) } }));
  $(id).classList.add('hidden');
  if (activeId === id) focusNext();
}

export function focus(id) {
  const el = $(id);
  if (!el || el.classList.contains('hidden')) return;
  if (activeId !== id) el.style.zIndex = ++topZ;
  activeId = id;
  document.querySelectorAll('.win').forEach((w) => {
    const active = w === el;
    w.classList.toggle('is-active', active);
    w.querySelector('.titlebar').classList.toggle('win-titlebar', active);
    w.querySelector('.titlebar').classList.toggle('win-titlebar-inactive', !active);
    tabOf(w.id)?.setAttribute('aria-pressed', String(active));
  });
}

function focusNext() {
  activeId = null;
  const next = [...document.querySelectorAll('.win:not(.hidden)')].sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
  document.querySelectorAll('[data-tab]').forEach((t) => t.setAttribute('aria-pressed', 'false'));
  if (next) {
    focus(next.id);
    next.focus({ preventScroll: true });
  }
}

export function place(el, x, y) {
  el.style.left = clamp(x, 0, window.innerWidth - el.offsetWidth) + 'px';
  el.style.top = clamp(y, 0, window.innerHeight - TASKBAR_H - el.offsetHeight) + 'px';
}

export function centered(el) {
  return { x: (window.innerWidth - el.offsetWidth) / 2, y: (window.innerHeight - TASKBAR_H - el.offsetHeight) / 2.4 };
}

/** Flash a window's taskbar icon, e.g. on a new message. */
export function blinkTab(id) {
  const icon = tabOf(id)?.querySelector('.material-symbols-outlined');
  if (!icon) return;
  icon.classList.remove('tab-blink');
  void icon.offsetWidth;
  icon.classList.add('tab-blink');
}

const ctrl = 'w-4 h-4 bg-[#c0c0c0] text-black flex items-center justify-center win-btn font-bold text-[10px]';

function chrome(d) {
  const t = esc(d.title);
  const menu = d.menu
    ? `<div aria-hidden="true" class="h-5 px-1 bg-[#c0c0c0] flex items-center gap-3 text-black text-[12px] border-b border-[#808080] shrink-0">${d.menu
        .map((m) => `<span class="px-1"><span class="underline">${m[0]}</span>${m.slice(1)}</span>`)
        .join('')}</div>`
    : '';
  return `
<div class="titlebar h-6 px-1.5 flex items-center justify-between win-titlebar text-white select-none cursor-move touch-none shrink-0">
  <div class="flex items-center gap-1.5 overflow-hidden">
    <span aria-hidden="true" class="material-symbols-outlined text-[15px] ${d.iconColor || 'text-yellow-300'}">${d.icon}</span>
    <h2 id="${d.id}-title" class="font-pixel text-[12px] font-bold tracking-wider truncate">${t}</h2>
  </div>
  <div class="flex items-center gap-[2px] shrink-0">
    <button type="button" data-wm="min" aria-label="Minimize ${t}" class="${ctrl}"><span class="h-[2px] w-2 bg-black inline-block"></span></button>
    <button type="button" data-wm="max" aria-label="Maximize ${t}" class="${ctrl}"><span class="w-2.5 h-2.5 border border-black border-t-2 inline-block"></span></button>
    <button type="button" data-wm="close" aria-label="Close ${t}" class="${ctrl}">✕</button>
  </div>
</div>${menu}`;
}

function create(d) {
  const el = document.createElement('section');
  el.id = d.id;
  el.className = 'win absolute bg-[#c0c0c0] win-window p-[2px] flex flex-col max-w-[calc(100vw-1rem)] max-h-[calc(100%-0.5rem)]';
  el.style.width = d.width + 'px';
  if (d.height) el.style.height = d.height + 'px';
  el.tabIndex = -1;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-labelledby', d.id + '-title');
  el.innerHTML = chrome(d) + d.render();
  $('desktop').appendChild(el);

  const tab = document.createElement('button');
  tab.type = 'button';
  tab.dataset.tab = d.id;
  tab.setAttribute('aria-label', d.title);
  tab.setAttribute('aria-pressed', 'false');
  tab.className = 'h-full px-2 bg-[#c0c0c0] win-btn flex flex-1 min-w-[2.5rem] max-w-[160px] items-center gap-1.5 text-black font-sans text-[13px] cursor-pointer';
  tab.innerHTML = `<span aria-hidden="true" class="material-symbols-outlined text-[15px] text-[#000080] shrink-0">${d.icon}</span><span aria-hidden="true" class="font-bold truncate hidden sm:inline">${esc(d.title)}</span>`;
  tab.addEventListener('click', () => {
    if (el.classList.contains('hidden')) open(d.id);
    else if (activeId === d.id) minimize(d.id);
    else focus(d.id);
  });
  $('tabs').appendChild(tab);

  const p = d.position ? d.position(el) : { x: 150 + (cascade % 8) * 28, y: 24 + (cascade++ % 8) * 28 };
  place(el, p.x, p.y);

  el.addEventListener('pointerdown', () => focus(d.id));
  el.addEventListener('focusin', () => focus(d.id));
  el.querySelector('[data-wm="min"]').addEventListener('click', () => minimize(d.id));
  el.querySelector('[data-wm="max"]').addEventListener('click', () => el.classList.toggle('is-max'));
  el.querySelector('[data-wm="close"]').addEventListener('click', () => close(d.id));
  el.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => close(d.id)));
  draggable(el);
  d.mount?.(el);
  return el;
}

function draggable(el) {
  const bar = el.querySelector('.titlebar');
  bar.addEventListener('pointerdown', (e) => {
    if (isMobile() || e.button !== 0 || e.target.closest('button') || el.classList.contains('is-max')) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - r.left;
    const dy = e.clientY - r.top;
    bar.setPointerCapture(e.pointerId);
    const move = (ev) => place(el, ev.clientX - dx, ev.clientY - dy);
    const stop = () => {
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('pointerup', stop);
      bar.removeEventListener('pointercancel', stop);
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', stop);
    bar.addEventListener('pointercancel', stop);
  });
}

window.addEventListener('resize', () => {
  if (isMobile()) return;
  document.querySelectorAll('.win').forEach((w) => place(w, parseFloat(w.style.left) || 0, parseFloat(w.style.top) || 0));
});

export const getActive = () => activeId;
