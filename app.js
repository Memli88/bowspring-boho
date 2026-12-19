const D = Math.PI / 180;
const L = { th: 50, sh: 48, ft: 19, ua: 32, fa: 30, to: 62 };
const $ = id => document.getElementById(id);
const lp = (a, b, t) => a + (b - a) * t;
const ez = t => t * t * (3 - 2 * t);
const e2 = t => 0.45 * t + 0.55 * ez(t);
const cl = t => Math.max(0, Math.min(1, t));
const dr = a => [Math.cos(a * D), Math.sin(a * D)];
const f1 = n => n.toFixed(1);

// pose: pelvis x,y · torso° · head° · near foot x,y,° · far foot x,y,° · near hand · far hand · elbow sign
const P = {
  E:  [180, 105, -91, -90, 176, 199, 18, 190, 199, 18, 186, 102, 192, 100, 1],
  FD: [172, 104, 100, 105, 176, 199, 18, 190, 199, 18, 190, 203, 198, 203, 1],
  DD: [162, 100, 55, 65, 128, 188, 55, 140, 188, 55, 230, 203, 238, 203, 1],
  CH: [149, 174, -8, -25, 52, 188, 60, 56, 188, 60, 212, 203, 226, 203, 1],
  UD: [161, 178, -35, -60, 64, 200, 172, 62, 200, 172, 214, 203, 226, 203, 1],
  HN: [180, 106, -91, -95, 176, 199, 18, 190, 199, 18, 175, 23, 171, 26, -1],
  W1: [165, 144, -92, -85, 215, 199, 18, 80, 188, 62, 190, 32, 176, 26, 1],
  LL: [140, 150, 12, 30, 215, 199, 18, 50, 188, 62, 190, 203, 200, 203, 1],
  TD: [162, 100, 55, 60, 128, 188, 55, 76, 58, 100, 230, 203, 238, 203, 1],
  KN: [172, 108, 40, 70, 128, 188, 55, 160, 150, 60, 230, 203, 238, 203, 1],
  W2: [156, 136, -90, -88, 215, 199, 18, 80, 199, 18, 216, 76, 96, 76, 1],
  W3: [170, 105, -6, -12, 175, 199, 18, 74, 108, 95, 182, 122, 176, 118, 1],
  HD: [180, 106, -95, -100, 162, 199, 18, 198, 199, 18, 176, 22, 172, 25, -1]
};

const PM = {
  E:  ['foot calf glute core', '120'],
  FD: ['ham glute back calf', '120'],
  DD: ['delt tri lat back ham glute calf core', '120'],
  CH: ['tri delt serr core glute quad', '122'],
  UD: ['back glute serr trap tri delt', '100'],
  HN: ['neck trap serr delt core', '102'],
  W1: ['quad:n glute:n psoas:f calf:f core delt', '120'],
  LL: ['quad:n glute:n psoas:f core delt', '120'],
  TD: ['delt tri lat back ham:n glute glute:f core', '120'],
  KN: ['core psoas:f delt tri ham:n', '122'],
  W2: ['quad:n glute:n glute:f serr trap delt core', '110'],
  W3: ['glute ham:n calf:n foot:n back core', '110'],
  HD: ['neck trap serr core', '122']
};

const LB = {
  E: 'ایستادن زمینی', FD: 'تا شدن رو به جلو', DD: 'سگ رو به پایین',
  CH: 'چاتورنگا', UD: 'سگ رو به بالا', HN: 'سربالشی',
  W1: 'لانژ هلالی', LL: 'لانژ پایین',
  TD: ['سگ سه‌پا · پای چپ بالا', 'سگ سه‌پا · پای راست بالا'],
  KN: ['زانو به سینه · چپ', 'زانو به سینه · راست'],
  W2: 'کماندار', W3: 'هواپیمای بالدار', HD: 'سربالشی دوگانه'
};
const SD = 'W1 LL W2 W3';
const lab = (k, s) => {
  const b = LB[k];
  return Array.isArray(b) ? b[s] : b + (SD.includes(k) ? (s ? ' · چپ' : ' · راست') : '');
};

