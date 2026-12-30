<?php
declare(strict_types=1);

require_once __DIR__ . '/_auth.php';
require_once __DIR__ . '/_layout.php';

$admin = require_admin();
$pdo = bc_pdo();

$action = (string)($_GET['action'] ?? 'list');
$editId = (string)($_GET['id'] ?? '');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    $postAction = (string)($_POST['post_action'] ?? 'save');

    if ($postAction === 'delete' && !empty($_POST['id'])) {
        $stmt = $pdo->prepare("DELETE FROM products WHERE id = :id");
        $stmt->execute([':id' => (string)$_POST['id']]);
        flash_set('success', 'Product removed.');
        header('Location: /php-admin/products.php');
        exit;
    }

    if ($postAction === 'save') {
        $id = trim((string)($_POST['id'] ?? ''));
        $isNew = ($id === '');
        if ($isNew) {
            $id = sprintf('prod-%s', bin2hex(random_bytes(8)));
        }
        $name = trim((string)($_POST['name'] ?? ''));
        $slug = trim((string)($_POST['slug'] ?? ''));
        if ($slug === '' && $name !== '') {
            $slug = strtolower(trim((string)preg_replace('/[^a-zA-Z0-9]+/', '-', $name), '-'));
        }
        $catId = trim((string)($_POST['category_id'] ?? '')) ?: null;

        $primaryImageUrl = trim((string)($_POST['primary_image_url'] ?? ''));
        if (!empty($_FILES['primary_image_file']['name'])) {
            $uploaded = bc_handle_upload($_FILES['primary_image_file'], 'products', ['jpg', 'jpeg', 'png', 'webp', 'svg']);
            if ($uploaded) $primaryImageUrl = $uploaded;
        }

        $brochureUrl = trim((string)($_POST['brochure_url'] ?? ''));
        if (!empty($_FILES['brochure_file']['name'])) {
            $uploadedPdf = bc_handle_upload($_FILES['brochure_file'], 'brochures', ['pdf']);
            if ($uploadedPdf) $brochureUrl = $uploadedPdf;
        }

        $featuresRaw = trim((string)($_POST['features_lines'] ?? ''));
        $featuresArr = array_values(array_filter(array_map('trim', preg_split('/\r\n|\r|\n/', $featuresRaw) ?: [])));

        $specsRaw = trim((string)($_POST['specifications_json'] ?? '[]'));
        $specsDecoded = json_decode($specsRaw, true);
        if (!is_array($specsDecoded)) $specsDecoded = [];

        $params = [
            ':id' => $id,
            ':slug' => $slug,
            ':category_id' => $catId,
            ':name' => $name,
            ':tagline' => trim((string)($_POST['tagline'] ?? '')),
            ':summary' => trim((string)($_POST['summary'] ?? '')),
            ':description' => trim((string)($_POST['description'] ?? '')),
            ':badge' => trim((string)($_POST['badge'] ?? '')),
            ':badge_color' => trim((string)($_POST['badge_color'] ?? 'border-amber-300 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60')),
            ':speed' => trim((string)($_POST['speed'] ?? '')),
            ':range_km' => trim((string)($_POST['range_km'] ?? '')),
            ':flight_time' => trim((string)($_POST['flight_time'] ?? '')),
            ':payload' => trim((string)($_POST['payload'] ?? '')),
            ':status' => in_array($_POST['status'] ?? 'published', ['draft', 'published', 'archived'], true) ? $_POST['status'] : 'published',
            ':is_featured' => isset($_POST['is_featured']) ? 1 : 0,
            ':sort_order' => (int)($_POST['sort_order'] ?? 0),
            ':features_json' => json_encode($featuresArr, JSON_UNESCAPED_UNICODE),
            ':specifications_json' => json_encode($specsDecoded, JSON_UNESCAPED_UNICODE),
            ':brochure_url' => $brochureUrl !== '' ? $brochureUrl : null,
            ':primary_image_url' => $primaryImageUrl,
        ];

        if ($isNew) {
            $sql = "INSERT INTO products
                (id, slug, category_id, name, tagline, summary, description, badge, badge_color, speed, range_km, flight_time, payload, status, is_featured, sort_order, features_json, specifications_json, brochure_url, primary_image_url)
                VALUES
                (:id, :slug, :category_id, :name, :tagline, :summary, :description, :badge, :badge_color, :speed, :range_km, :flight_time, :payload, :status, :is_featured, :sort_order, :features_json, :specifications_json, :brochure_url, :primary_image_url)";
        } else {
            $sql = "UPDATE products SET
                slug = :slug, category_id = :category_id, name = :name, tagline = :tagline,
                summary = :summary, description = :description, badge = :badge, badge_color = :badge_color,
                speed = :speed, range_km = :range_km, flight_time = :flight_time, payload = :payload,
                status = :status, is_featured = :is_featured, sort_order = :sort_order,
                features_json = :features_json, specifications_json = :specifications_json,
                brochure_url = :brochure_url, primary_image_url = :primary_image_url
                WHERE id = :id";
        }

        $pdo->prepare($sql)->execute($params);
        flash_set('success', $isNew ? 'Product added to MySQL database.' : 'Product updated successfully.');
        header('Location: /php-admin/products.php');
        exit;
    }
}

