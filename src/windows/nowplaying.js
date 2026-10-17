import data from '../data.js';
import { esc } from '../wm.js';

const btn = 'px-2 py-0.5 bg-[#c0c0c0] text-black font-pixel text-[12px] win-btn';
const bars = [40, 75, 90, 55, 100, 65, 85, 35, 70, 95];

// Decorative player: there is no audio.
export default {
  id: 'nowplaying',
  title: 'Now_Playing.exe',
  icon: 'graphic_eq',
  width: 288,
  position: (el) => ({ x: window.innerWidth - el.offsetWidth - 16, y: 16 }),
  render: () => `
<div class="win-body p-2 bg-[#000000] text-[#00ff00] font-mono win-inset m-[2px] flex flex-col gap-2">
  <div class="flex items-center justify-between text-[12px] border-b border-[#003300] pb-1">
    <span class="flex items-center gap-1"><span aria-hidden="true" class="w-2 h-2 rounded-full bg-[#00ff00] animate-ping"></span> MIDI STEREO</span>
    <span class="text-[#55ff55] text-[11px]">128 kbps</span>
  </div>
  <div class="bg-[#0f1f0f] border border-[#005500] px-1.5 py-1 text-[12px] text-[#55ff55] overflow-hidden whitespace-nowrap">
    <span class="inline-block animate-marquee">${esc(data.nowPlaying)}</span>
  </div>
  <div aria-hidden="true" class="h-6 flex items-end gap-[3px] bg-[#000000] px-1 pt-1 border border-[#003300]">
    ${bars.map((h) => `<div class="flex-1 bg-[#00ff00] animate-pulse" style="height:${h}%"></div>`).join('')}
  </div>
  <div class="flex items-center justify-between pt-1">
    <div class="flex items-center gap-1">
      <button type="button" class="${btn}">▶ PLAY</button>
      <button type="button" aria-label="Pause" class="${btn}">❚❚</button>
      <button type="button" aria-label="Stop" class="${btn}">◼</button>
    </div>
    <label class="flex items-center gap-1 text-[11px] text-[#00ff00]"><span>VOL</span>
      <input class="w-14 h-1.5 accent-[#00ff00] cursor-pointer" max="100" min="0" type="range" value="78"/>
    </label>
  </div>
</div>`
};