const FL = 'با نفس حرکت کن: دم برای باز شدن، بازدم برای جمع شدن و فعال‌شدن باندها.';
const S = [
  ['E', 0, 70, 'ایستادن زمینی', 'Earth Pose · Hero Feet', 'کف پا را باز کن: انگشتان پهن و قوس پا بالا. زانو نرم، سه پالس آرام و هالو در لگن.', [4, 6], [0, -2], 'FD', 8],
  ['DD', 0, 85, 'سگ فنری بوهو', 'Bowspring Downward Dog', 'زانوها نرم، پاشنه‌ها سبک، لگن بالا و عقب. با دم طول بده و با بازدم پالس کن.', [4, 6], [-3, -5], 'CH', 8],
  ['UD', 0, 65, 'موج رو به جلو', 'Radiant Up-Spring', 'سینه باز، هالو لگن را معلق نگه می‌دارد و کمر فشرده نمی‌شود.', [4, 6], [2, -3], 'DD FD', 10],
  ['HN', 0, 90, 'قلاب گردن و سربالشی', 'Neck Hook · Headrest', 'آرنج‌ها باز، فضای بین کتف‌ها پر و چانه نرم؛ پشت دنده‌ها را باز کن.', [4, 6], [0, -2], '', 6],
  ['W1', 0, 55, 'لانژ هلالی · راست', 'Warrior 1 · Crescent Spring', 'زانوی جلو روی مچ، پاشنه عقب سبک، بازوها بالا و ۵ پالس کوتاه عمودی.', [3, 4], [0, -4], 'LL CH UD DD TD KN LL:1', 18],
  ['W1', 1, 55, 'لانژ هلالی · چپ', 'Warrior 1 · Crescent Spring', 'سمت دوم، همان ریتم؛ کشش پسواس پای عقب را حس کن.', [3, 4], [0, -4], '', 6],
  ['TD', 0, 45, 'سگ سه‌پا به زانو · راست', '3-Legged Dog to Knee Tuck', 'پای راست بالا، سپس زانو را با بازدم به سمت سینه جمع کن و کتف‌ها را پر نگه دار.', [3, 4], [0, -3], 'KN', 8],
  ['TD', 1, 45, 'سگ سه‌پا به زانو · چپ', '3-Legged Dog to Knee Tuck', 'پای چپ بالا؛ تعادل بین دست‌ها را حفظ کن و گردن آزاد باشد.', [3, 4], [0, -3], 'KN:1', 8],
  ['W2', 1, 50, 'کماندار · چپ', 'Warrior 2 · Archer', 'گام باز، زانوی جلو به بیرون، کشش قطری دست‌ها و نگاه نرم.', [3, 4], [0, -3], 'LL:1 CH UD DD TD:1 KN:1 LL', 18],
  ['W2', 0, 50, 'کماندار · راست', 'Warrior 2 · Archer', 'دست‌ها هم‌سطح شانه؛ گردن و فک کاملاً آزاد.', [3, 4], [0, -3], '', 6],
  ['W3', 0, 45, 'هواپیمای بالدار · راست', 'Warrior 3 · Winged Balance', 'لولا از مفصل ران، زانوی اتکا نرم، پای عقب فعال و هم‌تراز لگن.', [3, 4], [0, -2], 'FD', 8],
  ['W3', 1, 45, 'هواپیمای بالدار · چپ', 'Warrior 3 · Winged Balance', 'تعادل را با تنفس نگه دار؛ اگر لازم شد زانوی اتکا بیشتر خم باشد.', [3, 4], [0, -2], '', 7],
  ['HD', 0, 75, 'سربالشی دوگانه و فرود', 'Double Headrest · Landing', 'اکستنشن کوتاه، بازگشت به ایستادن و تنفس ۳۶۰ درجه برای رهاسازی.', [4, 6], [0, -2], '', 0]
];

const cum = [];
let TOT = 0;
S.forEach(s => { cum.push(TOT); TOT += s[2] + s[9]; });

