const $ = id => document.getElementById(id);
const baht = n => Math.round(n).toLocaleString('en-US');
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

/* เลือกแบบรถ */
const TYPES = ['SUV', 'รถเก๋ง', 'แฮทช์แบ็ก', 'รถเล็ก', 'ครอสโอเวอร์', 'PPV', 'กระบะ 4 ประตู', 'กระบะตอนเดียว', 'MPV', 'รถตู้'];
const COLORS = { ขาว:'#FFFFFF', ดำ:'#1F2327', เงิน:'#C6CBD0', แดง:'#C40011', เหลือง:'#FFC42E' };
function radio(name, value, label, checked) {
  const l = el('label'), i = el('input');
  Object.assign(i, { type:'radio', name, value, checked });
  if (label) i.setAttribute('aria-label', label);
  l.append(i);
  return l;
}
for (const t of TYPES) {
  const l = radio('type', t, '', t === 'SUV');
  l.append(el('span', t));
  $('types').append(l);
}
for (const [name, hex] of Object.entries(COLORS)) {
  const l = radio('color', name, 'สี' + name, name === 'ขาว');
  l.title = 'สี' + name;
  l.style.setProperty('--c', hex);
  $('colors').append(l);
}
function pick() {
  const f = new FormData($('pick')), t = f.get('type'), b = $('budget').value;
  const text = `สวัสดี สนใจ${/^[A-Z]/.test(t) ? ' ' : ''}${t} สี${f.get('color')}${b ? ` งบไม่เกิน ${b} บาท` : ''} มีคันไหนแนะนำบ้าง`;
  $('msg').textContent = text;
  $('send').href = 'https://m.me/ChairojUseCar?text=' + encodeURIComponent(text);
}
$('pick').addEventListener('change', pick);
$('pick').addEventListener('submit', e => e.preventDefault());
pick();

/* รูปใหญ่ด้านบน และแถบรถแนะนำ (คันแรกที่ยังไม่ขาย) */
if (SHOP.cover) { $('cover').src = SHOP.cover; $('cover').alt = SHOP.coverAlt || ''; }
const top1 = CARS.find(c => !c.sold);
if (top1) {
  const a = el('a', 'ดูรายละเอียดรถ', 'btn');
  a.href = '#cars';
  const facts = el('p', [top1.model && 'ปี ' + top1.model, top1.km && top1.km + ' กม.'].filter(Boolean).join(', '), 'facts');
  $('feature').append(el('p', top1.name, 'name'), facts, el('p', top1.price ? top1.price + ' บาท' : '', 'price'), a);
} else $('feature').parentElement.remove();

/* โปรโมชั่น */
if (PROMO.show) {
  for (const k of ['title', 'detail', 'terms']) $('promo-' + k).textContent = PROMO[k];
  $('promo-photo').src = PROMO.photo;
  $('promo-poster').href = PROMO.poster;
  $('promo-ask').href = 'https://m.me/ChairojUseCar?text=' + encodeURIComponent(`สวัสดี ขอสอบถามโปรโมชั่น${PROMO.title.replace("\n", " ")}`);
  $('promo').hidden = false;
}

