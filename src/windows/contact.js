// Sabrian Messenger: dial-up → buddy list → chat (the contact form), plus the empty guestbook.
import data from '../data.js';
import { blinkTab, centered, close, esc, isMobile, isOpen, open, statusBar } from '../wm.js';

const { profile, links, formspreeId } = data;
const firstName = profile.name.split(' ')[0];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const btn = 'px-4 py-1 bg-[#c0c0c0] font-sans text-[14px] text-black win-btn';
const defaultBtn = `${btn} font-bold border-2 border-black outline outline-1 outline-black`;
const input = 'bg-white win-inset border-0 px-2 py-1.5 text-[14px] font-sans text-black';
const dot = '<span aria-hidden="true" class="w-2.5 h-2.5 rounded-full bg-[#00ff00] border border-[#006400] shrink-0"></span>';
const computerSvg = '<svg aria-hidden="true" class="w-12 h-12" fill="none" viewBox="0 0 32 32"><rect fill="#C0C0C0" height="20" rx="1" stroke="#000000" stroke-width="1.5" width="26" x="3" y="3"></rect><rect fill="#008080" height="15" width="22" x="5" y="5"></rect><rect fill="#000080" height="11" width="18" x="7" y="7"></rect><path d="M12 24H20L22 28H10L12 24Z" fill="#C0C0C0" stroke="#000000" stroke-width="1.2"></path><rect fill="#808080" height="2" stroke="#000000" stroke-width="0.8" width="18" x="7" y="28"></rect><circle cx="23" cy="21" fill="#00FF00" r="1"></circle></svg>';
const towerSvg = '<svg aria-hidden="true" class="w-12 h-12" fill="none" viewBox="0 0 32 32"><rect fill="#C0C0C0" height="28" stroke="#000000" stroke-width="1.5" width="16" x="8" y="2"></rect><rect fill="#000080" height="3" width="12" x="10" y="5"></rect><rect fill="#808080" height="1.5" width="12" x="10" y="10"></rect><rect fill="#808080" height="1.5" width="12" x="10" y="13"></rect><rect fill="#000000" height="2" width="8" x="12" y="18"></rect><circle cx="12" cy="25" fill="#00FF00" r="1.2"></circle><circle cx="16" cy="25" fill="#FFFF00" r="1.2"></circle></svg>';

let started = false; // has the dial-up step been passed?
let connected = false;

/** Desktop icon / Start menu entry point. */
export function openContact() {
  if (!started) return open('dialup');
  open(isOpen('chat') ? 'chat' : 'buddy');
}

function besideBuddy(el) {
  const buddy = document.getElementById('buddy');
  if (!buddy || isMobile()) return centered(el);
  const r = buddy.getBoundingClientRect();
  return r.right + 12 + el.offsetWidth <= window.innerWidth ? { x: r.right + 12, y: r.top } : { x: r.left + 40, y: r.top + 40 };
}

// ---------------- Step 1: dial-up ----------------
const SEGMENTS = 22;
let timers = [];

