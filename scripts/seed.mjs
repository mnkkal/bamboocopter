// Bamboo Copter Database Seed Script
// Usage: node scripts/seed.mjs

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

// Load .env.local if present
const envPath = resolve(process.cwd(), '.env.local');
if (existsSync(envPath)) {
  const envConfig = dotenv.parse(readFileSync(envPath));
  for (const k in envConfig) {
    process.env[k] = envConfig[k];
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const adminEmail = process.env.INITIAL_ADMIN_EMAIL || 'admin@bamboocopter.in';
const adminPassword = process.env.INITIAL_ADMIN_PASSWORD || 'AdminSecure2026!';

if (!supabaseUrl || !serviceRoleKey || supabaseUrl.includes('placeholder')) {
  console.log('⚠️ Supabase credentials not configured in .env.local.');
  console.log('   The application will run with robust local seed fallback data.');
  console.log('   To seed live Supabase Postgres, provide valid NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.');
  process.exit(0);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

// Import seed data from JS
async function runSeed() {
  console.log('🚀 Starting Bamboo Copter database seed...');

  try {
    // 1. Provision Initial Administrator
    console.log(`🔐 Ensuring administrator account (${adminEmail})...`);
    const { data: usersData, error: userListErr } = await supabase.auth.admin.listUsers();
    
    let adminUserId = null;
    if (!userListErr && usersData && usersData.users) {
      const existing = usersData.users.find(u => u.email === adminEmail);
      if (existing) {
        adminUserId = existing.id;
        console.log(`   Found existing auth user: ${adminUserId}`);
      }
    }

    if (!adminUserId) {
      const { data: newUserData, error: createErr } = await supabase.auth.admin.createUser({
        email: adminEmail,
        password: adminPassword,
        email_confirm: true,
      });

      if (createErr) {
        console.error('   Failed to create auth user:', createErr.message);
      } else if (newUserData?.user) {
        adminUserId = newUserData.user.id;
        console.log(`   Created new auth user: ${adminUserId}`);
      }
    }

    if (adminUserId) {
      const { error: adminInsertErr } = await supabase
        .from('admin_users')
        .upsert({ id: adminUserId, email: adminEmail, role: 'admin' }, { onConflict: 'id' });

      if (adminInsertErr) {
        console.warn('   Notice on admin_users upsert:', adminInsertErr.message);
      } else {
        console.log('   ✓ Administrator verified in public.admin_users.');
      }
    }

    // 2. Seed Categories
    console.log('📁 Seeding categories...');
    const categories = [
      { id: '11111111-1111-1111-1111-111111111111', slug: 'tactical', name: 'Tactical FPV', sort_order: 1 },
      { id: '22222222-2222-2222-2222-222222222222', slug: 'heavylift', name: 'Heavy-Lift Rigs', sort_order: 2 },
      { id: '33333333-3333-3333-3333-333333333333', slug: 'surveillance', name: 'Surveillance & ISR', sort_order: 3 },
      { id: '44444444-4444-4444-4444-444444444444', slug: 'stem', name: 'Training & Labs', sort_order: 4 },
    ];

    for (const cat of categories) {
      const { error } = await supabase.from('categories').upsert(cat, { onConflict: 'slug' });
      if (error) console.error(`   Error inserting category ${cat.name}:`, error.message);
      else console.log(`   ✓ Category: ${cat.name}`);
    }

    // 3. Seed Products
    console.log('🚁 Seeding products catalogue...');
    const products = [
      {
        id: 'aaaaaaaa-1111-4aaa-aaaa-aaaaaaaaaaaa',
        slug: 'pramaan-10',
        category_id: '22222222-2222-2222-2222-222222222222',
        name: 'Pramaan 10',
        tagline: 'Flagship Heavy-Lift Autonomous Rig // Defense & Cargo',
        summary: 'Engineered for 10.0kg tactical payloads, remote Himalayan high-altitude drops, and industrial emergency logistics.',
        description: 'The Pramaan 10 is Bamboo Copter’s sovereign heavy-lift aerial platform, engineered from the ground up to operate in harsh Himalayan mountain environments up to 18,000 feet. Featuring triple-redundant avionics, dual GPS-GLONASS navigation, an IP54 weather-sealed unibody, and a modular quick-release payload bay.',
        badge: 'FLAGSHIP HEAVY-LIFT',
        badge_color: 'border-amber-300 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60',
        speed: '85 km/h',
        range: '15 km',
        flight_time: '45 mins',
        payload: '10.0 kg',
        status: 'published',
        is_featured: true,
        sort_order: 1,
        primary_image_url: '/assets/pramaan-10.png',
        features: [
          '10.0 kg Certified Modular Payload Bay with quick-eject latches',
          'Triple-Redundant IMU with dual active-filtering flight controllers',
          'IP54 All-Weather Sealed Carbon Composites for sub-zero operation',
          'Himalayan Tested at 18,000 ft Density Altitudes',
          'Encrypted AES-256 Telemetry and Autonomous Waypoint Hold',
        ],
        specifications: [
          { label: 'Max Payload Capacity', value: '10.0', unit: 'kg' },
          { label: 'Max Cruise Speed', value: '85', unit: 'km/h' },
          { label: 'Operational Tactical Range', value: '15', unit: 'km' },
          { label: 'Hover Flight Endurance', value: '45', unit: 'mins' },
          { label: 'Operational Ceiling', value: '18,000', unit: 'ft AMSL' },
          { label: 'Airframe Dry Weight', value: '7.8', unit: 'kg' },
          { label: 'Frame Material', value: 'Toray 3K Carbon + CNC Aluminum' },
          { label: 'Ingress Protection', value: 'IP54 Conformal Sealed' },
        ],
      },
      {
        id: 'bbbbbbbb-2222-4bbb-bbbb-bbbbbbbbbbbb',
        slug: 'vernik-pro',
        category_id: '11111111-1111-1111-1111-111111111111',
        name: 'Vernik Pro',
        tagline: 'High-G Tactical FPV Interceptor & Kamikaze Platform',
        summary: 'Ultra-responsive combat FPV platform with hardened 3K carbon unibody, encrypted digital video link, and extreme acrobatic agility.',
        description: 'The Vernik Pro is a custom 5-inch tactical interceptor engineered in CAD and battle-proven for perimeter security and counter-drone missions. Capable of instantaneous 9.2G aerodynamic maneuvers and sprinting up to 160 km/h.',
        badge: 'TACTICAL FPV INTERCEPTOR',
        badge_color: 'border-cyan-300 text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60',
        speed: '160 km/h',
        range: '12 km',
        flight_time: '22 mins',
        payload: '1.2 kg',
        status: 'published',
        is_featured: true,
        sort_order: 2,
        primary_image_url: '/assets/vernik-pro.png',
        features: [
          'Sub-18ms Glass-to-Glass Digital HD 1080p 120fps Transmission',
          'Reinforced Toray 3K Carbon Unibody with 9.2G Peak Deflection Tolerance',
          'Hand-Wound 2500KV Brushless Motors delivering 3.8kg thrust/motor',
          'Modular Quick-Swap Arms field-serviceable in under 3 minutes',
          'Contested Electronic Warfare (EW) Resilient Dynamic FHSS Link',
        ],
        specifications: [
          { label: 'Top Intercept Speed', value: '160', unit: 'km/h' },
          { label: 'Glass-to-Glass Latency', value: '< 18', unit: 'ms' },
          { label: 'Tactical HD Range', value: '12', unit: 'km' },
          { label: 'Flight Endurance', value: '22', unit: 'mins' },
          { label: 'Dry Airframe Weight', value: '340', unit: 'g' },
          { label: 'Flight Controller', value: 'STM32 H743 480MHz with Dual Gyro' },
        ],
      },
      {
        id: 'cccccccc-3333-4ccc-cccc-cccccccccccc',
        slug: 'avika-pro',
        category_id: '33333333-3333-3333-3333-333333333333',
        name: 'Avika Pro',
        tagline: 'Autonomous AI Surveillance & Perimeter Patrolling',
        summary: 'Autonomous ISR platform with dual 4K optical and radiometric thermal sensors, sub-millimeter optical flow hold, and AI target tracking.',
        description: 'The Avika Pro is designed for border defense, perimeter security, and continuous automated reconnaissance. With onboard neural-network edge processing, it automatically detects personnel and vehicular intrusions.',
        badge: 'AI SURVEILLANCE & ISR',
        badge_color: 'border-emerald-300 text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60',
        speed: '72 km/h',
        range: '10 km',
        flight_time: '38 mins',
        payload: '2.0 kg',
        status: 'published',
        is_featured: true,
        sort_order: 3,
        primary_image_url: '/assets/avika-pro.png',
        features: [
          'Dual 4K 60FPS Optical + 640x512 Radiometric Thermal Sensor Gimbal',
          'Edge AI Computer Vision for Autonomous Human and Vehicle Detection',
          'Sub-Millimeter Optical Flow Position Hold in GPS-Denied Corridors',
          'Autonomous Waypoint Trajectory with Dynamic Obstacle Avoidance',
        ],
        specifications: [
          { label: 'Max Cruising Speed', value: '72', unit: 'km/h' },
          { label: 'Operational Range', value: '10', unit: 'km' },
          { label: 'Continuous Loiter Time', value: '38', unit: 'mins' },
          { label: 'Thermal Sensor', value: '640x512 @ 30Hz Uncooled VOx' },
          { label: 'Optical Camera', value: '4K 60FPS with 10x Optical Zoom' },
        ],
      },
      {
        id: 'dddddddd-4444-4ddd-dddd-dddddddddddd',
        slug: 'bamboo-breeze-pro',
        category_id: '11111111-1111-1111-1111-111111111111',
        name: 'Bamboo Breeze Pro',
        tagline: 'High-Speed Long-Range FPV Ingress Rig',
        summary: 'Acrobatic aerial reconnaissance and cinematic ingress drone with vibration-isolated camera rails and 6S high-discharge propulsion.',
        description: 'The Bamboo Breeze Pro combines high-speed acrobatic authority with long-range flight dynamics. Featuring Bamboo Copter’s hybrid bamboo-carbon composite trusses, it absorbs acoustic vibration and structural harmonics.',
        badge: 'LONG-RANGE FPV',
        badge_color: 'border-amber-300 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60',
        speed: '140 km/h',
        range: '10 km',
        flight_time: '28 mins',
        payload: '1.5 kg',
        status: 'published',
        is_featured: false,
        sort_order: 4,
        primary_image_url: '/assets/bamboo-breeze-pro.png',
        features: [
          'High-Discharge 6S Graphene Battery Power Train',
          'Vibration-Isolated Camera Sled with Gyroflow Blackbox Compatibility',
          'Regenerative Electronic Braking for Hairpin Cornering Authority',
        ],
        specifications: [
          { label: 'Top Ingress Speed', value: '140', unit: 'km/h' },
          { label: 'Control Range', value: '10', unit: 'km' },
          { label: 'Flight Time', value: '28', unit: 'mins' },
        ],
      },
      {
        id: 'eeeeeeee-5555-4eee-eeee-eeeeeeeeeeee',
        slug: 'devika-stem-kit',
        category_id: '44444444-4444-4444-4444-444444444444',
        name: 'Devika STEM Kit',
        tagline: 'Hands-on Aerospace Assembly & Flight Engineering Kit',
        summary: 'Institutional engineering training kit deployed across 50+ engineering colleges, ATLs, and aerospace laboratories.',
        description: 'The Devika STEM Kit gives university students and aspiring aerospace engineers the hands-on opportunity to build, solder, flash, and tune a real multirotor drone from fundamental components.',
        badge: 'AEROSPACE BUILD KIT',
        badge_color: 'border-purple-300 text-purple-800 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60',
        speed: '60 km/h',
        range: '5 km',
        flight_time: '18 mins',
        payload: '0.5 kg',
        status: 'published',
        is_featured: false,
        sort_order: 5,
        primary_image_url: '/assets/bootcamp.jpg',
        features: [
          'Complete Hardware Kit: Carbon Arms, Flight Board, ESCs, Motors & Radio',
          'Mil-Spec Soldering & Electronics Flashing Curriculum Guidebook',
          'Official Aeronautical Certification upon Maiden Flight Sign-Off',
        ],
        specifications: [
          { label: 'Cruising Speed', value: '60', unit: 'km/h' },
          { label: 'Telemetry Range', value: '5', unit: 'km' },
          { label: 'Assembly Time', value: '8 - 12', unit: 'hours' },
        ],
      },
      {
        id: 'ffffffff-6666-4fff-ffff-ffffffffffff',
        slug: 'nano-bee',
        category_id: '33333333-3333-3333-3333-333333333333',
        name: 'Nano Bee',
        tagline: 'Pocket Micro Reconnaissance & Confined Ingress Drone',
        summary: 'Sub-250g ultra-compact indoor reconnaissance drone with 360° ducted propeller guards and night-vision optics.',
        description: 'The Nano Bee is an ultra-light tactical micro-UAV designed for indoor navigation, structural penetration, and tight subterranean inspection. Fully enclosed ducted propeller guards permit zero-damage wall bounces.',
        badge: 'MICRO RECON // NANO',
        badge_color: 'border-blue-300 text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60',
        speed: '55 km/h',
        range: '3 km',
        flight_time: '16 mins',
        payload: '120 g',
        status: 'published',
        is_featured: false,
        sort_order: 6,
        primary_image_url: '/assets/nano-bee.svg',
        features: [
          'Sub-250g Weight Category (Zero Regulatory Drone Registry Mandate)',
          '360° Enclosed Ducted Propeller Guard Rings for Bouncing Maneuvers',
          'Low-Light Night-Vision Micro FPV Optical Module',
        ],
        specifications: [
          { label: 'Max Flight Speed', value: '55', unit: 'km/h' },
          { label: 'Recon Range', value: '3', unit: 'km' },
          { label: 'Takeoff Weight', value: '195', unit: 'g' },
        ],
      },
    ];

    for (const prod of products) {
      const { error } = await supabase.from('products').upsert(prod, { onConflict: 'slug' });
      if (error) console.error(`   Error inserting product ${prod.name}:`, error.message);
      else console.log(`   ✓ Product: ${prod.name}`);
    }

    console.log('🎉 Bamboo Copter database seed completed successfully!');
  } catch (err) {
    console.error('❌ Unexpected seed error:', err);
  }
}

runSeed();
