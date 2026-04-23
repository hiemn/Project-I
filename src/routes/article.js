// src/routes/index.js
const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');

// Route de them vao trang home 
router.get('/', articleController.getHomeArticles);
// Route cho trang tin tức
router.get('/news', articleController.getAllArticles);

// Route cho trang chi tiết bài viết
router.get('/news/:id', articleController.getArticleById);

module.exports = router;