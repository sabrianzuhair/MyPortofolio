import { refreshWallpaper } from './wallpaper.js';

// Light ("Windows Standard") / dark ("Midnight") colour scheme, toggled from the system tray.
const root = document.documentElement;
const btn = document.getElementById('theme-toggle');

export const isDark = () => root.dataset.theme === 'dark';

function sync() {
  const dark = isDark();
  btn.textContent = dark ? 'light_mode' : 'dark_mode';
  btn.setAttribute('aria-pressed', String(dark));
  btn.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  refreshWallpaper();
}

export function setTheme(t) {
  root.dataset.theme = t;
  try { localStorage.setItem('theme', t); } catch (e) { /* storage blocked */ }
  sync();
}

btn.addEventListener('click', () => {
  root.classList.add('theme-anim');
  setTheme(isDark() ? 'light' : 'dark');
  setTimeout(() => root.classList.remove('theme-anim'), 400);
});
sync();
