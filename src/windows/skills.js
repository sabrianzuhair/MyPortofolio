import data from '../data.js';
import { chip, esc, statusBar } from '../wm.js';

const { tabs } = data.skills;

const item = (s, row) => `
<div class="flex flex-col gap-1">
  <div class="flex flex-wrap items-center justify-between gap-1 text-[14px] font-sans">
    <span class="font-bold text-black flex items-center gap-1"><span aria-hidden="true" class="material-symbols-outlined text-[14px] text-[#000080]">${esc(s.icon)}</span> ${esc(s.name)}</span>
    ${s.tags ? `<span class="flex gap-1">${s.tags.map(chip).join('')}</span>` : ''}
  </div>
  ${s.level ? `<div class="flex items-center gap-2">
    <div class="skill-bar flex-1 h-5 bg-white win-inset p-[3px] flex gap-[3px]" role="img" aria-label="${esc(s.name)}: ${s.level} out of 10">${Array.from({ length: 10 }, (_, k) =>
      `<span class="flex-1 h-full block ${k < s.level ? 'is-on' : ''}" style="--i:${k + row * 2}"></span>`).join('')}</div>
    <span class="font-mono text-[12px] font-bold text-[#000080] w-10 text-right" aria-hidden="true">${s.level}/10</span>
  </div>` : ''}
</div>`;

const tabBtn = (t, i) => `<button type="button" role="tab" id="skills-tab-${i}" aria-controls="skills-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"
  class="px-3 py-1 bg-[#c0c0c0] text-black border-t-2 border-l-2 border-r-2 border-t-white border-l-white border-r-[#808080] aria-selected:font-bold aria-selected:pb-1.5 aria-selected:-mb-[2px] aria-selected:z-20 relative">${esc(t.name)}</button>`;

export default {
  id: 'skills',
  title: 'Skills.dll — System Properties',
  icon: 'memory',
  width: 660,
  menu: ['File', 'Edit', 'View', 'Help'],
  render: () => `
<div class="win-body p-2 bg-[#c0c0c0] flex flex-col overflow-y-auto min-h-0">
  <div role="tablist" aria-label="Skill categories" class="flex flex-wrap items-end gap-1 px-1 z-10 text-[13px] font-pixel">${tabs.map(tabBtn).join('')}</div>
  <div class="bg-[#c0c0c0] p-3 win-outset border-t-2 border-white flex flex-col gap-3">
    <div class="p-2.5 bg-[#c0c0c0] win-inset flex items-center gap-3">
      <div aria-hidden="true" class="w-10 h-10 bg-black win-inset p-1 flex items-center justify-center shrink-0"><svg class="w-8 h-8" fill="none" viewBox="0 0 32 32"><rect fill="#C0C0C0" height="18" stroke="#000000" stroke-width="1.5" width="24" x="4" y="4"></rect><rect fill="#008080" height="12" width="18" x="7" y="7"></rect><path d="M12 22H20L22 26H10L12 22Z" fill="#C0C0C0" stroke="#000000"></path><rect fill="#808080" height="2" width="16" x="8" y="26"></rect></svg></div>
      <div class="flex-1 flex flex-col text-[14px] font-sans leading-tight text-black">
        <span class="font-pixel text-[14px] font-bold text-[#000080]">${esc(data.profile.name)} — ${esc(data.profile.title)} v1.0</span>
        <span><strong class="font-semibold">Registered to:</strong> ${esc(data.profile.education.school)}</span>
        <span><strong class="font-semibold">Computer System:</strong> Intel Pentium Pro / 64MB RAM</span>
      </div>
    </div>
    <div id="skills-panel" role="tabpanel" class="p-2.5 bg-[#c0c0c0] win-outset flex flex-col gap-2.5" data-panel></div>
  </div>
  <div class="flex items-center justify-end gap-2 pt-2">
    <button type="button" data-close class="px-4 py-1 bg-[#c0c0c0] font-sans text-[14px] font-bold text-black win-btn border-2 border-black">OK</button>
    <button type="button" data-close class="px-4 py-1 bg-[#c0c0c0] font-sans text-[14px] text-black win-btn">Cancel</button>
  </div>
</div>
${statusBar(`${tabs.length} Core Modules Loaded`, { cls: 'w-48 text-center font-bold text-[#006400]', html: 'Device Driver: Verified' })}`,
  mount(el) {
    const btns = [...el.querySelectorAll('[role="tab"]')];
    const select = (i, moveFocus) => {
      btns.forEach((b, j) => {
        b.setAttribute('aria-selected', String(i === j));
        b.tabIndex = i === j ? 0 : -1;
      });
      const panel = el.querySelector('[data-panel]');
      panel.setAttribute('aria-labelledby', btns[i].id);
      panel.innerHTML = `<h3 class="font-pixel text-[13px] font-bold text-[#000080] border-b border-[#808080] pb-1">Installed Components:</h3>${tabs[i].items.map((s, row) => item(s, row)).join('')}`;
      if (moveFocus) btns[i].focus();
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => select(i));
      b.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) select((i + d + btns.length) % btns.length, true);
      });
    });
    select(0);
  }
};
