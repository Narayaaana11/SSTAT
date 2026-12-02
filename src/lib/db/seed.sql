-- Production Seed Data for Sri Sadhguru Tours & Travels (sadhguru-db)

-- 1. Owner and Primary Driver accounts
INSERT OR IGNORE INTO users (id, name, phone, email, password, role, assigned_vehicle, duty_status) VALUES
('usr-owner-rathan', 'Rathan Kanna', '8106117704', 'owner@srisadhgurutoursandtravels.com', 'Sadhguru@2026', 'owner', 'Toyota Innova Crysta (TS 08 UB 4512)', 'Available'),
('usr-drv-shiva', 'K. Shiva Kumar', '9398522128', 'shiva.driver@srisadhguru.com', 'Driver@2026', 'driver', 'Toyota Innova Crysta (TS 08 UB 4512)', 'Available');

-- 2. Fleet Vehicles
INSERT OR REPLACE INTO fleet_vehicles (id, name, category, capacity, luggage, ac, image, per_km_rate, airport_flat_rate, local_8hr_80km, driver_bata_per_day, night_bata, min_km_per_day, extra_hour_rate, extra_km_rate, features, description, best_for, is_published) VALUES
('dzire-etios', 'Swift Dzire / Toyota Etios', 'Sedan', '4+1 Passenger', '2 Large + 1 Small Bags', 1, '/images/fleet/swift-dzire.jpg', 12, 1299, 2199, 500, 300, 300, 150, 12, '["Dual AC","Clean & Sanitized","Music System","Comfortable Legroom","Fastag Enabled"]', 'Ideal for city commutes, quick airport pickups, and budget-friendly small family outstation trips.', 'Airport Drops, KPHB/Hitec City Local, One-Way Outstation', 1),
('ertiga-rumion', 'Maruti Ertiga / Toyota Rumion', 'SUV', '6+1 Passenger', '3 Large + 2 Small Bags', 1, '/images/fleet/maruti-ertiga.jpg', 15, 1699, 2899, 500, 300, 300, 180, 15, '["Roof AC Vents","Adjustable Rear Seats","Spacious Boot","Phone Chargers","Toll/Fastag Ready"]', 'The most economical 6-seater for family outings, airport group transfers, and weekend temple visits.', 'Family Trips, Airport Transfers, Yadagirigutta / Vemulawada', 1),
('innova-crysta', 'Toyota Innova Crysta', 'Premium SUV', '7+1 / 6+1 Captain Seats', '4 Large + 3 Small Bags', 1, '/images/fleet/innova-crysta.jpg', 19, 2199, 3699, 600, 350, 300, 220, 19, '["Plush Captain Recliners","Dual Automatic Climate Control","Highway Cruiser","Premium Comfort","GPS Tracking"]', 'The gold standard for long-distance highway travel, pilgrimage tours, VIP guest transport, and corporate rentals.', 'Tirupati, Shirdi, Srisailam, Corporate VIP & Wedding Escorts', 1),
('tempo-traveller-12', 'Force Tempo Traveller (12/17 Seater)', 'Tempo Traveller', '12 to 17 Passengers', 'Dedicated Carrier & Large Boot', 1, '/images/fleet/tempo-traveller-17.jpg', 25, 3499, 4999, 700, 400, 300, 300, 25, '["Pushback Luxury Seats","Surround Sound Audio/Video","Individual AC Vents","Spacious Aisle","Experienced Hill Drivers"]', 'Perfect for group pilgrimages, marriage guest logistics, and corporate team day-outs from Hyderabad.', 'Large Family Pilgrimage, Wedding Functions, Corporate Trips', 1),
('tempo-traveller-26', 'Force Urbania & 26-Seater TT', 'Tempo Traveller', '20 to 26 Passengers', 'Ample Overhead & Boot Space', 1, '/images/fleet/force-urbania.png', 32, 4899, 6999, 800, 500, 300, 400, 32, '["European Style Luxury Seats","Ultra Silent Cabin","LED Ambient Lighting","Smooth Air Suspension","Curtains & Charging Ports"]', 'Next-gen luxury travel for mid-size wedding groups, corporate delegate transit, and long-haul group tours.', 'Luxury Group Tourism, Destination Weddings, Airport Delegations', 1),
('luxury-coach-bus', 'Luxury AC Bus / Coach (32 to 50 Seater)', 'Luxury Coach', '32 to 50 Passengers', 'Massive Underfloor Luggage Bays', 1, '/images/fleet/luxury-coach-bus.jpg', 48, 7999, 11999, 1000, 600, 300, 600, 48, '["Air Suspension","Pushback 2x2 Reclining Seats","Mic & PA System","TV Entertainment","Dedicated Luggage Compartments"]', 'Full-scale passenger coaches for grand weddings, school/college excursions, and enterprise corporate movements.', 'Grand Weddings, College Tours, Corporate Conferences', 1);

