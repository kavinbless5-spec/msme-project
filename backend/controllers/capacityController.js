const db = require('../config/db');
const response = require('../utils/response');

// Get all capacities
exports.getAllCapacities = async (req, res, next) => {
    try {
        const query = `
            SELECT c.*, p.name as product_name, p.sku as product_sku
            FROM capacity c
            JOIN products p ON c.product_id = p.id
            ORDER BY p.name ASC
        `;
        const capacities = await db.query(query);
        return response.success(res, 'Capacities retrieved successfully', capacities);
    } catch (error) {
        next(error);
    }
};

// Update or create capacity
exports.updateCapacity = async (req, res, next) => {
    try {
        const { id } = req.params; // product_id
        const { daily_capacity, shift_hours, setup_time_minutes } = req.body;

        const result = await db.query(
            `INSERT INTO capacity (product_id, daily_capacity, shift_hours, setup_time_minutes) 
             VALUES (?, ?, ?, ?) 
             ON DUPLICATE KEY UPDATE 
             daily_capacity = VALUES(daily_capacity), 
             shift_hours = VALUES(shift_hours), 
             setup_time_minutes = VALUES(setup_time_minutes)`,
            [id, daily_capacity, shift_hours || 8, setup_time_minutes || 0]
        );

        return response.success(res, 'Capacity updated successfully');
    } catch (error) {
        next(error);
    }
};
