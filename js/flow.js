// برنامه‌ی پیشرفته: فلوی ویدیو + واریور ۱–۳ + پیجن + دست تاکو/سید
import { RAW, SP } from './poses.js';
import { POSES, SEQ, SECTIONS, DIGDRAG } from './content.js';
import { Q } from './math.js';
import { SHAPES } from './hand.js';

const air = (s, dir, palm, pole) => ({ g: 0, dir: [s * dir[0], dir[1], dir[2]], ext: .99, pole: pole || [s * .3, 0, -1], palm: palm || [-s, 0, 0], wr: 0 });
const both = (dir, palm, pole) => ({ RH: air(-1, dir, palm, pole), LH: air(1, dir, palm, pole) });
const hero = { lum: -14, thor: -10, neck: -5, head: -6 };
const lunge = RAW.risingBow;
RAW.warrior1 = { ...lunge, ...both([.18, .95, .2]) };
RAW.warrior2 = { pel: [0, .62, 0], q: Q.eul(90, 0, 0), sp: SP({ ...hero, ny: -40, hy: -40 }),
  RH: air(1, [0, 0, 1], [0, -1, 0], [0, -1, 0]), LH: air(1, [0, 0, -1], [0, -1, 0], [0, -1, 0]),
  RF: { p: [-.04, 0, .56], pole: [0, 0, 1] }, LF: { p: [.04, 0, -.58], o: [75, 0, 0], pole: [.8, 0, -.3] } };
RAW.warrior3 = { pel: [0, .8, 0], q: Q.eul(0, 82, 0), sp: SP({ ...hero, neck: -10 }), ...both([.15, .1, 1]),
  RF: { p: [-.08, 0, 0], pole: [0, 0, 1] }, LF: { g: 0, dir: [.06, 0, -1], ext: .97, pole: [0, -1, 0], pf: 30 } };
RAW.pigeon = { pel: [0, .2, 0], q: Q.eul(0, 8, 0), sp: SP(hero),
  RH: { p: [-.26, 0, .14], pole: [-.4, 0, -1] }, LH: { p: [.26, 0, .14], pole: [.4, 0, -1] },
  RF: { p: [.14, 0, .24], o: [80, 20, 0], pole: [-1, 0, .7] }, LF: { p: [.10, 0, -.82], o: [0, 80, 0], pole: [0, -1, .1] } };
RAW.pigeonFold = { ...RAW.pigeon, q: Q.eul(0, 58, 0), RH: { p: [-.18, 0, .56], pole: [-1, .3, 0] }, LH: { p: [.18, 0, .56], pole: [1, .3, 0] } };
RAW.sideKneel = { ...RAW.ecstasyArms, sp: SP({ ...hero, lr: 14, tr: 16 }) };
RAW.standSide = { ...RAW.sideKneel, pel: [0, .84, 0], RF: { p: [-.14, 0, 0], pole: [-.3, 0, 1] } };
RAW.bellyHands = { ...RAW.globeHands };

const two = (t) => ({ R: t, L: t });
const M = (a, o) => ({ erec: a, mult: a * .8, tva: a * .8, gmax: a * .8, ham: a * .7, quad: a * .7, serr: a * .8, delt: a * .6, fore: a * .6, foot: a * .7, ...o });
const armM = { fore: .9, bic: .7, tri: .7, delt: .75, serr: .85, trap: .6, cuff: .8, lat: .55, pec: .45 };
const add = (id, fa, en, sec, hold, cues, hand, foot, mus, back = 'hero') => {
  POSES[id] = { fa, en, sec, hold, back, breath: [4, 1, 4], cues, hand: two(hand), foot: two(foot), mus, band: [.6, .5, .2, .4] };
};
// یک مرحله با ظاهر یک پوز موجود
const like = (id, base, ...rest) => { RAW[id] = RAW[base]; add(id, ...rest); };

Object.assign(SECTIONS, { hands: 'دست تاکو و سید', v1: '۱: مت و پرش', v2: '۲: ایستاده و واریورها', v3: '۳: سمت مقابل', hip: 'پیجن', v4: '۴: هسته، پل، ریکاوری' });
const kn = 'دوزانو', st = 'ایستاده، زانوها نرم و رو به بیرون', su = 'خوابیده';

like('tacoR', 'serviceArms', 'تاکو فعال: دست اول', 'Active Taco (01:40–02:02)', 'hands', 40,
  ['بدون کمک دست دیگر، بیخ شست و بیخ انگشت کوچک را به سمت هم فشرده کنید؛ انگشتان رها.', 'قاعده‌ی مچ یک گودی کنترل‌شده بسازد، نه تخت و فشرده.', 'با حفظ انقباض پایه، شست و انگشت کوچک را کمی تکان دهید.'], 'تاکو: گودی قاعده‌ی کف دست، انگشتان نرم', kn, armM);
