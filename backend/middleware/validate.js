const { body, param, query, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }
  next();
};

const validateMongoId = (paramName = 'id') => [
  param(paramName)
    .trim()
    .notEmpty()
    .withMessage(`${paramName} is required`)
    .isMongoId()
    .withMessage(`Invalid ${paramName}`),
];

const validateRegister = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please enter a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  handleValidationErrors,
];

const validateLogin = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please enter a valid email')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors,
];

const validateProduct = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category').isMongoId().withMessage('Valid category is required'),
  body('brand').trim().notEmpty().withMessage('Brand is required'),
  body('price').isNumeric().withMessage('Valid price is required'),
  body('discountPrice')
    .optional({ nullable: true })
    .isNumeric()
    .withMessage('Discount price must be a number'),
  body('stock').isNumeric().withMessage('Valid stock is required'),
  body('SKU').optional().trim(),
  handleValidationErrors,
];

const validateCategory = [
  body('name').trim().notEmpty().withMessage('Category name is required'),
  body('description').optional().trim(),
  handleValidationErrors,
];

const validateOrder = [
  body('shippingAddress.street').trim().notEmpty().withMessage('Street is required'),
  body('shippingAddress.city').trim().notEmpty().withMessage('City is required'),
  body('shippingAddress.state').trim().notEmpty().withMessage('State is required'),
  body('shippingAddress.postalCode').trim().notEmpty().withMessage('Postal code is required'),
  body('shippingAddress.country').trim().notEmpty().withMessage('Country is required'),
  body('shippingAddress.phone').trim().notEmpty().withMessage('Phone is required'),
  body('paymentMethod').isIn(['cod', 'online']).withMessage('Invalid payment method'),
  handleValidationErrors,
];

const validateOrderStatus = [
  body('orderStatus')
    .isIn(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Invalid order status'),
  handleValidationErrors,
];

const validateUserStatus = [
  body('isActive').isBoolean().withMessage('isActive must be a boolean'),
  handleValidationErrors,
];

const validateUserRole = [
  body('role').isIn(['customer', 'admin']).withMessage('Invalid role'),
  handleValidationErrors,
];

module.exports = {
  handleValidationErrors,
  validateMongoId,
  validateRegister,
  validateLogin,
  validateProduct,
  validateCategory,
  validateOrder,
  validateOrderStatus,
  validateUserStatus,
  validateUserRole,
};
