<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth.php';
require_once __DIR__ . '/_layout.php';

$admin = require_admin();
$pdo = bc_pdo();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    $action = (string)($_POST['post_action'] ?? '');

    if ($action === 'save_settings') {
        $stmt = $pdo->prepare("
            UPDATE quotation_settings SET
              whatsapp_enabled = :wa_en,
              whatsapp_number = :wa_num,
              whatsapp_api_url = :wa_url,
              whatsapp_api_token = :wa_tok,
              whatsapp_greeting = :wa_greet,
              email_enabled = :em_en,
              admin_email = :em_admin,
              from_email = :em_from,
              email_subject_prefix = :em_subj,
              smtp_host = :smtp_h,
              smtp_port = :smtp_p,
              smtp_user = :smtp_u,
              smtp_pass = :smtp_pw
            WHERE id = 1
        ");
        $stmt->execute([
            ':wa_en' => isset($_POST['whatsapp_enabled']) ? 1 : 0,
            ':wa_num' => preg_replace('/[^0-9]/', '', (string)($_POST['whatsapp_number'] ?? '919909012345')) ?: '919909012345',
            ':wa_url' => trim((string)($_POST['whatsapp_api_url'] ?? '')),
            ':wa_tok' => trim((string)($_POST['whatsapp_api_token'] ?? '')),
            ':wa_greet' => trim((string)($_POST['whatsapp_greeting'] ?? '*BAMBOO COPTER - BASIC QUOTATION REQUEST*')),
            ':em_en' => isset($_POST['email_enabled']) ? 1 : 0,
            ':em_admin' => trim((string)($_POST['admin_email'] ?? 'info@bamboocopter.in')),
            ':em_from' => trim((string)($_POST['from_email'] ?? 'noreply@bamboocopter.in')),
            ':em_subj' => trim((string)($_POST['email_subject_prefix'] ?? 'Bamboo Copter Quotation')),
            ':smtp_h' => trim((string)($_POST['smtp_host'] ?? '')),
            ':smtp_p' => (int)($_POST['smtp_port'] ?? 587),
            ':smtp_u' => trim((string)($_POST['smtp_user'] ?? '')),
            ':smtp_pw' => trim((string)($_POST['smtp_pass'] ?? '')),
        ]);
        flash_set('success', 'Quotation & Notification settings updated in MySQL.');
    } elseif ($action === 'save_faq') {
        $faqId = (int)($_POST['faq_id'] ?? 0);
        $q = trim((string)($_POST['question'] ?? ''));
        $a = trim((string)($_POST['answer'] ?? ''));
        $sort = (int)($_POST['sort_order'] ?? 0);
        $active = isset($_POST['is_active']) ? 1 : 0;

        if ($q !== '' && $a !== '') {
            if ($faqId > 0) {
                $pdo->prepare("UPDATE quotation_faqs SET question = :q, answer = :a, sort_order = :s, is_active = :act WHERE id = :id")
                    ->execute([':q' => $q, ':a' => $a, ':s' => $sort, ':act' => $active, ':id' => $faqId]);
                flash_set('success', 'Quotation FAQ updated.');
            } else {
                $pdo->prepare("INSERT INTO quotation_faqs (question, answer, sort_order, is_active) VALUES (:q, :a, :s, :act)")
                    ->execute([':q' => $q, ':a' => $a, ':s' => $sort, ':act' => $active]);
                flash_set('success', 'Quotation FAQ added to /contact page.');
            }
        }
    } elseif ($action === 'delete_faq' && !empty($_POST['faq_id'])) {
        $pdo->prepare("DELETE FROM quotation_faqs WHERE id = :id")->execute([':id' => (int)$_POST['faq_id']]);
        flash_set('success', 'Quotation FAQ deleted.');
    }

    header('Location: /php-admin/quotations.php');
    exit;
}

$cfg = $pdo->query("SELECT * FROM quotation_settings WHERE id = 1 LIMIT 1")->fetch() ?: [];
$faqs = $pdo->query("SELECT * FROM quotation_faqs ORDER BY sort_order ASC, id ASC")->fetchAll();

render_admin_header('quotations', 'Quotation Settings & FAQs', $admin);
?>

<div class="mb-6">
  <span class="text-xs font-semibold uppercase tracking-widest text-[#FEC44F]">QUOTATION DISPATCH &amp; KNOWLEDGE BASE</span>
  <h1 class="text-2xl font-bold text-white mt-1">Quotation Settings &amp; Basic Quotation FAQs</h1>
  <p class="text-sm text-neutral-400">Configure instant WhatsApp &amp; Email notifications when queries are submitted, and manage the FAQ accordion shown on the Basic Quotation page.</p>
