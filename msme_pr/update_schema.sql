CREATE TABLE IF NOT EXISTS escrow (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    status ENUM('held', 'released', 'refunded') DEFAULT 'held',
    held_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    released_at TIMESTAMP NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE IF NOT EXISTS verifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    qr_code VARCHAR(255) UNIQUE,
    proof_image_url TEXT,
    gps_location VARCHAR(100),
    verified_at TIMESTAMP NULL,
    status ENUM('pending', 'verified') DEFAULT 'pending',
    FOREIGN KEY (order_id) REFERENCES orders(id)
);

-- Using a procedure to safely add the column if it doesn't exist
DROP PROCEDURE IF EXISTS AddRiskStatus;
DELIMITER //
CREATE PROCEDURE AddRiskStatus()
BEGIN
    IF NOT EXISTS (
        SELECT * FROM INFORMATION_SCHEMA.COLUMNS 
        WHERE TABLE_NAME = 'products' AND COLUMN_NAME = 'risk_status' AND TABLE_SCHEMA = 'msme_control'
    ) THEN
        ALTER TABLE products ADD COLUMN risk_status ENUM('Safe', 'At Risk') DEFAULT 'Safe';
    END IF;
END //
DELIMITER ;
CALL AddRiskStatus();
DROP PROCEDURE IF EXISTS AddRiskStatus;
