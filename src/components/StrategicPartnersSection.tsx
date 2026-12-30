'use client';

import React, { useEffect, useState } from 'react';
import { PartnerLogoItem } from '@/lib/types';
import {
  DEFAULT_PARTNERS,
  CMS_UPDATED_EVENT,
  getClientCmsConfig,
} from '@/lib/data/cms';

export const StrategicPartnersSection: React.FC = () => {
  const [partners, setPartners] = useState<PartnerLogoItem[]>(DEFAULT_PARTNERS);

  useEffect(() => {
    const syncPartners = () => {
      setPartners(getClientCmsConfig().partners);
    };
    syncPartners();
    window.addEventListener(CMS_UPDATED_EVENT, syncPartners);
    window.addEventListener('storage', syncPartners);
    return () => {
      window.removeEventListener(CMS_UPDATED_EVENT, syncPartners);
      window.removeEventListener('storage', syncPartners);
    };
  }, []);

  const stripItems = [...partners, ...partners];

  return (
    <section
      aria-label="Strategic Partnerships"
      className="py-14 sm:py-16 relative bg-white dark:bg-[#000000] border-b border-slate-200 dark:border-slate-800/80 overflow-hidden transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#be8420] dark:text-[#FEC44F] mb-1.5">
          ACADEMIC, INDUSTRIAL &amp; INSTITUTIONAL NETWORK
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
          Strategic Partnerships
        </h2>
      </div>

      {/* Horizontal Continuous Partner Logo Marquee */}
      <div className="relative w-full overflow-hidden py-2">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white dark:from-[#000000] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white dark:from-[#000000] to-transparent z-10" />

        <div className="flex w-max animate-marquee items-center gap-5 sm:gap-7 px-4">
          {stripItems.map((partner, idx) => (
            <div
              key={`${partner.id}-${idx}`}
              className="group flex items-center justify-center rounded-2xl bg-white border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F] transition-all shrink-0 p-2.5 shadow-sm w-[136px] h-[136px] sm:w-[152px] sm:h-[152px]"
              title={partner.name}
            >
              {partner.logo_url ? (
                <div className="w-full h-full flex items-center justify-center overflow-hidden rounded-xl bg-white">
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="w-full h-full object-contain contrast-[1.06] group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="text-center px-2">
                  <div className="font-heading text-sm font-semibold text-slate-900">
                    {partner.name}
                  </div>
                  {partner.subtitle && (
                    <div className="text-[11px] font-sub font-medium text-amber-700 uppercase mt-0.5">
                      {partner.subtitle}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
