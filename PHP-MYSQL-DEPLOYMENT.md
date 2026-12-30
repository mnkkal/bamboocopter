# Bamboo Copter — Shared Hosting (PHP + MySQL) Deployment Guide

This project runs as a **static Next.js frontend** (`out/`) paired with a **secured PHP + MySQL backend** (`/api/*.php` & `/php-admin/`).

## 1. Create MySQL Database (cPanel / Shared Hosting)
1. Create a MySQL database and user in cPanel **MySQL Databases** and assign ALL PRIVILEGES.
2. Open **phpMyAdmin**, select the database, and import [mysql/schema.sql](mysql/schema.sql).

## 2. Configure Database Credentials
Create a file named `config.local.php` inside `public_html/api/` (protected by `.htaccess`):

```php
<?php
define('BC_DB_HOST', 'localhost');
define('BC_DB_NAME', 'your_cpanel_db_name');
define('BC_DB_USER', 'your_cpanel_db_user');
define('BC_DB_PASS', 'your_strong_db_password');
define('BC_ALLOW_ORIGIN', '*');
```

## 3. Build & Upload Frontend + PHP Panel
1. Run `npm run build` locally — this compiles the site + copies `/api/`, `/php-admin/`, and `/assets/` into `out/`.
2. Upload the contents of `out/` into your shared hosting `public_html/` folder.
3. Ensure `public_html/uploads/` is writable (`755`).

## 4. Secured PHP Admin Panel Login
- Visit: `https://yourdomain.com/php-admin/login.php`
- Initial seeded login: `admin@bamboocopter.in` / `AdminSecure2026!`
- **Important**: Immediately open **Security** in the PHP Admin Panel to change the default password.
- Open **Quotation Settings & FAQs** in `/php-admin/quotations.php` to configure WhatsApp number, optional WhatsApp Cloud API webhook, Email/SMTP notification settings, and Quotation FAQs.
