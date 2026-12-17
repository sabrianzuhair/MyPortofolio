import data from '../data.js';
import { esc, open, statusBar } from '../wm.js';

const { profile } = data;
const bigBtn = 'px-4 py-2 bg-[#c0c0c0] font-sans text-[14px] font-bold text-[#000000] win-btn flex items-center gap-2 cursor-pointer border-t border-l border-white border-b-2 border-r-2 border-black';

export default {
  id: 'welcome',
  title: `Welcome.exe - ${profile.name} Portfolio`,
  icon: 'terminal',
  width: 620,
  menu: ['File', 'Edit', 'View', 'Help'],
  position: () => ({ x: 144, y: 40 }),
  render: () => `
<div class="win-body bg-[#ffffff] m-[2px] p-4 flex flex-col gap-4 win-inset overflow-y-auto">
  <div class="w-full bg-[#000080] text-[#ffff00] px-2 py-0.5 overflow-hidden border border-[#000000]">
    <div class="whitespace-nowrap animate-marquee font-pixel text-[12px] tracking-wide">${esc(profile.marquee)}</div>
  </div>
  <div class="flex flex-col sm:flex-row items-center sm:items-start gap-5">
    <div class="shrink-0 flex flex-col items-center">
      <div class="w-28 h-28 bg-[#000000] p-1 win-inset">
        <img alt="Pixel avatar of ${esc(profile.name)}" class="w-full h-full object-cover" src="${esc(profile.avatar)}"/>
      </div>
      <div class="mt-1.5 bg-[#ffff00] text-[#000000] font-pixel text-[12px] px-1.5 py-0.5 border border-[#000000] font-bold">${esc(profile.badge)}</div>
    </div>
    <div class="flex-1 flex flex-col gap-2 text-center sm:text-left">
      <h3 class="font-pixel text-[26px] leading-tight text-[#000080] font-bold">Hi, I'm ${esc(profile.name)}</h3>
      <p class="font-sans text-[15px] font-semibold text-[#000000] leading-snug">${esc(profile.role)}</p>
      <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-0.5">
        <span class="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#e8f5e9] border border-[#008000] text-[#006400] font-sans text-[14px] font-bold">
          <span aria-hidden="true" class="w-2 h-2 rounded-full bg-[#00aa00] inline-block animate-ping"></span>● ${esc(profile.status)}
        </span>
        <span class="text-[13px] font-mono text-[#000000] bg-[#f0f0f0] px-2 py-0.5 border border-[#808080]">${esc(profile.location)}</span>
      </div>
      <p class="pt-1 text-[14px] text-[#000000] font-sans leading-relaxed"><strong class="text-[#000080]">Core Toolkit:</strong> ${esc(profile.toolkit)}</p>
      <div class="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
        <button type="button" data-open="projects" class="${bigBtn}">
          <span aria-hidden="true" class="material-symbols-outlined text-[18px] text-[#000080]">folder_open</span><span>View Projects</span>
        </button>
        <button type="button" data-open="services" class="${bigBtn}">
          <span aria-hidden="true" class="material-symbols-outlined text-[18px] text-[#800080]">handshake</span><span>Hire Me</span>
        </button>
        <button type="button" data-open="resume" class="${bigBtn}">
          <span aria-hidden="true" class="material-symbols-outlined text-[18px] text-[#008000]">download</span><span>Download CV</span>
        </button>
      </div>
    </div>
  </div>
  <div class="mt-2 flex flex-wrap items-center justify-end gap-2 bg-[#f4f4f4] p-2 border border-[#dfdfdf]">
    <div class="px-2 py-0.5 bg-[#000080] text-white font-mono text-[11px] border border-black flex items-center gap-1">
      <span aria-hidden="true" class="material-symbols-outlined text-[12px] text-yellow-300">travel_explore</span><span>Netscape 4.0 OK</span>
    </div>
    <div class="px-2 py-0.5 bg-[#c0c0c0] text-black font-mono text-[11px] border border-black font-semibold">Best viewed in 1024x768</div>
  </div>
</div>
${statusBar('Ready', { cls: 'w-36 text-center', html: 'MEM: 64MB OK' }, { cls: 'w-44 text-right font-bold text-[#006400]', html: 'STATUS: AVAILABLE' })}`,
  mount(el) {
    el.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => open(b.dataset.open)));
  }
};