-- 3. Operational Hubs (places_cms)
INSERT OR REPLACE INTO places_cms (id, name, href, count, thumbnail, is_published) VALUES
('hub-kukatpally', 'Kukatpally (IDL Lake)', '/cabs-in-kukatpally', 240, '/images/hubs/kukatpally-hq.jpg', 1),
('hub-shamshabad', 'Shamshabad Airport (RGIA)', '/shamshabad-airport-taxi', 512, '/images/hubs/shamshabad-airport.jpg', 1),
('hub-kphb', 'KPHB Colony (Nexus Mall)', '/cabs-in-kphb', 180, '/images/hubs/kphb-colony.jpg', 1),
('hub-hitec', 'Hitec City (Cyber Towers)', '/cabs-in-hitec-city', 320, '/images/hubs/hitec-city.jpg', 1),
('hub-miyapur', 'Miyapur (Ameenpur Lake)', '/cabs-in-miyapur', 155, '/images/hubs/miyapur-hub.jpg', 1),
('hub-medchal', 'Medchal (Oxygen Park)', '/cabs-in-medchal', 140, '/images/hubs/medchal-kompally.jpg', 1),
('hub-gandhari', 'Gandhari & Kamareddy Hub', '/cabs-in-kamareddy-gandhari', 360, '/images/hubs/kamareddy-gandhari.jpg', 1);

-- 4. Outstation Routes (routes_cms)
INSERT OR REPLACE INTO routes_cms (id, title, from_location, to_location, category, distance_km, sedan_price, suv_price, tt_price, description, is_published) VALUES
('rt-srisailam', 'Hyderabad to Srisailam', 'Hyderabad (Kukatpally)', 'Srisailam Mallikarjuna Temple', 'outstation_route', 213, 4500, 6200, 9500, 'Mallikarjuna Jyotirlinga & Ghat Road', 1),
('rt-tirupati', 'Hyderabad to Tirupati', 'Hyderabad (Kukatpally)', 'Tirupati Balaji Temple', 'outstation_route', 570, 8200, 11800, 17500, 'Lord Venkateswara Temple Darshan', 1),
('rt-vijayawada', 'Hyderabad to Vijayawada', 'Hyderabad', 'Vijayawada Kanaka Durga Temple', 'outstation_route', 275, 3800, 5200, 8000, 'Kanaka Durga Temple & Amaravati', 1),
('rt-yadagirigutta', 'Hyderabad to Yadagirigutta', 'Hyderabad', 'Yadadri Lakshmi Narasimha Swamy', 'outstation_route', 65, 2499, 3299, 4999, 'Yadadri Temple Same-Day Return', 1),
('rt-shirdi', 'Hyderabad to Shirdi', 'Hyderabad', 'Shirdi Sai Baba Samadhi Mandir', 'outstation_route', 590, 8900, 12500, 18500, 'Sai Baba Samadhi Mandir', 1),
('rt-vizag', 'Hyderabad to Vizag', 'Hyderabad', 'Visakhapatnam & Simhachalam', 'outstation_route', 620, 9500, 13200, 19500, 'Simhachalam & RK Beach', 1);

-- 5. Tour & Pilgrimage Packages (tours_cms) - Clean & re-seed with exact case-matched images
DELETE FROM tours_cms WHERE id IN ('pkg-madurai', 'pkg-kerala', 'pkg-bangalore');

