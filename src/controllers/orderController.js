const Order = require('../models/Order'); // Import model Order
const Cart = require('../models/Cart'); // Import model Cart
const crypto = require('crypto');
const querystring = require('qs');

function sortObject(obj) {
    // ... (giữ nguyên hàm sortObject)
    let sorted = {};
    let str = [];
    let key;
    for (key in obj){
        if (obj.hasOwnProperty(key)) {
        str.push(encodeURIComponent(key));
        }
    }
    str.sort();
    for (key = 0; key < str.length; key++) {
        sorted[str[key]] = encodeURIComponent(obj[str[key]]).replace(/%20/g, "+");
    }
    return sorted;
}

async function generateOrderCode() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    // Kiểm tra xem mã đã tồn tại chưa
    const existingOrder = await Order.findOne({ orderCode: result });
    if (existingOrder) {
        return generateOrderCode(); // Đệ quy nếu trùng
    }
    return result;
}

class OrderController {
    // Hiển thị lịch sử đơn hàng của người dùng
    async showHistory(req, res) {
        try {
            const orders = await Order.find({ user: req.user._id })
                .populate('items.product')
                .sort({ createdAt: -1 })
                .lean();
            
            res.render('cart/order-history', { 
                orders,
                title: 'Lịch sử mua hàng'
            });
        } catch (error) {
            console.error('Error showing history:', error);
            res.status(500).send('Lỗi khi lấy lịch sử đơn hàng');
        }
    }

    // Xử lý đặt hàng
    async submitOrder(req, res) {
        try {
            const { firstName, address, city, phone, email, note, paymentMethod } = req.body;
            const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

            if (!cart || cart.items.length === 0) {
                return res.redirect('/cart');
            }

            const totalAmount = cart.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
            
            // Tạo mã đơn hàng 6 ký tự
            const orderCode = await generateOrderCode();

            const order = new Order({
                orderCode,
                firstName,
                address,
                city,
                phone,
                email,
                user: req.user._id,
                note,
                paymentMethod,
                totalAmount,
                items: cart.items.map(item => ({
                    product: item.product._id,
                    quantity: item.quantity
                }))
            });

            await order.save();

            if (paymentMethod === 'online_vnpay') {
                // ... (phần cấu hình date, ipAddr giữ nguyên)
                let date = new Date();
                let createDate = date.getFullYear() +
                    ("0" + (date.getMonth() + 1)).slice(-2) +
                    ("0" + date.getDate()).slice(-2) +
                    ("0" + date.getHours()).slice(-2) +
                    ("0" + date.getMinutes()).slice(-2) +
                    ("0" + date.getSeconds()).slice(-2);
                
                let ipAddr = req.headers['x-forwarded-for'] ||
                    req.connection.remoteAddress ||
                    req.socket.remoteAddress ||
                    req.connection.socket.remoteAddress;

                let tmnCode = process.env.VNP_TMNCODE;
                let secretKey = process.env.VNP_HASHSECRET;
                let vnpUrl = process.env.VNP_URL;
                let returnUrl = process.env.VNP_RETURNURL;

                // Sử dụng orderCode thay vì _id
                let vnp_Params = {};
                vnp_Params['vnp_Version'] = '2.1.0';
                vnp_Params['vnp_Command'] = 'pay';
                vnp_Params['vnp_TmnCode'] = tmnCode;
                vnp_Params['vnp_Locale'] = 'vn';
                vnp_Params['vnp_CurrCode'] = 'VND';
                vnp_Params['vnp_TxnRef'] = orderCode;
                vnp_Params['vnp_OrderInfo'] = 'Thanh toan don hang: ' + orderCode;
                vnp_Params['vnp_OrderType'] = 'other';
                vnp_Params['vnp_Amount'] = totalAmount * 100;
                vnp_Params['vnp_ReturnUrl'] = returnUrl;
                vnp_Params['vnp_IpAddr'] = ipAddr;
                vnp_Params['vnp_CreateDate'] = createDate;

                vnp_Params = sortObject(vnp_Params);

                let signData = querystring.stringify(vnp_Params, { encode: false });
                let hmac = crypto.createHmac("sha512", secretKey);
                let signed = hmac.update(Buffer.from(signData, 'utf-8')).digest("hex"); 
                vnp_Params['vnp_SecureHash'] = signed;
                vnpUrl += '?' + querystring.stringify(vnp_Params, { encode: false });

                return res.redirect(vnpUrl);
            }

            if (paymentMethod === 'online_bank') {
                return res.render('cart/online-payment', { order });
            }

            await Cart.deleteOne({ user: req.user._id });
            res.redirect('/');
        } catch (error) {
            console.error('Error processing order:', error);
            res.status(500).send('Lỗi khi xử lý đơn hàng');
        }
    }

    async vnpayReturn(req, res) {
        let vnp_Params = req.query;
        let secureHash = vnp_Params['vnp_SecureHash'];

        delete vnp_Params['vnp_SecureHash'];
        delete vnp_Params['vnp_SecureHashType'];

        vnp_Params = sortObject(vnp_Params);

        let secretKey = process.env.VNP_HASHSECRET;
        let signData = querystring.stringify(vnp_Params, { encode: false });
        let hmac = crypto.createHmac("sha512", secretKey);
        let signed = hmac.update(Buffer.from(signData, 'utf-8')).digest("hex");     

        if(secureHash === signed){
            let orderCode = vnp_Params['vnp_TxnRef'];
            let rspCode = vnp_Params['vnp_ResponseCode'];
            if(rspCode === '00'){
                res.render('cart/online-payment-success', { 
                    message: 'Thanh toán thành công!',
                    orderCode: orderCode
                });
            } else {
                res.render('cart/online-payment-success', { 
                    error: 'Thanh toán không thành công hoặc đã bị hủy.',
                    orderCode: orderCode
                });
            }
        } else {
            res.status(400).send('Chu kỳ kiểm tra không hợp lệ');
        }
    }

