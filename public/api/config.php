<?php
declare(strict_types=1);

/**
 * Bamboo Copter — Shared MySQL PDO Connection & Security Helpers
 *
 * Production credentials:
 * Create /api/config.local.php defining:
 *   define('BC_DB_HOST', 'localhost');
 *   define('BC_DB_NAME', 'your_cpanel_db');
 *   define('BC_DB_USER', 'your_cpanel_user');
 *   define('BC_DB_PASS', 'your_db_password');
 *   define('BC_ALLOW_ORIGIN', '*');
 */

$localConfigFile = __DIR__ . '/config.local.php';
if (file_exists($localConfigFile)) {
    require_once $localConfigFile;
}

if (!defined('BC_DB_HOST')) define('BC_DB_HOST', getenv('BC_DB_HOST') ?: 'localhost');
if (!defined('BC_DB_PORT')) define('BC_DB_PORT', getenv('BC_DB_PORT') ?: '3306');
if (!defined('BC_DB_NAME')) define('BC_DB_NAME', getenv('BC_DB_NAME') ?: 'bamboocopter_db');
if (!defined('BC_DB_USER')) define('BC_DB_USER', getenv('BC_DB_USER') ?: 'root');
if (!defined('BC_DB_PASS')) define('BC_DB_PASS', getenv('BC_DB_PASS') ?: '');
if (!defined('BC_ALLOW_ORIGIN')) define('BC_ALLOW_ORIGIN', getenv('BC_ALLOW_ORIGIN') ?: '*');

function bc_pdo(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $dsn = sprintf(
        'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
        BC_DB_HOST,
        BC_DB_PORT,
        BC_DB_NAME
    );

    $pdo = new PDO($dsn, BC_DB_USER, BC_DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    return $pdo;
}

function bc_json_headers(): void {
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    if (BC_ALLOW_ORIGIN !== '') {
        header('Access-Control-Allow-Origin: ' . BC_ALLOW_ORIGIN);
        header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Accept');
    }
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

function bc_json_ok(array $payload, int $code = 200): void {
    http_response_code($code);
    echo json_encode(['success' => true] + $payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function bc_json_error(string $message, int $code = 400): void {
    http_response_code($code);
    echo json_encode(['success' => false, 'error' => $message], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function bc_decode_json(?string $raw, array $fallback = []): array {
    if ($raw === null || trim($raw) === '') {
        return $fallback;
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : $fallback;
}

function bc_handle_upload(array $file, string $subdir, array $allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'svg', 'pdf', 'mp4']): ?string {
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        return null;
    }
    $origName = (string)($file['name'] ?? '');
    $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
    if (!in_array($ext, $allowedExts, true)) {
        throw new RuntimeException('Unsupported file type: .' . $ext);
    }
    if (($file['size'] ?? 0) > 25 * 1024 * 1024) {
        throw new RuntimeException('Uploaded file exceeds 25 MB limit.');
    }

    $rootPublic = dirname(__DIR__);
    $targetDir = $rootPublic . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . $subdir;
    if (!is_dir($targetDir)) {
        if (!mkdir($targetDir, 0755, true) && !is_dir($targetDir)) {
            throw new RuntimeException('Failed to create uploads directory.');
        }
    }

    $safeBase = preg_replace('/[^a-zA-Z0-9_-]+/', '-', pathinfo($origName, PATHINFO_FILENAME));
    $safeBase = trim((string)$safeBase, '-') ?: 'asset';
    $filename = $safeBase . '-' . bin2hex(random_bytes(4)) . '.' . $ext;
    $destPath = $targetDir . DIRECTORY_SEPARATOR . $filename;

    if (!move_uploaded_file((string)$file['tmp_name'], $destPath)) {
        throw new RuntimeException('Failed to save uploaded file.');
    }

    return '/uploads/' . $subdir . '/' . $filename;
}
