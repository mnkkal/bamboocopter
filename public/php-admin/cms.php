<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth.php';
require_once __DIR__ . '/_layout.php';

$admin = require_admin();
$pdo = bc_pdo();

$sections = [
    'cms_hero_slides' => 'Hero Slider',
    'cms_partners' => 'Partner Logos',
    'cms_gallery' => 'Gallery',
    'cms_training_programs' => 'Training Programs',
    'cms_testimonials' => 'Testimonials',
    'cms_team' => 'Founders & Leadership',
    'cms_team_groups' => 'Teams Divisions',
];

$defaults = [
    'cms_hero_slides' => [
        ['id' => 'pramaan-10', 'heading' => 'EDUCATE. INNOVATE. ELEVATE.', 'text' => 'Flagship Pramaan 10 autonomous heavy-lift drone engineered in India.', 'buttonLabel' => 'Explore Pramaan 10', 'buttonHref' => '/products/pramaan-10', 'image' => '/assets/pramaan-10.png', 'imageAlt' => 'Pramaan 10', 'isCutout' => true],
    ],
    'cms_partners' => [
        ['id' => 'partner-startup-india', 'name' => 'Startup India', 'subtitle' => 'Recognized Startup', 'logo_url' => '/assets/partners/startup-india.jpg'],
        ['id' => 'partner-amity', 'name' => 'Amity University', 'subtitle' => 'Academic Partner', 'logo_url' => '/assets/partners/amity-university.jpg'],
        ['id' => 'partner-cu', 'name' => 'Chandigarh University', 'subtitle' => 'University CoE', 'logo_url' => '/assets/partners/chandigarh-university.jpg'],
        ['id' => 'partner-jmi', 'name' => 'Jamia Millia Islamia', 'subtitle' => 'Research & Labs', 'logo_url' => '/assets/partners/jamia-millia-islamia.jpg'],
        ['id' => 'partner-up-police', 'name' => 'Uttar Pradesh Police', 'subtitle' => 'Institutional Training', 'logo_url' => '/assets/partners/up-police.jpg'],
        ['id' => 'partner-vymanika', 'name' => 'Vymanika Aerospace', 'subtitle' => 'Aerospace Partner', 'logo_url' => '/assets/partners/vymanika-aerospace.jpg'],
        ['id' => 'partner-amidrone', 'name' => 'Amidrone', 'subtitle' => 'Industry Partner', 'logo_url' => '/assets/partners/amidrone.jpg'],
        ['id' => 'partner-advect', 'name' => 'Advect Skills Pvt. Ltd.', 'subtitle' => 'Skill Partner', 'logo_url' => '/assets/partners/advect-skills.jpg'],
        ['id' => 'partner-dps', 'name' => 'Delhi Public School', 'subtitle' => 'School Drone Lab', 'logo_url' => '/assets/partners/dps.jpg'],
        ['id' => 'partner-indus-valley', 'name' => 'Indus Valley Public School', 'subtitle' => 'STEM Drone Lab', 'logo_url' => '/assets/partners/indus-valley-school.jpg'],
    ],
    'cms_gallery' => [
        ['id' => 'gal-1', 'title' => 'University Drone Lab Station', 'category' => 'Drone Labs', 'image_url' => '/assets/drone-lab-clean.jpg', 'caption' => 'ESD soldering benches & flight testing arena.'],
    ],
    'cms_training_programs' => [
        ['id' => 'tp-wings-of-india', 'slug' => 'wings-of-india-pilot-academy', 'title' => 'Wings of India Pilot Academy', 'subtitle' => 'DGCA Certified UAV Pilot Training', 'description' => 'Comprehensive simulator hours and DGCA RPC readiness.', 'duration' => '14 Days / 100+ Hrs', 'eligibility' => 'Min Age 18, 10th Pass+', 'image_url' => '/assets/pilot-training-clean.jpg', 'brochure_url' => '/assets/brochures/wings-of-india-syllabus.pdf', 'specs' => ['DGCA Compliant Curriculum']],
    ],
    'cms_testimonials' => [
        ['id' => 'test-1', 'quote' => 'Bamboo Copter Drone Lab Setup transformed aerospace learning.', 'author' => 'Dr. R. Sharma', 'role' => 'HOD Aerospace Engineering', 'avatar_url' => '/assets/testimonials/sharma.jpg', 'duration' => '0:42', 'video_url' => '/assets/office-visit.mp4'],
    ],
    'cms_team' => [
        ['id' => 'team-1', 'name' => 'Founder & Chief Architect', 'role' => 'Founder & Managing Director', 'avatar_url' => '/assets/team/founder-1.jpg', 'linkedin_url' => 'https://www.linkedin.com'],
    ],
    'cms_team_groups' => [
        ['id' => 'tg-avionics', 'name' => 'Avionics & CAD Engineering', 'department' => 'R&D / Airframes', 'headcount' => '8 Engineers', 'description' => 'Fusion 360 structures and flight stacks.', 'highlights' => ['Toray 3K Carbon Structures', 'Sub-18ms Telemetry']],
    ],
];

