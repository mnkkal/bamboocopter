# Bamboo Copter — Sovereign Tactical UAV & Flight Systems

Production Next.js application for **Bamboo Copter Aerospace Systems**, featuring high-fidelity WebGL CAD drone reveal animations, dynamic product catalogue, defence procurement inquiry pipeline, and a secure administration panel.

---

## Architecture Overview

- **Framework**: Next.js 15 (App Router, Server Components by default, React 19)
- **Styling**: Tailwind CSS v4, Glassmorphism, Dark/Light Theme with zero-flash inline loader
- **3D & Motion**:
  - `HeroExperience.tsx`: Dedicated 4.8s procedural studio reveal animation with Toray 3K carbon unibody, motor stators, tri-blade props, avionics PCB, gimbal camera, battery saddle, controlled exploded CAD disassembly, magnetic reassembly, mouse parallax idle, replay button, and reduced-motion fallbacks.
  - `ScrollFlightDrone.tsx`: Tactical waypoint progression companion.
  - `CockpitSimulator.tsx`: Interactive flight telemetry HUD with attitude indicator and synthetic audio feedback.
- **Backend & Database**:
  - Dual-mode architecture: Runs against **Supabase Postgres, Auth, and Storage** with full Row-Level Security (RLS), and includes a built-in offline seed fallback so all public and admin pages function immediately in local development.
- **Validation**: Zod schema validation on both client and server actions.
- **Security**:
  - Strict security headers (CSP, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy, X-Robots-Tag `noindex, nofollow` on `/admin/:path*`).
  - Server-side admin verification in every protected Server Action and Route Handler (`admin_users` table check).
  - Rate limiting on inquiry submissions and authentication attempts.
  - Server-persisted official inquiry reference numbers (`BC-ENQ-YYYY-XXXX`).

---

## Route Structure

### Public Website
- `/`: Sovereign UAV homepage featuring the 4.8s opening exploded product reveal, insideFPV-style 4-vector solutions grid, CAD teardown player, fleet reel, reliability benchmarks, cockpit simulator, and ecosystem academy cards.
- `/products`: Live catalogue with category tabs (`All`, `Tactical FPV`, `Heavy-Lift Rigs`, `Surveillance & ISR`, `Training & Labs`), live search, and tactical specification badges.
- `/products/[slug]`: Dedicated product detail page with high-res gallery, categorized engineering specifications table (`payload`, `performance`, `physical`, `propulsion`, `avionics`), key features, brochure download CTA, and procurement inquiry modal.
- `/contact`: Dedicated defence procurement and turnkey lab inquiry page with server-persisted reference numbers and operational requirement fields.

### Secure Administration Console
- `/admin/login`: Military-grade administrator gateway.
- `/admin`: Operational dashboard with fleet metrics, inquiry statuses, and quick action shortcuts.
- `/admin/products`: Product management table with live search, category/status filters, published/draft status badges, live preview links, and archive toggles.
- `/admin/products/new`: Product creation form with Zod validation, specifications matrix builder, and feature list manager.
- `/admin/products/[id]/edit`: Product editor with prepopulated values, image preview, and sort order controls.
- `/admin/categories`: Fleet taxonomy manager with airframe counts.
- `/admin/enquiries`: Defence procurement pipeline with status updates (`new`, `in_review`, `contacted`, `closed`), customer dossiers, and telemetry notes.

---

## Getting Started

### 1. Prerequisites
- Node.js 18+ or 20+
- npm or pnpm

### 2. Environment Configuration
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

For offline local development, placeholder values are already preconfigured in `.env.local`.

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:5188](http://localhost:5188) in your browser.

### 4. Admin Credentials (Local Fallback)
- **Login URL**: [http://localhost:5188/admin/login](http://localhost:5188/admin/login)
- **Email**: `admin@bamboocopter.in`
- **Password**: `AdminSecure2026!` (or `admin123`)

---

## Supabase Production Setup

### 1. Database Migrations
Run the SQL scripts in the Supabase Dashboard SQL Editor in order:
1. `supabase/migrations/20261113000000_init_schema.sql` (Creates tables: `admin_users`, `categories`, `products`, `product_images`, `enquiries`, `audit_logs`, RLS policies, and `is_admin()` helper).
2. `supabase/migrations/20261113000001_storage_setup.sql` (Creates `product-media` storage bucket and security policies).

### 2. Seed Initial Admin and Airframes
Configure your Supabase credentials in `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
INITIAL_ADMIN_EMAIL=admin@bamboocopter.in
INITIAL_ADMIN_PASSWORD=YourStrongPasswordHere!
```

Run the seed script:
```bash
npm run seed
```

This provisions the initial administrator in Supabase Auth, registers them in `admin_users`, and seeds all 6 drone platforms and 4 categories into the database.

---

## Production Build & Verification

To verify type safety and build the optimized production output:
```bash
npm run build
npm run start
```
All routes are pre-rendered or server-rendered dynamically with 0 type errors.
