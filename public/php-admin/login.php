<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth.php';

if (current_admin()) {
    header('Location: /php-admin/index.php');
    exit;
}

$error = isset($_GET['timeout']) ? 'Your admin session timed out. Please sign in again.' : '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    $email = trim((string)($_POST['email'] ?? ''));
    $password = (string)($_POST['password'] ?? '');

    // Basic session login throttle
    $_SESSION['login_attempts'] = (int)($_SESSION['login_attempts'] ?? 0);
    if (!empty($_SESSION['lock_until']) && time() < (int)$_SESSION['lock_until']) {
        $wait = (int)$_SESSION['lock_until'] - time();
        $error = "Too many failed attempts. Please wait {$wait} seconds.";
    } elseif ($email === '' || $password === '') {
        $error = 'Please enter both email and password.';
    } else {
        try {
            $pdo = bc_pdo();
            $stmt = $pdo->prepare("SELECT id, email, password_hash, full_name, role FROM admin_users WHERE email = :email LIMIT 1");
            $stmt->execute([':email' => $email]);
            $user = $stmt->fetch();

            if ($user && password_verify($password, (string)$user['password_hash'])) {
                session_regenerate_id(true);
                $_SESSION['login_attempts'] = 0;
                unset($_SESSION['lock_until']);
                $_SESSION['bc_admin_user'] = [
                    'id' => (int)$user['id'],
                    'email' => $user['email'],
                    'full_name' => $user['full_name'],
                    'role' => $user['role'],
                ];
                $_SESSION['last_activity'] = time();
                header('Location: /php-admin/index.php');
                exit;
            } else {
                $_SESSION['login_attempts']++;
                if ($_SESSION['login_attempts'] >= 5) {
                    $_SESSION['lock_until'] = time() + 60;
                    $_SESSION['login_attempts'] = 0;
                }
                $error = 'Invalid administrator email or password.';
            }
        } catch (Throwable $ex) {
            $error = 'Database connection error. Verify /api/config.local.php and MySQL schema.';
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bamboo Copter // Secured PHP Admin Login</title>
  <link rel="icon" href="/assets/favicon.png" type="image/png" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { font-family: 'Inter', sans-serif; background: #000; color: #f5f5f5; }
    h1, h2, .font-heading { font-family: 'Plus Jakarta Sans', sans-serif; letter-spacing: -0.02em; }
  </style>
</head>
<body class="min-h-screen flex items-center justify-center p-4 bg-black">
  <div class="w-full max-w-md rounded-3xl bg-[#0d0d0d] border border-neutral-800 p-8 shadow-2xl">
    <div class="flex flex-col items-center text-center mb-7">
      <div class="bg-black px-4 py-2 rounded-2xl border border-neutral-800 mb-4">
        <img src="/assets/bamboo-logo.png" alt="Bamboo Copter" class="h-10 w-auto object-contain" />
      </div>
      <span class="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FEC44F]">
        MYSQL SECURED OPS CONSOLE
      </span>
      <h1 class="text-2xl font-bold text-white mt-1">Administrator Login</h1>
      <p class="text-xs text-neutral-400 mt-1">Sign in to manage fleet platforms, CMS &amp; quotation notifications.</p>
    </div>

    <?php if ($error !== ''): ?>
      <div class="mb-5 p-3.5 rounded-xl bg-red-950/60 border border-red-800 text-xs text-red-200">
        <?= e($error) ?>
      </div>
    <?php endif; ?>

    <form method="POST" action="" class="space-y-4">
      <?= csrf_field() ?>
      <div>
        <label class="block text-xs font-medium text-neutral-300 mb-1.5">Admin Email</label>
        <input
          type="email"
          name="email"
          required
          autocomplete="username"
          placeholder="admin@bamboocopter.in"
          class="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-sm text-white focus:outline-none focus:border-[#FEC44F]"
        />
      </div>
      <div>
        <label class="block text-xs font-medium text-neutral-300 mb-1.5">Password</label>
        <input
          type="password"
          name="password"
          required
          autocomplete="current-password"
          placeholder="Enter administrator password"
          class="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-sm text-white focus:outline-none focus:border-[#FEC44F]"
        />
      </div>
      <button
        type="submit"
        class="w-full py-3.5 rounded-xl bg-[#FEC44F] hover:bg-[#fed060] text-black text-xs font-semibold uppercase tracking-[0.04em] transition-colors cursor-pointer"
      >
        Sign In to Admin Panel
      </button>
    </form>

    <div class="mt-6 pt-5 border-t border-neutral-800 text-center">
      <a href="/" class="text-xs text-neutral-400 hover:text-[#FEC44F]">&larr; Return to Public Website</a>
    </div>
  </div>
</body>
</html>
