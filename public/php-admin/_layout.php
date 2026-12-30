<?php
declare(strict_types=1);

function render_admin_header(string $activeNav, string $title, array $admin): void {
    $flash = flash_get();
    $nav = [
        'dashboard' => ['label' => 'Dashboard', 'href' => '/php-admin/index.php'],
        'products' => ['label' => 'Products', 'href' => '/php-admin/products.php'],
        'categories' => ['label' => 'Categories', 'href' => '/php-admin/categories.php'],
        'cms' => ['label' => 'Site CMS', 'href' => '/php-admin/cms.php'],
        'quotations' => ['label' => 'Quotation Settings & FAQs', 'href' => '/php-admin/quotations.php'],
        'enquiries' => ['label' => 'Enquiries', 'href' => '/php-admin/enquiries.php'],
        'security' => ['label' => 'Security', 'href' => '/php-admin/security.php'],
    ];
    ?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?= e($title) ?> // Bamboo Copter PHP Admin</title>
  <link rel="icon" href="/assets/favicon.png" type="image/png" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { font-family: 'Inter', sans-serif; background: #000000; color: #f5f5f5; }
    h1, h2, h3, .font-heading, header nav { font-family: 'Plus Jakarta Sans', sans-serif; letter-spacing: -0.02em; }
    .btn-primary { font-family: 'Inter', sans-serif; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; }
  </style>
</head>
<body class="min-h-screen bg-black text-neutral-100">
  <header class="sticky top-0 z-40 bg-[#090909]/95 backdrop-blur border-b border-neutral-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <a href="/php-admin/index.php" class="flex items-center gap-2.5 bg-black px-3 py-1.5 rounded-xl border border-neutral-800">
          <img src="/assets/bamboo-logo.png" alt="Bamboo Copter" class="h-7 w-auto" />
          <span class="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded bg-[#FEC44F] text-black">PHP OPS</span>
        </a>
      </div>

      <nav class="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
        <?php foreach ($nav as $key => $item): ?>
          <a
            href="<?= e($item['href']) ?>"
            class="px-3 py-2 rounded-xl transition-colors <?= $activeNav === $key ? 'bg-[#FEC44F] text-black' : 'text-neutral-300 hover:bg-neutral-900 hover:text-white' ?>"
          >
            <?= e($item['label']) ?>
          </a>
        <?php endforeach; ?>
      </nav>

      <div class="flex items-center gap-2.5 text-xs">
        <span class="hidden sm:inline text-neutral-400"><?= e($admin['email']) ?></span>
        <a href="/" target="_blank" class="px-3 py-1.5 rounded-xl border border-neutral-700 text-neutral-200 hover:border-[#FEC44F]">Live Site &nearr;</a>
        <a href="/php-admin/logout.php" class="px-3 py-1.5 rounded-xl bg-red-950/60 border border-red-800 text-red-200 hover:bg-red-900/60">Logout</a>
      </div>
    </div>
  </header>

  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <?php if ($flash): ?>
      <div class="mb-6 p-4 rounded-2xl border text-sm <?= $flash['type'] === 'error' ? 'bg-red-950/60 border-red-800 text-red-200' : 'bg-emerald-950/50 border-emerald-700 text-emerald-200' ?>">
        <?= e($flash['msg']) ?>
      </div>
    <?php endif; ?>
<?php
}

function render_admin_footer(): void {
    ?>
  </main>
</body>
</html>
<?php
}
