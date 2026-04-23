// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// module.exports = {
//     async requireAuth(req, res, next) {
//         try {
//             const token = req.cookies.token;
//             if (!token) {
//                 return res.redirect('/auth/login');
//             }

//             const decoded = jwt.verify(token, process.env.JWT_SECRET || 'duyhai');
//             const user = await User.findById(decoded.userId);
            
//             if (!user) {
//                 return res.redirect('/auth/login');
//             }

//             req.user = user;
//             next();
//         } catch (error) {
//             res.redirect('/auth/login');
//         }
//     }
// };
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// module.exports = {
//     async requireAuth(req, res, next) {
//         try {
//             const token = req.cookies.token;
//             if (!token) {
//                 return next();  // Nếu không có token, tiếp tục mà không thêm thông tin người dùng
//             }

//             const decoded = jwt.verify(token, process.env.JWT_SECRET);
//             const user = await User.findById(decoded.userId);

//             if (user) {
//                 res.locals.user = user;  // Lưu thông tin người dùng vào res.locals

//                  // Khôi phục giỏ hàng cho người dùng
//                  const cart = await Cart.findOne({ user: user._id });
//                  res.locals.cart = cart ? cart.items : []; // Lưu giỏ hàng vào res.locals
//             }
            

//             next();
//         } catch (error) {
//             next();  // Nếu có lỗi, tiếp tục nhưng không có người dùng
//         }
//     }
// };
const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = {
    async requireAuth(req, res, next) {
        try {
            const token = req.cookies.token;
            
            if (!token) {
                // Nếu vào trang admin mà không có token -> sút về login
                if (req.originalUrl.startsWith('/admin')) {
                    return res.redirect('/auth/login');
                }
                return next();
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'duyhai');
            const user = await User.findById(decoded.userId).lean();

            if (user) {
                req.user = user;
                res.locals.user = user; // Để dùng được trong handlebars: {{user.username}}
                
                // Chặn nếu vào admin mà không phải role admin
                if (req.originalUrl.startsWith('/admin') && user.role !== 'admin') {
                    return res.status(403).render('error', { message: 'Bạn không có quyền truy cập trang này' });
                }
            } else if (req.originalUrl.startsWith('/admin')) {
                return res.redirect('/auth/login');
            }

            next();
        } catch (error) {
            console.error('Auth error:', error);
            if (req.originalUrl.startsWith('/admin')) {
                return res.redirect('/auth/login');
            }
            next();
        }
    }
};
