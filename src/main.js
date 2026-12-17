import './style.css';
import './cursors.css';
import './cursor-fx.js';
import { close, getActive, isMobile, open, register } from './wm.js';
import welcome from './windows/welcome.js';
import projects from './windows/projects.js';
import experience from './windows/experience.js';
import skills from './windows/skills.js';
import about from './windows/about.js';
import resume from './windows/resume.js';
import nowplaying from './windows/nowplaying.js';
import system, { showMessage } from './windows/system.js';
import messenger, { openContact } from './windows/contact.js';
import minesweeper from './windows/minesweeper.js';
import display from './windows/display.js';
import services from './windows/services.js';
import './wallpaper.js';
import './theme.js';
import './mascot.js';
import './contextmenu.js';
import './notify.js';
import './login.js';
import { layoutIcons } from './desk-icons.js';
import { launchFrom } from './open-fx.js';

register(welcome, projects, experience, skills, about, resume, nowplaying, system, minesweeper, display, services, ...messenger);

// Desktop icons (pixel SVGs copied from the screens). start: label used in the Start menu, if listed there.
const svg = (cls, body) => `<svg aria-hidden="true" class="${cls}" fill="none" viewBox="0 0 32 32">${body}</svg>`;
const apps = [
  { label: 'My Computer', run: () => showMessage('Sabrian OS 95 · Intel Pentium Pro · 64MB RAM. All systems nominal.'),
    icon: svg('w-9 h-9', '<rect fill="#C0C0C0" height="20" rx="1" stroke="#000000" stroke-width="1.5" width="26" x="3" y="3"></rect><rect fill="#008080" height="15" width="22" x="5" y="5"></rect><rect fill="#000080" height="11" width="18" x="7" y="7"></rect><path d="M12 24H20L22 28H10L12 24Z" fill="#C0C0C0" stroke="#000000" stroke-width="1.2"></path><rect fill="#808080" height="2" stroke="#000000" stroke-width="0.8" width="18" x="7" y="28"></rect><circle cx="23" cy="21" fill="#00FF00" r="1"></circle>') },
  { label: 'About_Me.txt', start: 'description', run: () => open('about'),
    icon: svg('w-8 h-8', '<rect fill="#FFFFFF" height="28" stroke="#000000" stroke-width="1.5" width="22" x="5" y="2"></rect><rect fill="#000080" height="2" width="14" x="8" y="7"></rect><rect fill="#000000" height="1.5" width="16" x="8" y="11"></rect><rect fill="#000000" height="1.5" width="16" x="8" y="14"></rect><rect fill="#000000" height="1.5" width="12" x="8" y="17"></rect><rect fill="#000000" height="1.5" width="14" x="8" y="20"></rect><path d="M21 24L27 24L21 30V24Z" fill="#C0C0C0" stroke="#000000" stroke-width="0.8"></path>') },
  { label: 'Projects', start: 'folder_special', run: () => open('projects'),
    icon: svg('w-9 h-9', '<path d="M2 6H12L15 9H30V25H2V6Z" fill="#E0A938" stroke="#000000" stroke-width="1.5"></path><path d="M2 10H30V26H2V10Z" fill="#F8C858" stroke="#000000" stroke-width="1.5"></path><rect fill="#FFFFFF" height="11" stroke="#808080" stroke-width="1" width="20" x="6" y="12"></rect><line stroke="#000080" stroke-width="1.5" x1="8" x2="22" y1="15" y2="15"></line><line stroke="#000000" stroke-width="1.2" x1="8" x2="18" y1="18" y2="18"></line>') },
  { label: 'Services.exe', start: 'handshake', run: () => open('services'),
    icon: svg('w-9 h-9', '<rect fill="#C0C0C0" height="18" stroke="#000000" stroke-width="1.5" width="26" x="3" y="10"></rect><path d="M11 10V6H21V10" stroke="#000000" stroke-width="1.5"></path><rect fill="#000080" height="4" width="26" x="3" y="10"></rect><rect fill="#FFFF00" height="5" stroke="#000000" stroke-width="1" width="6" x="13" y="15"></rect><text fill="#008000" font-family="monospace" font-size="7" font-weight="bold" x="8" y="26">Rp</text><rect fill="#000000" height="1.5" width="8" x="17" y="23"></rect>') },
  { label: 'Experience.exe', start: 'business_center', run: () => open('experience'),
    icon: svg('w-9 h-9', '<rect fill="#C0C0C0" height="24" stroke="#000000" stroke-width="1.5" width="26" x="3" y="4"></rect><rect fill="#000080" height="6" width="26" x="3" y="4"></rect><circle cx="16" cy="18" fill="#008080" r="5" stroke="#000000" stroke-width="1.5"></circle><rect fill="#000000" height="3" width="3" x="14.5" y="10"></rect><rect fill="#000000" height="3" width="3" x="14.5" y="23"></rect><rect fill="#000000" height="3" width="3" x="9" y="16.5"></rect><rect fill="#000000" height="3" width="3" x="20" y="16.5"></rect>') },
  { label: 'Skills.dll', start: 'settings_suggest', run: () => open('skills'),
    icon: svg('w-9 h-9', '<rect fill="#C0C0C0" height="20" stroke="#000000" stroke-width="1.5" width="20" x="6" y="6"></rect><rect fill="#008080" height="12" stroke="#000000" stroke-width="1" width="12" x="10" y="10"></rect><line stroke="#000000" stroke-width="2" x1="2" x2="6" y1="10" y2="10"></line><line stroke="#000000" stroke-width="2" x1="2" x2="6" y1="16" y2="16"></line><line stroke="#000000" stroke-width="2" x1="2" x2="6" y1="22" y2="22"></line><line stroke="#000000" stroke-width="2" x1="26" x2="30" y1="10" y2="10"></line><line stroke="#000000" stroke-width="2" x1="26" x2="30" y1="16" y2="16"></line><line stroke="#000000" stroke-width="2" x1="26" x2="30" y1="22" y2="22"></line>') },
  { label: 'Resume.pdf', start: 'picture_as_pdf', run: () => open('resume'),
    icon: svg('w-8 h-8', '<rect fill="#FFFFFF" height="26" stroke="#000000" stroke-width="1.5" width="22" x="5" y="3"></rect><path d="M17 3V11H27" fill="#FFC0C0" stroke="#000000" stroke-width="1.5"></path><rect fill="#BA1A1A" height="3" width="14" x="8" y="14"></rect><rect fill="#000000" height="1.5" width="12" x="8" y="19"></rect><rect fill="#000000" height="1.5" width="8" x="8" y="22"></rect>') },
  { label: 'Contact', start: 'forum', run: openContact,
    icon: svg('w-9 h-9', '<rect fill="#FFFBE6" height="18" stroke="#000000" stroke-width="1.5" width="26" x="3" y="7"></rect><path d="M3 8L16 18L29 8" stroke="#000080" stroke-width="2"></path><line stroke="#808080" stroke-width="1.5" x1="3" x2="12" y1="24" y2="15"></line><line stroke="#808080" stroke-width="1.5" x1="29" x2="20" y1="24" y2="15"></line>') },
  { label: 'Minesweeper.exe', start: 'flag', run: () => open('minesweeper'),
    icon: svg('w-9 h-9', '<rect fill="#C0C0C0" height="18" stroke="#000000" stroke-width="1.5" width="28" x="2" y="12"></rect><path d="M3 29V13H29" stroke="#FFFFFF" stroke-width="1.5"></path><path d="M29 13V29H3" stroke="#808080" stroke-width="1.5"></path><line stroke="#808080" stroke-width="1" x1="11" x2="11" y1="13" y2="29"></line><line stroke="#808080" stroke-width="1" x1="21" x2="21" y1="13" y2="29"></line><line stroke="#000000" stroke-width="1.6" x1="11" x2="11" y1="9" y2="25"></line><line stroke="#000000" stroke-width="1.6" x1="3" x2="19" y1="17" y2="17"></line><line stroke="#000000" stroke-width="1.4" x1="5.5" x2="16.5" y1="11.5" y2="22.5"></line><line stroke="#000000" stroke-width="1.4" x1="16.5" x2="5.5" y1="11.5" y2="22.5"></line><circle cx="11" cy="17" fill="#000000" r="5"></circle><rect fill="#FFFFFF" height="2.2" width="2.2" x="8.2" y="14.2"></rect><line stroke="#000000" stroke-width="1.6" x1="25" x2="25" y1="4" y2="25"></line><path d="M25 4L18 7.5L25 11Z" fill="#FF0000" stroke="#000000" stroke-width="1"></path><rect fill="#000000" height="2" width="8" x="21" y="24"></rect>') },
  { label: 'Recycle Bin', run: () => showMessage('The Recycle Bin is empty.'),
    icon: svg('w-8 h-8', '<path d="M8 8H24L22 28H10L8 8Z" fill="#C0C0C0" stroke="#000000" stroke-width="1.5"></path><line stroke="#000000" stroke-width="2" x1="6" x2="26" y1="8" y2="8"></line><rect fill="#808080" height="3" stroke="#000000" stroke-width="1" width="6" x="13" y="5"></rect><line stroke="#008080" stroke-width="1.5" x1="12" x2="13" y1="12" y2="24"></line><line stroke="#008080" stroke-width="1.5" x1="16" x2="16" y1="12" y2="24"></line><line stroke="#008080" stroke-width="1.5" x1="20" x2="19" y1="12" y2="24"></line>') }
];
const startOnly = [
  { label: 'Welcome.exe', start: 'terminal', run: () => open('welcome') },
  { label: 'Now_Playing.exe', start: 'graphic_eq', run: () => open('nowplaying') },
  { label: 'Wallpaper...', start: 'wallpaper', run: () => open('display') }
];

