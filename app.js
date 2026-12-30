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

/* เบอร์โทรและบริการ */
const tel = 'tel:' + SHOP.phone.replace(/[^\d+]/g, '');
if (SHOP.phone) for (const a of document.querySelectorAll('[data-phone]')) {
  a.href = tel;
  a.textContent = 'โทร ' + SHOP.phone;
  a.hidden = false;
}
if (SHOP.reviews) { $('reviews').textContent = SHOP.reviews; $('reviews').hidden = false; }
for (const t of SERVICES) {
  const li = el('li'), a = el('a', t);
  a.href = 'https://m.me/ChairojUseCar?text=' + encodeURIComponent('สวัสดี ขอสอบถามเรื่อง' + t);
  a.target = '_blank'; a.rel = 'noopener';
  li.append(a);
  $('services').append(li);
}

/* โปรโมชั่น */
if (PROMO.show) {
  for (const k of ['title', 'detail', 'terms']) $('promo-' + k).textContent = PROMO[k];
  $('promo-photo').src = PROMO.photo;
  $('promo-poster').href = PROMO.poster;
  $('promo-ask').href = 'https://m.me/ChairojUseCar?text=' + encodeURIComponent(`สวัสดี ขอสอบถามโปรโมชั่น${PROMO.title.replace("\n", " ")}`);
  $('promo').hidden = false;
}

/* รายการรถจาก shop.js: หน้าแรกเป็นการ์ด กดแล้วเปิดหน้าของรถคันนั้น */
const link = (text, href, cls) => {
  const a = el('a', text, cls);
  a.href = href;
  if (/^http/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
  return a;
};
const priceText = c => c.sold ? 'ขายแล้ว' : c.price ? c.price + ' บาท' : 'สอบถามราคา';
const photo = (src, alt) => Object.assign(el('img', '', 'ph'), { src, alt, width:1280, height:720 });

if (CARS.length) {
  const ul = el('ul', '', 'list');
  for (const c of CARS) {
    const li = el('li', '', c.sold ? 'sold' : ''), pics = c.photos || [];
    const pic = link('', '#car-' + c.id, 'pic');
    pic.tabIndex = -1;
    pic.setAttribute('aria-hidden', 'true');
    pic.append(pics.length ? photo(pics[0], '') : el('div', 'ยังไม่มีรูป', 'ph'));
    if (pics.length > 1) pic.append(el('span', pics.length + ' รูป', 'count'));
    const go = link('ดูรถคันนี้', '#car-' + c.id, 'btn dark');
    go.setAttribute('aria-label', 'ดูรถคันนี้ ' + c.name);
    li.append(pic, el('h3', c.name),
      el('p', [c.model && 'ปี ' + c.model, c.km && c.km + ' กม.', c.gear && 'เกียร์' + c.gear].filter(Boolean).join(', '), 'facts'),
      el('p', priceText(c), 'price'), go);
    li.dataset.type = c.type || '';
    li.dataset.price = String(c.price || '').replace(/\D/g, '') || 0;
    li.dataset.year = c.model || 0;
    ul.append(li);
  }
  const types = [...new Set(CARS.map(c => c.type).filter(Boolean))], bar = el('div', '', 'filter');
  if (types.length > 1) {
    const set = el('fieldset');
    set.append(el('legend', 'เลือกแบบรถ', 'sr'));
    const chips = el('div', '', 'chips');
    for (const t of ['ทั้งหมด', ...types]) {
      const l = radio('show', t, '', t === 'ทั้งหมด');
      l.append(el('span', t));
      chips.append(l);
    }
    chips.addEventListener('change', e => {
      for (const li of ul.children) li.hidden = e.target.value !== 'ทั้งหมด' && li.dataset.type !== e.target.value;
    });
    set.append(chips);
    bar.append(set);
  }
  if (CARS.length > 1) {
    const l = el('label', '', 'sort'), s = el('select'), start = [...ul.children];
    l.append(el('span', 'เรียงตาม'));
    for (const [v, t] of [['', 'แนะนำ'], ['low', 'ราคาต่ำไปสูง'], ['high', 'ราคาสูงไปต่ำ'], ['new', 'ปีใหม่กว่าก่อน']]) s.append(Object.assign(el('option', t), { value:v }));
    s.addEventListener('change', () => {
      const by = { low:(a, b) => a.dataset.price - b.dataset.price, high:(a, b) => b.dataset.price - a.dataset.price, new:(a, b) => b.dataset.year - a.dataset.year }[s.value];
      ul.append(...(by ? [...start].sort(by) : start));
    });
    l.append(s);
    bar.append(l);
  }
  const more = el('p', '', 'more');
  more.append(link('ดูรถคันอื่นบนเพจ Facebook', 'https://www.facebook.com/ChairojUseCar'));
  $('stock').replaceChildren(bar, ul, more);
}

function gallery(c) {
  const box = el('div', '', 'gallery'), n = c.photos.length;
  let at = 0;
  const main = photo(c.photos[0], ''), frame = el('div', '', 'frame'), row = el('div', '', 'thumbs'), count = el('span', '', 'count');
  function show(i) {
    at = (i + n) % n;
    main.src = c.photos[at];
    main.alt = `${c.name} รูปที่ ${at + 1} จาก ${n}`;
    count.textContent = `${at + 1} / ${n}`;
    [...row.children].forEach((x, k) => x.setAttribute('aria-pressed', k === at));
  }
  frame.append(main);
  if (n > 1) {
    for (const [cls, label, step] of [['prev', 'รูปก่อนหน้า', -1], ['next', 'รูปถัดไป', 1]]) {
      const b = el('button', '', 'step ' + cls);
      b.type = 'button';
      b.setAttribute('aria-label', label);
      b.addEventListener('click', () => show(at + step));
      frame.append(b);
    }
    frame.append(count);
    c.photos.forEach((src, i) => {
      const b = el('button');
      b.type = 'button';
      b.setAttribute('aria-label', `ดูรูปที่ ${i + 1}`);
      b.append(Object.assign(el('img'), { src, alt:'', width:160, height:120 }));
      b.addEventListener('click', () => show(i));
      row.append(b);
    });
    let x0 = null;
    frame.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive:true });
    frame.addEventListener('touchend', e => {
      const d = e.changedTouches[0].clientX - x0;
      if (Math.abs(d) > 40) show(at + (d < 0 ? 1 : -1));
    });
  }
  box.append(frame, row);
  show(0);
  return box;
}

