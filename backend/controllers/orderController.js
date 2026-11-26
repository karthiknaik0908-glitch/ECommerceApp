const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Product = require('../models/Product');

const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;

  let items = [];
  let subtotal = 0;

  for (const item of req.body.items) {
    const product = await Product.findById(item.product);
    if (!product) {
      return res.status(404).json({ success: false, message: `Product ${item.product} not found` });
    }
    if (product.stock < item.quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock for ${product.name}`,
      });
    }
    const itemPrice = product.discountPrice || product.price;
    subtotal += itemPrice * item.quantity;
    items.push({
      product: product._id,
      name: product.name,
      image: product.images[0] || '',
      price: itemPrice,
      quantity: item.quantity,
    });
  }

  const shippingFee = subtotal > 500 ? 0 : 50;
  const totalAmount = subtotal + shippingFee;

  const order = await Order.create({
    user: req.user.id,
    items,
    shippingAddress,
    subtotal,
    shippingFee,
    totalAmount,
    paymentMethod: paymentMethod || 'cod',
    paymentStatus: paymentMethod === 'online' ? 'pending' : 'pending',
  });

  // Reduce stock
  for (const item of req.body.items) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
  }

  res.status(201).json({ success: true, data: { order } });
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json({ success: true, data: { orders } });
});

const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }
  if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }
  res.json({ success: true, data: { order } });
});

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
};
