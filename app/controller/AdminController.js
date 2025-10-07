const CategoryModel = require('../models/Category');
const ProductModel = require("../models/Product");


class AdminController {

    async getDashboard(req, res) {
        try {
            const totalProducts = await ProductModel.countDocuments({ isDeleted: false });
            const totalCategories = await CategoryModel.countDocuments({ isDeleted: false });

            res.render('admin/dashboard', {
                totalProducts,
                totalCategories
            });
        } catch (error) {
            res.status(500).send("Server Error");
        }
    };

};

module.exports = new AdminController();