const dialup = {
  id: 'dialup',
  title: 'Connect To — Sabrian',
  icon: 'settings_phone',
  width: 400,
  position: centered,
  render: () => `
<div class="win-body p-3 bg-[#c0c0c0] flex flex-col gap-3 overflow-y-auto">
  <div class="bg-white win-inset px-4 py-3 flex items-end justify-center gap-2" data-illustration>
    <div class="flex flex-col items-center gap-1">${computerSvg}<span class="font-pixel text-[13px] text-black">Guest</span></div>
    <div aria-hidden="true" class="relative flex-1 max-w-[140px] h-[2px] bg-black mb-[34px]"><span class="dial-dot"></span><span class="dial-dot"></span><span class="dial-dot"></span></div>
    <div class="flex flex-col items-center gap-1">${towerSvg}<span class="font-pixel text-[13px] text-black">Sabrian</span></div>
  </div>
  <div class="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 text-[14px] font-sans">
    <label class="font-semibold text-black" for="dial-user">User name:</label>
    <input class="bg-[#f4f4f4] win-inset border-0 px-2 py-1 text-[14px] font-mono text-black" id="dial-user" readonly type="text" value="Guest"/>
    <label class="font-semibold text-black" for="dial-number">Phone number:</label>
    <input class="bg-[#f4f4f4] win-inset border-0 px-2 py-1 text-[14px] font-mono text-black" id="dial-number" readonly type="text" value="0800-SABRIAN"/>
  </div>
  <div class="flex flex-col gap-1.5">
    <p aria-live="polite" class="text-[14px] font-sans text-black"><strong class="text-[#000080]">Status:</strong> <span data-status>Idle — click Connect to dial in.</span></p>
    <div role="progressbar" aria-label="Connection progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" class="h-5 bg-white win-inset p-[3px] flex gap-[2px] overflow-hidden" data-progress>${'<span class="w-2.5 h-full block shrink-0"></span>'.repeat(SEGMENTS)}</div>
  </div>
  <div class="flex items-center justify-end gap-2 pt-1">
    <button type="button" class="${defaultBtn}" data-connect data-autofocus>[ Connect ]</button>
    <button type="button" class="${btn}" data-close>[ Cancel ]</button>
  </div>
</div>`,
  mount(el) {
    const progress = el.querySelector('[data-progress]');
    const setProgress = (pct) => {
      const filled = Math.round((pct / 100) * SEGMENTS);
      [...progress.children].forEach((s, i) => { s.style.background = i < filled ? '#000080' : 'transparent'; });
      progress.setAttribute('aria-valuenow', String(Math.round(pct)));
    };
    el.querySelector('[data-connect]').addEventListener('click', (e) => {
      e.currentTarget.disabled = true;
      el.querySelector('[data-illustration]').classList.add('is-dialing');
      const status = el.querySelector('[data-status]');
      [[0, 'Dialing...'], [900, 'Verifying user...'], [1800, 'Connected at 56.6 kbps ✔']].forEach(([at, text]) =>
        timers.push(setTimeout(() => { status.textContent = text; }, at)));
      const t0 = performance.now();
      timers.push(setInterval(() => setProgress(Math.min(100, ((performance.now() - t0) / 2000) * 100)), 80));
      timers.push(setTimeout(() => { connected = true; close('dialup'); }, 2500));
    });
  },
  // Connect finishing, Cancel, ✕ and Esc all move on to the buddy list
  onClose() {
    timers.forEach((t) => { clearTimeout(t); clearInterval(t); });
    timers = [];
    started = true;
    open('buddy');
  }
};

// ---------------- Step 2: buddy list ----------------
const contactRow = (key, label, sub, svg, attrs, mono) => `
<li><a class="flex items-center gap-2 px-1.5 py-1 hover:bg-[#000080] hover:text-white text-black" data-link="${key}" ${attrs}>
  ${svg}
  <span class="flex-1 min-w-0 flex flex-col leading-tight">
    <span class="font-sans text-[14px] font-bold">${label}</span>
    <span class="${mono ? 'font-mono text-[13px]' : 'font-sans text-[14px]'} truncate">${sub}</span>
  </span>${dot}
</a></li>`;
const newTab = 'target="_blank" rel="noopener noreferrer"';

