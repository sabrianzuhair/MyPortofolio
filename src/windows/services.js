// Services.exe: freelance services, price list and workflow (content in data.services).
import data from '../data.js';
import { esc, statusBar } from '../wm.js';
import { openContact } from './contact.js';

const { intro, lines, packages, terms, steps } = data.services;
const bigBtn = 'px-4 py-1.5 bg-[#c0c0c0] font-sans text-[14px] font-bold text-black win-btn flex items-center gap-2 cursor-pointer border-t border-l border-white border-b-2 border-r-2 border-black';
const heading = (t) => `<h3 class="font-pixel text-[13px] font-bold text-[#000080] border-b border-[#808080] pb-1">${t}</h3>`;

const servicesView = () => `
${heading('What I Build:')}
<p class="font-sans text-[14px] text-black leading-snug">${esc(intro)}</p>
<div class="grid sm:grid-cols-2 gap-2">
  ${lines.map((l) => `
  <div class="bg-white win-inset p-2 flex gap-2">
    <span aria-hidden="true" class="material-symbols-outlined text-[22px] text-[#000080] shrink-0">${esc(l.icon)}</span>
    <div class="flex flex-col gap-0.5 min-w-0">
      <span class="font-sans text-[14px] font-bold text-black">${esc(l.name)}</span>
      <span class="font-sans text-[13px] text-black leading-snug">${esc(l.desc)}</span>
      <span class="font-mono text-[11px] text-[#595959]">${esc(l.billing)}</span>
    </div>
  </div>`).join('')}
</div>`;

const pricingView = () => `
${heading('Packages &amp; Pricing:')}
<div class="bg-white win-inset overflow-x-auto">
  <table class="w-full text-left font-sans text-[13px] text-black border-collapse">
    <thead><tr class="bg-[#000080] text-white font-pixel text-[12px]">
      <th scope="col" class="px-2 py-1">Package</th><th scope="col" class="px-2 py-1">Includes</th><th scope="col" class="px-2 py-1 whitespace-nowrap">Price</th><th scope="col" class="px-2 py-1">Time</th>
    </tr></thead>
    <tbody>${packages.map((p) => `
      <tr class="border-t border-[#dfdfdf] align-top">
        <th scope="row" class="px-2 py-1.5 font-bold text-[#000080] whitespace-nowrap">${esc(p.name)}</th>
        <td class="px-2 py-1.5 leading-snug">${esc(p.includes)}</td>
        <td class="px-2 py-1.5 font-mono font-bold whitespace-nowrap">${esc(p.price)}</td>
        <td class="px-2 py-1.5 whitespace-nowrap">${esc(p.duration)}</td>
      </tr>`).join('')}
    </tbody>
  </table>
</div>
<ul class="flex flex-col gap-1 font-sans text-[13px] text-black">
  ${terms.map((t) => `<li class="flex gap-1.5"><span aria-hidden="true" class="text-[#000080]">►</span><span>${esc(t)}</span></li>`).join('')}
</ul>`;

const processView = () => `
${heading('How I Work:')}
<ol class="flex flex-col gap-1.5">
  ${steps.map((s, i) => `
  <li class="flex items-start gap-2 bg-white win-inset p-2">
    <span class="font-pixel text-[14px] font-bold bg-[#000080] text-white w-6 h-6 flex items-center justify-center shrink-0">${i + 1}</span>
    <span class="font-sans text-[14px] text-black leading-snug"><strong>${esc(s.name)}:</strong> ${esc(s.desc)}</span>
  </li>`).join('')}
</ol>`;

const TABS = [['Services', servicesView], ['Packages & Pricing', pricingView], ['How I Work', processView]];

const tabBtn = ([name], i) => `<button type="button" role="tab" id="services-tab-${i}" aria-controls="services-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"
  class="px-3 py-1 bg-[#c0c0c0] text-black border-t-2 border-l-2 border-r-2 border-t-white border-l-white border-r-[#808080] aria-selected:font-bold aria-selected:pb-1.5 aria-selected:-mb-[2px] aria-selected:z-20 relative">${esc(name)}</button>`;

export default {
  id: 'services',
  title: 'Services.exe — Web & Data Studio',
  icon: 'handshake',
  width: 680,
  menu: ['File', 'Edit', 'View', 'Help'],
  render: () => `
<div class="win-body p-2 bg-[#c0c0c0] flex flex-col overflow-y-auto min-h-0">
  <div role="tablist" aria-label="Services" class="flex flex-wrap items-end gap-1 px-1 z-10 text-[13px] font-pixel">${TABS.map(tabBtn).join('')}</div>
  <div class="bg-[#c0c0c0] p-3 win-outset border-t-2 border-white">
    <div id="services-panel" role="tabpanel" tabindex="0" class="flex flex-col gap-2.5 max-h-[340px] overflow-y-auto pr-1" data-panel></div>
  </div>
  <div class="flex flex-wrap items-center justify-end gap-2 pt-2">
    <span class="font-sans text-[13px] text-black mr-auto">Have a project in mind?</span>
    <button type="button" data-quote class="${bigBtn}">
      <span aria-hidden="true" class="material-symbols-outlined text-[18px] text-[#008000]">mail</span><span>Request a Quote</span>
    </button>
  </div>
</div>
${statusBar(`${lines.length} services · ${packages.length} packages`, { cls: 'w-44 text-center font-bold text-[#006400]', html: 'Taking new projects' })}`,
  mount(el) {
    const btns = [...el.querySelectorAll('[role="tab"]')];
    const panel = el.querySelector('[data-panel]');
    const select = (i, moveFocus) => {
      btns.forEach((b, j) => {
        b.setAttribute('aria-selected', String(i === j));
        b.tabIndex = i === j ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', btns[i].id);
      panel.innerHTML = TABS[i][1]();
      panel.scrollTop = 0;
      if (moveFocus) btns[i].focus();
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => select(i));
      b.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) select((i + d + btns.length) % btns.length, true);
      });
    });
    el.querySelector('[data-quote]').addEventListener('click', openContact);
    select(0);
  }
};
