<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
bc_json_headers();

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    bc_json_error('Method not allowed. Use POST.', 405);
}

$raw = file_get_contents('php://input');
$input = json_decode($raw ?: '{}', true);
if (!is_array($input) || empty($input)) {
    $input = $_POST;
}

$name = trim((string)($input['name'] ?? ''));
$email = trim((string)($input['email'] ?? ''));
$phone = trim((string)($input['phone'] ?? ''));
$organization = trim((string)($input['organization'] ?? ''));
$productId = trim((string)($input['product_id'] ?? ''));
$productName = trim((string)($input['product_name'] ?? ''));
$mission = trim((string)($input['mission'] ?? ''));
$camera = trim((string)($input['camera'] ?? ''));
$battery = trim((string)($input['battery'] ?? ''));
$radioLink = trim((string)($input['radio_link'] ?? ''));
$message = trim((string)($input['message'] ?? ''));

if (mb_strlen($name) < 2) {
    bc_json_error('Please enter your full name.', 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    bc_json_error('Please provide a valid email address.', 422);
}
if (mb_strlen(preg_replace('/[^0-9]/', '', $phone) ?: '') < 6) {
    bc_json_error('Please provide a valid phone or WhatsApp number.', 422);
}

function bc_send_smtp_mail(array $cfg, string $to, string $subject, string $body, string $replyTo): bool {
    $host = trim((string)($cfg['smtp_host'] ?? ''));
    $port = (int)($cfg['smtp_port'] ?? 587);
    $user = trim((string)($cfg['smtp_user'] ?? ''));
    $pass = (string)($cfg['smtp_pass'] ?? '');
    $from = trim((string)($cfg['from_email'] ?? 'noreply@bamboocopter.in')) ?: 'noreply@bamboocopter.in';

    if ($host === '' || $user === '' || $pass === '') {
        // Fallback to native PHP mail()
        $headers = [
            'MIME-Version: 1.0',
            'Content-type: text/plain; charset=UTF-8',
            'From: Bamboo Copter <' . $from . '>',
            'Reply-To: ' . $replyTo,
            'X-Mailer: PHP/' . phpversion(),
        ];
        return @mail($to, $subject, $body, implode("\r\n", $headers));
    }

    // Minimal compliant SMTP client (supports TLS 587 / SSL 465)
    $remote = ($port === 465 ? 'ssl://' : '') . $host;
    $errno = 0;
    $errstr = '';
    $fp = @stream_socket_client($remote . ':' . $port, $errno, $errstr, 8);
    if (!$fp) {
        return false;
    }
    stream_set_timeout($fp, 8);

    $read = static function () use ($fp): string {
        $resp = '';
        while ($line = fgets($fp, 512)) {
            $resp .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break;
        }
        return $resp;
    };
    $cmd = static function (string $c) use ($fp, $read): string {
        fwrite($fp, $c . "\r\n");
        return $read();
    };

    $read();
    $serverName = $_SERVER['SERVER_NAME'] ?? 'bamboocopter.in';
    $cmd('EHLO ' . $serverName);
    if ($port === 587) {
        $cmd('STARTTLS');
        @stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
        $cmd('EHLO ' . $serverName);
    }
    $cmd('AUTH LOGIN');
    $cmd(base64_encode($user));
    $authResp = $cmd(base64_encode($pass));
    if (strpos($authResp, '235') === false) {
        fclose($fp);
        return false;
    }

    $cmd('MAIL FROM:<' . $from . '>');
    $cmd('RCPT TO:<' . $to . '>');
    $cmd('DATA');
    $headers = "From: Bamboo Copter <{$from}>\r\n"
             . "Reply-To: {$replyTo}\r\n"
             . "To: <{$to}>\r\n"
             . "Subject: {$subject}\r\n"
             . "Content-Type: text/plain; charset=UTF-8\r\n\r\n";
    $dataResp = $cmd($headers . $body . "\r\n.");
    $cmd('QUIT');
    fclose($fp);

    return strpos($dataResp, '250') !== false;
}

function bc_dispatch_whatsapp_api(array $cfg, string $summaryText, array $payload): bool {
    $apiUrl = trim((string)($cfg['whatsapp_api_url'] ?? ''));
    if ($apiUrl === '' || !function_exists('curl_init')) {
        return false;
    }
    $token = trim((string)($cfg['whatsapp_api_token'] ?? ''));
    $recipient = preg_replace('/[^0-9]/', '', (string)($cfg['whatsapp_number'] ?? ''));

    // Auto-detect Meta Graph API vs generic webhook (Interakt / AiSensy / custom webhook)
    if (stripos($apiUrl, 'graph.facebook.com') !== false) {
        $body = json_encode([
            'messaging_product' => 'whatsapp',
            'to' => $recipient,
            'type' => 'text',
            'text' => ['body' => $summaryText],
        ]);
    } else {
        $body = json_encode([
            'to' => $recipient,
            'message' => $summaryText,
            'enquiry' => $payload,
        ]);
    }

    $ch = curl_init($apiUrl);
    $headers = ['Content-Type: application/json'];
    if ($token !== '') {
        $headers[] = 'Authorization: Bearer ' . $token;
    }
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $body,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 5,
    ]);
    curl_exec($ch);
    $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    return $httpCode >= 200 && $httpCode < 300;
}

