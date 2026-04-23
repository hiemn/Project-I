const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/da1_caycanh';

async function createAdmin() {
    try {
        await mongoose.connect(mongoURI);
        console.log('Đang kết nối database...');

        // Xóa admin cũ nếu muốn (tùy chọn)
        await User.deleteOne({ username: 'adminhust' });

        const adminData = {
            username: 'admin',
            email: 'admin@hust.edu.vn',
            password: 'admin123',
            role: 'admin'
        };

        const existingAdmin = await User.findOne({ username: adminData.username });
        if (existingAdmin) {
            // Nếu đã có 'admin' thì cập nhật password luôn
            existingAdmin.password = adminData.password;
            await existingAdmin.save();
            console.log('Đã cập nhật password cho tài khoản admin có sẵn.');
        } else {
            const admin = new User(adminData);
            await admin.save();
            console.log('Tạo tài khoản Admin mới thành công!');
        }

        console.log('-----------------------------------');
        console.log('Username: ' + adminData.username);
        console.log('Password: ' + adminData.password);
        console.log('-----------------------------------');
        
        process.exit(0);
    } catch (error) {
        console.error('Lỗi khi tạo admin:', error);
        process.exit(1);
    }
}

createAdmin();