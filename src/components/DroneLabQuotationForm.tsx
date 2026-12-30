'use client';

import React, { useEffect, useState } from 'react';
import {
  Send,
  AlertCircle,
  FileCheck2,
  MessageCircle,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { submitEnquiryAction } from '@/app/actions/enquiries';
import {
  DEFAULT_QUOTATION_SETTINGS,
  CMS_UPDATED_EVENT,
  getClientCmsConfig,
} from '@/lib/data/cms';
import { QuotationSettings } from '@/lib/types';
import { sounds } from '@/utils/soundEffects';

const INSTITUTION_TYPES = [
  'School',
  'College / University',
  'Army / Defence',
  'Training Institute',
  'Other',
];

const ESTIMATED_BUDGETS = [
  'Below ₹2 Lakhs',
  '₹2–5 Lakhs',
  '₹5–10 Lakhs',
  '₹10–20 Lakhs',
  'Above ₹20 Lakhs',
  'Not Decided Yet',
];

const AVAILABLE_AREAS = [
  'Below 500 sq. ft.',
  '500–1,000 sq. ft.',
  '1,000–2,000 sq. ft.',
  'Above 2,000 sq. ft.',
  'Outdoor Space Available',
  'Not Decided Yet',
];

const EXPERIENCE_LEVELS = [
  'Existing Drone Lab',
  'Basic Drone Knowledge',
  'No Previous Experience',
];

const PRIMARY_PURPOSES = [
  'Student Training & Education',
  'Research & Development',
  'Professional Drone Pilot Training',
  'Defence / Specialised Applications',
  'Other',
];

interface DroneLabQuotationFormProps {
  compact?: boolean;
}

export const DroneLabQuotationForm: React.FC<DroneLabQuotationFormProps> = ({
  compact = false,
}) => {
  const [settings, setSettings] = useState<QuotationSettings>(DEFAULT_QUOTATION_SETTINGS);

  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    phone: '',
    email: '',
    city: '',
    institutionType: INSTITUTION_TYPES[0],
    estimatedBudget: ESTIMATED_BUDGETS[1],
    availableArea: AVAILABLE_AREAS[1],
    previousExperience: EXPERIENCE_LEVELS[2],
    primaryPurpose: PRIMARY_PURPOSES[0],
    additionalRequirements: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    refNo: string;
    whatsappUrl: string;
    mailtoUrl: string;
    emailSent: boolean;
    whatsappApiSent: boolean;
    summaryText: string;
  } | null>(null);

  useEffect(() => {
    const sync = () => {
      const cfg = getClientCmsConfig();
      if (cfg.quotationSettings) setSettings(cfg.quotationSettings);
    };
    sync();
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CMS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const activeWhatsapp = (settings.whatsapp_number || '919909012345').replace(/[^0-9]/g, '');
  const activeEmail = settings.admin_email || 'info@bamboocopter.in';

  const buildPayloadText = (refNo: string) => {
    const lines = [
      `*BAMBOO COPTER - DRONE LAB SETUP QUOTATION*`,
      `Ref ID: ${refNo}`,
      `Full Name: ${formData.fullName}`,
      `Organisation / Institution: ${formData.organization}`,
      `Phone / WhatsApp: ${formData.phone}`,
      `Email Address: ${formData.email}`,
      `City / Location: ${formData.city}`,
      `1. Institution Type: ${formData.institutionType}`,
      `2. Estimated Budget: ${formData.estimatedBudget}`,
      `3. Approximate Available Area: ${formData.availableArea}`,
      `4. Previous Drone Experience: ${formData.previousExperience}`,
      `5. Primary Purpose: ${formData.primaryPurpose}`,
      `6. Additional Requirements: ${formData.additionalRequirements.trim() || 'None'}`,
    ];
    const summaryText = lines.join('\n');
    const whatsappUrl = `https://wa.me/${activeWhatsapp}?text=${encodeURIComponent(summaryText)}`;
    const subjectPrefix = settings.email_subject_prefix || 'Bamboo Copter Quotation';
    const mailtoUrl = `mailto:${activeEmail}?subject=${encodeURIComponent(
      `${subjectPrefix} [${refNo}] - Drone Lab Setup (${formData.organization})`
    )}&body=${encodeURIComponent(summaryText)}`;
    return { summaryText, whatsappUrl, mailtoUrl };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    const formattedDetails = [
      `City / Location: ${formData.city}`,
      `Institution Type: ${formData.institutionType}`,
      `Estimated Budget: ${formData.estimatedBudget}`,
      `Approximate Available Area: ${formData.availableArea}`,
      `Previous Drone Experience: ${formData.previousExperience}`,
      `Primary Purpose: ${formData.primaryPurpose}`,
      formData.additionalRequirements.trim()
        ? `Additional Requirements: ${formData.additionalRequirements.trim()}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await submitEnquiryAction({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        organization: `${formData.organization} (${formData.city})`.slice(0, 120),
        product_name: 'Drone Lab Setup Quotation',
        mission: `${formData.institutionType} | ${formData.estimatedBudget}`.slice(0, 100),
        message: formattedDetails,
      });

      if (res.success && res.reference_no) {
        const refNo = res.reference_no;
        const { summaryText, whatsappUrl, mailtoUrl } = buildPayloadText(refNo);

        sounds.playSuccess();
        setSubmittedData({
          refNo,
          whatsappUrl: res.whatsappUrl || whatsappUrl,
          mailtoUrl,
          emailSent: Boolean(res.emailSent),
          whatsappApiSent: Boolean(res.whatsappApiSent),
          summaryText,
        });

        if (settings.whatsapp_enabled && typeof window !== 'undefined') {
          window.open(res.whatsappUrl || whatsappUrl, '_blank', 'noopener,noreferrer');
        }
      } else {
        setErrorMessage(res.error || 'Please verify all required contact fields.');
      }
    } catch {
      setErrorMessage('Network error occurred while submitting your Drone Lab request.');
    } finally {
      setLoading(false);
    }
  };

  if (submittedData) {
    return (
      <div className="py-6 text-center space-y-5 font-body">
        <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
          <FileCheck2 className="w-7 h-7" />
        </div>

        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading tracking-[-0.02em]">
            Drone Lab Quotation Logged
          </h3>
          <p className="text-sm text-slate-600 dark:text-neutral-400 mt-1">
            Reference{' '}
            <span className="font-mono font-bold text-[#FEC44F]">{submittedData.refNo}</span>{' '}
            saved for {formData.organization}.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {submittedData.emailSent && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/50 border border-emerald-700/60 text-emerald-300 text-xs font-sub font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Email notification sent to {activeEmail}</span>
            </div>
          )}
          {submittedData.whatsappApiSent && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/50 border border-emerald-700/60 text-emerald-300 text-xs font-sub font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>WhatsApp alert dispatched</span>
            </div>
          )}
        </div>

        <pre className="text-left text-xs font-body p-4 rounded-2xl bg-slate-50 dark:bg-[#080808] border border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-neutral-200 whitespace-pre-wrap leading-relaxed">
          {submittedData.summaryText}
        </pre>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {settings.whatsapp_enabled && (
            <a
              href={submittedData.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-btn text-xs transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send on WhatsApp</span>
            </a>
          )}

          <a
            href={submittedData.mailtoUrl}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black hover:bg-amber-400 font-btn text-xs transition-colors shadow-md"
          >
            <Mail className="w-4 h-4" />
            <span>Send Mail</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setFormData({
                fullName: '',
                organization: '',
                phone: '',
                email: '',
                city: '',
                institutionType: INSTITUTION_TYPES[0],
                estimatedBudget: ESTIMATED_BUDGETS[1],
                availableArea: AVAILABLE_AREAS[1],
                previousExperience: EXPERIENCE_LEVELS[2],
                primaryPurpose: PRIMARY_PURPOSES[0],
                additionalRequirements: '',
              });
            }}
            className="px-4 py-3 rounded-xl bg-slate-100 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 font-btn text-xs cursor-pointer hover:border-[#FEC44F]"
          >
            New Lab Quotation
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 font-body">
      {errorMessage && (
        <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Contact Details */}
      <div className="space-y-3.5">
        <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-[#be8420] dark:text-[#FEC44F]">
          Contact Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-sub font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder="Your full name"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm font-body focus:outline-none focus:border-[#FEC44F] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-sub font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Organisation / Institution Name *
            </label>
            <input
              type="text"
              required
              value={formData.organization}
              onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
              placeholder="School, College, Unit, or Institute"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm font-body focus:outline-none focus:border-[#FEC44F] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-sub font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Phone / WhatsApp Number *
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98XXX XXXXX"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm font-body focus:outline-none focus:border-[#FEC44F] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-sub font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="name@institution.edu.in"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm font-body focus:outline-none focus:border-[#FEC44F] transition-colors"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-sub font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              City / Location *
            </label>
            <input
              type="text"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              placeholder="e.g. Ahmedabad, Delhi NCR, Pune"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm font-body focus:outline-none focus:border-[#FEC44F] transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Lab Setup Requirements */}
      <div className="pt-4 border-t border-slate-200 dark:border-neutral-800 space-y-3.5">
        <h3 className="text-sm font-heading font-bold uppercase tracking-wider text-[#be8420] dark:text-[#FEC44F]">
          Lab Setup Requirements
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-sub font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              1. Institution Type *
            </label>
            <select
              value={formData.institutionType}
              onChange={(e) => setFormData({ ...formData, institutionType: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm font-body focus:outline-none focus:border-[#FEC44F] transition-colors"
            >
              {INSTITUTION_TYPES.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-sub font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              2. Estimated Budget *
            </label>
            <select
              value={formData.estimatedBudget}
              onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm font-body focus:outline-none focus:border-[#FEC44F] transition-colors"
            >
              {ESTIMATED_BUDGETS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-sub font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              3. Approximate Available Area *
            </label>
            <select
              value={formData.availableArea}
              onChange={(e) => setFormData({ ...formData, availableArea: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm font-body focus:outline-none focus:border-[#FEC44F] transition-colors"
            >
              {AVAILABLE_AREAS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-sub font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              4. Previous Drone Experience *
            </label>
            <select
              value={formData.previousExperience}
              onChange={(e) => setFormData({ ...formData, previousExperience: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm font-body focus:outline-none focus:border-[#FEC44F] transition-colors"
            >
              {EXPERIENCE_LEVELS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-sub font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              5. Primary Purpose *
            </label>
            <select
              value={formData.primaryPurpose}
              onChange={(e) => setFormData({ ...formData, primaryPurpose: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm font-body focus:outline-none focus:border-[#FEC44F] transition-colors"
            >
              {PRIMARY_PURPOSES.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-sub font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              6. Additional Requirements (Optional)
            </label>
            <textarea
              rows={compact ? 2 : 3}
              value={formData.additionalRequirements}
              onChange={(e) =>
                setFormData({ ...formData, additionalRequirements: e.target.value })
              }
              placeholder="Any specific lab setup requirements or notes..."
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white text-sm font-body focus:outline-none focus:border-[#FEC44F] transition-colors"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 px-6 rounded-xl font-btn text-xs sm:text-sm bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black hover:bg-[#FEC44F] hover:text-black dark:hover:bg-[#fed060] transition-all duration-200 shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            <span>Submitting Lab Setup Request...</span>
          </span>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Request Drone Lab Setup Quotation</span>
          </>
        )}
      </button>
    </form>
  );
};
