const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { check, validationResult } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');
const Product = require('../models/Product');
const fs = require('fs');

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer Config
const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function(req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Not an image! Please upload an image.'), false);
    }
};

const upload = multer({ storage: storage, fileFilter: fileFilter });

// @route   POST api/products
// @desc    Add a product
// @access  Private
router.post(
    '/',
    authMiddleware,
    upload.single('image'),
    [
        check('name', 'Name is required').not().isEmpty(),
        check('price', 'Price is required and must be a number').isNumeric()
    ],
    async (req, res) => {
        // We have to parse form-data for validation since multer processes it
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        if (!req.file) {
            return res.status(400).json({ message: 'Image file is required' });
        }

        try {
            const { name, price } = req.body;
            // File path to be stored
            const imagePath = `/uploads/${req.file.filename}`;

            const newProduct = new Product({
                name,
                price,
                image: imagePath
            });

            const product = await newProduct.save();
            res.status(201).json({ message: 'Product added successfully', product });
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server Error');
        }
    }
);

// @route   GET api/products
// @desc    Get all products
// @access  Public
router.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
