USE msme_control;

-- 1. Damaged Stock & Replacement Workflow
ALTER TABLE purchase_orders MODIFY COLUMN status ENUM('open','received','delayed','cancelled','damaged') DEFAULT 'open';
ALTER TABLE purchase_orders ADD COLUMN is_replacement BOOLEAN DEFAULT FALSE;
ALTER TABLE purchase_orders ADD COLUMN parent_po_id INT NULL;
ALTER TABLE purchase_orders ADD CONSTRAINT fk_parent_po FOREIGN KEY (parent_po_id) REFERENCES purchase_orders(id);

-- 2. Dynamic Insurance Layer
CREATE TABLE IF NOT EXISTS insurance_policies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    purchase_order_id INT NOT NULL,
    premium DECIMAL(15, 2) NOT NULL,
    coverage_amount DECIMAL(15, 2) NOT NULL,
    status ENUM('active', 'claimed', 'expired') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (purchase_order_id) REFERENCES purchase_orders(id)
);

ALTER TABLE purchase_orders ADD COLUMN insurance_status ENUM('none', 'applied', 'claimed') DEFAULT 'none';

-- 3. Carbon & Compliance Tracking
ALTER TABLE alerts MODIFY COLUMN alert_type ENUM('stockout', 'overstock', 'capacity_risk', 'supplier_delay', 'esg_breach');
ALTER TABLE purchase_orders ADD COLUMN carbon_footprint DECIMAL(10, 2) DEFAULT 0.00;
ALTER TABLE products ADD COLUMN carbon_threshold DECIMAL(10, 2) DEFAULT 100.00;

-- 4. Smart Reorder Suggestions
ALTER TABLE recommendations ADD COLUMN suggested_quantity INT DEFAULT NULL;
ALTER TABLE recommendations ADD COLUMN suggested_supplier_id INT DEFAULT NULL;
ALTER TABLE recommendations ADD CONSTRAINT fk_suggested_supplier FOREIGN KEY (suggested_supplier_id) REFERENCES suppliers(id);

-- 5. Trust Score Ledger
CREATE TABLE IF NOT EXISTS trust_scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    supplier_id INT NOT NULL,
    score DECIMAL(5, 2) DEFAULT 50.00,
    change_amount DECIMAL(5, 2) NOT NULL,
    reason VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
);

-- Update Escrow status to handle disputes/damaged goods
ALTER TABLE escrow MODIFY COLUMN status ENUM('held', 'released', 'refunded', 'disputed') DEFAULT 'held';
