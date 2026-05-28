-- Default admin credentials:
--   Email:    admin@parking.com
--   Password: Admin@1234
--
-- Hash below is bcrypt (12 rounds) of "Admin@1234"
-- Use ON CONFLICT DO UPDATE so re-running this seed fixes a bad hash.

INSERT INTO users(first_name, last_name, email, password, role)
VALUES(
  'Admin',
  'User',
  'admin@parking.com',
  '$2b$12$GRlRaOObOfv6ssajbyBZHOQ1xHFuOeMRyRp1y0p6fmmaOBFRjYmdO',
  'ADMIN'
)
ON CONFLICT (email) DO UPDATE
  SET password = EXCLUDED.password,
      role     = EXCLUDED.role;

INSERT INTO parkings(code, name, total_spaces, available_spaces, location, fee_per_hour)
VALUES('PK001', 'Kigali City Center Parking', 100, 100, 'Kigali Downtown', 500)
ON CONFLICT (code) DO NOTHING;
