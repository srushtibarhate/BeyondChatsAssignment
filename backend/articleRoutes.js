const express = require('express');
const router = express.Router();
const {
  getAllArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
  scrapeAndSave
} = require('./controllers/articleController');

// Scraper route (must be before /:id to avoid conflicts)
router.post('/scrape', scrapeAndSave);

// CRUD routes
router.get('/', getAllArticles);
router.get('/:id', getArticle);
router.post('/', createArticle);
router.put('/:id', updateArticle);
router.delete('/:id', deleteArticle);

module.exports = router;
