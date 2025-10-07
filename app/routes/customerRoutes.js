const express = require('express');
const CustomerController = require('../controller/CustomerController');
const router = express.Router();


router.get('/', CustomerController.home);
router.get('/product/:slug', CustomerController.productDetails);
  

module.exports = router;