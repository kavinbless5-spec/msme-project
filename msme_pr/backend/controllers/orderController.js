const db = require('../config/db');
const response = require('../utils/response');

// Get all orders
exports.getAllOrders = async (req, res, next) => {
    try {
        const query = `
            SELECT o.*, p.name as product_name, p.sku as product_sku
            FROM orders o
            JOIN products p ON o.product_id = p.id
            ORDER BY o.due_date ASC
        `;
        const orders = await db.query(query);
        return response.success(res, 'Orders retrieved successfully', orders);
    } catch (error) {
        next(error);
    }
};

// Create order
exports.createOrder = async (req, res, next) => {
    try {
        const { product_id, order_number, quantity, due_date } = req.body;

        if (!product_id || !quantity || !due_date) {
            return response.error(res, 'Product ID, quantity, and due date are required', 400);
        }

        const result = await db.query(
            'INSERT INTO orders (product_id, order_number, quantity, due_date, status) VALUES (?, ?, ?, ?, ?)',
            [product_id, order_number, quantity, due_date, 'pending']
        );

        return response.success(res, 'Order created successfully', { id: result.insertId }, 201);
    } catch (error) {
        next(error);
    }
};

// Update order status or details
exports.updateOrder = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { quantity, due_date, status } = req.body;

        const result = await db.query(
            'UPDATE orders SET quantity = ?, due_date = ?, status = ? WHERE id = ?',
            [quantity, due_date, status, id]
        );

        if (result.affectedRows === 0) {
            return response.error(res, 'Order not found', 404);
        }

        return response.success(res, 'Order updated successfully');
    } catch (error) {
        next(error);
    }
};

exports.deleteOrder = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await db.query('DELETE FROM orders WHERE id = ?', [id]);
        if (result.affectedRows === 0) return response.error(res, 'Order not found', 404);
        return response.success(res, 'Order deleted successfully');
    } catch (error) {
        next(error);
    }
};
