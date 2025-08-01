const express = require('express');
const router = express.Router();
const mainController = require('../controllers/mainController');

// กำหนดเส้นทาง URL
router.get('/', mainController.showIndex);
router.get('/dashboard', mainController.showDashboard);

module.exports = router;