// ---------------- Desktop icons: double-click (single tap on mobile, Enter/Space on keyboard) ----------------
const iconLabel = 'mt-1 font-pixel text-[13px] leading-tight max-md:[overflow-wrap:anywhere] text-white tracking-wide max-md:tracking-normal drop-shadow-[1px_1px_0px_#000000] px-1 py-0.5 border border-transparent group-hover:bg-[#000080] group-data-[selected=true]:bg-[#000080] group-data-[selected=true]:border-dotted group-data-[selected=true]:border-white';
const iconsEl = document.getElementById('icons');
iconsEl.innerHTML = apps.map((a, i) => `
<button type="button" data-app="${i}" data-selected="false" class="group flex flex-col items-center p-1 text-center focus-light w-24 max-md:w-full cursor-pointer">
  <div class="w-10 h-10 flex items-center justify-center group-hover:brightness-110">${a.icon}</div>
  <span class="${iconLabel}">${a.label.replace('.', '<wbr>.')}</span>
</button>`).join('');
iconsEl.querySelectorAll('[data-app]').forEach((b) => {
  const app = apps[b.dataset.app];
  b.addEventListener('click', (e) => {
    iconsEl.querySelectorAll('[data-app]').forEach((o) => o.dataset.selected = String(o === b));
    if (isMobile() || e.detail === 0) { launchFrom(b); app.run(); } // detail 0 = keyboard activation
  });
  b.addEventListener('dblclick', () => { if (!isMobile()) { launchFrom(b); app.run(); } });
});
layoutIcons();

