# 📦 Stock Management API

Node.js + Express + Prisma + SQLite + Swagger UI

ระบบจัดการสินค้าและสต็อก พร้อมบันทึก transaction และแจ้งเตือน stock ต่ำ

---

# 🚀 Features

- สร้างสินค้า (Create Product)
- ปรับสต็อก (+ / -)
- ป้องกันสต็อกติดลบ
- บันทึกประวัติการเปลี่ยนแปลงสต็อก (Transaction Log)
- ระบบแจ้งเตือนสินค้าใกล้หมด (Low Stock < 5)
- Swagger UI สำหรับทดสอบ API

---

# 🛠 Tech Stack

- Node.js
- Express.js
- Prisma ORM
- SQLite
- Swagger UI

---

# 📥 How to Clone & Run

## 1. Clone repository

```bash
git clone https://github.com/YOUR_USERNAME/stock-api.git

2. เข้าโปรเจกต์
cd stock-api

3. ติดตั้ง dependencies
npm install

4. สร้าง database (Prisma)
npx prisma migrate dev --name init

5. รันเซิร์ฟเวอร์
npm run dev
🌐 API Access
Base URL
http://localhost:3000
Swagger Documentation
http://localhost:3000/api-docs

📌 API Endpoints
🟢 Create Product

POST /api/products

{
  "name": "iPhone 15",
  "price": 39900,
  "stock": 10
}
🟡 Adjust Stock

PATCH /api/stock/adjust

{
  "productId": 1,
  "amount": -5
}
🔵 Get Low Stock Products

GET /api/products/low-stock

