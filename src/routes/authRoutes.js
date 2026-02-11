const express = require('express');
const {
  register,
  login,
  getMe
} = require('../controllers/authController');
const {
  registerValidationRules,
  loginValidationRules,
  validate
} = require('../middleware/validator');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerValidationRules(), validate, register);
router.post('/login', loginValidationRules(), validate, login);
router.get('/me', protect, getMe);

module.exports = router;