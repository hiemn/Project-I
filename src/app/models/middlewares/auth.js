const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = {
    async requireAuth(req, res, next) {
        try {
            const token = req.cookies.token;
            if (!token) {
                return res.redirect('/auth/login');
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
            const user = await User.findById(decoded.userId);
            
            if (!user) {
                return res.redirect('/auth/login');
            }

            req.user = user;
            next();
        } catch (error) {
            res.redirect('/auth/login');
        }
    }
};
