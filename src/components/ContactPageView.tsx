'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { submitEnquiryAction } from '@/app/actions/enquiries';
import {
  Send,
  Building2,
  Mail,
  Clock,
  AlertCircle,
  FileCheck2,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { sounds } from '@/utils/soundEffects';

const QUOTE_OPTIONS = [
  'Pramaan 10 (Heavy-Lift 10kg)',
  'Vernik Pro (Tactical FPV Interceptor)',
  'Avika Pro (Surveillance & ISR)',
  'Bamboo Breeze Pro (Long-Range FPV)',
  'Devika STEM Kit (Training & Lab Kit)',
  'Nano Bee (Micro Ducted Recon)',
  'Turnkey Drone Lab Setup (School / University)',
  'Wings of India Pilot & FPV Training',
];

const QUANTITY_SCOPES = [
  '1 Unit / Single Program Seat',
  '2 - 5 Units / Small Batch',
  '5 - 20 Units / Institutional Order',
  'Full Turnkey Lab / Custom OEM Spec',
];

const WHATSAPP_NUMBER = '919909012345';
const QUOTE_EMAIL = 'info@bamboocopter.in';

export function ContactPageView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product_name: 'Pramaan 10 (Heavy-Lift 10kg)',
    scope: '1 Unit / Single Program Seat',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    refNo: string;
    whatsappUrl: string;
    mailtoUrl: string;
    emailSent: boolean;
    summaryText: string;
  } | null>(null);

  const buildQuotationPayload = (refNo: string) => {
    const summaryText = [
      `*BAMBOO COPTER - BASIC QUOTATION REQUEST*`,
      `Ref ID: ${refNo}`,
      `Customer Name: ${formData.name}`,
      `Phone / WhatsApp: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Platform / Program: ${formData.product_name}`,
      `Quantity / Scope: ${formData.scope}`,
      `Notes: ${formData.message || 'Standard configuration & pricing requested'}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;
    const mailtoUrl = `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(
      `Quotation Request [${refNo}] - ${formData.product_name}`
    )}&body=${encodeURIComponent(summaryText)}`;

    return { summaryText, whatsappUrl, mailtoUrl };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await submitEnquiryAction({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        product_name: formData.product_name,
        mission: formData.scope,
        message: formData.message,
      });

      if (res.success && res.reference_no) {
        const refNo = res.reference_no;
        const { summaryText, whatsappUrl, mailtoUrl } = buildQuotationPayload(refNo);

        sounds.playSuccess();
        setSubmittedData({
          refNo,
          whatsappUrl,
          mailtoUrl,
          emailSent: false,
          summaryText,
        });
        setLoading(false);

        // Open pre-filled WhatsApp quotation message
        if (typeof window !== 'undefined') {
          window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        }

        // Fire-and-forget FormSubmit Email Dispatch with 4s timeout (never blocks UI confirmation)
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), 4000) : null;
        fetch(`https://formsubmit.co/ajax/${QUOTE_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: ctrl?.signal,
          body: JSON.stringify({
            _subject: `Bamboo Copter Quotation [${refNo}] - ${formData.product_name}`,
            Reference: refNo,
            Name: formData.name,
            Email: formData.email,
            Phone: formData.phone,
            Product_Or_Program: formData.product_name,
            Scope: formData.scope,
            Requirements: formData.message || 'Standard basic quotation requested.',
          }),
        })
          .then((emailResp) => {
            if (emailResp.ok) {
              setSubmittedData((prev) => (prev ? { ...prev, emailSent: true } : prev));
            }
          })
          .catch(() => {
            // Silent fallback: user already sees confirmation + Send Mail link
          })
          .finally(() => {
            if (timer) clearTimeout(timer);
          });
      } else {
        setErrorMessage(res.error || 'Please check your contact fields and try again.');
      }
    } catch {
      setErrorMessage('Network error occurred while generating quotation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#000000] pt-24 pb-20 transition-colors">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Breadcrumb & Heading */}
        <div className="text-center mb-8">
          <nav className="inline-flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-3">
            <Link href="/" className="hover:text-[#FEC44F] transition-colors">
              HOME
            </Link>
            <span>/</span>
            <span className="text-[#be8420] dark:text-[#FEC44F] font-bold uppercase">
              QUOTATION
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
            Request Basic Quotation
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-neutral-400 font-sub">
            Fill in your basic contact and platform selection for instant Email &amp; WhatsApp quotation dispatch.
          </p>
        </div>

        {/* Simple Centered Quotation Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 shadow-xl">
          {submittedData ? (
            <div className="py-6 text-center space-y-5">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
                <FileCheck2 className="w-7 h-7" />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white font-heading">
                  Quotation Ready &amp; Dispatched
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 mt-1">
                  Reference <span className="font-mono font-bold text-[#FEC44F]">{submittedData.refNo}</span> logged. Use the buttons below to send directly via WhatsApp or Email.
                </p>
              </div>

              {submittedData.emailSent && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/50 border border-emerald-700/60 text-emerald-300 text-[11px] font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Email copy transmitted to {QUOTE_EMAIL}</span>
                </div>
              )}

              {/* Basic Quotation & Contact Summary */}
              <pre className="text-left text-xs font-mono p-4 rounded-2xl bg-slate-50 dark:bg-[#080808] border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-neutral-200 whitespace-pre-wrap">
                {submittedData.summaryText}
              </pre>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={submittedData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-heading text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </a>

                <a
                  href={submittedData.mailtoUrl}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black hover:bg-amber-400 font-heading text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Mail</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedData(null);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      product_name: 'Pramaan 10 (Heavy-Lift 10kg)',
                      scope: '1 Unit / Single Program Seat',
                      message: '',
                    });
                  }}
                  className="px-4 py-3 rounded-xl bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 text-xs font-mono cursor-pointer hover:border-[#FEC44F]"
                >
                  New Quotation
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300 text-xs flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1 uppercase">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#FEC44F] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1 uppercase">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#FEC44F] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1 uppercase">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@organization.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#FEC44F] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1 uppercase">
                    Quantity / Scope
                  </label>
                  <select
                    value={formData.scope}
                    onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#FEC44F] transition-colors"
                  >
                    {QUANTITY_SCOPES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1 uppercase">
                  Product / Program *
                </label>
                <select
                  value={formData.product_name}
                  onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#FEC44F] transition-colors"
                >
                  {QUOTE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 mb-1 uppercase">
                  Requirement Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="City, institution, or payload needs..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#FEC44F] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-xl font-heading text-xs sm:text-sm font-bold uppercase tracking-wider bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black hover:bg-[#FEC44F] hover:text-black dark:hover:bg-[#fed060] transition-all duration-200 shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    <span>Generating Quotation...</span>
                  </span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Get Quotation on Mail &amp; WhatsApp</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Smaller Compact Contact Details Strip BELOW the Quotation Box */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#FEC44F]/10 text-[#be8420] dark:text-[#FEC44F] shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold font-heading text-slate-900 dark:text-white">
                Bamboo Copter HQ
              </div>
              <p className="text-[11px] text-slate-500 dark:text-neutral-400 truncate">
                Gujarat &amp; Pan-India Hubs
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#FEC44F]/10 text-[#be8420] dark:text-[#FEC44F] shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold font-heading text-slate-900 dark:text-white">
                Official Email
              </div>
              <p className="text-[11px] text-slate-500 dark:text-neutral-400 truncate">
                info@bamboocopter.in
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#FEC44F]/10 text-[#be8420] dark:text-[#FEC44F] shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold font-heading text-slate-900 dark:text-white">
                WhatsApp &amp; Desk
              </div>
              <p className="text-[11px] text-slate-500 dark:text-neutral-400 truncate">
                +91 99090 12345 &bull; 12–24 hrs
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