/* รายการรถจาก shop.js */
function gallery(c) {
  const box = el('div', '', 'gallery'), main = el('img', '', 'ph'), n = c.photos.length;
  Object.assign(main, { src:c.photos[0], alt:`${c.name} รูปที่ 1 จาก ${n}`, width:1280, height:720 });
  box.append(main);
  if (n > 1) {
    const row = el('div', '', 'thumbs');
    c.photos.forEach((src, i) => {
      const b = el('button'), im = el('img');
      b.type = 'button';
      b.setAttribute('aria-label', `ดูรูปที่ ${i + 1}`);
      b.setAttribute('aria-pressed', i === 0);
      Object.assign(im, { src, alt:'', loading:'lazy', width:160, height:90 });
      b.append(im);
      b.addEventListener('click', () => {
        main.src = src; main.alt = `${c.name} รูปที่ ${i + 1} จาก ${n}`;
        [...row.children].forEach(x => x.setAttribute('aria-pressed', x === b));
      });
      row.append(b);
    });
    box.append(row);
  }
  return box;
}
if (CARS.length) {
  const ul = el('ul', '', CARS.length > 2 ? 'list grid' : 'list');
  for (const c of CARS) {
    const li = el('li', '', c.sold ? 'sold' : ''), info = el('div', '', 'info');
    li.append(c.photos && c.photos.length ? gallery(c) : el('div', 'ยังไม่มีรูป', 'ph'), info);
    info.append(el('h3', c.name));
    info.append(el('p', c.sold ? 'ขายแล้ว' : c.price ? c.price + ' บาท' : 'สอบถามราคา', 'price'));
    const dl = el('dl');
    for (const [k, v] of [['รุ่นปี', c.model], ['จดทะเบียนปี', c.registered], ['ใช้งานมา', c.km && c.km + ' กม.'], ['รับประกัน', c.warranty]]) {
      if (!v) continue;
      const d = el('div');
      d.append(el('dt', k), el('dd', v));
      dl.append(d);
    }
    if (dl.children.length) info.append(dl);
    if (c.points && c.points.length) {
      const pl = el('ul', '', 'points');
      c.points.forEach(t => pl.append(el('li', t)));
      info.append(pl);
    }
    if (!c.sold) {
      const a = el('a', 'ถามเรื่องคันนี้ทาง Messenger', 'btn');
      a.href = 'https://m.me/ChairojUseCar?text=' + encodeURIComponent(`สวัสดี สนใจ ${c.name}${c.model ? ' ปี ' + c.model : ''} คันนี้ยังอยู่ไหม`);
      a.target = '_blank'; a.rel = 'noopener';
      info.append(a);
      const p = +String(c.price || '').replace(/\D/g, '');
      if (p) {
        const l = el('a', 'ลองคำนวณค่างวดคันนี้', 'calc');
        l.href = '#loan';
        l.addEventListener('click', () => { $('price').value = p; loan(); });
        info.append(l);
      }
    }
    ul.append(li);
  }
  const more = el('p', '', 'more'), a = el('a', 'ดูรถคันอื่นบนเพจ Facebook');
  a.href = 'https://www.facebook.com/ChairojUseCar'; a.target = '_blank'; a.rel = 'noopener';
  more.append(a);
  $('stock').replaceChildren(ul, more);
}

/* ค่างวดแบบดอกเบี้ยคงที่ */
for (const m of [12, 24, 36, 48, 60, 72, 84]) {
  const l = radio('term', m, m + ' เดือน', m === 60);
  l.append(el('span', String(m)));
  $('terms').append(l);
}
function loan() {
  const price = +$('price').value, down = +$('down').value, rate = +$('rate').value;
  const months = +document.querySelector('[name=term]:checked').value;
  const fin = price * (1 - down / 100), int = fin * rate / 100 * months / 12;
  $('price-o').textContent = baht(price) + ' บาท';
  $('down-o').textContent = `${down}% (${baht(price * down / 100)} บาท)`;
  $('rate-o').textContent = rate + '%';
  $('pay').textContent = baht((fin + int) / months);
  $('fin').textContent = baht(fin) + ' บาท';
  $('int').textContent = baht(int) + ' บาท';
}
$('loan').addEventListener('input', loan);
loan();

/* จุดเช็กรอบคัน */
const tips = [...$('tips').children];
const spots = tips.map((li, i) => {
  const b = el('button'), name = li.querySelector('h3').textContent;
  b.type = 'button';
  b.append(el('span', String(i + 1)));
  b.setAttribute('aria-label', `${i + 1} ${name}`);
  b.style.left = li.dataset.x + '%';
  b.style.top = li.dataset.y + '%';
  b.addEventListener('click', () => { show(i); li.scrollIntoView({ block:'nearest', behavior:'smooth' }); });
  $('spots').append(b);
  return b;
});
function show(n) {
  tips.forEach((li, i) => li.classList.toggle('on', i === n));
  spots.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
}
show(0);

/* ช่องทางติดต่อจาก shop.js */
function contact(label, text, href) {
  if (!text) return;
  const d = el('div'), dd = el('dd');
  if (href) { const a = el('a', text); a.href = href; dd.append(a); } else dd.textContent = text;
  d.append(el('dt', label), dd);
  $('contacts').append(d);
}
contact('โทร', SHOP.phone, 'tel:' + SHOP.phone.replace(/[^\d+]/g, ''));
contact('ไลน์', SHOP.line, 'https://line.me/R/ti/p/' + (SHOP.line[0] === '@' ? '' : '~') + encodeURIComponent(SHOP.line));
contact('เวลาเปิด', SHOP.hours);
contact('ที่อยู่', SHOP.address);

/* แผนที่ แสดงเมื่อใส่ location ใน shop.js แล้ว */
if (SHOP.location) {
  const q = encodeURIComponent(SHOP.location.replace(/\s/g, ''));
  $('gmap').src = `https://www.google.com/maps?q=${q}&z=16&hl=th&output=embed`;
  $('go').href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  $('addr').textContent = SHOP.address;
  $('way').hidden = $('nav-way').hidden = false;
}
