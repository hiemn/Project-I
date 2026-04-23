const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { requireAuth } = require('../middlewares/authMiddleware');

router.post('/cart/add/:id', requireAuth, cartController.add);
router.get('/cart', requireAuth, cartController.show);
router.get('/cart/remove/:id', requireAuth, cartController.remove);
router.get('/checkout', requireAuth, cartController.checkoutPage);

module.exports = router;