import type { Metadata } from 'next';
import Link from 'next/link';
import { Flag, Layers, ShieldCheck, GraduationCap, ArrowUpRight } from 'lucide-react';
import { SeoAeoFaqSection } from '@/components/SeoAeoFaqSection';
import { AboutJourneyTimeline } from '@/components/AboutJourneyTimeline';
import { AboutIndiaFootprint } from '@/components/AboutIndiaFootprint';
import { AboutLeadershipTeam } from '@/components/AboutLeadershipTeam';
import {
  MASTER_AEO_FAQS,
  buildFaqSchema,
  buildServiceBreadcrumbSchema,
} from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Bamboo Copter Company Profile | Indigenous Drone Manufacturer India',
  description:
    'Bamboo Copter company profile: Made in India drone manufacturer, drone education startup & turnkey lab setup leader founded in 2024 in Gujarat. Makers of Pramaan 10, Vernik Pro, Avika Pro, Bamboo Breeze Pro, Nano Bee, and Devika STEM Kit.',
  keywords: [
    'Bamboo Copter',
    'Bamboo Copter company profile',
    'drone company in India',
    'drone startup India',
    'drone education company in India',
    'indigenous drone manufacturer India',
    'made in India drone',
    'Pramaan 10',
    'Avika Pro',
    'Vernik',
    'Bamboo Breeze',
    'Nano Bee',
  ],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'Bamboo Copter Company Profile | Made in India UAV & Drone Education',
    description:
      'Educate. Innovate. Elevate. Indigenous drone manufacturing, university drone labs & FPV training ecosystem across India.',
    url: '/about',
    images: [{ url: '/assets/bamboo-logo.png', width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#000000] text-slate-900 dark:text-neutral-100 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceBreadcrumbSchema(
              'Bamboo Copter Company Profile',
              'Indigenous Drone Manufacturer & Drone Education Ecosystem',
              'Bamboo Copter designs, engineers, and deploys Made-in-India tactical FPV drones, heavy-lift rigs, DIY student drone kits, and turnkey Drone Labs across India.',
              '/about'
            )
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqSchema(MASTER_AEO_FAQS)),
        }}
      />

      <section className="pt-20 pb-16 sm:pt-28 sm:pb-24 border-b border-slate-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase bg-amber-100 dark:bg-[#111111] border border-[#FEC44F]/50 text-amber-900 dark:text-[#FEC44F] font-bold">
              <Flag className="w-3.5 h-3.5" />
              <span>INDIGENOUS DRONE STARTUP INDIA // EST. 2024</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold font-heading tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Educate.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e3a936] via-[#FEC44F] to-[#be8420]">
                Innovate.
              </span>{' '}
              Elevate.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-neutral-300 font-sub leading-relaxed">
              Founded in Gujarat in 2024, <strong>Bamboo Copter</strong> is an Indian drone engineering and education company dedicated to building sovereign unmanned aerial platforms and making hands-on aerospace training accessible to every school, university, and defence unit in India.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800">
                <Layers className="w-5 h-5 text-[#be8420] dark:text-[#FEC44F] mb-2" />
                <div className="font-heading font-bold text-slate-900 dark:text-white">Made in India OEM</div>
                <p className="text-xs text-slate-600 dark:text-neutral-400 mt-1">
                  CAD design, carbon layups, electronics integration &amp; testing engineered in-house.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800">
                <GraduationCap className="w-5 h-5 text-[#be8420] dark:text-[#FEC44F] mb-2" />
                <div className="font-heading font-bold text-slate-900 dark:text-white">Drone Labs &amp; Academy</div>
                <p className="text-xs text-slate-600 dark:text-neutral-400 mt-1">
                  Turnkey labs for schools, ATLs, engineering colleges &amp; Wings of India pilot tracks.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800">
                <ShieldCheck className="w-5 h-5 text-[#be8420] dark:text-[#FEC44F] mb-2" />
                <div className="font-heading font-bold text-slate-900 dark:text-white">Ready &amp; Plug-and-Play</div>
                <p className="text-xs text-slate-600 dark:text-neutral-400 mt-1">
                  Pramaan 10, Avika Pro, Vernik Pro, Bamboo Breeze Pro, Nano Bee &amp; Devika STEM Kit.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-[#FEC44F] text-black hover:bg-[#fed060] transition-colors"
              >
                <span>Explore Full UAV Fleet</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/drone-lab-setup"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white hover:border-[#FEC44F] transition-colors"
              >
                <span>Drone Lab Setup</span>
              </Link>
              <Link
                href="/fpv-training"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white hover:border-[#FEC44F] transition-colors"
              >
                <span>FPV Training India</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-black border border-neutral-800 p-8 flex flex-col items-center justify-center text-center shadow-2xl">
              <img
                src="/assets/bamboo-logo.png"
                alt="Bamboo Copter Official Logo"
                className="max-w-[260px] w-full h-auto object-contain mb-6"
              />
              <p className="text-xs font-mono text-[#FEC44F] uppercase tracking-widest">
                GUJARAT &amp; PAN-INDIA AEROSPACE OPERATIONS
              </p>
              <p className="mt-2 text-xs text-neutral-400 font-sub">
                Direct procurement &amp; institutional blueprints: info@bamboocopter.in • +91 99090 12345
              </p>
            </div>
          </div>
        </div>
      </section>

      <AboutJourneyTimeline />

      <AboutIndiaFootprint />

      <AboutLeadershipTeam />

      <SeoAeoFaqSection />
    </div>
  );
}
