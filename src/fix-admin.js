const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/da1_caycanh';

async function fixAdminRole() {
    try {
        await mongoose.connect(mongoURI);
        console.log('Đang kết nối database để cấp lại quyền...');

        const user = await User.findOne({ username: 'admin' });
        
        if (user) {
            user.role = 'admin';
            user.password = 'admin123'; // Đặt lại luôn cho chắc chắn
            await user.save();
            console.log('-----------------------------------');
            console.log('CẬP NHẬT THÀNH CÔNG!');
            console.log('Tài khoản: admin');
            console.log('Quyền mới: admin');
            console.log('Mật khẩu: admin123');
            console.log('-----------------------------------');
        } else {
            const admin = new User({
                username: 'admin',
                email: 'admin@hust.edu.vn',
                password: 'admin123',
                role: 'admin'
            });
            await admin.save();
            console.log('Tạo mới tài khoản Admin thành công!');
        }
        
        process.exit(0);
    } catch (error) {
        console.error('Lỗi:', error);
        process.exit(1);
    }
}

fixAdminRole();