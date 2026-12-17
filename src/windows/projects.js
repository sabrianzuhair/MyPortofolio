import data from '../data.js';
import { chip, esc, statusBar } from '../wm.js';

const tree = [
  ['computer', 'Desktop', 0], ['dns', '(C:)', 2], ['folder', 'Sabrian', 4]
];
// Repos pinned on GitHub, served by worker/index.js. null until loaded, or if the
// request fails (then every project in data.js is shown, as before).
let pinned = null;
const pinnedReady = fetch('/api/pinned')
  .then((r) => (r.ok ? r.json() : null))
  .then((list) => { if (Array.isArray(list)) pinned = list; })
  .catch(() => {});

const fromRepo = (r) => ({
  name: r.name,
  icon: 'code',
  badge: 'GITHUB',
  category: r.language || 'GitHub Repository',
  description: r.description || 'Pinned repository on GitHub.',
  tags: r.topics.length ? r.topics : [r.language].filter(Boolean),
  links: [
    ...(r.homepage ? [{ label: 'Live Site', url: r.homepage }] : []),
    { label: 'GitHub', url: r.url }
  ],
  gh: r
});

const withRepo = (p, r) => ({
  ...p,
  links: p.links.some((l) => l.url === r.url) ? p.links : [...p.links, { label: 'GitHub', url: r.url }],
  gh: r
});

const projectList = () => {
  if (!pinned) return data.projects;
  const byName = new Map(pinned.map((r) => [r.name, r]));
  const known = new Set(data.projects.map((p) => p.repo).filter(Boolean));
  const fresh = pinned.filter((r) => !known.has(r.name)).map(fromRepo);
  const manual = data.projects
    .filter((p) => !p.repo || byName.has(p.repo))
    .map((p) => (p.repo ? withRepo(p, byName.get(p.repo)) : p));
  return [...fresh, ...manual];
};

const updated = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const FOLDERS = {
  projects: { label: 'Projects', path: 'C:\\Sabrian\\Projects', count: () => projectList().length },
  cats: { label: 'Pictures_of_My_Cat', path: 'C:\\Sabrian\\Pictures_of_My_Cat', count: () => data.cats.length }
};
const linkBtn = 'px-2.5 py-1 bg-[#c0c0c0] win-btn font-sans text-[13px] font-bold text-[#000080]';
const btn = 'px-2.5 py-0.5 bg-[#c0c0c0] win-btn font-sans text-[13px] text-black cursor-pointer';

const card = (p) => `
<article class="bg-[#f0f0f0] p-3 border border-[#808080] win-outset flex flex-col gap-2">
  ${p.image ? `<div class="bg-black p-[3px] win-inset"><img src="${esc(p.image)}" alt="Screenshot of ${esc(p.name.replace(/_/g, ' '))}" loading="lazy" decoding="async" width="960" height="480" class="block w-full aspect-[2/1] object-cover object-top"/></div>` : ''}
  <div class="flex items-start justify-between gap-2">
    <div class="flex items-center gap-2">
      <span aria-hidden="true" class="material-symbols-outlined text-[20px] text-[#000080]">${esc(p.icon)}</span>
      <h3 class="font-pixel text-[15px] font-bold text-[#000080] break-all">${esc(p.name)}</h3>
    </div>
    <span class="text-[11px] font-mono bg-[#000080] text-white px-1.5 py-0.5 font-bold shrink-0">${esc(p.badge)}</span>
  </div>
  ${p.category ? `<div class="font-mono text-[12px] text-[#595959] -mt-1">${esc(p.category)}</div>` : ''}
  ${p.gh ? `<div class="font-mono text-[12px] text-[#595959] -mt-1">📌 Pinned on GitHub · updated ${esc(updated(p.gh.pushedAt))}${p.gh.stars ? ` · ★ ${p.gh.stars}` : ''}</div>` : ''}
  <p class="font-sans text-[14px] text-[#000000] leading-snug">${esc(p.description)}</p>
  <div class="flex flex-wrap items-center gap-1.5 pt-1">${p.tags.map(chip).join('')}</div>
  ${p.links?.length ? `<div class="flex items-center gap-2 pt-1 border-t border-[#dfdfdf] mt-1">
    ${p.links.map((l) => `<a class="${linkBtn}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">[ ${esc(l.label)} ]<span class="sr-only"> ${esc(p.name)} (opens in a new tab)</span></a>`).join('')}
  </div>` : ''}
</article>`;

const projectsView = () => `<div class="flex flex-col gap-3">${projectList().map(card).join('')}</div>`;

const galleryView = () => `
<div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
  ${data.cats.map((c, i) => `
  <button type="button" data-photo="${i}" class="group flex flex-col items-center gap-1 p-1.5 text-center cursor-pointer hover:bg-[#e8e8ff] focus-visible:bg-[#e8e8ff]">
    <span class="block w-full aspect-square bg-white p-1 win-inset overflow-hidden">
      <img src="/cats/${esc(c.file)}-thumb.jpg" alt="${esc(c.caption.replace(/_/g, ' ').replace(/\.jpg$/, ''))}" loading="lazy" class="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-105"/>
    </span>
    <span class="font-mono text-[11px] text-black break-all leading-tight px-1 group-hover:bg-[#000080] group-hover:text-white">${esc(c.caption)}</span>
  </button>`).join('')}
</div>`;

