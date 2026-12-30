<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth.php';
require_once __DIR__ . '/_layout.php';

$admin = require_admin();
$pdo = bc_pdo();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    $action = (string)($_POST['post_action'] ?? '');
    $id = (int)($_POST['id'] ?? 0);

    if ($action === 'update_status' && $id > 0) {
        $status = (string)($_POST['status'] ?? 'new');
        if (in_array($status, ['new', 'in_review', 'contacted', 'closed'], true)) {
            $pdo->prepare("UPDATE enquiries SET status = :status WHERE id = :id")
                ->execute([':status' => $status, ':id' => $id]);
            flash_set('success', 'Enquiry status updated.');
        }
    } elseif ($action === 'delete' && $id > 0) {
        $pdo->prepare("DELETE FROM enquiries WHERE id = :id")->execute([':id' => $id]);
        flash_set('success', 'Enquiry record deleted.');
    }

    header('Location: /php-admin/enquiries.php');
    exit;
}

$filter = (string)($_GET['status'] ?? 'all');
if (in_array($filter, ['new', 'in_review', 'contacted', 'closed'], true)) {
    $stmt = $pdo->prepare("SELECT * FROM enquiries WHERE status = :st ORDER BY created_at DESC");
    $stmt->execute([':st' => $filter]);
    $rows = $stmt->fetchAll();
} else {
    $rows = $pdo->query("SELECT * FROM enquiries ORDER BY created_at DESC")->fetchAll();
}

render_admin_header('enquiries', 'Customer Enquiries', $admin);
?>

<div class="flex flex-wrap items-center justify-between gap-4 mb-6">
  <div>
    <h1 class="text-2xl font-bold text-white">Customer Enquiries &amp; Quotations</h1>
    <p class="text-sm text-neutral-400">Live queries submitted via Basic Quotation, Configurator &amp; Quick Contact.</p>
  </div>
  <div class="flex flex-wrap gap-2 text-xs">
    <?php foreach (['all' => 'All', 'new' => 'New', 'in_review' => 'In Review', 'contacted' => 'Contacted', 'closed' => 'Closed'] as $key => $label): ?>
      <a href="/php-admin/enquiries.php?status=<?= e($key) ?>" class="px-3.5 py-2 rounded-xl border <?= $filter === $key ? 'bg-[#FEC44F] text-black border-[#FEC44F] font-semibold' : 'bg-[#0d0d0d] border-neutral-800 text-neutral-300' ?>">
        <?= e($label) ?>
      </a>
    <?php endforeach; ?>
  </div>
</div>

<div class="space-y-4">
  <?php if (empty($rows)): ?>
    <div class="p-10 rounded-3xl bg-[#0d0d0d] border border-neutral-800 text-center text-sm text-neutral-400">
      No enquiries found for this filter.
    </div>
  <?php else: foreach ($rows as $row):
    $cleanPhone = preg_replace('/[^0-9]/', '', (string)$row['phone']);
    $waLink = 'https://wa.me/' . $cleanPhone . '?text=' . rawurlencode("Hello {$row['name']}, regarding your Bamboo Copter quotation {$row['reference_no']} for {$row['product_name']}:");
  ?>
    <div class="rounded-3xl bg-[#0d0d0d] border border-neutral-800 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
      <div class="space-y-2 flex-1">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="px-2.5 py-1 rounded-full bg-[#FEC44F]/15 border border-[#FEC44F]/40 text-[#FEC44F] font-mono text-xs font-bold">
            <?= e($row['reference_no']) ?>
          </span>
          <span class="text-xs text-neutral-400"><?= e($row['created_at']) ?></span>
          <?php if ($row['email_notified']): ?>
            <span class="text-[11px] px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800 text-emerald-300">Email Notified</span>
          <?php endif; ?>
          <?php if ($row['whatsapp_notified']): ?>
            <span class="text-[11px] px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800 text-emerald-300">WA API Sent</span>
          <?php endif; ?>
        </div>

        <div class="text-lg font-bold text-white">
          <?= e($row['name']) ?>
          <?php if (!empty($row['organization'])): ?>
            <span class="text-sm font-normal text-neutral-400">&mdash; <?= e($row['organization']) ?></span>
          <?php endif; ?>
        </div>

        <div class="text-xs text-neutral-300 space-x-3">
          <span>Email: <a href="mailto:<?= e($row['email']) ?>" class="text-[#FEC44F] hover:underline"><?= e($row['email']) ?></a></span>
          <span>&bull;</span>
          <span>Phone: <a href="tel:<?= e($row['phone']) ?>" class="text-[#FEC44F] hover:underline"><?= e($row['phone']) ?></a></span>
        </div>

        <div class="text-xs text-neutral-400 pt-1">
          <strong class="text-neutral-200">Platform:</strong> <?= e($row['product_name'] ?: 'N/A') ?>
          <?php if (!empty($row['mission'])): ?> | <strong class="text-neutral-200">Scope/Mission:</strong> <?= e($row['mission']) ?><?php endif; ?>
          <?php if (!empty($row['camera'])): ?> | <strong class="text-neutral-200">Payload:</strong> <?= e($row['camera']) ?><?php endif; ?>
        </div>

        <?php if (!empty($row['message'])): ?>
          <p class="text-xs text-neutral-300 bg-black border border-neutral-800 p-3 rounded-xl mt-2">
            <?= nl2br(e($row['message'])) ?>
          </p>
        <?php endif; ?>
      </div>

      <div class="flex flex-col gap-2.5 shrink-0 lg:w-64">
        <form method="POST" class="flex items-center gap-2">
          <?= csrf_field() ?>
          <input type="hidden" name="post_action" value="update_status" />
          <input type="hidden" name="id" value="<?= (int)$row['id'] ?>" />
          <select name="status" class="flex-1 px-3 py-2 rounded-xl bg-black border border-neutral-800 text-xs text-white">
            <?php foreach (['new' => 'New', 'in_review' => 'In Review', 'contacted' => 'Contacted', 'closed' => 'Closed'] as $sVal => $sLab): ?>
              <option value="<?= e($sVal) ?>" <?= $row['status'] === $sVal ? 'selected' : '' ?>><?= e($sLab) ?></option>
            <?php endforeach; ?>
          </select>
          <button type="submit" class="btn-primary px-3 py-2 rounded-xl bg-[#FEC44F] text-black text-[11px] cursor-pointer">Save</button>
        </form>

        <div class="flex gap-2">
          <?php if ($cleanPhone !== ''): ?>
            <a href="<?= e($waLink) ?>" target="_blank" class="flex-1 text-center py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold">WhatsApp</a>
          <?php endif; ?>
          <a href="mailto:<?= e($row['email']) ?>?subject=<?= urlencode('Bamboo Copter Quotation [' . $row['reference_no'] . ']') ?>" class="flex-1 text-center py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold">Email</a>
          <form method="POST" onsubmit="return confirm('Delete enquiry?');">
            <?= csrf_field() ?>
            <input type="hidden" name="post_action" value="delete" />
            <input type="hidden" name="id" value="<?= (int)$row['id'] ?>" />
            <button type="submit" class="px-3 py-2 rounded-xl bg-red-950/60 border border-red-800 text-red-200 text-xs cursor-pointer">Del</button>
          </form>
        </div>
      </div>
    </div>
  <?php endforeach; endif; ?>
</div>

<?php render_admin_footer(); ?>
