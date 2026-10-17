import data from '../data.js';
import { chip, esc, open, statusBar } from '../wm.js';

const steps = data.experience;
const SEGMENTS = 12;
const btn = 'px-3 py-1 bg-[#c0c0c0] win-btn font-sans text-[14px] text-black cursor-pointer';

const entry = (e) => `
<div class="bg-[#f8f8f8] p-2.5 border border-[#808080] win-outset flex flex-col gap-1.5">
  <div class="flex flex-wrap items-start justify-between gap-1">
    <div class="flex items-center gap-1.5">
      ${e.done
        ? '<span class="font-mono text-[13px] bg-[#008000] text-white px-1 border border-black font-bold" aria-label="Completed">✓</span>'
        : '<span class="font-mono text-[13px] bg-[#ffff00] text-black px-1 border border-black font-bold" aria-label="In progress">⌛</span>'}
      <h3 class="font-sans font-bold text-[15px] text-black">${esc(e.title)}</h3>
    </div>
    <div class="flex items-center gap-1">
      ${e.badge ? `<span class="font-mono text-[11px] bg-[#008000] text-white px-1 py-0.5 font-bold">${esc(e.badge)}</span>` : ''}
      <span class="font-mono text-[12px] bg-white border border-[#808080] px-1.5 py-0.5 text-black font-semibold">[${esc(e.dates)}]</span>
    </div>
  </div>
  <div class="text-[14px] font-sans text-[#000080] font-semibold pl-5">${esc(e.org)}</div>
  <ul class="text-[14px] font-sans text-black list-disc pl-9 leading-snug space-y-1">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
  <div class="flex flex-wrap items-center gap-1 pt-1 pl-5">${e.tags.map(chip).join('')}</div>
</div>`;

export default {
  id: 'experience',
  title: 'Experience.exe — Setup Wizard',
  icon: 'build_circle',
  width: 660,
  menu: ['File', 'Edit', 'View', 'Help'],
  render: () => `
<div class="win-body flex bg-white m-[2px] win-inset min-h-0">
  <div class="w-44 bg-gradient-to-b from-[#000080] via-[#000060] to-[#000030] p-3 flex flex-col justify-between text-white shrink-0 border-r border-[#808080] max-sm:hidden">
    <div class="flex flex-col gap-2">
      <div class="flex items-center gap-1.5 border-b border-white pb-1.5"><span aria-hidden="true" class="material-symbols-outlined text-[18px] text-yellow-300">install_desktop</span><span class="font-pixel text-[13px] font-bold tracking-wider">Setup Wizard</span></div>
      <div class="font-pixel text-[11px] text-cyan-300 tracking-wide">CAREER SETUP v2.5</div>
      <div class="my-2 p-1.5 bg-[#000000] border border-white win-inset flex flex-col items-center gap-1">
        <svg aria-hidden="true" class="w-12 h-12" fill="none" viewBox="0 0 32 32"><rect fill="#C0C0C0" height="16" stroke="#FFFFFF" stroke-width="1" width="24" x="4" y="4"></rect><rect fill="#000080" height="10" width="18" x="7" y="7"></rect><rect fill="#00FF00" height="1" width="12" x="9" y="10"></rect><rect fill="#00FF00" height="1" width="8" x="9" y="12"></rect><path d="M11 20H21L23 24H9L11 20Z" fill="#808080"></path><rect fill="#000000" height="2" width="18" x="7" y="24"></rect><circle cx="23" cy="25" fill="#00FF00" r="0.8"></circle></svg>
        <span class="font-mono text-[10px] text-[#55ff55] text-center leading-tight">Sabrian OS 95 Ready</span>
      </div>
    </div>
    <div class="text-[12px] font-sans text-white leading-tight pt-2 border-t border-blue-400"><p class="font-pixel text-[11px] text-yellow-300 mb-1">SYSTEM NOTE:</p>Use Next &gt; to step through each milestone.</div>
  </div>
  <div class="flex-1 p-3 bg-white flex flex-col justify-between min-w-0 min-h-0">
    <div class="border-b border-[#dfdfdf] pb-2 mb-2">
      <h3 class="font-pixel text-[15px] font-bold text-[#000080]">Career Milestones &amp; Experience Setup</h3>
      <p class="font-sans text-[14px] text-[#000000] mt-0.5">Review the career milestones installed on your system:</p>
    </div>
    <div class="h-[250px] max-md:h-auto max-md:flex-1 overflow-y-auto pr-1" data-step aria-live="polite"></div>
    <div class="mt-2 pt-2 border-t border-[#dfdfdf] flex flex-col gap-2">
      <div class="flex items-center justify-between text-[12px] font-mono text-black"><span>Installing experience files...</span><span class="font-bold text-[#000080]" data-pct></span></div>
      <div class="h-4 bg-[#c0c0c0] win-inset p-[2px] flex gap-[2px]" data-bar aria-hidden="true"></div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div class="text-[14px] font-sans text-black" data-count></div>
        <div class="flex items-center gap-1.5">
          <button type="button" class="${btn}" data-back>&lt; Back</button>
          <button type="button" class="${btn} font-bold" data-next data-autofocus>Next &gt;</button>
          <button type="button" class="${btn} font-bold text-[#000080]" data-cv>Download CV</button>
        </div>
      </div>
    </div>
  </div>
</div>
${statusBar({ cls: 'w-24 text-center', html: `${steps.length} entries` }, 'Last updated: 2026')}`,
  mount(el) {
    let i = 0;
    const q = (s) => el.querySelector(s);
    const show = () => {
      const done = Math.round(((i + 1) / steps.length) * SEGMENTS);
      q('[data-step]').innerHTML = entry(steps[i]);
      q('[data-pct]').textContent = `${Math.round(((i + 1) / steps.length) * 100)}% Complete`;
      q('[data-bar]').innerHTML = '<div class="h-full w-5 bg-[#000080]"></div>'.repeat(done);
      q('[data-count]').textContent = `Step ${i + 1} of ${steps.length}`;
      q('[data-back]').disabled = i === 0;
      q('[data-next]').textContent = i === steps.length - 1 ? 'Finish' : 'Next >';
    };
    q('[data-back]').addEventListener('click', () => { i = Math.max(0, i - 1); show(); });
    q('[data-next]').addEventListener('click', () => {
      if (i === steps.length - 1) return q('[data-wm="close"]').click();
      i++;
      show();
    });
    q('[data-cv]').addEventListener('click', () => open('resume'));
    show();
  }
};
