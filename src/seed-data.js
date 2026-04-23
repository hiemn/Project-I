const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/da1_caycanh';

const sampleProducts = [
    // Cây để bàn
    {
        name: 'Cây Kim Ngân Để Bàn',
        price: 150000,
        description: 'Cây mang lại may mắn, tài lộc cho gia chủ.',
        category: 'Cây để bàn',
        image: '/img/products/caydeban.jpg',
        stock: 50,
        isFeatured: true
    },
    {
        name: 'Cây Lưỡi Hổ Mini',
        price: 120000,
        description: 'Lọc không khí cực tốt, dễ chăm sóc.',
        category: 'Cây để bàn',
        image: '/img/products/caydeban.jpg',
        stock: 30,
        isFeatured: false
    },
    {
        name: 'Cây Ngọc Ngân',
        price: 135000,
        description: 'Lá có đốm trắng xanh đẹp mắt, tượng trưng cho tình yêu.',
        category: 'Cây để bàn',
        image: '/img/products/caydeban.jpg',
        stock: 25,
        isFeatured: false
    },
    {
        name: 'Cây Trầu Bà Đế Vương',
        price: 160000,
        description: 'Thể hiện tinh thần đế vương, quyền uy.',
        category: 'Cây để bàn',
        image: '/img/products/caydeban.jpg',
        stock: 20,
        isFeatured: false
    },

    // Cây nội thất
    {
        name: 'Cây Hạnh Phúc',
        price: 450000,
        description: 'Cây thân gỗ đẹp, tượng trưng cho sự viên mãn.',
        category: 'Cây nội thất',
        image: '/img/img_main/cay-noi-that.png',
        stock: 10,
        isFeatured: true
    },
    {
        name: 'Cây Bàng Singapore',
        price: 350000,
        description: 'Dáng cây thẳng, lá to tròn, mang phong cách hiện đại.',
        category: 'Cây nội thất',
        image: '/img/img_main/cay-noi-that.png',
        stock: 12,
        isFeatured: false
    },
    {
        name: 'Cây Kim Ngân Gốc To',
        price: 550000,
        description: 'Cây nội thất sang trọng cho phòng khách.',
        category: 'Cây nội thất',
        image: '/img/img_main/cay-noi-that.png',
        stock: 8,
        isFeatured: false
    },

    // Cây phong thủy
    {
        name: 'Cây Kim Tiền',
        price: 250000,
        description: 'Thu hút tài lộc, phù hợp làm quà tặng khai trương.',
        category: 'Cây phong thủy',
        image: '/img/img_main/cay-phong-thuy.jpg',
        stock: 20,
        isFeatured: true
    },
    {
        name: 'Cây Thiết Mộc Lan',
        price: 320000,
        description: 'Mang lại sức khỏe và may mắn cho gia chủ.',
        category: 'Cây phong thủy',
        image: '/img/img_main/cay-phong-thuy.jpg',
        stock: 15,
        isFeatured: false
    },
    {
        name: 'Cây Ngũ Gia Bì',
        price: 190000,
        description: 'Đuổi muỗi và mang lại không gian xanh mát.',
        category: 'Cây phong thủy',
        image: '/img/img_main/cay-phong-thuy.jpg',
        stock: 22,
        isFeatured: false
    },

    // Cây sen đá
    {
        name: 'Sen Đá Hoa Hồng Trắng',
        price: 45000,
        description: 'Nhỏ xinh, phù hợp để bàn làm việc.',
        category: 'Cây sen đá',
        image: '/img/img_main/cay-sen-da.jpg',
        stock: 100,
        isFeatured: false
    },
    {
        name: 'Sen Đá Thạch Ngọc',
        price: 35000,
        description: 'Lá tròn căng mọng như những viên ngọc.',
        category: 'Cây sen đá',
        image: '/img/img_main/cay-sen-da.jpg',
        stock: 80,
        isFeatured: false
    },
    {
        name: 'Sen Đá Đô La Bạc',
        price: 55000,
        description: 'Lá tròn màu bạc, mang lại tài lộc.',
        category: 'Cây sen đá',
        image: '/img/img_main/cay-sen-da.jpg',
        stock: 60,
        isFeatured: true
    },

    // Cây thủy sinh
    {
        name: 'Cây Phú Quý Thủy Sinh',
        price: 180000,
        description: 'Sống trong nước, rễ trắng đẹp mắt.',
        category: 'Cây thủy sinh',
        image: '/img/img_main/cay-thuy-sinh.jpg',
        stock: 15,
        isFeatured: false
    },
    {
        name: 'Cây Vạn Lộc Thủy Sinh',
        price: 195000,
        description: 'Lá màu hồng đẹp mắt, sống bền trong nước.',
        category: 'Cây thủy sinh',
        image: '/img/img_main/cay-thuy-sinh.jpg',
        stock: 12,
        isFeatured: false
    },
    {
        name: 'Cây Phát Lộc Thủy Sinh',
        price: 80000,
        description: 'Cây mang lại vận may, dễ chăm sóc.',
        category: 'Cây thủy sinh',
        image: '/img/img_main/cay-thuy-sinh.jpg',
        stock: 40,
        isFeatured: false
    },

    // Phụ kiện
    {
        name: 'Chậu Gốm Sứ Cao Cấp',
        price: 85000,
        description: 'Chậu gốm Bát Tràng họa tiết tinh xảo.',
        category: 'Phụ kiện',
        image: '/img/img_main/phu-kien.jpg',
        stock: 200,
        isFeatured: false
    },
    {
        name: 'Bình Tưới Cây Mini',
        price: 45000,
        description: 'Dung tích 1.5L, tiện dụng cho cây để bàn.',
        category: 'Phụ kiện',
        image: '/img/img_main/phu-kien.jpg',
        stock: 50,
        isFeatured: false
    },
    {
        name: 'Bộ Dụng Cụ Làm Vườn 3 Món',
        price: 65000,
        description: 'Gồm xẻng, cào mini cho người trồng cây trong nhà.',
        category: 'Phụ kiện',
        image: '/img/img_main/phu-kien.jpg',
        stock: 30,
        isFeatured: false
    }
];

async function seedData() {
    try {
        await mongoose.connect(mongoURI);
        console.log('Đang kết nối database để đổ dữ liệu phong phú hơn...');

        await Product.deleteMany({});
        console.log('Đã dọn dẹp dữ liệu cũ.');

        await Product.insertMany(sampleProducts);
        
        console.log('-----------------------------------');
        console.log('Đã thêm thành công ' + sampleProducts.length + ' sản phẩm!');
        console.log('Mỗi danh mục hiện đã có ít nhất 3 sản phẩm.');
        console.log('-----------------------------------');
        
        process.exit(0);
    } catch (error) {
        console.error('Lỗi khi seed dữ liệu:', error);
        process.exit(1);
    }
}

seedData();