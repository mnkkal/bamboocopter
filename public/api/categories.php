<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
bc_json_headers();

try {
    $pdo = bc_pdo();
    $stmt = $pdo->query("SELECT id, slug, name, description, sort_order FROM categories ORDER BY sort_order ASC");
    $categories = $stmt->fetchAll();
    foreach ($categories as &$cat) {
        $cat['sort_order'] = (int)$cat['sort_order'];
    }
    bc_json_ok(['categories' => $categories]);
} catch (Throwable $e) {
    bc_json_error('Failed loading categories: ' . $e->getMessage(), 500);
}
