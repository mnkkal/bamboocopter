<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
bc_json_headers();

try {
    $pdo = bc_pdo();

    // Load CMS blocks from site_settings table
    $stmt = $pdo->query("SELECT setting_key, setting_value FROM site_settings");
    $rows = $stmt->fetchAll();
    $map = [];
    foreach ($rows as $row) {
        $map[$row['setting_key']] = bc_decode_json($row['setting_value'], []);
    }

    // Load Quotation Settings (omit private secrets like whatsapp_api_token / smtp_pass)
    $qStmt = $pdo->query("SELECT whatsapp_enabled, whatsapp_number, whatsapp_greeting, email_enabled, admin_email, email_subject_prefix FROM quotation_settings WHERE id = 1 LIMIT 1");
    $qRow = $qStmt->fetch() ?: [
        'whatsapp_enabled' => 1,
        'whatsapp_number' => '919909012345',
        'whatsapp_greeting' => '*BAMBOO COPTER - BASIC QUOTATION REQUEST*',
        'email_enabled' => 1,
        'admin_email' => 'info@bamboocopter.in',
        'email_subject_prefix' => 'Bamboo Copter Quotation',
    ];

    $fStmt = $pdo->query("SELECT id, question, answer, sort_order FROM quotation_faqs WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");
    $faqs = $fStmt->fetchAll();
    foreach ($faqs as &$faq) {
        $faq['id'] = (string)$faq['id'];
        $faq['sort_order'] = (int)$faq['sort_order'];
    }

    $data = [
        'quotationSettings' => [
            'whatsapp_enabled' => (bool)$qRow['whatsapp_enabled'],
            'whatsapp_number' => (string)$qRow['whatsapp_number'],
            'whatsapp_greeting' => (string)$qRow['whatsapp_greeting'],
            'email_enabled' => (bool)$qRow['email_enabled'],
            'admin_email' => (string)$qRow['admin_email'],
            'email_subject_prefix' => (string)$qRow['email_subject_prefix'],
            'faqs' => $faqs,
        ],
    ];

    $keyMap = [
        'cms_hero_slides' => 'heroSlides',
        'cms_partners' => 'partners',
        'cms_gallery' => 'gallery',
        'cms_training_programs' => 'trainingPrograms',
        'cms_testimonials' => 'testimonials',
        'cms_team' => 'team',
        'cms_team_groups' => 'teamGroups',
    ];

    foreach ($keyMap as $dbKey => $apiKey) {
        if (!empty($map[$dbKey])) {
            $data[$apiKey] = $map[$dbKey];
        }
    }

    bc_json_ok(['data' => $data]);
} catch (Throwable $e) {
    bc_json_error('Failed loading CMS settings: ' . $e->getMessage(), 500);
}