INSERT OR REPLACE INTO tours_cms (id, name, tagline, state, image, dist, days, price, features, is_published) VALUES
-- Telangana
('pkg-charminar', 'Charminar & Old City', 'Historic Pearl City & Laad Bazaar', 'Telangana', '/images/charminar.jpg', '45 KM', '1 Day', 2199, '["Local 8h/80km","AC Cab","Verified Chauffeur"]', 1),
('pkg-golconda', 'Golconda Fort & Tombs', 'Qutb Shahi Heritage & Light Show', 'Telangana', '/images/Golconda.webp', '50 KM', '1 Day', 2199, '["Doorstep Pickup","AC Cab"]', 1),
('pkg-ramoji', 'Ramoji Film City Tour', 'Full-Day Studio & Theme Park Drop', 'Telangana', '/images/Ramoji.jpg', '90 KM', '1 Day', 2899, '["Full Day Waiting","AC Cab"]', 1),
('pkg-birla', 'Birla Mandir & Tank Bund', 'Hussain Sagar & Necklace Road', 'Telangana', '/images/Birla.jpg', '40 KM', '1 Day', 2199, '["Evening City Tour","AC Cab"]', 1),
('pkg-warangal', 'Warangal & Thousand Pillar', 'Kakatiya Heritage & Ramappa Temple', 'Telangana', '/images/warangal.jpg', '150 KM', '1-2 Days', 3600, '["Highway Cruiser","AC Cab"]', 1),
('pkg-hitech', 'Hitec City & Durgam Cheruvu', 'Cable Bridge & Cyber Towers Tour', 'Telangana', '/images/hitechcity.jpg', '40 KM', '1 Day', 2199, '["Corporate & City","AC Cab"]', 1),

