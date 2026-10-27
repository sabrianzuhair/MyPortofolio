import { esc } from '../wm.js';
import { WALLPAPERS, applyWallpaper, current, previewCss } from '../wallpaper.js';

const btn = 'px-4 py-1 bg-[#c0c0c0] win-btn font-sans text-[14px] text-black';

export default {
  id: 'display',
  title: 'Display Properties',
  icon: 'wallpaper',
  width: 420,
  render: () => `
<div class="win-body p-3 bg-[#c0c0c0] flex flex-col gap-3">
  <div class="flex justify-center">
    <div class="w-[190px] bg-[#c0c0c0] win-outset p-2 pb-3 flex flex-col items-center">
      <div class="w-full h-[112px] win-inset p-[3px]"><div class="w-full h-full" data-preview></div></div>
      <div class="mt-2 w-16 h-2 bg-[#a0a0a0] border border-[#808080]"></div>
    </div>
  </div>
  <fieldset class="border border-[#808080] p-2 pt-1">
    <legend class="px-1 font-sans text-[13px] text-black">Wallpaper</legend>
    <div role="listbox" tabindex="0" aria-label="Wallpaper" class="h-[132px] overflow-y-auto bg-white win-inset p-1 font-sans text-[14px] text-black outline-none" data-list>
      ${WALLPAPERS.map((w) => `<div role="option" id="wp-${w.id}" data-wp="${w.id}" aria-selected="false" class="px-1.5 py-0.5 cursor-pointer aria-selected:bg-[#000080] aria-selected:text-white">${esc(w.name)}</div>`).join('')}
    </div>
  </fieldset>
  <div class="flex justify-end gap-2">
    <button type="button" class="${btn} font-bold border-2 border-black" data-ok>OK</button>
    <button type="button" class="${btn}" data-close>Cancel</button>
    <button type="button" class="${btn}" data-apply disabled>Apply</button>
  </div>
</div>`,
  mount(el) {
    const q = (s) => el.querySelector(s);
    const list = q('[data-list]');
    let applied = current(), picked = applied;

    const select = (id, scroll) => {
      picked = id;
      list.querySelectorAll('[data-wp]').forEach((o) => o.setAttribute('aria-selected', String(o.dataset.wp === id)));
      list.setAttribute('aria-activedescendant', 'wp-' + id);
      q('[data-preview]').style.background = previewCss(id);
      q('[data-apply]').disabled = id === applied;
      if (scroll) list.querySelector(`[data-wp="${id}"]`).scrollIntoView({ block: 'nearest' });
    };

    list.addEventListener('click', (e) => { const o = e.target.closest('[data-wp]'); if (o) select(o.dataset.wp); });
    list.addEventListener('dblclick', (e) => { if (e.target.closest('[data-wp]')) q('[data-ok]').click(); });
    list.addEventListener('keydown', (e) => {
      const i = WALLPAPERS.findIndex((w) => w.id === picked);
      const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (d) { e.preventDefault(); select(WALLPAPERS[(i + d + WALLPAPERS.length) % WALLPAPERS.length].id, true); }
      if (e.key === 'Enter') q('[data-ok]').click();
    });
    q('[data-apply]').addEventListener('click', () => { applyWallpaper(picked); applied = picked; select(picked); });
    q('[data-ok]').addEventListener('click', () => { applyWallpaper(picked); el.querySelector('[data-wm="close"]').click(); });

    select(applied, true);
    list.focus();
  }
};
