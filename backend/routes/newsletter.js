const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/admin');
const {
  subscribe,
  getSubscribers,
} = require('../controllers/newsletterController');

router.post('/subscribe', subscribe);
router.get('/', protect, admin, getSubscribers);

module.exports = router;