$categories = $pdo->query("SELECT id, name FROM categories ORDER BY sort_order ASC")->fetchAll();
$editItem = null;
if ($action === 'edit' && $editId !== '') {
    $stmt = $pdo->prepare("SELECT * FROM products WHERE id = :id LIMIT 1");
    $stmt->execute([':id' => $editId]);
    $editItem = $stmt->fetch();
}

render_admin_header('products', 'Products Manager', $admin);

if ($action === 'new' || ($action === 'edit' && $editItem)):
    $featuresText = $editItem ? implode("\n", bc_decode_json($editItem['features_json'] ?? '[]')) : '';
    $specsJson = $editItem ? ($editItem['specifications_json'] ?? '[]') : '[]';
?>
  <div class="flex items-center justify-between mb-6">
    <div>
      <a href="/php-admin/products.php" class="text-xs text-[#FEC44F] hover:underline">&larr; Back to Products List</a>
      <h1 class="text-2xl font-bold text-white mt-1"><?= $editItem ? 'Edit Drone Platform: ' . e($editItem['name']) : 'Add New Drone Platform' ?></h1>
    </div>
  </div>

  <form method="POST" enctype="multipart/form-data" class="space-y-6 rounded-3xl bg-[#0d0d0d] border border-neutral-800 p-6 sm:p-8">
    <?= csrf_field() ?>
    <input type="hidden" name="post_action" value="save" />
    <input type="hidden" name="id" value="<?= e($editItem['id'] ?? '') ?>" />

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Platform Name *</label>
        <input type="text" name="name" required value="<?= e($editItem['name'] ?? '') ?>" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">URL Slug *</label>
        <input type="text" name="slug" required value="<?= e($editItem['slug'] ?? '') ?>" placeholder="pramaan-10" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Category</label>
        <select name="category_id" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white">
          <option value="">-- Select Category --</option>
          <?php foreach ($categories as $cat): ?>
            <option value="<?= e($cat['id']) ?>" <?= ($editItem['category_id'] ?? '') === $cat['id'] ? 'selected' : '' ?>>
              <?= e($cat['name']) ?>
            </option>
          <?php endforeach; ?>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Tagline</label>
        <input type="text" name="tagline" value="<?= e($editItem['tagline'] ?? '') ?>" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Badge Label</label>
        <input type="text" name="badge" value="<?= e($editItem['badge'] ?? '') ?>" placeholder="FLAGSHIP HEAVY-LIFT" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Speed</label>
        <input type="text" name="speed" value="<?= e($editItem['speed'] ?? '') ?>" placeholder="160 km/h" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Range</label>
        <input type="text" name="range_km" value="<?= e($editItem['range_km'] ?? '') ?>" placeholder="15 km" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Flight Time</label>
        <input type="text" name="flight_time" value="<?= e($editItem['flight_time'] ?? '') ?>" placeholder="45 mins" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Payload</label>
        <input type="text" name="payload" value="<?= e($editItem['payload'] ?? '') ?>" placeholder="10.0 kg" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="p-4 rounded-2xl bg-black border border-neutral-800 space-y-2">
        <label class="block text-xs font-semibold text-[#FEC44F]">Primary Image Path or Upload</label>
        <input type="text" name="primary_image_url" value="<?= e($editItem['primary_image_url'] ?? '/assets/pramaan-10.png') ?>" class="w-full px-3 py-2 rounded-lg bg-[#0d0d0d] border border-neutral-800 text-xs text-white" />
        <input type="file" name="primary_image_file" accept=".jpg,.jpeg,.png,.webp,.svg" class="text-xs text-neutral-400" />
      </div>
      <div class="p-4 rounded-2xl bg-black border border-neutral-800 space-y-2">
        <label class="block text-xs font-semibold text-[#FEC44F]">Brochure PDF Path or Upload</label>
        <input type="text" name="brochure_url" value="<?= e($editItem['brochure_url'] ?? '') ?>" placeholder="/uploads/brochures/..." class="w-full px-3 py-2 rounded-lg bg-[#0d0d0d] border border-neutral-800 text-xs text-white" />
        <input type="file" name="brochure_file" accept=".pdf" class="text-xs text-neutral-400" />
      </div>
    </div>

    <div>
      <label class="block text-xs text-neutral-400 mb-1.5">Short Summary</label>
      <textarea name="summary" rows="2" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white"><?= e($editItem['summary'] ?? '') ?></textarea>
    </div>

    <div>
      <label class="block text-xs text-neutral-400 mb-1.5">Full Overview Description</label>
      <textarea name="description" rows="4" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white"><?= e($editItem['description'] ?? '') ?></textarea>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Key Features (One per line)</label>
        <textarea name="features_lines" rows="5" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-xs text-white"><?= e($featuresText) ?></textarea>
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Specifications JSON Array</label>
        <textarea name="specifications_json" rows="5" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 font-mono text-xs text-neutral-200"><?= e($specsJson) ?></textarea>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Publish Status</label>
        <select name="status" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white">
          <option value="published" <?= ($editItem['status'] ?? 'published') === 'published' ? 'selected' : '' ?>>Published</option>
          <option value="draft" <?= ($editItem['status'] ?? '') === 'draft' ? 'selected' : '' ?>>Draft</option>
          <option value="archived" <?= ($editItem['status'] ?? '') === 'archived' ? 'selected' : '' ?>>Archived</option>
        </select>
      </div>
      <div>
        <label class="block text-xs text-neutral-400 mb-1.5">Sort Order</label>
        <input type="number" name="sort_order" value="<?= (int)($editItem['sort_order'] ?? 0) ?>" class="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-sm text-white" />
      </div>
      <label class="flex items-center gap-2.5 text-sm text-white pt-5 cursor-pointer">
        <input type="checkbox" name="is_featured" value="1" <?= !empty($editItem['is_featured']) ? 'checked' : '' ?> class="accent-[#FEC44F] w-4 h-4" />
        <span>Featured Flagship</span>
      </label>
    </div>

    <div class="pt-3 flex gap-3">
      <button type="submit" class="btn-primary px-6 py-3 rounded-xl bg-[#FEC44F] text-black text-xs hover:bg-[#fed060] cursor-pointer">Save Product</button>
      <a href="/php-admin/products.php" class="btn-primary px-5 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs">Cancel</a>
    </div>
  </form>

