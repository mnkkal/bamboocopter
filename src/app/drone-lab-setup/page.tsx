import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Building2,
  GraduationCap,
  Shield,
  Wrench,
  CheckCircle2,
  ArrowUpRight,
  Cpu,
  BookOpen,
} from 'lucide-react';
import { SeoAeoFaqSection } from '@/components/SeoAeoFaqSection';
import {
  MASTER_AEO_FAQS,
  buildFaqSchema,
  buildServiceBreadcrumbSchema,
} from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Turnkey Drone Lab Setup in India | Schools, ATLs, Colleges & Defence',
  description:
    'Bamboo Copter is a turnkey drone lab setup company in India offering Atal Tinkering Lab (ATL) drone kits, NEP 2020 STEM drone labs for schools, engineering college Centres of Excellence, ITI/polytechnic labs, and defence & NCC drone training labs.',
  keywords: [
    'drone lab setup',
    'drone lab setup in India',
    'drone lab setup company in India',
    'drone lab setup cost',
    'drone lab price in India',
    'turnkey drone lab',
    'drone lab equipment list',
    'drone technology lab',
    'best drone lab in India',
    'drone lab for schools',
    'Atal Tinkering Lab drone kit',
    'ATL drone lab',
    'STEM drone lab',
    'drone curriculum for schools',
    'drone lab under NEP 2020',
    'how to set up a drone lab in school',
    'benefits of drone lab in schools',
    'drone lab for colleges',
    'drone lab for engineering colleges',
    'drone lab for universities',
    'drone centre of excellence',
    'drone lab for ITI and polytechnic',
    'drone lab for army',
    'drone training lab for army units',
    'drone lab for defence training',
    'drone lab for NCC',
  ],
  alternates: {
    canonical: '/drone-lab-setup',
  },
  openGraph: {
    title: 'Turnkey Drone Lab Setup in India | Schools, Universities & Defence',
    description:
      'Complete turnkey drone lab setup, ATL drone kits, NEP 2020 curriculum, equipment list, safety flight cages & faculty training across India.',
    url: '/drone-lab-setup',
    images: [{ url: '/assets/drone-lab-clean.jpg', width: 1200, height: 630 }],
  },
};

const LAB_TIERS = [
  {
    icon: GraduationCap,
    tag: 'SCHOOLS & NEP 2020',
    title: 'School, ATL & STEM Drone Labs',
    summary:
      'Atal Tinkering Lab (ATL) compliant drone labs aligned with NEP 2020 experiential learning mandates.',
    points: [
      'Sub-250g Nano Bee ducted indoor drones & Devika STEM DIY kits',
      'Age-graded NEP 2020 robotics & drone curriculum for Classes 6–12',
      'Safe indoor blade-guarded flight zones & simulator stations',
      'Teacher & Lab Mentor enablement workshops included',
    ],
  },
  {
    icon: Building2,
    tag: 'COLLEGES & UNIVERSITIES',
    title: 'Engineering Centres of Excellence & ITI Labs',
    summary:
      'Advanced Drone Technology Labs for Engineering Colleges, Universities, ITIs & Polytechnics.',
    points: [
      'Autonomous ISR & heavy-lift platforms (Avika Pro, Pramaan 10)',
      'ESD micro-soldering benches, STM32 avionics & Betaflight/ArduPilot flashing',
      'CFD / CAD design workflows & autonomous GPS waypoint R&D',
      'Hands-on vocational certification for ITI & Polytechnic cohorts',
    ],
  },
  {
    icon: Shield,
    tag: 'ARMY, NCC & DEFENCE',
    title: 'Tactical Drone Labs for Army Units & NCC',
    summary:
      'Mission-ready FPV drone training labs built for defence personnel and NCC air wing cadets.',
    points: [
      'High-speed Vernik Pro tactical FPV training airframes & digital goggles',
      'GPS-denied & EW-resilient flight link fundamentals',
      'Field-serviceable 3-minute modular arm repair stations',
      'Indoor high-rate FPV simulator bays for all-weather combat drills',
    ],
  },
];

const EQUIPMENT_LIST = [
  {
    item: 'Student DIY & Plug-and-Play Drone Fleet',
    detail: 'Devika STEM Build Kits, Nano Bee micro recon drones, and Vernik / Avika airframes scaled to batch size.',
  },
  {
    item: 'ESD Soldering & Avionics Calibration Benches',
    detail: 'Temperature-controlled soldering stations, ESD silicone mats, digital multimeters, smoke absorbers & LED magnifiers.',
  },
  {
    item: 'FPV Goggles, Radio Transmitters & Simulators',
    detail: 'ExpressLRS / CRSF dual-diversity radios, low-latency FPV goggles, and dual-screen PC simulator workstations.',
  },
  {
    item: 'Smart Battery Conditioning & Safety Gear',
    detail: 'Multi-channel LiPo balance chargers, cell voltage checkers, fire-retardant charging bags & lab extinguishers.',
  },
  {
    item: 'Enclosed Safety Net Flight Testing Arena',
    detail: 'Custom-fitted anti-impact nylon safety net enclosure with printed H-landing pad for controlled indoor maiden flights.',
  },
  {
    item: 'Tool Wall, Spares Inventory & NEP 2020 Syllabus',
    detail: 'Organized aerospace tool pegboards, carbon spare trusses, fasteners, instructor manuals & student workbooks.',
  },
];

const LAB_FAQS = MASTER_AEO_FAQS.filter(
  (f) => f.category === 'Drone Labs' || f.category === 'GEO Coverage'
);

