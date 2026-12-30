// ข้อมูลร้านและรายการรถ แก้ไฟล์นี้ไฟล์เดียว หน้าเว็บจะเปลี่ยนตาม
// ช่องไหนเว้นว่างไว้ '' หน้าเว็บจะไม่แสดงช่องนั้น

const SHOP = {
  phone: '',     // เช่น '08x-xxx-xxxx'
  line: '',      // ไลน์ไอดี เช่น '@xxxx'
  address: '',   // ที่อยู่ร้าน
  // ตำแหน่งร้าน: ใส่พิกัดจาก Google Maps เช่น '13.7563,100.5018' แล้วแผนที่กับปุ่มนำทางจะขึ้นเอง
  // วิธีดูพิกัด: คลิกขวาที่หมุดร้านใน Google Maps แล้วกดตัวเลขบรรทัดแรกเพื่อคัดลอก
  location: '',
  cover: 'cover.jpg',  // รูปใหญ่ด้านบน ใช้รูปแนวนอนที่มีท้องฟ้าหรือพื้นที่ว่างด้านบน
  coverAlt: 'Toyota Yaris สีขาว จอดริมทะเล',
  hours: '',     // เวลาเปิดปิด
};

// โปรโมชั่น หมดโปรแล้วเปลี่ยน show เป็น false
const PROMO = {
  show: true,
  title: 'ซื้อรถยนต์ 1 คัน\nแถมมอเตอร์ไซค์ 1 คัน',
  detail: 'โปรโมชั่นต้อนรับปีใหม่ รับมอเตอร์ไซค์พร้อมเล่มทะเบียน',
  terms: 'สอบถามรถที่ร่วมรายการและเงื่อนไขกับร้านก่อนจอง',
  photo: 'promo.jpg',
  poster: 'promo-poster.jpg',
};

// รถหนึ่งคันคือหนึ่งก้อน { ... } คั่นแต่ละคันด้วยจุลภาค
// อัปโหลดรูปไว้ในโฟลเดอร์ cars/ แล้วใส่ชื่อไฟล์ใน photos รูปแรกคือรูปใหญ่
// จุดเด่นของรถใส่ใน points ได้หลายข้อ
// ขายแล้วให้เปลี่ยน sold เป็น true
const CARS = [
  {
    name: 'Toyota Yaris 1.2 เกียร์ AT',
    price: '249,000',
    model: '2015',      // รุ่นปี
    registered: '2016', // ปีที่จดทะเบียน
    km: '140,000',
    warranty: 'เครื่องยนต์และเกียร์ 3 เดือน',
    sold: false,
    photos: ['cars/yaris-front.jpg', 'cars/yaris-side.jpg', 'cars/yaris-rear-left.jpg', 'cars/yaris-rear.jpg', 'cars/yaris-front-wheel.jpg', 'cars/yaris-engine.jpg', 'cars/yaris-cabin.jpg', 'cars/yaris-door.jpg'],
  },
  {
    name: 'Toyota Vios 1.5 E เกียร์ออโต้',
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
