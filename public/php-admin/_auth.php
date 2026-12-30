<?php
declare(strict_types=1);

require_once dirname(__DIR__) . '/api/config.php';

if (session_status() === PHP_SESSION_NONE) {
    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['SERVER_PORT'] ?? 80) == 443);
    session_set_cookie_params([
        'lifetime' => 86400,
        'path' => '/php-admin/',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_name('BC_PHP_ADMIN_SESS');
    session_start();
}

header('X-Frame-Options: SAMEORIGIN');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');

function e(?string $value): string {
    return htmlspecialchars((string)($value ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function csrf_token(): string {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function csrf_field(): string {
    return '<input type="hidden" name="csrf_token" value="' . e(csrf_token()) . '">';
}

function verify_csrf(): void {
    $token = (string)($_POST['csrf_token'] ?? '');
    if ($token === '' || empty($_SESSION['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $token)) {
        http_response_code(403);
        die('Invalid or expired security token. Please refresh and try again.');
    }
}

function current_admin(): ?array {
    return !empty($_SESSION['bc_admin_user']) && is_array($_SESSION['bc_admin_user'])
        ? $_SESSION['bc_admin_user']
        : null;
}

function require_admin(): array {
    $admin = current_admin();
    if (!$admin) {
        header('Location: /php-admin/login.php');
        exit;
    }
    // 8-hour idle timeout
    if (!empty($_SESSION['last_activity']) && (time() - (int)$_SESSION['last_activity']) > 28800) {
        session_unset();
        session_destroy();
        header('Location: /php-admin/login.php?timeout=1');
        exit;
    }
    $_SESSION['last_activity'] = time();
    return $admin;
}

function flash_set(string $type, string $msg): void {
    $_SESSION['flash'] = ['type' => $type, 'msg' => $msg];
}

function flash_get(): ?array {
    if (empty($_SESSION['flash'])) return null;
    $f = $_SESSION['flash'];
    unset($_SESSION['flash']);
    return $f;
}
