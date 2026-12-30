-- ============================================================================
-- Bamboo Copter Pvt. Ltd. — Production MySQL 8.0 / MariaDB Schema & Seed Data
-- Import into cPanel phpMyAdmin before configuring /api/config.local.php
-- ============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- 1. Admin Users (bcrypt hashed passwords via password_hash)
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(190) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(120) NOT NULL DEFAULT 'Administrator',
  `role` ENUM('admin', 'superadmin') NOT NULL DEFAULT 'superadmin',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admin_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Categories
CREATE TABLE IF NOT EXISTS `categories` (
  `id` VARCHAR(64) NOT NULL,
  `slug` VARCHAR(100) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `description` TEXT,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_cat_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Products
CREATE TABLE IF NOT EXISTS `products` (
  `id` VARCHAR(64) NOT NULL,
  `slug` VARCHAR(150) NOT NULL,
  `category_id` VARCHAR(64) DEFAULT NULL,
  `name` VARCHAR(200) NOT NULL,
  `tagline` VARCHAR(255) NOT NULL DEFAULT '',
  `summary` TEXT,
  `description` LONGTEXT,
  `badge` VARCHAR(120) NOT NULL DEFAULT '',
  `badge_color` VARCHAR(255) NOT NULL DEFAULT '',
  `speed` VARCHAR(60) NOT NULL DEFAULT '',
  `range_km` VARCHAR(60) NOT NULL DEFAULT '',
  `flight_time` VARCHAR(60) NOT NULL DEFAULT '',
  `payload` VARCHAR(60) NOT NULL DEFAULT '',
  `status` ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'published',
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` INT NOT NULL DEFAULT 0,
  `features_json` LONGTEXT,
  `specifications_json` LONGTEXT,
  `variants_json` LONGTEXT,
  `overview_title` VARCHAR(255) DEFAULT NULL,
  `overview_image_url` VARCHAR(500) DEFAULT NULL,
  `fifth_kpi_label` VARCHAR(100) DEFAULT NULL,
  `fifth_kpi_value` VARCHAR(100) DEFAULT NULL,
  `brochure_url` VARCHAR(500) DEFAULT NULL,
  `primary_image_url` VARCHAR(500) NOT NULL DEFAULT '',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `archived_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_prod_slug` (`slug`),
  KEY `idx_prod_status` (`status`),
  KEY `idx_prod_cat` (`category_id`),
  CONSTRAINT `fk_prod_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Enquiries / Basic Quotations
CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `reference_no` VARCHAR(64) NOT NULL,
  `product_id` VARCHAR(64) DEFAULT NULL,
  `product_name` VARCHAR(200) DEFAULT NULL,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(60) NOT NULL,
  `organization` VARCHAR(190) NOT NULL DEFAULT '',
  `mission` VARCHAR(200) NOT NULL DEFAULT '',
  `camera` VARCHAR(200) NOT NULL DEFAULT '',
  `battery` VARCHAR(200) NOT NULL DEFAULT '',
  `radio_link` VARCHAR(200) NOT NULL DEFAULT '',
  `message` TEXT,
  `status` ENUM('new', 'in_review', 'contacted', 'closed') NOT NULL DEFAULT 'new',
  `email_notified` TINYINT(1) NOT NULL DEFAULT 0,
  `whatsapp_notified` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_enq_ref` (`reference_no`),
  KEY `idx_enq_status` (`status`),
  KEY `idx_enq_rate` (`email`, `phone`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Site CMS JSON Blocks (Hero, Partners, Gallery, Training Programs, Testimonials, Team, Teams)
CREATE TABLE IF NOT EXISTS `site_settings` (
  `setting_key` VARCHAR(64) NOT NULL,
  `setting_value` LONGTEXT NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Quotation Notification Settings (Admin Managed)
CREATE TABLE IF NOT EXISTS `quotation_settings` (
  `id` TINYINT UNSIGNED NOT NULL DEFAULT 1,
  `whatsapp_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `whatsapp_number` VARCHAR(32) NOT NULL DEFAULT '919909012345',
  `whatsapp_api_url` VARCHAR(500) NOT NULL DEFAULT '',
  `whatsapp_api_token` VARCHAR(500) NOT NULL DEFAULT '',
  `whatsapp_greeting` VARCHAR(255) NOT NULL DEFAULT '*BAMBOO COPTER - BASIC QUOTATION REQUEST*',
  `email_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `admin_email` VARCHAR(190) NOT NULL DEFAULT 'info@bamboocopter.in',
  `from_email` VARCHAR(190) NOT NULL DEFAULT 'noreply@bamboocopter.in',
  `email_subject_prefix` VARCHAR(150) NOT NULL DEFAULT 'Bamboo Copter Quotation',
  `smtp_host` VARCHAR(190) NOT NULL DEFAULT '',
  `smtp_port` INT NOT NULL DEFAULT 587,
  `smtp_user` VARCHAR(190) NOT NULL DEFAULT '',
  `smtp_pass` VARCHAR(255) NOT NULL DEFAULT '',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Quotation FAQs (Shown on Basic Quotations Page /contact)
CREATE TABLE IF NOT EXISTS `quotation_faqs` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `question` VARCHAR(500) NOT NULL,
  `answer` TEXT NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SEED DATA
-- ============================================================================

-- Default Admin Account (Change password immediately in PHP Admin -> Security!)
INSERT INTO `admin_users` (`email`, `password_hash`, `full_name`, `role`)
VALUES (
  'admin@bamboocopter.in',
  '$2y$10$MM9vYBqrAVqUZazsrWkUp.kAOaq0JbfdS2idLAXgiXOgbuXiG93pa',
  'Bamboo Copter Admin',
  'superadmin'
)
ON DUPLICATE KEY UPDATE `email` = VALUES(`email`);

-- Seed Quotation Settings
INSERT INTO `quotation_settings` (`id`, `whatsapp_enabled`, `whatsapp_number`, `whatsapp_greeting`, `email_enabled`, `admin_email`, `from_email`, `email_subject_prefix`)
VALUES (1, 1, '919909012345', '*BAMBOO COPTER - BASIC QUOTATION REQUEST*', 1, 'info@bamboocopter.in', 'noreply@bamboocopter.in', 'Bamboo Copter Quotation')
ON DUPLICATE KEY UPDATE `id` = 1;

-- Seed Categories
INSERT INTO `categories` (`id`, `slug`, `name`, `description`, `sort_order`) VALUES
('11111111-1111-1111-1111-111111111111', 'tactical', 'Tactical FPV', 'High-G tactical interceptors, perimeter defense, and acrobatic kinetic airframes.', 1),
('22222222-2222-2222-2222-222222222222', 'heavylift', 'Heavy-Lift Rigs', 'High-altitude autonomous cargo and defense payload delivery platforms.', 2),
('33333333-3333-3333-3333-333333333333', 'surveillance', 'Surveillance & ISR', 'Autonomous intelligence, thermal scouting, and 24/7 border monitoring drones.', 3),
('44444444-4444-4444-4444-444444444444', 'stem', 'Training & Labs', 'DGCA pilot certification kits, university drone laboratories, and curriculum hardware.', 4)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- Seed Products
INSERT INTO `products`
(`id`, `slug`, `category_id`, `name`, `tagline`, `summary`, `description`, `badge`, `badge_color`, `speed`, `range_km`, `flight_time`, `payload`, `status`, `is_featured`, `sort_order`, `features_json`, `specifications_json`, `primary_image_url`)
VALUES
(
  'aaaaaaaa-1111-4aaa-aaaa-aaaaaaaaaaaa',
  'pramaan-10',
  '22222222-2222-2222-2222-222222222222',
  'Pramaan 10',
  'Flagship Heavy-Lift Autonomous Rig // Defense & Cargo',
  'Engineered for 10.0kg tactical payloads, remote Himalayan high-altitude drops, and industrial emergency logistics.',
  'The Pramaan 10 is Bamboo Copter''s sovereign heavy-lift aerial platform, engineered from the ground up to operate in harsh Himalayan mountain environments up to 18,000 feet.',
  'FLAGSHIP HEAVY-LIFT',
  'border-amber-300 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60',
  '85 km/h', '15 km', '45 mins', '10.0 kg', 'published', 1, 1,
  '["10.0 kg Certified Modular Payload Bay with quick-eject latches","Triple-Redundant IMU with dual active-filtering flight controllers","IP54 All-Weather Sealed Carbon Composites for sub-zero operation","Himalayan Tested at 18,000 ft Density Altitudes","Encrypted AES-256 Telemetry and Autonomous Waypoint Hold","Fail-Safe Emergency Parachute Recovery Integration"]',
  '[{"label":"Max Payload Capacity","value":"10.0","unit":"kg","category":"payload"},{"label":"Max Cruise Speed","value":"85","unit":"km/h","category":"performance"},{"label":"Operational Tactical Range","value":"15","unit":"km","category":"performance"},{"label":"Hover Flight Endurance","value":"45","unit":"mins","category":"performance"},{"label":"Operational Ceiling","value":"18,000","unit":"ft AMSL","category":"performance"},{"label":"Frame Material","value":"Toray 3K Carbon + CNC Aluminum","category":"physical"}]',
  '/assets/pramaan-10.png'
),
(
  'bbbbbbbb-2222-4bbb-bbbb-bbbbbbbbbbbb',
  'vernik-pro',
  '11111111-1111-1111-1111-111111111111',
  'Vernik Pro',
  'High-G Tactical FPV Interceptor & Kamikaze Platform',
  'Ultra-responsive combat FPV platform with hardened 3K carbon unibody, encrypted digital video link, and extreme acrobatic agility.',
  'The Vernik Pro is a custom 5-inch tactical interceptor engineered in CAD and battle-proven for perimeter security and counter-drone missions.',
  'TACTICAL FPV INTERCEPTOR',
  'border-cyan-300 text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60',
  '160 km/h', '12 km', '22 mins', '1.2 kg', 'published', 1, 2,
  '["Sub-18ms Glass-to-Glass Digital HD 1080p 120fps Transmission","Reinforced Toray 3K Carbon Unibody with 9.2G Peak Deflection Tolerance","Hand-Wound 2500KV Brushless Motors delivering 3.8kg thrust/motor","Modular Quick-Swap Arms field-serviceable in under 3 minutes","Contested Electronic Warfare Resilient Dynamic FHSS Link"]',
  '[{"label":"Top Intercept Speed","value":"160","unit":"km/h","category":"performance"},{"label":"Glass-to-Glass Latency","value":"< 18","unit":"ms","category":"performance"},{"label":"Tactical HD Range","value":"12","unit":"km","category":"performance"},{"label":"Flight Endurance","value":"22","unit":"mins","category":"performance"},{"label":"Flight Controller","value":"STM32 H743 480MHz with Dual Gyro","category":"avionics"}]',
  '/assets/vernik-pro.png'
),
(
  'cccccccc-3333-4ccc-cccc-cccccccccccc',
  'avika-pro',
  '33333333-3333-3333-3333-333333333333',
  'Avika Pro',
  'Autonomous AI Surveillance & Perimeter Patrolling',
  'Autonomous ISR platform with dual 4K optical and radiometric thermal sensors, sub-millimeter optical flow hold, and AI target tracking.',
  'The Avika Pro is designed for border defense, perimeter security, and continuous automated reconnaissance.',
  'AI SURVEILLANCE & ISR',
  'border-emerald-300 text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60',
  '72 km/h', '10 km', '38 mins', '2.0 kg', 'published', 1, 3,
  '["Dual 4K 60FPS Optical + 640x512 Radiometric Thermal Sensor Gimbal","Edge AI Computer Vision for Autonomous Human and Vehicle Detection","Sub-Millimeter Optical Flow Position Hold in GPS-Denied Corridors","Autonomous Waypoint Trajectory with Dynamic Obstacle Avoidance"]',
  '[{"label":"Max Cruising Speed","value":"72","unit":"km/h","category":"performance"},{"label":"Operational Range","value":"10","unit":"km","category":"performance"},{"label":"Continuous Loiter Time","value":"38","unit":"mins","category":"performance"},{"label":"Thermal Sensor","value":"640x512 @ 30Hz VOx Microbolometer","category":"payload"}]',
  '/assets/avika-pro.png'
),
(
  'dddddddd-4444-4ddd-dddd-dddddddddddd',
  'bamboo-breeze-pro',
  '11111111-1111-1111-1111-111111111111',
  'Bamboo Breeze Pro',
  'High-Speed Long-Range FPV Ingress Rig',
  'Acrobatic aerial reconnaissance and cinematic ingress drone with vibration-isolated camera rails and 6S high-discharge propulsion.',
  'The Bamboo Breeze Pro combines high-speed acrobatic authority with long-range flight dynamics using hybrid bamboo-carbon trusses.',
  'LONG-RANGE FPV',
  'border-amber-300 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60',
  '140 km/h', '10 km', '28 mins', '1.5 kg', 'published', 0, 4,
  '["High-Discharge 6S Graphene Battery Power Train","Vibration-Isolated Camera Sled with Gyroflow Blackbox Compatibility","Hybrid Bamboo-Carbon Composite Core for Resonance Damping","Long-Range 900MHz Dual-Diversity Control Telemetry"]',
  '[{"label":"Top Ingress Speed","value":"140","unit":"km/h","category":"performance"},{"label":"Control Range","value":"10","unit":"km","category":"performance"},{"label":"Flight Time","value":"28","unit":"mins","category":"performance"}]',
  '/assets/bamboo-breeze-pro.png'
),
(
  'eeeeeeee-5555-4eee-eeee-eeeeeeeeeeee',
  'devika-stem-kit',
  '44444444-4444-4444-4444-444444444444',
  'Devika STEM Kit',
  'Hands-on Aerospace Assembly & Flight Engineering Kit',
  'Institutional engineering training kit deployed across 50+ engineering colleges, ATLs, and aerospace laboratories.',
  'The Devika STEM Kit gives students the hands-on opportunity to build, solder, flash, and tune a real multirotor drone from fundamental components.',
  'AEROSPACE BUILD KIT',
  'border-purple-300 text-purple-800 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60',
  '60 km/h', '5 km', '18 mins', '0.5 kg', 'published', 0, 5,
  '["Complete Hardware Kit: Carbon Arms, Flight Board, ESCs, Motors & Radio","Mil-Spec Soldering & Electronics Flashing Curriculum Guidebook","Crash-Resilient Flexible Arm Truss Design for Student Flights","Compatible with Open-Source Betaflight and ArduPilot Avionics"]',
  '[{"label":"Cruising Speed","value":"60","unit":"km/h","category":"performance"},{"label":"Telemetry Range","value":"5","unit":"km","category":"performance"},{"label":"Flight Endurance","value":"18","unit":"mins","category":"performance"}]',
  '/assets/bootcamp.jpg'
),
(
  'ffffffff-6666-4fff-ffff-ffffffffffff',
  'nano-bee',
  '33333333-3333-3333-3333-333333333333',
  'Nano Bee',
  'Pocket Micro Reconnaissance & Confined Ingress Drone',
  'Sub-250g ultra-compact indoor reconnaissance drone with 360-degree ducted propeller guards and night-vision optics.',
  'The Nano Bee is an ultra-light tactical micro-UAV designed for indoor navigation, structural penetration, and tight inspection.',
  'MICRO RECON // NANO',
  'border-blue-300 text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60',
  '55 km/h', '3 km', '16 mins', '120 g', 'published', 0, 6,
  '["Sub-250g Weight Category","360-Degree Enclosed Ducted Propeller Guard Rings","Low-Light Night-Vision Micro FPV Optical Module","Crash Invert Flip-Over Turtle Mode Recovery"]',
  '[{"label":"Max Flight Speed","value":"55","unit":"km/h","category":"performance"},{"label":"Recon Range","value":"3","unit":"km","category":"performance"},{"label":"Hover Endurance","value":"16","unit":"mins","category":"performance"},{"label":"Takeoff Weight","value":"195","unit":"g","category":"physical"}]',
  '/assets/nano-bee.svg'
)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

SET FOREIGN_KEY_CHECKS = 1;
