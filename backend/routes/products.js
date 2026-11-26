const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { validateProduct, validateMongoId } = require('../middleware/validate');

router.get('/', getProducts);
router.get('/:id', validateMongoId('id'), getProductById);
router.post('/', protect, validateProduct, createProduct);
router.put('/:id', protect, validateMongoId('id'), validateProduct, updateProduct);
router.delete('/:id', protect, validateMongoId('id'), deleteProduct);

module.exports = router;