const MU = {
  glute: ['P', 'K', 0, .42, 17, -5], quad: ['P', 'K', .12, .92, 9.5, 3.5],
  ham: ['P', 'K', .15, .95, 8.5, -3.5], calf: ['K', 'A', .03, .62, 8, -2.5],
  foot: ['A', 'T', 0, 1, 6, 2], core: ['P', 'S', .08, .62, 10, -5],
  psoas: ['P', 'K', 0, .34, 7, 4], back: ['P', 'S', .1, .88, 7, 5],
  lat: ['P', 'S', .35, .92, 9, 4], serr: ['P', 'S', .48, .86, 13, -1],
  trap: ['P', 'S', .72, 1, 9, 4], delt: ['S', 'E', 0, .55, 9.5, 0],
  tri: ['S', 'E', .2, .95, 6.5, -3], neck: ['S', 'H', .25, .9, 5.5, 3]
};
const MN = {
  glute: 'سرینی', quad: 'چهارسر', ham: 'همسترینگ', calf: 'ساق',
  foot: 'قوس پا', core: 'عمقی شکم', psoas: 'پسواس', back: 'ارکتور',
  lat: 'لَت', serr: 'سراتوس', trap: 'ذوزنقه', delt: 'دلتوید',
  tri: 'سه‌سر', neck: 'عمقی گردن'
};
const BD = [['مولا', '#ff5a4d'], ['اودیانا', '#ffc233'], ['جالندهارا', '#5aa9ff']];
const BM = ['', 'ثابت', 'روی بازدم', 'روی دم'];
const LG = [.1, .08, .05, .12, .12, .12, .12, .2, .2, .2, 0, 0, 0, 0];

const sw = (p, f) => {
  const q = p.slice();
  if (f) {
    for (let i = 0; i < 3; i++) { q[4 + i] = p[7 + i]; q[7 + i] = p[4 + i]; }
    for (let i = 0; i < 2; i++) { q[10 + i] = p[12 + i]; q[12 + i] = p[10 + i]; }
  }
  return q;
};
const tok = x => { const [k, s] = x.split(':'); return [k, +s || 0]; };

function wt(k, s) {
  const m = {};
  PM[k][0].split(' ').forEach(t => {
    const [n, d] = t.split(':');
    (d ? [(d === 'f') ^ s ? 1 : 0] : [0, 1]).forEach(i => m[n + i] = 1);
  });
  return [m, PM[k][1]];
}

function pose(i, s) {
  const st = S[i], A = [st[0], st[1]];
  if (s < st[2] || i === S.length - 1) return { p: sw(P[st[0]], st[1]), A, B: A, t: 0, fx: 0 };
  const q = st[8].split(' ').filter(Boolean).map(tok);
  const n = S[i + 1];
  q.push([n[0], n[1]]);
  const u = (s - st[2]) / st[9] * q.length;
  const k = Math.min(q.length - 1, Math.floor(u));
  const t = u - k;
  const a = k ? q[k - 1] : A, b = q[k];
  const pa = sw(P[a[0]], a[1]), pb = sw(P[b[0]], b[1]);
  return { p: pa.map((v, j) => j >= 14 ? pb[j] : lp(v, pb[j], e2(cl((t - LG[j]) / (1 - LG[j]))))), A: a, B: b, t, fx: 1 };
}

function ik(a, b, l1, l2, s) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.1);
  const B = Math.atan2(dy, dx);
  const A = s * Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
  return [[a[0] + l1 * Math.cos(B + A), a[1] + l1 * Math.sin(B + A)], [a[0] + d * Math.cos(B), a[1] + d * Math.sin(B)]];
}

