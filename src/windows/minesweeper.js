import { centered } from '../wm.js';

// Classic Minesweeper easter egg (opened from the Start menu).
const LEVELS = {
  beginner: { label: 'Beginner', rows: 9, cols: 9, mines: 10 },
  intermediate: { label: 'Intermediate', rows: 16, cols: 16, mines: 40 }
};
const FACES = { idle: '🙂', press: '😮', win: '😎', lose: '😵' };
let cleanup = () => {};
const lvlBtn = 'px-2 py-0.5 bg-[#c0c0c0] win-btn font-sans text-[12px] text-black cursor-pointer';

export default {
  id: 'minesweeper',
  title: 'Minesweeper.exe',
  icon: 'flag',
  iconColor: 'text-red-400',
  width: 240,
  position: centered,
  render: () => `
<div class="win-body p-2 bg-[#c0c0c0] flex flex-col gap-2 select-none">
  <div class="flex items-center gap-1 flex-wrap">
    ${Object.entries(LEVELS).map(([k, l]) => `<button type="button" class="${lvlBtn}" data-level="${k}" aria-pressed="false">${l.label}</button>`).join('')}
    <button type="button" class="${lvlBtn} ms-flagmode" data-flagmode aria-pressed="false" title="Tap mode for touch screens">🚩 Flag</button>
  </div>
  <div class="ms-frame p-[6px] flex flex-col gap-[6px]">
    <div class="ms-header flex items-center justify-between px-[5px] py-[4px]">
      <span class="ms-led" data-mines aria-label="Mines left">010</span>
      <button type="button" class="ms-face" data-face aria-label="New game">${FACES.idle}</button>
      <span class="ms-led" data-timer aria-label="Seconds">000</span>
    </div>
    <div class="ms-board" data-board role="grid" aria-label="Minefield"></div>
  </div>
  <p class="font-sans text-[11px] text-black leading-tight">Left click: open · Right click / long-press: flag · Click a number: chord</p>
  <p class="sr-only" role="status" aria-live="polite" data-status></p>
</div>`,
  mount(el) {
    el.style.width = 'auto';
    const q = (s) => el.querySelector(s);
    const board = q('[data-board]'), face = q('[data-face]'), minesEl = q('[data-mines]'), timerEl = q('[data-timer]'), status = q('[data-status]');
    let level = LEVELS.beginner, cells = [], started = false, over = false, flags = 0, opened = 0, seconds = 0, timer = null, flagMode = false;

    const led = (n) => (n < 0 ? '-' + String(Math.min(99, -n)).padStart(2, '0') : String(Math.min(999, n)).padStart(3, '0'));
    const idx = (r, c) => r * level.cols + c;
    const neighbors = (i) => {
      const r = Math.floor(i / level.cols), c = i % level.cols, out = [];
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const rr = r + dr, cc = c + dc;
        if ((dr || dc) && rr >= 0 && rr < level.rows && cc >= 0 && cc < level.cols) out.push(idx(rr, cc));
      }
      return out;
    };
    const stopTimer = () => { clearInterval(timer); timer = null; };

    const newGame = (lv = level) => {
      level = lv; stopTimer();
      started = over = false; flags = opened = seconds = 0;
      cells = Array.from({ length: level.rows * level.cols }, () => ({ mine: false, open: false, flag: false, n: 0 }));
      board.style.gridTemplateColumns = `repeat(${level.cols}, 20px)`;
      board.innerHTML = cells.map((_, i) => `<button type="button" class="ms-cell" data-i="${i}" aria-label="Hidden"></button>`).join('');
      minesEl.textContent = led(level.mines); timerEl.textContent = led(0); face.textContent = FACES.idle; status.textContent = '';
      el.querySelectorAll('[data-level]').forEach((b) => b.setAttribute('aria-pressed', String(LEVELS[b.dataset.level] === level)));
    };

    // Mines are placed after the first click so it never hits one (and opens a small area).
    const plant = (safe) => {
      const banned = new Set([safe, ...neighbors(safe)]);
      let n = 0;
      while (n < level.mines) {
        const i = Math.floor(Math.random() * cells.length);
        if (cells[i].mine || banned.has(i)) continue;
        cells[i].mine = true; n++;
      }
      cells.forEach((c, i) => { c.n = neighbors(i).filter((j) => cells[j].mine).length; });
    };

    const paint = (i) => {
      const c = cells[i], b = board.children[i];
      b.className = 'ms-cell' + (c.open ? ' is-open' : '') + (c.boom ? ' is-boom' : '');
      if (c.open) {
        b.textContent = c.mine ? '💣' : c.n || '';
        b.style.color = c.n && !c.mine ? `var(--ms-n${c.n})` : '';
        b.setAttribute('aria-label', c.mine ? 'Mine' : c.n ? `${c.n} mines nearby` : 'Empty');
      } else {
        b.textContent = c.flag ? '🚩' : c.wrong ? '❌' : '';
        b.setAttribute('aria-label', c.flag ? 'Flagged' : 'Hidden');
      }
    };

    const reveal = (start) => {
      const stack = [start];
      while (stack.length) {
        const i = stack.pop(), c = cells[i];
        if (c.open || c.flag) continue;
        c.open = true; opened++; paint(i);
        if (!c.mine && c.n === 0) neighbors(i).forEach((j) => { if (!cells[j].open) stack.push(j); });
      }
    };

    const lose = (i) => {
      over = true; stopTimer(); face.textContent = FACES.lose;
      cells[i].boom = true;
      cells.forEach((c, j) => {
        if (c.mine && !c.flag) c.open = true;
        if (!c.mine && c.flag) { c.flag = false; c.wrong = true; }
        paint(j);
      });
      status.textContent = 'Boom! You hit a mine. Press the face to try again.';
    };

    const checkWin = () => {
      if (opened !== cells.length - level.mines) return;
      over = true; stopTimer(); face.textContent = FACES.win;
      cells.forEach((c, j) => { if (c.mine && !c.flag) { c.flag = true; paint(j); } });
      minesEl.textContent = led(0);
      status.textContent = `You win in ${seconds} seconds!`;
    };

    const open = (i) => {
      if (over) return;
      const c = cells[i];
      if (c.flag) return;
      if (!started) {
        started = true; plant(i);
        timer = setInterval(() => { seconds++; timerEl.textContent = led(seconds); }, 1000);
      }
      if (c.open) { // chord: open neighbours when the right number of flags is placed
        const nb = neighbors(i);
        if (c.n && nb.filter((j) => cells[j].flag).length === c.n) {
          for (const j of nb) {
            if (cells[j].flag || cells[j].open) continue;
            if (cells[j].mine) return lose(j);
            reveal(j);
          }
          checkWin();
        }
        return;
      }
      if (c.mine) return lose(i);
      reveal(i); checkWin();
    };

    const flag = (i) => {
      const c = cells[i];
      if (over || c.open) return;
      c.flag = !c.flag; flags += c.flag ? 1 : -1;
      minesEl.textContent = led(level.mines - flags);
      paint(i);
    };

    // Mouse / touch input
    let pressTimer = null, longPressed = false;
    board.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i]');
      if (!b || longPressed) { longPressed = false; return; }
      const i = Number(b.dataset.i);
      flagMode && !cells[i].open ? flag(i) : open(i);
    });
    board.addEventListener('contextmenu', (e) => {
      const b = e.target.closest('[data-i]');
      if (!b) return;
      e.preventDefault();
      flag(Number(b.dataset.i));
    });
    board.addEventListener('pointerdown', (e) => {
      if (over || e.button !== 0) return;
      face.textContent = FACES.press;
      const b = e.target.closest('[data-i]');
      if (b && e.pointerType === 'touch') {
        longPressed = false;
        pressTimer = setTimeout(() => { longPressed = true; flag(Number(b.dataset.i)); navigator.vibrate?.(30); }, 450);
      }
    });
    const release = () => { clearTimeout(pressTimer); if (!over) face.textContent = FACES.idle; };
    board.addEventListener('pointerup', release);
    board.addEventListener('pointerleave', release);
    board.addEventListener('pointercancel', release);

    // Keyboard: arrows move between cells, Enter/Space opens, F flags.
    board.addEventListener('keydown', (e) => {
      const b = e.target.closest('[data-i]');
      if (!b) return;
      const i = Number(b.dataset.i), r = Math.floor(i / level.cols), c = i % level.cols;
      const move = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      if (move) {
        e.preventDefault();
        const rr = Math.max(0, Math.min(level.rows - 1, r + move[0])), cc = Math.max(0, Math.min(level.cols - 1, c + move[1]));
        board.children[idx(rr, cc)].focus();
      } else if (e.key === 'f' || e.key === 'F') { flag(i); }
    });

    face.addEventListener('click', () => newGame());
    el.querySelectorAll('[data-level]').forEach((b) => b.addEventListener('click', () => newGame(LEVELS[b.dataset.level])));
    q('[data-flagmode]').addEventListener('click', (e) => {
      flagMode = !flagMode;
      e.currentTarget.setAttribute('aria-pressed', String(flagMode));
    });

    cleanup = stopTimer;
    newGame();
  },
  onClose() { cleanup(); }
};