// ---------------- Start menu ----------------
const startMenu = document.getElementById('start-menu');
const startBtn = document.getElementById('start-button');
const toggleStart = (show = startMenu.classList.contains('hidden')) => {
  startMenu.classList.toggle('hidden', !show);
  startMenu.classList.toggle('flex', show);
  startBtn.setAttribute('aria-expanded', String(show));
};
const startItems = [startOnly[0], ...apps.filter((a) => a.start), ...startOnly.slice(1)];
document.getElementById('start-items').innerHTML = startItems.map((a, i) => `
<button type="button" data-start="${i}" class="w-full flex items-center gap-2.5 px-2.5 py-1.5 hover:bg-[#000080] hover:text-white group text-left cursor-pointer">
  <span aria-hidden="true" class="material-symbols-outlined text-[18px] text-[#000080] group-hover:text-white">${a.start}</span>
  <span class="font-bold flex-1">${a.label}</span>
</button>`).join('');
document.querySelectorAll('[data-start]').forEach((b) => b.addEventListener('click', () => {
  toggleStart(false);
  startItems[b.dataset.start].run();
}));
startBtn.addEventListener('click', () => toggleStart());
document.addEventListener('pointerdown', (e) => {
  if (!startMenu.contains(e.target) && !startBtn.contains(e.target)) toggleStart(false);
});

// ---------------- Keyboard ----------------
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!startMenu.classList.contains('hidden')) {
    toggleStart(false);
    return startBtn.focus();
  }
  if (getActive()) close(getActive());
});

// ---------------- Tray clock ----------------
const clock = document.getElementById('clock');
const tick = () => {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  clock.dateTime = now.toISOString();
};
tick();
setInterval(tick, 1000);

// ---------------- Boot ----------------
open('nowplaying');
open('welcome');

// XP-style boot screen: runs ~3.5s, then fades to black and reveals the desktop. Click/key skips it.
const boot = document.getElementById('boot');
if (boot) {
  try { sessionStorage.setItem('booted', '1'); } catch (e) { /* storage blocked: show every time */ }
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    boot.classList.add('is-fading');
    setTimeout(() => boot.classList.add('is-gone'), 650);
    setTimeout(() => { boot.remove(); document.removeEventListener('keydown', finish, true); document.dispatchEvent(new Event('boot:done')); }, 1200);
  };
  const timer = setTimeout(finish, 3500);
  boot.addEventListener('click', () => { clearTimeout(timer); finish(); });
  document.addEventListener('keydown', finish, true);
}