const buddy = {
  id: 'buddy',
  title: 'Sabrian Messenger',
  icon: 'forum',
  width: 300,
  height: 580,
  menu: ['File', 'People', 'Help'],
  position: () => ({ x: 150, y: 16 }),
  render: () => `
<div class="m-[2px] p-3 bg-white win-inset flex gap-3 items-start shrink-0">
  <div class="w-14 h-14 bg-[#000000] p-1 win-inset shrink-0"><img alt="Pixel avatar of ${esc(profile.name)}" class="w-full h-full object-cover" src="${esc(profile.avatar)}"/></div>
  <div class="flex flex-col gap-1 min-w-0">
    <span class="font-pixel text-[17px] leading-tight text-[#000080] font-bold">${esc(profile.name)}</span>
    <span class="inline-flex items-center gap-1.5 self-start px-1.5 py-0.5 bg-[#e8f5e9] border border-[#008000] text-[#006400] font-sans text-[14px] font-bold">${dot} Online — ${esc(profile.status)}</span>
    <span class="font-sans text-[14px] italic text-black leading-snug">“${esc(profile.statusMessage)}”</span>
  </div>
</div>
<div class="win-body m-[2px] flex-1 min-h-0 bg-white win-inset p-2 overflow-y-auto flex flex-col gap-1">
  <button type="button" aria-expanded="true" aria-controls="contacts-list" data-toggle class="w-full flex items-center gap-1.5 px-1 py-0.5 text-left font-pixel text-[14px] font-bold text-[#000080] hover:bg-[#000080] hover:text-white">
    <span aria-hidden="true" class="font-mono text-[12px] w-3" data-caret>▼</span><span>Contacts</span><span class="font-sans font-semibold text-[13px]">(4/4)</span>
  </button>
  <ul id="contacts-list" class="flex flex-col gap-0.5 pl-1">
    ${contactRow('email', 'Email', esc(links.email), '<svg aria-hidden="true" class="w-7 h-7 shrink-0" fill="none" viewBox="0 0 32 32"><rect fill="#FFFBE6" height="18" stroke="#000000" stroke-width="1.5" width="26" x="3" y="7"></rect><path d="M3 8L16 18L29 8" stroke="#000080" stroke-width="2"></path><line stroke="#808080" stroke-width="1.5" x1="3" x2="12" y1="24" y2="15"></line><line stroke="#808080" stroke-width="1.5" x1="29" x2="20" y1="24" y2="15"></line></svg>', `href="mailto:${esc(links.email)}"`, true)}
    ${contactRow('linkedin', 'LinkedIn', 'Connect professionally ↗<span class="sr-only"> (opens in a new tab)</span>', '<svg aria-hidden="true" class="w-7 h-7 shrink-0" fill="none" viewBox="0 0 32 32"><rect fill="#FFFFFF" height="20" stroke="#000000" stroke-width="1.5" width="28" x="2" y="6"></rect><rect fill="#000080" height="4" width="28" x="2" y="6"></rect><rect fill="#008080" height="9" stroke="#000000" stroke-width="1" width="8" x="5" y="13"></rect><circle cx="9" cy="16" fill="#FFFBE6" r="2" stroke="#000000" stroke-width="0.8"></circle><rect fill="#000000" height="1.5" width="11" x="16" y="14"></rect><rect fill="#000000" height="1.5" width="9" x="16" y="18"></rect><rect fill="#000000" height="1.5" width="7" x="16" y="22"></rect></svg>', `href="${esc(links.linkedin)}" ${newTab}`)}
    ${contactRow('github', 'GitHub', 'Code &amp; pipelines ↗<span class="sr-only"> (opens in a new tab)</span>', '<svg aria-hidden="true" class="w-7 h-7 shrink-0" fill="none" viewBox="0 0 32 32"><rect fill="#C0C0C0" height="24" stroke="#000000" stroke-width="1.5" width="26" x="3" y="4"></rect><rect fill="#000080" height="5" width="26" x="3" y="4"></rect><rect fill="#000000" height="13" width="20" x="6" y="12"></rect><path d="M12 15L9 18.5L12 22" stroke="#00FF00" stroke-width="1.5"></path><path d="M20 15L23 18.5L20 22" stroke="#00FF00" stroke-width="1.5"></path><line stroke="#00FF00" stroke-width="1.5" x1="17" x2="15" y1="14.5" y2="22.5"></line></svg>', `href="${esc(links.github)}" ${newTab}`)}
    ${contactRow('resume', 'Resume.pdf', 'Download PDF ↓', '<svg aria-hidden="true" class="w-7 h-7 shrink-0" fill="none" viewBox="0 0 32 32"><rect fill="#FFFFFF" height="26" stroke="#000000" stroke-width="1.5" width="22" x="5" y="3"></rect><path d="M17 3V11H27" fill="#FFC0C0" stroke="#000000" stroke-width="1.5"></path><rect fill="#BA1A1A" height="3" width="14" x="8" y="14"></rect><rect fill="#000000" height="1.5" width="12" x="8" y="19"></rect><rect fill="#000000" height="1.5" width="8" x="8" y="22"></rect></svg>', `href="${esc(links.resume)}" download`)}
  </ul>
</div>
<div class="p-2 flex flex-col gap-2 shrink-0">
  <button type="button" data-chat data-autofocus class="w-full px-4 py-2 bg-[#c0c0c0] font-sans text-[15px] font-bold text-black win-btn flex items-center justify-center gap-2 border-t border-l border-white border-b-2 border-r-2 border-black">
    <span aria-hidden="true" class="material-symbols-outlined text-[20px] text-[#000080]">chat</span><span>Start Chat</span>
  </button>
  <button type="button" data-guestbook class="self-center px-1 flex items-center gap-1 font-sans text-[14px] text-[#000080] hover:bg-[#000080] hover:text-white">
    <span aria-hidden="true" class="material-symbols-outlined text-[16px]">menu_book</span><span class="underline">Sign the Guestbook</span>
  </button>
</div>
${statusBar('4 contacts online', { cls: 'text-right font-bold text-[#006400]', html: '<span data-conn></span>' })}`,
  mount(el) {
    el.querySelector('[data-conn]').textContent = connected ? 'Connected · 56.6 kbps' : 'Working offline';
    el.querySelector('[data-toggle]').addEventListener('click', (e) => {
      const b = e.currentTarget;
      const expanded = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!expanded));
      el.querySelector('#contacts-list').classList.toggle('hidden', expanded);
      el.querySelector('[data-caret]').textContent = expanded ? '▶' : '▼';
    });
    el.querySelector('[data-chat]').addEventListener('click', () => open('chat'));
    el.querySelector('[data-guestbook]').addEventListener('click', () => open('guestbook'));
  }
};