$activeSection = isset($_GET['sec']) && isset($sections[$_GET['sec']]) ? (string)$_GET['sec'] : 'cms_hero_slides';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    $postAction = (string)($_POST['post_action'] ?? '');
    $sec = (string)($_POST['sec'] ?? $activeSection);

    if ($postAction === 'upload_media' && !empty($_FILES['media_file']['name'])) {
        try {
            $url = bc_handle_upload($_FILES['media_file'], 'cms', ['jpg', 'jpeg', 'png', 'webp', 'svg', 'pdf', 'mp4']);
            flash_set('success', 'Uploaded asset ready to copy: ' . $url);
        } catch (Throwable $ex) {
            flash_set('error', $ex->getMessage());
        }
        header('Location: /php-admin/cms.php?sec=' . urlencode($sec));
        exit;
    }

    if ($postAction === 'save_json' && isset($sections[$sec])) {
        $rawJson = trim((string)($_POST['json_payload'] ?? '[]'));
        $decoded = json_decode($rawJson, true);
        if (!is_array($decoded)) {
            flash_set('error', 'Invalid JSON format. Please verify brackets and quotes.');
        } else {
            $stmt = $pdo->prepare("
                INSERT INTO site_settings (setting_key, setting_value)
                VALUES (:k, :v)
                ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)
            ");
            $stmt->execute([
                ':k' => $sec,
                ':v' => json_encode($decoded, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
            ]);
            flash_set('success', $sections[$sec] . ' saved to MySQL.');
        }
        header('Location: /php-admin/cms.php?sec=' . urlencode($sec));
        exit;
    }
}

