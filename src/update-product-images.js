const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const images = [
    '1732567940068.jpg', '1732569290748.jpg', '1732569833242.jpg', 
    '1732642831173.jpg', '1732644283345.jpg', '1734017683891.jpg', 
    '1734081775232.jpg', '1734105662071.jpg', '1734105711717.jpg', 
    '1734105730598.jpg', '1734105750148.jpg', '1734291933819.jpg', 
    '1735319467922.jpg', '1735319667421.jpg', '1735319967089.jpg', 
    '1735320034883.jpg', '1735320153935.jpg', '1735320261519.jpg', 
    '1735320308558.jpg', '1735320376383.jpg', '1735401217889.jpg'
];

async function updateImages() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/da1_caycanh');
        console.log('Connected to DB');

        const products = await Product.find({});
        let imgIndex = 0;

        for (let product of products) {
            // Lấy xoay vòng các ảnh trong mảng images
            const newImage = `/img/products/${images[imgIndex % images.length]}`;
            await Product.findByIdAndUpdate(product._id, { image: newImage });
            console.log(`Updated ${product.name} with image ${newImage}`);
            imgIndex++;
        }

        console.log('Successfully updated all product images!');
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

updateImages();