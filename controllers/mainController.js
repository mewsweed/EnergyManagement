// ฟังก์ชันสำหรับแสดงหน้าหลัก
exports.showIndex = (req, res) => {
    res.render('index', { title: 'HOME' });
};

// ฟังก์ชันสำหรับแสดงหน้า Dashboard
exports.showDashboard = (req, res) => {
    // ในอนาคตคุณจะดึงข้อมูลจาก PLC หรือ Database มาใส่ตรงนี้
    const plcData = { temperature: 25.5, pressure: 10.2 };
    res.render('dashboard', { 
        title: 'SCADA Dashboard', 
        data: plcData 
    });
};