/* اختبر معلوماتك 3 — مغامرة المعرفة الحديثة + المسابقة الثقافية (عالم حي ثنائي الأبعاد بأبواب ومفاتيح وكنوز) */
(() => {
'use strict';

const ART_DATA = window.__Q3Art || {};
const BANK = window.__Q3Questions || [];
const SFX = window.__Q3Audio || {
  muted: false, toggle: () => false, tap(){}, hop(){}, land(){}, coin(){}, tick(){},
  correct(){}, wrong(){}, keyFly(){}, unlock(){}, chest(){}, win(){}, lifeline(){}
};

const STORE_KEY = 'tyk-v3-save';
const DEFAULT_SAVE = {
  hero: 'tariq',
  name: 'المستكشف',
  coins: 120,
  stages: {}, // { stageId: { stars: 1..3, acc: 0..100, bestScore: 0 } }
  bestSolo: 0,
  bestSoloAcc: 0,
  duelsPlayed: 0,
  dailyDone: '', // YYYY-MM-DD
  dailyStreak: 0,
  totalCorrect: 0,
  totalAnswered: 0
};

let save = loadSave();
function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    return { ...DEFAULT_SAVE, ...raw, stages: { ...(raw.stages || {}) } };
  } catch {
    return { ...DEFAULT_SAVE, stages: {} };
  }
}
function persist() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(save)); } catch {}
}

const WORLDS = [
  {
    id: 0, key: 'world-forest', theme: 'forest',
    name: 'غابة الحكمة', sub: 'شجرة المعرفة والطبيعة والتراث',
    icon: '🌲', badgeBg: 'linear-gradient(135deg,#27ae60,#147a3f)',
    accent: '#2ecc71', accentDark: '#166534', glow: 'rgba(74,222,128,0.45)',
    unlockStars: 0,
    cats: ['عامة', 'علوم', 'السعودية', 'لغة'],
    stages: [
      { id: 1, name: 'بوابة الجذور', diff: [1, 1], boss: false },
      { id: 2, name: 'جسر الأوراق', diff: [1, 2], boss: false },
      { id: 3, name: 'مخبأ الكنوز', diff: [1, 2], boss: false },
      { id: 4, name: 'عرش الغابة', diff: [2, 2], boss: true }
    ]
  },
  {
    id: 1, key: 'world-gears', theme: 'gears',
    name: 'قلعة التروس الذهبية', sub: 'الميكانيكا والعلوم والتقنية والفضاء',
    icon: '⚙️', badgeBg: 'linear-gradient(135deg,#f59e0b,#b45309)',
    accent: '#f59e0b', accentDark: '#92400e', glow: 'rgba(251,191,36,0.48)',
    unlockStars: 6,
    cats: ['علوم', 'تقنية', 'فضاء', 'رياضة'],
    stages: [
      { id: 5, name: 'ساحة التروس', diff: [1, 2], boss: false },
      { id: 6, name: 'المصعد النحاسي', diff: [1, 2], boss: false },
      { id: 7, name: 'جسر البندول', diff: [2, 2], boss: false },
      { id: 8, name: 'قلب القلعة', diff: [2, 3], boss: true }
    ]
  },
  {
    id: 2, key: 'world-frost', theme: 'frost',
    name: 'قمم الجليد البلوري', sub: 'الجغرافيا والتاريخ وعجائب العالم',
    icon: '❄️', badgeBg: 'linear-gradient(135deg,#0ea5e9,#0369a1)',
    accent: '#38bdf8', accentDark: '#075985', glow: 'rgba(56,189,248,0.48)',
    unlockStars: 14,
    cats: ['جغرافيا', 'تاريخ', 'السعودية', 'عامة'],
    stages: [
      { id: 9, name: 'ممر الثلوج', diff: [1, 2], boss: false },
      { id: 10, name: 'كهف البلورات', diff: [2, 2], boss: false },
      { id: 11, name: 'جسر الصقيع', diff: [2, 3], boss: false },
      { id: 12, name: 'قمة الجليد', diff: [2, 3], boss: true }
    ]
  },
  {
    id: 3, key: 'world-palace', theme: 'palace',
    name: 'قصر النجوم والكنوز', sub: 'الإسلاميات والحضارة والتحدي الشامل',
    icon: '✨', badgeBg: 'linear-gradient(135deg,#8b5cf6,#4c1d95)',
    accent: '#c084fc', accentDark: '#5b21b6', glow: 'rgba(192,132,252,0.5)',
    unlockStars: 22,
    cats: ['إسلاميات', 'تاريخ', 'لغة', 'السعودية', 'فضاء', 'علوم'],
    stages: [
      { id: 13, name: 'شرفة الفوانيس', diff: [2, 2], boss: false },
      { id: 14, name: 'قبة الفلك', diff: [2, 3], boss: false },
      { id: 15, name: 'رواق الأسرار', diff: [2, 3], boss: false },
      { id: 16, name: 'تاج المعرفة', diff: [2, 3], boss: true }
    ]
  }
];

const ALL_STAGES = WORLDS.flatMap(w => w.stages.map(s => ({ ...s, world: w })));
const MAX_STARS = ALL_STAGES.length * 3; // 48

const CAT_META = {
  'السعودية': { icon: '🌴', color: '#16a34a', bg: '#dcfce7' },
  'إسلاميات': { icon: '🕌', color: '#0d9488', bg: '#ccfbf1' },
  'تاريخ': { icon: '🏛️', color: '#b45309', bg: '#fef3c7' },
  'جغرافيا': { icon: '🌍', color: '#0284c7', bg: '#e0f2fe' },
  'علوم': { icon: '🔬', color: '#7c3aed', bg: '#ede9fe' },
  'فضاء': { icon: '🪐', color: '#4f46e5', bg: '#e0e7ff' },
  'تقنية': { icon: '💻', color: '#2563eb', bg: '#dbeafe' },
  'لغة': { icon: '📜', color: '#c2410c', bg: '#ffedd5' },
  'رياضة': { icon: '⚽', color: '#dc2626', bg: '#fee2e2' },
  'عامة': { icon: '💡', color: '#d97706', bg: '#fef9c3' }
};

const HEROES = {
  tariq: { id: 'tariq', name: 'طارق', title: 'مستكشف الكنوز', img: 'explorer-tariq' },
  layla: { id: 'layla', name: 'ليلى', title: 'باحثة المخطوطات', img: 'explorer-layla' }
};

// تحميل الصور مسبقًا للكانفاس
const IMGS = {};
Object.keys(ART_DATA).forEach(k => {
  const im = new Image();
  im.src = ART_DATA[k];
  IMGS[k] = im;
});

// أدوات مساعدة
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutBack = t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const easeInOut = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

