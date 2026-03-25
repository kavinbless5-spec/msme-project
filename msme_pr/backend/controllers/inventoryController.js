const db = require('../config/db');
const response = require('../utils/response');

// Get all inventory with product details
exports.getAllInventory = async (req, res, next) => {
    try {
        const query = `
            SELECT i.*, p.name, p.sku, p.unit 
            FROM inventory i
            JOIN products p ON i.product_id = p.id
            ORDER BY p.name ASC
        `;
        const inventory = await db.query(query);
        return response.success(res, 'Inventory retrieved successfully', inventory);
    } catch (error) {
        next(error);
    }
};

// Get inventory by product ID
exports.getInventoryByProductId = async (req, res, next) => {
    try {
        const { productId } = req.params;
        const query = `
            SELECT i.*, p.name, p.sku, p.unit 
            FROM inventory i
            JOIN products p ON i.product_id = p.id
            WHERE i.product_id = ?
        `;
        const inventory = await db.query(query, [productId]);
        
        if (inventory.length === 0) {
            return response.error(res, 'Inventory record not found', 404);
        }
        
        return response.success(res, 'Inventory retrieved successfully', inventory[0]);
    } catch (error) {
        next(error);
    }
};

// Update inventory levels
exports.updateInventory = async (req, res, next) => {
    try {
        const { id } = req.params; // product_id
        const { on_hand, wip, reserved } = req.body;

        // Verify if product exists
        const products = await db.query('SELECT id FROM products WHERE id = ?', [id]);
        if (products.length === 0) {
            return response.error(res, 'Product not found', 404);
        }

        const result = await db.query(
            'UPDATE inventory SET on_hand = ?, wip = ?, reserved = ? WHERE product_id = ?',
            [on_hand, wip, reserved, id]
        );

        if (result.affectedRows === 0) {
            // If for some reason the inventory record doesn't exist, create it
            await db.query(
                'INSERT INTO inventory (product_id, on_hand, wip, reserved) VALUES (?, ?, ?, ?)',
                [id, on_hand || 0, wip || 0, reserved || 0]
            );
        }

        return response.success(res, 'Inventory updated successfully');
    } catch (error) {
        next(error);
    }
};
