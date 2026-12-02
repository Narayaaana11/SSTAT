-- Production Seed Data for Sri Sadhguru Tours & Travels (sadhguru-db)
-- Contains only Owner and Primary Driver accounts (no sample/demo records).

INSERT INTO users (id, name, phone, email, password, role, assigned_vehicle, duty_status) VALUES
('usr-owner-rathan', 'Rathan Kanna', '8106117704', 'owner@srisadhgurutoursandtravels.com', 'Sadhguru@2026', 'owner', 'Toyota Innova Crysta (TS 08 UB 4512)', 'Available'),
('usr-drv-shiva', 'K. Shiva Kumar', '9398522128', 'shiva.driver@srisadhguru.com', 'Driver@2026', 'driver', 'Toyota Innova Crysta (TS 08 UB 4512)', 'Available');