$stmt = $pdo->prepare("SELECT setting_value FROM site_settings WHERE setting_key = :k LIMIT 1");
$stmt->execute([':k' => $activeSection]);
$row = $stmt->fetch();
$currentData = $row ? bc_decode_json($row['setting_value'], $defaults[$activeSection]) : $defaults[$activeSection];
$prettyJson = json_encode($currentData, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

// List recent uploaded CMS files for 1-click path reuse
$uploadDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . 'cms';
$recentFiles = is_dir($uploadDir) ? array_values(array_diff(scandir($uploadDir) ?: [], ['.', '..'])) : [];

render_admin_header('cms', 'Site CMS Manager', $admin);
?>

<div class="mb-6">
  <h1 class="text-2xl font-bold text-white">Homepage &amp; Content CMS (MySQL)</h1>
  <p class="text-sm text-neutral-400">Upload images, PDFs, or MP4 videos and update homepage sections stored in MySQL.</p>
</div>

<div class="flex flex-wrap gap-2 mb-6">
  <?php foreach ($sections as $key => $label): ?>
    <a href="/php-admin/cms.php?sec=<?= e($key) ?>" class="px-4 py-2 rounded-xl text-xs font-semibold border <?= $activeSection === $key ? 'bg-[#FEC44F] text-black border-[#FEC44F]' : 'bg-[#0d0d0d] border-neutral-800 text-neutral-300 hover:border-[#FEC44F]' ?>">
      <?= e($label) ?>
    </a>
  <?php endforeach; ?>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
  <!-- Media Upload Utility -->
  <div class="lg:col-span-4 space-y-5">
    <div class="rounded-3xl bg-[#0d0d0d] border border-neutral-800 p-6">
      <h2 class="text-base font-bold text-white mb-2">Upload Media Asset</h2>
      <p class="text-xs text-neutral-400 mb-4">Supports Images (.jpg, .png, .webp, .svg), PDF Brochures, and MP4 Videos up to 25 MB.</p>
      <form method="POST" enctype="multipart/form-data" class="space-y-3">
        <?= csrf_field() ?>
        <input type="hidden" name="post_action" value="upload_media" />
        <input type="hidden" name="sec" value="<?= e($activeSection) ?>" />
        <input type="file" name="media_file" required accept=".jpg,.jpeg,.png,.webp,.svg,.pdf,.mp4" class="w-full text-xs text-neutral-300 bg-black border border-neutral-800 rounded-xl p-2.5" />
        <button type="submit" class="btn-primary w-full py-2.5 rounded-xl bg-[#FEC44F] text-black text-xs cursor-pointer">Upload to /uploads/cms/</button>
      </form>
    </div>

    <?php if (!empty($recentFiles)): ?>
      <div class="rounded-3xl bg-[#0d0d0d] border border-neutral-800 p-5">
        <h3 class="text-xs font-bold uppercase tracking-wider text-[#FEC44F] mb-3">Uploaded Files (Click path to copy)</h3>
        <div class="space-y-1.5 max-h-60 overflow-y-auto text-xs font-mono">
          <?php foreach (array_slice(array_reverse($recentFiles), 0, 20) as $f): $p = '/uploads/cms/' . $f; ?>
            <button type="button" onclick="navigator.clipboard.writeText('<?= e($p) ?>'); this.textContent='Copied: <?= e($p) ?>';" class="w-full text-left px-2.5 py-1.5 rounded-lg bg-black border border-neutral-800 text-neutral-300 hover:border-[#FEC44F] truncate cursor-pointer">
              <?= e($p) ?>
            </button>
          <?php endforeach; ?>
        </div>
      </div>
    <?php endif; ?>
  </div>

  <!-- Structured CMS JSON Editor -->
  <div class="lg:col-span-8 rounded-3xl bg-[#0d0d0d] border border-neutral-800 p-6">
    <div class="flex items-center justify-between mb-3">
      <h2 class="text-lg font-bold text-white"><?= e($sections[$activeSection]) ?> Data</h2>
      <span class="text-[11px] font-mono text-neutral-400">Key: <?= e($activeSection) ?></span>
    </div>
    <form method="POST" class="space-y-4">
      <?= csrf_field() ?>
      <input type="hidden" name="post_action" value="save_json" />
      <input type="hidden" name="sec" value="<?= e($activeSection) ?>" />
      <textarea name="json_payload" rows="18" class="w-full p-4 rounded-2xl bg-black border border-neutral-800 font-mono text-xs text-neutral-100 leading-relaxed focus:outline-none focus:border-[#FEC44F]"><?= e($prettyJson) ?></textarea>
      <button type="submit" class="btn-primary px-6 py-3 rounded-xl bg-[#FEC44F] text-black text-xs hover:bg-[#fed060] cursor-pointer">
        Save <?= e($sections[$activeSection]) ?> to MySQL
      </button>
    </form>
  </div>
</div>

<?php render_admin_footer(); ?>