try {
    $pdo = bc_pdo();

    // Anti-spam check (15 sec cooldown per email + phone)
    $rateStmt = $pdo->prepare(
        "SELECT id FROM enquiries WHERE email = :email AND phone = :phone AND created_at > (NOW() - INTERVAL 15 SECOND) LIMIT 1"
    );
    $rateStmt->execute([':email' => $email, ':phone' => $phone]);
    if ($rateStmt->fetch()) {
        bc_json_error('Too many submissions in a short period. Please wait 15 seconds.', 429);
    }

    $year = date('Y');
    $referenceNo = sprintf('BC-ENQ-%s-%04d', $year, random_int(1000, 9999));

    $insert = $pdo->prepare("
        INSERT INTO enquiries
        (reference_no, product_id, product_name, name, email, phone, organization, mission, camera, battery, radio_link, message, status)
        VALUES
        (:ref, :pid, :pname, :name, :email, :phone, :org, :mission, :cam, :bat, :radio, :msg, 'new')
    ");
    $insert->execute([
        ':ref' => $referenceNo,
        ':pid' => $productId !== '' ? $productId : null,
        ':pname' => $productName !== '' ? $productName : null,
        ':name' => $name,
        ':email' => $email,
        ':phone' => $phone,
        ':org' => $organization,
        ':mission' => $mission,
        ':cam' => $camera,
        ':bat' => $battery,
        ':radio' => $radioLink,
        ':msg' => $message,
    ]);
    $enquiryId = (int)$pdo->lastInsertId();

    $qStmt = $pdo->query("SELECT * FROM quotation_settings WHERE id = 1 LIMIT 1");
    $qCfg = $qStmt->fetch() ?: [
        'whatsapp_enabled' => 1,
        'whatsapp_number' => '919909012345',
        'whatsapp_greeting' => '*BAMBOO COPTER - BASIC QUOTATION REQUEST*',
        'email_enabled' => 1,
        'admin_email' => 'info@bamboocopter.in',
        'from_email' => 'noreply@bamboocopter.in',
        'email_subject_prefix' => 'Bamboo Copter Quotation',
    ];

    $greeting = trim((string)($qCfg['whatsapp_greeting'] ?? '*BAMBOO COPTER - BASIC QUOTATION REQUEST*'));
    $lines = array_filter([
        $greeting,
        "Ref ID: {$referenceNo}",
        "Name: {$name}",
        "Phone / WhatsApp: {$phone}",
        "Email: {$email}",
        $organization !== '' ? "Organization: {$organization}" : null,
        $productName !== '' ? "Platform / Program: {$productName}" : null,
        $mission !== '' ? "Mission / Scope: {$mission}" : null,
        $camera !== '' ? "Payload: {$camera}" : null,
        $battery !== '' ? "Battery: {$battery}" : null,
        $radioLink !== '' ? "Radio Link: {$radioLink}" : null,
        "Requirements: " . ($message !== '' ? $message : 'Standard specification requested'),
    ]);
    $summaryText = implode("\n", $lines);

    $waNum = preg_replace('/[^0-9]/', '', (string)($qCfg['whatsapp_number'] ?? '919909012345')) ?: '919909012345';
    $whatsappUrl = 'https://wa.me/' . $waNum . '?text=' . rawurlencode($summaryText);

    $emailSent = false;
    if (!empty($qCfg['email_enabled']) && !empty($qCfg['admin_email'])) {
        $subject = trim((string)($qCfg['email_subject_prefix'] ?? 'Bamboo Copter Quotation'))
                 . " [{$referenceNo}]" . ($productName !== '' ? " - {$productName}" : '');
        $emailSent = bc_send_smtp_mail($qCfg, (string)$qCfg['admin_email'], $subject, $summaryText, $email);
    }

    $waApiSent = false;
    if (!empty($qCfg['whatsapp_enabled']) && !empty($qCfg['whatsapp_api_url'])) {
        $waApiSent = bc_dispatch_whatsapp_api($qCfg, $summaryText, [
            'reference_no' => $referenceNo,
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'product_name' => $productName,
            'mission' => $mission,
            'message' => $message,
        ]);
    }

    if ($emailSent || $waApiSent) {
        $upd = $pdo->prepare("UPDATE enquiries SET email_notified = :es, whatsapp_notified = :ws WHERE id = :id");
        $upd->execute([
            ':es' => $emailSent ? 1 : 0,
            ':ws' => $waApiSent ? 1 : 0,
            ':id' => $enquiryId,
        ]);
    }

    bc_json_ok([
        'reference_no' => $referenceNo,
        'whatsapp_url' => $whatsappUrl,
        'email_sent' => $emailSent,
        'whatsapp_api_sent' => $waApiSent,
    ]);
} catch (Throwable $e) {
    bc_json_error('Server persistence error: ' . $e->getMessage(), 500);
}
