import { open } from './wm.js';

// Win98/XP-style balloon notifications from the system tray, with a synthesized "ding".
// Shown right after a visitor logs in (once per session, like the boot screen).

const SOUND_KEY = 'notify-sound';
let soundOn = true;
try { soundOn = localStorage.getItem(SOUND_KEY) !== 'off'; } catch (e) { /* storage blocked */ }

// ---------- Sound: a short two-note chime made with Web Audio (no audio file) ----------
let ctx = null;
export function unlockAudio() {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  } catch (e) { ctx = null; }
}
document.addEventListener('pointerdown', unlockAudio, { once: true, capture: true });

function chime() {
  if (!soundOn || !ctx || ctx.state !== 'running') return;
  const t = ctx.currentTime;
  [[880, 0], [1318.5, 0.11]].forEach(([freq, delay]) => {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t + delay);
    gain.gain.exponentialRampToValueAtTime(0.18, t + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.55);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t + delay);
    osc.stop(t + delay + 0.6);
  });
}

// ---------- Tray speaker = mute toggle for notification sounds ----------
const soundBtn = document.getElementById('sound-toggle');
const syncSoundBtn = () => {
  if (!soundBtn) return;
  soundBtn.textContent = soundOn ? 'volume_up' : 'volume_off';
  soundBtn.setAttribute('aria-pressed', String(!soundOn));
  soundBtn.title = soundOn ? 'Mute notification sounds' : 'Unmute notification sounds';
};
soundBtn?.addEventListener('click', () => {
  soundOn = !soundOn;
  try { localStorage.setItem(SOUND_KEY, soundOn ? 'on' : 'off'); } catch (e) { /* storage blocked */ }
  syncSoundBtn();
  if (soundOn) { unlockAudio(); chime(); }
});
syncSoundBtn();

// ---------- Balloon ----------
const balloon = document.createElement('div');
balloon.id = 'balloon';
balloon.setAttribute('role', 'status');
balloon.setAttribute('aria-live', 'polite');
balloon.innerHTML = `
  <div class="balloon-head"><span class="balloon-icon" aria-hidden="true"></span><strong class="balloon-title"></strong>
    <button type="button" class="balloon-close" aria-label="Close notification">✕</button></div>
  <p class="balloon-body"></p>
  <button type="button" class="balloon-action" hidden></button>`;
document.body.appendChild(balloon);
const $ = (s) => balloon.querySelector(s);
let hideTimer = null;

function hide() {
  clearTimeout(hideTimer);
  balloon.classList.remove('is-open');
}

export function notify({ icon = 'ℹ️', title, body, action }) {
  clearTimeout(hideTimer);
  $('.balloon-icon').textContent = icon;
  $('.balloon-title').textContent = title;
  $('.balloon-body').textContent = body;
  const btn = $('.balloon-action');
  btn.hidden = !action;
  if (action) {
    btn.textContent = action.label;
    btn.onclick = () => { hide(); action.run(); };
  }
  balloon.classList.remove('is-open');
  void balloon.offsetWidth; // restart the pop-in animation
  balloon.classList.add('is-open');
  chime();
  hideTimer = setTimeout(hide, 9000);
}
$('.balloon-close').addEventListener('click', hide);
balloon.addEventListener('mouseenter', () => clearTimeout(hideTimer));
balloon.addEventListener('mouseleave', () => { if (balloon.classList.contains('is-open')) hideTimer = setTimeout(hide, 4000); });

// ---------- What to say ----------
const WELCOME = { icon: '👋', title: 'Hello there!', body: 'Welcome to Sabrian OS. Double-click any desktop icon to start exploring.' };

const POOL = [
  { icon: '💡', title: 'Fun fact', body: 'SQL was first called SEQUEL when IBM introduced it in 1974.' },
  { icon: '💡', title: 'Fun fact', body: 'The NYC taxi dataset I processed had 47M+ trips. The busiest hour? 6 PM.' },
  { icon: '💡', title: 'Fun fact', body: 'Earthquakes with red alerts in my dataset were, on average, much shallower than green ones.' },
  { icon: '🎨', title: 'Tip', body: 'Right-click the desktop to change the wallpaper.' },
  { icon: '🌙', title: 'Tip', body: 'Prefer it dark? Click the moon icon in the tray.' },
  { icon: '💣', title: 'Psst…', body: 'There is a Minesweeper hidden on this desktop.', action: { label: 'Play now', run: () => open('minesweeper') } },
  { icon: '🐱', title: 'Cat alert', body: 'My cat approved this portfolio. Want to see the proof?',
    action: { label: 'Open photos', run: () => { open('projects').querySelector('[data-folder="cats"]')?.click(); } } }
];

const pick = (n) => [...POOL].sort(() => Math.random() - 0.5).slice(0, n);

// Welcome right after login, then two random extras while the tab is visible.
document.addEventListener('login:done', () => {
  const queue = [WELCOME, ...pick(2)];
  const delays = [1600, 30000, 75000];
  queue.forEach((msg, i) => setTimeout(function show() {
    if (document.hidden) return setTimeout(show, 5000);
    notify(msg);
  }, delays[i]));
}, { once: true });