// Slight 3/4 depth offset on far limbs so foot/hand placement is unmistakable
function rig(p, bt, pv) {
  const Pp = [p[0] + pv[0] * bt, p[1] + pv[1] * bt];
  const t = dr(p[2]);
  const S_ = [Pp[0] + L.to * t[0], Pp[1] + L.to * t[1]];
  const h = dr(p[3]);
  const H = [S_[0] + 21 * h[0], S_[1] + 21 * h[1]];
  const N = [S_[0] + 9 * h[0], S_[1] + 9 * h[1]];
  const J = { P: Pp, S: S_, H, N, h, K: [], A: [], T: [], E: [], W: [] };
  for (let k = 0; k < 2; k++) {
    const dxOff = k ? 5.5 : 0;
    const dyOff = k ? -3.5 : 0;
    const [kn, an] = ik(Pp, [p[4 + 3 * k] + dxOff, p[5 + 3 * k] + dyOff], L.th, L.sh, -1);
    const d = dr(p[6 + 3 * k]);
    J.K[k] = kn; J.A[k] = an; J.T[k] = [an[0] + L.ft * d[0], an[1] + L.ft * d[1]];
    const [e, w] = ik(S_, [p[10 + 2 * k] + dxOff * 0.7, p[11 + 2 * k] + dyOff * 0.6], L.ua, L.fa, p[14]);
    J.E[k] = e; J.W[k] = w;
  }
  return J;
}

function cap(a, b, w1, w2, c) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
  const nx = -dy / l, ny = dx / l;
  return `<path d="M${f1(a[0] + nx * w1)},${f1(a[1] + ny * w1)}L${f1(b[0] + nx * w2)},${f1(b[1] + ny * w2)}L${f1(b[0] - nx * w2)},${f1(b[1] - ny * w2)}L${f1(a[0] - nx * w1)},${f1(a[1] - ny * w1)}Z" fill="${c}"/><circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="${w1}" fill="${c}"/><circle cx="${f1(b[0])}" cy="${f1(b[1])}" r="${w2}" fill="${c}"/>`;
}

// Natural skin tones + matte black bikini so glowing muscle overlays pop clearly
const SK = ['#efc09c', '#ba8a6c'];
const BK = '#101218';

const limb = (J, k) => {
  const c = k ? 1 : 0;
  return cap(J.P, J.K[k], 9, 6.2, SK[c]) + cap(J.K[k], J.A[k], 6.2, 4.4, SK[c]) + cap(J.A[k], J.T[k], 4.6, 3, SK[c]);
};
const arm = (J, k) => {
  const c = k ? 1 : 0;
  return cap(J.S, J.E[k], 4.4, 3.6, SK[c]) + cap(J.E[k], J.W[k], 3.6, 3, SK[c]) + `<circle cx="${f1(J.W[k][0])}" cy="${f1(J.W[k][1])}" r="3.4" fill="${SK[c]}"/>`;
};

function sp(J, n, k) {
  const [A, B, t0, t1, w, o] = MU[n];
  const g = x => 'PSHN'.includes(x) ? J[x] : J[x][k];
  const a = g(A), b = g(B), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
  const nx = dy / l, ny = -dx / l;
  let u = '', v = '';
  for (let i = 0; i <= 8; i++) {
    const t = lp(t0, t1, i / 8), h = w / 2 * Math.pow(Math.sin(Math.PI * i / 8), 0.7) + 0.4;
    const cx = a[0] + dx * t + nx * o, cy = a[1] + dy * t + ny * o;
    u += (i ? 'L' : 'M') + f1(cx + nx * h) + ',' + f1(cy + ny * h);
    v = `L${f1(cx - nx * h)},${f1(cy - ny * h)}` + v;
  }
  return u + v + 'Z';
}

const AC = (bt, m) => m === 1 ? 0.85 : m === 2 ? 0.15 + 0.85 * (1 - bt) : m === 3 ? 0.15 + 0.85 * bt : 0;

