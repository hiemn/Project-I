const mongoose = require('mongoose');
const Order = require('./models/Order');
const Product = require('./models/Product');
const User = require('./models/User');
require('dotenv').config();

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/da1_caycanh';

async function seedOrders() {
    try {
        await mongoose.connect(mongoURI);
        console.log('Đang kết nối database để tạo đơn hàng mẫu...');

        // Lấy một vài sản phẩm thực tế từ DB để gán vào đơn hàng
        const products = await Product.find().limit(3);
        if (products.length === 0) {
            console.log('Chưa có sản phẩm nào. Hãy chạy seed-data trước!');
            process.exit(1);
        }

        // Xóa đơn hàng cũ
        await Order.deleteMany({});

        const sampleOrders = [
            {
                firstName: 'Nguyễn Văn A',
                address: 'Số 1 Đại Cồ Việt',
                city: 'Hà Nội',
                phone: '0987654321',
                email: 'vana@gmail.com',
                note: 'Giao hàng giờ hành chính',
                paymentMethod: 'cashOnDelivery',
                totalAmount: products[0].price * 2,
                status: 'pending',
                items: [{ product: products[0]._id, quantity: 2 }]
            },
            {
                firstName: 'Trần Thị B',
                address: '15 Tạ Quang Bửu',
                city: 'Hà Nội',
                phone: '0123456789',
                email: 'thib@gmail.com',
                note: 'Gọi trước khi giao',
                paymentMethod: 'online',
                totalAmount: products[1].price,
                status: 'completed',
                items: [{ product: products[1]._id, quantity: 1 }]
            }
        ];

        await Order.insertMany(sampleOrders);
        
        console.log('-----------------------------------');
        console.log('Đã tạo thành công 2 đơn hàng mẫu!');
        console.log('Truy cập /admin/orders để kiểm tra.');
        console.log('-----------------------------------');
        
        process.exit(0);
    } catch (error) {
        console.error('Lỗi khi seed đơn hàng:', error);
        process.exit(1);
    }
}

seedOrders();