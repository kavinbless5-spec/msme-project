-- 1. Orders
ALTER TABLE orders DROP FOREIGN KEY orders_ibfk_1;
ALTER TABLE orders ADD CONSTRAINT orders_ibfk_1 
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE;

-- 2. Purchase Orders
ALTER TABLE purchase_orders DROP FOREIGN KEY purchase_orders_ibfk_1;
ALTER TABLE purchase_orders ADD CONSTRAINT purchase_orders_ibfk_1 
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE;

-- 3. Alerts
ALTER TABLE alerts DROP FOREIGN KEY alerts_ibfk_1;
ALTER TABLE alerts ADD CONSTRAINT alerts_ibfk_1 
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE;

-- 4. Recommendations
ALTER TABLE recommendations DROP FOREIGN KEY recommendations_ibfk_1;
ALTER TABLE recommendations ADD CONSTRAINT recommendations_ibfk_1 
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE;

-- 5. Demand Forecasts
ALTER TABLE demand_forecasts DROP FOREIGN KEY demand_forecasts_ibfk_1;
ALTER TABLE demand_forecasts ADD CONSTRAINT demand_forecasts_ibfk_1 
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE;

-- 6. Escrow (Depends on Orders)
ALTER TABLE escrow DROP FOREIGN KEY escrow_ibfk_1;
ALTER TABLE escrow ADD CONSTRAINT escrow_ibfk_1 
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE;

-- 7. Verifications (Depends on Orders)
ALTER TABLE verifications DROP FOREIGN KEY verifications_ibfk_1;
ALTER TABLE verifications ADD CONSTRAINT verifications_ibfk_1 
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE;
