const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');

module.exports = {
    // Quản lý người dùng
    getUsers: async (req, res) => {
        try {
            // Sắp xếp role admin lên đầu, sau đó mới đến user
            const users = await User.find({}).sort({ role: 1, username: 1 }).lean();
            
            // Chuyển đổi _id của mỗi user sang string để so sánh dễ dàng ở view
            const transformedUsers = users.map(user => ({
                ...user,
                _id: user._id.toString()
            }));

            res.render('admin/users', { 
                users: transformedUsers,
                currentAdminId: req.user._id.toString() 
            });
        } catch (error) {
            console.error('Error fetching users:', error);
            res.status(500).send('Server Error');
        }
    },

    updateUserRole: async (req, res) => {
        try {
            const { role } = req.body;
            await User.findByIdAndUpdate(req.params.id, { role });
            req.flash('success', 'Cập nhật quyền người dùng thành công');
            res.redirect('/admin/users');
        } catch (error) {
            console.error('Error updating role:', error);
            res.status(500).send('Server Error');
        }
    },

    deleteUser: async (req, res) => {
        try {
            const userId = req.params.id;
            // Không cho phép tự xóa chính mình
            if (userId === req.user._id.toString()) {
                req.flash('error', 'Bạn không thể tự xóa chính mình');
                return res.redirect('/admin/users');
            }
            await User.findByIdAndDelete(userId);
            req.flash('success', 'Xóa người dùng thành công');
            res.redirect('/admin/users');
        } catch (error) {
            console.error('Error deleting user:', error);
            res.status(500).send('Server Error');
        }
    },

    createProduct: (req, res) => {
        res.render('admin/product-create');
    },  

    getProducts: async (req, res) => {
        try {
            console.log('Fetching products...');
            
            const products = await Product.find({}).lean().exec();
            console.log('Raw products from DB:', products);
            
            const transformedProducts = products.map(product => ({
                _id: product._id.toString(),
                image: product.image,
                name: product.name,
                price: product.price,
                category: product.category,
                stock: product.stock,
                isFeatured: product.isFeatured || false
            }));
            console.log('Transformed products:', transformedProducts);

            res.render('admin/products', { 
                products: transformedProducts,
                debug: true
            });
        } catch (error) {
            console.error('Error in getProducts:', error);
            res.status(500).send('Server Error');
        }
    },

    editProductForm: async (req, res) => {
        try {
            const productId = req.params.id;
            console.log('Editing product with ID:', productId);
            
            const product = await Product.findById(productId).lean();
            console.log('Found product:', product);
            
            if (!product) {
                return res.status(404).send('Không tìm thấy sản phẩm');
            }

            res.render('admin/product-edit', { product });
        } catch (error) {
            console.error('Error in editProductForm:', error);
            res.status(500).send('Server Error');
        }
    },

    updateProduct: async (req, res) => {
        try {
            const productId = req.params.id;

            // Kiểm tra ID có hợp lệ không
            if (!mongoose.Types.ObjectId.isValid(productId)) {
                req.flash('error', 'ID không hợp lệ');
                return res.redirect('back');
            }

            const { name, description, price, category } = req.body;

            const updatedProduct = await Product.findByIdAndUpdate(productId, {
                name,
                description,
                price,
                category
            }, { new: true });

            if (!updatedProduct) {
                req.flash('error', 'Không tìm thấy sản phẩm để cập nhật');
                return res.redirect('back');
            }

            req.flash('success', 'Cập nhật sản phẩm thành công');
            res.redirect('/admin/products');
        } catch (error) {
            console.error('Lỗi khi cập nhật sản phẩm:', error);
            req.flash('error', 'Có lỗi xảy ra khi cập nhật sản phẩm');
            res.redirect('back');
        }
    },

    deleteProduct: async (req, res) => {
    try {
        const productId = req.params.id;
        console.log('Product ID to delete:', productId); // Log ID sản phẩm

        if (!productId) {
            req.flash('error', 'ID sản phẩm không hợp lệ');
            console.log('Invalid product ID'); // Log thông báo lỗi
            return res.redirect('/admin/products');
        }

        const deletedProduct = await Product.findByIdAndDelete(productId);
        console.log('Deleted product:', deletedProduct); // Log sản phẩm đã xóa

        if (!deletedProduct) {
            req.flash('error', 'Sản phẩm không tồn tại');
            console.log('Product does not exist'); // Log thông báo lỗi
            return res.redirect('/admin/products');
        }

        req.flash('success', 'Xóa sản phẩm thành công');
        console.log('Product deleted successfully'); // Log thông báo thành công
        res.redirect('/admin/products');
    } catch (error) {
        console.error('Error deleting product:', error);
        req.flash('error', 'Có lỗi xảy ra khi xóa sản phẩm');
        res.status(500).send('Error deleting product');
    }
    }
}