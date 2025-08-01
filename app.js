const express = require('express');
const app = express();
const path = require('path');
const mainRoutes = require('./routes/mainRoutes');

// ตั้งค่า EJS เป็น View Engine และกำหนดโฟลเดอร์ Views
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ตั้งค่าโฟลเดอร์ public สำหรับ Static Files
app.use(express.static(path.join(__dirname, 'public')));

// ใช้ routes ที่เราสร้างไว้
app.use('/', mainRoutes);

// เริ่ม Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});