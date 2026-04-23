const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const productController = require('../controllers/productController'); // Import controller sản phẩm

const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.get('/', async (req, res) => {
    try {
        const products = await Product.find({}).lean();
        
        res.render('home', { 
            products,
            title: 'Trang chủ'
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).send('Server Error');
    }
});

router.get('/products/category/:categoryName', async (req, res) => {
    try {
        const categorySlug = req.params.categoryName;
        
        // Bản đồ ánh xạ từ URL sang tên thực tế trong DB
        const categoryMapping = {
            'cay-de-ban': 'Cây để bàn',
            'cay-noi-that': 'Cây nội thất',
            'cay-phong-thuy': 'Cây phong thủy',
            'cay-sen-da': 'Cây sen đá',
            'cay-thuy-sinh': 'Cây thủy sinh',
            'phu-kien': 'Phụ kiện'
        };

        const categoryName = categoryMapping[categorySlug] || categorySlug;
        
        const page = parseInt(req.query.page) || 1;
        const limit = 9;
        const skip = (page - 1) * limit;

        const products = await Product.find({ category: categoryName })
            .skip(skip)
            .limit(limit)
            .lean();

        const total = await Product.countDocuments({ category: categoryName });
        const totalPages = Math.ceil(total / limit);

        res.render('products/category', {
            products,
            categoryName: categoryName, // Hiển thị tên có dấu lên tiêu đề trang
            title: `Danh mục: ${categoryName}`,
            currentPage: page,
            totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).send('Server Error');
    }
});

// Route để hiển thị chi tiết sản phẩm
router.get('/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id); // Tìm sản phẩm theo ID

        if (!product) {
            return res.status(404).send('Sản phẩm không tồn tại'); // Kiểm tra nếu sản phẩm không tồn tại
        }

        // Lấy các sản phẩm trong cùng danh mục
        const relatedProducts = await Product.find({ category: product.category, _id: { $ne: product._id } })
            .limit(5) // Giới hạn số sản phẩm gợi ý
            .lean();

        res.render('products/product-detail', { product, relatedProducts }); // Render template với sản phẩm và sản phẩm gợi ý
    } catch (error) {
        console.error(error);
        res.status(500).send('Lỗi khi lấy sản phẩm');
    }
});

//
// router.get('/checkout', (req, res) => {
//     res.render('cart/checkout'); 
// });




// Router để thoát đăng nhập 
router.get('/auth/logout',(req, res) => {
    res.clearCookie('token');  // Xóa cookie token
    res.redirect('/');  // Chuyển hướng về trang chủ
});

// route exit 
router.get('/exit', (req, res) => {
    res.render('home'); 
});

// 
router.get('/gioi-thieu', (req, res) => {
    res.render('gioi-thieu/gioi-thieu'); 
});
// route mua hang
router.get('/mua-hang', (req, res) => {
    res.render('gioi-thieu/mua-hang'); 
});
// router cham soc
router.get('/cay-van-phong', (req, res) => {
    res.render('cham-soc/cay-van-phong');
});
router.get('/cay-thuy-sinh', (req, res) => {
    res.render('cham-soc/cay-thuy-sinh');
});
router.get('/cay-sen-da', (req, res) => {
    res.render('cham-soc/cay-sen-da');
});
// routes chính sách
router.get('/chinh-sach-bao-hanh', (req, res) => {
    res.render('chinh-sach/chinh-sach-bao-hanh');
});
router.get('/chinh-sach-doi-tra', (req, res) => {
    res.render('chinh-sach/chinh-sach-doi-tra');
});
router.get('/chinh-sach-giao-hang', (req, res) => {
    res.render('chinh-sach/chinh-sach-giao-hang');
});
router.get('/chinh-sach-bao-mat', (req, res) => {
    res.render('chinh-sach/chinh-sach-bao-mat');
});
// route 
router.get('/products/list', (req, res) => {
    res.render('products/list');
});

const { requireAuth } = require('../middlewares/authMiddleware');

router.get('/profile', requireAuth, (req, res) => {
    res.render('profile', {
        title: 'Trang cá nhân',
        user: req.user
    });
});

// 
router.get('/admin/manage', (req, res) => {
    res.render('admin/manage');
});
// thêm các routes ở file này 




module.exports = router; 