const db = require('../config/db');
require('dotenv').config();

async function seedData() {
    try {
        console.log('--- 🚀 Starting Comprehensive MSME Data Seeding ---');

        // Clear existing test data to avoid duplicates (Optional but recommended for clean state)
        console.log('Cleaning existing data...');
        await db.query('SET FOREIGN_KEY_CHECKS = 0');
        await db.query('TRUNCATE TABLE verifications');
        await db.query('TRUNCATE TABLE escrow');
        await db.query('TRUNCATE TABLE recommendations');
        await db.query('TRUNCATE TABLE alerts');
        await db.query('TRUNCATE TABLE balancing_runs');
        await db.query('TRUNCATE TABLE capacity');
        await db.query('TRUNCATE TABLE purchase_orders');
        await db.query('TRUNCATE TABLE suppliers');
        await db.query('TRUNCATE TABLE orders');
        await db.query('TRUNCATE TABLE inventory');
        await db.query('TRUNCATE TABLE products');
        await db.query('SET FOREIGN_KEY_CHECKS = 1');

        // 1. PRODUCTS & INVENTORY
        console.log('Seeding Products & Inventory...');
        
        // Product 1: High Demand / Risk Scenario
        const p1 = await db.query('INSERT INTO products (sku, name, safety_stock, lead_time_days, risk_status) VALUES (?, ?, ?, ?, ?)', 
            ['SKU-001', 'Smart Sensor Pro', 50, 5, 'At Risk']);
        const prod1Id = p1.insertId;
        await db.query('INSERT INTO inventory (product_id, on_hand, wip, reserved) VALUES (?, ?, ?, ?)', [prod1Id, 40, 10, 5]);

        // Product 2: Stable Scenario
        const p2 = await db.query('INSERT INTO products (sku, name, safety_stock, lead_time_days, risk_status) VALUES (?, ?, ?, ?, ?)', 
            ['SKU-002', 'Industrial Controller', 20, 10, 'Safe']);
        const prod2Id = p2.insertId;
        await db.query('INSERT INTO inventory (product_id, on_hand, wip, reserved) VALUES (?, ?, ?, ?)', [prod2Id, 100, 20, 0]);

        // Product 3: Stockout Scenario
        const p3 = await db.query('INSERT INTO products (sku, name, safety_stock, lead_time_days, risk_status) VALUES (?, ?, ?, ?, ?)', 
            ['SKU-003', 'Legacy Relay', 10, 3, 'At Risk']);
        const prod3Id = p3.insertId;
        await db.query('INSERT INTO inventory (product_id, on_hand, wip, reserved) VALUES (?, ?, ?, ?)', [prod3Id, 2, 0, 0]);


        // 2. SUPPLIERS & PURCHASE ORDERS
        console.log('Seeding Suppliers & POs...');
        const s1 = await db.query('INSERT INTO suppliers (supplier_name, contact_person) VALUES (?, ?)', ['Global Parts Ltd', 'John Doe']);
        const supplierId = s1.insertId;

        const nextWeek = new Date(); nextWeek.setDate(nextWeek.getDate() + 7);
        await db.query('INSERT INTO purchase_orders (product_id, supplier_id, quantity, expected_date, status) VALUES (?, ?, ?, ?, ?)', 
            [prod1Id, supplierId, 100, nextWeek, 'open']);
        await db.query('INSERT INTO purchase_orders (product_id, supplier_id, quantity, expected_date, status) VALUES (?, ?, ?, ?, ?)', 
            [prod3Id, supplierId, 50, nextWeek, 'delayed']);


        // 3. CAPACITY
        console.log('Seeding Capacity...');
        await db.query('INSERT INTO capacity (product_id, daily_capacity) VALUES (?, ?)', [prod1Id, 30]);
        await db.query('INSERT INTO capacity (product_id, daily_capacity) VALUES (?, ?)', [prod2Id, 100]);


        // 4. ORDERS & ESCROW
        console.log('Seeding Orders & Escrow Payments...');
        
        // Order for Prod 1 (Held in Escrow)
        const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
        const o1 = await db.query('INSERT INTO orders (product_id, order_number, quantity, due_date, status) VALUES (?, ?, ?, ?, ?)', 
            [prod1Id, 'ORD-2026-001', 80, tomorrow, 'pending']);
        const order1Id = o1.insertId;
        await db.query('INSERT INTO escrow (order_id, amount, status) VALUES (?, ?, ?)', [order1Id, 1500.00, 'held']);

        // Order for Prod 2 (Already Released/Verified)
        const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
        const o2 = await db.query('INSERT INTO orders (product_id, order_number, quantity, due_date, status) VALUES (?, ?, ?, ?, ?)', 
            [prod2Id, 'ORD-2026-002', 20, yesterday, 'completed']);
        const order2Id = o2.insertId;
        await db.query('INSERT INTO escrow (order_id, amount, status, released_at) VALUES (?, ?, ?, ?)', 
            [order2Id, 500.00, 'released', yesterday]);


        // 5. SHIPMENT VERIFICATIONS
        console.log('Seeding Shipment Verifications...');
        
        // Pending verification for Order 1
        await db.query('INSERT INTO verifications (order_id, qr_code, status) VALUES (?, ?, ?)', 
            [order1Id, 'QR-DEMO-2026-001', 'pending']);

        // Completed verification for Order 2
        await db.query('INSERT INTO verifications (order_id, qr_code, status, gps_location, verified_at) VALUES (?, ?, ?, ?, ?)', 
            [order2Id, 'QR-DEMO-2026-002', 'verified', '12.9716° N, 77.5946° E', yesterday]);


        console.log('\n--- ✅ Seeding Completed Successfully ---');
        console.log('Data prepared for Risk Detection, Escrow, and Verification demos.');
        
    } catch (error) {
        console.error('❌ Seeding failed:', error);
    } finally {
        process.exit();
    }
}

seedData();