like('tacoL', 'serviceArms', 'تاکو فعال: دست مقابل', 'Active Taco, other hand', 'hands', 40,
  ['تأکید: نزدیک شدن بیخ انگشت کوچک به کف دست؛ شست نرم.', 'تون را تا ساعد، بازو و شانه دنبال کنید.'], 'تاکو از سمت انگشت کوچک، شست نرم', kn, armM);
like('seedArms', 'levelOne', 'دست سید با بازوی بلند', 'Seed Hands', 'hands', 30,
  ['انگشتان خم نرم؛ نه باز و کشیده، نه مشت.', 'تون یکنواخت در ساعد، دوسر، سه‌سر؛ کتف پهن و بالا.'], 'سید: خم نرم و تون یکنواخت', kn, armM);
add('bellyHands', 'دست روی شکم: فشار و رها', 'Squeeze & Relax', 'hands', 40,
  ['هر دو دست روی شکم؛ متناوب ۳ ثانیه فشار، ۳ ثانیه رها.', 'تون از کف دست به همه‌طرف ساعد، جلو و پشت بازو تا شانه پخش شود.'], 'روی شکم، فشار و رها متناوب', kn, armM);

const V = [ // id, base, زمان ویدیو, نام, بخش, ثانیه, دست, پا, راهنما
  ['s01', 'catWave', '00:00', 'پلانک/گربه فعال', 'v1', 60, 'دست گنبدی، زمین را جلو هل دهید', 'زانو نرم یا شناور', 'سر جلو، لگن عقب؛ نبض کشش طولی.'],
  ['s02', 'hopNarrow', '01:34', 'پرش سبک', 'v1', 26, 'گنبدی چسبنده', 'فرود نرم روی سینه‌ی پا', 'پرش کوتاه و بی‌ضربه.'],
  ['s03', 'sideKneel', '02:00', 'خم جانبی روی مت', 'v1', 40, 'پشت سر، مقاومت متقابل', kn, 'دو سمت را نبض بزنید؛ دنده‌ی زیرین بالا.'],
  ['s04', 'crouchingCat', '03:02', 'Panther Prep', 'v1', 50, 'گنبدی محکم', 'پاشنه ایزومتریک به سمت باسن', 'شنای نیمه‌عمق آهسته، سپس نشستن روی پاشنه.'],
  ['s05', 'ecstasyArms', '04:21', 'اکستنشن نشسته', 'v1', 40, 'وجد، سپس ضربه‌ی نرم سرانگشت', 'زانو به بیرون', 'نبض عمودی با حفظ قوس.'],
  ['s06', 'hopWide', '05:22', 'تپ و پرش به جلوی مت', 'v1', 60, 'یک دست تکیه، دیگری سرانگشت', 'زانو حدود ۹۰ درجه', 'پرش‌های کوتاه پیاپی.'],
  ['s07', 'standSide', '07:03', 'خم جانبی ایستاده', 'v2', 40, 'وجد؛ سپس مقاومت دست با ران مقابل', st, 'نبض جانبی.'],
  ['s08', 'twistedCatLunge', '08:41', 'Globe و پیچش دنده‌ای', 'v2', 35, 'کروی نزدیک ناف، آرنج جلو', 'گام کوتاه عقب', 'چرخش از دنده، نه کمر.'],
  ['s09', 'springStep', '10:00', 'کرل و اسکوات مچ ضربدری', 'v2', 40, 'بال افقی، سپس زانو و مچ', 'پاشنه به باسن، سپس کراس', 'نبض کرل و نشست.'],
  ['s10', 'standSide', '10:57', 'Phoenix Kickstand', 'v2', 35, 'وجد با حمایت گردن', 'کراس کامل پا', 'کشش طولی شکم.'],
  ['s11', 'sideBow', '12:03', 'Open Leg و Side Coil', 'v2', 60, 'ساعد روی ران، دست دیگر وجد', 'زانوی تکیه خم، درگ پای عقب', 'آرام باز و بسته کنید؛ کمر گرد نشود.'],
  ['s12', 'wideStance', '14:20', 'Back-Step Side Stretch', 'v2', 40, 'وجد', 'پای عقب پشت پای جلو', 'سینه کمی رو به بالا.'],
  ['s13', 'infinityBalance', '17:00', 'Falcon / Figure-4', 'v2', 60, 'ساعد/دست تکیه، هل زمین', 'مچ پا روی ران مقابل', 'تعادل؛ پای تکیه در صورت نیاز روی زمین.'],
  ['s18', 'gluteBridge', '34:30', 'شکم: تاچ پاشنه', 'v4', 75, 'مشت نرم رو به سقف', 'زانو ۹۰، پاشنه‌ها نوبتی پایین', 'طول شکم حفظ شود.'],
  ['s19', 'twistRest', '37:00', 'پیچش شکمی', 'v4', 65, 'خلاف جهت زانو، فعال', 'پای بالایی کشیده', 'کنترل‌شده، دو سمت.'],
  ['s20', 'gluteBridge', '39:10', 'پل موجی Chin-up Bar', 'v4', 60, 'آرنج به سقف، سرانگشت کنار گوش', 'کف پا روی زمین', 'شکم بالا، لگن موجی.'],
  ['s21', 'twistRest', '41:10', 'Figure-4 و پیچش خوابیده', 'v4', 140, 'گرفتن ساق یا ران', 'زانوی بالایی دور از بدن', 'هر سمت حدود ۷۰ ثانیه.'],
  ['s22', 'gluteBridge', '46:05', 'Freedom Pose', 'v4', 45, 'گرفتن زانوها', su, 'تاب ملایم و رهاسازی.'],
];
for (const [id, base, t, fa, sec, hold, h, f, cue] of V) like(id, base, fa, 'Video ' + t, sec, hold, [cue, 'انگشتان قفل نشوند، آرنج عقب نرود، فک و گردن رها.'], h, f, M(.7));