function draw(J, bt, W, B) {
  const hd = J.h, F = [-hd[1], hd[0]], P_ = J.P, S_ = J.S, m = 1 + 0.055 * bt;
  const H1 = [P_[0] + 0.18 * (S_[0] - P_[0]), P_[1] + 0.18 * (S_[1] - P_[1])];
  const Wp = [P_[0] + 0.34 * (S_[0] - P_[0]), P_[1] + 0.34 * (S_[1] - P_[1])];
  const C1 = [P_[0] + 0.62 * (S_[0] - P_[0]), P_[1] + 0.62 * (S_[1] - P_[1])];
  const C2 = [P_[0] + 0.80 * (S_[0] - P_[0]), P_[1] + 0.80 * (S_[1] - P_[1])];
  const Hc = J.H, p0 = [Hc[0] - F[0] * 8, Hc[1] - F[1] * 8];

  let o = arm(J, 1) + limb(J, 1) +
    cap(P_, H1, 13.5, 11.2, BK) +
    cap(H1, C1, 10.5, 10.2 * m, SK[0]) +
    cap(C1, C2, 11.4 * m, 11.8 * m, BK) +
    cap(C2, S_, 11.2 * m, 7, SK[0]) +
    cap(S_, Hc, 4, 3.6, SK[0]) +
    `<path d="M${f1(p0[0])},${f1(p0[1])}Q${f1(p0[0] - F[0] * 10)},${f1(p0[1] + 2)} ${f1(p0[0] - F[0] * 6)},${f1(p0[1] + 19)}" stroke="#1c120f" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    `<circle cx="${f1(Hc[0] - F[0] * 2)}" cy="${f1(Hc[1] - F[1] * 2)}" r="10.2" fill="#1c120f"/>` +
    `<circle cx="${f1(Hc[0] + F[0] * 1.3)}" cy="${f1(Hc[1] + F[1] * 1.3)}" r="8.8" fill="${SK[0]}"/>` +
    limb(J, 0) + arm(J, 0);

  if (mOn) {
    let g1 = '', g2 = '';
    for (const n in MU) {
      const lim = !('PSHN'.includes(MU[n][0]) && 'PSHN'.includes(MU[n][1]));
      const br = (n === 'core' || n === 'psoas') ? 0.85 + 0.15 * (1 - bt) : 0.85 + 0.15 * bt;
      for (let k = 0; k < (lim ? 2 : 1); k++) {
        const a = Math.min(1, Math.max(0.05, (W[n + k] || 0) * br) * (k ? 0.72 : 1));
        const d = sp(J, n, k);
        if (a > 0.3) g1 += `<path d="${d}" opacity="${f1(a * 0.82)}"/>`;
        g2 += `<path d="${d}" fill-opacity="${f1(0.06 + 0.52 * a)}" stroke-opacity="${f1(0.1 + 0.82 * a)}"/>`;
      }
    }
    o += `<g filter="url(#gl)" fill="#ff3d6a">${g1}</g><g fill="#ff6b8a" stroke="#ffe0e8" stroke-width=".65">${g2}</g>`;
  }

  if (bOn) {
    [[P_[0] - (S_[0] - P_[0]) * 0.08, P_[1] - (S_[1] - P_[1]) * 0.08], Wp, J.N].forEach((q, i) => {
      const a = B[i]; if (a < 0.05) return;
      const r = 4 + 7 * a;
      o += `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="${f1(r + 3)}" fill="${BD[i][1]}" opacity="${f1(a * 0.85)}" filter="url(#gl)"/><circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="${f1(r * 0.45)}" fill="#fff" opacity="${f1(0.45 + a * 0.5)}"/>`;
    });
  }
  return o;
}

let T = 0, run = 0, done = 0, idx = -1, last = 0, ac = 0, wl = 0, snd = 1, mOn = 1, bOn = 1, lsec = -1, lsig = '';

function view(i, o) {
  const st = S[i], k = o.fx ? o.B : [st[0], st[1]];
  $('tt').textContent = o.fx ? '↪ ' + lab(k[0], k[1]) : st[3];
  $('en').textContent = o.fx ? 'جریان به: ' + S[i + 1][3] : st[4];
  $('cue').textContent = o.fx ? FL : st[5];
  $('cnt').textContent = (i + 1) + ' / ' + S.length;
  const seen = {}, d = PM[k[0]];
  let h = '';
  d[0].split(' ').forEach(t => {
    const n = t.split(':')[0];
    if (!seen[n]) { seen[n] = 1; h += `<span class="c m">${MN[n]}</span>`; }
  });
  [0, 1, 2].forEach(j => {
    if (+d[1][j]) h += `<span class="c b"><i style="background:${BD[j][1]}"></i>${BD[j][0]} · ${BM[+d[1][j]]}</span>`;
  });
  $('chips').innerHTML = h;
}

const mmss = t => {
  t = Math.max(0, Math.ceil(t));
  return String(t / 60 | 0).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
};

function chime() {
  try {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = 528;
    o.connect(g); g.connect(ac.destination);
    g.gain.setValueAtTime(0.14, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.8);
    o.start(); o.stop(ac.currentTime + 0.8);
  } catch (e) {}
}

async function wlk(on) {
  try {
    if (on && navigator.wakeLock) wl = await navigator.wakeLock.request('screen');
    else if (wl) { wl.release(); wl = 0; }
  } catch (e) {}
}

function ppb() { $('pp').textContent = run ? '⏸' : (T > 0 && !done ? 'ادامه' : 'شروع'); }

function frame(n) {
  const dt = Math.min(0.1, (n - last) / 1000);
  last = n;
  if (run) {
    T += dt;
    if (T >= TOT) { T = TOT - 0.01; run = 0; done = 1; wlk(0); ppb(); if (snd) chime(); }
  }
  let i = 0;
  while (i < S.length - 1 && T >= cum[i + 1]) i++;
  if (i !== idx) { idx = i; if (run && snd && T > 0) chime(); }

  const st = S[i], s = T - cum[i], o = pose(i, s), tt = e2(o.t);
  const [ma, ba] = wt(o.A[0], o.A[1]), [mb, bb] = wt(o.B[0], o.B[1]);
  const bi = st[6][0], bo = st[6][1], q = s % (bi + bo), inh = q < bi;
  const bt = T === 0 ? 0 : (inh ? ez(q / bi) : 1 - ez((q - bi) / bo));
  const pf = cl(1 - (s - st[2]) / 1.2), p = o.p;
  p[0] += Math.sin(T * 0.9) * 0.7;
  p[2] += Math.sin(T * 0.7) * 0.5;
  p[3] += Math.sin(T * 0.8 + 1) * 1.1;

  const sg = o.fx ? i + o.B.join() : i + 'h';
  if (sg !== lsig) { lsig = sg; view(i, o); }

  const W = {};
  for (const k in ma) W[k] = 1;
  for (const k in mb) W[k] = 1;
  for (const k in W) W[k] = lp(ma[k] || 0, mb[k] || 0, tt);
  const B = [0, 1, 2].map(j => lp(AC(bt, +ba[j]), AC(bt, +bb[j]), tt));

  $('fig').innerHTML = draw(rig(p, bt * pf, st[7]), bt, W, B);
  $('bc').style.transform = `scale(${f1(0.5 + 0.55 * bt)})`;

  const sec = Math.floor(T * 2);
  if (sec !== lsec) {
    lsec = sec;
    $('bw').textContent = T === 0 ? 'آماده' : done ? 'تمام 🌿' : (inh ? 'دم ' : 'بازدم ') + Math.ceil(inh ? bi - q : bi + bo - q);
    $('rem').textContent = mmss(TOT - T);
    $('fill').style.width = (T / TOT * 100) + '%';
  }
  requestAnimationFrame(frame);
}

function go(i) {
  done = 0;
  T = cum[Math.max(0, Math.min(S.length - 1, i))] + 0.01;
  ppb();
}

function renderList() {
  $('pose-list').innerHTML = S.map((s, i) =>
    `<button class="pose-item ${i === idx ? 'act' : ''}" onclick="go(${i});$('drawer').classList.add('hidden')"><span>${i + 1}. ${s[3]}</span><span>${s[2]}s</span></button>`
  ).join('');
}

$('pp').onclick = () => {
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {}
  if (done) { T = 0; done = 0; idx = -1; }
  run = !run; wlk(run); ppb();
};
$('pv').onclick = () => go(T - cum[idx] > 3 ? idx : idx - 1);
$('nx').onclick = () => go(idx + 1);
$('ls').onclick = () => { renderList(); $('drawer').classList.remove('hidden'); };
$('cl').onclick = $('drawer-bg').onclick = () => $('drawer').classList.add('hidden');

const tg = (id, fn) => $(id).onclick = () => {
  const b = $(id); b.classList.toggle('on'); fn(b.classList.contains('on'));
};
tg('mt', v => mOn = v);
tg('bt', v => bOn = v);
tg('sd', v => snd = v);

document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && run) wlk(1); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
requestAnimationFrame(frame);