export default function DroneLabSetupPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#000000] text-slate-900 dark:text-neutral-100 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceBreadcrumbSchema(
              'Turnkey Drone Lab Setup in India',
              'Drone Laboratory Design, Hardware Supply, Flight Cage & Curriculum Setup',
              'End-to-end turnkey drone lab setup for K-12 schools, Atal Tinkering Labs (ATL), engineering colleges, universities, ITIs, polytechnics, NCC, and Indian defence units.',
              '/drone-lab-setup'
            )
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqSchema(LAB_FAQS)),
        }}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 sm:pt-28 sm:pb-24 border-b border-slate-200 dark:border-neutral-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase bg-amber-100 dark:bg-[#111111] border border-[#FEC44F]/50 text-amber-900 dark:text-[#FEC44F] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#FEC44F] animate-pulse" />
              <span>TURNKEY DRONE LAB SETUP COMPANY IN INDIA</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold font-heading tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Turnkey{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e3a936] via-[#FEC44F] to-[#be8420]">
                Drone Lab Setup
              </span>{' '}
              for Schools, Colleges &amp; Defence
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-neutral-300 font-sub leading-relaxed max-w-2xl">
              From Atal Tinkering Labs (ATL) under NEP 2020 to Engineering University Drone Centres of Excellence and tactical defence training rooms—Bamboo Copter supplies the complete hardware, safety flight cage, simulator stations, and faculty curriculum nationwide.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact?topic=Turnkey+Drone+Lab+Setup"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-heading text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#FEC44F] text-black hover:bg-[#fed060] transition-colors shadow-md"
              >
                <span>Request Lab Setup Cost &amp; Blueprint</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#drone-lab-tour"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-heading text-xs sm:text-sm font-bold uppercase tracking-wider bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white hover:border-[#FEC44F] transition-colors"
              >
                <span>Take Virtual Lab Walkthrough</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-2xl bg-black">
              <img
                src="/assets/drone-lab-clean.jpg"
                alt="Bamboo Copter Turnkey Drone Technology Lab Setup"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3 Institutional Verticals */}
      <section className="py-20 bg-[#f8fafc] dark:bg-[#0a0a0a] border-b border-slate-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#be8420] dark:text-[#FEC44F]">
              NEP 2020 // AICTE // DEFENCE READINESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mt-2">
              Custom Lab Architectures by Institution Type
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {LAB_TIERS.map((tier) => {
              const Icon = tier.icon;
              return (
                <article
                  key={tier.title}
                  className="rounded-3xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F]/70 p-7 flex flex-col justify-between transition-colors shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-50 dark:bg-[#1a1a1a] text-[#be8420] dark:text-[#FEC44F] border border-[#FEC44F]/30">
                        {tier.tag}
                      </span>
                      <Icon className="w-6 h-6 text-[#be8420] dark:text-[#FEC44F]" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
                      {tier.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-neutral-300 font-sub leading-relaxed">
                      {tier.summary}
                    </p>
                    <ul className="mt-5 pt-5 border-t border-slate-200 dark:border-neutral-800 space-y-2.5">
                      {tier.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-neutral-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/contact?topic=Turnkey+Drone+Lab+Setup"
                    className="mt-7 inline-flex items-center justify-between w-full px-5 py-3 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black hover:bg-[#FEC44F] hover:text-black transition-colors"
                  >
                    <span>Get Lab Proposal</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete Drone Lab Equipment List & Setup Cost Factors */}
      <section className="py-20 bg-white dark:bg-[#000000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#be8420] dark:text-[#FEC44F] mb-2">
              <Wrench className="w-4 h-4" />
              <span>STANDARD TURNKEY BILL OF MATERIALS</span>
            </div>
            <h2 className="text-3xl font-extrabold font-heading text-slate-900 dark:text-white mb-6">
              Drone Lab Equipment List
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EQUIPMENT_LIST.map((eq) => (
                <div
                  key={eq.item}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0d0d0d] border border-slate-200 dark:border-neutral-800"
                >
                  <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                    {eq.item}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-neutral-300 font-sub leading-relaxed">
                    {eq.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-slate-50 dark:bg-[#0d0d0d] border border-[#FEC44F]/40">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#be8420] dark:text-[#FEC44F] mb-2">
                <BookOpen className="w-4 h-4" />
                <span>TRANSPARENT BUDGET PLANNING</span>
              </div>
              <h2 className="text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
                How Drone Lab Price in India is Calculated
              </h2>
              <p className="mt-3 text-sm text-slate-600 dark:text-neutral-300 font-sub leading-relaxed">
                Every school, ATL, ITI, college, or defence unit has different floor space and student capacity goals. Our turnkey lab quotations scale transparently across:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-neutral-200">
                <li className="flex items-start gap-2">
                  <Cpu className="w-4 h-4 text-[#FEC44F] shrink-0 mt-0.5" />
                  <span><strong>Batch Station Count:</strong> 15, 30, or 60 concurrent workbenches.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Cpu className="w-4 h-4 text-[#FEC44F] shrink-0 mt-0.5" />
                  <span><strong>Drone Fleet Mix:</strong> STEM micro/DIY kits vs. thermal AI ISR or heavy-lift R&amp;D rigs.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Cpu className="w-4 h-4 text-[#FEC44F] shrink-0 mt-0.5" />
                  <span><strong>Safety Net Flight Arena:</strong> Custom room netting &amp; workstation civil layout.</span>
                </li>
              </ul>
              <Link
                href="/contact?topic=Turnkey+Drone+Lab+Setup"
                className="mt-6 inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-[#FEC44F] text-black hover:bg-[#fed060] transition-colors"
              >
                <span>Request Official Quotation</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SeoAeoFaqSection faqs={LAB_FAQS} showCityGrid cityContext="lab" />
    </div>
  );
}
