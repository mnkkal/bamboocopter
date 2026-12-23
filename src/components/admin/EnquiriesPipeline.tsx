'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Enquiry } from '@/lib/types';
import { updateEnquiryStatusAction } from '@/app/actions/enquiries';
import { getClientAllEnquiries } from '@/lib/data/products';
import {
  Inbox,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  Building2,
  FileText,
  User,
  Shield,
  Send,
  X,
} from 'lucide-react';

interface EnquiriesPipelineProps {
  initialEnquiries: Enquiry[];
}

export function EnquiriesPipeline({ initialEnquiries }: EnquiriesPipelineProps) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [statusFilter, setStatusFilter] = useState<'all' | Enquiry['status']>('all');
  const [search, setSearch] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    const syncEnquiries = () => {
      const live = getClientAllEnquiries();
      if (live && live.length > 0) {
        setEnquiries(live);
      }
    };
    syncEnquiries();
    window.addEventListener('bc-enquiries-updated', syncEnquiries);
    window.addEventListener('storage', syncEnquiries);
    return () => {
      window.removeEventListener('bc-enquiries-updated', syncEnquiries);
      window.removeEventListener('storage', syncEnquiries);
    };
  }, []);

  const filtered = useMemo(() => {
    return enquiries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.email.toLowerCase().includes(q) ||
          (item.product_name && item.product_name.toLowerCase().includes(q)) ||
          item.reference_no.toLowerCase().includes(q) ||
          (item.organization && item.organization.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [enquiries, statusFilter, search]);

  const handleStatusChange = async (id: string, newStatus: Enquiry['status']) => {
    setUpdatingId(id);
    try {
      const res = await updateEnquiryStatusAction(id, newStatus);
      if (res.success) {
        setEnquiries((prev) =>
          prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e))
        );
        if (selectedEnquiry && selectedEnquiry.id === id) {
          setSelectedEnquiry((prev) => (prev ? { ...prev, status: newStatus } : null));
        }
      } else {
        alert(res.error || 'Failed to update enquiry status.');
      }
    } catch (err) {
      alert('Error updating enquiry status.');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search reference, name, org..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
            {(['all', 'new', 'in_review', 'contacted', 'closed'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-lg uppercase font-mono text-[10px] font-bold transition-colors ${
                  statusFilter === st
                    ? 'bg-amber-500 text-black shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs font-mono text-slate-400">
          Showing {filtered.length} of {enquiries.length} inquiries
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-[#111111] border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Reference & Contact</th>
                <th className="py-3 px-4">Platform & Mission</th>
                <th className="py-3 px-4">Telemetry Specs</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No inquiries match the selected criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((enq) => {
                  return (
                    <tr
                      key={enq.id}
                      className="hover:bg-slate-800/40 transition-colors cursor-pointer"
                      onClick={() => setSelectedEnquiry(enq)}
                    >
                      {/* Contact */}
                      <td className="py-3.5 px-4">
                        <div>
                          <div className="font-mono text-amber-400 text-[11px] font-bold">
                            {enq.reference_no}
                          </div>
                          <div className="font-bold text-white text-sm mt-0.5 font-heading">
                            {enq.name}
                          </div>
                          {enq.organization && (
                            <div className="text-[11px] text-slate-400">{enq.organization}</div>
                          )}
                          <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                            {enq.email} • {enq.phone}
                          </div>
                        </div>
                      </td>

                      {/* Product */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-200">{enq.product_name}</div>
                        {enq.mission && (
                          <div className="text-[11px] text-slate-400 mt-0.5 font-sub line-clamp-1">
                            {enq.mission}
                          </div>
                        )}
                      </td>

                      {/* Telemetry Specs */}
                      <td className="py-3.5 px-4 font-mono text-[10px] text-slate-400">
                        {enq.camera && <div>Cam: {enq.camera}</div>}
                        {enq.battery && <div>Batt: {enq.battery}</div>}
                        {enq.radio_link && <div>Link: {enq.radio_link}</div>}
                        {!enq.camera && !enq.battery && !enq.radio_link && (
                          <span className="text-slate-600">Standard Spec</span>
                        )}
                      </td>

                      {/* Date */}
                      <td className="py-3.5 px-4 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                        {new Date(enq.created_at || '').toLocaleDateString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={enq.status}
                          disabled={updatingId === enq.id}
                          onChange={(e) =>
                            handleStatusChange(enq.id, e.target.value as Enquiry['status'])
                          }
                          className={`text-[10px] font-mono uppercase font-bold px-2.5 py-1 rounded-full border focus:outline-none transition-colors cursor-pointer ${
                            enq.status === 'new'
                              ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                              : enq.status === 'in_review'
                              ? 'bg-blue-500/20 text-blue-400 border-blue-500/40'
                              : enq.status === 'contacted'
                              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                              : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`}
                        >
                          <option value="new">New</option>
                          <option value="in_review">In Review</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEnquiry(enq);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-colors"
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Inspection Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#111111] border border-slate-800 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-[10px] font-mono uppercase text-amber-400 font-bold">
                  ENQUIRY DOSSIER
                </span>
                <h3 className="text-xl font-bold text-white font-heading mt-0.5">
                  {selectedEnquiry.reference_no}
                </h3>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 uppercase font-mono text-[10px]">Client</span>
                  <span className="font-bold text-white text-sm">{selectedEnquiry.name}</span>
                </div>
                {selectedEnquiry.organization && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 uppercase font-mono text-[10px]">Organization</span>
                    <span className="text-slate-200 font-medium">{selectedEnquiry.organization}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 uppercase font-mono text-[10px]">Email</span>
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    className="text-amber-400 hover:underline font-mono"
                  >
                    {selectedEnquiry.email}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 uppercase font-mono text-[10px]">Phone</span>
                  <a
                    href={`tel:${selectedEnquiry.phone}`}
                    className="text-slate-200 font-mono hover:text-white"
                  >
                    {selectedEnquiry.phone}
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 uppercase font-mono text-[10px]">Platform</span>
                  <span className="font-bold text-amber-400 text-sm">
                    {selectedEnquiry.product_name}
                  </span>
                </div>
                {selectedEnquiry.mission && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 uppercase font-mono text-[10px]">Mission</span>
                    <span className="text-slate-200">{selectedEnquiry.mission}</span>
                  </div>
                )}
                {selectedEnquiry.camera && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 uppercase font-mono text-[10px]">Camera / Sensor</span>
                    <span className="text-slate-300 font-mono">{selectedEnquiry.camera}</span>
                  </div>
                )}
                {selectedEnquiry.battery && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 uppercase font-mono text-[10px]">Battery Chemistry</span>
                    <span className="text-slate-300 font-mono">{selectedEnquiry.battery}</span>
                  </div>
                )}
                {selectedEnquiry.radio_link && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 uppercase font-mono text-[10px]">Radio Link Protocol</span>
                    <span className="text-slate-300 font-mono">{selectedEnquiry.radio_link}</span>
                  </div>
                )}
              </div>

              {selectedEnquiry.message && (
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800/80">
                  <span className="text-slate-400 uppercase font-mono text-[10px] block mb-1">
                    Requirements Notes / Operational Parameters
                  </span>
                  <p className="text-slate-200 leading-relaxed font-sub">
                    {selectedEnquiry.message}
                  </p>
                </div>
              )}

              {/* Status Update Controls */}
              <div className="pt-2 flex items-center justify-between">
                <span className="text-slate-400 text-xs">Update Status:</span>
                <div className="flex items-center gap-2">
                  {(['new', 'in_review', 'contacted', 'closed'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => handleStatusChange(selectedEnquiry.id, st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase font-bold transition-colors cursor-pointer ${
                        selectedEnquiry.status === st
                          ? 'bg-amber-500 text-black'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {st.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}