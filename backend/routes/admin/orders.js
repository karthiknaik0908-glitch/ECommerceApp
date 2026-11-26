const express = require('express');
const router = express.Router();
const { protect } = require('../../middleware/auth');
const { admin } = require('../../middleware/admin');
const { validateMongoId, validateOrderStatus } = require('../../middleware/validate');
const { getOrders, updateOrderStatus } = require('../../controllers/admin/orderController');

router.get('/', protect, admin, getOrders);
router.patch(
  '/:id/status',
  protect,
  admin,
  validateMongoId('id'),
  validateOrderStatus,
  updateOrderStatus
);

module.exports = router;
