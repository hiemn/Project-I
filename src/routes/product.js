const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/productController');
const adminController = require('../controllers/adminController');

// Routes cho admin
router.get('/admin/products', ProductController.index);
router.get('/admin/products/create', ProductController.create);
router.post('/admin/products/store', ProductController.store);
router.get('/admin/products/:id/edit', adminController.editProductForm);
router.post('/admin/products/:id', adminController.updateProduct);
router.delete('/admin/products/:id', adminController.deleteProduct);

// Admin User Management
router.get('/admin/users', adminController.getUsers);
router.post('/admin/users/:id/role', adminController.updateUserRole);
router.delete('/admin/users/:id', adminController.deleteUser);
//router.get('/products/:id', productController.getProductDetail); 

module.exports = router; 