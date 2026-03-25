const db = require('../config/db');
const recEngine = require('./recommendationEngine');

/**
 * Core Balancing Engine Logic
 * This engine simulates the future inventory state based on current stock, 
 * pending orders, and expected supplies.
 */

exports.runBalancing = async () => {
    const startTime = Date.now();
    console.log('--- Starting Balancing Engine Run ---');
    
    try {
        const products = await db.query('SELECT id, name, safety_stock FROM products WHERE is_active = TRUE');
        let totalAlerts = 0;

        for (const product of products) {
            const projections = await this.calculateProjections(product.id);
            const alerts = await this.checkImbalances(product, projections);
            
            // Carbon Compliance Check
            const carbonResult = await db.query(
                'SELECT SUM(carbon_footprint) as total_carbon FROM purchase_orders WHERE product_id = ? AND status = "open"',
                [product.id]
            );
            const totalCarbon = carbonResult[0]?.total_carbon || 0;
            const thresholdResult = await db.query('SELECT carbon_threshold FROM products WHERE id = ?', [product.id]);
            const threshold = thresholdResult[0]?.carbon_threshold || 1000;

            if (totalCarbon > threshold) {
                alerts.push({
                    type: 'esg_breach',
                    severity: 'medium',
                    message: `ESG Warning: Total carbon footprint of pending shipments (${totalCarbon}) exceeds compliance threshold (${threshold}) for ${product.name}.`,
                    date: new Date().toISOString().split('T')[0]
                });
            }

            totalAlerts += alerts.length;
            
            // Explicitly set risk_status based on alerts
            const riskStatus = alerts.some(a => a.severity === 'critical' || a.severity === 'high') ? 'At Risk' : 'Safe';
            await db.query('UPDATE products SET risk_status = ? WHERE id = ?', [riskStatus, product.id]);
            
            // Persist alerts (moved logic to checkImbalances or here)
            // Wait, checkImbalances already persists. I should probably move the persistence logic here or pass the extra alerts to it.
            // Let's just persist the extra ESG alert here for simplicity.
            if (totalCarbon > threshold) {
                 const existing = await db.query(
                    'SELECT id FROM alerts WHERE product_id = ? AND alert_type = "esg_breach" AND status = "open"',
                    [product.id]
                );
                if (existing.length === 0) {
                    const result = await db.query(
                        'INSERT INTO alerts (product_id, alert_type, severity, message, alert_date) VALUES (?, "esg_breach", "medium", ?, ?)',
                        [product.id, `ESG Warning: Carbon footprint (${totalCarbon}) exceeds threshold (${threshold})`, new Date()]
                    );
                    await recEngine.generateRecommendations(result.insertId);
                }
            }
        }

        const executionTime = Date.now() - startTime;
        await db.query(
            'INSERT INTO balancing_runs (products_checked, alerts_generated, execution_time_ms) VALUES (?, ?, ?)',
            [products.length, totalAlerts, executionTime]
        );
        
        console.log(`--- Balancing Run Completed: ${products.length} products checked, ${totalAlerts} alerts generated in ${executionTime}ms ---`);
        return { productsChecked: products.length, alertsGenerated: totalAlerts };
    } catch (error) {
        console.error('Balancing Engine Run Failed:', error);
        throw error;
    }
};

exports.calculateProjections = async (productId, daysAhead = 14) => {
    // 1. Get current inventory
    const inventoryResult = await db.query('SELECT on_hand FROM inventory WHERE product_id = ?', [productId]);
    let currentStock = inventoryResult.length > 0 ? inventoryResult[0].on_hand : 0;

    // 2. Get future demand (orders)
    const orders = await db.query(
        'SELECT due_date, SUM(quantity) as total_qty FROM orders WHERE product_id = ? AND status = "pending" GROUP BY due_date',
        [productId]
    );

    // 3. Get future supply (purchase orders)
    const supplies = await db.query(
        'SELECT expected_date, SUM(quantity) as total_qty FROM purchase_orders WHERE product_id = ? AND status = "open" GROUP BY expected_date',
        [productId]
    );

    // 4. Get capacity
    const capacityResult = await db.query('SELECT daily_capacity FROM capacity WHERE product_id = ?', [productId]);
    const dailyCapacity = capacityResult.length > 0 ? capacityResult[0].daily_capacity : 0;

    // Projection calculation
    const projections = [];
    const today = new Date();
    
    for (let i = 0; i < daysAhead; i++) {
        const projectionDate = new Date(today);
        projectionDate.setDate(today.getDate() + i);
        const dateStr = projectionDate.toISOString().split('T')[0];

        // Apply demand for this date
        const dayDemand = orders.find(o => new Date(o.due_date).toISOString().split('T')[0] === dateStr)?.total_qty || 0;
        
        // Apply supply for this date
        const daySupply = supplies.find(s => new Date(s.expected_date).toISOString().split('T')[0] === dateStr)?.total_qty || 0;

        // Note: Production capacity could be added here if we assume it's always running
        // For a simple model, we assume stock increases by supply and decreases by demand.
        
        currentStock = currentStock + daySupply - dayDemand;

        projections.push({
            date: dateStr,
            projectedStock: currentStock,
            demand: dayDemand,
            supply: daySupply,
            capacity: dailyCapacity
        });
    }

    return projections;
};

exports.checkImbalances = async (product, projections) => {
    const alerts = [];
    
    for (const p of projections) {
        // Stockout check
        if (p.projectedStock < 0) {
            alerts.push({
                type: 'stockout',
                severity: 'critical',
                message: `Potential stockout of ${product.name} on ${p.date}. Projected: ${p.projectedStock}`,
                date: p.date
            });
            break; // Report first stockout only
        }

        // Safety stock check
        if (p.projectedStock < product.safety_stock && p.projectedStock >= 0) {
            alerts.push({
                type: 'stockout',
                severity: 'high',
                message: `Stock level for ${product.name} falls below safety stock (${product.safety_stock}) on ${p.date}. Projected: ${p.projectedStock}`,
                date: p.date
            });
            break;
        }
        
        // Overstock check (example: 10x safety stock)
        if (product.safety_stock > 0 && p.projectedStock > product.safety_stock * 10) {
             alerts.push({
                type: 'overstock',
                severity: 'low',
                message: `Excessive inventory for ${product.name} detected on ${p.date}. Projected: ${p.projectedStock}`,
                date: p.date
            });
            break;
        }

        // Capacity check
        if (p.demand > p.capacity && p.capacity > 0) {
            alerts.push({
                type: 'capacity_risk',
                severity: 'medium',
                message: `Demand (${p.demand}) exceeds daily capacity (${p.capacity}) for ${product.name} on ${p.date}.`,
                date: p.date
            });
        }
    }

    // Persist alerts to DB
    for (const alert of alerts) {
        // Check if similar open alert exists to avoid duplicates
        const existing = await db.query(
            'SELECT id FROM alerts WHERE product_id = ? AND alert_type = ? AND status = "open" AND message = ?',
            [product.id, alert.type, alert.message]
        );

        if (existing.length === 0) {
            const result = await db.query(
                'INSERT INTO alerts (product_id, alert_type, severity, message, alert_date) VALUES (?, ?, ?, ?, ?)',
                [product.id, alert.type, alert.severity, alert.message, new Date()]
            );

            // Generate recommendation for the new alert
            await recEngine.generateRecommendations(result.insertId);
        }
    }

    return alerts;
};
