const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.get('/auth/register', authController.showRegister);
router.post('/auth/register', authController.register);
router.get('/auth/login', authController.showLogin);
router.post('/auth/login', authController.login);

module.exports = router;
