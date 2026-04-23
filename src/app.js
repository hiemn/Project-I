const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const session = require('express-session');
const flash = require('connect-flash');
const cookieParser = require('cookie-parser');

const { requireAuth } = require('./middlewares/authMiddleware'); // Đảm bảo middleware authMiddleware đúng cách
// Import routes
const productRoutes = require('./routes/product');
const siteRouter = require('./routes/site');
const articleRouter = require('./routes/article');
const authRouter = require('./routes/auth');
const cartRouter = require('./routes/cart');
const orderRoutes = require('./routes/order'); // Đường dẫn đến file order.js

const app = express();

// Handlebars setup
const hbs = exphbs.create({
    extname: '.handlebars',
    defaultLayout: 'main',
    helpers: {
        json: function(context) {
            return JSON.stringify(context, null, 2);
        },
        eq: function (a, b) {
            return a === b;
        },
        add: (a, b) => a + b,
        subtract: (a, b) => a - b,
        formatDate: function (date) {
            if (!date) return '';
            const d = new Date(date);
            const day = String(d.getDate()).padStart(2, '0');
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const year = d.getFullYear();
            const hours = String(d.getHours()).padStart(2, '0');
            const minutes = String(d.getMinutes()).padStart(2, '0');
            const seconds = String(d.getSeconds()).padStart(2, '0');
            return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
        }
    },
    runtimeOptions: {
        allowProtoPropertiesByDefault: true,
        allowProtoMethodsByDefault: true
    }
});

// Session and flash setup
app.use(session({
    secret: 'duyhai', // Thay thế bằng chuỗi bí mật của bạn
    resave: false,
    saveUninitialized: true
}));

app.use(flash());

// Middleware để truyền flash messages vào response
app.use((req, res, next) => {
    res.locals.success_msg = req.flash('success');
    res.locals.error_msg = req.flash('error');
    next();
});

// Middleware để xử lý cookie
app.use(cookieParser());

// Middleware xác thực người dùng (đưa lên sau cookieParser và session)
app.use(requireAuth); // Đảm bảo chỉ sử dụng middleware này một lần

// Middleware để thêm thông tin người dùng vào tất cả các view
app.use((req, res, next) => {
    res.locals.user = req.user || null;  // Lưu thông tin người dùng vào res.locals
    next();
});

// Express middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

// Template engine setup
app.engine('handlebars', hbs.engine);
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'resources/views'));

// Routes
app.use('/', productRoutes);
app.use('/', siteRouter);
app.use('/', articleRouter);
app.use('/', authRouter);
app.use('/', cartRouter);
app.use('/', orderRoutes); 




// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

module.exports = app;
