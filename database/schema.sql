-- KisanSathi Database Schema

CREATE TABLE login_details (
    email VARCHAR(255) PRIMARY KEY,
    password VARCHAR(255),
    role VARCHAR(20)
);

CREATE TABLE crop_price_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    state VARCHAR(255),
    district VARCHAR(255),
    market VARCHAR(255),
    commodity VARCHAR(255),
    variety VARCHAR(255),
    min_price DOUBLE,
    max_price DOUBLE,
    modal_price DOUBLE,
    arrival_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_updated_at TIMESTAMP
);
