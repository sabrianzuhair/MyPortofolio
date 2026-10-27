import { open } from './wm.js';
import { showMessage } from './windows/system.js';
import { arrangeIcons, lineUpIcons } from './desk-icons.js';

// Win95-style right-click menu on the empty desktop.
const items = [
  { label: 'Arrange Icons', run: arrangeIcons },
  { label: 'Line up Icons', run: lineUpIcons },
  null,
  { label: 'Refresh', run: () => location.reload() },
  null,
  { label: 'Change Wallpaper...', bold: true, run: () => open('display') },
  { label: 'Properties', run: () => showMessage('Sabrian OS 95 · Display: 1024x768, 256 colors. Right-click → Change Wallpaper to personalise your desktop.') }
];

const menu = document.createElement('div');
menu.id = 'desk-menu';
menu.setAttribute('role', 'menu');
menu.className = 'hidden fixed z-[5500] min-w-[190px] bg-[#c0c0c0] win-window p-[2px] flex-col text-[14px] font-sans text-black';
menu.innerHTML = items.map((it, i) => it
  ? `<button type="button" role="menuitem" data-ctx="${i}" ${it.disabled ? 'disabled aria-disabled="true"' : ''} class="text-left px-5 py-1 ${it.bold ? 'font-bold' : ''} enabled:hover:bg-[#000080] enabled:hover:text-white enabled:focus:bg-[#000080] enabled:focus:text-white disabled:text-[#808080] disabled:[text-shadow:1px_1px_0_#fff] cursor-pointer disabled:cursor-default">${it.label}</button>`
  : '<div role="separator" class="my-[3px] mx-1 border-t border-[#808080] border-b border-b-white"></div>').join('');
document.body.appendChild(menu);

const hide = () => { menu.classList.add('hidden'); menu.classList.remove('flex'); };
const show = (x, y) => {
  menu.classList.remove('hidden'); menu.classList.add('flex');
  const r = menu.getBoundingClientRect();
  menu.style.left = Math.min(x, innerWidth - r.width - 4) + 'px';
  menu.style.top = Math.min(y, innerHeight - r.height - 44) + 'px';
  menu.querySelector('button:not([disabled])')?.focus();
};

const desktop = document.getElementById('desktop');
desktop.addEventListener('contextmenu', (e) => {
  if (e.target.closest('.win, [data-app]')) return;
  e.preventDefault();
  show(e.clientX, e.clientY);
});
// Touch: long-press on the empty desktop.
let lp;
desktop.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'touch' || e.target.closest('.win, [data-app]')) return;
  lp = setTimeout(() => show(e.clientX, e.clientY), 550);
});
['pointerup', 'pointermove', 'pointercancel'].forEach((ev) => desktop.addEventListener(ev, () => clearTimeout(lp)));

menu.addEventListener('click', (e) => {
  const b = e.target.closest('[data-ctx]');
  if (!b || b.disabled) return;
  hide();
  items[b.dataset.ctx].run();
});
menu.addEventListener('keydown', (e) => {
  const btns = [...menu.querySelectorAll('button:not([disabled])')];
  const i = btns.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') { e.preventDefault(); btns[(i + 1) % btns.length].focus(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); btns[(i - 1 + btns.length) % btns.length].focus(); }
  if (e.key === 'Escape') { e.stopPropagation(); hide(); }
});
document.addEventListener('pointerdown', (e) => { if (!menu.contains(e.target)) hide(); });
window.addEventListener('blur', hide);
window.addEventListener('resize', hide);
