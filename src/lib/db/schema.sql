-- Cloudflare D1 / SQLite Database Schema for Sri Sadhguru Tours & Travels

-- 1. Reset / Clear existing tables for fresh initialization
DROP TABLE IF EXISTS gps_pings;
DROP TABLE IF EXISTS fleet_vehicles;
DROP TABLE IF EXISTS places_cms;
DROP TABLE IF EXISTS tours_cms;
DROP TABLE IF EXISTS routes_cms;
DROP TABLE IF EXISTS expenses;
DROP TABLE IF EXISTS quotations;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS duty_slips;
DROP TABLE IF EXISTS odometer_records;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS rate_cards;
DROP TABLE IF EXISTS festival_offers;
DROP TABLE IF EXISTS client_companies;

-- 2. Users & Drivers Roster Table
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  email TEXT,
  password TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('owner', 'driver', 'customer', 'admin')),
  assigned_vehicle TEXT,
  duty_status TEXT DEFAULT 'Available' CHECK(duty_status IN ('Available', 'On Duty', 'Off Duty')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 3. Commercial Fleet Rate Cards Table
CREATE TABLE rate_cards (
  id TEXT PRIMARY KEY,
  vehicle_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  capacity TEXT NOT NULL,
  per_km_rate REAL NOT NULL,
  airport_flat_rate REAL NOT NULL,
  local_8hr_80km REAL NOT NULL,
  driver_bata_per_day REAL NOT NULL DEFAULT 400,
  night_bata REAL NOT NULL DEFAULT 300,
  min_km_per_day REAL NOT NULL DEFAULT 300,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 4. Bookings Table
CREATE TABLE bookings (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  trip_type TEXT NOT NULL CHECK(trip_type IN ('airport', 'outstation', 'local', 'pilgrimage', 'wedding')),
  vehicle_type TEXT NOT NULL,
  pickup_address TEXT NOT NULL,
  drop_address TEXT NOT NULL,
  pickup_datetime TEXT NOT NULL,
  estimated_price REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK(status IN ('Pending', 'Confirmed', 'Driver Assigned', 'In Progress', 'Completed', 'Cancelled')),
  driver_name TEXT,
  driver_phone TEXT,
  vehicle_number TEXT,
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 5. Digital Duty Slips Table
CREATE TABLE duty_slips (
  id TEXT PRIMARY KEY,
  booking_id TEXT,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  driver_name TEXT NOT NULL,
  vehicle_number TEXT NOT NULL,
  vehicle_model TEXT NOT NULL,
  trip_route TEXT NOT NULL,
  start_km REAL NOT NULL,
  end_km REAL NOT NULL,
  total_km REAL NOT NULL,
  toll_parking REAL DEFAULT 0,
  driver_bata REAL DEFAULT 0,
  total_amount REAL NOT NULL,
  signature_data_url TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Auto_Approved' CHECK(status IN ('Auto_Approved', 'Approved', 'Pending')),
  completed_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (booking_id) REFERENCES bookings(id)
);

-- 6. Odometer Audit & Auto-Verified Mileage Log (No image storage needed)
CREATE TABLE odometer_records (
  id TEXT PRIMARY KEY,
  booking_id TEXT NOT NULL UNIQUE,
  driver_id TEXT,
  driver_name TEXT NOT NULL,
  vehicle_number TEXT NOT NULL,
  start_km REAL NOT NULL,
  end_km REAL DEFAULT 0,
  total_km REAL DEFAULT 0,
  start_photo_url TEXT DEFAULT '',
  end_photo_url TEXT DEFAULT '',
  rejection_reason TEXT,
  status TEXT NOT NULL DEFAULT 'Auto_Approved' CHECK(status IN ('Dispatched', 'Start_Submitted', 'Auto_Approved', 'Admin_Approved', 'Admin_Rejected', 'Customer_Confirmed')),
  customer_otp_verified INTEGER DEFAULT 1,
  start_time TEXT,
  end_time TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  completed_at TEXT
);

-- 7. Customer Reviews Table
CREATE TABLE reviews (
  id TEXT PRIMARY KEY,
  booking_id TEXT,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  overall_rating INTEGER NOT NULL CHECK(overall_rating BETWEEN 1 AND 5),
  driver_rating INTEGER,
  cleanliness_rating INTEGER,
  comfort_rating INTEGER,
  generated_review_text TEXT,
  is_positive_google_review INTEGER DEFAULT 1,
  feedback_notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (booking_id) REFERENCES bookings(id)
);

-- 8. Festival Offers & Promotional Banners Table
CREATE TABLE festival_offers (
  id TEXT PRIMARY KEY,
  festival_name TEXT NOT NULL,
  occasion TEXT NOT NULL DEFAULT '',
  discount_badge TEXT NOT NULL,
  banner_title TEXT NOT NULL,
  description TEXT,
  recommended_destinations TEXT DEFAULT '',
  booking_code TEXT NOT NULL UNIQUE,
  start_date TEXT NOT NULL DEFAULT '',
  end_date TEXT NOT NULL DEFAULT '',
  image_url TEXT DEFAULT '',
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 9. Client Companies Marquee Table
CREATE TABLE client_companies (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  industry TEXT NOT NULL,
  location TEXT NOT NULL,
  logo_text TEXT NOT NULL,
  accent_color TEXT NOT NULL DEFAULT '#0288d1',
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 10. Custom Quotations Table
CREATE TABLE IF NOT EXISTS quotations (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  pickup_address TEXT NOT NULL,
  drop_address TEXT NOT NULL,
  gps_lat REAL,
  gps_lng REAL,
  distance_km REAL,
  vehicle_type TEXT NOT NULL,
  pickup_datetime TEXT NOT NULL,
  notes TEXT,
  quoted_price REAL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK(status IN ('Pending', 'Quoted', 'Accepted', 'Rejected')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 11. Operational Expenses Table
CREATE TABLE IF NOT EXISTS expenses (
  id TEXT PRIMARY KEY,
  date TEXT NOT NULL DEFAULT (date('now')),
  category TEXT NOT NULL,
  description TEXT DEFAULT '',
  amount REAL NOT NULL,
  vehicle_number TEXT,
  vehicle_name TEXT DEFAULT '',
  driver_name TEXT,
  payment_mode TEXT DEFAULT 'Cash',
  receipt_url TEXT DEFAULT '',
  notes TEXT DEFAULT '',
  status TEXT DEFAULT 'Paid',
  expense_date TEXT NOT NULL DEFAULT (datetime('now')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 12. Dynamic Routes CMS Table
CREATE TABLE IF NOT EXISTS routes_cms (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  from_location TEXT NOT NULL,
  to_location TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'outstation_route',
  distance_km REAL NOT NULL DEFAULT 0,
  sedan_price REAL NOT NULL DEFAULT 0,
  suv_price REAL NOT NULL DEFAULT 0,
  tt_price REAL NOT NULL DEFAULT 0,
  description TEXT DEFAULT '',
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 13. Tour Packages CMS Table
CREATE TABLE IF NOT EXISTS tours_cms (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  state TEXT NOT NULL,
  image TEXT DEFAULT '/images/srisailam-dam.jpg',
  dist TEXT DEFAULT '250 KM',
  days TEXT DEFAULT '1-2 Days',
  price REAL,
  features TEXT DEFAULT '[]',
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 14. Places & Operational Hubs CMS Table
CREATE TABLE IF NOT EXISTS places_cms (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  href TEXT NOT NULL DEFAULT '/shamshabad-airport-taxi',
  count INTEGER NOT NULL DEFAULT 100,
  thumbnail TEXT DEFAULT '/images/hubs/shamshabad-airport.jpg',
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 15. Fleet Catalog Table
CREATE TABLE IF NOT EXISTS fleet_vehicles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  capacity TEXT NOT NULL DEFAULT '4+1 Passenger',
  luggage TEXT NOT NULL DEFAULT '2 Large Bags',
  ac INTEGER NOT NULL DEFAULT 1,
  image TEXT DEFAULT '/images/fleet/swift-dzire.jpg',
  per_km_rate REAL NOT NULL DEFAULT 12,
  airport_flat_rate REAL NOT NULL DEFAULT 1299,
  local_8hr_80km REAL NOT NULL DEFAULT 2199,
  driver_bata_per_day REAL NOT NULL DEFAULT 500,
  night_bata REAL NOT NULL DEFAULT 300,
  min_km_per_day REAL NOT NULL DEFAULT 300,
  extra_hour_rate REAL NOT NULL DEFAULT 150,
  extra_km_rate REAL NOT NULL DEFAULT 12,
  features TEXT DEFAULT '[]',
  description TEXT DEFAULT '',
  best_for TEXT DEFAULT '',
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 16. Live GPS Telemetry Table
CREATE TABLE IF NOT EXISTS gps_pings (
  id TEXT PRIMARY KEY,
  booking_id TEXT DEFAULT '',
  driver_id TEXT NOT NULL UNIQUE,
  driver_name TEXT NOT NULL,
  vehicle_number TEXT NOT NULL,
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  speed REAL DEFAULT 0,
  heading REAL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 17. Performance Indexes
CREATE INDEX IF NOT EXISTS idx_bookings_status_created ON bookings(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_customer_phone ON bookings(customer_phone);
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
CREATE UNIQUE INDEX IF NOT EXISTS idx_odometer_booking_id ON odometer_records(booking_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_duty_slips_booking_id ON duty_slips(booking_id);
