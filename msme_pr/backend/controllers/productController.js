const db = require('../config/db');
const response = require('../utils/response');

// Get all products
exports.getAllProducts = async (req, res, next) => {
    try {
        const products = await db.query('SELECT * FROM products ORDER BY created_at DESC');
        return response.success(res, 'Products retrieved successfully', products);
    } catch (error) {
        next(error);
    }
};

// Get single product
exports.getProductById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const products = await db.query('SELECT * FROM products WHERE id = ?', [id]);
        
        if (products.length === 0) {
            return response.error(res, 'Product not found', 404);
        }
        
        return response.success(res, 'Product retrieved successfully', products[0]);
    } catch (error) {
        next(error);
    }
};

// Create product
exports.createProduct = async (req, res, next) => {
    try {
        const { sku, name, safety_stock, lead_time_days, unit } = req.body;
        
        if (!sku || !name) {
            return response.error(res, 'SKU and Name are required', 400);
        }

        const result = await db.query(
            'INSERT INTO products (sku, name, safety_stock, lead_time_days, unit) VALUES (?, ?, ?, ?, ?)',
            [sku, name, safety_stock || 0, lead_time_days || 3, unit || 'pcs']
        );

        // Automatically create inventory record for new product
        await db.query('INSERT INTO inventory (product_id) VALUES (?)', [result.insertId]);

        return response.success(res, 'Product created successfully', { id: result.insertId }, 201);
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return response.error(res, 'Product with this SKU already exists', 400);
        }
        next(error);
    }
};

// Update product
exports.updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, safety_stock, lead_time_days, unit, is_active } = req.body;

        // Fetch current product to preserve is_active if not provided
        const currentProducts = await db.query('SELECT is_active FROM products WHERE id = ?', [id]);
        if (currentProducts.length === 0) {
            return response.error(res, 'Product not found', 404);
        }

        const finalIsActive = is_active !== undefined ? is_active : currentProducts[0].is_active;

        const result = await db.query(
            'UPDATE products SET name = ?, safety_stock = ?, lead_time_days = ?, unit = ?, is_active = ? WHERE id = ?',
            [name, safety_stock || 0, lead_time_days || 3, unit || 'pcs', finalIsActive, id]
        );

        return response.success(res, 'Product updated successfully');
    } catch (error) {
        next(error);
    }
};

exports.deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await db.query('DELETE FROM products WHERE id = ?', [id]);
        if (result.affectedRows === 0) return response.error(res, 'Product not found', 404);
        return response.success(res, 'Product and related data deleted successfully');
    } catch (error) {
        next(error);
    }
};
