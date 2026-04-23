const Cart = require('../models/Cart');
const Product = require('../models/Product');

class CartController {
    // [POST] /cart/add/:id
    async add(req, res) {
        const productId = req.params.id;
        const userId = req.user._id;

        try {
            const product = await Product.findById(productId);
            if (!product) {
                return res.redirect('/');
            }

            let cart = await Cart.findOne({ user: userId });

            if (!cart) {
                cart = new Cart({
                    user: userId,
                    items: [{ product: productId, quantity: 1 }]
                });
            } else {
                const existingProduct = cart.items.find(item => item.product.toString() === productId);
                if (existingProduct) {
                    existingProduct.quantity += 1;
                } else {
                    cart.items.push({ product: productId, quantity: 1 });
                }
            }

            await cart.save();
            res.redirect('/cart');
        } catch (err) {
            console.error(err);
            res.status(500).send('Lỗi khi thêm vào giỏ hàng');
        }
    }

    // [GET] /cart
    async show(req, res) {
        try {
            const userId = req.user._id;
            const cart = await Cart.findOne({ user: userId }).populate('items.product').lean();

            if (!cart) {
                return res.render('cart/cart', { cart: [], totalAmount: 0 });
            }

            let totalAmount = 0;
            const currencyFormat = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });

            cart.items.forEach(item => {
                if (item.product) {
                    const productPrice = item.product.price;
                    const quantity = item.quantity;
                    const eachProductAmount = productPrice * quantity;
                    
                    item.eachAmountFormatted = currencyFormat.format(eachProductAmount);
                    item.productPriceFormatted = currencyFormat.format(productPrice);
                    totalAmount += eachProductAmount;
                }
            });

            res.render('cart/cart', { 
                cart: cart.items, 
                totalAmount: currencyFormat.format(totalAmount) 
            });
        } catch (err) {
            console.error(err);
            res.status(500).send('Lỗi khi hiển thị giỏ hàng');
        }
    }

    // [GET] /cart/remove/:id
    async remove(req, res) {
        try {
            const userId = req.user._id;
            const itemId = req.params.id;

            const cart = await Cart.findOne({ user: userId });
            if (cart) {
                cart.items = cart.items.filter(item => item._id.toString() !== itemId);
                await cart.save();
            }
            res.redirect('/cart');
        } catch (err) {
            console.error(err);
            res.status(500).send('Lỗi khi xóa sản phẩm');
        }
    }

    // [GET] /checkout
    async checkoutPage(req, res) {
        try {
            const userId = req.user._id;
            const cart = await Cart.findOne({ user: userId }).populate('items.product').lean();

            if (!cart || cart.items.length === 0) {
                return res.redirect('/cart');
            }

            let totalAmount = 0;
            const currencyFormat = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });

            cart.items.forEach(item => {
                if (item.product) {
                    totalAmount += item.product.price * item.quantity;
                }
            });

            res.render('cart/checkout', { 
                cart: cart.items, 
                totalAmount: currencyFormat.format(totalAmount),
                totalRaw: totalAmount
            });
        } catch (err) {
            console.error(err);
            res.status(500).send('Lỗi khi hiển thị trang thanh toán');
        }
    }
}

module.exports = new CartController();