<?php else:
    $rows = $pdo->query("SELECT p.*, c.name AS cat_name FROM products p LEFT JOIN categories c ON p.category_id = c.id ORDER BY p.sort_order ASC, p.created_at DESC")->fetchAll();
?>
  <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
    <div>
      <h1 class="text-2xl font-bold text-white">Drone Products Catalogue</h1>
      <p class="text-sm text-neutral-400">List, edit, upload images/PDFs, or add new drone platforms.</p>
    </div>
    <a href="/php-admin/products.php?action=new" class="btn-primary px-5 py-2.5 rounded-xl bg-[#FEC44F] text-black text-xs hover:bg-[#fed060]">+ Add Product</a>
  </div>

  <div class="rounded-3xl bg-[#0d0d0d] border border-neutral-800 overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-xs">
        <thead class="bg-black text-neutral-400 uppercase border-b border-neutral-800">
          <tr>
            <th class="px-5 py-3.5">Platform</th>
            <th class="px-5 py-3.5">Category</th>
            <th class="px-5 py-3.5">Telemetry</th>
            <th class="px-5 py-3.5">Status</th>
            <th class="px-5 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-neutral-800/80">
          <?php foreach ($rows as $row): ?>
            <tr class="hover:bg-neutral-900/40">
              <td class="px-5 py-4 flex items-center gap-3">
                <img src="<?= e($row['primary_image_url']) ?>" alt="" class="w-12 h-12 rounded-xl object-contain bg-black border border-neutral-800 p-1" />
                <div>
                  <div class="font-bold text-white text-sm"><?= e($row['name']) ?></div>
                  <div class="text-neutral-400"><?= e($row['slug']) ?></div>
                </div>
              </td>
              <td class="px-5 py-4 text-neutral-300"><?= e($row['cat_name'] ?: 'Uncategorized') ?></td>
              <td class="px-5 py-4 text-neutral-300 font-mono">
                <?= e($row['speed']) ?> &bull; <?= e($row['range_km']) ?> &bull; <?= e($row['payload']) ?>
              </td>
              <td class="px-5 py-4">
                <span class="px-2.5 py-1 rounded-full uppercase font-semibold text-[10px] <?= $row['status'] === 'published' ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800' : 'bg-neutral-900 text-neutral-400 border border-neutral-700' ?>">
                  <?= e($row['status']) ?>
                </span>
              </td>
              <td class="px-5 py-4 text-right space-x-2 whitespace-nowrap">
                <a href="/products/view?slug=<?= urlencode($row['slug']) ?>" target="_blank" class="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-700 text-neutral-200 hover:border-[#FEC44F]">View</a>
                <a href="/php-admin/products.php?action=edit&id=<?= urlencode($row['id']) ?>" class="px-3 py-1.5 rounded-lg bg-[#FEC44F] text-black font-semibold">Edit</a>
                <form method="POST" class="inline" onsubmit="return confirm('Delete this product permanently?');">
                  <?= csrf_field() ?>
                  <input type="hidden" name="post_action" value="delete" />
                  <input type="hidden" name="id" value="<?= e($row['id']) ?>" />
                  <button type="submit" class="px-3 py-1.5 rounded-lg bg-red-950/60 border border-red-800 text-red-200 cursor-pointer">Delete</button>
                </form>
              </td>
            </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    </div>
  </div>
<?php endif; ?>

<?php render_admin_footer(); ?>
