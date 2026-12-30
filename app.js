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

/* รูปหน้าร้านหรือรูปรถจริงเป็นพื้นหลังด้านบน */
if (SHOP.cover) {
  $('stage').style.setProperty('--cover', `url("${SHOP.cover}")`);
  $('stage').classList.add('photo');
}

/* รายการรถจาก shop.js */
if (CARS.length) {
  const ul = el('ul', '', 'list');
  for (const c of CARS) {
    const li = el('li', '', c.sold ? 'sold' : '');
    if (c.photo) {
      const im = el('img', '', 'ph');
      Object.assign(im, { src:c.photo, alt:c.name, loading:'lazy' });
      li.append(im);
    } else li.append(el('div', 'ยังไม่มีรูป', 'ph'));
    li.append(el('h3', c.name));
    li.append(el('p', [c.year && 'ปี ' + c.year, c.km && 'วิ่ง ' + c.km + ' กม.'].filter(Boolean).join('  ')));
    if (c.sold) li.append(el('p', 'ขายแล้ว', 'price'));
    else {
      if (c.price) li.append(el('p', c.price + ' บาท', 'price'));
      const a = el('a', 'ถามเรื่องคันนี้');
      a.href = 'https://m.me/ChairojUseCar?text=' + encodeURIComponent(`สวัสดี สนใจ ${c.name}${c.year ? ' ปี ' + c.year : ''} คันนี้ยังอยู่ไหม`);
      a.target = '_blank'; a.rel = 'noopener';
      li.append(a);
    }
    ul.append(li);
  }
  $('stock').replaceChildren(ul);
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
  b.style.left = (+li.dataset.x + 12) / 484 * 100 + '%';
  b.style.top = (+li.dataset.y + 190) / 200 * 100 + '%';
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