// ---------------- Step 3: chat (the contact form) ----------------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const timestamp = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

async function deliver(payload) {
  if (!formspreeId || formspreeId === 'YOUR_FORMSPREE_ID') {
    console.warn('[Sabrian Messenger] formspreeId in src/data.js is still the placeholder, so the send was simulated.');
    await wait(700);
    return;
  }
  const res = await fetch('https://formspree.io/f/' + encodeURIComponent(formspreeId), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    let reason = 'HTTP ' + res.status;
    try {
      const body = await res.json();
      if (body.errors) reason = body.errors.map((e) => e.message).join(', ');
    } catch { /* keep the HTTP status */ }
    throw new Error(reason);
  }
}

let toastTimer;
function showToast() {
  document.getElementById('toast').classList.remove('hidden');
  const live = document.getElementById('toast-live');
  live.textContent = '';
  setTimeout(() => { live.textContent = 'New message sent!'; }, 50);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => document.getElementById('toast').classList.add('hidden'), 4000);
}

const chat = {
  id: 'chat',
  title: `Chat with ${firstName}`,
  icon: 'chat',
  width: 520,
  menu: ['File', 'Edit', 'View', 'Help'],
  position: besideBuddy,
  render: () => `
<div role="log" aria-live="polite" aria-label="Chat history" data-log class="win-body m-[2px] h-[230px] bg-white win-inset p-3 overflow-y-auto flex flex-col gap-2 font-sans text-[14px] text-black select-text"></div>
<form novalidate class="p-2 flex flex-col gap-2 shrink-0">
  <div role="toolbar" aria-label="Formatting" class="flex items-center gap-1.5">
    <button type="button" aria-label="Bold" aria-pressed="false" data-bold class="px-2 py-0.5 bg-[#c0c0c0] win-btn font-sans text-[14px] font-bold text-black">B</button>
    <button type="button" aria-label="Insert emoticon" data-emoticon class="px-2 py-0.5 bg-[#c0c0c0] win-btn font-sans text-[14px] text-black">🙂</button>
    <button type="button" data-nudge class="px-2 py-0.5 bg-[#c0c0c0] win-btn font-pixel text-[14px] font-bold text-[#ba1a1a]">Nudge!</button>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
    <div class="flex flex-col gap-0.5"><label class="font-sans text-[14px] font-semibold text-black" for="chat-name">Name</label><input id="chat-name" name="name" type="text" autocomplete="name" required class="${input}"/></div>
    <div class="flex flex-col gap-0.5"><label class="font-sans text-[14px] font-semibold text-black" for="chat-email">Email</label><input id="chat-email" name="email" type="email" autocomplete="email" required class="${input}"/></div>
  </div>
  <div class="flex flex-col gap-0.5"><label class="font-sans text-[14px] font-semibold text-black" for="chat-message">Message</label><textarea id="chat-message" name="message" rows="3" required data-autofocus class="${input} resize-none"></textarea></div>
  <div class="flex items-center justify-end gap-2">
    <button type="button" data-clear class="${btn}">[ Clear ]</button>
    <button type="submit" data-send class="${defaultBtn}">[ Send ]</button>
  </div>
</form>
${statusBar({ html: `<span data-chatstatus>${firstName} is online</span>` }, { cls: 'text-right font-bold text-[#006400]', html: '56.6 kbps' })}`,
  mount(el) {
    const q = (s) => el.querySelector(s);
    const log = q('[data-log]');
    const fields = [q('#chat-name'), q('#chat-email'), q('#chat-message')];
    const [nameEl, emailEl, msgEl] = fields;
    const scroll = () => { log.scrollTop = log.scrollHeight; };

    const addMessage = (sender, text, mine) => {
      const row = document.createElement('div');
      row.className = mine ? 'px-2 py-1 bg-[#f4f4f4] border border-[#dfdfdf]' : 'px-1';
      row.innerHTML = `<div><span class="font-bold ${mine ? 'text-[#006060]' : 'text-[#000080]'}"></span><span class="font-mono text-[13px] text-black"></span></div><div class="pl-3 whitespace-pre-wrap break-words"></div>`;
      row.children[0].children[0].textContent = sender;
      row.children[0].children[1].textContent = ` (${timestamp()}):`;
      row.children[1].textContent = text;
      log.appendChild(row);
      scroll();
    };
    const addSystemLine = (text, kind) => {
      const line = document.createElement('div');
      line.className = 'px-1 font-semibold ' + { error: 'text-[#ba1a1a]', ok: 'text-[#006400]', info: 'text-[#000080] italic' }[kind];
      line.textContent = text;
      log.appendChild(line);
      scroll();
    };
    const sabrianSays = async (text) => {
      const typing = document.createElement('div');
      typing.className = 'px-1 italic text-[#000080]';
      typing.setAttribute('aria-hidden', 'true');
      typing.innerHTML = `${firstName} is typing<span class="typing-dots"></span>`;
      log.appendChild(typing);
      q('[data-chatstatus]').textContent = `${firstName} is typing...`;
      scroll();
      await wait(1100);
      typing.remove();
      q('[data-chatstatus]').textContent = `${firstName} is online`;
      addMessage(firstName, text, false);
    };
    (async () => {
      await wait(300);
      await sabrianSays('Hi! Thanks for stopping by 👋');
      await sabrianSays("Leave your name, email, and message, and I'll reply soon.");
    })();

    q('[data-bold]').addEventListener('click', (e) => {
      const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
      e.currentTarget.setAttribute('aria-pressed', String(on));
      msgEl.classList.toggle('font-bold', on);
    });
    q('[data-emoticon]').addEventListener('click', () => {
      msgEl.setRangeText('🙂', msgEl.selectionStart, msgEl.selectionEnd, 'end');
      msgEl.focus();
    });
    q('[data-nudge]').addEventListener('click', () => {
      el.classList.remove('nudge');
      void el.offsetWidth;
      el.classList.add('nudge');
    });
    el.addEventListener('animationend', (e) => { if (e.animationName === 'nudge') el.classList.remove('nudge'); });
    q('[data-clear]').addEventListener('click', () => {
      fields.forEach((f) => { f.value = ''; f.removeAttribute('aria-invalid'); });
      nameEl.focus();
    });

    q('form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const [name, email, message] = fields.map((f) => f.value.trim());
      fields.forEach((f) => f.removeAttribute('aria-invalid'));
      const missing = [[nameEl, 'Name', name], [emailEl, 'Email', email], [msgEl, 'Message', message]].filter(([, , v]) => !v);
      if (missing.length) {
        missing.forEach(([f]) => f.setAttribute('aria-invalid', 'true'));
        addSystemLine(`⚠ System: Please fill in ${missing.map(([, label]) => label).join(', ')}.`, 'error');
        return missing[0][0].focus();
      }
      if (!EMAIL_RE.test(email)) {
        emailEl.setAttribute('aria-invalid', 'true');
        addSystemLine(`⚠ System: "${email}" is not a valid email address.`, 'error');
        return emailEl.focus();
      }

      addMessage('You', message, true);
      const send = q('[data-send]');
      send.disabled = true;
      send.textContent = '[ Sending... ]';
      try {
        await deliver({ name, email, message, _subject: `Portfolio message from ${name}` });
        addSystemLine(`✔ Message delivered. ${firstName} will reply via email.`, 'ok');
        msgEl.value = '';
        showToast();
        blinkTab('chat');
      } catch (err) {
        addSystemLine(`✖ System: Message could not be delivered (${err.message}). Please email ${links.email} directly.`, 'error');
      } finally {
        send.disabled = false;
        send.textContent = '[ Send ]';
      }
    });
  }
};

// ---------------- Guestbook (intentionally empty) ----------------
const guestbook = {
  id: 'guestbook',
  title: 'Guestbook',
  icon: 'menu_book',
  width: 320,
  position: (el) => { const p = besideBuddy(el); return { x: p.x, y: p.y + 60 }; },
  render: () => `
<div class="win-body p-2 flex flex-col gap-2">
  <div class="bg-white win-inset px-3 py-6 flex flex-col items-center gap-2 text-center">
    <span aria-hidden="true" class="material-symbols-outlined text-[32px] text-[#000080]">auto_stories</span>
    <p class="font-sans text-[14px] text-black">No entries yet — be the first to sign!</p>
  </div>
</div>`
};

export default [dialup, buddy, chat, guestbook];
