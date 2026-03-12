const express = require('express');
const router = express.Router();
const {
  addProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  filterByCategory,
} = require('../controllers/productController');

// IMPORTANT: /search and /category must be defined BEFORE /:id
router.get('/search', searchProducts);
router.get('/category', filterByCategory);

router.post('/', addProduct);
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