    async vnpayIPN(req, res) {
        let vnp_Params = req.query;
        let secureHash = vnp_Params['vnp_SecureHash'];

        delete vnp_Params['vnp_SecureHash'];
        delete vnp_Params['vnp_SecureHashType'];

        vnp_Params = sortObject(vnp_Params);
        let secretKey = process.env.VNP_HASHSECRET;
        let signData = querystring.stringify(vnp_Params, { encode: false });
        let hmac = crypto.createHmac("sha512", secretKey);
        let signed = hmac.update(Buffer.from(signData, 'utf-8')).digest("hex");     
        
        if(secureHash === signed){
            let orderCode = vnp_Params['vnp_TxnRef'];
            let rspCode = vnp_Params['vnp_ResponseCode'];
            let vnp_Amount = vnp_Params['vnp_Amount'] / 100; // VNPAY gởi amount * 100

            try {
                const order = await Order.findOne({ orderCode: orderCode });
                
                if (order) {
                    if (order.totalAmount == vnp_Amount) {
                        if (order.status === 'pending') {
                            if (rspCode === '00') {
                                // Thanh toán thành công
                                order.status = 'completed';
                                order.isPaid = true;
                                await order.save();
                                // Xóa giỏ hàng
                                await Cart.deleteOne({ user: order.user });
                                res.status(200).json({ RspCode: '00', Message: 'Confirm success' });
                            } else {
                                // Thanh toán thất bại
                                order.status = 'canceled';
                                await order.save();
                                res.status(200).json({ RspCode: '00', Message: 'Confirm success (Payment Failed)' });
                            }
                        } else {
                            res.status(200).json({ RspCode: '02', Message: 'Order already confirmed' });
                        }
                    } else {
                        res.status(200).json({ RspCode: '04', Message: 'Invalid amount' });
                    }
                } else {
                    res.status(200).json({ RspCode: '01', Message: 'Order not found' });
                }
            } catch (error) {
                res.status(200).json({ RspCode: '99', Message: 'Unknow error' });
            }
        } else {
            res.status(200).json({ RspCode: '97', Message: 'Invalid Checksum' });
        }
    }

    async confirmPayment(req, res) {
        const { orderId } = req.body;

        try {
            // Cập nhật trạng thái đơn hàng là đã thanh toán
            await Order.findByIdAndUpdate(orderId, { status: 'completed' });

            // Chuyển hướng đến trang cảm ơn hoặc trang chính
            res.redirect('/thank-you'); // Hoặc trang chính
        } catch (error) {
            console.error('Error confirming payment:', error);
            res.status(500).send('Lỗi khi xác nhận thanh toán');
        }
    }

    // Hiển thị danh sách đơn hàng cho admin
    async showOrders(req, res) {
        try {
            const orders = await Order.find().populate('items.product'); // Lấy tất cả đơn hàng
            res.render('admin/product-order', { orders }); // Render view với danh sách đơn hàng
        } catch (error) {
            console.error('Error showing orders:', error);
            res.status(500).send('Lỗi khi lấy danh sách đơn hàng');
        }
    }

    // Cập nhật trạng thái đơn hàng
    async updateOrderStatus(req, res) {
        try {
            const { status } = req.body;
            await Order.findByIdAndUpdate(req.params.id, { status }); // Cập nhật trạng thái đơn hàng
            res.redirect('/admin/orders'); // Chuyển hướng về danh sách đơn hàng
        } catch (error) {
            console.error('Error updating order status:', error);
            res.status(500).send('Lỗi khi cập nhật trạng thái đơn hàng');
        }
    }

    // Cập nhật trạng thái thanh toán
    async updatePaymentStatus(req, res) {
        try {
            const isPaid = req.body.isPaid === 'true';
            await Order.findByIdAndUpdate(req.params.id, { isPaid: isPaid });
            res.redirect('/admin/orders');
        } catch (error) {
            console.error('Error updating payment status:', error);
            res.status(500).send('Lỗi khi cập nhật trạng thái thanh toán');
        }
    }

    // Xóa đơn hàng
    async deleteOrder(req, res) {
        try {
            await Order.findByIdAndDelete(req.params.id);
            res.redirect('/admin/orders');
        } catch (error) {
            console.error('Error deleting order:', error);
            res.status(500).send('Lỗi khi xóa đơn hàng');
        }
    }

    async showOrderDetails(req, res) {
        try {
            const orderId = req.params.id; // Lấy ID từ URL
            const order = await Order.findById(orderId).populate('items.product'); // Tìm đơn hàng theo ID và populate thông tin sản phẩm
    
            if (!order) {
                return res.status(404).send('Đơn hàng không tồn tại'); // Kiểm tra nếu đơn hàng không tồn tại
            }
    
            res.render('admin/order-detail', { order }); // Render view với thông tin đơn hàng
        } catch (error) {
            console.error('Error showing order details:', error);
            res.status(500).send('Lỗi khi lấy thông tin đơn hàng');
        }
    }
}

module.exports = new OrderController();