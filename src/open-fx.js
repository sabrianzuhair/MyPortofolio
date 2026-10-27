// Win95-style "zoom" animations: a caption-bar frame flies
//  - from a desktop shortcut to the window when it opens,
//  - from the window to its taskbar button on minimize,
//  - from the taskbar button back to the window on restore.

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let origin = null; // { rect, at, exact }

/** Call right before running a desktop shortcut. */
export function launchFrom(iconEl) {
  origin = { rect: iconEl.getBoundingClientRect(), at: performance.now() };
  const img = iconEl.firstElementChild;
  img?.classList.remove('icon-launch');
  void img?.offsetWidth;
  img?.classList.add('icon-launch');
}

const box = (r) => ({ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });

function fly(from, to, duration, done) {
  const ghost = document.createElement('div');
  ghost.className = 'zoom-ghost';
  document.body.appendChild(ghost);
  const a = ghost.animate([box(from), box(to)], { duration, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
  a.onfinish = () => { ghost.remove(); done?.(); };
}

// Restoring from the taskbar: remember the button the window will come out of.
document.addEventListener('click', (e) => {
  const tab = e.target.closest('[data-tab]');
  if (tab && document.getElementById(tab.dataset.tab)?.classList.contains('hidden')) {
    origin = { rect: tab.getBoundingClientRect(), at: performance.now(), exact: true };
  }
}, true);

document.addEventListener('win:minimize', (e) => {
  const { el, tab } = e.detail;
  if (reduced.matches || !el || !tab || el.classList.contains('hidden')) return;
  fly(el.getBoundingClientRect(), tab.getBoundingClientRect(), 220);
});

document.addEventListener('win:open', (e) => {
  const el = e.detail;
  const o = origin && performance.now() - origin.at < 600 ? origin : null;
  const from = o?.rect;
  origin = null;
  if (!from || reduced.matches || el.classList.contains('hidden')) return;

  const to = el.getBoundingClientRect();
  el.style.opacity = '0';
  const start = o.exact ? from : { left: from.left + from.width / 2 - 24, top: from.top + 4, width: 48, height: 36 };
  fly(start, to, 260, () => {
    el.style.opacity = '';
    el.animate([{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 150, easing: 'ease-out' });
  });
});
