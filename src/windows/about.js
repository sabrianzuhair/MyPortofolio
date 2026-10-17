import data from '../data.js';
import { esc, statusBar } from '../wm.js';

export default {
  id: 'about',
  title: 'About_Me.txt — Notepad',
  icon: 'description',
  width: 620,
  menu: ['File', 'Edit', 'Search', 'Help'],
  render: () => `
<div class="win-body relative flex bg-white m-[2px] h-[360px] win-inset overflow-hidden">
  <div class="flex-1 p-3 overflow-auto bg-white select-text" tabindex="0" aria-label="About me text">
    <pre class="font-mono whitespace-pre text-[14px] leading-[21px] text-black">${esc(data.about.text)}<span aria-hidden="true" class="inline-block w-2 h-4 bg-black ml-1 animate-pulse align-middle"></span></pre>
  </div>
</div>
${statusBar('Press F1 for Help', { cls: 'w-28 text-right font-mono', html: 'Ln 1, Col 1' })}
  <aside class="absolute -bottom-6 -right-5 z-30 bg-[#ffff00] border border-[#000000] p-2 drop-shadow-[2px_2px_0px_#000000] rotate-2 flex flex-col gap-1 w-44 select-none max-sm:hidden">
    <div class="flex items-center justify-between border-b border-[#000000] pb-0.5">
      <span class="text-[12px] font-pixel font-bold text-black flex items-center gap-1"><span aria-hidden="true">📌</span> NOTE</span>
      <span aria-hidden="true" class="w-2 h-2 rounded-full bg-[#00ff00] animate-ping"></span>
    </div>
    <p class="font-pixel text-[14px] text-black leading-tight pt-0.5">${esc(data.about.note)}</p>
    <p class="font-mono text-[11px] text-[#000080] font-bold text-right">~ ${esc(data.profile.name)}</p>
  </aside>`
};
