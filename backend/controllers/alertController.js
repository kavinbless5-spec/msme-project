const db = require('../config/db');
const response = require('../utils/response');

// Get alerts with optional filters
exports.getAllAlerts = async (req, res, next) => {
    try {
        const { severity, status, productId } = req.query;
        let query = `
            SELECT a.*, p.name as product_name, p.sku as product_sku
            FROM alerts a
            JOIN products p ON a.product_id = p.id
            WHERE 1=1
        `;
        const params = [];

        if (severity) {
            query += ' AND a.severity = ?';
            params.push(severity);
        }
        if (status) {
            query += ' AND a.status = ?';
            params.push(status);
        }
        if (productId) {
            query += ' AND a.product_id = ?';
            params.push(productId);
        }

        query += ' ORDER BY a.alert_date DESC';

        const alerts = await db.query(query, params);
        return response.success(res, 'Alerts retrieved successfully', alerts);
    } catch (error) {
        next(error);
    }
};

// Update alert status
exports.updateAlertStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // open, acknowledged, resolved

        const result = await db.query('UPDATE alerts SET status = ? WHERE id = ?', [status, id]);

        if (result.affectedRows === 0) {
            return response.error(res, 'Alert not found', 404);
        }

        return response.success(res, 'Alert status updated successfully');
    } catch (error) {
        next(error);
    }
};
