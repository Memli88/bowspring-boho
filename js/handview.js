// نمای دقیق دست تاکو/سید و زنجیره‌ی عضلات تا شانه
const box = document.createElement('div'); box.id = 'hv'; box.hidden = true;
const chip = (x, y, t) => `<text x="${x}" y="${y}" fill="#eef2f8" font-size="10" text-anchor="middle">${t}</text>`;
const limb = (d, w, i) => `<path class="m" style="animation-delay:${i * .35}s" d="${d}" stroke-width="${w}"/>`;
function svg(mode) {
  const seed = mode === 'seed', little = mode === 'L';
  const tips = seed ? [[38, 62], [54, 52], [70, 54], [84, 64]] : [[32, 40], [52, 26], [72, 28], [90, 44]];
  return `<svg viewBox="0 0 320 170" direction="rtl">
  <g fill="none" stroke="#9aa6b8" stroke-width="11" stroke-linecap="round">${tips.map(([x, y], i) => `<path d="M${46 + i * 13} 100Q${x} ${y + (seed ? -18 : 12)} ${x + (seed ? 6 : 0)} ${y + (seed ? 6 : 0)}"/>`).join('')}<path d="M44 128Q14 112 18 88"/></g>
  <path d="M40 98H92Q96 132 82 150H50Q36 130 40 98Z" fill="#566178"/>
  <ellipse class="m f" cx="48" cy="126" rx="9" ry="19" transform="rotate(-28 48 126)" opacity="${little ? .25 : 1}"/><ellipse class="m f" cx="84" cy="126" rx="8" ry="19" transform="rotate(20 84 126)"/>
  ${seed ? '' : `<ellipse cx="66" cy="137" rx="9" ry="7" fill="#161b27"/><path d="M${little ? '66 118' : '22 145'}H${little ? 66 : 56}M110 145H76" stroke="#ffc94d" stroke-width="3"/><path d="M50 139l8 6-8 6M82 139l-8 6 8 6" fill="none" stroke="#ffc94d" stroke-width="3"/>`}
  <g fill="none" stroke="#ff7a50" stroke-linecap="round">${limb('M122 140L190 118', 17, 0)}${limb('M196 112Q222 80 252 76', 11, 1)}${limb('M200 126Q232 108 258 86', 11, 1)}${limb('M254 68Q276 48 296 70', 20, 2)}${limb('M262 90Q270 122 292 140', 13, 3)}${limb('M266 62Q288 36 312 40', 9, 3)}</g>
  ${chip(150, 112, 'ساعد')}${chip(212, 76, 'دوسر')}${chip(236, 124, 'سه‌سر')}${chip(268, 38, 'دلتوئید و کاف')}${chip(282, 160, 'سراتوس و لت')}${chip(300, 24, 'ذوزنقه')}${chip(66, 165, seed ? 'سید: خم نرم' : little ? 'تاکو: سمت انگشت کوچک' : 'تاکو: دو بیخ به هم + گودی')}
  </svg>`;
}
const css = document.createElement('style');
css.textContent = '#hv{position:fixed;left:8px;right:8px;top:calc(env(safe-area-inset-top,0px) + 150px);max-width:440px;margin:auto;background:var(--glass);border:1px solid var(--line);border-radius:16px;padding:6px;z-index:5;pointer-events:none}#hv svg{width:100%;display:block}#hv .m{animation:hvp 3s ease-in-out infinite}#hv .f{fill:#ff7a50}@keyframes hvp{0%,100%{opacity:.35}50%{opacity:1}}@media (prefers-reduced-motion:reduce){#hv .m{animation:none}}';
document.head.appendChild(css); document.body.appendChild(box);
let force = 0, last = '';
export function handView(id) {
  const auto = { tacoR: 'R', tacoL: 'L', seedArms: 'seed', bellyHands: 'seed' }[id];
  const mode = force ? ['R', 'seed'][force - 1] : auto || '';
  if (mode === last) return; last = mode; box.hidden = !mode; if (mode) box.innerHTML = svg(mode);
}
export const cycleHand = () => { force = (force + 1) % 3; };
