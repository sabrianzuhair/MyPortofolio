import data from '../data.js';
import { esc, statusBar } from '../wm.js';

// The on-screen resume is built from the same data as the other windows, so there is one place to edit.
const { profile, links, skills, experience, projects } = data;

const section = (icon, title, body) => `
<section>
  <h3 class="text-[14px] font-bold text-[#000080] uppercase tracking-wider border-b border-[#dfdfdf] pb-1 mb-2 flex items-center gap-1.5">
    <span aria-hidden="true" class="material-symbols-outlined text-[16px]">${icon}</span> ${title}
  </h3>${body}
</section>`;

export default {
  id: 'resume',
  title: 'Resume.pdf — Document Viewer',
  icon: 'picture_as_pdf',
  iconColor: 'text-red-300',
  width: 720,
  menu: ['File', 'Edit', 'View', 'Window', 'Help'],
  render: () => `
<div class="px-2 py-1 bg-[#c0c0c0] flex items-center justify-between border-b border-[#808080] flex-wrap gap-1 shrink-0">
  <div class="flex items-center gap-1 text-black font-sans text-[13px]">
    <span>Page</span><span class="bg-white px-2 py-0.5 win-inset font-mono text-[12px] font-bold text-center">1 / 1</span>
  </div>
  <a href="${esc(links.resume)}" download data-autofocus class="flex items-center gap-1.5 px-3 py-1 bg-[#008000] text-white font-sans text-[14px] font-bold border-t border-l border-[#55ff55] border-b-2 border-r-2 border-black active:translate-x-[1px] active:translate-y-[1px]">
    <span aria-hidden="true" class="material-symbols-outlined text-[16px]">download</span><span>Download PDF</span>
  </a>
</div>
<div class="win-body bg-[#5a5d64] p-4 max-sm:p-2 win-inset m-[2px] max-h-[460px] overflow-y-auto flex justify-center items-start">
  <article class="w-full max-w-[620px] bg-[#ffffff] text-[#000000] p-6 max-sm:p-4 flex flex-col gap-4 font-sans text-[14px] border border-[#dfdfdf] select-text">
    <header class="border-b-2 border-[#000080] pb-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="text-[24px] font-bold text-[#000080] tracking-tight leading-none uppercase">${esc(profile.name)}</h3>
          <p class="text-[14px] font-semibold mt-1">Aspiring Data Engineer | ${esc(profile.location)}</p>
        </div>
        <span class="px-2 py-0.5 bg-[#e8f5e9] border border-[#008000] text-[#006400] text-[12px] font-bold inline-flex items-center gap-1"><span aria-hidden="true" class="w-2 h-2 rounded-full bg-[#00aa00]"></span>${esc(profile.status)}</span>
      </div>
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#333333] mt-2 font-mono">
        <a class="underline" href="mailto:${esc(links.email)}">${esc(links.email)}</a><span aria-hidden="true">•</span>
        <a class="underline" href="${esc(links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><span aria-hidden="true">•</span>
        <a class="underline" href="${esc(links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </header>
    ${section('school', 'Education', `
      <div class="flex justify-between items-baseline flex-wrap gap-x-2"><span class="font-bold">${esc(profile.education.school)}</span><span class="font-mono text-[13px] text-[#333333]">${esc(profile.education.years)}</span></div>
      <p class="text-[#333333]">${esc(profile.education.degree)}</p>`)}
    ${section('code', 'Technical Skills', `<div class="flex flex-col gap-1.5">${skills.tabs.map((t) => `
      <div class="flex max-sm:flex-col items-start gap-x-2"><span class="font-bold w-36 shrink-0">${esc(t.name)}:</span><span class="text-[#333333]">${t.items.map((s) => esc(s.name)).join(', ')}</span></div>`).join('')}</div>`)}
    ${section('biotech', 'Experience &amp; Research', `<div class="flex flex-col gap-2.5">${experience.map((e) => `
      <div>
        <div class="flex justify-between items-baseline flex-wrap gap-x-2"><span class="font-bold">${esc(e.title)}</span><span class="font-mono text-[13px] text-[#333333]">${esc(e.dates)}</span></div>
        <p class="font-medium text-[#006060]">${esc(e.org)}</p>
        <p class="text-[#333333] leading-snug mt-0.5">${e.bullets.map(esc).join(' ')}</p>
      </div>`).join('')}</div>`)}
    ${section('folder', 'Projects', `<ul class="flex flex-col gap-1 text-[#333333]">${projects.map((p) => `<li><strong class="text-black">${esc(p.name)}:</strong> ${esc(p.description)}</li>`).join('')}</ul>`)}
  </article>
</div>
${statusBar({ cls: 'w-24', html: 'Ready' }, 'resume.pdf | 1 page', { cls: 'w-20 text-center font-bold', html: '100%' })}`
};
