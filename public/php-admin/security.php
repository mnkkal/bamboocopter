<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth.php';
require_once __DIR__ . '/_layout.php';

$admin = require_admin();
$pdo = bc_pdo();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    $currentPw = (string)($_POST['current_password'] ?? '');
    $newPw = (string)($_POST['new_password'] ?? '');
    $confirmPw = (string)($_POST['confirm_password'] ?? '');

    if (strlen($newPw) < 8) {
        flash_set('error', 'New password must be at least 8 characters long.');
    } elseif ($newPw !== $confirmPw) {
        flash_set('error', 'New password and confirmation do not match.');
    } else {
        $stmt = $pdo->prepare("SELECT password_hash FROM admin_users WHERE id = :id LIMIT 1");
        $stmt->execute([':id' => $admin['id']]);
        $row = $stmt->fetch();

        if (!$row || !password_verify($currentPw, (string)$row['password_hash'])) {
            flash_set('error', 'Current password verification failed.');
        } else {
            $nextHash = password_hash($newPw, PASSWORD_BCRYPT);
            $pdo->prepare("UPDATE admin_users SET password_hash = :h WHERE id = :id")
                ->execute([':h' => $nextHash, ':id' => $admin['id']]);
            flash_set('success', 'Administrator password updated securely.');
        }
    }
    header('Location: /php-admin/security.php');
    exit;
}

render_admin_header('security', 'Security Settings', $admin);
?>

<div class="max-w-xl">
  <h1 class="text-2xl font-bold text-white mb-1">Admin Account Security</h1>
  <p class="text-sm text-neutral-400 mb-6">Update your administrator password stored as a bcrypt hash in MySQL.</p>

  <div class="rounded-3xl bg-[#0d0d0d] border border-neutral-800 p-6 sm:p-8">
    <form method="POST" class="space-y-4">
      <?= csrf_field() ?>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Signed-In Admin Email</label>
        <input type="text" disabled value="<?= e($admin['email']) ?>" class="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-neutral-800 text-sm text-neutral-400" />
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Current Password *</label>
        <input type="password" name="current_password" required class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">New Password (min 8 chars) *</label>
        <input type="password" name="new_password" required minlength="8" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Confirm New Password *</label>
        <input type="password" name="confirm_password" required minlength="8" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <button type="submit" class="btn-primary w-full py-3.5 rounded-xl bg-[#FEC44F] text-black text-xs hover:bg-[#fed060] cursor-pointer">
        Update Admin Password
      </button>
    </form>
  </div>
</div>

<?php render_admin_footer(); ?>
