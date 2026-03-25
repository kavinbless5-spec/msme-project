const db = require('../config/db');
const response = require('../utils/response');

// Get all recommendations
exports.getAllRecommendations = async (req, res, next) => {
    try {
        const { approval_status, priority } = req.query;
        let query = `
            SELECT r.*, p.name as product_name, p.sku as product_sku, a.alert_type, a.message as alert_message
            FROM recommendations r
            JOIN products p ON r.product_id = p.id
            LEFT JOIN alerts a ON r.alert_id = a.id
            WHERE 1=1
        `;
        const params = [];

        if (approval_status) {
            query += ' AND r.approval_status = ?';
            params.push(approval_status);
        }
        if (priority) {
            query += ' AND r.priority = ?';
            params.push(priority);
        }

        query += ' ORDER BY r.priority DESC, r.created_at DESC';

        const recs = await db.query(query, params);
        return response.success(res, 'Recommendations retrieved successfully', recs);
    } catch (error) {
        next(error);
    }
};

// Approve or reject recommendation
exports.updateRecommendationStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // pending, approved, rejected

        const result = await db.query('UPDATE recommendations SET approval_status = ? WHERE id = ?', [status, id]);

        if (result.affectedRows === 0) {
            return response.error(res, 'Recommendation not found', 404);
        }

        // If approved, we might trigger an actual action in a real system (e.g., create a PO)
        // For this project, we just track the status.

        return response.success(res, `Recommendation ${status} successfully`);
    } catch (error) {
        next(error);
    }
};
