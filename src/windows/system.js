import { centered, open } from '../wm.js';

// Small OK dialog used by My Computer and Recycle Bin.
export default {
  id: 'system',
  title: 'System Message',
  icon: 'info',
  width: 320,
  position: centered,
  render: () => `
<div class="win-body p-4 bg-[#c0c0c0] flex flex-col gap-3">
  <div class="flex items-center gap-3">
    <span aria-hidden="true" class="material-symbols-outlined text-[32px] text-[#000080]">info</span>
    <p class="font-sans text-[14px] text-black font-medium" data-msg></p>
  </div>
  <div class="flex justify-end"><button type="button" data-close data-autofocus class="px-5 py-1 bg-[#c0c0c0] win-btn font-sans text-[14px] font-bold text-black">OK</button></div>
</div>`
};

export function showMessage(text) {
  open('system').querySelector('[data-msg]').textContent = text;
}
