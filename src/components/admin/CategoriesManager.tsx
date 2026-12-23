'use client';

import React, { useState, useEffect } from 'react';
import { Category, Product } from '@/lib/types';
import { getClientCategories, getClientAllProducts, saveLocalCategory } from '@/lib/data/products';
import { Layers, Plus, Sparkles, CheckCircle2 } from 'lucide-react';

interface CategoriesManagerProps {
  initialCategories: Category[];
  products: Product[];
}

export function CategoriesManager({ initialCategories, products: initialProducts }: CategoriesManagerProps) {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [newCat, setNewCat] = useState({
    name: '',
    slug: '',
    description: '',
    sort_order: initialCategories.length + 1,
  });

  useEffect(() => {
    const sync = () => {
      setCategories(getClientCategories());
      setProducts(getClientAllProducts());
    };
    sync();
    window.addEventListener('bc-categories-updated', sync);
    window.addEventListener('bc-products-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('bc-categories-updated', sync);
      window.removeEventListener('bc-products-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const handleNameChange = (name: string) => {
    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    setNewCat((prev) => ({
      ...prev,
      name,
      slug,
    }));
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCat.name.trim() || !newCat.slug.trim()) return;

    const created: Category = {
      id: `cat-${Date.now()}`,
      name: newCat.name.trim(),
      slug: newCat.slug.trim(),
      description: newCat.description.trim() || undefined,
      sort_order: newCat.sort_order,
    };

    saveLocalCategory(created);
    setCategories(getClientCategories());
    setNewCat({
      name: '',
      slug: '',
      description: '',
      sort_order: categories.length + 2,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Categories List (7 cols) */}
      <div className="lg:col-span-7 space-y-4">
        <div className="bg-[#111111] border border-slate-800 rounded-3xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white font-heading mb-1">
            Active Fleet Taxonomies
          </h2>
          <p className="text-xs text-slate-400 font-sub mb-6">
            Classification groups used on the public catalogue filters.
          </p>

          <div className="space-y-3">
            {categories.map((cat) => {
              const count = products.filter((p) => p.category_id === cat.id).length;

              return (
                <div
                  key={cat.id}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800/80 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white font-heading text-sm">
                        {cat.name}
                      </span>
                      <span className="text-[10px] font-mono text-amber-400">
                        /{cat.slug}
                      </span>
                    </div>
                    {cat.description && (
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {cat.description}
                      </p>
                    )}
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-slate-200 px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700">
                      {count} {count === 1 ? 'Airframe' : 'Airframes'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add Category Form (5 cols) */}
      <div className="lg:col-span-5">
        <div className="bg-[#111111] border border-slate-800 rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase mb-2">
            <Plus className="w-3.5 h-3.5" />
            <span>Register New Category</span>
          </div>
          <h3 className="text-lg font-bold text-white font-heading mb-6">
            Add Taxonomy Group
          </h3>

          <form onSubmit={handleAddCategory} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1">
                Category Name *
              </label>
              <input
                type="text"
                required
                value={newCat.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Tactical Swarm"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1">
                URL Slug *
              </label>
              <input
                type="text"
                required
                value={newCat.slug}
                onChange={(e) => setNewCat({ ...newCat, slug: e.target.value })}
                placeholder="tactical-swarm"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={newCat.description}
                onChange={(e) => setNewCat({ ...newCat, description: e.target.value })}
                placeholder="Autonomous networked swarm platforms for saturation defense..."
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-slate-300 uppercase mb-1">
                Sort Order
              </label>
              <input
                type="number"
                value={newCat.sort_order}
                onChange={(e) => setNewCat({ ...newCat, sort_order: parseInt(e.target.value) || 1 })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold font-heading uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer mt-4"
            >
              <Plus className="w-4 h-4" />
              <span>Create Category</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}