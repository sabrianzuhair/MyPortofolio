import { isPlaying, onChange, toggle } from './audio.js';

// Dancing mascot above the taskbar. The sprite sheet holds 120 frames (12 x 10 grid, 200x182 px each)
// cut from the dance video; it is drawn at half size for crisp retina rendering.
const FRAMES = 120, COLS = 12, FW = 100, FH = 91, FPS = 12;

const el = document.createElement('button');
el.type = 'button';
el.id = 'mascot';
el.className = 'mascot';
el.setAttribute('aria-label', 'Dancing mascot: play or pause coffee_time music');
el.innerHTML = '<span class="mascot-sprite" aria-hidden="true"></span><span class="mascot-bubble" aria-hidden="true"></span>';
document.body.appendChild(el);

const sprite = el.querySelector('.mascot-sprite');
const bubble = el.querySelector('.mascot-bubble');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let frame = 0, last = 0;
const draw = () => {
  sprite.style.backgroundPosition = `${-(frame % COLS) * FW}px ${-Math.floor(frame / COLS) * FH}px`;
};
const loop = (t) => {
  if (t - last >= 1000 / FPS) {
    last = t;
    frame = (frame + 1) % FRAMES;
    draw();
  }
  requestAnimationFrame(loop);
};
draw();
if (!reduced) requestAnimationFrame(loop);

el.addEventListener('click', toggle);
onChange((on) => {
  el.classList.toggle('is-playing', on);
  bubble.textContent = on ? '♪ coffee_time ♪' : 'Click me for music!';
});
bubble.textContent = isPlaying() ? '♪ coffee_time ♪' : 'Click me for music!';