-- Andhra Pradesh
('pkg-tirupati', 'Tirupati Balaji', 'Lord Venkateswara Temple Darshan', 'Andhra Pradesh', '/images/Tirupati.jpg', '570 KM', '2-3 Days', 8200, '["VIP Darshan Assistance","AC Cab","Certified Chauffeur"]', 1),
('pkg-srisailam', 'Srisailam Dam & Temple', 'Mallikarjuna Jyotirlinga & Ghat Road', 'Andhra Pradesh', '/images/srisailam-dam.jpg', '213 KM', '1-2 Days', 4500, '["Hill-Trained Chauffeur","AC Cab","Zero Surge"]', 1),
('pkg-srikalahasti', 'Srikalahasti', 'Vayu Linga & Rahu Ketu Pooja', 'Andhra Pradesh', '/images/Srikalahasti.jpg', '540 KM', '2 Days', 7800, '["Temple Darshan Support","AC Cab"]', 1),
('pkg-yaganti', 'Mahanandi & Yaganti', 'Ancient Shiva & Growing Nandi', 'Andhra Pradesh', '/images/Yaganti.jpg', '310 KM', '2 Days', 5400, '["Pilgrimage Special","AC Cab"]', 1),
('pkg-mahanandi', 'Mahanandi Temple Circuit', 'Nallamala Forest & Sacred Springs', 'Andhra Pradesh', '/images/Mahanandi.jpg', '305 KM', '2 Days', 5200, '["Hill-Trained Chauffeur","AC Cab"]', 1),
('pkg-vijayawada', 'Vijayawada & Amaravati', 'Kanaka Durga Goddess Temple', 'Andhra Pradesh', '/images/Vijayawada.avif', '275 KM', '1-2 Days', 3800, '["Clean Sanitized Cab","Doorstep Pickup"]', 1),
('pkg-rajahmundry', 'Rajahmundry & Godavari', 'Pushkar Ghats & Kotilingala Temple', 'Andhra Pradesh', '/images/rajahmundry.jpg', '450 KM', '2-3 Days', 7200, '["Godavari Circuit","AC Cab"]', 1),
('pkg-vizag', 'Vizag & Simhachalam', 'Varaha Lakshmi Narasimha & RK Beach', 'Andhra Pradesh', '/images/vizag.jpg', '620 KM', '3-4 Days', 9500, '["Coastal & Temple Tour","AC Cab"]', 1),
('pkg-bhimavaram', 'Bhimavaram Pancharama', 'Somarama & Ksheerarama Kshetrams', 'Andhra Pradesh', '/images/bhimavaram.jpg', '390 KM', '2 Days', 6400, '["Pancharama Yatra","AC Cab"]', 1),
('pkg-guntur', 'Guntur & Mangalagiri', 'Panakala Narasimha & Amaravati', 'Andhra Pradesh', '/images/guntut.jpg', '290 KM', '1-2 Days', 4200, '["Doorstep Pickup","AC Cab"]', 1),
('pkg-tenali', 'Tenali & Coastal AP', 'Family Hometown & Temple Drop', 'Andhra Pradesh', '/images/tenali.jpg', '310 KM', '1-2 Days', 4600, '["Zero Surge","AC Cab"]', 1),
('pkg-ongole', 'Ongole & Prakasam', 'Direct Highway Family Transfer', 'Andhra Pradesh', '/images/ongole.jpg', '340 KM', '2 Days', 5200, '["Highway Cruiser","AC Cab"]', 1),
('pkg-nellore', 'Nellore & Penchalakona', 'Ranganayaka Swamy & Jonnawada', 'Andhra Pradesh', '/images/nellore.jpg', '460 KM', '2-3 Days', 7400, '["Comfortable AC Cab","Experienced Pilot"]', 1),
('pkg-tanuku', 'Tanuku & West Godavari', 'Konaseema & Canal Hometown Drop', 'Andhra Pradesh', '/images/tanuku.jpg', '410 KM', '2 Days', 6600, '["Doorstep Pickup","AC Cab"]', 1),
('pkg-tadepalligudem', 'Tadepalligudem & Eluru', 'Dwaraka Tirumala Chinna Tirupati', 'Andhra Pradesh', '/images/tadepalligudem.webp', '380 KM', '2 Days', 6200, '["Chinna Tirupati Darshan","AC Cab"]', 1),
('pkg-rajolu', 'Razole & Konaseema', 'Antarvedi & Godavari Delta', 'Andhra Pradesh', '/images/rajolu.jpg', '490 KM', '2-3 Days', 7800, '["Konaseema Circuit","AC Cab"]', 1),
('pkg-vizianagaram', 'Vizianagaram & Ramatheertham', 'North Andhra Temple & Fort Tour', 'Andhra Pradesh', '/images/vizianagaram.jpg', '660 KM', '3-4 Days', 10200, '["Highway Specialist","AC Cab"]', 1),
('pkg-srikakulam', 'Srikakulam & Arasavalli', 'Surya Narayana & Srikurmam', 'Andhra Pradesh', '/images/srikakulam.jpg', '720 KM', '3-4 Days', 11200, '["North Coastal Yatra","AC Cab"]', 1),
('pkg-ichchapuram', 'Ichchapuram Border Corridor', 'Long-Distance Coastal AP Drop', 'Andhra Pradesh', '/images/ichchapuram.webp', '820 KM', '4 Days', 12800, '["Interstate Permit","AC Cab"]', 1),

-- Karnataka
('pkg-hampi', 'Hampi UNESCO Heritage', 'Vijayanagara Ruins & Virupaksha', 'Karnataka', '/images/Hampi.jpg', '380 KM', '2-3 Days', 7900, '["Heritage Tour","AC Cab"]', 1),
('pkg-murudeshwar', 'Gokarna & Murudeshwar', 'Atmalinga Beach & Giant Shiva', 'Karnataka', '/images/murudeshwar.jpg', '680 KM', '3-4 Days', 12900, '["Coastal Karnataka","AC Cab"]', 1),
('pkg-gokarna', 'Gokarna Om Beach & Temple', 'Mahabaleshwar Atmalinga Darshan', 'Karnataka', '/images/Gokarna.webp', '640 KM', '3 Days', 11900, '["Coastal Retreat","AC Cab"]', 1),
('pkg-dharmasthala', 'Dharmasthala Manjunatha', 'Lord Manjunatha Swamy Kshetram', 'Karnataka', '/images/Dharmasthala.jpg', '780 KM', '3-4 Days', 14500, '["Ghat Specialist","AC Cab"]', 1),
('pkg-subrahmanya', 'Kukke Subrahmanya', 'Sarpa Dosha Nivarana Temple', 'Karnataka', '/images/Subrahmanya.jpg', '760 KM', '3-4 Days', 14200, '["Temple Circuit","AC Cab"]', 1),
('pkg-udupi', 'Udupi Sri Krishna', 'Ashta Mathas & Kanakadasa Window', 'Karnataka', '/images/Udupi.jpeg', '740 KM', '3-4 Days', 13800, '["Temple & Coast","AC Cab"]', 1),
('pkg-sringeri', 'Sringeri Sharada Peetham', 'Adi Shankaracharya Sacred Peetham', 'Karnataka', '/images/Sringeri.jpg', '720 KM', '3-4 Days', 13500, '["Western Ghats","AC Cab"]', 1),
('pkg-mookambika', 'Kollur Mookambika', 'Saraswati Shakti Peetham', 'Karnataka', '/images/Mookambika.jpg', '750 KM', '3-4 Days', 13900, '["Shakti Peetham","AC Cab"]', 1),

