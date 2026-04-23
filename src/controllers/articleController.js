const articles = require('../data/articles');

// Lấy tất cả bài viết
exports.getAllArticles = (req, res) => {
    res.render('news/news', { articles });
};

// Lấy tất cả bài viết (chỉ 3 bài đầu tiên)
exports.getHomeArticles = (req, res) => {
    const limitedArticles = articles.slice(0, 3); // Lấy 3 bài viết đầu tiên
    res.render('home', { articles: limitedArticles });
};
// Lấy bài viết theo ID
exports.getArticleById = (req, res) => {
    const articleId = req.params.id;
    const article = articles.find(a => a._id === articleId);
    if (article) {
        res.render('news/article', { article });
    } else {
        res.status(404).send('Bài viết không tồn tại');
    }
};
