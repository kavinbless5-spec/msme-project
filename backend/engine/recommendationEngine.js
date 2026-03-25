const db = require('../config/db');

/**
 * Recommendation Engine
 * Generates actionable suggestions based on active alerts.
 */

exports.generateRecommendations = async (alertId) => {
    try {
        // Fetch the alert
        const alerts = await db.query('SELECT * FROM alerts WHERE id = ?', [alertId]);
        if (alerts.length === 0) return;
        const alert = alerts[0];

        let actionType = '';
        let suggestion = '';
        let priority = 1;
        let suggestedQuantity = null;
        let suggestedSupplierId = null;

        switch (alert.alert_type) {
            case 'stockout':
                actionType = 'Smart Reorder';
                // Calculate suggested quantity (e.g. 2x safety stock or current shortfall)
                const productResult = await db.query('SELECT safety_stock FROM products WHERE id = ?', [alert.product_id]);
                const safetyStock = productResult[0]?.safety_stock || 100;
                suggestedQuantity = safetyStock * 2;
                
                // Find last supplier for this product
                const lastSupplier = await db.query(
                    'SELECT supplier_id FROM purchase_orders WHERE product_id = ? ORDER BY created_at DESC LIMIT 1',
                    [alert.product_id]
                );
                suggestedSupplierId = lastSupplier[0]?.supplier_id || 1; // Fallback to supplier 1

                suggestion = `Critical shortage detected. Proactively suggest reordering ${suggestedQuantity} units from your primary supplier to restore safety levels.`;
                priority = alert.severity === 'critical' ? 3 : 2;
                break;
            case 'overstock':
                actionType = 'Inventory Reduction';
                suggestion = `High inventory level detected. Suggesting delay of incoming purchase orders or promotional reallocation for product ID ${alert.product_id}.`;
                priority = 1;
                break;
            case 'capacity_risk':
                actionType = 'Capacity Adjustment';
                suggestion = `Production bottleneck detected. Suggesting shift extension or setup time optimization for product ID ${alert.product_id}.`;
                priority = 2;
                break;
            case 'supplier_delay':
                actionType = 'Alternative Sourcing';
                suggestion = `Supplier delay risks stockout. Suggesting contact with secondary suppliers for product ID ${alert.product_id}.`;
                priority = 2;
                break;
            case 'esg_breach':
                actionType = 'Sustainability Audit';
                suggestion = `Carbon footprint threshold exceeded. Suggesting carbon offset purchase or route optimization for upcoming shipments of product ID ${alert.product_id}.`;
                priority = 1;
                break;
            default:
                return;
        }

        // Check if recommendation already exists for this alert
        const existing = await db.query('SELECT id FROM recommendations WHERE alert_id = ?', [alertId]);
        if (existing.length === 0) {
            await db.query(
                'INSERT INTO recommendations (product_id, alert_id, action_type, suggestion, priority, suggested_quantity, suggested_supplier_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [alert.product_id, alert.id, actionType, suggestion, priority, suggestedQuantity, suggestedSupplierId]
            );
        }
    } catch (error) {
        console.error('Failed to generate recommendation:', error);
    }
};
