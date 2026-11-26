const express = require('express');
const router = express.Router();
const { protect } = require('../../middleware/auth');
const { admin } = require('../../middleware/admin');
const { getStats } = require('../../controllers/admin/dashboardController');

router.get('/stats', protect, admin, getStats);

module.exports = router;
