# ATM Downtime NOC Dashboard (Vercel Receiver)

## โครงสร้างไฟล์ในโปรเจกต์
- `index.html` : หน้าเว็บแสดงผลหลัก (รองรับมือถือและจอคอมพิวเตอร์ อัปเดตอัตโนมัติทุก 60 วินาที)
- `api/sync.js` : API รับข้อมูล JSON จากหน้าเว็บ PHP ภายในและบันทึกลง Vercel Blob
- `api/status.js` : API ดึงข้อมูลล่าสุดจาก Vercel Blob มาแสดงผล (ไม่ต้องแก้ URL ใน `index.html` เอง)
- `package.json` : รายการแพ็กเกจ `@vercel/blob`

## ขั้นตอนการติดตั้งบน Vercel
1. อัปโหลดโฟลเดอร์นี้ขึ้น GitHub หรือ Deploy ผ่าน Vercel CLI (`npx vercel --prod`)
2. ในหน้า Dashboard ของโปรเจกต์บน Vercel ให้ไปที่แท็บ **Storage** -> กด **Create Database** -> เลือก **Blob** -> กด **Connect** เข้ากับโปรเจกต์นี้ (ระบบจะสร้างตัวแปร `BLOB_READ_WRITE_TOKEN` ให้อัตโนมัติ)
3. (แนะนำ) ไปที่ **Settings** -> **Environment Variables** แล้วเพิ่มตัวแปร:
   - Name: `SYNC_SECRET`
   - Value: ตั้งรหัสลับของคุณเอง (ค่าเริ่มต้นคือ `noc-secret-1234`)
4. สั่ง **Redeploy** 1 ครั้งเพื่อให้ค่า Environment Variables มีผลใช้งาน

## โค้ดสำหรับนำไปวางในไฟล์ PHP ภายใน
นำ URL ของเว็บ Vercel ที่ได้ และรหัส `SYNC_SECRET` ไปใส่ในโค้ดฝั่ง PHP เพื่อส่งข้อมูลอัตโนมัติทุกครั้งที่หน้าเว็บโหลดครับ