-- Tamil Nadu
('pkg-rameswaram', 'Rameswaram & Dhanushkodi', 'Ramanathaswamy & Holy Teerthams', 'Tamil Nadu', '/images/Rameswaram.jpg', '980 KM', '4-5 Days', 18500, '["Jyotirlinga Yatra","AC Cab"]', 1),
('pkg-arunachalam', 'Arunachalam (Tiruvannamalai)', 'Agni Linga & Girivalam Yatra', 'Tamil Nadu', '/images/Arunachalam.jpg', '650 KM', '3 Days', 12500, '["Pournami Girivalam","AC Cab"]', 1),
('pkg-thanjavur', 'Thanjavur Brihadisvara', 'Chola UNESCO Big Temple', 'Tamil Nadu', '/images/Thanjavur.jpg', '820 KM', '3-4 Days', 15500, '["Chola Heritage","AC Cab"]', 1),
('pkg-kumbakonam', 'Kumbakonam Navagraha', '9 Planet Temples Pilgrimage', 'Tamil Nadu', '/images/Kumbakonam.jpg', '810 KM', '3-4 Days', 15200, '["Navagraha Circuit","AC Cab"]', 1),
('pkg-chidambaram', 'Chidambaram Nataraja', 'Akasha Lingam & Cosmic Dance', 'Tamil Nadu', '/images/Chidambaram.avif', '730 KM', '3 Days', 13900, '["Pancha Bhoota","AC Cab"]', 1),
('pkg-srirangam', 'Srirangam Ranganathaswamy', 'Premier 108 Divya Desam', 'Tamil Nadu', '/images/Srirangam.jpg', '790 KM', '3-4 Days', 14900, '["Divya Desam","AC Cab"]', 1),
('pkg-thiruchendur', 'Thiruchendur Murugan', 'Sea-shore Arupadaiveedu Temple', 'Tamil Nadu', '/images/Thiruchendur.jpg', '1020 KM', '4-5 Days', 19200, '["Murugan Arupadaiveedu","AC Cab"]', 1),
('pkg-kanyakumari', 'Kanyakumari Sunrise Point', 'Triveni Sangam & Vivekananda Rock', 'Tamil Nadu', '/images/thiruvalluvar-statue-kanyakumari-tamil-nadu-hero.jpg', '1150 KM', '4-5 Days', 21500, '["Southernmost Tip","AC Cab"]', 1),

-- Kerala
('pkg-guruvayur', 'Guruvayur Sri Krishna', 'Bhuloka Vaikuntham Holy Temple', 'Kerala', '/images/Guruvayur.jpg', '980 KM', '4 Days', 18500, '["Temple Darshan","AC Cab"]', 1),
('pkg-sabarimala', 'Sabarimala (Pampa & Pandalam)', 'Lord Ayyappa Devasthanam Yatra', 'Kerala', '/images/Pampa.jpg', '1080 KM', '4-5 Days', 20500, '["Ayyappa Swami Yatra","Hill Specialist"]', 1),
('pkg-chottanikkara', 'Chottanikkara Bhagavathy', 'Powerful Mother Goddess Kshetram', 'Kerala', '/images/Chottanikkara.jpg', '1010 KM', '4 Days', 19000, '["Devi Temple","AC Cab"]', 1),
('pkg-thiruvananthapuram', 'Thiruvananthapuram', 'Padmanabhaswamy Temple', 'Kerala', '/images/Thiruvananthapuram.jpg', '1180 KM', '4-5 Days', 21900, '["Padmanabhaswamy Darshan","AC Cab"]', 1);

