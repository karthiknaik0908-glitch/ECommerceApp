const asyncHandler = require('express-async-handler');
const Order = require('../../models/Order');
const User = require('../../models/User');
const Product = require('../../models/Product');

const getStats = asyncHandler(async (req, res) => {
  const totalProducts = await Product.countDocuments();
  const totalUsers = await User.countDocuments();
  const totalOrders = await Order.countDocuments();

  const revenueResult = await Order.aggregate([
    { $group: { _id: null, total: { $sum: '$totalAmount' } } },
  ]);
  const totalRevenue = revenueResult.length > 0 ? revenueResult[0].total : 0;

  const pendingOrders = await Order.countDocuments({ orderStatus: 'pending' });
  const completedOrders = await Order.countDocuments({ orderStatus: 'delivered' });
  const lowStockProducts = await Product.countDocuments({ stock: { $lt: 5 }, isActive: true });

  const recentOrders = await Order.find()
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .limit(5);

  res.json({
    success: true,
    data: {
      stats: {
        totalProducts,
        totalUsers,
        totalOrders,
        totalRevenue,
        pendingOrders,
        completedOrders,
        lowStockProducts,
      },
      recentOrders,
    },
  });
});

module.exports = { getStats };