const photoView = (i) => {
  const c = data.cats[i];
  return `
<div class="flex flex-col gap-2 h-full">
  <div class="flex flex-wrap items-center gap-1.5">
    <button type="button" class="${btn}" data-back-gallery>&lt; Back to folder</button>
    <span class="flex-1"></span>
    <button type="button" class="${btn}" data-prev aria-label="Previous photo">◀ Prev</button>
    <button type="button" class="${btn}" data-next aria-label="Next photo">Next ▶</button>
  </div>
  <div class="flex-1 min-h-0 bg-[#000000] win-inset p-2 flex items-center justify-center">
    <img src="/cats/${esc(c.file)}.jpg" alt="${esc(c.caption.replace(/_/g, ' ').replace(/\.jpg$/, ''))}" class="cat-photo max-w-full max-h-[290px] object-contain block"/>
  </div>
  <div class="font-mono text-[12px] text-black text-center">${esc(c.caption)} — ${i + 1} of ${data.cats.length}</div>
</div>`;
};

const folderBtn = (key, icon) => `
<li><button type="button" data-folder="${key}" class="w-full flex items-start gap-1 pl-6 px-1 text-left text-black aria-[current=true]:bg-[#000080] aria-[current=true]:text-white aria-[current=true]:font-semibold hover:underline cursor-pointer">
  <span aria-hidden="true">└</span><span aria-hidden="true" class="material-symbols-outlined text-[14px] text-[#000080]" data-icon>${icon}</span><span class="break-words leading-tight min-w-0">${esc(FOLDERS[key].label)}</span>
</button></li>`;

export default {
  id: 'projects',
  title: 'C:\\Sabrian\\Projects',
  icon: 'folder_open',
  width: 660,
  menu: ['File', 'Edit', 'View', 'Help'],
  render: () => `
<div class="px-2 py-1 bg-[#c0c0c0] flex items-center gap-2 border-b border-[#808080] shrink-0">
  <span class="text-[13px] font-sans font-semibold text-black">Address:</span>
  <div class="flex-1 bg-white px-2 py-0.5 win-inset text-[13px] font-mono text-black" data-address>${FOLDERS.projects.path}</div>
</div>
<div class="win-body flex bg-white m-[2px] h-[380px] win-inset overflow-hidden">
  <nav aria-label="Folders" class="w-48 bg-[#f8f8f8] border-r border-[#808080] p-2 overflow-y-auto text-[14px] font-sans shrink-0 max-sm:hidden">
    <div class="font-bold text-[11px] font-pixel text-[#595959] uppercase tracking-wider mb-1">Folders</div>
    <ul class="flex flex-col gap-1">
      ${tree.map(([icon, label, pad]) => `<li aria-hidden="true" class="flex items-center gap-1 text-black" style="padding-left:${pad * 4}px">${pad ? '<span>└</span>' : ''}<span class="material-symbols-outlined text-[14px] text-[#000080]">${icon}</span><span>${label}</span></li>`).join('')}
      ${folderBtn('projects', 'folder_open')}
      ${folderBtn('cats', 'folder')}
    </ul>
  </nav>
  <div class="flex-1 flex flex-col min-w-0">
    <div class="sm:hidden flex gap-1 p-2 border-b border-[#dfdfdf] bg-[#f8f8f8]">
      <button type="button" data-folder="projects" class="${btn} aria-[current=true]:font-bold">Projects</button>
      <button type="button" data-folder="cats" class="${btn} aria-[current=true]:font-bold">My Cat</button>
    </div>
    <div class="flex-1 p-3 overflow-y-auto bg-[#ffffff]" data-view aria-live="polite"></div>
  </div>
</div>
${statusBar({ cls: 'flex-1', html: '<span data-objects></span>' }, { cls: 'w-40 text-right', html: 'Disk free: 3.41 GB' })}`,
  mount(el) {
    const q = (s) => el.querySelector(s);
    const view = q('[data-view]');
    let folder = 'projects';

    const setFolder = (key) => {
      folder = key;
      const f = FOLDERS[key];
      q('[data-address]').textContent = f.path;
      q('[data-objects]').textContent = `${f.count()} object(s)`;
      el.querySelectorAll('[data-folder]').forEach((b) => {
        const on = b.dataset.folder === key;
        b.setAttribute('aria-current', String(on));
        const icon = b.querySelector('[data-icon]');
        if (icon) icon.textContent = on ? 'folder_open' : 'folder';
        icon?.classList.toggle('text-yellow-300', on);
        icon?.classList.toggle('text-[#000080]', !on);
      });
      const title = el.querySelector('h2');
      if (title) title.textContent = f.path;
      view.innerHTML = key === 'cats' ? galleryView() : projectsView();
      view.scrollTop = 0;
    };

    const showPhoto = (i) => {
      const n = data.cats.length;
      i = (i + n) % n;
      view.innerHTML = photoView(i);
      q('[data-back-gallery]').addEventListener('click', () => setFolder('cats'));
      q('[data-prev]').addEventListener('click', () => showPhoto(i - 1));
      q('[data-next]').addEventListener('click', () => showPhoto(i + 1));
      q('[data-next]').focus();
    };

    el.addEventListener('click', (e) => {
      const f = e.target.closest('[data-folder]');
      if (f) return setFolder(f.dataset.folder);
      const ph = e.target.closest('[data-photo]');
      if (ph) showPhoto(Number(ph.dataset.photo));
    });
    el.addEventListener('keydown', (e) => {
      if (!q('.cat-photo')) return;
      if (e.key === 'ArrowLeft') q('[data-prev]').click();
      if (e.key === 'ArrowRight') q('[data-next]').click();
    });

    setFolder(folder);
    // Re-render once the pinned list arrives, unless the user moved to another folder.
    pinnedReady.then(() => { if (pinned && folder === 'projects') setFolder('projects'); });
  }
};
