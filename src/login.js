import data from './data.js';
import { esc } from './wm.js';
import { unlockAudio } from './notify.js';

// XP-style "Welcome" log-on screen shown after the boot screen (same once-per-session rule).
const { profile } = data;
const SUBTITLE = 'Database Technology Student';

const logo = `<svg class="login-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="lg-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd1ff"/><stop offset="1" stop-color="#1d6fe0"/></linearGradient>
    <linearGradient id="lg-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9be86a"/><stop offset="1" stop-color="#2f9e1f"/></linearGradient>
    <linearGradient id="lg-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd25a"/><stop offset="1" stop-color="#f08a12"/></linearGradient>
  </defs>
  <path d="M10 46c0 4 10 7 22 7s22-3 22-7v-9c0 4-10 7-22 7s-22-3-22-7z" fill="url(#lg-c)"/>
  <path d="M10 33c0 4 10 7 22 7s22-3 22-7v-9c0 4-10 7-22 7s-22-3-22-7z" fill="url(#lg-b)"/>
  <path d="M10 20c0 4 10 7 22 7s22-3 22-7v-6c0 4-10 7-22 7s-22-3-22-7z" fill="url(#lg-a)"/>
  <ellipse cx="32" cy="14" rx="22" ry="7" fill="#e8f4ff"/>
  <ellipse cx="32" cy="14" rx="22" ry="7" fill="url(#lg-a)" opacity=".55"/>
  <path d="M17 12c5-3 21-4 29 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>
</svg>`;

const boot = document.getElementById('boot');
if (boot) {
  const el = document.createElement('div');
  el.id = 'login';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Log on to Sabrian OS');
  el.innerHTML = `
  <div class="login-top"></div>
  <div class="login-mid">
    <div class="login-left">
      <div class="login-logo">${logo}<div class="login-word">Sabrian<sup>OS</sup></div></div>
      <p class="login-hint">To begin, click on ${esc(profile.name)} to log in</p>
    </div>
    <div class="login-divider" aria-hidden="true"></div>
    <div class="login-right">
      <button type="button" class="login-user" data-user>
        <span class="login-avatar"><img src="${esc(profile.avatar)}" alt=""/></span>
        <span class="login-who"><span class="login-name">${esc(profile.name)}</span><span class="login-role">${esc(SUBTITLE)}</span></span>
      </button>
    </div>
    <p class="login-welcome" aria-live="polite">welcome</p>
  </div>
  <div class="login-bottom">
    <button type="button" class="login-restart" data-restart>
      <span class="login-restart-icon" aria-hidden="true">⏻</span> Restart Sabrian OS
    </button>
    <p class="login-note">After you log on, the system's yours to explore.<br/>Every project here was built by hand.</p>
  </div>`;
  document.body.appendChild(el);

  const user = el.querySelector('[data-user]');
  let leaving = false;
  user.addEventListener('click', () => {
    if (leaving) return;
    leaving = true;
    unlockAudio();
    document.dispatchEvent(new Event('login:done'));
    el.classList.add('is-welcome');
    setTimeout(() => el.classList.add('is-gone'), 1300);
    setTimeout(() => el.remove(), 1800);
  });
  el.querySelector('[data-restart]').addEventListener('click', () => {
    location.href = location.pathname + '?boot';
  });
  document.addEventListener('boot:done', () => user.focus(), { once: true });
}
