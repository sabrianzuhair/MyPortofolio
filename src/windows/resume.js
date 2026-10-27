import data from '../data.js';
import { esc, statusBar } from '../wm.js';

// Shows a preview image of public/resume.pdf. To update: replace resume.pdf and regenerate public/resume-preview.webp.
const { profile, links } = data;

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
  <a href="${esc(links.resume)}" target="_blank" rel="noopener noreferrer" class="block w-full max-w-[620px] bg-white border border-[#000000] shadow-[3px_3px_0_#000000]" title="Open the full-size PDF">
    <img src="/resume-preview.webp" width="1242" height="1754" loading="lazy" decoding="async" class="block w-full h-auto" alt="Resume of ${esc(profile.name)}: ${esc(profile.title)}. Open the PDF for the full text."/>
  </a>
</div>
${statusBar({ cls: 'w-24', html: 'Ready' }, 'resume.pdf | 1 page', { cls: 'w-20 text-center font-bold', html: '100%' })}`
};