</div>

<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
  <!-- LEFT: Notification Settings -->
  <div class="lg:col-span-6 rounded-3xl bg-[#0d0d0d] border border-neutral-800 p-6">
    <h2 class="text-lg font-bold text-white mb-4">WhatsApp &amp; Email Notification Settings</h2>
    <form method="POST" class="space-y-4">
      <?= csrf_field() ?>
      <input type="hidden" name="post_action" value="save_settings" />

      <div class="p-4 rounded-2xl bg-black border border-neutral-800 space-y-3">
        <label class="flex items-center gap-2.5 text-sm font-semibold text-[#FEC44F] cursor-pointer">
          <input type="checkbox" name="whatsapp_enabled" value="1" <?= !empty($cfg['whatsapp_enabled']) ? 'checked' : '' ?> class="accent-[#FEC44F] w-4 h-4" />
          <span>Enable WhatsApp Quotation Dispatch</span>
        </label>
        <div>
          <label class="block text-xs text-neutral-400 mb-1">Business WhatsApp Number (with country code, e.g. 919909012345)</label>
          <input type="text" name="whatsapp_number" value="<?= e($cfg['whatsapp_number'] ?? '919909012345') ?>" class="w-full px-3.5 py-2 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-sm text-white" />
        </div>
        <div>
          <label class="block text-xs text-neutral-400 mb-1">WhatsApp Message Header</label>
          <input type="text" name="whatsapp_greeting" value="<?= e($cfg['whatsapp_greeting'] ?? '*BAMBOO COPTER - BASIC QUOTATION REQUEST*') ?>" class="w-full px-3.5 py-2 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-sm text-white" />
        </div>
        <div>
          <label class="block text-xs text-neutral-400 mb-1">Optional WhatsApp Cloud API / Webhook URL</label>
          <input type="text" name="whatsapp_api_url" value="<?= e($cfg['whatsapp_api_url'] ?? '') ?>" placeholder="https://graph.facebook.com/v18.0/PHONE_ID/messages" class="w-full px-3.5 py-2 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-xs text-white" />
        </div>
        <div>
          <label class="block text-xs text-neutral-400 mb-1">Optional WhatsApp Bearer Token</label>
          <input type="password" name="whatsapp_api_token" value="<?= e($cfg['whatsapp_api_token'] ?? '') ?>" placeholder="Leave blank if using click-to-WhatsApp only" class="w-full px-3.5 py-2 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-xs text-white" />
        </div>
      </div>

      <div class="p-4 rounded-2xl bg-black border border-neutral-800 space-y-3">
        <label class="flex items-center gap-2.5 text-sm font-semibold text-[#FEC44F] cursor-pointer">
          <input type="checkbox" name="email_enabled" value="1" <?= !empty($cfg['email_enabled']) ? 'checked' : '' ?> class="accent-[#FEC44F] w-4 h-4" />
          <span>Enable Server-Side Email Notifications</span>
        </label>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs text-neutral-400 mb-1">Admin Receiver Email *</label>
            <input type="email" name="admin_email" value="<?= e($cfg['admin_email'] ?? 'info@bamboocopter.in') ?>" class="w-full px-3.5 py-2 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-sm text-white" />
          </div>
          <div>
            <label class="block text-xs text-neutral-400 mb-1">From Email Address</label>
            <input type="email" name="from_email" value="<?= e($cfg['from_email'] ?? 'noreply@bamboocopter.in') ?>" class="w-full px-3.5 py-2 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-sm text-white" />
          </div>
        </div>
        <div>
          <label class="block text-xs text-neutral-400 mb-1">Email Subject Prefix</label>
          <input type="text" name="email_subject_prefix" value="<?= e($cfg['email_subject_prefix'] ?? 'Bamboo Copter Quotation') ?>" class="w-full px-3.5 py-2 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-sm text-white" />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-neutral-800">
          <div>
            <label class="block text-xs text-neutral-400 mb-1">SMTP Host (Optional)</label>
            <input type="text" name="smtp_host" value="<?= e($cfg['smtp_host'] ?? '') ?>" placeholder="mail.bamboocopter.in" class="w-full px-3 py-2 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-xs text-white" />
          </div>
          <div>
            <label class="block text-xs text-neutral-400 mb-1">SMTP Port</label>
            <input type="number" name="smtp_port" value="<?= (int)($cfg['smtp_port'] ?? 587) ?>" class="w-full px-3 py-2 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-xs text-white" />
          </div>
          <div>
            <label class="block text-xs text-neutral-400 mb-1">SMTP Username</label>
            <input type="text" name="smtp_user" value="<?= e($cfg['smtp_user'] ?? '') ?>" class="w-full px-3 py-2 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-xs text-white" />
          </div>
        </div>
        <div>
          <label class="block text-xs text-neutral-400 mb-1">SMTP Password (Optional)</label>
          <input type="password" name="smtp_pass" value="<?= e($cfg['smtp_pass'] ?? '') ?>" placeholder="Uses PHP mail() automatically if left blank" class="w-full px-3 py-2 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-xs text-white" />
        </div>
      </div>

      <button type="submit" class="btn-primary w-full py-3.5 rounded-xl bg-[#FEC44F] text-black text-xs hover:bg-[#fed060] cursor-pointer">
        Save Quotation Notification Settings
      </button>
    </form>
  </div>

  <!-- RIGHT: Basic Quotations Page FAQ Manager -->
  <div class="lg:col-span-6 space-y-6">
    <div class="rounded-3xl bg-[#0d0d0d] border border-neutral-800 p-6">
      <h2 class="text-lg font-bold text-white mb-1">Add Quotation Page FAQ</h2>
      <p class="text-xs text-neutral-400 mb-4">Questions added here appear live under the Request Basic Quotation form.</p>
      <form method="POST" class="space-y-3">
        <?= csrf_field() ?>
        <input type="hidden" name="post_action" value="save_faq" />
        <input type="hidden" name="faq_id" value="0" />
        <div>
          <label class="block text-xs text-neutral-400 mb-1">Question *</label>
          <input type="text" name="question" required placeholder="Enter client-provided FAQ question..." class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
        </div>
        <div>
          <label class="block text-xs text-neutral-400 mb-1">Answer *</label>
          <textarea name="answer" rows="3" required placeholder="Enter clear response..." class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white"></textarea>
        </div>
        <div class="flex items-center justify-between gap-4">
          <div class="w-28">
            <label class="block text-xs text-neutral-400 mb-1">Order</label>
            <input type="number" name="sort_order" value="<?= count($faqs) + 1 ?>" class="w-full px-3 py-2 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
          </div>
          <label class="flex items-center gap-2 text-xs text-white pt-4 cursor-pointer">
            <input type="checkbox" name="is_active" value="1" checked class="accent-[#FEC44F]" />
            <span>Active on Quotations Page</span>
          </label>
        </div>
        <button type="submit" class="btn-primary w-full py-3 rounded-xl bg-[#FEC44F] text-black text-xs cursor-pointer">+ Add Quotation FAQ</button>
      </form>
    </div>

    <div class="space-y-3">
      <?php if (empty($faqs)): ?>
        <div class="p-6 rounded-2xl bg-[#0d0d0d] border border-dashed border-neutral-800 text-center text-xs text-neutral-500">
          No Quotation FAQs added yet. Use the form above once client questions are provided.
        </div>
      <?php else: foreach ($faqs as $faq): ?>
        <form method="POST" class="p-5 rounded-2xl bg-[#0d0d0d] border border-neutral-800 space-y-3">
          <?= csrf_field() ?>
          <input type="hidden" name="faq_id" value="<?= (int)$faq['id'] ?>" />
          <input type="text" name="question" value="<?= e($faq['question']) ?>" required class="w-full px-3 py-2 rounded-xl bg-black border border-neutral-800 text-sm font-semibold text-white" />
          <textarea name="answer" rows="2" required class="w-full px-3 py-2 rounded-xl bg-black border border-neutral-800 text-xs text-neutral-200"><?= e($faq['answer']) ?></textarea>
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <input type="number" name="sort_order" value="<?= (int)$faq['sort_order'] ?>" class="w-20 px-2.5 py-1.5 rounded-lg bg-black border border-neutral-800 text-xs text-white" />
              <label class="flex items-center gap-1.5 text-xs text-neutral-300 cursor-pointer">
                <input type="checkbox" name="is_active" value="1" <?= !empty($faq['is_active']) ? 'checked' : '' ?> class="accent-[#FEC44F]" />
                <span>Active</span>
              </label>
            </div>
            <div class="flex gap-2">
              <button type="submit" name="post_action" value="save_faq" class="btn-primary px-3.5 py-1.5 rounded-lg bg-[#FEC44F] text-black text-[11px] cursor-pointer">Save</button>
              <button type="submit" name="post_action" value="delete_faq" onclick="return confirm('Delete this FAQ?');" class="btn-primary px-3.5 py-1.5 rounded-lg bg-red-950/60 border border-red-800 text-red-200 text-[11px] cursor-pointer">Delete</button>
            </div>
          </div>
        </form>
      <?php endforeach; endif; ?>
    </div>
  </div>
</div>

<?php render_admin_footer(); ?>
