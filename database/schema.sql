CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('ADMIN','ATTENDANT')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS parkings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    total_spaces INT NOT NULL,
    available_spaces INT NOT NULL,
    location VARCHAR(255) NOT NULL,
    fee_per_hour DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS car_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plate_number VARCHAR(20) NOT NULL,
    parking_id UUID REFERENCES parkings(id),
    entry_datetime TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    exit_datetime TIMESTAMP NULL,
    charged_amount DECIMAL(10,2) DEFAULT 0,
    status VARCHAR(20) DEFAULT 'ENTERED' CHECK (status IN ('ENTERED', 'EXITED'))
);

CREATE TABLE IF NOT EXISTS tickets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    car_entry_id UUID REFERENCES car_entries(id),
    ticket_number VARCHAR(50) UNIQUE NOT NULL,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_car_entries_entry_datetime ON car_entries(entry_datetime);
CREATE INDEX IF NOT EXISTS idx_car_entries_exit_datetime ON car_entries(exit_datetime);
CREATE INDEX IF NOT EXISTS idx_car_entries_status ON car_entries(status);
CREATE INDEX IF NOT EXISTS idx_parkings_code ON parkings(code);