function carPage(c) {
  const info = el('div', '', 'info'), dl = el('dl'), body = el('div', '', 'detail');
  const h = el('h1', c.name);
  h.tabIndex = -1;
  info.append(h, el('p', priceText(c), 'price'));
  for (const [k, v] of [['รุ่นปี', c.model], ['จดทะเบียนปี', c.registered], ['ใช้งานมา', c.km && c.km + ' กม.'], ['แบบรถ', c.type], ['เครื่องยนต์', c.engine], ['เกียร์', c.gear], ['สี', c.color], ['รับประกัน', c.warranty]]) {
    if (!v) continue;
    const d = el('div');
    d.append(el('dt', k), el('dd', v));
    dl.append(d);
  }
  if (dl.children.length) info.append(dl);
  if (c.points && c.points.length) {
    const pl = el('ul', '', 'points');
    c.points.forEach(t => pl.append(el('li', t)));
    info.append(el('h2', 'รายละเอียด'), pl);
  }
  if (!c.sold) {
    info.append(link('ถามเรื่องคันนี้ทาง Messenger', 'https://m.me/ChairojUseCar?text=' + encodeURIComponent(`สวัสดี สนใจ ${c.name}${c.model ? ' ปี ' + c.model : ''} คันนี้ยังอยู่ไหม`), 'btn'));
    if (SHOP.phone) info.append(link('โทร ' + SHOP.phone, tel, 'btn dark'));
    const p = +String(c.price || '').replace(/\D/g, '');
    if (p) {
      const l = link('คำนวณค่างวดคันนี้', '#loan', 'calc');
      l.addEventListener('click', () => { $('price').value = p; loan(); });
      info.append(l);
    }
  }
  body.append(c.photos && c.photos.length ? gallery(c) : el('div', 'ยังไม่มีรูป', 'ph'), info);
  const out = [link('กลับไปดูรถทั้งหมด', '#cars', 'back'), body];
  const others = CARS.filter(x => x !== c && !x.sold).slice(0, 3);
  if (others.length) {
    const nav = el('div', '', 'others');
    nav.append(el('h2', 'รถคันอื่น'));
    for (const o of others) {
      const a = link('', '#car-' + o.id), t = el('span');
      if (o.photos && o.photos.length) a.append(photo(o.photos[0], ''));
      t.append(el('strong', o.name), el('span', priceText(o)));
      a.append(t);
      nav.append(a);
    }
    out.push(nav);
  }
  $('carview').replaceChildren(...out);
  return h;
}

const siteTitle = document.title;
function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  const c = id.startsWith('car-') && CARS.find(x => 'car-' + x.id === id);
  const wasCar = !$('carview').hidden;
  $('home').hidden = !!c;
  $('carview').hidden = !c;
  document.title = c ? `${c.name} | ชัยโรจน์ ยูสคาร์` : siteTitle;
  if (c) {
    const h = carPage(c);
    scrollTo({ top:0, behavior:'instant' });
    if (window.routed) h.focus({ preventScroll:true });
  } else if (wasCar) {
    const t = id && $(id);
    if (t) t.scrollIntoView({ behavior:'instant' }); else scrollTo({ top:0, behavior:'instant' });
  }
  window.routed = true;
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
contact('โทร', SHOP.phone, tel);
contact('ไลน์', SHOP.line, 'https://line.me/R/ti/p/' + (SHOP.line[0] === '@' ? '' : '~') + encodeURIComponent(SHOP.line));
contact('เวลาเปิด', SHOP.hours);
contact('ที่อยู่', SHOP.address);

/* แผนที่ แสดงเมื่อใส่ location ใน shop.js แล้ว */
if (SHOP.location) {
  const q = encodeURIComponent(SHOP.location);
  $('gmap').src = `https://www.google.com/maps?q=${q}&z=16&hl=th&output=embed`;
  $('go').href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  $('addr').textContent = SHOP.address;
  $('way').hidden = $('nav-way').hidden = false;
}

addEventListener('hashchange', route);
route();
