const db = require('../config/db');
const response = require('../utils/response');

// --- Escrow Management ---

exports.getEscrowSummary = async (req, res, next) => {
    try {
        const query = `
            SELECT e.*, o.order_number, p.name as product_name 
            FROM escrow e
            JOIN orders o ON e.order_id = o.id
            JOIN products p ON o.product_id = p.id
            ORDER BY e.held_at DESC
        `;
        const summary = await db.query(query);
        return response.success(res, 'Escrow summary retrieved', summary);
    } catch (error) {
        next(error);
    }
};

exports.holdPayment = async (req, res, next) => {
    try {
        const { order_id, amount } = req.body;
        const result = await db.query(
            'INSERT INTO escrow (order_id, amount, status) VALUES (?, ?, ?)',
            [order_id, amount, 'held']
        );
        return response.success(res, 'Payment held in escrow', { id: result.insertId });
    } catch (error) {
        next(error);
    }
};

// --- Verification & Proof of Delivery ---

exports.generateShipmentQR = async (req, res, next) => {
    try {
        const { order_id } = req.body;
        const qrCode = `QR-MSME-${order_id}-${Date.now()}`;
        
        await db.query(
            'INSERT INTO verifications (order_id, qr_code, status) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE qr_code = VALUES(qr_code)',
            [order_id, qrCode, 'pending']
        );

        return response.success(res, 'Shipment QR generated', { qr_code: qrCode });
    } catch (error) {
        next(error);
    }
};

exports.verifyDelivery = async (req, res, next) => {
    try {
        const { qr_code, proof_image_url, gps_location } = req.body;

        // 1. Verify the shipment
        const verification = await db.query(
            'SELECT * FROM verifications WHERE qr_code = ? AND status = "pending"',
            [qr_code]
        );

        if (verification.length === 0) {
            return response.error(res, 'Invalid or already verified QR code', 400);
        }

        const order_id = verification[0].order_id;

        // 2. Update verification status
        await db.query(
            'UPDATE verifications SET status = "verified", proof_image_url = ?, gps_location = ?, verified_at = CURRENT_TIMESTAMP WHERE qr_code = ?',
            [proof_image_url, gps_location, qr_code]
        );

        // 3. Trigger Trust-Based Escrow Release
        // Check current trust score to decide release speed
        const poResult = await db.query(
            'SELECT supplier_id FROM purchase_orders WHERE product_id = (SELECT product_id FROM orders WHERE id = ?) ORDER BY created_at DESC LIMIT 1',
            [order_id]
        );

        let trustScore = 50.00;
        let supplierId = null;
        if (poResult.length > 0) {
            supplierId = poResult[0].supplier_id;
            const scoreResult = await db.query('SELECT score FROM trust_scores WHERE supplier_id = ? ORDER BY created_at DESC LIMIT 1', [supplierId]);
            trustScore = scoreResult.length > 0 ? parseFloat(scoreResult[0].score) : 50.00;
        }

        // Logic: Trust > 80: Instant Release | Trust < 60: Verification Hold
        if (trustScore >= 80) {
            await db.query(
                'UPDATE escrow SET status = "released", released_at = CURRENT_TIMESTAMP WHERE order_id = ? AND status = "held"',
                [order_id]
            );
        } else {
            // Put into a 'disputed' or 'pending_clearance' state (represented here by not releasing yet)
            console.log(`[Trust Alert] Order ${order_id} held for 48h clearance due to low trust score (${trustScore})`);
        }

        // 4. Update Trust Score Ledger
        if (supplierId) {
            await db.query(
                'INSERT INTO trust_scores (supplier_id, score, change_amount, reason) VALUES (?, (SELECT COALESCE(MAX(score), 50.00) FROM trust_scores ts WHERE supplier_id = ?) + 1.5, 1.5, ?)',
                [supplierId, supplierId, 'Verified successful delivery']
            );
        }

        return response.success(res, trustScore >= 80 ? 'Delivery verified and payment released instantly!' : 'Delivery verified. Payment held for 48h trust clearance.');
    } catch (error) {
        next(error);
    }
};

exports.getTrustHistory = async (req, res, next) => {
    try {
        const { supplier_id } = req.query;
        let query = `
            SELECT t.*, s.supplier_name 
            FROM trust_scores t
            JOIN suppliers s ON t.supplier_id = s.id
            ORDER BY t.created_at DESC
        `;
        let params = [];
        if (supplier_id) {
            query = `
                SELECT t.*, s.supplier_name 
                FROM trust_scores t
                JOIN suppliers s ON t.supplier_id = s.id
                WHERE t.supplier_id = ?
                ORDER BY t.created_at DESC
            `;
            params = [supplier_id];
        }
        
        const history = await db.query(query, params);
        return response.success(res, 'Trust history retrieved', history);
    } catch (error) {
        next(error);
    }
};

exports.getTrustSummary = async (req, res, next) => {
    try {
        const query = `
            SELECT s.id, s.supplier_name, COALESCE(t.score, 50.00) as current_score
            FROM suppliers s
            LEFT JOIN (
                SELECT supplier_id, score 
                FROM trust_scores 
                WHERE id IN (SELECT MAX(id) FROM trust_scores GROUP BY supplier_id)
            ) t ON s.id = t.supplier_id
        `;
        const summary = await db.query(query);
        return response.success(res, 'Trust summary retrieved', summary);
    } catch (error) {
        next(error);
    }
};
