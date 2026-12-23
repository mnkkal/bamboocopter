'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Product, Category, ProductSpecification, ProductVariant } from '@/lib/types';
import { saveProductAction } from '@/app/actions/products';
import { getClientCategories, getClientProductById, getProductHref } from '@/lib/data/products';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Layers,
  Image as ImageIcon,
  ExternalLink,
  Upload,
  FileText,
} from 'lucide-react';

function readProductFileAsDataUrl(file: File, onDone: (dataUrl: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onDone(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

interface ProductFormProps {
  initialProduct?: Product | null;
  categories: Category[];
}

export function ProductForm({ initialProduct, categories: initialCategories }: ProductFormProps) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>(initialCategories);

  useEffect(() => {
    const syncCats = () => setCategories(getClientCategories());
    syncCats();
    window.addEventListener('bc-categories-updated', syncCats);
    return () => window.removeEventListener('bc-categories-updated', syncCats);
  }, []);

  const [formData, setFormData] = useState({
    id: initialProduct?.id || undefined,
    name: initialProduct?.name || '',
    slug: initialProduct?.slug || '',
    category_id: initialProduct?.category_id || (categories[0]?.id ?? ''),
    tagline: initialProduct?.tagline || '',
    summary: initialProduct?.summary || '',
    description: initialProduct?.description || '',
    badge: initialProduct?.badge || '',
    badge_color: initialProduct?.badge_color || '',
    speed: initialProduct?.speed || '100 km/h',
    range: initialProduct?.range || '10 km',
    flight_time: initialProduct?.flight_time || '30 mins',
    payload: initialProduct?.payload || '2.0 kg',
    status: initialProduct?.status || ('published' as const),
    is_featured: initialProduct?.is_featured ?? false,
    sort_order: initialProduct?.sort_order ?? 1,
    primary_image_url: initialProduct?.primary_image_url || '/assets/pramaan-10.png',
    brochure_url: initialProduct?.brochure_url || '',
    overview_title: initialProduct?.overview_title || '',
    overview_image_url: initialProduct?.overview_image_url || '',
    fifth_kpi_label: initialProduct?.fifth_kpi_label || '',
    fifth_kpi_value: initialProduct?.fifth_kpi_value || '',
    variants: (initialProduct?.variants || []) as ProductVariant[],
    features: initialProduct?.features || [
      'High-grade Toray 3K carbon unibody frame',
      'Dual-frequency telemetry link with AES-256 encryption',
    ],
    specifications: initialProduct?.specifications || [
      { label: 'Max Speed', value: '100', unit: 'km/h', category: 'performance' },
      { label: 'Tactical Range', value: '10', unit: 'km', category: 'performance' },
      { label: 'Endurance', value: '30', unit: 'mins', category: 'performance' },
      { label: 'Payload Capacity', value: '2.0', unit: 'kg', category: 'payload' },
    ],
  });

  useEffect(() => {
    if (!initialProduct) return;
    const srcProd = (initialProduct.id ? getClientProductById(initialProduct.id) : null) || initialProduct;
    setFormData({
      id: srcProd.id,
      name: srcProd.name || '',
      slug: srcProd.slug || '',
      category_id: srcProd.category_id || (initialCategories[0]?.id ?? ''),
      tagline: srcProd.tagline || '',
      summary: srcProd.summary || '',
      description: srcProd.description || '',
      badge: srcProd.badge || '',
      badge_color: srcProd.badge_color || '',
      speed: srcProd.speed || '100 km/h',
      range: srcProd.range || '10 km',
      flight_time: srcProd.flight_time || '30 mins',
      payload: srcProd.payload || '2.0 kg',
      status: srcProd.status || ('published' as const),
      is_featured: srcProd.is_featured ?? false,
      sort_order: srcProd.sort_order ?? 1,
      primary_image_url: srcProd.primary_image_url || '/assets/pramaan-10.png',
      brochure_url: srcProd.brochure_url || '',
      overview_title: srcProd.overview_title || '',
      overview_image_url: srcProd.overview_image_url || '',
      fifth_kpi_label: srcProd.fifth_kpi_label || '',
      fifth_kpi_value: srcProd.fifth_kpi_value || '',
      variants: srcProd.variants || [],
      features: srcProd.features || [],
      specifications: srcProd.specifications || [],
    });
  }, [initialProduct, initialCategories]);

  const [newVariant, setNewVariant] = useState<ProductVariant>({
    name: '',
    speed: '',
    range: '',
    payload: '',
    endurance: '',
    description: '',
    image_url: '',
  });

  const [newFeatureText, setNewFeatureText] = useState('');
  const [newSpec, setNewSpec] = useState<ProductSpecification>({
    label: '',
    value: '',
    unit: '',
    category: 'performance',
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]> | undefined>();

  // Auto-generate slug from name if empty
  const handleNameChange = (name: string) => {
    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    setFormData((prev) => ({
      ...prev,
      name,
      slug: prev.id ? prev.slug : slug,
    }));
  };

  const handleAddFeature = () => {
    if (!newFeatureText.trim()) return;
    setFormData((prev) => ({
      ...prev,
      features: [...prev.features, newFeatureText.trim()],
    }));
    setNewFeatureText('');
  };

  const handleRemoveFeature = (idx: number) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== idx),
    }));
  };

  const handleAddSpec = () => {
    if (!newSpec.label.trim() || !newSpec.value.trim()) return;
    setFormData((prev) => ({
      ...prev,
      specifications: [...prev.specifications, { ...newSpec }],
    }));
    setNewSpec({ label: '', value: '', unit: '', category: 'performance' });
  };

  const handleRemoveSpec = (idx: number) => {
    setFormData((prev) => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== idx),
    }));
  };

  const handleAddVariant = () => {
    if (!newVariant.name.trim()) return;
    const variantItem: ProductVariant = {
      name: newVariant.name.trim(),
      speed: newVariant.speed.trim() || formData.speed,
      range: newVariant.range.trim() || formData.range,
      payload: newVariant.payload.trim() || formData.payload,
      endurance: newVariant.endurance.trim() || formData.flight_time,
      description: newVariant.description.trim() || formData.description || 'Mission-tailored platform configuration.',
      image_url: (newVariant.image_url || '').trim() || formData.primary_image_url,
    };
    setFormData((prev) => ({
      ...prev,
      variants: [...(prev.variants || []), variantItem],
    }));
    setNewVariant({
      name: '',
      speed: '',
      range: '',
      payload: '',
      endurance: '',
      description: '',
      image_url: '',
    });
  };

  const handleRemoveVariant = (idx: number) => {
    setFormData((prev) => ({
      ...prev,
      variants: (prev.variants || []).filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setFieldErrors(undefined);

    try {
      const res = await saveProductAction({
        ...formData,
        category_id: formData.category_id || undefined,
        brochure_url: formData.brochure_url || undefined,
      });

      if (res.success) {
        router.push('/admin/products');
        router.refresh();
      } else {
        setErrorMessage(res.error || 'Failed to save product details.');
        setFieldErrors(res.fieldErrors);
      }
    } catch (err) {
      setErrorMessage('Network or server exception occurred while persisting product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl mx-auto pb-16">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white font-heading">
              {initialProduct ? `Edit Airframe: ${initialProduct.name}` : 'Create New Tactical Airframe'}
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              {formData.slug ? `/products/${formData.slug}` : 'New Catalogue Entity'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {formData.slug && (
            <a
              href={getProductHref(formData.slug)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-500 text-slate-200 hover:text-amber-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <span>Preview Live PDP</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold font-heading uppercase tracking-wider flex items-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                <span>Saving Airframe...</span>
              </span>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Airframe</span>
              </>
            )}
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-red-950/40 border border-red-800/80 text-red-300 text-xs flex items-center gap-3">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Grid: Left Basic Info, Right Specs & Features */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (7 cols): Identity, Description, Image */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-3xl bg-[#111111] border border-slate-800 space-y-5">
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider text-amber-400">
              Primary Airframe Identity
            </h3>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                Airframe Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Pramaan 10"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
              />
              {fieldErrors?.name && (
                <p className="text-red-400 text-[11px] mt-1">{fieldErrors.name[0]}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                  URL Slug *
                </label>
                <input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="pramaan-10"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm font-mono focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                  Category *
                </label>
                <select
                  value={formData.category_id}
                  onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                Tagline *
              </label>
              <input
                type="text"
                required
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                placeholder="Flagship Heavy-Lift Autonomous Rig // Defense & Cargo"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                Summary (Brief snippet)
              </label>
              <textarea
                rows={2}
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                placeholder="One or two sentences summarizing mission capability..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                Full Technical Description *
              </label>
              <textarea
                rows={4}
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Detailed platform architecture, composite chassis, avionics..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>
          </div>

          {/* Media & Badge Settings */}
          <div className="p-6 rounded-3xl bg-[#111111] border border-slate-800 space-y-5">
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider text-amber-400">
              Imagery & Badge Customization
            </h3>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                Primary Image URL or Upload *
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={formData.primary_image_url}
                  onChange={(e) => setFormData({ ...formData, primary_image_url: e.target.value })}
                  placeholder="/assets/pramaan-10.png"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm font-mono focus:outline-none focus:border-amber-500 transition-colors"
                />
                <label className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) readProductFileAsDataUrl(f, (url) => setFormData({ ...formData, primary_image_url: url }));
                    }}
                  />
                </label>
              </div>

              {formData.primary_image_url && (
                <div className="mt-3 p-3 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-black/40 p-1 flex items-center justify-center shrink-0">
                    <img
                      src={formData.primary_image_url}
                      alt="Preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="text-xs text-slate-400 font-mono truncate">
                    Image preview active
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                  Badge Label
                </label>
                <input
                  type="text"
                  value={formData.badge}
                  onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                  placeholder="FLAGSHIP HEAVY-LIFT"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                  Brochure PDF (URL or Upload)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.brochure_url}
                    onChange={(e) => setFormData({ ...formData, brochure_url: e.target.value })}
                    placeholder="/assets/brochures/pramaan-10.pdf"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm font-mono focus:outline-none focus:border-amber-500 transition-colors"
                  />
                  <label className="px-3.5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0">
                    <FileText className="w-3.5 h-3.5" />
                    <span>PDF</span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) readProductFileAsDataUrl(f, (url) => setFormData({ ...formData, brochure_url: url }));
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* PDP Overview Section & 5th KPI Tile */}
          <div className="p-6 rounded-3xl bg-[#111111] border border-slate-800 space-y-5">
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider text-amber-400">
              PDP Overview Band & 5th Highlight Metric
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                  Overview Section Heading
                </label>
                <input
                  type="text"
                  value={formData.overview_title}
                  onChange={(e) => setFormData({ ...formData, overview_title: e.target.value })}
                  placeholder="Built for High-Altitude Contested Sorties"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                  Overview Visual (URL or Upload)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.overview_image_url}
                    onChange={(e) => setFormData({ ...formData, overview_image_url: e.target.value })}
                    placeholder="/assets/bootcamp.jpg"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm font-mono focus:outline-none focus:border-amber-500 transition-colors"
                  />
                  <label className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-amber-500 text-white hover:text-black text-xs font-bold cursor-pointer inline-flex items-center gap-1 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) readProductFileAsDataUrl(f, (url) => setFormData({ ...formData, overview_image_url: url }));
                      }}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                  5th KPI Label (PDP Overview Strip)
                </label>
                <input
                  type="text"
                  value={formData.fifth_kpi_label}
                  onChange={(e) => setFormData({ ...formData, fifth_kpi_label: e.target.value })}
                  placeholder="Service Ceiling / Ingress Rating"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                  5th KPI Value
                </label>
                <input
                  type="text"
                  value={formData.fifth_kpi_value}
                  onChange={(e) => setFormData({ ...formData, fifth_kpi_value: e.target.value })}
                  placeholder="5,500m AMSL / IP54"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm font-mono focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* PDP Tabbed Variants Builder */}
          <div className="p-6 rounded-3xl bg-[#111111] border border-slate-800 space-y-5">
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider text-amber-400">
              PDP Variant Configurations ({(formData.variants || []).length})
            </h3>

            {(formData.variants || []).length > 0 && (
              <div className="space-y-2.5">
                {(formData.variants || []).map((v, idx) => (
                  <div
                    key={`${v.name}-${idx}`}
                    className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="text-sm font-bold text-white font-heading">
                        {v.name}
                      </div>
                      <div className="text-[11px] font-mono text-amber-400">
                        Speed: {v.speed} • Range: {v.range} • Payload: {v.payload} • Endurance: {v.endurance}
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-2">{v.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveVariant(idx)}
                      className="p-1.5 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-950/40 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3">
              <div className="text-[11px] font-mono uppercase text-slate-400 font-semibold">
                Add New Variant Tab (e.g., Recon / Strike / Training Edition)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Variant Name (e.g. Thermal ISR)"
                  value={newVariant.name}
                  onChange={(e) => setNewVariant({ ...newVariant, name: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Variant Image URL (optional)"
                    value={newVariant.image_url || ''}
                    onChange={(e) => setNewVariant({ ...newVariant, image_url: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono"
                  />
                  <label className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-amber-500 text-white hover:text-black text-xs font-bold cursor-pointer inline-flex items-center shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) readProductFileAsDataUrl(f, (url) => setNewVariant({ ...newVariant, image_url: url }));
                      }}
                    />
                  </label>
                </div>
                <input
                  type="text"
                  placeholder="Speed (e.g. 110 km/h)"
                  value={newVariant.speed}
                  onChange={(e) => setNewVariant({ ...newVariant, speed: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
                <input
                  type="text"
                  placeholder="Range (e.g. 15 km)"
                  value={newVariant.range}
                  onChange={(e) => setNewVariant({ ...newVariant, range: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
                <input
                  type="text"
                  placeholder="Payload (e.g. 2.5 kg)"
                  value={newVariant.payload}
                  onChange={(e) => setNewVariant({ ...newVariant, payload: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
                <input
                  type="text"
                  placeholder="Endurance (e.g. 42 mins)"
                  value={newVariant.endurance}
                  onChange={(e) => setNewVariant({ ...newVariant, endurance: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Variant mission role & payload configuration summary..."
                value={newVariant.description}
                onChange={(e) => setNewVariant({ ...newVariant, description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
              />
              <button
                type="button"
                onClick={handleAddVariant}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-amber-500 text-white hover:text-black text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Configuration Variant</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Tactical Performance, Status, Features, Specs */}
        <div className="lg:col-span-5 space-y-6">
          {/* Status & Visibility */}
          <div className="p-6 rounded-3xl bg-[#111111] border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider text-amber-400">
              Publication Controls
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as 'draft' | 'published' | 'archived',
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft (Internal)</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1.5">
                  Sort Order
                </label>
                <input
                  type="number"
                  value={formData.sort_order}
                  onChange={(e) =>
                    setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm font-mono focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.is_featured}
                  onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                  className="w-4 h-4 rounded text-amber-500 bg-slate-900 border-slate-800 focus:ring-amber-500"
                />
                <span className="text-xs text-slate-300 font-semibold">
                  Feature prominently on Homepage & Catalogue
                </span>
              </label>
            </div>
          </div>

          {/* Quick Tactical Performance Metrics */}
          <div className="p-6 rounded-3xl bg-[#111111] border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider text-amber-400">
              Core Performance Specs
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1">
                  Speed *
                </label>
                <input
                  type="text"
                  required
                  value={formData.speed}
                  onChange={(e) => setFormData({ ...formData, speed: e.target.value })}
                  placeholder="85 km/h"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1">
                  Range *
                </label>
                <input
                  type="text"
                  required
                  value={formData.range}
                  onChange={(e) => setFormData({ ...formData, range: e.target.value })}
                  placeholder="15 km"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1">
                  Flight Time *
                </label>
                <input
                  type="text"
                  required
                  value={formData.flight_time}
                  onChange={(e) => setFormData({ ...formData, flight_time: e.target.value })}
                  placeholder="45 mins"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1">
                  Payload *
                </label>
                <input
                  type="text"
                  required
                  value={formData.payload}
                  onChange={(e) => setFormData({ ...formData, payload: e.target.value })}
                  placeholder="10.0 kg"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          {/* Key Features List Builder */}
          <div className="p-6 rounded-3xl bg-[#111111] border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider text-amber-400">
              Features List ({formData.features.length})
            </h3>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {formData.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 text-xs flex items-center justify-between gap-2"
                >
                  <span className="truncate text-slate-200">{feat}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(idx)}
                    className="text-red-400 hover:text-red-300 cursor-pointer p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="text"
                value={newFeatureText}
                onChange={(e) => setNewFeatureText(e.target.value)}
                placeholder="Add engineering highlight..."
                className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-amber-500"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddFeature();
                  }
                }}
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="p-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Specifications Matrix Builder */}
          <div className="p-6 rounded-3xl bg-[#111111] border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider text-amber-400">
              Specifications Table ({formData.specifications.length})
            </h3>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1 text-xs">
              {formData.specifications.map((spec, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center justify-between gap-2"
                >
                  <div className="truncate">
                    <span className="font-semibold text-slate-300">{spec.label}: </span>
                    <span className="font-mono text-amber-400">
                      {spec.value} {spec.unit}
                    </span>
                    <span className="text-[10px] text-slate-500 ml-1">({spec.category})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveSpec(idx)}
                    className="text-red-400 hover:text-red-300 cursor-pointer p-1 shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <input
                type="text"
                placeholder="Label (e.g. Frame)"
                value={newSpec.label}
                onChange={(e) => setNewSpec({ ...newSpec, label: e.target.value })}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
              />
              <input
                type="text"
                placeholder="Value (e.g. 3K Carbon)"
                value={newSpec.value}
                onChange={(e) => setNewSpec({ ...newSpec, value: e.target.value })}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
              />
              <input
                type="text"
                placeholder="Unit (optional)"
                value={newSpec.unit || ''}
                onChange={(e) => setNewSpec({ ...newSpec, unit: e.target.value })}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
              />
              <select
                value={newSpec.category || 'performance'}
                onChange={(e) =>
                  setNewSpec({
                    ...newSpec,
                    category: e.target.value as ProductSpecification['category'],
                  })
                }
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
              >
                <option value="performance">Performance</option>
                <option value="payload">Payload</option>
                <option value="physical">Physical</option>
                <option value="propulsion">Propulsion</option>
                <option value="avionics">Avionics</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleAddSpec}
              className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-amber-400" />
              <span>Add Specification Row</span>
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}