function shuffle(arr, rng = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function seededRng(seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6D2B79F5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function totalStars() {
  return Object.values(save.stages).reduce((acc, s) => acc + (s.stars || 0), 0);
}

function isWorldUnlocked(world) {
  if (world.id === 0) return true;
  if (totalStars() >= world.unlockStars) return true;
  // يفتح أيضًا إذا أنهى الزعيم في العالم السابق
  const prevLastId = WORLDS[world.id - 1].stages[3].id;
  return !!(save.stages[prevLastId] && save.stages[prevLastId].stars > 0);
}

function isStageUnlocked(stage) {
  if (!isWorldUnlocked(stage.world)) return false;
  if (stage.id === 1) return true;
  // أول مرحلة في عالم مفتوح تكون مفتوحة تلقائيًا
  if (stage.world.stages[0].id === stage.id) return true;
  const prev = save.stages[stage.id - 1];
  return !!(prev && prev.stars > 0);
}

function ratingLabel(acc) {
  if (acc >= 100) return { text: 'مثالي!', cls: 'perfect' };
  if (acc >= 85) return { text: 'رائع!', cls: 'awesome' };
  if (acc >= 65) return { text: 'ممتاز', cls: 'great' };
  return { text: 'جيد', cls: 'good' };
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

// ==================== الأنماط العصرية الزاهية (مستوحاة من Furball Rush و Ball V) ====================
const styleEl = document.createElement('style');
styleEl.textContent = `
#q3-app{
  position:fixed;inset:0;z-index:2100;direction:rtl;
  font-family:Cairo,Tahoma,Arial,sans-serif;color:#1e293b;
  background:#15364a;overflow:hidden;user-select:none;-webkit-user-select:none;
  -webkit-tap-highlight-color:transparent;
}
#q3-app[hidden]{display:none!important}
#q3-app *{box-sizing:border-box}

/* أزرار الألعاب المجسمة اللامعة */
.q3-btn{
  position:relative;display:inline-flex;align-items:center;justify-content:center;gap:7px;
  border:2px solid rgba(255,255,255,0.45);border-radius:18px;
  padding:10px 16px;min-height:46px;cursor:pointer;
  font:800 15px/1.2 Cairo,Arial,sans-serif;color:#fff;
  text-shadow:0 2px 2px rgba(0,0,0,0.32);
  box-shadow:0 5px 0 rgba(0,0,0,0.28),0 8px 18px rgba(0,0,0,0.22),inset 0 2px 0 rgba(255,255,255,0.45);
  transition:transform .12s cubic-bezier(.34,1.56,.64,1),box-shadow .12s,filter .12s;
  touch-action:manipulation;overflow:hidden;
}
.q3-btn::before{
  content:"";position:absolute;left:8%;right:8%;top:3px;height:42%;
  border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,0.42),rgba(255,255,255,0));
  pointer-events:none;
}
.q3-btn:active:not(:disabled){
  transform:translateY(4px) scale(0.98);
  box-shadow:0 1px 0 rgba(0,0,0,0.28),0 3px 8px rgba(0,0,0,0.2),inset 0 2px 0 rgba(255,255,255,0.35);
}
.q3-btn:disabled{opacity:.48;cursor:default;filter:grayscale(.4)}
.q3-btn-blue{background:linear-gradient(180deg,#38bdf8 0%,#2563eb 100%);border-color:#bae6fd;box-shadow:0 5px 0 #1e3a8a,0 8px 18px rgba(37,99,235,0.35),inset 0 2px 0 rgba(255,255,255,0.5)}
.q3-btn-green{background:linear-gradient(180deg,#4ade80 0%,#16a34a 100%);border-color:#bbf7d0;box-shadow:0 5px 0 #14532d,0 8px 18px rgba(22,163,74,0.35),inset 0 2px 0 rgba(255,255,255,0.5)}
.q3-btn-gold{background:linear-gradient(180deg,#fde047 0%,#f59e0b 100%);color:#451a03;text-shadow:0 1px 0 rgba(255,255,255,0.55);border-color:#fef9c3;box-shadow:0 5px 0 #b45309,0 8px 18px rgba(245,158,11,0.38),inset 0 2px 0 rgba(255,255,255,0.65)}
.q3-btn-pink{background:linear-gradient(180deg,#fb7185 0%,#e11d48 100%);border-color:#fecdd3;box-shadow:0 5px 0 #881337,0 8px 18px rgba(225,29,72,0.35),inset 0 2px 0 rgba(255,255,255,0.5)}
.q3-btn-purple{background:linear-gradient(180deg,#a78bfa 0%,#7c3aed 100%);border-color:#ddd6fe;box-shadow:0 5px 0 #4c1d95,0 8px 18px rgba(124,58,237,0.35),inset 0 2px 0 rgba(255,255,255,0.5)}
.q3-btn-wood{background:linear-gradient(180deg,#b47238 0%,#7c471f 100%);border-color:#fde68a;box-shadow:0 5px 0 #451a03,0 8px 16px rgba(0,0,0,0.32),inset 0 2px 0 rgba(255,255,255,0.35)}
.q3-btn-sm{min-height:38px;padding:6px 11px;font-size:13px;border-radius:14px;white-space:nowrap;flex-shrink:0}
.q3-btn-icon{width:42px;height:42px;min-height:42px;padding:0;border-radius:14px;font-size:18px;flex-shrink:0}

/* ==================== خريطة العوالم (Furball Rush Style) ==================== */
.q3-map-shell{
  position:absolute;inset:0;display:flex;flex-direction:column;
  background:linear-gradient(180deg,#1e3a5f 0%,#0f2942 100%);
}
.q3-hud-top{
  position:relative;z-index:20;flex:none;
  display:flex;align-items:center;justify-content:space-between;gap:6px;
  padding:calc(env(safe-area-inset-top,0px) + 10px) max(10px,env(safe-area-inset-right,0px)) 10px max(10px,env(safe-area-inset-left,0px));
  background:linear-gradient(180deg,rgba(12,35,54,0.92),rgba(12,35,54,0.72));
  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
  border-bottom:2px solid rgba(255,230,150,0.28);
  box-shadow:0 6px 20px rgba(0,0,0,0.25);
}
.q3-progress-pill{
  display:flex;align-items:center;gap:6px;flex-shrink:0;
  background:linear-gradient(180deg,#ec4899 0%,#be185d 100%);
  border:2.5px solid #fbcfe8;border-radius:999px;
  padding:3px 10px 3px 5px;color:#fff;white-space:nowrap;
  box-shadow:0 4px 0 #831843,0 6px 14px rgba(190,24,93,0.4),inset 0 2px 0 rgba(255,255,255,0.4);
}
.q3-progress-text{display:flex;flex-direction:column;line-height:1.1;text-align:right}
.q3-progress-text small{font-size:9.5px;font-weight:700;color:#fef08a;letter-spacing:.2px}
.q3-progress-text b{font-size:13px;font-weight:800;text-shadow:0 1px 2px rgba(0,0,0,0.35);white-space:nowrap}
.q3-ring{width:32px;height:32px;position:relative;display:grid;place-items:center;flex-shrink:0}
.q3-ring svg{transform:rotate(-90deg);width:32px;height:32px}
.q3-ring span{position:absolute;font-size:9.5px;font-weight:800;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,0.5)}

.q3-hud-right,.q3-hud-left{display:flex;align-items:center;gap:6px;flex-shrink:0}
.q3-coin-pill{
  display:inline-flex;align-items:center;gap:4px;white-space:nowrap;flex-shrink:0;
  background:linear-gradient(180deg,#fef08a,#f59e0b);color:#451a03;
  border:2px solid #fffbeb;border-radius:999px;padding:5px 10px;
  font:800 13px/1 Cairo,Arial;box-shadow:0 3px 0 #b45309,inset 0 2px 0 rgba(255,255,255,0.6);
}
.q3-avatar-btn{
  width:40px;height:40px;border-radius:50%;padding:2px;cursor:pointer;flex-shrink:0;
  background:linear-gradient(135deg,#fde047,#10b981);border:2px solid #fff;
  box-shadow:0 3px 0 rgba(0,0,0,0.35);overflow:hidden;display:grid;place-items:center;
}
.q3-avatar-btn img{width:100%;height:100%;object-fit:cover;object-position:top center;border-radius:50%;background:#0f3a4a}

.q3-map-scroll{
  flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;
  scroll-behavior:smooth;position:relative;
  padding-bottom:calc(env(safe-area-inset-bottom,0px) + 28px);
}
.q3-map-inner{max-width:560px;margin:0 auto;position:relative}

/* شريط المسابقة الثقافية والتحدي اليومي */
.q3-mode-strip{
  display:grid;grid-template-columns:1.25fr 1fr;gap:10px;
  padding:12px 14px 10px;position:relative;z-index:5;
}
.q3-mode-card{
  position:relative;display:flex;align-items:center;gap:10px;text-align:right;
  padding:11px 13px;border-radius:20px;border:2.5px solid rgba(255,255,255,0.55);
  cursor:pointer;color:#fff;font-family:inherit;overflow:hidden;
  box-shadow:0 5px 0 rgba(0,0,0,0.28),0 8px 18px rgba(0,0,0,0.22),inset 0 2px 0 rgba(255,255,255,0.45);
  transition:transform .12s;
}
.q3-mode-card:active{transform:translateY(3px) scale(0.98)}
.q3-mode-comp{background:linear-gradient(135deg,#f59e0b 0%,#d97706 55%,#b45309 100%);border-color:#fef08a}
.q3-mode-daily{background:linear-gradient(135deg,#8b5cf6 0%,#6d28d9 60%,#4c1d95 100%);border-color:#ddd6fe}
.q3-mode-ico{
  width:42px;height:42px;border-radius:14px;flex:none;
  display:grid;place-items:center;font-size:22px;
  background:rgba(255,255,255,0.22);border:1.5px solid rgba(255,255,255,0.38);
  box-shadow:inset 0 2px 4px rgba(255,255,255,0.3);
}
.q3-mode-card strong{display:block;font-size:14px;font-weight:800;line-height:1.2;text-shadow:0 1px 2px rgba(0,0,0,0.3)}
.q3-mode-card small{display:block;font-size:11px;font-weight:700;opacity:.92;margin-top:2px}
.q3-done-tag{
  position:absolute;top:6px;left:8px;background:#22c55e;color:#fff;
  font-size:10px;font-weight:800;padding:2px 7px;border-radius:999px;border:1.5px solid #dcfce7;
}

/* بطاقة كل عالم على الخريطة العمودية الحية */
.q3-world-zone{
  position:relative;margin:10px 12px 18px;border-radius:28px;overflow:hidden;
  border:3px solid rgba(255,255,255,0.35);
  box-shadow:0 12px 30px rgba(0,0,0,0.38);
  background-size:cover;background-position:center;
}
.q3-world-shade{
  position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(7,20,34,0.45) 0%,rgba(7,20,34,0.12) 28%,rgba(7,20,34,0.18) 72%,rgba(7,20,34,0.58) 100%);
}
.q3-world-head{
  position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:14px 16px 10px;
}
.q3-world-title{
  display:inline-flex;align-items:center;gap:9px;
  padding:7px 14px;border-radius:18px;color:#fff;
  border:2px solid rgba(255,255,255,0.55);
  box-shadow:0 4px 0 rgba(0,0,0,0.28),inset 0 2px 0 rgba(255,255,255,0.4);
}
.q3-world-title .w-ico{font-size:22px;line-height:1}
.q3-world-title h2{margin:0;font-size:17px;font-weight:800;line-height:1.2;text-shadow:0 2px 2px rgba(0,0,0,0.35)}
.q3-world-title p{margin:1px 0 0;font-size:11px;font-weight:700;opacity:.92}
.q3-world-stars{
  background:rgba(15,23,42,0.75);border:2px solid #fde047;color:#fef08a;
  padding:5px 11px;border-radius:999px;font:800 12.5px/1 Cairo,Arial;
  white-space:nowrap;flex-shrink:0;
  backdrop-filter:blur(4px);box-shadow:0 3px 8px rgba(0,0,0,0.25);
}

/* شبكة اللوحات الخشبية للمراحل (Furball Rush Style) */
.q3-path-grid{
  position:relative;z-index:3;
  display:grid;grid-template-columns:repeat(2,1fr);gap:14px 12px;
  padding:8px 14px 20px;
}
.q3-plaque{
  position:relative;display:flex;flex-direction:column;align-items:center;
  padding:16px 10px 11px;border-radius:20px;cursor:pointer;
  background:linear-gradient(180deg,#c58143 0%,#9b5c26 52%,#7a4318 100%);
  border:3px solid #fde68a;
  box-shadow:0 6px 0 #451a03,0 10px 20px rgba(0,0,0,0.36),inset 0 3px 0 rgba(255,244,214,0.45);
  color:#fff;font-family:inherit;transition:transform .14s cubic-bezier(.34,1.56,.64,1);
  touch-action:manipulation;
}
.q3-plaque::after{
  content:"";position:absolute;inset:5px;border-radius:14px;
  border:1.5px dashed rgba(254,243,199,0.28);pointer-events:none;
}
.q3-plaque:active:not(:disabled){transform:translateY(4px) scale(0.97)}
.q3-plaque.theme-gears{background:linear-gradient(180deg,#d99430 0%,#a86614 55%,#78440a 100%);border-color:#fef08a;box-shadow:0 6px 0 #451a03,0 10px 20px rgba(0,0,0,0.36),inset 0 3px 0 rgba(255,250,210,0.5)}
.q3-plaque.theme-frost{background:linear-gradient(180deg,#38bdf8 0%,#0284c7 55%,#0369a1 100%);border-color:#e0f2fe;box-shadow:0 6px 0 #0c4a6e,0 10px 20px rgba(0,0,0,0.35),inset 0 3px 0 rgba(255,255,255,0.6)}
.q3-plaque.theme-palace{background:linear-gradient(180deg,#8b5cf6 0%,#6d28d9 55%,#4c1d95 100%);border-color:#fde047;box-shadow:0 6px 0 #2e1065,0 10px 20px rgba(0,0,0,0.4),inset 0 3px 0 rgba(255,255,255,0.45)}
.q3-plaque.locked{
  background:linear-gradient(180deg,#64748b 0%,#475569 100%);border-color:#cbd5e1;
  box-shadow:0 5px 0 #1e293b,0 6px 14px rgba(0,0,0,0.3);opacity:.86;cursor:default;
}
.q3-plaque.current{
  animation:q3Pulse 1.7s ease-in-out infinite;
  border-color:#fff;
  box-shadow:0 6px 0 #451a03,0 0 0 4px rgba(253,224,71,0.75),0 12px 26px rgba(0,0,0,0.42);
}
@keyframes q3Pulse{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}

.q3-leaf-num{
  position:absolute;top:-11px;right:-7px;
  min-width:34px;height:34px;padding:0 6px;
  border-radius:16px 4px 16px 16px;
  background:linear-gradient(135deg,#4ade80,#15803d);
  border:2.5px solid #dcfce7;color:#fff;
  font:900 16px/30px Cairo,Arial;text-align:center;
  box-shadow:0 3px 0 #14532d,0 4px 10px rgba(0,0,0,0.3);
  text-shadow:0 1px 2px rgba(0,0,0,0.4);
}
.q3-plaque.theme-gears .q3-leaf-num{background:linear-gradient(135deg,#fde047,#d97706);border-color:#fef9c3;color:#451a03;text-shadow:none}
.q3-plaque.theme-frost .q3-leaf-num{background:linear-gradient(135deg,#e0f2fe,#0ea5e9);border-color:#fff;color:#0c4a6e;text-shadow:none}
.q3-plaque.theme-palace .q3-leaf-num{background:linear-gradient(135deg,#fde047,#a855f7);border-color:#fef9c3}
.q3-plaque.locked .q3-leaf-num{background:#475569;border-color:#94a3b8;color:#e2e8f0}

.q3-ribbon{
  position:absolute;top:-10px;left:10px;
  padding:2px 10px;border-radius:999px;font:800 11px/1.4 Cairo,Arial;
  border:2px solid #fff;box-shadow:0 3px 6px rgba(0,0,0,0.28);
}
.q3-ribbon.perfect{background:linear-gradient(180deg,#facc15,#ea580c);color:#fff}
.q3-ribbon.awesome{background:linear-gradient(180deg,#4ade80,#16a34a);color:#fff}
.q3-ribbon.great{background:linear-gradient(180deg,#38bdf8,#0284c7);color:#fff}
.q3-ribbon.good{background:linear-gradient(180deg,#a78bfa,#7c3aed);color:#fff}
.q3-ribbon.go{background:linear-gradient(180deg,#fde047,#f59e0b);color:#451a03}
.q3-ribbon.boss{background:linear-gradient(180deg,#fb7185,#be123c);color:#fff}

.q3-plaque-name{font-size:14px;font-weight:800;margin-top:4px;text-shadow:0 2px 2px rgba(0,0,0,0.45);text-align:center}
.q3-plaque-acc{font-size:12px;font-weight:800;color:#fef08a;margin-top:2px;text-shadow:0 1px 2px rgba(0,0,0,0.4)}
.q3-plaque-stars{display:flex;gap:3px;margin-top:5px;font-size:19px;line-height:1}
.q3-star-on{color:#fde047;filter:drop-shadow(0 2px 2px rgba(0,0,0,0.45))}
.q3-star-off{color:rgba(15,23,42,0.42)}

.q3-hero-tag{
  position:absolute;bottom:-8px;left:-6px;width:36px;height:36px;
  border-radius:50%;border:2.5px solid #fde047;background:#0f3a4a;overflow:hidden;
  box-shadow:0 4px 10px rgba(0,0,0,0.4);
}
.q3-hero-tag img{width:100%;height:100%;object-fit:cover;object-position:top center}

/* بوابة القفل بين العوالم المقفلة (مثل المرحلة 10 في Furball Rush) */
.q3-world-lockbar{
  position:relative;z-index:4;margin:2px 14px 16px;padding:12px 16px;
  border-radius:18px;background:linear-gradient(180deg,#7c471f,#4c2910);
  border:3px solid #cbd5e1;color:#fff;
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  box-shadow:0 5px 0 #1e293b,inset 0 2px 0 rgba(255,255,255,0.28);
}
.q3-world-lockbar b{font-size:14px;color:#fef08a}
.q3-world-lockbar span{font-size:12px;color:#e2e8f0}

/* تزيينات حية خفيفة على خريطة العوالم */
.q3-gear-spin{position:absolute;top:8px;left:8px;font-size:44px;opacity:.22;animation:q3Spin 14s linear infinite;pointer-events:none;z-index:1}
@keyframes q3Spin{to{transform:rotate(360deg)}}

/* ==================== شاشة المرحلة التفاعلية (Canvas 2D حي) ==================== */
.q3-stage-shell{position:absolute;inset:0;display:flex;flex-direction:column;background:#0b1f2e;overflow:hidden}
.q3-canvas-wrap{position:relative;flex:1;overflow:hidden}
#q3-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:manipulation}

.q3-stage-hud{
  position:absolute;top:0;left:0;right:0;z-index:10;
  display:flex;align-items:center;justify-content:space-between;gap:5px;
  padding:calc(env(safe-area-inset-top,0px) + 10px) max(10px,env(safe-area-inset-right,0px)) 10px max(10px,env(safe-area-inset-left,0px));
  background:linear-gradient(180deg,rgba(7,22,36,0.84),rgba(7,22,36,0));
  pointer-events:none;
}
.q3-stage-hud > *{pointer-events:auto}
.q3-stage-pill{
  display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:999px;
  background:rgba(15,23,42,0.78);border:2px solid rgba(255,255,255,0.35);
  color:#fff;font:800 12.5px/1.1 Cairo,Arial;backdrop-filter:blur(6px);
  box-shadow:0 4px 12px rgba(0,0,0,0.3);white-space:nowrap;flex-shrink:0;
}
.q3-hearts{display:inline-flex;flex-wrap:nowrap;gap:1px;font-size:14px;line-height:1;white-space:nowrap}
.q3-streak-badge{
  background:linear-gradient(180deg,#fb923c,#ea580c);border:2px solid #fed7aa;
  color:#fff;padding:4px 10px;border-radius:999px;font:800 12px/1 Cairo,Arial;
  box-shadow:0 3px 0 #9a3412;animation:q3Pop .3s ease;
}
@keyframes q3Pop{0%{transform:scale(.6)}70%{transform:scale(1.15)}100%{transform:scale(1)}}

.q3-stage-dots{
  position:absolute;top:calc(env(safe-area-inset-top,0px) + 60px);left:50%;transform:translateX(-50%);
  z-index:10;display:flex;align-items:center;gap:8px;
  background:rgba(15,23,42,0.72);border:1.5px solid rgba(255,255,255,0.28);
  padding:5px 12px;border-radius:999px;backdrop-filter:blur(6px);
}
.q3-sdot{
  width:26px;height:26px;border-radius:50%;display:grid;place-items:center;
  font-size:13px;background:rgba(255,255,255,0.14);border:2px solid rgba(255,255,255,0.25);
  transition:all .25s;
}
.q3-sdot.done{background:#22c55e;border-color:#bbf7d0;box-shadow:0 0 10px rgba(34,197,94,0.6)}
.q3-sdot.active{background:#f59e0b;border-color:#fef08a;transform:scale(1.18);box-shadow:0 0 12px rgba(250,204,21,0.7)}

.q3-stage-bottom{
  position:absolute;left:0;right:0;bottom:0;z-index:10;
  padding:12px max(16px,env(safe-area-inset-right,0px)) calc(env(safe-area-inset-bottom,0px) + 14px) max(16px,env(safe-area-inset-left,0px));
  background:linear-gradient(0deg,rgba(7,22,36,0.88) 0%,rgba(7,22,36,0) 100%);
  display:flex;flex-direction:column;align-items:center;gap:8px;
  pointer-events:none;
}
.q3-stage-bottom > *{pointer-events:auto}
.q3-cta-main{
  width:min(360px,100%);min-height:54px;font-size:17px;border-radius:22px;
  animation:q3Float 2.1s ease-in-out infinite;
}
@keyframes q3Float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
.q3-stage-tip{
  color:#fef9c3;font-size:12px;font-weight:700;text-shadow:0 2px 4px rgba(0,0,0,0.8);
  background:rgba(15,23,42,0.62);padding:4px 12px;border-radius:999px;
}

/* ==================== نافذة السؤال المشرقة عالية التباين ==================== */
.q3-overlay{
  position:fixed;inset:0;z-index:30;
  display:flex;align-items:center;justify-content:center;
  padding:calc(env(safe-area-inset-top,0px) + 12px) 14px calc(env(safe-area-inset-bottom,0px) + 14px);
  background:rgba(6,18,32,0.72);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);
  animation:q3FadeIn .22s ease;overflow-y:auto;
}
@keyframes q3FadeIn{from{opacity:0}to{opacity:1}}

.q3-card{
  width:min(500px,100%);max-height:100%;overflow-y:auto;
  background:linear-gradient(180deg,#fffef7 0%,#fef7e4 100%);
  border:3.5px solid #f59e0b;border-radius:28px;color:#1e293b;
  box-shadow:0 18px 45px rgba(0,0,0,0.48),0 0 0 5px rgba(254,240,138,0.28);
  padding:16px 16px 18px;animation:q3SlideUp .26s cubic-bezier(.34,1.56,.64,1);
}
@keyframes q3SlideUp{from{transform:translateY(28px) scale(.95);opacity:0}to{transform:translateY(0) scale(1);opacity:1}}

.q3-qhead{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.q3-cat-chip{
  display:inline-flex;align-items:center;gap:5px;padding:4px 11px;border-radius:999px;
  font:800 12px/1.2 Cairo,Arial;border:1.5px solid currentColor;
}
.q3-key-chip{
  display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;
  background:#fef3c7;color:#92400e;border:1.5px solid #f59e0b;font:800 12px/1.2 Cairo,Arial;
}
.q3-timer-wrap{
  height:10px;border-radius:999px;background:#e2e8f0;overflow:hidden;
  margin-bottom:12px;border:1px solid #cbd5e1;position:relative;
}
.q3-timer-fill{
  height:100%;width:100%;border-radius:999px;
  background:linear-gradient(90deg,#22c55e,#eab308);
  transition:width .2s linear,background .3s;
}
.q3-timer-fill.low{background:linear-gradient(90deg,#ef4444,#f97316)}
.q3-timer-fill.frozen{background:linear-gradient(90deg,#38bdf8,#0284c7)}

.q3-qtext{
  margin:0 0 14px;font-size:clamp(18px,4.6vw,22px);font-weight:800;
  line-height:1.5;color:#0f172a;text-align:right;
}

.q3-lifelines{
  display:flex;align-items:center;gap:7px;margin-bottom:12px;flex-wrap:wrap;
}
.q3-ll-btn{
  flex:1;min-width:92px;display:inline-flex;align-items:center;justify-content:center;gap:5px;
  padding:7px 8px;border-radius:14px;border:2px solid #cbd5e1;background:#fff;
  color:#334155;font:800 12px/1.1 Cairo,Arial;cursor:pointer;
  box-shadow:0 3px 0 #cbd5e1;transition:transform .1s;
}
.q3-ll-btn:active:not(:disabled){transform:translateY(2px)}
.q3-ll-btn:disabled{opacity:.42;cursor:default}
.q3-ll-btn .cost{font-size:10px;color:#b45309;background:#fef3c7;padding:1px 5px;border-radius:999px}

.q3-hint-box{
  margin:0 0 12px;padding:9px 12px;border-radius:14px;
  background:#eff6ff;border:2px solid #93c5fd;color:#1e40af;
  font-size:13px;font-weight:700;line-height:1.5;animation:q3FadeIn .2s ease;
}

.q3-opts{display:flex;flex-direction:column;gap:9px}
.q3-opts.tf-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.q3-opt{
  position:relative;display:flex;align-items:center;gap:11px;width:100%;
  padding:12px 14px;border-radius:18px;text-align:right;cursor:pointer;
  background:#fff;color:#0f172a;border:2.5px solid #cbd5e1;
  font:800 15px/1.35 Cairo,Arial;
  box-shadow:0 4px 0 #cbd5e1;transition:all .14s;touch-action:manipulation;
}
.q3-opt:active:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 #cbd5e1}
.q3-opt:disabled{cursor:default}
.q3-opt .opt-badge{
  width:30px;height:30px;border-radius:11px;flex:none;
  display:grid;place-items:center;font:800 14px/1 Cairo,Arial;
  background:#f1f5f9;color:#475569;border:1.5px solid #cbd5e1;
}
.q3-opt.tf-true{background:linear-gradient(180deg,#f0fdf4,#dcfce7);border-color:#4ade80;box-shadow:0 4px 0 #16a34a;justify-content:center;font-size:18px;padding:16px}
.q3-opt.tf-false{background:linear-gradient(180deg,#fff1f2,#ffe4e6);border-color:#fb7185;box-shadow:0 4px 0 #e11d48;justify-content:center;font-size:18px;padding:16px}
.q3-opt.eliminated{opacity:.24;pointer-events:none;text-decoration:line-through;transform:scale(.97)}
.q3-opt.ok{background:linear-gradient(180deg,#4ade80,#22c55e)!important;color:#fff!important;border-color:#15803d!important;box-shadow:0 4px 0 #14532d!important}
.q3-opt.ok .opt-badge{background:rgba(255,255,255,0.28);color:#fff;border-color:#fff}
.q3-opt.bad{background:linear-gradient(180deg,#fb7185,#e11d48)!important;color:#fff!important;border-color:#9f1239!important;box-shadow:0 4px 0 #881337!important;animation:q3Shake .32s ease}
.q3-opt.bad .opt-badge{background:rgba(255,255,255,0.25);color:#fff;border-color:#fff}
@keyframes q3Shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}55%{transform:translateX(7px)}80%{transform:translateX(-4px)}}

.q3-exp{
  margin-top:12px;padding:11px 13px;border-radius:16px;
  font-size:13.5px;font-weight:700;line-height:1.55;animation:q3FadeIn .2s ease;
}
.q3-exp.good{background:#dcfce7;border:2px solid #4ade80;color:#14532d}
.q3-exp.bad{background:#fee2e2;border:2px solid #fca5a5;color:#7f1d1d}
.q3-exp strong{display:block;font-size:15px;margin-bottom:3px}

/* شاشات النتيجة والمسابقة الثقافية والملف الشخصي */
.q3-panel-scroll{
  position:absolute;inset:0;overflow-y:auto;-webkit-overflow-scrolling:touch;
  background:radial-gradient(ellipse at 50% 0%,#1d4ed8 0%,#0f294a 48%,#09192e 100%);
  color:#fff;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px calc(env(safe-area-inset-bottom,0px) + 26px);
}
.q3-panel-inner{max-width:540px;margin:0 auto}
.q3-glass-box{
  background:rgba(255,255,255,0.1);border:2px solid rgba(255,255,255,0.22);
  border-radius:24px;padding:16px;margin-top:12px;backdrop-filter:blur(8px);
  box-shadow:0 10px 28px rgba(0,0,0,0.28);
}
.q3-chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}
.q3-chip{
  padding:7px 12px;border-radius:14px;border:2px solid rgba(255,255,255,0.25);
  background:rgba(15,23,42,0.45);color:#e2e8f0;font:700 13px/1.2 Cairo,Arial;cursor:pointer;
}
.q3-chip.active{
  background:linear-gradient(180deg,#fde047,#f59e0b);color:#451a03;
  border-color:#fef9c3;box-shadow:0 3px 0 #b45309;
}
.q3-input{
  width:100%;padding:10px 13px;border-radius:14px;border:2px solid rgba(255,255,255,0.3);
  background:rgba(15,23,42,0.55);color:#fff;font:700 15px Cairo,Arial;outline:none;
}
.q3-input:focus{border-color:#fde047}

.q3-hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
.q3-hero-pick{
  display:flex;flex-direction:column;align-items:center;padding:12px;border-radius:22px;
  border:3px solid rgba(255,255,255,0.25);background:rgba(255,255,255,0.08);
  color:#fff;cursor:pointer;font-family:inherit;transition:all .15s;
}
.q3-hero-pick.active{
  border-color:#fde047;background:linear-gradient(180deg,rgba(250,204,21,0.28),rgba(16,185,129,0.22));
  box-shadow:0 0 0 3px rgba(253,224,71,0.35);
}
.q3-hero-pick img{height:128px;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,0.4))}
.q3-hero-pick strong{font-size:17px;margin-top:6px}
.q3-hero-pick small{font-size:12px;color:#fde68a}

.q3-big-stars{display:flex;justify-content:center;gap:10px;font-size:48px;margin:10px 0}
.q3-big-stars span{display:inline-block;animation:q3StarPop .45s cubic-bezier(.34,1.56,.64,1) both}
@keyframes q3StarPop{0%{transform:scale(0) rotate(-35deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}

.q3-duel-bar{
  display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;
  margin-bottom:12px;
}
.q3-duel-p{
  display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:18px;
  background:rgba(255,255,255,0.12);border:2px solid rgba(255,255,255,0.2);transition:all .2s;
}
.q3-duel-p.turn{background:linear-gradient(135deg,#f59e0b,#d97706);border-color:#fef08a;transform:scale(1.03);box-shadow:0 6px 18px rgba(245,158,11,0.38)}
.q3-duel-p img{width:38px;height:38px;border-radius:50%;object-fit:cover;object-position:top;background:#0f3a4a;border:2px solid #fff}
.q3-duel-p strong{display:block;font-size:13px;line-height:1.1}
.q3-duel-p b{font-size:17px;color:#fef08a}
`;
document.head.appendChild(styleEl);

const root = document.createElement('section');
root.id = 'q3-app';
root.lang = 'ar';
root.hidden = true;
document.body.appendChild(root);

let isOpen = false;
let view = 'map';
let rafId = 0;
let timerInterval = 0;
let stageState = null;
let contestState = null;

function stopLoop() {
  if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  if (timerInterval) { clearInterval(timerInterval); timerInterval = 0; }
}

function goHome() {
  SFX.tap();
  stopLoop();
  isOpen = false;
  root.hidden = true;
  if (window.__appHome) window.__appHome.show();
}

// ==================== 1. خريطة العوالم (Furball Rush Style) ====================
function renderMap() {
  stopLoop();
  view = 'map';
  const stars = totalStars();
  const pct = Math.round((stars / MAX_STARS) * 100);
  const circ = 2 * Math.PI * 13;
  const dash = circ * (1 - pct / 100);
  const hero = HEROES[save.hero] || HEROES.tariq;
  const dailyCompleted = save.dailyDone === todayKey();

  // إيجاد المرحلة الحالية التالية
  let nextStageId = 1;
  for (const st of ALL_STAGES) {
    if (isStageUnlocked(st) && !(save.stages[st.id] && save.stages[st.id].stars > 0)) {
      nextStageId = st.id;
      break;
    }
    if (isStageUnlocked(st)) nextStageId = st.id;
  }

  let worldsHtml = '';
  WORLDS.forEach(w => {
    const unlocked = isWorldUnlocked(w);
    const wStars = w.stages.reduce((a, s) => a + ((save.stages[s.id] && save.stages[s.id].stars) || 0), 0);
    const deco = w.theme === 'gears'
      ? '<div class="q3-gear-spin">⚙️</div>'
      : w.theme === 'frost'
      ? '<div class="q3-gear-spin" style="animation-duration:22s">❄️</div>'
      : w.theme === 'palace'
      ? '<div class="q3-gear-spin" style="animation-duration:20s">✨</div>'
      : '';

    let plaquesHtml = '';
    w.stages.forEach(st => {
      const fullSt = { ...st, world: w };
      const stUnlocked = isStageUnlocked(fullSt);
      const rec = save.stages[st.id];
      const isCur = st.id === nextStageId && stUnlocked;
      const rating = rec ? ratingLabel(rec.acc) : null;
      const ribbon = !stUnlocked
        ? ''
        : rating
        ? `<span class="q3-ribbon ${rating.cls}">${rating.text}</span>`
        : st.boss
        ? `<span class="q3-ribbon boss">👑 زعيم</span>`
        : isCur
        ? `<span class="q3-ribbon go">العب الآن!</span>`
        : '';

      const starsRow = stUnlocked
        ? [1, 2, 3].map(n => `<span class="${rec && rec.stars >= n ? 'q3-star-on' : 'q3-star-off'}">★</span>`).join('')
        : `<span style="font-size:20px;margin-top:2px">🔒</span>`;

      plaquesHtml += `
        <button class="q3-plaque theme-${w.theme} ${stUnlocked ? '' : 'locked'} ${isCur ? 'current' : ''}"
                data-stage="${st.id}" ${stUnlocked ? '' : 'disabled'}>
          <span class="q3-leaf-num">${st.id}</span>
          ${ribbon}
          <div class="q3-plaque-name">${esc(st.name)}</div>
          <div class="q3-plaque-acc">${rec ? rec.acc + '%' : stUnlocked ? (st.boss ? 'تحدي التاج' : 'جاهز') : 'مقفلة'}</div>
          <div class="q3-plaque-stars">${starsRow}</div>
          ${isCur ? `<span class="q3-hero-tag"><img alt="" src="${ART_DATA[hero.img] || ''}"></span>` : ''}
        </button>`;
    });

    const lockBar = unlocked ? '' : `
      <div class="q3-world-lockbar">
        <div>
          <b>🔒 عالم مقفل — افتحه بالنجوم!</b>
          <div><span>أكمل العالم السابق أو اجمع ${w.unlockStars} نجمة (لديك الآن ⭐ ${stars})</span></div>
        </div>
        <div style="font-size:26px">⛓️</div>
      </div>`;

    worldsHtml += `
      <div class="q3-world-zone" style="background-image:url(${ART_DATA[w.key] || ''})">
        <div class="q3-world-shade"></div>
        ${deco}
        <div class="q3-world-head">
          <div class="q3-world-title" style="background:${w.badgeBg}">
            <span class="w-ico">${w.icon}</span>
            <div>
              <h2>${esc(w.name)}</h2>
              <p>${esc(w.sub)}</p>
            </div>
          </div>
          <div class="q3-world-stars">⭐ ${wStars} / 12</div>
        </div>
        ${lockBar}
        <div class="q3-path-grid">${plaquesHtml}</div>
      </div>`;
  });

  root.innerHTML = `
    <div class="q3-map-shell">
      <header class="q3-hud-top">
        <div class="q3-hud-right">
          <button class="q3-btn q3-btn-blue q3-btn-sm" id="q3-back-home">◀ الرئيسية</button>
          <div class="q3-progress-pill" title="تقدمك الكلي">
            <div class="q3-progress-text">
              <small>التقدم</small>
              <b>⭐ ${stars}/${MAX_STARS}</b>
            </div>
            <div class="q3-ring">
              <svg viewBox="0 0 34 34">
                <circle cx="17" cy="17" r="13" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="4"/>
                <circle cx="17" cy="17" r="13" fill="none" stroke="#4ade80" stroke-width="4" stroke-linecap="round"
                        stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dash.toFixed(1)}"/>
              </svg>
              <span>${pct}%</span>
            </div>
          </div>
        </div>
        <div class="q3-hud-left">
          <div class="q3-coin-pill">🪙 <span id="q3-coins-val">${save.coins}</span></div>
          <button class="q3-avatar-btn" id="q3-profile-btn" title="الشخصية والإحصاءات">
            <img alt="${esc(hero.name)}" src="${ART_DATA[hero.img] || ''}">
          </button>
          <button class="q3-btn q3-btn-wood q3-btn-icon" id="q3-mute-btn" title="الصوت">${SFX.muted ? '🔇' : '🔊'}</button>
        </div>
      </header>

      <div class="q3-map-scroll">
        <div class="q3-map-inner">
          <div class="q3-mode-strip">
            <button class="q3-mode-card q3-mode-comp" id="q3-open-comp">
              <span class="q3-mode-ico">🏆</span>
              <div>
                <strong>المسابقة الثقافية</strong>
                <small>فردي أو لاعبان • ${BANK.length} سؤال</small>
              </div>
            </button>
            <button class="q3-mode-card q3-mode-daily" id="q3-open-daily">
              <span class="q3-mode-ico">⚡</span>
              <div>
                <strong>التحدي اليومي</strong>
                <small>${save.dailyStreak > 0 ? '🔥 سلسلة ' + save.dailyStreak + ' يوم' : '8 أسئلة + 150 🪙'}</small>
              </div>
              ${dailyCompleted ? '<span class="q3-done-tag">✓ مكتمل</span>' : ''}
            </button>
          </div>
          ${worldsHtml}
        </div>
      </div>
    </div>`;

  root.querySelector('#q3-back-home').onclick = goHome;
  root.querySelector('#q3-mute-btn').onclick = e => {
    const m = SFX.toggle();
    e.currentTarget.textContent = m ? '🔇' : '🔊';
  };
  root.querySelector('#q3-profile-btn').onclick = () => { SFX.tap(); openProfile(); };
  root.querySelector('#q3-open-comp').onclick = () => { SFX.tap(); renderContestMenu(); };
  root.querySelector('#q3-open-daily').onclick = () => { SFX.tap(); startDailyChallenge(); };
  root.querySelectorAll('.q3-plaque:not(:disabled)').forEach(btn => {
    btn.onclick = () => {
      SFX.tap();
      const id = Number(btn.dataset.stage);
      const st = ALL_STAGES.find(x => x.id === id);
      if (st) startStage(st);
    };
  });
}

// ==================== 2. الملف الشخصي واختيار المستكشف (طارق / ليلى) ====================
function openProfile() {
  const stars = totalStars();
  const acc = save.totalAnswered ? Math.round((save.totalCorrect / save.totalAnswered) * 100) : 0;
  const ov = document.createElement('div');
  ov.className = 'q3-overlay';
  ov.innerHTML = `
    <div class="q3-card" style="background:linear-gradient(180deg,#16324f,#0e2238);color:#fff;border-color:#fde047">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <h2 style="margin:0;font-size:20px;color:#fef08a">🎒 بطاقة المستكشف</h2>
        <button class="q3-btn q3-btn-pink q3-btn-sm" id="q3-p-close">إغلاق ✕</button>
      </div>
      <label style="display:block;font-size:13px;color:#cbd5e1;margin-bottom:5px;font-weight:700">اسمك في المغامرة:</label>
      <input class="q3-input" id="q3-p-name" maxlength="18" value="${esc(save.name)}">
      <div style="font-size:13px;color:#cbd5e1;margin-top:12px;font-weight:700">اختر شخصيتك ثنائية الأبعاد:</div>
      <div class="q3-hero-grid">
        ${Object.values(HEROES).map(h => `
          <button class="q3-hero-pick ${save.hero === h.id ? 'active' : ''}" data-hero="${h.id}">
            <img alt="${esc(h.name)}" src="${ART_DATA[h.img] || ''}">
            <strong>${esc(h.name)}</strong>
            <small>${esc(h.title)}</small>
          </button>`).join('')}
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px;text-align:center">
        <div style="background:rgba(255,255,255,0.1);padding:9px;border-radius:16px">
          <div style="font-size:19px;font-weight:800;color:#fde047">⭐ ${stars}</div>
          <small style="color:#cbd5e1">النجوم</small>
        </div>
        <div style="background:rgba(255,255,255,0.1);padding:9px;border-radius:16px">
          <div style="font-size:19px;font-weight:800;color:#4ade80">${acc}%</div>
          <small style="color:#cbd5e1">الدقة</small>
        </div>
        <div style="background:rgba(255,255,255,0.1);padding:9px;border-radius:16px">
          <div style="font-size:19px;font-weight:800;color:#38bdf8">${save.bestSolo}</div>
          <small style="color:#cbd5e1">أفضل مسابقة</small>
        </div>
      </div>
      <button class="q3-btn q3-btn-green" id="q3-p-save" style="width:100%;margin-top:14px">حفظ ومتابعة ✓</button>
    </div>`;
  root.appendChild(ov);
  let chosenHero = save.hero;
  ov.querySelectorAll('.q3-hero-pick').forEach(b => {
    b.onclick = () => {
      SFX.tap();
      chosenHero = b.dataset.hero;
      ov.querySelectorAll('.q3-hero-pick').forEach(x => x.classList.toggle('active', x.dataset.hero === chosenHero));
    };
  });
  const close = () => { SFX.tap(); ov.remove(); };
  ov.querySelector('#q3-p-close').onclick = close;
  ov.querySelector('#q3-p-save').onclick = () => {
    SFX.correct(2);
    save.hero = chosenHero;
    save.name = (ov.querySelector('#q3-p-name').value || 'المستكشف').trim();
    persist();
    ov.remove();
    renderMap();
  };
}

// ==================== 3. محرك المرحلة الحية (Retina 2D Canvas — Ball V Smoothness + Knowledge Gates) ====================
function pickStageQuestions(stage, count = 20) {
  const cats = stage.world.cats;
  const [dMin, dMax] = stage.diff;
  const primary = BANK.filter(q => cats.includes(q.cat) && q.diff >= dMin && q.diff <= dMax);
  const secondary = BANK.filter(q => cats.includes(q.cat) && !primary.includes(q));
  const others = BANK.filter(q => !cats.includes(q.cat));
  return [...shuffle(primary), ...shuffle(secondary), ...shuffle(others)].slice(0, count);
}

function buildStations(stage) {
  const bossKeys = stage.boss ? 3 : 2;
  return [
    {
      idx: 0, kind: 'start', title: 'نقطة الانطلاق', xNorm: 0.25, yWorld: 1080,
      keysNeeded: 0, keysDone: 0, unlocked: true, icon: '🏁'
    },
    {
      idx: 1, kind: 'key', title: 'قفل المفتاح الأول', cta: '🔑 افتح قفل الجسر',
      xNorm: 0.74, yWorld: 830, keysNeeded: 1, keysDone: 0, unlocked: false, icon: '🔑'
    },
    {
      idx: 2, kind: 'chest', title: 'صندوق الكنز الذهبي', cta: '🎁 افتح صندوق الكنز',
      xNorm: 0.27, yWorld: 580, keysNeeded: 1, keysDone: 0, unlocked: false, icon: '🎁'
    },
    {
      idx: 3, kind: 'gate', title: 'بوابة المعرفة المقفلة', cta: '🚪 افتح بوابة المعرفة',
      xNorm: 0.72, yWorld: 335, keysNeeded: 2, keysDone: 0, unlocked: false, icon: '🚪'
    },
    {
      idx: 4, kind: 'summit', title: stage.boss ? 'بوابة الزعيم الكبرى 👑' : 'بوابة القمة 👑',
      cta: stage.boss ? '👑 تحدي بوابة الزعيم' : '👑 افتح بوابة القمة',
      xNorm: 0.5, yWorld: 115, keysNeeded: bossKeys, keysDone: 0, unlocked: false, icon: '👑'
    }
  ];
}

function startStage(stage) {
  stopLoop();
  view = 'stage';
  const stations = buildStations(stage);
  const qPool = pickStageQuestions(stage, 30);

  stageState = {
    stage,
    world: stage.world,
    stations,
    qPool,
    qCursor: 0,
    heroIdx: 0,      // المحطة التي يقف عليها المستكشف الآن
    targetIdx: 1,    // المحطة النشطة القادمة
    hearts: 3,
    maxHearts: 3,
    score: 0,
    coinsEarned: 0,
    streak: 0,
    maxStreak: 0,
    answered: 0,
    correct: 0,
    freeJoker: 1,
    freeHint: 1,
    freeFreeze: 1,
    modalOpen: false,
    busy: false,
    // متغيرات الحركة والفيزياء الناعمة على الكانفاس
    time: 0,
    camY: stations[0].yWorld - 360,
    camTargetY: stations[0].yWorld - 360,
    hx: 0, hy: stations[0].yWorld,
    face: 1,
    jump: null,      // { sx, sy, ex, ey, t, dur, onDone, arcCoins }
    keyAnim: null,   // { sx, sy, ex, ey, t, dur, onDone }
    particles: [],
    popups: [],
    ambients: Array.from({ length: 24 }, (_, i) => ({
      x: Math.random(), y: Math.random() * 1300,
      r: 2 + Math.random() * 4, sp: 14 + Math.random() * 24, ph: i * 1.3
    })),
    shake: 0,
    flash: 0
  };

  renderStageShell();
  setupStageCanvas();
}

function renderStageShell() {
  const st = stageState;
  const activeStation = st.stations[st.targetIdx];
  const dotsHtml = st.stations.slice(1).map(s => {
    const cls = s.unlocked ? 'done' : s.idx === st.targetIdx ? 'active' : '';
    return `<span class="q3-sdot ${cls}" title="${esc(s.title)}">${s.unlocked ? '✓' : s.icon}</span>`;
  }).join('');

  root.innerHTML = `
    <div class="q3-stage-shell">
      <div class="q3-canvas-wrap">
        <canvas id="q3-canvas"></canvas>

        <div class="q3-stage-hud">
          <div style="display:flex;align-items:center;gap:7px">
            <button class="q3-btn q3-btn-blue q3-btn-sm" id="q3-st-exit">◀ الخريطة</button>
            <div class="q3-stage-pill">
              <span>${st.world.icon}</span>
              <span>${st.stage.id}. ${esc(st.stage.name)}</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <div class="q3-stage-pill">
              <span class="q3-hearts" id="q3-st-hearts">${renderHearts(st.hearts, st.maxHearts)}</span>
            </div>
            <div class="q3-coin-pill" style="padding:4px 9px;font-size:13px">🪙 <span id="q3-st-coins">${save.coins + st.coinsEarned}</span></div>
          </div>
        </div>

        <div class="q3-stage-dots" id="q3-st-dots">${dotsHtml}</div>

        <div class="q3-stage-bottom">
          <div id="q3-streak-slot"></div>
          <button class="q3-btn q3-btn-gold q3-cta-main" id="q3-st-action">
            ${activeStation ? activeStation.cta : 'تقدّم ◀'}
          </button>
          <div class="q3-stage-tip" id="q3-st-tip">اضغط على الزر أو المس البوابة المضيئة للانتقال وحل السؤال</div>
        </div>
      </div>
    </div>`;

  root.querySelector('#q3-st-exit').onclick = () => {
    SFX.tap();
    renderMap();
  };
  root.querySelector('#q3-st-action').onclick = () => triggerAdvanceToStation();
}

function renderHearts(h, max) {
  let out = '';
  for (let i = 0; i < max; i++) out += i < h ? '❤️' : '🖤';
  return out;
}

function syncStageHud() {
  const st = stageState;
  if (!st) return;
  const hEl = root.querySelector('#q3-st-hearts');
  if (hEl) hEl.innerHTML = renderHearts(st.hearts, st.maxHearts);
  const cEl = root.querySelector('#q3-st-coins');
  if (cEl) cEl.textContent = save.coins + st.coinsEarned;
  const dotsEl = root.querySelector('#q3-st-dots');
  if (dotsEl) {
    dotsEl.innerHTML = st.stations.slice(1).map(s => {
      const cls = s.unlocked ? 'done' : s.idx === st.targetIdx ? 'active' : '';
      return `<span class="q3-sdot ${cls}">${s.unlocked ? '✓' : s.icon}</span>`;
    }).join('');
  }
  const streakSlot = root.querySelector('#q3-streak-slot');
  if (streakSlot) {
    streakSlot.innerHTML = st.streak >= 2 ? `<span class="q3-streak-badge">🔥 سلسلة إجابات ×${st.streak}</span>` : '';
  }
  const actBtn = root.querySelector('#q3-st-action');
  const activeStation = st.stations[st.targetIdx];
  if (actBtn && activeStation) {
    actBtn.disabled = st.busy || st.modalOpen;
    const rem = activeStation.keysNeeded - activeStation.keysDone;
    actBtn.textContent = st.heroIdx === st.targetIdx
      ? `${activeStation.icon} أجب لفتح القفل (${rem} ${rem === 1 ? 'مفتاح' : 'مفاتيح'})`
      : activeStation.cta;
  }
}

function spawnParticles(x, y, colors, count = 22, speed = 170) {
  const st = stageState;
  if (!st) return;
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const sp = speed * (0.35 + Math.random() * 0.85);
    st.particles.push({
      x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 70,
      r: 3 + Math.random() * 4.5,
      color: colors[i % colors.length],
      life: 0.55 + Math.random() * 0.55,
      maxLife: 1.0,
      star: Math.random() > 0.45
    });
  }
}

function addPopup(x, y, text, color = '#fde047') {
  if (!stageState) return;
  stageState.popups.push({ x, y, text, color, life: 1.15, maxLife: 1.15 });
}

function triggerAdvanceToStation() {
  const st = stageState;
  if (!st || st.busy || st.modalOpen) return;
  const target = st.stations[st.targetIdx];
  if (!target) return;

  // إذا كان المستكشف بالفعل عند المحطة، افتح السؤال مباشرة
  if (st.heroIdx === st.targetIdx) {
    SFX.tap();
    openStageQuestion(target);
    return;
  }

  // قفز سلس نحو المحطة التالية مع جمع العملات على المسار القوسي!
  st.busy = true;
  syncStageHud();
  SFX.hop();

  const cw = st.viewW || 400;
  const sx = st.hx;
  const sy = st.hy;
  const ex = target.xNorm * cw + (target.xNorm > 0.5 ? -44 : 44);
  const ey = target.yWorld;
  st.face = ex >= sx ? 1 : -1;

  // عملات طائرة على طول قوس القفزة
  const arcCoins = [0.28, 0.5, 0.72].map(p => ({ p, got: false }));

  st.jump = {
    sx, sy, ex, ey, t: 0, dur: 0.76, arcCoins,
    onDone: () => {
      st.heroIdx = st.targetIdx;
      st.hx = ex; st.hy = ey;
      st.busy = false;
      SFX.land();
      spawnParticles(ex, ey - 10, ['#fde047', '#ffffff', st.world.accent], 12, 95);
      syncStageHud();
      setTimeout(() => {
        if (view === 'stage' && stageState === st) openStageQuestion(target);
      }, 240);
    }
  };
  st.camTargetY = target.yWorld - (st.viewH || 700) * 0.54;
}

function nextQuestionFromPool() {
  const st = stageState;
  if (st.qCursor >= st.qPool.length) {
    st.qPool = shuffle(BANK);
    st.qCursor = 0;
  }
  return st.qPool[st.qCursor++];
}

function openStageQuestion(station) {
  const st = stageState;
  if (!st || st.modalOpen) return;
  st.modalOpen = true;
  syncStageHud();

  const q = nextQuestionFromPool();
  const catInfo = CAT_META[q.cat] || { icon: '💡', color: '#2563eb', bg: '#dbeafe' };
  const isTF = q.type === 'tf';
  const opts = isTF ? ['صحيح', 'خطأ'] : shuffle(q.o);
  const letters = ['أ', 'ب', 'ج', 'د'];
  const totalTime = 28;
  let timeLeft = totalTime;
  let frozen = false;
  let answered = false;
  let usedHint = false;
  let usedJoker = false;

  const ov = document.createElement('div');
  ov.className = 'q3-overlay';
  ov.innerHTML = `
    <div class="q3-card">
      <div class="q3-qhead">
        <span class="q3-cat-chip" style="color:${catInfo.color};background:${catInfo.bg}">${catInfo.icon} ${esc(q.cat)}</span>
        <span class="q3-key-chip">${station.icon} ${esc(station.title)} • ${station.keysDone + 1}/${station.keysNeeded}</span>
      </div>
      <div class="q3-timer-wrap"><div class="q3-timer-fill" id="q3-tfill"></div></div>
      <h2 class="q3-qtext">${esc(q.q)}</h2>
      <div class="q3-lifelines">
        ${isTF ? '' : `<button class="q3-ll-btn" id="q3-ll-joker">🃏 الجوكر <span class="cost">${st.freeJoker > 0 ? 'مجاني' : '60 🪙'}</span></button>`}
        <button class="q3-ll-btn" id="q3-ll-hint">💡 تلميح <span class="cost">${st.freeHint > 0 ? 'مجاني' : '40 🪙'}</span></button>
        <button class="q3-ll-btn" id="q3-ll-freeze">❄️ تجميد <span class="cost">${st.freeFreeze > 0 ? 'مجاني' : '40 🪙'}</span></button>
      </div>
      <div class="q3-hint-box" id="q3-hint-slot" hidden></div>
      <div class="q3-opts ${isTF ? 'tf-grid' : ''}" id="q3-opts">
        ${opts.map((opt, idx) => {
          const tfCls = isTF ? (opt === 'صحيح' ? 'tf-true' : 'tf-false') : '';
          const badge = isTF ? (opt === 'صحيح' ? '✓' : '✗') : letters[idx];
          return `<button class="q3-opt ${tfCls}" data-val="${esc(opt)}">
            <span class="opt-badge">${badge}</span>
            <span>${esc(opt)}</span>
          </button>`;
        }).join('')}
      </div>
      <div id="q3-exp-slot"></div>
      <button class="q3-btn q3-btn-green" id="q3-q-next" style="width:100%;margin-top:12px" hidden>متابعة ◀</button>
    </div>`;
  root.appendChild(ov);

  const tFill = ov.querySelector('#q3-tfill');
  if (timerInterval) clearInterval(timerInterval);
  let lastSec = Math.ceil(timeLeft);
  timerInterval = setInterval(() => {
    if (answered || frozen) return;
    timeLeft -= 0.1;
    const ratio = clamp(timeLeft / totalTime, 0, 1);
    tFill.style.width = (ratio * 100) + '%';
    if (timeLeft <= 6) {
      tFill.classList.add('low');
      const curSec = Math.ceil(timeLeft);
      if (curSec < lastSec && curSec > 0) SFX.tick();
      lastSec = curSec;
    }
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleAnswer(null, true);
    }
  }, 100);

  // وسائل المساعدة المستلهمة من الكلاسيكية والمطوّرة
  const jBtn = ov.querySelector('#q3-ll-joker');
  if (jBtn) {
    jBtn.onclick = () => {
      if (answered || usedJoker) return;
      const availCoins = save.coins + st.coinsEarned;
      if (st.freeJoker > 0) st.freeJoker--;
      else if (availCoins >= 60) save.coins -= 60;
      else { SFX.wrong(); return; }
      usedJoker = true;
      jBtn.disabled = true;
      SFX.lifeline();
      const wrongs = shuffle([...ov.querySelectorAll('.q3-opt')].filter(b => b.dataset.val !== q.o[0])).slice(0, 2);
      wrongs.forEach(b => { b.classList.add('eliminated'); b.disabled = true; });
      syncStageHud();
    };
  }
  const hBtn = ov.querySelector('#q3-ll-hint');
  hBtn.onclick = () => {
    if (answered || usedHint) return;
    const availCoins = save.coins + st.coinsEarned;
    if (st.freeHint > 0) st.freeHint--;
    else if (availCoins >= 40) save.coins -= 40;
    else { SFX.wrong(); return; }
    usedHint = true;
    hBtn.disabled = true;
    SFX.lifeline();
    const hs = ov.querySelector('#q3-hint-slot');
    hs.hidden = false;
    hs.textContent = '💡 تلميح: ' + q.hint;
    syncStageHud();
  };
  const fBtn = ov.querySelector('#q3-ll-freeze');
  fBtn.onclick = () => {
    if (answered || frozen) return;
    const availCoins = save.coins + st.coinsEarned;
    if (st.freeFreeze > 0) st.freeFreeze--;
    else if (availCoins >= 40) save.coins -= 40;
    else { SFX.wrong(); return; }
    frozen = true;
    fBtn.disabled = true;
    SFX.lifeline();
    tFill.classList.remove('low');
    tFill.classList.add('frozen');
    tFill.style.width = '100%';
    syncStageHud();
  };

  function handleAnswer(chosen, timedOut = false) {
    if (answered) return;
    answered = true;
    clearInterval(timerInterval);
    st.answered++;
    save.totalAnswered++;

    const isRight = !timedOut && chosen === q.o[0];
    const buttons = [...ov.querySelectorAll('.q3-opt')];
    buttons.forEach(b => {
      b.disabled = true;
      if (b.dataset.val === q.o[0]) b.classList.add('ok');
      else if (b.dataset.val === chosen) b.classList.add('bad');
    });

    const expSlot = ov.querySelector('#q3-exp-slot');
    const nextBtn = ov.querySelector('#q3-q-next');

    if (isRight) {
      st.correct++;
      save.totalCorrect++;
      st.streak++;
      st.maxStreak = Math.max(st.maxStreak, st.streak);
      const speedBonus = Math.round(clamp(timeLeft, 0, totalTime) * 3);
      const pts = 100 + speedBonus + (st.streak >= 2 ? st.streak * 25 : 0);
      st.score += pts;
      const coinGain = station.kind === 'chest' ? 90 : 25;
      st.coinsEarned += coinGain;
      SFX.correct(st.streak);
      expSlot.innerHTML = `<div class="q3-exp good"><strong>🎉 إجابة صحيحة! +${pts} نقطة ${st.streak >= 2 ? `• 🔥 ×${st.streak}` : ''}</strong>${esc(q.exp)}</div>`;
      nextBtn.className = 'q3-btn q3-btn-green';
      nextBtn.textContent = station.kind === 'chest' ? '🎁 افتح صندوق الكنز!' : '🔑 أطلق المفتاح الذهبي!';
      nextBtn.hidden = false;
      nextBtn.onclick = () => {
        ov.remove();
        st.modalOpen = false;
        playKeyUnlockAnimation(station);
      };
    } else {
      st.streak = 0;
      st.hearts = Math.max(0, st.hearts - 1);
      SFX.wrong();
      expSlot.innerHTML = `<div class="q3-exp bad"><strong>${timedOut ? '⏱️ انتهى الوقت!' : '❌ إجابة غير موفقة'} — الصحيح: ${esc(q.o[0])}</strong>${esc(q.exp)}</div>`;
      nextBtn.hidden = false;
      if (st.hearts > 0) {
        nextBtn.className = 'q3-btn q3-btn-gold';
        nextBtn.textContent = 'سؤال بديل لفتح القفل 🔄';
        nextBtn.onclick = () => {
          SFX.tap();
          ov.remove();
          st.modalOpen = false;
          syncStageHud();
          openStageQuestion(station);
        };
      } else {
        nextBtn.className = 'q3-btn q3-btn-pink';
        nextBtn.textContent = 'عرض النتيجة';
        nextBtn.onclick = () => {
          ov.remove();
          st.modalOpen = false;
          showStageDefeat();
        };
      }
    }
    syncStageHud();
  }

  ov.querySelectorAll('.q3-opt').forEach(b => {
    b.onclick = () => handleAnswer(b.dataset.val, false);
  });
}

function playKeyUnlockAnimation(station) {
  const st = stageState;
  if (!st) return;
  st.busy = true;
  syncStageHud();
  SFX.keyFly();

  const cw = st.viewW || 400;
  const sx = st.hx;
  const sy = st.hy - 55;
  const ex = station.xNorm * cw;
  const ey = station.yWorld - 56;

  st.keyAnim = {
    sx, sy, ex, ey, t: 0, dur: 0.62,
    onDone: () => {
      station.keysDone++;
      st.shake = 0.22;
      st.flash = 0.32;
      spawnParticles(ex, ey, ['#fde047', '#4ade80', '#38bdf8', '#ffffff'], 28, 220);

      if (station.keysDone >= station.keysNeeded) {
        station.unlocked = true;
        if (station.kind === 'chest') {
          SFX.chest();
          addPopup(ex, ey - 24, '+90 🪙 كنز!', '#fde047');
          if (st.hearts < st.maxHearts) {
            st.hearts++;
            addPopup(ex, ey - 54, '+1 ❤️ قلب!', '#fb7185');
          } else {
            st.freeJoker++;
            addPopup(ex, ey - 54, '+1 🃏 جوكر!', '#38bdf8');
          }
        } else {
          SFX.unlock();
          addPopup(ex, ey - 26, '🔓 فُتحت البوابة!', '#4ade80');
        }
        st.targetIdx++;
        st.busy = false;
        syncStageHud();

        if (st.targetIdx >= st.stations.length) {
          // اكتملت المرحلة بنجاح!
          setTimeout(() => showStageVictory(), 950);
        } else {
          // انتقال بصري تلقائي لطيف للكاميرا لإظهار المحطة الأعلى
          const nextSt = st.stations[st.targetIdx];
          st.camTargetY = nextSt.yWorld - (st.viewH || 700) * 0.44;
        }
      } else {
        SFX.coin();
        addPopup(ex, ey - 26, `🔑 مفتاح ${station.keysDone}/${station.keysNeeded}`, '#fde047');
        st.busy = false;
        syncStageHud();
        setTimeout(() => {
          if (view === 'stage' && stageState === st) openStageQuestion(station);
        }, 560);
      }
    }
  };
}

function showStageVictory() {
  const st = stageState;
  if (!st) return;
  SFX.win();
  const acc = st.answered ? Math.round((st.correct / st.answered) * 100) : 100;
  const stars = acc >= 92 && st.hearts === 3 ? 3 : acc >= 70 ? 2 : 1;
  const bonusCoins = stars * 35 + (st.stage.boss ? 80 : 0);
  const totalCoins = st.coinsEarned + bonusCoins;
  save.coins += totalCoins;

  const prev = save.stages[st.stage.id] || { stars: 0, acc: 0, bestScore: 0 };
  save.stages[st.stage.id] = {
    stars: Math.max(prev.stars, stars),
    acc: Math.max(prev.acc, acc),
    bestScore: Math.max(prev.bestScore, st.score)
  };
  persist();

  const rating = ratingLabel(acc);
  const nextStage = ALL_STAGES.find(s => s.id === st.stage.id + 1);
  const canGoNext = nextStage && isStageUnlocked(nextStage);

  const ov = document.createElement('div');
  ov.className = 'q3-overlay';
  ov.innerHTML = `
    <div class="q3-card" style="text-align:center;background:linear-gradient(180deg,#fffef5,#fef3c7)">
      <div style="display:inline-block;padding:5px 16px;border-radius:999px;background:linear-gradient(180deg,#4ade80,#16a34a);color:#fff;font:800 14px Cairo;border:2px solid #bbf7d0">
        🏆 اكتملت المرحلة • ${rating.text}
      </div>
      <h2 style="margin:8px 0 2px;font-size:24px;color:#0f172a">${esc(st.stage.name)}</h2>
      <div class="q3-big-stars">
        ${[1, 2, 3].map((n, i) => `<span style="animation-delay:${i * 0.16}s;color:${n <= stars ? '#f59e0b' : '#cbd5e1'};text-shadow:${n <= stars ? '0 4px 10px rgba(245,158,11,0.5)' : 'none'}">★</span>`).join('')}
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0">
        <div style="background:#fff;border:2px solid #fde68a;border-radius:16px;padding:9px">
          <div style="font-size:20px;font-weight:900;color:#16a34a">${acc}%</div>
          <small style="color:#64748b;font-weight:700">الدقة</small>
        </div>
        <div style="background:#fff;border:2px solid #fde68a;border-radius:16px;padding:9px">
          <div style="font-size:20px;font-weight:900;color:#d97706">+${totalCoins} 🪙</div>
          <small style="color:#64748b;font-weight:700">عملات</small>
        </div>
        <div style="background:#fff;border:2px solid #fde68a;border-radius:16px;padding:9px">
          <div style="font-size:20px;font-weight:900;color:#2563eb">${st.score}</div>
          <small style="color:#64748b;font-weight:700">النقاط</small>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:9px;margin-top:12px">
        ${canGoNext ? `<button class="q3-btn q3-btn-green" id="q3-v-next" style="width:100%">المرحلة التالية: ${esc(nextStage.name)} ◀</button>` : ''}
        <button class="q3-btn q3-btn-gold" id="q3-v-replay" style="width:100%">إعادة المرحلة لتحقيق 3 نجوم 🔄</button>
        <button class="q3-btn q3-btn-blue" id="q3-v-map" style="width:100%">العودة لخريطة العوالم 🗺️</button>
      </div>
    </div>`;
  root.appendChild(ov);
  if (canGoNext) ov.querySelector('#q3-v-next').onclick = () => { SFX.tap(); ov.remove(); startStage(nextStage); };
  ov.querySelector('#q3-v-replay').onclick = () => { SFX.tap(); ov.remove(); startStage(st.stage); };
  ov.querySelector('#q3-v-map').onclick = () => { SFX.tap(); ov.remove(); renderMap(); };
}

function showStageDefeat() {
  const st = stageState;
  if (!st) return;
  const canRevive = (save.coins + st.coinsEarned) >= 80;
  const ov = document.createElement('div');
  ov.className = 'q3-overlay';
  ov.innerHTML = `
    <div class="q3-card" style="text-align:center">
      <div style="font-size:46px">💔</div>
      <h2 style="margin:6px 0;font-size:22px;color:#0f172a">نفدت القلوب في هذه المحاولة!</h2>
      <p style="margin:0 0 14px;color:#475569;font-size:14px;font-weight:700">تعلّمت معلومات جديدة ويمكنك استكمال المغامرة الآن.</p>
      <div style="display:flex;flex-direction:column;gap:9px">
        ${canRevive ? `<button class="q3-btn q3-btn-green" id="q3-d-revive" style="width:100%">❤️ إنعاش بقلبَين ومتابعة (80 🪙)</button>` : ''}
        <button class="q3-btn q3-btn-gold" id="q3-d-retry" style="width:100%">إعادة المرحلة من البداية 🔄</button>
        <button class="q3-btn q3-btn-blue" id="q3-d-map" style="width:100%">العودة لخريطة العوالم</button>
      </div>
    </div>`;
  root.appendChild(ov);
  if (canRevive) {
    ov.querySelector('#q3-d-revive').onclick = () => {
      SFX.chest();
      save.coins -= 80;
      persist();
      st.hearts = 2;
      ov.remove();
      syncStageHud();
      openStageQuestion(st.stations[st.targetIdx]);
    };
  }
  ov.querySelector('#q3-d-retry').onclick = () => { SFX.tap(); ov.remove(); startStage(st.stage); };
  ov.querySelector('#q3-d-map').onclick = () => { SFX.tap(); ov.remove(); renderMap(); };
}

// ==================== رسم الكانفاس ثنائي الأبعاد بدقة Retina ونعومة 60fps ====================
function setupStageCanvas() {
  const canvas = root.querySelector('#q3-canvas');
  if (!canvas || !stageState) return;
  const ctx = canvas.getContext('2d');
  const st = stageState;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    st.viewW = Math.max(320, rect.width);
    st.viewH = Math.max(480, rect.height);
    canvas.width = Math.round(st.viewW * dpr);
    canvas.height = Math.round(st.viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!st.jump) {
      const cur = st.stations[st.heroIdx];
      st.hx = cur.idx === 0 ? cur.xNorm * st.viewW : cur.xNorm * st.viewW + (cur.xNorm > 0.5 ? -44 : 44);
      st.hy = cur.yWorld;
    }
    const focus = st.stations[Math.min(st.targetIdx, st.stations.length - 1)];
    st.camTargetY = clamp(focus.yWorld - st.viewH * 0.42, -60, 1245 - st.viewH);
    st.camY = st.camTargetY;
  }
  resize();
  const onResize = () => { if (view === 'stage') resize(); };
  window.addEventListener('resize', onResize);

  // النقر المباشر على البوابة أو الصندوق أو المستكشف على الكانفاس
  canvas.onclick = e => {
    if (!stageState || st.busy || st.modalOpen) return;
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const target = st.stations[st.targetIdx];
    if (target) {
      const tx = target.xNorm * st.viewW;
      const ty = target.yWorld - st.camY - 45;
      if (Math.hypot(cx - tx, cy - ty) < 85) {
        triggerAdvanceToStation();
        return;
      }
    }
    // قفزة فرح صغيرة عند لمس المستكشف!
    const hx = st.hx, hy = st.hy - st.camY - 45;
    if (Math.hypot(cx - hx, cy - hy) < 55) {
      SFX.hop();
      spawnParticles(st.hx, st.hy - 30, ['#fde047', '#fff', st.world.accent], 10, 90);
      addPopup(st.hx, st.hy - 95, 'هيا بنا! ✨', '#fef08a');
    }
  };

  let lastT = performance.now();
  function loop(now) {
    if (view !== 'stage' || stageState !== st) {
      window.removeEventListener('resize', onResize);
      return;
    }
    const dt = Math.min(0.045, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    updateStage(st, dt);
    drawStage(ctx, st);
    rafId = requestAnimationFrame(loop);
  }
  rafId = requestAnimationFrame(loop);
}

function updateStage(st, dt) {
  st.time += dt;
  if (st.shake > 0) st.shake = Math.max(0, st.shake - dt);
  if (st.flash > 0) st.flash = Math.max(0, st.flash - dt * 1.8);

  // حركة القفزة القوسية الناعمة للمستكشف مع جمع العملات
  if (st.jump) {
    const j = st.jump;
    j.t += dt / j.dur;
    const p = clamp(j.t, 0, 1);
    const e = easeInOut(p);
    const arcH = Math.max(85, Math.abs(j.sy - j.ey) * 0.32 + 55);
    st.hx = lerp(j.sx, j.ex, e);
    st.hy = lerp(j.sy, j.ey, e) - Math.sin(p * Math.PI) * arcH;
    if (Math.random() < 0.45) {
      st.particles.push({
        x: st.hx, y: st.hy - 12, vx: (Math.random() - 0.5) * 30, vy: 20,
        r: 3, color: '#fef08a', life: 0.35, maxLife: 0.35, star: false
      });
    }
    j.arcCoins.forEach(c => {
      if (!c.got && p >= c.p) {
        c.got = true;
        st.coinsEarned += 5;
        SFX.coin();
        spawnParticles(st.hx, st.hy - 30, ['#fde047', '#f59e0b', '#fff'], 8, 90);
        addPopup(st.hx, st.hy - 55, '+5 🪙', '#fde047');
        syncStageHud();
      }
    });
    if (p >= 1) {
      const done = j.onDone;
      st.jump = null;
      if (done) done();
    }
  }

  // حركة طيران المفتاح الذهبي نحو القفل
  if (st.keyAnim) {
    const k = st.keyAnim;
    k.t += dt / k.dur;
    const p = clamp(k.t, 0, 1);
    const kx = lerp(k.sx, k.ex, easeInOut(p));
    const ky = lerp(k.sy, k.ey, easeInOut(p)) - Math.sin(p * Math.PI) * 65;
    if (Math.random() < 0.7) {
      st.particles.push({
        x: kx, y: ky, vx: (Math.random() - 0.5) * 40, vy: (Math.random() - 0.5) * 40,
        r: 3.5, color: '#fde047', life: 0.4, maxLife: 0.4, star: true
      });
    }
    if (p >= 1) {
      const done = k.onDone;
      st.keyAnim = null;
      if (done) done();
    }
  }

  // تتبع ناعم للكاميرا
  const minCam = -50;
  const maxCam = Math.max(0, 1245 - st.viewH);
  st.camTargetY = clamp(st.camTargetY, minCam, maxCam);
  st.camY = lerp(st.camY, st.camTargetY, Math.min(1, dt * 4.5));

  // تحديث الجسيمات والنصوص الطافية والعناصر البيئية
  for (let i = st.particles.length - 1; i >= 0; i--) {
    const p = st.particles[i];
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
    if (p.life <= 0) st.particles.splice(i, 1);
  }
  for (let i = st.popups.length - 1; i >= 0; i--) {
    const p = st.popups[i];
    p.life -= dt;
    p.y -= 36 * dt;
    if (p.life <= 0) st.popups.splice(i, 1);
  }
  st.ambients.forEach(a => {
    a.y += (st.world.theme === 'frost' ? a.sp : -a.sp * 0.55) * dt;
    if (a.y < -20) a.y = 1280;
    if (a.y > 1300) a.y = -10;
  });
}

function drawGear(ctx, x, y, r, teeth, angle, fill, rim) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i * Math.PI) / teeth;
    const rad = i % 2 === 0 ? r : r * 0.78;
    const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = rim;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
  ctx.fillStyle = rim;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2);
  ctx.fillStyle = '#fef08a';
  ctx.fill();
  ctx.restore();
}

