const express = require('express');
const CategoryController = require('../controller/CategoryController');
const router = express.Router();


router.get('/', CategoryController.listCategories);
router.get('/create', CategoryController.showCreateForm);
router.post('/create', CategoryController.createCategory);
router.get('/edit/:id', CategoryController.showEditForm);
router.post('/edit/:id', CategoryController.updateCategory);
router.delete('/delete/:id', CategoryController.deleteCategory);


module.exports = router;