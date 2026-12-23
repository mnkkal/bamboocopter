import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Compass,
  Zap,
  Shield,
  GraduationCap,
  CheckCircle2,
  ArrowUpRight,
  Monitor,
  Wrench,
} from 'lucide-react';
import { SeoAeoFaqSection } from '@/components/SeoAeoFaqSection';
import {
  MASTER_AEO_FAQS,
  buildFaqSchema,
  buildServiceBreadcrumbSchema,
} from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'FPV Drone Training & DGCA Pilot Courses in India | Bamboo Copter',
  description:
    'Join India’s practical FPV drone training and DGCA-aligned drone pilot academy. Beginner FPV flying courses, FPV simulator training, FPV drone building workshops, after-12th drone career courses, student camps, and defence FPV programs.',
  keywords: [
    'FPV training',
    'FPV drone training',
    'FPV training in India',
    'FPV drone course',
    'FPV drone pilot course',
    'FPV drone training course fees',
    'best FPV training in India',
    'FPV training near me',
    'FPV flying course for beginners',
    'learn FPV drone flying',
    'FPV drone building course',
    'FPV training for defence personnel',
    'FPV simulator training',
    'drone pilot training course',
    'DGCA drone pilot training',
    'drone summer camp for kids',
    'drone workshop for students',
    'career in drone technology',
    'drone course after 12th',
  ],
  alternates: {
    canonical: '/fpv-training',
  },
  openGraph: {
    title: 'FPV Drone Training & Pilot Certification India | Bamboo Copter',
    description:
      'Hands-on FPV flying, simulator hours, airframe soldering, Masterweek build sprints & Wings of India DGCA-aligned pilot training.',
    url: '/fpv-training',
    images: [{ url: '/assets/pilot-training-clean.jpg', width: 1200, height: 630 }],
  },
};

const TRAINING_TRACKS = [
  {
    icon: Monitor,
    tag: 'BEGINNER TO ACRO',
    title: 'FPV Simulator & Flying Course',
    summary:
      'Learn manual Acro-mode throttle control, banking turns, gate ingress, and emergency failsafe drills safely before real-world outdoor flights.',
    highlights: [
      'Real-physics PC FPV simulator progression',
      'Line-of-Sight & sub-18ms HD goggle flights',
      'Ideal FPV flying course for complete beginners',
    ],
  },
  {
    icon: Wrench,
    tag: 'HANDS-ON HARDWARE',
    title: 'FPV Drone Building & Masterweek Sprint',
    summary:
      'Build your own quadcopter from bare 3K Toray carbon plates, solder ESC/FC electronics, flash Betaflight/ArduPilot firmware, and take home what you build.',
    highlights: [
      '7-day immersive aerospace build sprint',
      'Motor KV selection, PID & blackbox tuning',
      'Great drone course after 12th & engineering majors',
    ],
  },
  {
    icon: GraduationCap,
    tag: 'WINGS OF INDIA ACADEMY',
    title: 'DGCA Pilot Training & Career Track',
    summary:
      'Comprehensive regulatory, simulator, night-flying, and aerial survey readiness preparing pilots for India’s growing commercial drone sector.',
    highlights: [
      'DGCA compliant RPC curriculum alignment',
      '100+ hours simulator & practical flight exposure',
      'Aerospace career mentoring & placement ecosystem',
    ],
  },
  {
    icon: Shield,
    tag: 'TACTICAL & WORKSHOPS',
    title: 'Defence FPV & Student Summer Camps',
    summary:
      'Dedicated tactical FPV pilot training for defence personnel alongside interactive school robotics workshops and summer drone camps.',
    highlights: [
      'High-speed interceptor & indoor CQB micro flight',
      'Custom school workshops & summer drone camps',
      'On-site deployment across Indian cities',
    ],
  },
];

const TRAINING_FAQS = MASTER_AEO_FAQS.filter(
  (f) => f.category === 'FPV & Pilot Training' || f.category === 'GEO Coverage'
);

export default function FpvTrainingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#000000] text-slate-900 dark:text-neutral-100 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceBreadcrumbSchema(
              'FPV Drone Training & Pilot Academy in India',
              'FPV Flight Training, Drone Building Courses, Simulator Drills & DGCA Pilot Readiness',
              'Practical FPV flying courses, drone hardware assembly bootcamps, defence tactical FPV training, and DGCA-aligned pilot training across India.',
              '/fpv-training'
            )
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqSchema(TRAINING_FAQS)),
        }}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 sm:pt-28 sm:pb-24 border-b border-slate-200 dark:border-neutral-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase bg-amber-100 dark:bg-[#111111] border border-[#FEC44F]/50 text-amber-900 dark:text-[#FEC44F] font-bold">
              <Compass className="w-3.5 h-3.5 text-[#be8420] dark:text-[#FEC44F]" />
              <span>WINGS OF INDIA // FPV &amp; PILOT ACADEMY</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold font-heading tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              FPV{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e3a936] via-[#FEC44F] to-[#be8420]">
                Drone Training
              </span>{' '}
              &amp; Pilot Courses in India
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-neutral-300 font-sub leading-relaxed max-w-2xl">
              Master high-speed FPV flying, custom carbon drone assembly, simulator stick control, and DGCA-aligned commercial operations. Structured tracks for beginners, students after 12th, defence personnel, and college workshops.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact?topic=DGCA+Pilot+Academy+%26+Certification"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-heading text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#FEC44F] text-black hover:bg-[#fed060] transition-colors shadow-md"
              >
                <span>Enquire About Course Fees &amp; Batches</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#simulator"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-heading text-xs sm:text-sm font-bold uppercase tracking-wider bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white hover:border-[#FEC44F] transition-colors"
              >
                <span>Try Virtual Cockpit Telemetry</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-2xl bg-black">
              <img
                src="/assets/pilot-training-clean.jpg"
                alt="Bamboo Copter FPV Drone Training and Pilot Certification"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Training Tracks */}
      <section className="py-20 bg-[#f8fafc] dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#be8420] dark:text-[#FEC44F]">
              FROM SIMULATOR TO TACTICAL SKIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mt-2">
              Structured FPV &amp; UAV Career Pathways
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {TRAINING_TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <article
                  key={track.title}
                  className="rounded-3xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-neutral-800 hover:border-[#FEC44F]/70 p-7 flex flex-col justify-between transition-colors shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-50 dark:bg-[#1a1a1a] text-[#be8420] dark:text-[#FEC44F] border border-[#FEC44F]/30">
                        {track.tag}
                      </span>
                      <Icon className="w-6 h-6 text-[#be8420] dark:text-[#FEC44F]" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
                      {track.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-neutral-300 font-sub leading-relaxed">
                      {track.summary}
                    </p>
                    <ul className="mt-5 pt-5 border-t border-slate-200 dark:border-neutral-800 space-y-2.5">
                      {track.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-neutral-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/contact?topic=DGCA+Pilot+Academy+%26+Certification"
                    className="mt-7 inline-flex items-center justify-between w-full px-5 py-3 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-[#FEC44F] text-white dark:text-black hover:bg-[#FEC44F] hover:text-black transition-colors"
                  >
                    <span>Enroll / Request Syllabus</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <SeoAeoFaqSection faqs={TRAINING_FAQS} showCityGrid cityContext="fpv" />
    </div>
  );
}
