import data from '../data.js';
import { chip, esc, statusBar } from '../wm.js';

const tree = [
  ['computer', 'Desktop', 0], ['dns', '(C:)', 2], ['folder', 'Sabrian', 4]
];
const linkBtn = 'px-2.5 py-1 bg-[#c0c0c0] win-btn font-sans text-[13px] font-bold text-[#000080]';

const card = (p) => `
<article class="bg-[#f0f0f0] p-3 border border-[#808080] win-outset flex flex-col gap-2">
  <div class="flex items-start justify-between gap-2">
    <div class="flex items-center gap-2">
      <span aria-hidden="true" class="material-symbols-outlined text-[20px] text-[#000080]">${esc(p.icon)}</span>
      <h3 class="font-pixel text-[15px] font-bold text-[#000080] break-all">${esc(p.name)}</h3>
    </div>
    <span class="text-[11px] font-mono bg-[#000080] text-white px-1.5 py-0.5 font-bold shrink-0">${esc(p.badge)}</span>
  </div>
  <p class="font-sans text-[14px] text-[#000000] leading-snug">${esc(p.description)}</p>
  <div class="flex flex-wrap items-center gap-1.5 pt-1">${p.tags.map(chip).join('')}</div>
  <div class="flex items-center gap-2 pt-1 border-t border-[#dfdfdf] mt-1">
    ${p.links.map((l) => `<a class="${linkBtn}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">[ ${esc(l.label)} ]<span class="sr-only"> ${esc(p.name)} (opens in a new tab)</span></a>`).join('')}
  </div>
</article>`;

export default {
  id: 'projects',
  title: 'C:\\Sabrian\\Projects',
  icon: 'folder_open',
  width: 660,
  menu: ['File', 'Edit', 'View', 'Help'],
  render: () => `
<div class="px-2 py-1 bg-[#c0c0c0] flex items-center gap-2 border-b border-[#808080] shrink-0">
  <span class="text-[13px] font-sans font-semibold text-black">Address:</span>
  <div class="flex-1 bg-white px-2 py-0.5 win-inset text-[13px] font-mono text-black">C:\\Sabrian\\Projects</div>
</div>
<div class="win-body flex bg-white m-[2px] h-[380px] win-inset overflow-hidden">
  <div class="w-44 bg-[#f8f8f8] border-r border-[#808080] p-2 overflow-y-auto text-[14px] font-sans shrink-0 max-sm:hidden" aria-hidden="true">
    <div class="font-bold text-[11px] font-pixel text-[#595959] uppercase tracking-wider mb-1">Folders</div>
    <ul class="flex flex-col gap-1">
      ${tree.map(([icon, label, pad]) => `<li class="flex items-center gap-1 text-black" style="padding-left:${pad * 4}px">${pad ? '<span>└</span>' : ''}<span class="material-symbols-outlined text-[14px] text-[#000080]">${icon}</span><span>${label}</span></li>`).join('')}
      <li class="flex items-center gap-1 pl-6 bg-[#000080] text-white px-1 font-semibold"><span>└</span><span class="material-symbols-outlined text-[14px] text-yellow-300">folder_open</span><span>Projects</span></li>
    </ul>
  </div>
  <div class="flex-1 p-3 overflow-y-auto bg-[#ffffff] flex flex-col gap-3">${data.projects.map(card).join('')}</div>
</div>
${statusBar(`${data.projects.length} object(s)`, { cls: 'w-40 text-right', html: 'Disk free: 3.41 GB' })}`
};
