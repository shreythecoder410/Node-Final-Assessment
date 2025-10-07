const express = require('express');
const AdminController = require("../controller/AdminController");
const router = express.Router();

router.get('/', AdminController.getDashboard);

module.exports = router;