function drawPlatform(ctx, x, y, w, theme, time) {
  ctx.save();
  // ظل ناعم تحت المنصة
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.roundRect(x - w / 2 + 3, y + 6, w, 24, 12);
  ctx.fill();

  if (theme === 'forest') {
    // منصة خشبية دافئة بطبقة عشب وزهور (Furball Rush Style)
    const g = ctx.createLinearGradient(0, y, 0, y + 24);
    g.addColorStop(0, '#b46a32'); g.addColorStop(1, '#6b3a16');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, 24, 11); ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = '#3f1d0b'; ctx.stroke();
    // طبقة عشب زمردية زاهية
    const gr = ctx.createLinearGradient(0, y - 4, 0, y + 10);
    gr.addColorStop(0, '#4ade80'); gr.addColorStop(1, '#16a34a');
    ctx.fillStyle = gr;
    ctx.beginPath(); ctx.roundRect(x - w / 2 - 4, y - 4, w + 8, 12, 8); ctx.fill();
    ctx.strokeStyle = '#14532d'; ctx.lineWidth = 2; ctx.stroke();
    // زهور صغيرة ملونة
    [-w * 0.34, w * 0.32].forEach((dx, idx) => {
      ctx.fillStyle = idx ? '#f472b6' : '#fde047';
      ctx.beginPath(); ctx.arc(x + dx, y - 3, 4, 0, Math.PI * 2); ctx.fill();
    });
  } else if (theme === 'gears') {
    // منصة برونزية بتروس متحركة (Ball V Style!)
    drawGear(ctx, x - w / 2 + 12, y + 14, 18, 8, time * 1.1, '#f59e0b', '#451a03');
    drawGear(ctx, x + w / 2 - 12, y + 14, 18, 8, -time * 1.1, '#fbbf24', '#451a03');
    const g = ctx.createLinearGradient(0, y, 0, y + 24);
    g.addColorStop(0, '#f59e0b'); g.addColorStop(0.5, '#d97706'); g.addColorStop(1, '#78350f');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, 22, 9); ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = '#451a03'; ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(x - w / 2 + 10, y + 4, w - 20, 4);
  } else if (theme === 'frost') {
    // منصة صخرية مغطاة بالثلج اللامع
    const g = ctx.createLinearGradient(0, y, 0, y + 24);
    g.addColorStop(0, '#64748b'); g.addColorStop(1, '#334155');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, 24, 11); ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = '#0f172a'; ctx.stroke();
    const sg = ctx.createLinearGradient(0, y - 4, 0, y + 11);
    sg.addColorStop(0, '#ffffff'); sg.addColorStop(1, '#bae6fd');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.roundRect(x - w / 2 - 4, y - 4, w + 8, 12, 8); ctx.fill();
    ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2; ctx.stroke();
  } else {
    // منصة رخامية مذهبة (قصر النجوم)
    const g = ctx.createLinearGradient(0, y, 0, y + 24);
    g.addColorStop(0, '#14b8a6'); g.addColorStop(1, '#115e59');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, 24, 11); ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = '#fde047'; ctx.stroke();
    ctx.fillStyle = 'rgba(254,240,138,0.65)';
    ctx.fillRect(x - w / 2 + 12, y + 4, w - 24, 3);
  }
  ctx.restore();
}

