// ข้อมูลร้านและรายการรถ แก้ไฟล์นี้ไฟล์เดียว หน้าเว็บจะเปลี่ยนตาม
// ช่องไหนเว้นว่างไว้ '' หน้าเว็บจะไม่แสดงช่องนั้น

const SHOP = {
  phone: '062-243-8965',
  line: '',      // ไลน์ไอดี เช่น '@xxxx'
  email: 'chaiyarot8965@icloud.com',
  address: '137/10 ม.5 ต.เกาะแต้ว อ.เมือง จ.สงขลา 90000',
  // ตำแหน่งบนแผนที่: ใส่ที่อยู่ หรือพิกัดจาก Google Maps เช่น '7.1234,100.5678' ซึ่งแม่นกว่า
  // วิธีดูพิกัด: คลิกขวาที่หมุดร้านใน Google Maps แล้วกดตัวเลขบรรทัดแรกเพื่อคัดลอก
  location: '137/10 หมู่ 5 ตำบลเกาะแต้ว อำเภอเมืองสงขลา จังหวัดสงขลา 90000',
  reviews: 'แนะนำ 100% จาก 6 รีวิวบน Facebook', // ตัวเลขจากเพจ อัปเดตเองเมื่อเปลี่ยน
  hours: '',     // เวลาเปิดปิด
};

// บริการของร้าน
const SERVICES = ['รับซื้อรถมือสอง', 'รับเทิร์นรถยนต์', 'แลกเปลี่ยนรถยนต์', 'จัดไฟแนนซ์'];

// โปรโมชั่น หมดโปรแล้วเปลี่ยน show เป็น false
const PROMO = {
  show: true,
  title: 'ซื้อรถยนต์ 1 คัน\nแถมมอเตอร์ไซค์ 1 คัน',
  detail: 'โปรโมชั่นต้อนรับปีใหม่ รับมอเตอร์ไซค์พร้อมเล่มทะเบียน',
  terms: 'สอบถามรถที่ร่วมรายการและเงื่อนไขกับร้านก่อนจอง',
  photo: 'promo.jpg',
  poster: 'promo-poster.jpg',
};

// วิดีโอจาก Facebook ใส่ลิงก์เพิ่มได้ ใส่ title เป็นชื่อคลิปได้
// ลิงก์เต็มแบบ https://www.facebook.com/reel/ตัวเลข จะเล่นในหน้าเว็บได้เลย ลิงก์แบบ /share/ จะเป็นปุ่มเปิดไป Facebook
const VIDEOS = [
  { url: 'https://www.facebook.com/share/r/19uJA2VyRn/', title: '' },
  { url: 'https://www.facebook.com/share/r/1ARWEHMAgD/', title: '' },
];

// รถหนึ่งคันคือหนึ่งก้อน { ... } คั่นแต่ละคันด้วยจุลภาค
// id คือชื่อในลิงก์ของรถคันนั้น ใช้ภาษาอังกฤษและห้ามซ้ำกัน เช่น .../chairoj-usecar/#car-yaris-2015
// อัปโหลดรูปไว้ในโฟลเดอร์ cars/ แล้วใส่ชื่อไฟล์ใน photos รูปแรกคือรูปใหญ่
// จุดเด่นของรถใส่ใน points ได้หลายข้อ
// ขายแล้วให้เปลี่ยน sold เป็น true
const CARS = [
  {
    id: 'dmax-2018',
    name: 'Isuzu D-Max Cab4 1.9 Ddi',
    type: 'กระบะ 4 ประตู',  // ใช้กับปุ่มเลือกแบบรถ
    engine: '1.9 ลิตร ดีเซล',
    gear: 'ธรรมดา',
    color: '',
    price: '385,000',
    model: '2018',
    registered: '',
    km: '78,818',       // จากรูปหน้าปัด
    warranty: '',
    points: ['รถบ้าน มือเดียวป้ายแดง', 'รถจอดที่สงขลา'],
    finance: 'ดาวน์ 50,000 บาท ผ่อนเดือนละ 5,000 กว่าบาท',  // ตัวอย่างค่างวดจากร้าน
    sold: false,
    photos: ['cars/dmax-front.jpg', 'cars/dmax-front-right.jpg', 'cars/dmax-left.jpg', 'cars/dmax-rear-left.jpg', 'cars/dmax-rear-right.jpg', 'cars/dmax-rear.jpg', 'cars/dmax-nose.jpg', 'cars/dmax-driver.jpg', 'cars/dmax-dash.jpg', 'cars/dmax-odometer.jpg', 'cars/dmax-gear.jpg', 'cars/dmax-cabin.jpg', 'cars/dmax-cabin-2.jpg', 'cars/dmax-back-seat.jpg', 'cars/dmax-back-seat-2.jpg'],
  },
  {
    id: 'yaris-2015',
    name: 'Toyota Yaris 1.2 เกียร์ AT',
    type: 'แฮทช์แบ็ก',  // ใช้กับปุ่มเลือกแบบรถ
    engine: '1.2 ลิตร',
    gear: 'อัตโนมัติ',
    color: 'ขาว',
    price: '249,000',
    model: '2015',      // รุ่นปี
    registered: '2016', // ปีที่จดทะเบียน
    km: '140,000',
    warranty: 'เครื่องยนต์และเกียร์ 3 เดือน',
    sold: false,
    photos: ['cars/yaris-front.jpg', 'cars/yaris-side.jpg', 'cars/yaris-rear-left.jpg', 'cars/yaris-rear.jpg', 'cars/yaris-front-wheel.jpg', 'cars/yaris-engine.jpg', 'cars/yaris-cabin.jpg', 'cars/yaris-door.jpg'],
  },
  {
    id: 'vios-2011',
    name: 'Toyota Vios 1.5 E เกียร์ออโต้',
    type: 'รถเก๋ง',
    engine: '1.5 ลิตร',
    gear: 'อัตโนมัติ',
    color: 'ขาว',
    price: '159,000',
    model: '2011',
    registered: '',
    km: '',             // ยังไม่ได้รับเลขไมล์
    warranty: '',
    points: ['รถบ้าน ประวัติดี', 'ไม่มีชนหนักหรือน้ำท่วม', 'น็อตไม่ขยับ', 'ขับดี ไม่มีสะดุด', 'เครื่องเสียงหน้าจอสัมผัส', 'เบาะหนังสีดำ แอร์เย็น', 'สเกิร์ตรอบคัน พร้อมล้อแม็ก', 'ต่อ พ.ร.บ. และภาษีเรียบร้อย'],
    sold: false,
    photos: ['cars/vios-front.jpg', 'cars/vios-front-right.jpg', 'cars/vios-left.jpg', 'cars/vios-right.jpg', 'cars/vios-rear-left.jpg', 'cars/vios-rear-right.jpg', 'cars/vios-rear.jpg', 'cars/vios-wheel.jpg', 'cars/vios-engine.jpg', 'cars/vios-cabin.jpg', 'cars/vios-driver.jpg', 'cars/vios-back-seat.jpg'],
  },
];
