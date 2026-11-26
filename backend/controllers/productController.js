const mongoose = require('mongoose');
const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const Category = require('../models/Category');

const getProducts = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const skip = (page - 1) * limit;

  const query = { isActive: true };

  if (req.query.category) {
    if (mongoose.Types.ObjectId.isValid(req.query.category)) {
      query.category = req.query.category;
    } else {
      const cat = await Category.findOne({ name: new RegExp('^' + req.query.category + '$', 'i') });
      if (cat) {
        query.category = cat._id;
      } else {
        query.category = new mongoose.Types.ObjectId();
      }
    }
  }
  if (req.query.brand) query.brand = new RegExp(req.query.brand, 'i');
  if (req.query.minPrice || req.query.maxPrice) {
    query.price = {};
    if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
  }
  if (req.query.rating) query.rating = { $gte: Number(req.query.rating) };
  if (req.query.search) {
    const searchRegex = new RegExp(req.query.search, 'i');
    query.$or = [
      { name: searchRegex },
      { description: searchRegex },
      { brand: searchRegex },
    ];
  }

  const sort = {};
  if (req.query.sort === 'price-asc') sort.price = 1;
  if (req.query.sort === 'price-desc') sort.price = -1;
  if (req.query.sort === 'newest') sort.createdAt = -1;
  if (req.query.sort === 'popularity') sort.numReviews = -1;
  if (Object.keys(sort).length === 0) sort.createdAt = -1;

  const products = await Product.find(query).populate('category', 'name').sort(sort).skip(skip).limit(limit);
  const total = await Product.countDocuments(query);

  res.json({
    success: true,
    data: {
      products,
      total,
      page,
      pages: Math.ceil(total / limit),
    },
  });
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category', 'name');
  if (!product || !product.isActive) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, data: { product } });
});

const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, data: { product } });
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, data: { product } });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  res.json({ success: true, message: 'Product deleted' });
});

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
