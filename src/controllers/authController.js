const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class AuthController {
    // [GET] /auth/register
    showRegister(req, res) {
        res.render('auth/register');
    }

    // [POST] /auth/register
    async register(req, res) {
        try {
            const { username, email, password } = req.body;
            
            // Kiểm tra user đã tồn tại
            const existingUser = await User.findOne({ 
                $or: [{ email }, { username }] 
            });
            
            if (existingUser) {
                return res.render('auth/register', {
                    error: 'Email hoặc username đã tồn tại'
                });
            }

            // Tạo user mới
            const user = new User({ username, email, password });
            await user.save();

            res.redirect('/auth/login');
        } catch (error) {
            res.render('auth/register', {
                error: 'Đăng ký thất bại'
            });
        }
    }

    // [GET] /auth/login
    showLogin(req, res) {
        res.render('auth/login');
    }

    // [POST] /auth/login
    async login(req, res) {
        try {
            const { username, password } = req.body;
            
            // Tìm user
            const user = await User.findOne({ username });
            if (!user) {
                return res.render('auth/login', {
                    error: 'Tài khoản không tồn tại'
                });
            }

            // Kiểm tra password
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return res.render('auth/login', {
                    error: 'Mật khẩu không đúng'
                });
            }

            // Tạo token để lưu thông tin đăng nhập 
            const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);

            res.cookie('token', token);
            res.redirect('/');
        } catch (error) {
            console.error('Đăng nhập lỗi:', error);  // In lỗi ra console
            res.render('auth/login', {
                error: 'Hệ thống gặp sự cố. Vui lòng thử lại.'
            });
        }
    }
}

module.exports = new AuthController(); 