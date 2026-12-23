'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Product, Category } from '@/lib/types';
import { archiveProductAction } from '@/app/actions/products';
import { getClientAllProducts, getClientCategories, getProductHref, getAdminProductEditHref } from '@/lib/data/products';
import {
  Search,
  PlusCircle,
  Edit,
  Trash2,
  ExternalLink,
  ShieldCheck,
  Star,
  Layers,
  CheckCircle,
  Clock,
  Archive,
} from 'lucide-react';

interface ProductAdminTableProps {
  initialProducts: Product[];
  categories: Category[];
}

export function ProductAdminTable({ initialProducts, categories: initialCategories }: ProductAdminTableProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loadingId, setLoadingId] = useState<string | null>(null);

  useEffect(() => {
    const syncProducts = () => {
      setProducts(getClientAllProducts());
      setCategories(getClientCategories());
    };
    syncProducts();
    window.addEventListener('bc-products-updated', syncProducts);
    window.addEventListener('bc-categories-updated', syncProducts);
    window.addEventListener('storage', syncProducts);
    return () => {
      window.removeEventListener('bc-products-updated', syncProducts);
      window.removeEventListener('bc-categories-updated', syncProducts);
      window.removeEventListener('storage', syncProducts);
    };
  }, []);

  const filtered = useMemo(() => {
    return products.filter((prod) => {
      if (categoryFilter !== 'all') {
        const cat = categories.find((c) => c.slug === categoryFilter);
        if (cat && prod.category_id !== cat.id) return false;
      }

      if (statusFilter !== 'all') {
        if (prod.status !== statusFilter) return false;
      }

      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          prod.name.toLowerCase().includes(q) ||
          prod.slug.toLowerCase().includes(q) ||
          prod.tagline?.toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [products, categories, categoryFilter, statusFilter, search]);

  const handleArchive = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to archive "${name}"? It will be removed from the public catalogue.`)) {
      return;
    }

    setLoadingId(id);
    try {
      const res = await archiveProductAction(id);
      if (res.success) {
        setProducts((prev) =>
          prev.map((p) => (p.id === id ? { ...p, status: 'archived', archived_at: new Date().toISOString() } : p))
        );
      } else {
        alert(res.error || 'Failed to archive airframe.');
      }
    } catch (err) {
      alert('Network error while archiving airframe.');
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Controls: Search, Category Filter, Status Filter, Add Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter airframes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-amber-500"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-amber-500"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <Link
          href="/admin/products/new"
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold font-heading uppercase tracking-wider flex items-center gap-2 transition-colors self-start md:self-auto shadow-md"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Airframe</span>
        </Link>
      </div>

      {/* Products Table */}
      <div className="bg-[#111111] border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Airframe Platform</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Performance</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No airframes matched your filter criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((prod) => {
                  const cat = categories.find((c) => c.id === prod.category_id);
                  const isArchived = prod.status === 'archived' || Boolean(prod.archived_at);

                  return (
                    <tr key={prod.id} className="hover:bg-slate-800/30 transition-colors">
                      {/* Name & Photo */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 p-1 shrink-0 flex items-center justify-center">
                            <img
                              src={prod.primary_image_url}
                              alt={prod.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white text-sm font-heading">
                                {prod.name}
                              </span>
                              {prod.is_featured && (
                                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                              )}
                            </div>
                            <div className="text-[11px] text-amber-500/80 font-mono mt-0.5">
                              /{prod.slug}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4">
                        <span className="text-[11px] font-mono text-slate-300">
                          {cat?.name || 'Unassigned'}
                        </span>
                      </td>

                      {/* Performance */}
                      <td className="py-3.5 px-4 font-mono text-[11px] text-slate-400">
                        <div>Speed: <span className="text-white">{prod.speed}</span></div>
                        <div>Range: <span className="text-white">{prod.range}</span></div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        {prod.status === 'published' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Published
                          </span>
                        )}
                        {prod.status === 'draft' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                            Draft
                          </span>
                        )}
                        {prod.status === 'archived' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-red-500/20 text-red-400 border border-red-500/30">
                            <Archive className="w-3 h-3" />
                            Archived
                          </span>
                        )}
                      </td>

                      {/* Sort Order */}
                      <td className="py-3.5 px-4 font-mono text-slate-400">
                        #{prod.sort_order}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={getProductHref(prod.slug)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                            title="Preview live PDP in new tab"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>

                          <Link
                            href={getAdminProductEditHref(prod.id)}
                            className="p-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 transition-colors"
                            title="Edit specs & details"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Link>

                          {!isArchived && (
                            <button
                              onClick={() => handleArchive(prod.id, prod.name)}
                              disabled={loadingId === prod.id}
                              className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/50 text-red-400 transition-colors cursor-pointer disabled:opacity-50"
                              title="Archive airframe"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}