const Product = require('../models/Product');
const Category = require('../models/Category');
const generateSlug = require('../utils/GenerateSlug');
const productValidator = require('../validators/productValidation');
const fs = require('fs');
const path = require('path');


class ProductController {

    async listProducts(req, res) {
        const products = await Product.find({ isDeleted: false }).populate('category');
        res.render('admin/products/index', { products });
    };


    async showCreateForm(req, res) {
        const categories = await Category.find({ isDeleted: false });
        res.render('admin/products/create', { categories });
    };


    async createProduct(req, res) {
        const { error } = productValidator.validate(req.body);
        if (error) {
            req.flash('error', error.details[0].message);
            return res.redirect('/admin/products');
        }
        const slug = generateSlug(req.body.name);
        const product = new Product({
            name: req.body.name,
            slug,
            category: req.body.category,
            description: req.body.description,
            image: req.file ? req.file.filename : null
        });
        await product.save();
        req.flash('success', 'Product created successfully.');
        res.redirect('/admin/products');
    };


    async showEditForm(req, res) {
        const product = await Product.findById(req.params.id);
        const categories = await Category.find({ isDeleted: false });
        res.render('admin/products/edit', { product, categories });
    };


    async updateProduct(req, res) {
        const { error } = productValidator.validate(req.body);
        if (error) {
            req.flash('error', error.details[0].message);
            return res.redirect('/admin/products');
        }
        const product = await Product.findById(req.params.id);
        const slug = generateSlug(req.body.name);
        if (req.file && product.image) {
            
            const oldPath = path.join(__dirname, '..', '..', 'uploads', product.image);
            console.log("Old image path:", oldPath);
            const exists = fs.existsSync(oldPath);
            console.log("Exists before delete:", exists);

            if (exists) {
                try {
                    fs.unlinkSync(oldPath);
                    console.log("Deleted old image:", oldPath);
                } catch (err) {
                    console.error("Error deleting old image:", err);
                }
            } else {
                console.warn("Old image file not found to delete:", oldPath);
            }
        }

        product.name = req.body.name;
        product.slug = slug;
        product.category = req.body.category;
        product.description = req.body.description;
        if (req.file) product.image = req.file.filename;
        await product.save();
        req.flash('success', 'Product updated successfully.');
        res.redirect('/admin/products');
    };


    async deleteProduct(req, res) {
        const product = await Product.findById(req.params.id);
        if (product.image) {
            const imgPath = path.join(__dirname, '..', '..', 'uploads', product.image);
            console.log("Image to delete:", imgPath);
            if (fs.existsSync(imgPath)) {
                try {
                    fs.unlinkSync(imgPath);
                    console.log("Deleted image on removal:", imgPath);
                } catch (err) {
                    console.error("Error deleting image on removal:", err);
                }
            } else {
                console.warn("Image file not found for delete:", imgPath);
            }
        }
        await Product.findByIdAndUpdate(req.params.id, { isDeleted: true });
        req.flash('success', 'Product deleted successfully.');
        res.redirect('/admin/products');
    };

};

module.exports = new ProductController();

