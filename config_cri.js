// ตั้งค่าของระบบ Check-in RNO CRI (เชียงราย + พะเยา) — แก้ไฟล์นี้ไฟล์เดียว
var UNIT={
  name:'RNO CRI',

  // ที่อยู่ Firebase Realtime Database ของ CRI (โปรเจกต์ rno-cri-checkin)
  dbUrl:'https://rno-cri-checkin-default-rtdb.asia-southeast1.firebasedatabase.app',

  // รหัส admin สำหรับยกเลิกการลา (ใช้รหัสเดียวกับระบบ CMI ตามที่เจ้าของระบบกำหนด)
  adminPw:'560225',

  graceMin:5,        // เผื่อเวลา (นาที) หลังเริ่มกะ ก่อนนับว่าสาย

  // ออฟฟิศที่ต้อง Check-in (ล็อกรัศมี radius เมตร) — ระบบเลือกให้ตามทีม: ทีม CRI-… ใช้ออฟฟิศ CRI, ทีม PYO-… ใช้ออฟฟิศ PYO
  radius:100,
  offices:{
    CRI:{name:'ออฟฟิศเชียงราย',lat:19.915771,lng:99.846164},
    PYO:{name:'ออฟฟิศพะเยา',lat:19.16299,lng:99.91270}
  },

  // โซนที่ทีมวนกันรับผิดชอบ (ให้ทีมเลือกเองทุกวัน ไม่เกี่ยวกับพิกัด) — v = ค่าที่บันทึก, l = ข้อความที่แสดง
  zones:{
    CRI:[{v:'Plan1'},{v:'Plan2'},{v:'CRI1'},{v:'CRI2'},{v:'MSI'},{v:'CKG'},{v:'N',l:'N (กะดึก ดูแลทั้งหมด)'}],
    PYO:[{v:'Plan'},{v:'PYO1'},{v:'PYO2'},{v:'CKM'},{v:'N',l:'N (กะดึก ดูแลทั้งหมด)'}]
  },

  // กะทำงาน — start = เวลาเริ่มกะ, overnight:true = กะที่ข้ามเที่ยงคืน
  shifts:[
    {v:'08:30 - 17:30',l:'☀️ DAY SHIFT',ic:'☀️',start:'08:30'},
    {v:'08:30 - 20:30',l:'🌆 DAY SHIFT',ic:'🌆',start:'08:30'},
    {v:'20:30 - 08:30',l:'🌙 NIGHT SHIFT',ic:'🌙',start:'20:30',overnight:true}
  ],

  // ตัวเลือกเหตุผลมาสาย (อันสุดท้ายต้องขึ้นต้นด้วย "อื่นๆ")
  lateReasons:['พักหลังทำ OT','ปฏิบัติงานนอกพื้นที่ / ตามที่ได้รับมอบหมาย','อื่นๆ (ระบุ)']
};
