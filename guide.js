/* หน้าความรู้เรื่องรถ: ภาษา เมนู และรายการเช็กสภาพที่ติ๊กได้ */
if (SHOP.phone) for (const a of document.querySelectorAll('[data-phone]')) {
  a.href = 'tel:' + SHOP.phone.replace(/[^\d+]/g, '');
  say(a, a.dataset.phone || 'โทร {n}', { n:SHOP.phone });
  a.hidden = false;
}
say($('addr'), SHOP.address);
chat($('moto-ask'), 'สวัสดี ขอสอบถามเรื่อง{x}', { x:'จักรยานยนต์มือสองที่มีขายตอนนี้' });
chat($('check-ask'), 'สวัสดี ขอสอบถามเรื่อง{x}', { x:'เช็กสภาพรถทั่วไป' });

function menu(open) {
  $('menu').setAttribute('aria-expanded', open);
  $('nav').classList.toggle('open', open);
}
$('menu').addEventListener('click', () => menu($('menu').getAttribute('aria-expanded') !== 'true'));
$('nav').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('nav').classList.contains('open')) { menu(false); $('menu').focus(); } });

/* จำข้อที่ติ๊กไว้ในเครื่องของลูกค้าเท่านั้น */
const ticks = [...document.querySelectorAll('.steps input')];
function count() {
  const n = ticks.filter(x => x.checked).length;
  $('prog').value = n;
  $('reset').hidden = !n;
  say($('done'), 'เช็กแล้ว {n} จาก {m} ข้อ', { n, m:ticks.length });
}
function save() {
  count();
  try { localStorage.setItem('ticks', ticks.map(x => +x.checked).join('')); } catch {}
}
try { const old = localStorage.getItem('ticks') || ''; if (old.length === ticks.length) ticks.forEach((x, i) => x.checked = old[i] === '1'); } catch {}
document.querySelector('.steps').addEventListener('change', save);
$('reset').addEventListener('click', () => { for (const x of ticks) x.checked = false; save(); ticks[0].focus(); });
count();

const title = document.title.split(' | ')[0], about = document.querySelector('meta[name=description]').content;
function setLang(l) {
  lang = LANGS.some(x => x[0] === l) ? l : 'th';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ms-Arab' ? 'rtl' : 'ltr';
  $('lang').value = lang;
  translate(document.body);
  pages();
  for (const [a, m] of chats) chat(a, ...m);
  document.title = `${t(title)} | ${t('ชัยโรจน์ ยูสคาร์')}`;
  document.querySelector('meta[name=description]').content = t(about);
}
for (const [v, name] of LANGS) {
  const o = document.createElement('option');
  o.value = v; o.lang = v; o.textContent = name;
  $('lang').append(o);
}
$('lang').addEventListener('change', e => {
  setLang(e.target.value);
  try { localStorage.setItem('lang', lang); } catch {}
  try { history.replaceState(null, '', (lang === 'th' ? location.pathname : '?lang=' + lang) + location.hash); } catch {}
});
let saved = new URLSearchParams(location.search).get('lang');
try { saved = saved || localStorage.getItem('lang'); } catch {}
setLang(saved);
