const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { validateMongoId, validateOrder } = require('../middleware/validate');
const {
  createOrder,
  getMyOrders,
  getOrderById,
} = require('../controllers/orderController');

router.post('/', protect, validateOrder, createOrder);
router.get('/my-orders', protect, getMyOrders);
router.get('/:id', protect, validateMongoId('id'), getOrderById);

module.exports = router;
