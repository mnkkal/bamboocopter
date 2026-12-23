'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Layers,
  Inbox,
  Clock,
  ArrowRight,
  PlusCircle,
  ShieldCheck,
} from 'lucide-react';
import { Category, Enquiry, Product } from '@/lib/types';
import {
  getClientAllProducts,
  getClientAllEnquiries,
  getClientCategories,
} from '@/lib/data/products';

interface AdminDashboardLiveProps {
  initialProducts: Product[];
  initialEnquiries: Enquiry[];
  initialCategories: Category[];
}

export function AdminDashboardLive({
  initialProducts,
  initialEnquiries,
  initialCategories,
}: AdminDashboardLiveProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [categories, setCategories] = useState<Category[]>(initialCategories);

  useEffect(() => {
    const syncAll = () => {
      const liveProds = getClientAllProducts();
      const liveEnqs = getClientAllEnquiries();
      const liveCats = getClientCategories();
      if (liveProds.length > 0) setProducts(liveProds);
      if (liveEnqs.length > 0) setEnquiries(liveEnqs);
      if (liveCats.length > 0) setCategories(liveCats);
    };
    syncAll();
    window.addEventListener('bc-products-updated', syncAll);
    window.addEventListener('bc-enquiries-updated', syncAll);
    window.addEventListener('bc-categories-updated', syncAll);
    window.addEventListener('storage', syncAll);
    return () => {
      window.removeEventListener('bc-products-updated', syncAll);
      window.removeEventListener('bc-enquiries-updated', syncAll);
      window.removeEventListener('bc-categories-updated', syncAll);
      window.removeEventListener('storage', syncAll);
    };
  }, []);

  const publishedCount = products.filter((p) => p.status === 'published' && !p.archived_at).length;
  const draftCount = products.filter((p) => p.status === 'draft' && !p.archived_at).length;
  const newEnquiriesCount = enquiries.filter((e) => e.status === 'new').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30 mb-2">
            <ShieldCheck className="w-3 h-3 text-amber-400" />
            <span>OPERATIONAL STATUS: NOMINAL</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white font-heading">
            Defense &amp; Commercial Operations Dashboard
          </h1>
          <p className="text-xs text-slate-400 font-sub mt-1">
            Real-time telemetry, catalogue synchronization, and procurement pipeline.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/products/new"
            className="px-4 py-2.5 rounded-xl bg-amber-500 text-black hover:bg-amber-400 text-xs font-bold font-heading uppercase tracking-wider flex items-center gap-2 transition-colors shadow-md"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Airframe</span>
          </Link>

          <Link
            href="/admin/cms"
            className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:border-amber-500 hover:text-amber-400 text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <Layers className="w-4 h-4 text-amber-400" />
            <span>Homepage CMS</span>
          </Link>

          <Link
            href="/admin/enquiries"
            className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <Inbox className="w-4 h-4 text-cyan-400" />
            <span>Review Inquiries</span>
          </Link>
        </div>
      </div>

      {/* KPI Stats Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <div className="p-5 rounded-2xl bg-[#111111] border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono uppercase text-slate-400">Total Airframes</span>
            <div className="text-3xl font-bold font-heading text-white mt-1">{products.length}</div>
            <div className="text-[10px] text-emerald-400 font-mono mt-1">
              {publishedCount} Active In Public Fleet
            </div>
          </div>
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
            <Box className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#111111] border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono uppercase text-slate-400">Unresolved Inquiries</span>
            <div className="text-3xl font-bold font-heading text-white mt-1">{newEnquiriesCount}</div>
            <div className="text-[10px] text-amber-400 font-mono mt-1">
              Requires Systems Review
            </div>
          </div>
          <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
            <Inbox className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#111111] border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono uppercase text-slate-400">Draft Airframes</span>
            <div className="text-3xl font-bold font-heading text-white mt-1">{draftCount}</div>
            <div className="text-[10px] text-slate-400 font-mono mt-1">
              Unpublished internal specs
            </div>
          </div>
          <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#111111] border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono uppercase text-slate-400">Categories</span>
            <div className="text-3xl font-bold font-heading text-white mt-1">{categories.length}</div>
            <div className="text-[10px] text-cyan-400 font-mono mt-1">
              {categories.map((c) => c.name.split(' ')[0]).join(', ')}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
            <Layers className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Content Split: Recent Enquiries Left, Quick Product Management Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Enquiries (8 cols) */}
        <div className="lg:col-span-8 bg-[#111111] border border-slate-800 rounded-3xl p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-xl font-bold text-white font-heading">
                Recent Defense &amp; Enterprise Inquiries
              </h2>
              <p className="text-xs text-slate-400 font-sub mt-0.5">
                Submissions from Quotation page, Footer, Catalogue, and Configurator modal.
              </p>
            </div>

            <Link
              href="/admin/enquiries"
              className="text-xs font-mono font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
            >
              <span>View All ({enquiries.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {enquiries.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              No customer inquiries recorded in database.
            </div>
          ) : (
            <div className="space-y-3">
              {enquiries.slice(0, 6).map((enq) => {
                const isNew = enq.status === 'new';

                return (
                  <div
                    key={enq.id}
                    className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white font-heading">
                          {enq.name}
                        </span>
                        {enq.organization && (
                          <span className="text-[11px] text-slate-400">
                            &bull; {enq.organization}
                          </span>
                        )}
                        <span
                          className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full font-bold ${
                            isNew
                              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {enq.status}
                        </span>
                      </div>

                      <div className="text-xs text-slate-400 flex flex-wrap items-center gap-3 font-mono">
                        <span className="text-amber-400 font-semibold">{enq.product_name}</span>
                        <span>{enq.email}</span>
                        <span>{enq.phone}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <span className="text-[10px] font-mono text-slate-500">
                        {new Date(enq.created_at || '').toLocaleDateString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>

                      <Link
                        href="/admin/enquiries"
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 transition-colors font-mono"
                      >
                        Inspect
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Fleet Summary (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#111111] border border-slate-800 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white font-heading">Airframe Inventory</h3>
              <Link
                href="/admin/products"
                className="text-xs font-mono text-amber-400 hover:underline"
              >
                Manage
              </Link>
            </div>

            <div className="space-y-3">
              {products.slice(0, 6).map((prod) => (
                <div
                  key={prod.id}
                  className="flex items-center justify-between py-2 border-b border-slate-800/40 text-xs"
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <img
                      src={prod.primary_image_url}
                      alt={prod.name}
                      className="w-7 h-7 object-contain bg-slate-900 rounded p-0.5 shrink-0"
                    />
                    <div className="truncate">
                      <div className="font-bold text-white truncate">{prod.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{prod.speed}</div>
                    </div>
                  </div>

                  <span
                    className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full shrink-0 ${
                      prod.status === 'published'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {prod.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800">
              <Link
                href="/admin/products/new"
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <PlusCircle className="w-3.5 h-3.5 text-amber-400" />
                <span>Publish New Airframe</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
