-- Replace with a real bcrypt hash generated in auth-service.
INSERT INTO users(first_name, last_name, email, password, role)
VALUES('Admin', 'User', 'admin@parking.com', '$2b$12$replace.with.real.hash', 'ADMIN')
ON CONFLICT (email) DO NOTHING;

INSERT INTO parkings(code, name, total_spaces, available_spaces, location, fee_per_hour)
VALUES('PK001', 'Kigali City Center Parking', 100, 100, 'Kigali Downtown', 500)
ON CONFLICT (code) DO NOTHING;
