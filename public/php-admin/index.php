<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth.php';
require_once __DIR__ . '/_layout.php';

$admin = require_admin();
$pdo = bc_pdo();

$prodCount = (int)$pdo->query("SELECT COUNT(*) FROM products")->fetchColumn();
$pubCount = (int)$pdo->query("SELECT COUNT(*) FROM products WHERE status = 'published' AND archived_at IS NULL")->fetchColumn();
$catCount = (int)$pdo->query("SELECT COUNT(*) FROM categories")->fetchColumn();
$enqCount = (int)$pdo->query("SELECT COUNT(*) FROM enquiries")->fetchColumn();
$newEnqCount = (int)$pdo->query("SELECT COUNT(*) FROM enquiries WHERE status = 'new'")->fetchColumn();
$faqCount = (int)$pdo->query("SELECT COUNT(*) FROM quotation_faqs WHERE is_active = 1")->fetchColumn();
$qCfg = $pdo->query("SELECT * FROM quotation_settings WHERE id = 1")->fetch() ?: [];

$recentEnq = $pdo->query("SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 8")->fetchAll();

render_admin_header('dashboard', 'Dashboard', $admin);
?>

<div class="flex flex-wrap items-end justify-between gap-4 mb-8">
  <div>
    <span class="text-xs font-semibold uppercase tracking-widest text-[#FEC44F]">BAMBOO COPTER MYSQL OPS</span>
    <h1 class="text-3xl font-bold text-white mt-1">Command Dashboard</h1>
    <p class="text-sm text-neutral-400 mt-1">Connected directly to MySQL on shared hosting.</p>
  </div>
  <div class="flex flex-wrap gap-2.5">
    <a href="/php-admin/products.php?action=new" class="btn-primary px-5 py-2.5 rounded-xl bg-[#FEC44F] text-black text-xs hover:bg-[#fed060]">+ New Drone Product</a>
    <a href="/php-admin/quotations.php" class="btn-primary px-5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-white text-xs hover:border-[#FEC44F]">Quotation Settings &amp; FAQs</a>
  </div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
  <div class="p-6 rounded-2xl bg-[#0d0d0d] border border-neutral-800">
    <div class="text-xs text-neutral-400 font-medium">Fleet Platforms</div>
    <div class="text-3xl font-bold text-white mt-2"><?= $prodCount ?></div>
    <div class="text-xs text-emerald-400 mt-1"><?= $pubCount ?> Published on Live Site</div>
  </div>
  <div class="p-6 rounded-2xl bg-[#0d0d0d] border border-neutral-800">
    <div class="text-xs text-neutral-400 font-medium">Categories</div>
    <div class="text-3xl font-bold text-white mt-2"><?= $catCount ?></div>
    <div class="text-xs text-neutral-500 mt-1">Managed in MySQL</div>
  </div>
  <div class="p-6 rounded-2xl bg-[#0d0d0d] border border-neutral-800">
    <div class="text-xs text-neutral-400 font-medium">Customer Enquiries</div>
    <div class="text-3xl font-bold text-[#FEC44F] mt-2"><?= $enqCount ?></div>
    <div class="text-xs text-amber-300 mt-1"><?= $newEnqCount ?> Pending Review</div>
  </div>
  <div class="p-6 rounded-2xl bg-[#0d0d0d] border border-neutral-800">
    <div class="text-xs text-neutral-400 font-medium">Quotation Dispatch</div>
    <div class="text-sm font-semibold text-white mt-2">
      Email: <span class="<?= !empty($qCfg['email_enabled']) ? 'text-emerald-400' : 'text-red-400' ?>"><?= !empty($qCfg['email_enabled']) ? 'ON' : 'OFF' ?></span>
      &bull;
      WhatsApp: <span class="<?= !empty($qCfg['whatsapp_enabled']) ? 'text-emerald-400' : 'text-red-400' ?>"><?= !empty($qCfg['whatsapp_enabled']) ? 'ON' : 'OFF' ?></span>
    </div>
    <div class="text-xs text-neutral-500 mt-1"><?= $faqCount ?> Active Quotation FAQs</div>
  </div>
</div>

<div class="rounded-3xl bg-[#0d0d0d] border border-neutral-800 overflow-hidden">
  <div class="px-6 py-4 border-b border-neutral-800 flex items-center justify-between">
    <h2 class="text-lg font-bold text-white">Recent Quotation &amp; Blueprint Enquiries</h2>
    <a href="/php-admin/enquiries.php" class="text-xs font-semibold text-[#FEC44F] hover:underline">View All &rarr;</a>
  </div>
  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs">
      <thead class="bg-black text-neutral-400 uppercase border-b border-neutral-800">
        <tr>
          <th class="px-5 py-3">Ref ID</th>
          <th class="px-5 py-3">Customer</th>
          <th class="px-5 py-3">Platform / Program</th>
          <th class="px-5 py-3">Notifications</th>
          <th class="px-5 py-3">Status</th>
          <th class="px-5 py-3">Date</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-neutral-800/80">
        <?php if (empty($recentEnq)): ?>
          <tr><td colspan="6" class="px-5 py-8 text-center text-neutral-500">No enquiries submitted yet.</td></tr>
        <?php else: foreach ($recentEnq as $enq): ?>
          <tr class="hover:bg-neutral-900/50">
            <td class="px-5 py-3.5 font-mono font-bold text-[#FEC44F]"><?= e($enq['reference_no']) ?></td>
            <td class="px-5 py-3.5">
              <div class="font-semibold text-white"><?= e($enq['name']) ?></div>
              <div class="text-neutral-400"><?= e($enq['phone']) ?> &bull; <?= e($enq['email']) ?></div>
            </td>
            <td class="px-5 py-3.5 text-neutral-200"><?= e($enq['product_name'] ?: 'General Enquiry') ?></td>
            <td class="px-5 py-3.5 text-neutral-400">
              Email: <?= $enq['email_notified'] ? 'Sent' : '—' ?> | WA API: <?= $enq['whatsapp_notified'] ? 'Sent' : '—' ?>
            </td>
            <td class="px-5 py-3.5 uppercase font-semibold text-emerald-400"><?= e($enq['status']) ?></td>
            <td class="px-5 py-3.5 text-neutral-500"><?= e($enq['created_at']) ?></td>
          </tr>
        <?php endforeach; endif; ?>
      </tbody>
    </table>
  </div>
</div>

<?php render_admin_footer(); ?>
