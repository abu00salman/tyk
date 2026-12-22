/* الواجهة الرئيسية الموحّدة — اختبر معلوماتك 1 (كلاسيك) + 2 (كلاسيك) + 3 (الإصدار الحديث الجديد) */
(() => {
'use strict';

const css = document.createElement('style');
css.textContent = `
#rs-home{
  position:fixed;inset:0;z-index:1100;overflow-y:auto;-webkit-overflow-scrolling:touch;
  direction:rtl;color:#fff;font-family:Cairo,Tahoma,Arial,sans-serif;
  background:radial-gradient(ellipse at 50% -10%,#2563eb 0%,#142850 42%,#091224 100%);
  box-sizing:border-box;
  padding:calc(env(safe-area-inset-top,0px) + 16px) max(16px,env(safe-area-inset-right,0px)) calc(env(safe-area-inset-bottom,0px) + 18px) max(16px,env(safe-area-inset-left,0px));
}
#rs-home[hidden]{display:none!important}
#rs-home *{box-sizing:border-box}
#rs-home .rs-wrap{
  max-width:560px;margin:0 auto;min-height:100%;
  display:flex;flex-direction:column;justify-content:center;gap:14px;
}
#rs-home .rs-brand{text-align:center;margin:2px 0 6px}
#rs-home .rs-brand h1{
  margin:0;font-family:"Reem Kufi",Cairo,Arial,sans-serif;
  font-size:clamp(34px,8.5vw,52px);line-height:1.25;
  background:linear-gradient(180deg,#fff7c2 0%,#fbbf24 55%,#d97706 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 4px 0 rgba(120,53,15,0.85)) drop-shadow(0 10px 22px rgba(0,0,0,0.45));
}
#rs-home .rs-brand p{
  margin:6px 0 0;font-size:14px;font-weight:700;color:#bfdbfe;
}
#rs-home .rs-list{display:flex;flex-direction:column;gap:14px}

#rs-home .rs-card{
  position:relative;isolation:isolate;display:flex;direction:rtl;align-items:stretch;
  width:100%;min-height:138px;padding:0;border-radius:26px;overflow:hidden;
  border:2.5px solid rgba(255,255,255,0.28);color:#fff;text-align:right;
  font-family:inherit;cursor:pointer;touch-action:manipulation;
  box-shadow:0 7px 0 rgba(0,0,0,0.32),0 14px 28px rgba(0,0,0,0.35),inset 0 2px 0 rgba(255,255,255,0.28);
  transition:transform .14s cubic-bezier(.34,1.56,.64,1),box-shadow .14s;
}
#rs-home .rs-card:active{
  transform:translateY(4px) scale(0.985);
  box-shadow:0 2px 0 rgba(0,0,0,0.32),0 6px 14px rgba(0,0,0,0.3);
}
#rs-home .rs-c1{background:linear-gradient(130deg,#2548a8 0%,#152b69 58%,#0d1b45 100%);border-color:#93c5fd88}
#rs-home .rs-c2{background:linear-gradient(130deg,#9a5c28 0%,#5c3416 58%,#361e0c 100%);border-color:#fcd34d88}
#rs-home .rs-c3{
  background:linear-gradient(130deg,#16a34a 0%,#0f766e 52%,#0c4a6e 100%);
  border:3px solid #fde047;
  box-shadow:0 7px 0 #14532d,0 0 28px rgba(74,222,128,0.28),0 14px 30px rgba(0,0,0,0.42),inset 0 2px 0 rgba(255,255,255,0.45);
}

#rs-home .rs-art{
  position:relative;width:42%;flex-shrink:0;margin:10px 10px 10px 0;
  border-radius:18px;overflow:hidden;background:#0a1533;
  box-shadow:0 5px 14px rgba(0,0,0,0.38);display:flex;align-items:center;justify-content:center;
}
#rs-home .rs-art>img{width:100%;height:100%;object-fit:cover;pointer-events:none}
#rs-home .rs-art-t2 .rs-t2-title{
  position:absolute;width:82%;height:auto;object-fit:contain;
  filter:drop-shadow(0 3px 6px rgba(0,0,0,0.75));
}
#rs-home .rs-art3{
  background-size:cover;background-position:center;border:2px solid rgba(254,240,138,0.65);
}
#rs-home .rs-art3::after{
  content:"";position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(15,23,42,0) 40%,rgba(6,28,42,0.55) 100%);
}
#rs-home .rs-art3 .rs-hero-img{
  position:absolute;bottom:-4px;left:50%;transform:translateX(-50%);
  width:auto;height:94%;object-fit:contain;z-index:2;
  filter:drop-shadow(0 6px 8px rgba(0,0,0,0.5));
}
#rs-home .rs-art3 .rs-key-img{
  position:absolute;top:7px;right:7px;width:32px;height:32px;object-fit:contain;z-index:3;
  filter:drop-shadow(0 3px 5px rgba(0,0,0,0.55));
  animation:rsBob 2.2s ease-in-out infinite;
}
@keyframes rsBob{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-4px) rotate(6deg)}}

#rs-home .rs-info{
  flex:1;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;
  gap:4px;padding:12px 14px 12px 12px;
}
#rs-home .rs-tag{
  display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:999px;
  font-size:10.5px;font-weight:800;margin-bottom:2px;
}
#rs-home .rs-tag-classic{background:rgba(255,255,255,0.14);color:#e2e8f0;border:1px solid rgba(255,255,255,0.22)}
#rs-home .rs-tag-new{
  background:linear-gradient(180deg,#fde047,#f59e0b);color:#451a03;
  border:1.5px solid #fef9c3;box-shadow:0 2px 6px rgba(0,0,0,0.25);
}
#rs-home .rs-info strong{font-size:clamp(19px,5vw,25px);line-height:1.25;font-weight:800;text-shadow:0 2px 3px rgba(0,0,0,0.35)}
#rs-home .rs-info small{font-size:12.5px;font-weight:700;color:#dbeafe;line-height:1.4}
#rs-home .rs-info em{font-style:normal;font-size:12px;font-weight:800;color:#fde68a}
#rs-home .rs-cta{
  display:inline-flex;align-items:center;gap:6px;margin-top:5px;
  padding:5px 13px;border-radius:12px;font-size:13px;font-weight:800;
  background:rgba(255,255,255,0.18);border:1.5px solid rgba(255,255,255,0.3);color:#fff;
}
#rs-home .rs-c3 .rs-cta{
  background:linear-gradient(180deg,#fde047,#f59e0b);color:#451a03;
  border-color:#fef9c3;box-shadow:0 3px 0 #b45309;
}

#rs-home .rs-footer{
  text-align:center;font:700 11px/1.4 Arial,sans-serif;
  letter-spacing:1.6px;color:#93c5fd;opacity:.82;margin-top:4px;
}
#rs-home .rs-loading{
  position:fixed;inset:0;z-index:20;display:grid;place-items:center;
  background:rgba(8,18,38,0.85);backdrop-filter:blur(6px);font-size:18px;font-weight:800;
}
#rs-home .rs-loading[hidden]{display:none}

#rs-classic-return{
  position:fixed;z-index:45;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);
  left:50%;transform:translateX(-50%);
  border:2px solid #fde047;padding:7px 16px;
  background:linear-gradient(180deg,#1e3a8a,#172554);color:#fef08a;
  border-radius:999px;font:800 13px Cairo,Arial,sans-serif;cursor:pointer;
  box-shadow:0 4px 12px rgba(0,0,0,0.45);
}
#rs-classic-return[hidden]{display:none!important}

@media(max-height:760px){
  #rs-home .rs-wrap{gap:10px}
  #rs-home .rs-list{gap:10px}
  #rs-home .rs-card{min-height:120px}
}
`;
document.head.appendChild(css);

const art = window.__Q3Art || {};
const hd = window.ASSETS_HD || {};
const lo = window.ASSETS || {};
const thumb = k => hd[k] || lo[k] || '';

function getQ3Summary() {
  try {
    const s = JSON.parse(localStorage.getItem('tyk-v3-save') || '{}');
    const stars = Object.values(s.stages || {}).reduce((a, x) => a + (x.stars || 0), 0);
    return stars > 0 ? `⭐ ${stars} / 48 نجمة • 4 عوالم و16 مرحلة` : `4 عوالم • 16 مرحلة • ${(window.__Q3Questions || []).length} سؤال`;
  } catch {
    return `4 عوالم • 16 مرحلة • ${(window.__Q3Questions || []).length} سؤال`;
  }
}

const root = document.createElement('main');
root.id = 'rs-home';
root.lang = 'ar';

const backBtn = document.createElement('button');
backBtn.id = 'rs-classic-return';
backBtn.textContent = '◀ العودة للرئيسية';
backBtn.hidden = true;

function renderHomeCards() {
  const t2Overlay = thumb('t2/img/mazelogo_745');
  root.innerHTML = `
    <div class="rs-wrap">
      <header class="rs-brand">
        <h1>اختبر معلوماتك</h1>
        <p>اختر الإصدار الذي تفضله وابدأ التحدي</p>
      </header>
      <div class="rs-list">
        <button class="rs-card rs-c1" id="rs-one">
          <span class="rs-art">
            <img alt="" src="${thumb('t1/img/mazelogo_logobit')}">
          </span>
          <span class="rs-info">
            <span class="rs-tag rs-tag-classic">الكلاسيكية</span>
            <strong>اختبر معلوماتك 1</strong>
            <small>معلومات عامة في عشر مواد</small>
            <em>4,116 سؤالًا</em>
            <span class="rs-cta">العب الآن ◀</span>
          </span>
        </button>

        <button class="rs-card rs-c2" id="rs-two">
          <span class="rs-art rs-art-t2">
            <img alt="" src="${thumb('t2/img/mazelogo_logobit')}">
            ${t2Overlay ? `<img class="rs-t2-title" alt="" src="${t2Overlay}">` : ''}
          </span>
          <span class="rs-info">
            <span class="rs-tag rs-tag-classic">الكلاسيكية</span>
            <strong>اختبر معلوماتك 2</strong>
            <small>إسلاميات</small>
            <em>2,157 سؤالًا</em>
            <span class="rs-cta">العب الآن ◀</span>
          </span>
        </button>

        <button class="rs-card rs-c3" id="rs-three">
          <span class="rs-art rs-art3" style="background-image:url(${art['world-forest'] || ''})">
            <img class="rs-hero-img" alt="" src="${art['explorer-tariq'] || ''}">
            <img class="rs-key-img" alt="" src="${art['golden-key'] || ''}">
          </span>
          <span class="rs-info">
            <span class="rs-tag rs-tag-new">✨ جديد وعصري</span>
            <strong>اختبر معلوماتك 3</strong>
            <small>مغامرة البوابات والمسابقة الثقافية</small>
            <em id="rs-q3-stat">${getQ3Summary()}</em>
            <span class="rs-cta">ابدأ المغامرة ◀</span>
          </span>
        </button>
      </div>
      <footer class="rs-footer">RANDOM SELECTION • V3.0.0</footer>
    </div>
    <div class="rs-loading" hidden>جارٍ فتح اللعبة…</div>`;

  root.querySelector('#rs-one').onclick = () => launchClassic('t1');
  root.querySelector('#rs-two').onclick = () => launchClassic('t2');
  root.querySelector('#rs-three').onclick = () => {
    if (!window.__adventure3) return;
    if (window.__Q3Audio) window.__Q3Audio.tap();
    mode = 'adventure';
    hide();
    window.__adventure3.open();
  };
}

document.body.append(root, backBtn);

let mode = 'home';
let busy = false;
let passed = false;
const canvas = document.getElementById('cv');

function show() {
  mode = 'home';
  busy = false;
  renderHomeCards();
  root.hidden = false;
  backBtn.hidden = true;
  if (canvas) canvas.style.visibility = 'hidden';
}

function hide() {
  root.hidden = true;
  backBtn.hidden = true;
}

async function launchClassic(edKey) {
  if (busy) return;
  busy = true;
  const ld = root.querySelector('.rs-loading');
  if (ld) ld.hidden = false;
  let t = window.__tyk;
  for (let i = 0; i < 100 && !t; i++) {
    await new Promise(r => setTimeout(r, 100));
    t = window.__tyk;
  }
  if (!t) {
    busy = false;
    if (ld) ld.hidden = true;
    return;
  }
  mode = 'classic';
  passed = false;
  hide();
  if (canvas) canvas.style.visibility = 'visible';
  try {
    await t.Chooser.pick(edKey);
  } catch {
    show();
  }
}

backBtn.onclick = () => {
  const t = window.__tyk;
  if (t) {
    t.go(t.Chooser);
    t.Chooser.busy = false;
  }
  show();
};

setInterval(() => {
  if (mode !== 'classic') return;
  const t = window.__tyk;
  if (!t) return;
  if (t.scene !== t.Chooser) passed = true;
  if (passed && t.scene === t.Chooser && !t.Chooser.busy) {
    show();
  } else {
    backBtn.hidden = !(t.scene === t.Menu);
  }
}, 180);

window.__appHome = {
  show,
  hide,
  get mode() { return mode; },
  version: '3.0.0'
};

show();
})();
