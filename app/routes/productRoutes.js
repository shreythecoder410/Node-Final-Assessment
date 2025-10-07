const express = require('express');
const ProductController = require('../controller/ProductController');
const productImageUpload = require('../middleware/uploadImage');
const router = express.Router();


router.get('/', ProductController.listProducts);
router.get('/create', ProductController.showCreateForm);
router.post('/create', productImageUpload.single('image'), ProductController.createProduct);
router.get('/edit/:id', ProductController.showEditForm);
router.post('/edit/:id', productImageUpload.single('image'), ProductController.updateProduct);
router.delete('/delete/:id', ProductController.deleteProduct);


module.exports = router;