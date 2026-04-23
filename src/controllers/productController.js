const Product = require('../models/Product');
const multer = require('multer');
const path = require('path');

// Cấu hình multer để upload file
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'src/public/img/products/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    fileFilter: function (req, file, cb) {
        if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
            return cb(new Error('Chỉ cho phép file hình ảnh!'), false);
        }
        cb(null, true);
    }
}).single('image');

class ProductController {
    // Hiển thị form thêm sản phẩm
    create(req, res) {
        try {
            res.render('admin/product-create');
        } catch (error) {
            console.error('Error rendering product create form:', error);
            res.status(500).send('Lỗi server khi hiển thị form tạo sản phẩm');
        }
    }

    // Lưu sản phẩm mới
    store(req, res) {
        upload(req, res, async function(err) {
            if (err) {
                return res.status(400).send(err.message);
            }

            // Kiểm tra file upload
            if (!req.file) {
                return res.status(400).send('Vui lòng upload hình ảnh sản phẩm');
            }

            // Validate các trường bắt buộc
            if (!req.body.name || !req.body.price || !req.body.category) {
                return res.status(400).send('Vui lòng điền đầy đủ thông tin bắt buộc');
            }

            try {
                console.log('Creating new product with data:', {
                    name: req.body.name,
                    price: req.body.price,
                    filename: req.file.filename,
                    category: req.body.category,
                    description: req.body.description,
                    stock: req.body.stock,
                    isFeatured: req.body.isFeatured
                });

                const product = new Product({
                    name: req.body.name.trim(),
                    price: parseFloat(req.body.price),
                    image: `/img/products/${req.file.filename}`,
                    category: req.body.category,
                    description: req.body.description?.trim(),
                    stock: parseInt(req.body.stock) || 0,
                    isFeatured: req.body.isFeatured === 'true'
                });

                await product.save();
                res.redirect('/admin/products');
            } catch (error) {
                console.error('Lỗi khi lưu sản phẩm:', error);
                res.status(500).send('Lỗi server khi lưu sản phẩm');
            }
        });
    }

    // Hiển thị danh sách sản phẩm
    async index(req, res) {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = 9; // số sản phẩm trên mỗi trang
            
            const products = await Product.find({})
                .skip((page - 1) * limit)
                .limit(limit)
                .sort({ createdAt: -1 });
                
            const total = await Product.countDocuments({});
            const totalPages = Math.ceil(total / limit);

            res.render('admin/products', { 
                products,
                currentPage: page,
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            });
        } catch (error) {
            console.error('Lỗi khi lấy danh sách sản phẩm:', error);
            res.status(500).send('Lỗi server khi lấy danh sách sản phẩm');
        }
    }
}

exports.listProducts = async (req, res) => {
    try {
        const products = await Product.find(); // Lấy tất cả sản phẩm từ MongoDB
        res.render('products/list', { products }); // Truyền sản phẩm vào template
    } catch (error) {
        console.error(error);
        res.status(500).send('Lỗi khi lấy sản phẩm');
    }
};


// Hàm để hiển thị chi tiết sản phẩm -- dãd viết bên site
// exports.getProductDetail = async (req, res) => {
//     try {
//         const product = await Product.findById(req.params.id); // Tìm sản phẩm theo ID
//         if (!product) {
//             return res.status(404).send('Sản phẩm không tồn tại'); // Kiểm tra nếu sản phẩm không tồn tại
//         }
//         res.render('product-detail', { product }); // Render template với sản phẩm
//     } catch (error) {
//         console.error(error);
//         res.status(500).send('Lỗi khi lấy sản phẩm');
//     }
// };

module.exports = new ProductController();
