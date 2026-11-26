const express = require('express');
const router = express.Router();
const { protect } = require('../../middleware/auth');
const { admin } = require('../../middleware/admin');
const { validateMongoId, validateUserStatus, validateUserRole } = require('../../middleware/validate');
const {
  getUsers,
  getUserById,
  updateUserStatus,
  updateUserRole,
} = require('../../controllers/admin/userController');

router.get('/', protect, admin, getUsers);
router.get('/:id', protect, admin, validateMongoId('id'), getUserById);
router.patch(
  '/:id/status',
  protect,
  admin,
  validateMongoId('id'),
  validateUserStatus,
  updateUserStatus
);
router.patch(
  '/:id/role',
  protect,
  admin,
  validateMongoId('id'),
  validateUserRole,
  updateUserRole
);

module.exports = router;
