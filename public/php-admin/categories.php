<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth.php';
require_once __DIR__ . '/_layout.php';

$admin = require_admin();
$pdo = bc_pdo();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    $postAction = (string)($_POST['post_action'] ?? '');

    if ($postAction === 'save') {
        $id = trim((string)($_POST['id'] ?? ''));
        $name = trim((string)($_POST['name'] ?? ''));
        $slug = trim((string)($_POST['slug'] ?? ''));
        if ($slug === '' && $name !== '') {
            $slug = strtolower(trim((string)preg_replace('/[^a-zA-Z0-9]+/', '-', $name), '-'));
        }
        $desc = trim((string)($_POST['description'] ?? ''));
        $sortOrder = (int)($_POST['sort_order'] ?? 0);

        if ($id === '') {
            $id = sprintf('cat-%s', bin2hex(random_bytes(8)));
            $pdo->prepare("INSERT INTO categories (id, slug, name, description, sort_order) VALUES (:id, :slug, :name, :desc, :sort)")
                ->execute([':id' => $id, ':slug' => $slug, ':name' => $name, ':desc' => $desc, ':sort' => $sortOrder]);
            flash_set('success', 'Category created.');
        } else {
            $pdo->prepare("UPDATE categories SET slug = :slug, name = :name, description = :desc, sort_order = :sort WHERE id = :id")
                ->execute([':id' => $id, ':slug' => $slug, ':name' => $name, ':desc' => $desc, ':sort' => $sortOrder]);
            flash_set('success', 'Category updated.');
        }
    } elseif ($postAction === 'delete' && !empty($_POST['id'])) {
        $pdo->prepare("DELETE FROM categories WHERE id = :id")->execute([':id' => (string)$_POST['id']]);
        flash_set('success', 'Category deleted.');
    }
    header('Location: /php-admin/categories.php');
    exit;
}

$categories = $pdo->query("SELECT * FROM categories ORDER BY sort_order ASC")->fetchAll();
render_admin_header('categories', 'Categories', $admin);
?>

<div class="mb-6">
  <h1 class="text-2xl font-bold text-white">Drone Categories</h1>
  <p class="text-sm text-neutral-400">Organize catalogue tabs and fleet classifications.</p>
</div>

<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
  <div class="rounded-3xl bg-[#0d0d0d] border border-neutral-800 p-6">
    <h2 class="text-lg font-bold text-white mb-4">Add New Category</h2>
    <form method="POST" class="space-y-4">
      <?= csrf_field() ?>
      <input type="hidden" name="post_action" value="save" />
      <input type="hidden" name="id" value="" />
      <div>
        <label class="block text-xs text-neutral-400 mb-1">Category Name *</label>
        <input type="text" name="name" required class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1">Slug</label>
        <input type="text" name="slug" placeholder="tactical-fpv" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1">Description</label>
        <textarea name="description" rows="2" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white"></textarea>
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1">Sort Order</label>
        <input type="number" name="sort_order" value="0" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <button type="submit" class="btn-primary w-full py-3 rounded-xl bg-[#FEC44F] text-black text-xs cursor-pointer">Save Category</button>
    </form>
  </div>

  <div class="lg:col-span-2 space-y-4">
    <?php foreach ($categories as $cat): ?>
      <form method="POST" class="rounded-2xl bg-[#0d0d0d] border border-neutral-800 p-5 space-y-3">
        <?= csrf_field() ?>
        <input type="hidden" name="id" value="<?= e($cat['id']) ?>" />
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input type="text" name="name" value="<?= e($cat['name']) ?>" required class="px-3 py-2 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
          <input type="text" name="slug" value="<?= e($cat['slug']) ?>" required class="px-3 py-2 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
          <input type="number" name="sort_order" value="<?= (int)$cat['sort_order'] ?>" class="px-3 py-2 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
        </div>
        <textarea name="description" rows="2" class="w-full px-3 py-2 rounded-xl bg-black border border-neutral-800 text-xs text-neutral-200"><?= e($cat['description']) ?></textarea>
        <div class="flex gap-2">
          <button type="submit" name="post_action" value="save" class="btn-primary px-4 py-2 rounded-lg bg-[#FEC44F] text-black text-[11px] cursor-pointer">Update</button>
          <button type="submit" name="post_action" value="delete" onclick="return confirm('Delete category?');" class="btn-primary px-4 py-2 rounded-lg bg-red-950/60 border border-red-800 text-red-200 text-[11px] cursor-pointer">Delete</button>
        </div>
      </form>
    <?php endforeach; ?>
  </div>
</div>

<?php render_admin_footer(); ?>
