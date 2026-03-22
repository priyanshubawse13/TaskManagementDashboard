const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const { validateRegister } = require('../middleware/validate');
const auth = require('../middleware/auth');

router.post('/register', validateRegister, register);
router.post('/login', login);
router.get('/me', auth, getMe);

module.exports = router;
