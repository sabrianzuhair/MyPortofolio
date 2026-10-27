// Desktop wallpapers: pure CSS backgrounds (plus one cat photo), applied to <body>.
export const WALLPAPERS = [
  { id: 'teal', name: '(None) — Classic Teal', css: '#008080', dark: '#0b3b3d' },
  { id: 'clouds', name: 'Clouds', css: 'radial-gradient(ellipse 22% 9% at 20% 30%, #fff 60%, transparent 62%), radial-gradient(ellipse 14% 7% at 28% 26%, #fff 60%, transparent 62%), radial-gradient(ellipse 25% 10% at 72% 55%, #fff 60%, transparent 62%), radial-gradient(ellipse 15% 8% at 64% 50%, #fff 60%, transparent 62%), radial-gradient(ellipse 18% 7% at 45% 82%, #f4f8ff 60%, transparent 62%), linear-gradient(#2f6fd6 0%, #6aa5ea 55%, #b9dcff 100%)' },
  { id: 'night', name: 'Starry Night', css: 'radial-gradient(1.5px 1.5px at 20px 30px, #fff 50%, transparent 51%) 0 0 / 120px 120px, radial-gradient(1px 1px at 80px 70px, #cfe3ff 50%, transparent 51%) 0 0 / 120px 120px, radial-gradient(1px 1px at 50px 100px, #fff 50%, transparent 51%) 0 0 / 90px 130px, radial-gradient(1.5px 1.5px at 10px 60px, #ffe9a8 50%, transparent 51%) 0 0 / 170px 150px, linear-gradient(#000016 0%, #0b1a4a 70%, #1c2f72 100%)' },
  { id: 'sunset', name: 'Sunset', css: 'radial-gradient(circle at 50% 78%, #ffd36b 0 7%, transparent 7.5%), linear-gradient(#2a1a5e 0%, #8a2f7a 40%, #f0644a 70%, #ffb25c 100%)' },
  { id: 'pinstripe', name: 'Pinstripe', css: 'repeating-linear-gradient(90deg, #000060 0 2px, #000080 2px 7px)' },
  { id: 'bricks', name: 'Red Bricks', css: 'linear-gradient(#8a8a8a 2px, transparent 2px) 0 0 / 48px 24px, linear-gradient(90deg, #8a8a8a 2px, transparent 2px) 0 0 / 48px 48px, linear-gradient(90deg, #8a8a8a 2px, transparent 2px) 24px 24px / 48px 48px, #a63a2a' },
  { id: 'checker', name: 'Checkerboard', css: 'conic-gradient(#3a6ea5 25%, #2c5a8a 0 50%, #3a6ea5 0 75%, #2c5a8a 0) 0 0 / 40px 40px' },
  { id: 'matrix', name: 'Green Terminal', css: 'repeating-linear-gradient(0deg, rgba(0,255,70,.07) 0 1px, transparent 1px 4px), radial-gradient(circle at 50% 40%, #0a3a12 0%, #000 75%)' },
  { id: 'cat', name: 'My Cat', css: 'url("/cats/cat3.jpg") center / cover no-repeat, #c8a27a' }
];

const KEY = 'wallpaper';
export const byId = (id) => WALLPAPERS.find((w) => w.id === id) || WALLPAPERS[0];

export const current = () => {
  try { return byId(localStorage.getItem(KEY)).id; } catch (e) { return WALLPAPERS[0].id; }
};

const cssFor = (w) => (document.documentElement.dataset.theme === 'dark' && w.dark) || w.css;
export const previewCss = (id) => cssFor(byId(id));

export function applyWallpaper(id) {
  document.body.style.background = cssFor(byId(id));
  try { localStorage.setItem(KEY, id); } catch (e) { /* storage blocked: only this visit */ }
}

export const refreshWallpaper = () => applyWallpaper(current());

applyWallpaper(current());