function drawStage(ctx, st) {
  const W = st.viewW, H = st.viewH;
  const sx = st.shake > 0 ? (Math.random() - 0.5) * 10 * st.shake * 4 : 0;
  const sy = st.shake > 0 ? (Math.random() - 0.5) * 10 * st.shake * 4 : 0;

  ctx.save();
  ctx.translate(sx, sy);

  // 1. خلفية العالم مع بارالاكس ناعم
  const bg = IMGS[st.world.key];
  ctx.fillStyle = '#0f2940';
  ctx.fillRect(0, 0, W, H);
  if (bg && bg.complete && bg.naturalWidth) {
    const scale = Math.max(W / bg.naturalWidth, (H + 220) / bg.naturalHeight);
    const dw = bg.naturalWidth * scale;
    const dh = bg.naturalHeight * scale;
    const parallaxY = clamp(-st.camY * 0.2, -160, 0);
    ctx.drawImage(bg, (W - dw) / 2, parallaxY, dw, dh);
  }
  // تدرج خفيف لتحسين وضوح الشخصيات والأبواب
  const vGrad = ctx.createLinearGradient(0, 0, 0, H);
  vGrad.addColorStop(0, 'rgba(6,18,32,0.22)');
  vGrad.addColorStop(0.5, 'rgba(6,18,32,0.06)');
  vGrad.addColorStop(1, 'rgba(6,18,32,0.34)');
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, W, H);

  // 2. عناصر خلفية متحركة خاصة بالعالم (تروس دوارة أو ثلج أو حبوب ضوء)
  if (st.world.theme === 'gears') {
    ctx.save(); ctx.globalAlpha = 0.25;
    drawGear(ctx, W * 0.85, 220 - st.camY * 0.4, 58, 12, st.time * 0.4, '#fbbf24', '#78350f');
    drawGear(ctx, W * 0.14, 520 - st.camY * 0.4, 48, 10, -st.time * 0.5, '#f59e0b', '#78350f');
    ctx.restore();
  }
  st.ambients.forEach(a => {
    const ay = a.y - st.camY * 0.7;
    if (ay < -15 || ay > H + 15) return;
    const ax = a.x * W + Math.sin(st.time * 1.4 + a.ph) * 14;
    ctx.fillStyle = st.world.theme === 'frost' ? 'rgba(255,255,255,0.82)'
      : st.world.theme === 'forest' ? 'rgba(254,240,138,0.68)'
      : 'rgba(253,224,71,0.72)';
    ctx.beginPath();
    ctx.arc(ax, ay, a.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // 3. مسار الخطوات الذهبي المتصل بين المحطات
  ctx.save();
  for (let i = 0; i < st.stations.length - 1; i++) {
    const a = st.stations[i], b = st.stations[i + 1];
    const ax = a.xNorm * W, ay = a.yWorld - st.camY;
    const bx = b.xNorm * W, by = b.yWorld - st.camY;
    ctx.beginPath();
    ctx.moveTo(ax, ay - 6);
    ctx.quadraticCurveTo((ax + bx) / 2, Math.min(ay, by) - 65, bx, by - 6);
    ctx.setLineDash([8, 10]);
    ctx.lineWidth = a.unlocked && b.unlocked ? 4.5 : 3;
    ctx.strokeStyle = b.unlocked ? '#4ade80' : (i + 1 === st.targetIdx ? '#fde047' : 'rgba(255,255,255,0.35)');
    ctx.stroke();
  }
  ctx.restore();

  // 4. رسم المنصات والمحطات (المفاتيح، صندوق الكنز، الأبواب المقفلة/المفتوحة)
  st.stations.forEach(s => {
    const px = s.xNorm * W;
    const py = s.yWorld - st.camY;
    if (py < -160 || py > H + 160) return;

    const platW = s.kind === 'summit' ? 190 : 158;
    drawPlatform(ctx, px, py, platW, st.world.theme, st.time);

    const isActive = s.idx === st.targetIdx;

    // هالة مضيئة حول المحطة النشطة
    if (isActive) {
      const pulse = 0.55 + 0.45 * Math.sin(st.time * 4.2);
      const rg = ctx.createRadialGradient(px, py - 48, 8, px, py - 48, 72 + pulse * 14);
      rg.addColorStop(0, 'rgba(254,240,138,0.52)');
      rg.addColorStop(1, 'rgba(254,240,138,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(px, py - 48, 82, 0, Math.PI * 2); ctx.fill();
    }

    if (s.kind === 'key') {
      const keyImg = IMGS['golden-key'];
      const bob = Math.sin(st.time * 3.4) * 6;
      if (!s.unlocked && keyImg && keyImg.complete) {
        ctx.save();
        ctx.translate(px, py - 50 + bob);
        ctx.rotate(Math.sin(st.time * 2) * 0.12);
        ctx.shadowColor = '#fde047'; ctx.shadowBlur = 14;
        ctx.drawImage(keyImg, -34, -34, 68, 68);
        ctx.restore();
      } else if (s.unlocked) {
        ctx.font = 'bold 26px Arial'; ctx.textAlign = 'center';
        ctx.fillText('✨', px, py - 32);
      }
    } else if (s.kind === 'chest') {
      const chImg = IMGS['chest-closed'];
      const bob = s.unlocked ? 0 : Math.sin(st.time * 3) * 3;
      if (chImg && chImg.complete) {
        ctx.save();
        ctx.globalAlpha = s.unlocked ? 0.55 : 1;
        ctx.shadowColor = isActive ? '#fde047' : 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = isActive ? 16 : 8;
        ctx.drawImage(chImg, px - 42, py - 68 + bob, 84, 70);
        ctx.restore();
      }
      if (s.unlocked) {
        ctx.font = 'bold 16px Cairo,Arial'; ctx.textAlign = 'center'; ctx.fillStyle = '#fef08a';
        ctx.fillText('✓ فُتح الكنز', px, py - 74);
      }
    } else if (s.kind === 'gate' || s.kind === 'summit') {
      if (s.kind === 'summit') {
        drawGear(ctx, px, py - 62, 54, 12, st.time * (s.unlocked ? 1.8 : 0.45), 'rgba(251,191,36,0.45)', 'rgba(120,53,15,0.5)');
      }
      const gImg = IMGS[s.unlocked ? 'gate-open' : 'gate-locked'];
      const gh = s.kind === 'summit' ? 128 : 112;
      if (gImg && gImg.complete && gImg.naturalHeight) {
        const gw = gh * (gImg.naturalWidth / gImg.naturalHeight);
        ctx.save();
        ctx.shadowColor = s.unlocked ? '#38bdf8' : 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = s.unlocked ? 22 : 10;
        ctx.drawImage(gImg, px - gw / 2, py - gh + 4, gw, gh);
        ctx.restore();
      }
      // عداد المفاتيح فوق البوابة المقفلة
      if (!s.unlocked) {
        const label = `🔑 ${s.keysDone}/${s.keysNeeded}`;
        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(px - 36, py - gh - 22, 72, 24, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 13px Cairo,Arial'; ctx.textAlign = 'center';
        ctx.fillText(label, px, py - gh - 5);
        ctx.restore();
      }
    }

    // شارة اسم المحطة النشطة
    if (isActive && !st.busy) {
      const ly = py + 38;
      ctx.save();
      ctx.fillStyle = 'rgba(15,23,42,0.82)';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(px - 66, ly - 13, 132, 24, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 12px Cairo,Arial'; ctx.textAlign = 'center';
      ctx.fillText(s.title, px, ly + 3);
      ctx.restore();
    }
  });

  // 5. رسم العملات المتبقية على قوس القفزة
  if (st.jump) {
    const j = st.jump;
    const arcH = Math.max(85, Math.abs(j.sy - j.ey) * 0.32 + 55);
    j.arcCoins.forEach(c => {
      if (c.got) return;
      const cx = lerp(j.sx, j.ex, easeInOut(c.p));
      const cy = lerp(j.sy, j.ey, easeInOut(c.p)) - Math.sin(c.p * Math.PI) * arcH - st.camY - 20;
      ctx.save();
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(cx - 3, cy - 3, 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
  }

  // 6. رسم المستكشف البشري ثنائي الأبعاد بحركة ناعمة (تنفس + انضغاط وتمدد القفز)
  const heroMeta = HEROES[save.hero] || HEROES.tariq;
  const hImg = IMGS[heroMeta.img];
  const hScreenX = st.hx;
  const hScreenY = st.hy - st.camY;
  const breath = st.jump ? 0 : Math.sin(st.time * 3.8) * 0.025;
  const jumpStretch = st.jump ? Math.sin(clamp(st.jump.t, 0, 1) * Math.PI) * 0.12 : 0;

  // ظل تحت قدمي المستكشف
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.beginPath();
  ctx.ellipse(hScreenX, hScreenY + 1, 24 * (1 - jumpStretch), 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (hImg && hImg.complete && hImg.naturalHeight) {
    const hh = 104;
    const hw = hh * (hImg.naturalWidth / hImg.naturalHeight);
    ctx.save();
    ctx.translate(hScreenX, hScreenY);
    ctx.scale(st.face * (1 - jumpStretch * 0.5), 1 + breath + jumpStretch);
    if (st.jump) ctx.rotate(0.08 * Math.sin(st.jump.t * Math.PI));
    ctx.shadowColor = 'rgba(0,0,0,0.42)';
    ctx.shadowBlur = 10;
    ctx.drawImage(hImg, -hw / 2, -hh + 3, hw, hh);
    ctx.restore();
  }

  // 7. رسم المفتاح الذهبي الطائر نحو القفل
  if (st.keyAnim) {
    const k = st.keyAnim;
    const p = clamp(k.t, 0, 1);
    const kx = lerp(k.sx, k.ex, easeInOut(p));
    const ky = lerp(k.sy, k.ey, easeInOut(p)) - Math.sin(p * Math.PI) * 65 - st.camY;
    const keyImg = IMGS['golden-key'];
    if (keyImg && keyImg.complete) {
      ctx.save();
      ctx.translate(kx, ky);
      ctx.rotate(p * Math.PI * 2.5);
      const sc = 0.75 + Math.sin(p * Math.PI) * 0.55;
      ctx.scale(sc, sc);
      ctx.shadowColor = '#fde047'; ctx.shadowBlur = 20;
      ctx.drawImage(keyImg, -28, -28, 56, 56);
      ctx.restore();
    }
  }

  // 8. الجسيمات والنجوم المتناثرة
  st.particles.forEach(p => {
    const alpha = clamp(p.life / p.maxLife, 0, 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.translate(p.x, p.y - st.camY);
    if (p.star) {
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * p.r * 1.5, Math.sin(a) * p.r * 1.5);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * p.r * 0.5, Math.sin(a + Math.PI / 4) * p.r * 0.5);
      }
      ctx.closePath(); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  });

  // 9. النصوص الطافية (+5 🪙 ، فُتحت البوابة!)
  st.popups.forEach(p => {
    const alpha = clamp(p.life / p.maxLife, 0, 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '800 17px Cairo,Arial';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(15,23,42,0.85)';
    ctx.strokeText(p.text, p.x, p.y - st.camY);
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, p.x, p.y - st.camY);
    ctx.restore();
  });

  if (st.flash > 0) {
    ctx.fillStyle = `rgba(254,249,195,${st.flash * 0.55})`;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}

// ==================== 4. المسابقة الثقافية (فردي + لاعبان + التحدي اليومي) ====================
const compOpts = {
  mode: 'solo', // solo | duel
  cat: 'الكل',
  qtype: 'all', // all | mc | tf
  count: 10,
  timer: 25,    // 15 | 25 | 0
  p1: 'طارق',
  p2: 'ليلى'
};

function renderContestMenu() {
  stopLoop();
  view = 'contestMenu';
  const cats = ['الكل', ...Object.keys(CAT_META)];
  root.innerHTML = `
    <div class="q3-panel-scroll">
      <div class="q3-panel-inner">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
          <button class="q3-btn q3-btn-blue q3-btn-sm" id="q3-c-back">◀ الخريطة</button>
          <strong style="font-size:16px;color:#fef08a;white-space:nowrap">🏆 المسابقة الثقافية</strong>
          <div class="q3-coin-pill">🪙 ${save.coins}</div>
        </div>

        <div class="q3-glass-box">
          <div style="font-size:14px;font-weight:800;color:#fef08a">نمط المنافسة</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:9px">
            <button class="q3-btn ${compOpts.mode === 'solo' ? 'q3-btn-gold' : 'q3-btn-blue'}" id="q3-m-solo">🎯 تحدي فردي</button>
            <button class="q3-btn ${compOpts.mode === 'duel' ? 'q3-btn-gold' : 'q3-btn-purple'}" id="q3-m-duel">⚔️ منافسة لاعبين</button>
          </div>
          ${compOpts.mode === 'duel' ? `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:11px">
              <div>
                <small style="color:#cbd5e1;font-weight:700">اللاعب الأول</small>
                <input class="q3-input" id="q3-p1-in" maxlength="16" value="${esc(compOpts.p1)}">
              </div>
              <div>
                <small style="color:#cbd5e1;font-weight:700">اللاعب الثاني</small>
                <input class="q3-input" id="q3-p2-in" maxlength="16" value="${esc(compOpts.p2)}">
              </div>
            </div>` : ''}
        </div>

        <div class="q3-glass-box">
          <div style="font-size:14px;font-weight:800;color:#fef08a">المجال الثقافي</div>
          <div class="q3-chips">
            ${cats.map(c => `<button class="q3-chip ${compOpts.cat === c ? 'active' : ''}" data-cat="${esc(c)}">${c === 'الكل' ? '🌟 الكل' : (CAT_META[c].icon + ' ' + c)}</button>`).join('')}
          </div>
        </div>

        <div class="q3-glass-box">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div>
              <div style="font-size:13px;font-weight:800;color:#fef08a">نوع الأسئلة</div>
              <div class="q3-chips">
                <button class="q3-chip ${compOpts.qtype === 'all' ? 'active' : ''}" data-qt="all">متنوع</button>
                <button class="q3-chip ${compOpts.qtype === 'mc' ? 'active' : ''}" data-qt="mc">اختيار متعدد</button>
                <button class="q3-chip ${compOpts.qtype === 'tf' ? 'active' : ''}" data-qt="tf">صح وخطأ</button>
              </div>
            </div>
            <div>
              <div style="font-size:13px;font-weight:800;color:#fef08a">عدد الأسئلة</div>
              <div class="q3-chips">
                ${[10, 14, 20].map(n => `<button class="q3-chip ${compOpts.count === n ? 'active' : ''}" data-cnt="${n}">${n}</button>`).join('')}
              </div>
            </div>
          </div>
          <div style="margin-top:12px">
            <div style="font-size:13px;font-weight:800;color:#fef08a">المؤقت الزمني</div>
            <div class="q3-chips">
              <button class="q3-chip ${compOpts.timer === 15 ? 'active' : ''}" data-tm="15">⚡ سريع 15ث</button>
              <button class="q3-chip ${compOpts.timer === 25 ? 'active' : ''}" data-tm="25">⏱️ متوازن 25ث</button>
              <button class="q3-chip ${compOpts.timer === 0 ? 'active' : ''}" data-tm="0">♾️ بدون وقت</button>
            </div>
          </div>
        </div>

        <button class="q3-btn q3-btn-green" id="q3-c-start" style="width:100%;min-height:56px;font-size:18px;margin-top:14px">
          🚀 ابدأ المسابقة الآن
        </button>

        <div class="q3-glass-box" style="display:flex;justify-content:space-around;text-align:center">
          <div><div style="font-size:20px;font-weight:900;color:#fde047">${save.bestSolo}</div><small style="color:#cbd5e1">أعلى نقاط فردية</small></div>
          <div><div style="font-size:20px;font-weight:900;color:#4ade80">${save.bestSoloAcc}%</div><small style="color:#cbd5e1">أفضل دقة</small></div>
          <div><div style="font-size:20px;font-weight:900;color:#38bdf8">${save.duelsPlayed}</div><small style="color:#cbd5e1">منافسات لاعبين</small></div>
        </div>
      </div>
    </div>`;

  root.querySelector('#q3-c-back').onclick = () => { SFX.tap(); renderMap(); };
  root.querySelector('#q3-m-solo').onclick = () => { SFX.tap(); compOpts.mode = 'solo'; renderContestMenu(); };
  root.querySelector('#q3-m-duel').onclick = () => { SFX.tap(); compOpts.mode = 'duel'; renderContestMenu(); };
  const p1In = root.querySelector('#q3-p1-in');
  const p2In = root.querySelector('#q3-p2-in');
  if (p1In) p1In.oninput = () => { compOpts.p1 = p1In.value || 'اللاعب 1'; };
  if (p2In) p2In.oninput = () => { compOpts.p2 = p2In.value || 'اللاعب 2'; };

  root.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { SFX.tap(); compOpts.cat = b.dataset.cat; renderContestMenu(); });
  root.querySelectorAll('[data-qt]').forEach(b => b.onclick = () => { SFX.tap(); compOpts.qtype = b.dataset.qt; renderContestMenu(); });
  root.querySelectorAll('[data-cnt]').forEach(b => b.onclick = () => { SFX.tap(); compOpts.count = Number(b.dataset.cnt); renderContestMenu(); });
  root.querySelectorAll('[data-tm]').forEach(b => b.onclick = () => { SFX.tap(); compOpts.timer = Number(b.dataset.tm); renderContestMenu(); });

  root.querySelector('#q3-c-start').onclick = () => {
    SFX.unlock();
    let pool = BANK.filter(q => (compOpts.cat === 'الكل' || q.cat === compOpts.cat) && (compOpts.qtype === 'all' || q.type === compOpts.qtype));
    if (pool.length < compOpts.count) {
      const extra = BANK.filter(q => !pool.includes(q));
      pool = [...shuffle(pool), ...shuffle(extra)];
    } else {
      pool = shuffle(pool);
    }
    const qs = pool.slice(0, compOpts.count);
    startContestSession({
      isDaily: false,
      duel: compOpts.mode === 'duel',
      timer: compOpts.timer,
      names: [compOpts.p1 || 'اللاعب 1', compOpts.p2 || 'اللاعب 2'],
      qs
    });
  };
}

function startDailyChallenge() {
  const key = todayKey();
  const rng = seededRng('tyk3-daily-' + key);
  const qs = shuffle(BANK, rng).slice(0, 8);
  startContestSession({
    isDaily: true,
    duel: false,
    timer: 25,
    names: [save.name || 'المستكشف', ''],
    qs
  });
}

function startContestSession(cfg) {
  stopLoop();
  view = 'contest';
  contestState = {
    ...cfg,
    i: 0,
    scores: [0, 0],
    correct: [0, 0],
    streaks: [0, 0],
    jokers: [2, 2],
    hints: [2, 2]
  };
  renderContestQuestion();
}

function renderContestQuestion() {
  const c = contestState;
  const q = c.qs[c.i];
  const p = c.duel ? (c.i % 2) : 0;
  const catInfo = CAT_META[q.cat] || { icon: '💡', color: '#2563eb', bg: '#dbeafe' };
  const isTF = q.type === 'tf';
  const opts = isTF ? ['صحيح', 'خطأ'] : shuffle(q.o);
  const letters = ['أ', 'ب', 'ج', 'د'];
  let timeLeft = c.timer || 999;
  let answered = false;

  const headerTitle = c.isDaily ? '⚡ التحدي اليومي' : c.duel ? '⚔️ منافسة لاعبين' : '🏆 المسابقة الثقافية';
  const duelBar = c.duel ? `
    <div class="q3-duel-bar">
      <div class="q3-duel-p ${p === 0 ? 'turn' : ''}">
        <img alt="" src="${ART_DATA['explorer-tariq'] || ''}">
        <div><strong>${esc(c.names[0])}</strong><b>${c.scores[0]}</b></div>
      </div>
      <div style="font-weight:900;color:#fde047;font-size:15px">VS</div>
      <div class="q3-duel-p ${p === 1 ? 'turn' : ''}">
        <img alt="" src="${ART_DATA['explorer-layla'] || ''}">
        <div><strong>${esc(c.names[1])}</strong><b>${c.scores[1]}</b></div>
      </div>
    </div>` : `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
      <span class="q3-stage-pill">السؤال ${c.i + 1} / ${c.qs.length}</span>
      ${c.streaks[0] >= 2 ? `<span class="q3-streak-badge">🔥 ×${c.streaks[0]}</span>` : ''}
      <span class="q3-coin-pill">⭐ ${c.scores[0]} نقطة</span>
    </div>`;

  root.innerHTML = `
    <div class="q3-panel-scroll">
      <div class="q3-panel-inner">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
          <button class="q3-btn q3-btn-pink q3-btn-sm" id="q3-cq-exit">إنهاء ✕</button>
          <strong style="color:#fef08a;font-size:16px">${headerTitle}</strong>
          <span style="font-size:13px;font-weight:800;color:#cbd5e1">${c.i + 1}/${c.qs.length}</span>
        </div>
        ${duelBar}
        <div class="q3-card" style="margin:0 auto">
          <div class="q3-qhead">
            <span class="q3-cat-chip" style="color:${catInfo.color};background:${catInfo.bg}">${catInfo.icon} ${esc(q.cat)}</span>
            ${c.duel ? `<span class="q3-key-chip">دور: ${esc(c.names[p])}</span>` : `<span class="q3-key-chip">${isTF ? 'صح أم خطأ' : 'اختيار من متعدد'}</span>`}
          </div>
          ${c.timer > 0 ? '<div class="q3-timer-wrap"><div class="q3-timer-fill" id="q3-ctfill"></div></div>' : ''}
          <h2 class="q3-qtext">${esc(q.q)}</h2>
          <div class="q3-lifelines">
            ${isTF ? '' : `<button class="q3-ll-btn" id="q3-cll-j" ${c.jokers[p] <= 0 ? 'disabled' : ''}>🃏 جوكر <span class="cost">${c.jokers[p]}</span></button>`}
            <button class="q3-ll-btn" id="q3-cll-h" ${c.hints[p] <= 0 ? 'disabled' : ''}>💡 تلميح <span class="cost">${c.hints[p]}</span></button>
          </div>
          <div class="q3-hint-box" id="q3-chint" hidden></div>
          <div class="q3-opts ${isTF ? 'tf-grid' : ''}">
            ${opts.map((opt, idx) => {
              const tfCls = isTF ? (opt === 'صحيح' ? 'tf-true' : 'tf-false') : '';
              const badge = isTF ? (opt === 'صحيح' ? '✓' : '✗') : letters[idx];
              return `<button class="q3-opt ${tfCls}" data-val="${esc(opt)}"><span class="opt-badge">${badge}</span><span>${esc(opt)}</span></button>`;
            }).join('')}
          </div>
          <div id="q3-cexp"></div>
          <button class="q3-btn q3-btn-green" id="q3-cnext" style="width:100%;margin-top:12px" hidden>السؤال التالي ◀</button>
        </div>
      </div>
    </div>`;

  root.querySelector('#q3-cq-exit').onclick = () => {
    SFX.tap();
    stopLoop();
    c.isDaily ? renderMap() : renderContestMenu();
  };

  if (timerInterval) clearInterval(timerInterval);
  if (c.timer > 0) {
    const tf = root.querySelector('#q3-ctfill');
    let lastS = c.timer;
    timerInterval = setInterval(() => {
      if (answered) return;
      timeLeft -= 0.1;
      tf.style.width = (clamp(timeLeft / c.timer, 0, 1) * 100) + '%';
      if (timeLeft <= 6) {
        tf.classList.add('low');
        const cs = Math.ceil(timeLeft);
        if (cs < lastS && cs > 0) SFX.tick();
        lastS = cs;
      }
      if (timeLeft <= 0) { clearInterval(timerInterval); pick(null, true); }
    }, 100);
  }

  const jb = root.querySelector('#q3-cll-j');
  if (jb) {
    jb.onclick = () => {
      if (answered || c.jokers[p] <= 0) return;
      c.jokers[p]--;
      jb.disabled = true;
      SFX.lifeline();
      const wrongs = shuffle([...root.querySelectorAll('.q3-opt')].filter(b => b.dataset.val !== q.o[0])).slice(0, 2);
      wrongs.forEach(b => { b.classList.add('eliminated'); b.disabled = true; });
    };
  }
  const hb = root.querySelector('#q3-cll-h');
  hb.onclick = () => {
    if (answered || c.hints[p] <= 0) return;
    c.hints[p]--;
    hb.disabled = true;
    SFX.lifeline();
    const hs = root.querySelector('#q3-chint');
    hs.hidden = false;
    hs.textContent = '💡 تلميح: ' + q.hint;
  };

  function pick(val, timedOut = false) {
    if (answered) return;
    answered = true;
    clearInterval(timerInterval);
    save.totalAnswered++;
    const ok = !timedOut && val === q.o[0];
    root.querySelectorAll('.q3-opt').forEach(b => {
      b.disabled = true;
      if (b.dataset.val === q.o[0]) b.classList.add('ok');
      else if (b.dataset.val === val) b.classList.add('bad');
    });

    const exp = root.querySelector('#q3-cexp');
    if (ok) {
      save.totalCorrect++;
      c.correct[p]++;
      c.streaks[p]++;
      const sp = c.timer > 0 ? Math.round(clamp(timeLeft, 0, c.timer) * 3) : 20;
      const pts = 100 + sp + (c.streaks[p] >= 2 ? c.streaks[p] * 20 : 0);
      c.scores[p] += pts;
      SFX.correct(c.streaks[p]);
      exp.innerHTML = `<div class="q3-exp good"><strong>🎉 إجابة رائعة! +${pts} نقطة</strong>${esc(q.exp)}</div>`;
    } else {
      c.streaks[p] = 0;
      SFX.wrong();
      exp.innerHTML = `<div class="q3-exp bad"><strong>${timedOut ? '⏱️ انتهى الوقت!' : '❌ إجابة خاطئة'} — الصحيح: ${esc(q.o[0])}</strong>${esc(q.exp)}</div>`;
    }

    const nb = root.querySelector('#q3-cnext');
    nb.hidden = false;
    nb.textContent = c.i === c.qs.length - 1 ? '🏆 عرض النتيجة النهائية' : 'السؤال التالي ◀';
    nb.onclick = () => {
      SFX.tap();
      if (++c.i >= c.qs.length) renderContestResult();
      else renderContestQuestion();
    };
  }

  root.querySelectorAll('.q3-opt').forEach(b => b.onclick = () => pick(b.dataset.val, false));
}

function renderContestResult() {
  stopLoop();
  view = 'contestResult';
  SFX.win();
  const c = contestState;
  let rewardCoins = Math.round((c.correct[0] + c.correct[1]) * 12);
  let headline = 'أحسنت! انتهت المسابقة';

  if (c.isDaily) {
    const td = todayKey();
    if (save.dailyDone !== td) {
      save.dailyDone = td;
      save.dailyStreak = (save.dailyStreak || 0) + 1;
      rewardCoins += 150;
    }
    headline = '⚡ اكتمل التحدي اليومي!';
  } else if (c.duel) {
    save.duelsPlayed++;
    headline = c.scores[0] === c.scores[1]
      ? '🤝 تعادل مثير!'
      : `🏆 الفائز: ${c.scores[0] > c.scores[1] ? c.names[0] : c.names[1]}!`;
  } else {
    const acc = Math.round((c.correct[0] / c.qs.length) * 100);
    save.bestSolo = Math.max(save.bestSolo, c.scores[0]);
    save.bestSoloAcc = Math.max(save.bestSoloAcc, acc);
    headline = acc >= 85 ? '🏆 أداء استثنائي!' : acc >= 60 ? '🌟 نتيجة مميزة!' : '👏 محاولة جيدة!';
  }
  save.coins += rewardCoins;
  persist();

  root.innerHTML = `
    <div class="q3-panel-scroll">
      <div class="q3-panel-inner" style="padding-top:24px">
        <div class="q3-card" style="text-align:center;background:linear-gradient(180deg,#fffef7,#fef3c7)">
          <div style="font-size:52px">🏆</div>
          <h2 style="margin:6px 0;font-size:24px;color:#0f172a">${esc(headline)}</h2>
          ${c.duel ? `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0">
              <div style="background:#fff;border:2.5px solid ${c.scores[0] >= c.scores[1] ? '#22c55e' : '#cbd5e1'};border-radius:18px;padding:12px">
                <strong style="font-size:16px">${esc(c.names[0])}</strong>
                <div style="font-size:28px;font-weight:900;color:#d97706">${c.scores[0]}</div>
                <small style="color:#475569;font-weight:700">${c.correct[0]} إجابة صحيحة</small>
              </div>
              <div style="background:#fff;border:2.5px solid ${c.scores[1] >= c.scores[0] ? '#22c55e' : '#cbd5e1'};border-radius:18px;padding:12px">
                <strong style="font-size:16px">${esc(c.names[1])}</strong>
                <div style="font-size:28px;font-weight:900;color:#7c3aed">${c.scores[1]}</div>
                <small style="color:#475569;font-weight:700">${c.correct[1]} إجابة صحيحة</small>
              </div>
            </div>` : `
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0">
              <div style="background:#fff;border:2px solid #fde68a;border-radius:16px;padding:10px">
                <div style="font-size:22px;font-weight:900;color:#2563eb">${c.scores[0]}</div>
                <small style="color:#64748b;font-weight:700">النقاط</small>
              </div>
              <div style="background:#fff;border:2px solid #fde68a;border-radius:16px;padding:10px">
                <div style="font-size:22px;font-weight:900;color:#16a34a">${c.correct[0]}/${c.qs.length}</div>
                <small style="color:#64748b;font-weight:700">صحيحة</small>
              </div>
              <div style="background:#fff;border:2px solid #fde68a;border-radius:16px;padding:10px">
                <div style="font-size:22px;font-weight:900;color:#d97706">+${rewardCoins} 🪙</div>
                <small style="color:#64748b;font-weight:700">مكافأة</small>
              </div>
            </div>`}
          <div style="display:flex;flex-direction:column;gap:9px;margin-top:12px">
            <button class="q3-btn q3-btn-green" id="q3-cr-again" style="width:100%">العب جولة جديدة 🔄</button>
            <button class="q3-btn q3-btn-blue" id="q3-cr-map" style="width:100%">العودة إلى خريطة العوالم 🗺️</button>
          </div>
        </div>
      </div>
    </div>`;

  root.querySelector('#q3-cr-again').onclick = () => {
    SFX.tap();
    c.isDaily ? renderContestMenu() : renderContestMenu();
  };
  root.querySelector('#q3-cr-map').onclick = () => { SFX.tap(); renderMap(); };
}

// اختصار Escape للعودة
window.addEventListener('keydown', e => {
  if (!isOpen) return;
  if (e.key === 'Escape') {
    e.stopImmediatePropagation();
    if (view === 'map') goHome();
    else renderMap();
  }
}, true);

// واجهة التشغيل العامة
window.__adventure3 = {
  open() {
    isOpen = true;
    root.hidden = false;
    renderMap();
  },
  close() {
    stopLoop();
    isOpen = false;
    root.hidden = true;
  },
  get active() { return isOpen; },
  worlds: WORLDS,
  questionCount: BANK.length
};
})();
