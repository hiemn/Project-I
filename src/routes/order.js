const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/orderController'); // Import OrderController
const { requireAuth } = require('../middlewares/authMiddleware'); // Middleware kiểm tra đăng nhập


// Route để xử lý thanh toán
router.post('/checkout/submit', requireAuth, OrderController.submitOrder);
router.get('/order/history', requireAuth, OrderController.showHistory);
router.get('/order/vnpay-return', OrderController.vnpayReturn);
router.get('/order/vnpay-ipn', OrderController.vnpayIPN);

router.get('/cart/online-payment', (req, res) => {
    res.render('cart/online-payment'); // Render view thanh toán online
});

router.post('/cart/confirm-payment', requireAuth, OrderController.confirmPayment )

router.get('/admin/orders', requireAuth, OrderController.showOrders);

// Route để cập nhật trạng thái đơn hàng
router.post('/admin/orders/update/:id', requireAuth, OrderController.updateOrderStatus);
router.post('/admin/orders/update-payment/:id', requireAuth, OrderController.updatePaymentStatus);

router.delete('/admin/orders/:id', requireAuth, OrderController.deleteOrder);

router.get('/admin/orders/:id', requireAuth, OrderController.showOrderDetails); 



module.exports = router;