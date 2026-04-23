const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    orderCode: {
        type: String,
        required: true,
        unique: true
    },
    firstName: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    note: {
        type: String,
        default: ''
    },
    paymentMethod: {
        type: String,
        enum: ['online_vnpay', 'online_bank', 'cashOnDelivery'],
        required: true
    },
    totalAmount: {
        type: Number,
        required: true
    },
    isPaid: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'canceled'],
        default: 'pending' // Trạng thái mặc định là đang chờ
    },
    items: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product', // Liên kết với model Product
            required: true
        },
        quantity: {
            type: Number,
            required: true
        }
    }],
}, { timestamps: true }); // Tự động thêm trường createdAt và updatedAt

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;