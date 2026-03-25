/* =====================================================
   MSME CONTROL TOWER DATABASE SCHEMA
   Real-Time Supply–Demand Balancing System
   ===================================================== */

DROP DATABASE IF EXISTS msme_control;
CREATE DATABASE msme_control;
USE msme_control;


/* =====================================================
   1. PRODUCTS (MASTER DATA)
   ===================================================== */

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sku VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,

    safety_stock INT DEFAULT 0,
    lead_time_days INT DEFAULT 3,

    unit VARCHAR(20) DEFAULT 'pcs',
    is_active BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


/* =====================================================
   2. INVENTORY
   ===================================================== */

CREATE TABLE inventory (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,

    on_hand INT DEFAULT 0,
    wip INT DEFAULT 0,
    reserved INT DEFAULT 0,

    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    UNIQUE(product_id),

    FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE CASCADE
);


/* =====================================================
   3. CUSTOMER ORDERS (DEMAND)
   ===================================================== */

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,

    product_id INT NOT NULL,
    order_number VARCHAR(50),

    quantity INT NOT NULL,
    due_date DATE NOT NULL,

    status ENUM('pending','completed','cancelled')
        DEFAULT 'pending',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (product_id)
        REFERENCES products(id)
);


/* =====================================================
   4. SUPPLIERS
   ===================================================== */

CREATE TABLE suppliers (
    id INT AUTO_INCREMENT PRIMARY KEY,

    supplier_name VARCHAR(150) NOT NULL,
    contact_person VARCHAR(100),
    phone VARCHAR(30),
    email VARCHAR(120),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


/* =====================================================
   5. PURCHASE ORDERS (INCOMING SUPPLY)
   ===================================================== */

CREATE TABLE purchase_orders (
    id INT AUTO_INCREMENT PRIMARY KEY,

    product_id INT NOT NULL,
    supplier_id INT NOT NULL,

    quantity INT NOT NULL,

    order_date DATE,
    expected_date DATE,

    status ENUM('open','received','delayed','cancelled')
        DEFAULT 'open',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (product_id)
        REFERENCES products(id),

    FOREIGN KEY (supplier_id)
        REFERENCES suppliers(id)
);


/* =====================================================
   6. PRODUCTION CAPACITY
   ===================================================== */

CREATE TABLE capacity (
    id INT AUTO_INCREMENT PRIMARY KEY,

    product_id INT NOT NULL,

    daily_capacity INT NOT NULL,
    shift_hours INT DEFAULT 8,
    setup_time_minutes INT DEFAULT 0,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    UNIQUE(product_id),

    FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE CASCADE
);


/* =====================================================
   7. ALERTS (SYSTEM OUTPUT)
   ===================================================== */

CREATE TABLE alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,

    product_id INT NOT NULL,

    alert_type ENUM(
        'stockout',
        'overstock',
        'capacity_risk',
        'supplier_delay'
    ),

    severity ENUM(
        'low',
        'medium',
        'high',
        'critical'
    ),

    message TEXT NOT NULL,

    alert_date DATETIME DEFAULT CURRENT_TIMESTAMP,

    status ENUM(
        'open',
        'acknowledged',
        'resolved'
    ) DEFAULT 'open',

    FOREIGN KEY (product_id)
        REFERENCES products(id)
);


/* =====================================================
   8. RECOMMENDATIONS
   ===================================================== */

CREATE TABLE recommendations (
    id INT AUTO_INCREMENT PRIMARY KEY,

    product_id INT NOT NULL,
    alert_id INT,

    action_type VARCHAR(100),
    suggestion TEXT NOT NULL,

    priority INT DEFAULT 1,

    approval_status ENUM(
        'pending',
        'approved',
        'rejected'
    ) DEFAULT 'pending',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (product_id)
        REFERENCES products(id),

    FOREIGN KEY (alert_id)
        REFERENCES alerts(id)
        ON DELETE SET NULL
);


/* =====================================================
   9. BALANCING ENGINE RUN LOG
   ===================================================== */

CREATE TABLE balancing_runs (
    id INT AUTO_INCREMENT PRIMARY KEY,

    run_time DATETIME DEFAULT CURRENT_TIMESTAMP,

    products_checked INT,
    alerts_generated INT,

    execution_time_ms INT
);


/* =====================================================
   10. DEMAND FORECAST SNAPSHOT (OPTIONAL)
   ===================================================== */

CREATE TABLE demand_forecasts (
    id INT AUTO_INCREMENT PRIMARY KEY,

    product_id INT NOT NULL,

    forecast_date DATE,
    predicted_demand INT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (product_id)
        REFERENCES products(id)
);


/* =====================================================
   SCHEMA CREATION COMPLETED
   ===================================================== */