-- 6. Festival Offers (festival_offers)
INSERT OR REPLACE INTO festival_offers (id, festival_name, occasion, discount_badge, banner_title, description, recommended_destinations, booking_code, start_date, end_date, image_url, is_active) VALUES
('fest-sankranti-2027', 'Makar Sankranti & Pongal Special', 'Harvest Festival Village & Temple Return Yatra', 'Flat ₹500 Off Outstation', 'Sankranti Grand Homecoming & Temple Yatra', 'Travel safe with your family to Andhra & Telangana hometowns (Vijayawada, Rajahmundry, Guntur, Warangal, Kamareddy). Guaranteed fixed rates with sanitized Innova Crysta & Tempo Travellers.', 'Vijayawada & Godavari,Kamareddy & Nizamabad,Srisailam Temple,Warangal', 'SANKRANTI500', '2027-01-10', '2027-01-20', '', 1),
('fest-diwali-safe', 'Diwali Festival of Lights', 'Safe Family Pilgrimage & Hometown Transit', '10% Off Group Booking', 'Diwali Safe Night-Drop & Outstation Escort', 'Experience illuminated festivities with 100% verified chauffeurs. Fixed non-surge airport drops and interstate temple tours to Srisailam & Tirupati.', 'Tirupati Balaji,Srisailam Kshetram,RGIA Airport 24x7', 'DIWALI10', '2026-10-25', '2026-11-05', '', 1),
('fest-newyear-2027', 'New Year & Winter Pilgrimage 2027', 'Extended Family Group Temple Circuit', 'Early Bird 15% Off Buses', 'New Year 2027 South India Temple Circuit', 'Ring in 2027 with blessings from Tirupati, Shirdi, and Srisailam. Premium Force Urbania and 32 to 50 seater AC luxury coaches for extended family and corporate teams.', 'Shirdi & Shani Shingnapur,Mysore & Ooty,Tirupati Balaji', 'NEWYEAR27', '2026-12-20', '2027-01-05', '', 1);

-- 7. Client Companies (client_companies)
INSERT OR REPLACE INTO client_companies (id, name, industry, location, logo_text, accent_color, is_active) VALUES
('dr-reddys', 'Dr. Reddy''s Laboratories', 'Pharmaceutical', 'Bollaram & Bachupally', 'Dr.Reddy''s', '#673ab7', 1),
('aurobindo', 'Aurobindo Pharma', 'Pharmaceutical', 'HITEC City & Pashamylaram', 'AUROBINDO', '#0288d1', 1),
('tcs', 'Tata Consultancy Services (TCS)', 'Information Technology', 'Synergy Park & Adibatla', 'TCS', '#0070ad', 1),
('infosys', 'Infosys Limited', 'Information Technology', 'Pocharam & Gachibowli', 'Infosys', '#007cc3', 1),
('hetero', 'Hetero Drugs & Labs', 'Pharmaceutical', 'Sanathnagar & Jeedimetla', 'HETERO', '#d32f2f', 1),
('wipro', 'Wipro Technologies', 'Information Technology', 'Gachibowli Financial District', 'wipro', '#4a148c', 1),
('divis', 'Divi''s Laboratories', 'Pharmaceutical', 'Cyber Towers & Choutuppal', 'Divi''s', '#1b5e20', 1),
('tech-mahindra', 'Tech Mahindra', 'Information Technology', 'Hitec City & Bahadurpally', 'Tech Mahindra', '#e53935', 1),
('biological-e', 'Biological E. Limited', 'Pharmaceutical', 'Genome Valley & Shamirpet', 'Biological E.', '#00838f', 1),
('amazon', 'Amazon Development Centre', 'Information Technology', 'Financial District, Nanakramguda', 'amazon', '#ff9900', 1),
('novartis', 'Novartis Healthcare', 'Healthcare', 'HITEC City Phase 2', 'NOVARTIS', '#e65100', 1),
('microsoft', 'Microsoft India R&D', 'Information Technology', 'Gachibowli Campus', 'Microsoft', '#00a4ef', 1),
('cyient', 'Cyient Technologies', 'Information Technology', 'Uppal & Manikonda', 'CYIENT', '#00695c', 1);
