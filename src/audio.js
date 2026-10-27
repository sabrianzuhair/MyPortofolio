// One shared <audio> for Now_Playing.exe and the dancing mascot.
export const track = { title: 'coffee_time.mp3', src: '/coffee_time.mp3' };

export const audio = new Audio(track.src);
audio.preload = 'none';
audio.loop = true;
audio.volume = 0.6;

export const isPlaying = () => !audio.paused;
export const play = () => audio.play().catch(() => {});
export const pause = () => audio.pause();
export const stop = () => { audio.pause(); audio.currentTime = 0; };
export const toggle = () => (audio.paused ? play() : pause());

// Notify the UI whenever play state changes, whoever triggered it.
const listeners = new Set();
export const onChange = (fn) => { listeners.add(fn); fn(isPlaying()); };
['play', 'pause', 'ended'].forEach((ev) => audio.addEventListener(ev, () => listeners.forEach((fn) => fn(isPlaying()))));
