const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');
const { validateCategory, validateMongoId } = require('../middleware/validate');

router.get('/', getCategories);
router.post('/', protect, validateCategory, createCategory);
router.put('/:id', protect, validateMongoId('id'), validateCategory, updateCategory);
router.delete('/:id', protect, validateMongoId('id'), deleteCategory);

module.exports = router;