add('warrior1', 'واریور ۱ بواسپرینگ', 'Bowspring Warrior I', 'v2', 40, ['پاشنه‌ی عقب بالا، پنجه‌ها دیگ–درگ.', 'لگن آنتاک، دنده بالا؛ بازوها از کتف بلند.'], 'بالا، سید', 'لانج؛ زانوی عقب نرم', M(.85, armM));
add('warrior2', 'واریور ۲ بواسپرینگ', 'Bowspring Warrior II', 'v2', 40, ['زانوی جلو روی انگشتان؛ دو پا زمین را به سمت هم بکشند.', 'کمر صاف یا تاک نشود؛ نگاه روی دست جلو.'], 'افقی، کف پایین، تاکوی فعال', 'ایستادن باز، پای عقب چرخیده', M(.8, { gmed: .9, add: .7, delt: .85, fore: .8 }));
add('warrior3', 'واریور ۳ بواسپرینگ', 'Bowspring Warrior III', 'v2', 30, ['پای تکیه نرم؛ پای عقب فعال و هم‌سطح لگن.', 'قوس کمر و قلب تابان؛ سخت بود دست‌ها روی بلوک.'], 'جلو، سید', 'تعادل روی یک پا', M(.95, { gmed: .9, delt: .7 }));
add('pigeon', 'پیجن بواسپرینگ', 'Bowspring Pigeon', 'hip', 50, ['ساق جلو فقط تا زاویه‌ی بی‌درد؛ زیر لگن حمایت بگذارید.', 'ساق و پنجه‌ی عقب فعال؛ لگن آنتاک و سینه بالا.'], 'گنبدی کنار لگن', 'جلو: ساق مورب؛ عقب: کشیده', M(.6, { gmed: .8, gmax: .8 }));
add('pigeonFold', 'پیجن خم به جلو', 'Pigeon Fold', 'hip', 50, ['ستون بلند به جلو؛ دست‌ها زمین را به سمت لگن بکشند (ایزومتریک).', 'درد زانو یعنی خروج.'], 'گنبدی جلو، درگ ملایم', 'همان پیجن', M(.55, { lat: .7, gmax: .8 }));
DIGDRAG.push('warrior1', 'warrior2');

const tail = SEQ.filter((s) => s.id === 'savasana');
let classic = false; try { classic = localStorage.getItem('prog') === 'classic'; } catch (e) { }
if (!classic) {
  const out = []; const go = (ids, side) => ids.split(' ').forEach((id) => out.push({ id, side }));
  go('wristPrep'); go('tacoR', 'R'); go('tacoL', 'L'); go('seedArms bellyHands s01 s02 s03 s04 s05 s06');
  for (const d of ['R', 'L']) go('s07 s08 s09 s10 crouchingCat lowBowLunge warrior1 warrior2 sideBow s11 s12 warrior3 s13 hopWide', d);
  go('crouchingCat'); go('sidePlankBow crouchingCat', 'R'); go('sidePlankBow crouchingCat', 'L');
  go('pigeon pigeonFold', 'R'); go('pigeon pigeonFold', 'L');
  go('s18'); go('s19 ', 'R'); go('s19', 'L'); go('s20 s21 s22 bellyHands');
  SEQ.splice(0, SEQ.length, ...out.filter((s) => POSES[s.id]), ...tail);
}
