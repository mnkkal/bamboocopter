<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
bc_json_headers();

try {
    $pdo = bc_pdo();
    $slug = isset($_GET['slug']) ? trim((string)$_GET['slug']) : '';
    $categorySlug = isset($_GET['category']) ? trim((string)$_GET['category']) : '';

    $baseSql = "
        SELECT p.*, c.slug AS cat_slug, c.name AS cat_name, c.description AS cat_desc, c.sort_order AS cat_sort
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.status = 'published' AND p.archived_at IS NULL
    ";

    $params = [];
    if ($slug !== '') {
        $baseSql .= " AND p.slug = :slug";
        $params[':slug'] = $slug;
    } elseif ($categorySlug !== '' && $categorySlug !== 'all') {
        $baseSql .= " AND c.slug = :cat_slug";
        $params[':cat_slug'] = $categorySlug;
    }

    $baseSql .= " ORDER BY p.sort_order ASC, p.created_at DESC";
    $stmt = $pdo->prepare($baseSql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    $mapped = array_map(static function (array $row): array {
        $item = [
            'id' => $row['id'],
            'slug' => $row['slug'],
            'category_id' => $row['category_id'],
            'name' => $row['name'],
            'tagline' => $row['tagline'],
            'summary' => $row['summary'],
            'description' => $row['description'],
            'badge' => $row['badge'],
            'badge_color' => $row['badge_color'],
            'speed' => $row['speed'],
            'range' => $row['range_km'],
            'flight_time' => $row['flight_time'],
            'payload' => $row['payload'],
            'status' => $row['status'],
            'is_featured' => (bool)$row['is_featured'],
            'sort_order' => (int)$row['sort_order'],
            'features' => bc_decode_json($row['features_json'], []),
            'specifications' => bc_decode_json($row['specifications_json'], []),
            'variants' => bc_decode_json($row['variants_json'], []),
            'overview_title' => $row['overview_title'],
            'overview_image_url' => $row['overview_image_url'],
            'fifth_kpi_label' => $row['fifth_kpi_label'],
            'fifth_kpi_value' => $row['fifth_kpi_value'],
            'brochure_url' => $row['brochure_url'],
            'primary_image_url' => $row['primary_image_url'],
            'created_at' => $row['created_at'],
            'updated_at' => $row['updated_at'],
        ];
        if (!empty($row['cat_slug'])) {
            $item['category'] = [
                'id' => $row['category_id'],
                'slug' => $row['cat_slug'],
                'name' => $row['cat_name'],
                'description' => $row['cat_desc'],
                'sort_order' => (int)$row['cat_sort'],
            ];
        }
        return $item;
    }, $rows);

    if ($slug !== '') {
        bc_json_ok(['product' => $mapped[0] ?? null]);
    }
    bc_json_ok(['products' => $mapped]);
} catch (Throwable $e) {
    bc_json_error('Database query error: ' . $e->getMessage(), 500);
}
