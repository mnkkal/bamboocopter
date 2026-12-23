'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  SlidersHorizontal,
  Handshake,
  Image as ImageIcon,
  GraduationCap,
  MessageSquareQuote,
  Users,
  Plus,
  Trash2,
  Save,
  RotateCcw,
  ExternalLink,
  CheckCircle2,
  Upload,
  Edit,
  X,
  FileText,
  Video,
} from 'lucide-react';
import {
  SiteCmsConfig,
  HeroSlideConfig,
  PartnerLogoItem,
  GalleryPhotoItem,
  TrainingProgramItem,
  TestimonialEntry,
  TeamMemberEntry,
} from '@/lib/types';
import {
  DEFAULT_CMS_CONFIG,
  DEFAULT_TEAM,
  getClientCmsConfig,
  saveClientCmsConfig,
} from '@/lib/data/cms';

type CmsTab = 'hero' | 'partners' | 'gallery' | 'training' | 'testimonials' | 'team';

function readFileAsDataUrl(
  file: File,
  onDone: (dataUrl: string) => void,
  onWarn?: (msg: string) => void
) {
  if (file.size > 2.5 * 1024 * 1024 && onWarn) {
    onWarn(
      `Notice: "${file.name}" is ${(file.size / (1024 * 1024)).toFixed(1)} MB. Large browser uploads may exceed localStorage quota (~5 MB); for files over 2 MB consider placing them under /public/assets/ and entering the path.`
    );
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onDone(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

export function SiteCmsManager() {
  const [config, setConfig] = useState<SiteCmsConfig>(DEFAULT_CMS_CONFIG);
  const [activeTab, setActiveTab] = useState<CmsTab>('hero');
  const [editing, setEditing] = useState<{ tab: CmsTab; index: number } | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [uploadWarning, setUploadWarning] = useState<string | null>(null);

  useEffect(() => {
    setConfig(getClientCmsConfig());
  }, []);

  const persist = (next: SiteCmsConfig) => {
    setConfig(next);
    saveClientCmsConfig(next);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2400);
  };

  const handleReset = () => {
    if (
      !window.confirm(
        'Restore all Homepage Slider, Partners, Gallery, Training Programs, Testimonials, and Team entries to defaults?'
      )
    ) {
      return;
    }
    setEditing(null);
    persist(DEFAULT_CMS_CONFIG);
  };

  const openEditor = (tab: CmsTab, index: number) => {
    setUploadWarning(null);
    setEditing({ tab, index });
  };

  const closeAndSave = () => {
    setUploadWarning(null);
    persist(config);
    setEditing(null);
  };

  // Updaters & Add/Remove per tab
  const updateSlide = (idx: number, patch: Partial<HeroSlideConfig>) => {
    setConfig((prev) => ({
      ...prev,
      heroSlides: prev.heroSlides.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const addSlide = () => {
    const item: HeroSlideConfig = {
      id: `slide-${Date.now()}`,
      heading: 'NEW MISSION BRIEFING.',
      text: 'Configure heading, description, CTA link, and square image.',
      buttonLabel: 'Explore Platform',
      buttonHref: '/products',
      image: '/assets/pramaan-10.png',
      imageAlt: 'Bamboo Copter Platform',
      isCutout: true,
    };
    const nextIdx = config.heroSlides.length;
    setConfig((prev) => ({ ...prev, heroSlides: [...prev.heroSlides, item] }));
    openEditor('hero', nextIdx);
  };

  const removeSlide = (idx: number) => {
    const next = {
      ...config,
      heroSlides: config.heroSlides.filter((_, i) => i !== idx),
    };
    persist(next);
  };

  const updatePartner = (idx: number, patch: Partial<PartnerLogoItem>) => {
    setConfig((prev) => ({
      ...prev,
      partners: prev.partners.map((p, i) => (i === idx ? { ...p, ...patch } : p)),
    }));
  };

  const addPartner = () => {
    const item: PartnerLogoItem = {
      id: `partner-${Date.now()}`,
      name: 'New Partner Organization',
      subtitle: 'Academic / Industry Partner',
      logo_url: '',
    };
    const nextIdx = config.partners.length;
    setConfig((prev) => ({ ...prev, partners: [...prev.partners, item] }));
    openEditor('partners', nextIdx);
  };

  const removePartner = (idx: number) => {
    const next = {
      ...config,
      partners: config.partners.filter((_, i) => i !== idx),
    };
    persist(next);
  };

  const updateGallery = (idx: number, patch: Partial<GalleryPhotoItem>) => {
    setConfig((prev) => ({
      ...prev,
      gallery: prev.gallery.map((g, i) => (i === idx ? { ...g, ...patch } : g)),
    }));
  };

  const addGallery = () => {
    const item: GalleryPhotoItem = {
      id: `gal-${Date.now()}`,
      title: 'Field Operation Highlight',
      category: 'Operations',
      image_url: '/assets/drone-lab-clean.jpg',
      caption: 'Captured during live testing or campus deployment.',
    };
    const nextIdx = config.gallery.length;
    setConfig((prev) => ({ ...prev, gallery: [...prev.gallery, item] }));
    openEditor('gallery', nextIdx);
  };

  const removeGallery = (idx: number) => {
    const next = {
      ...config,
      gallery: config.gallery.filter((_, i) => i !== idx),
    };
    persist(next);
  };

  const updateTraining = (idx: number, patch: Partial<TrainingProgramItem>) => {
    setConfig((prev) => ({
      ...prev,
      trainingPrograms: prev.trainingPrograms.map((t, i) =>
        i === idx ? { ...t, ...patch } : t
      ),
    }));
  };

  const addTraining = () => {
    const ts = Date.now();
    const item: TrainingProgramItem = {
      id: `tp-${ts}`,
      slug: `training-track-${ts}`,
      title: 'New Drone Training Track',
      subtitle: 'Hands-On Flight & Engineering Course',
      description: 'Practical simulator drills, airframe assembly, and certification evaluation.',
      duration: '7 Days Intensive',
      eligibility: 'Students, Graduates & Professionals',
      image_url: '/assets/pilot-training-clean.jpg',
      brochure_url: '/assets/brochures/fpv-pilot-syllabus.pdf',
      specs: ['Simulator + Live Flights', 'Hands-On Telemetry Labs', 'Certificate Included'],
    };
    const nextIdx = config.trainingPrograms.length;
    setConfig((prev) => ({
      ...prev,
      trainingPrograms: [...prev.trainingPrograms, item],
    }));
    openEditor('training', nextIdx);
  };

  const removeTraining = (idx: number) => {
    const next = {
      ...config,
      trainingPrograms: config.trainingPrograms.filter((_, i) => i !== idx),
    };
    persist(next);
  };

  const updateTestimonial = (idx: number, patch: Partial<TestimonialEntry>) => {
    setConfig((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((t, i) => (i === idx ? { ...t, ...patch } : t)),
    }));
  };

  const addTestimonial = () => {
    const item: TestimonialEntry = {
      id: `test-${Date.now()}`,
      author: 'Dr. S. Kulkarni',
      role: 'Dean of Engineering',
      quote: 'Outstanding hands-on aerospace curriculum and turnkey lab delivery.',
      avatar_url: '/assets/testimonials/sharma.jpg',
      duration: '0:45',
      video_url: '/assets/office-visit.mp4',
    };
    const nextIdx = config.testimonials.length;
    setConfig((prev) => ({ ...prev, testimonials: [...prev.testimonials, item] }));
    openEditor('testimonials', nextIdx);
  };

  const removeTestimonial = (idx: number) => {
    const next = {
      ...config,
      testimonials: config.testimonials.filter((_, i) => i !== idx),
    };
    persist(next);
  };

  const updateTeam = (idx: number, patch: Partial<TeamMemberEntry>) => {
    const list = config.team || DEFAULT_TEAM;
    setConfig((prev) => ({
      ...prev,
      team: list.map((m, i) => (i === idx ? { ...m, ...patch } : m)),
    }));
  };

  const addTeamMember = () => {
    const list = config.team || DEFAULT_TEAM;
    const item: TeamMemberEntry = {
      id: `team-${Date.now()}`,
      name: 'New Leadership Member',
      role: 'Engineering & Flight Ops',
      avatar_url: '/assets/team/founder-1.jpg',
      linkedin_url: 'https://www.linkedin.com',
    };
    const nextIdx = list.length;
    setConfig((prev) => ({ ...prev, team: [...list, item] }));
    openEditor('team', nextIdx);
  };

  const removeTeamMember = (idx: number) => {
    const list = config.team || DEFAULT_TEAM;
    const next = { ...config, team: list.filter((_, i) => i !== idx) };
    persist(next);
  };

  const teamList = config.team || DEFAULT_TEAM;

  const tabs: { id: CmsTab; label: string; count: number; icon: React.ElementType }[] = [
    { id: 'hero', label: 'Hero Slider', count: config.heroSlides.length, icon: SlidersHorizontal },
    { id: 'partners', label: 'Partner Logos', count: config.partners.length, icon: Handshake },
    { id: 'gallery', label: 'Gallery', count: config.gallery.length, icon: ImageIcon },
    { id: 'training', label: 'Training Programs', count: config.trainingPrograms.length, icon: GraduationCap },
    { id: 'testimonials', label: 'Testimonials', count: config.testimonials.length, icon: MessageSquareQuote },
    { id: 'team', label: 'Founders & Team', count: teamList.length, icon: Users },
  ];

  const addButtonLabel =
    activeTab === 'hero'
      ? 'Add Slide'
      : activeTab === 'partners'
      ? 'Add Partner'
      : activeTab === 'gallery'
      ? 'Add Photo'
      : activeTab === 'training'
      ? 'Add Program'
      : activeTab === 'testimonials'
      ? 'Add Testimonial'
      : 'Add Team Member';

  const handleAddClick = () => {
    if (activeTab === 'hero') addSlide();
    else if (activeTab === 'partners') addPartner();
    else if (activeTab === 'gallery') addGallery();
    else if (activeTab === 'training') addTraining();
    else if (activeTab === 'testimonials') addTestimonial();
    else addTeamMember();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
        <div>
          <h1 className="text-3xl font-extrabold text-white font-heading">
            Homepage &amp; Content CMS
          </h1>
          <p className="text-xs text-slate-400 font-sub mt-1">
            Manage Hero Slider, Partner Logos, Gallery, Training Programs (Images &amp; PDFs), Testimonials, and Founders Team.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-700/70 text-emerald-300 text-xs font-mono">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Synced Live</span>
            </span>
          )}

          <Link
            href="/"
            target="_blank"
            className="px-4 py-2.5 rounded-xl bg-[#141414] border border-neutral-800 text-slate-200 hover:border-[#FEC44F] text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <span>Preview Live Home</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl bg-[#141414] border border-neutral-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={() => persist(config)}
            className="px-6 py-2.5 rounded-xl bg-[#FEC44F] hover:bg-amber-400 text-black text-xs font-bold font-heading uppercase tracking-wider flex items-center gap-2 transition-colors shadow-md cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save &amp; Publish CMS</span>
          </button>
        </div>
      </div>

      {/* Section Tabs + Add Button Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setEditing(null);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap flex items-center gap-2 border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FEC44F] text-black border-[#FEC44F] font-bold shadow-sm'
                    : 'bg-[#111111] text-slate-300 border-neutral-800 hover:border-[#FEC44F]/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                    active ? 'bg-black/15 text-black' : 'bg-neutral-900 text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleAddClick}
          className="px-4 py-2.5 rounded-xl bg-[#FEC44F] hover:bg-amber-400 text-black text-xs font-bold font-heading uppercase flex items-center gap-1.5 cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{addButtonLabel}</span>
        </button>
      </div>

      {/* CLEAN LIST TABLES FOR EACH TAB */}
      <div className="rounded-2xl bg-[#111111] border border-neutral-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-800 text-[11px] font-mono text-slate-400 uppercase bg-black/50">
                <th className="py-3.5 px-4">Preview</th>
                <th className="py-3.5 px-4">Title / Name</th>
                <th className="py-3.5 px-4">Details / Media Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/80 text-xs">
              {activeTab === 'hero' &&
                config.heroSlides.map((slide, idx) => (
                  <tr key={slide.id} className="hover:bg-neutral-900/40 transition-colors">
                    <td className="py-3 px-4 w-20">
                      <div className="w-12 h-12 rounded-xl bg-black border border-neutral-800 p-1 flex items-center justify-center overflow-hidden">
                        <img
                          src={slide.image}
                          alt={slide.heading}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-heading font-bold text-sm text-white">
                        {slide.heading}
                      </div>
                      <div className="text-slate-400 line-clamp-1 max-w-md mt-0.5">
                        {slide.text}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px]">
                      <span className="text-[#FEC44F] block">{slide.buttonLabel}</span>
                      <span className="text-slate-500">{slide.buttonHref}</span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditor('hero', idx)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-[#FEC44F] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeSlide(idx)}
                          className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 cursor-pointer"
                          title="Delete slide"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {activeTab === 'partners' &&
                config.partners.map((partner, idx) => (
                  <tr key={partner.id} className="hover:bg-neutral-900/40 transition-colors">
                    <td className="py-3 px-4 w-28">
                      <div className="w-24 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden">
                        {partner.logo_url ? (
                          <img
                            src={partner.logo_url}
                            alt={partner.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        ) : (
                          <span className="text-[10px] text-slate-400 font-mono">No Logo</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-heading font-bold text-sm text-white">
                        {partner.name}
                      </div>
                      <div className="text-slate-400 mt-0.5">{partner.subtitle || '—'}</div>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-400">
                      {partner.logo_url ? (
                        <span className="text-emerald-400">Logo Attached</span>
                      ) : (
                        <span className="text-slate-500">Text Fallback</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditor('partners', idx)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-[#FEC44F] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removePartner(idx)}
                          className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 cursor-pointer"
                          title="Delete partner"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {activeTab === 'gallery' &&
                config.gallery.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-neutral-900/40 transition-colors">
                    <td className="py-3 px-4 w-24">
                      <div className="w-20 h-12 rounded-xl bg-black border border-neutral-800 overflow-hidden">
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-heading font-bold text-sm text-white">
                        {item.title}
                      </div>
                      <div className="text-slate-400 line-clamp-1 max-w-md mt-0.5">
                        {item.caption || '—'}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-[#FEC44F]">
                      {item.category}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditor('gallery', idx)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-[#FEC44F] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeGallery(idx)}
                          className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 cursor-pointer"
                          title="Delete photo"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {activeTab === 'training' &&
                config.trainingPrograms.map((prog, idx) => (
                  <tr key={prog.id} className="hover:bg-neutral-900/40 transition-colors">
                    <td className="py-3 px-4 w-24">
                      <div className="w-20 h-12 rounded-xl bg-black border border-neutral-800 overflow-hidden">
                        <img
                          src={prog.image_url}
                          alt={prog.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-heading font-bold text-sm text-white">
                        {prog.title}
                      </div>
                      <div className="text-slate-400 line-clamp-1 max-w-md mt-0.5">
                        {prog.subtitle}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] space-y-1">
                      <div className="text-[#FEC44F]">{prog.duration}</div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <span>{prog.image_url ? 'IMG OK' : 'No IMG'}</span>
                        <span>&bull;</span>
                        <span className={prog.brochure_url ? 'text-emerald-400' : 'text-slate-500'}>
                          {prog.brochure_url ? 'PDF Ready' : 'No PDF'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <a
                          href={`/training/view?slug=${encodeURIComponent(prog.slug)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-slate-300 hover:text-white"
                          title="Preview Program Details Page"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => openEditor('training', idx)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-[#FEC44F] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeTraining(idx)}
                          className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 cursor-pointer"
                          title="Delete program"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {activeTab === 'testimonials' &&
                config.testimonials.map((t, idx) => (
                  <tr key={t.id} className="hover:bg-neutral-900/40 transition-colors">
                    <td className="py-3 px-4 w-20">
                      <img
                        src={t.avatar_url}
                        alt={t.author}
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#FEC44F]"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-heading font-bold text-sm text-white">{t.author}</div>
                      <div className="text-slate-400 mt-0.5">{t.role}</div>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-400">
                      <div className="line-clamp-1 max-w-xs text-slate-300 font-sub">
                        &ldquo;{t.quote}&rdquo;
                      </div>
                      <div className="text-[#FEC44F] mt-0.5">
                        {t.duration || '0:42'} {t.video_url ? '• Video Linked' : ''}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditor('testimonials', idx)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-[#FEC44F] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeTestimonial(idx)}
                          className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 cursor-pointer"
                          title="Delete testimonial"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {activeTab === 'team' &&
                teamList.map((member, idx) => (
                  <tr key={member.id} className="hover:bg-neutral-900/40 transition-colors">
                    <td className="py-3 px-4 w-20">
                      <img
                        src={member.avatar_url}
                        alt={member.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#FEC44F]"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-heading font-bold text-sm text-white">
                        {member.name}
                      </div>
                      <div className="text-slate-400 mt-0.5">{member.role}</div>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-400 truncate max-w-xs">
                      {member.linkedin_url || '—'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditor('team', idx)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-[#FEC44F] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeTeamMember(idx)}
                          className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 cursor-pointer"
                          title="Delete team member"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* EDIT MODAL WITH IMAGE / PDF / VIDEO UPLOAD OPTIONS */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setEditing(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#111111] border border-neutral-800 shadow-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#FEC44F] font-bold">
                  EDIT RECORD
                </span>
                <h2 className="text-xl font-bold text-white font-heading mt-0.5">
                  {editing.tab === 'hero' && 'Hero Slider Item'}
                  {editing.tab === 'partners' && 'Partner Logo'}
                  {editing.tab === 'gallery' && 'Gallery Photo'}
                  {editing.tab === 'training' && 'Training Program'}
                  {editing.tab === 'testimonials' && 'Testimonial Item'}
                  {editing.tab === 'team' && 'Founder / Team Member'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {uploadWarning && (
              <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-700/70 text-amber-200 text-xs">
                {uploadWarning}
              </div>
            )}

            {/* EDIT HERO SLIDE */}
            {editing.tab === 'hero' && config.heroSlides[editing.index] && (() => {
              const idx = editing.index;
              const slide = config.heroSlides[idx];
              return (
                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Heading</label>
                    <input
                      type="text"
                      value={slide.heading}
                      onChange={(e) => updateSlide(idx, { heading: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Description Text</label>
                    <textarea
                      rows={3}
                      value={slide.text}
                      onChange={(e) => updateSlide(idx, { text: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Button Label</label>
                      <input
                        type="text"
                        value={slide.buttonLabel}
                        onChange={(e) => updateSlide(idx, { buttonLabel: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Button Link</label>
                      <input
                        type="text"
                        value={slide.buttonHref}
                        onChange={(e) => updateSlide(idx, { buttonHref: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-sm font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Square Image (URL or Upload Image)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={slide.image}
                        onChange={(e) => updateSlide(idx, { image: e.target.value })}
                        className="flex-1 px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-xs font-mono"
                      />
                      <label className="px-4 py-2 rounded-xl bg-[#FEC44F] hover:bg-amber-400 text-black text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) readFileAsDataUrl(f, (url) => updateSlide(idx, { image: url }), setUploadWarning);
                          }}
                        />
                      </label>
                    </div>
                    {slide.image && (
                      <div className="mt-3 w-32 h-32 rounded-2xl bg-black border border-neutral-800 p-2 flex items-center justify-center overflow-hidden">
                        <img src={slide.image} alt={slide.heading} className="max-h-full max-w-full object-contain" />
                      </div>
                    )}
                  </div>
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(slide.isCutout)}
                      onChange={(e) => updateSlide(idx, { isCutout: e.target.checked })}
                      className="accent-[#FEC44F]"
                    />
                    <span>Transparent drone cutout mode (object-contain)</span>
                  </label>
                </div>
              );
            })()}

            {/* EDIT PARTNER LOGO */}
            {editing.tab === 'partners' && config.partners[editing.index] && (() => {
              const idx = editing.index;
              const partner = config.partners[idx];
              return (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Partner Name</label>
                      <input
                        type="text"
                        value={partner.name}
                        onChange={(e) => updatePartner(idx, { name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Subtitle / Role</label>
                      <input
                        type="text"
                        value={partner.subtitle || ''}
                        onChange={(e) => updatePartner(idx, { subtitle: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Partner Logo (URL or Upload Image)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={partner.logo_url}
                        onChange={(e) => updatePartner(idx, { logo_url: e.target.value })}
                        className="flex-1 px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-xs font-mono"
                      />
                      <label className="px-4 py-2 rounded-xl bg-[#FEC44F] hover:bg-amber-400 text-black text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Logo</span>
                        <input
                          type="file"
                          accept="image/*,.svg"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) readFileAsDataUrl(f, (url) => updatePartner(idx, { logo_url: url }), setUploadWarning);
                          }}
                        />
                      </label>
                    </div>
                    {partner.logo_url && (
                      <div className="mt-3 w-48 h-20 rounded-2xl bg-white p-2 flex items-center justify-center overflow-hidden">
                        <img src={partner.logo_url} alt={partner.name} className="max-h-full max-w-full object-contain" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* EDIT GALLERY ITEM */}
            {editing.tab === 'gallery' && config.gallery[editing.index] && (() => {
              const idx = editing.index;
              const item = config.gallery[idx];
              return (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Photo Title</label>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => updateGallery(idx, { title: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Category</label>
                      <input
                        type="text"
                        value={item.category}
                        onChange={(e) => updateGallery(idx, { category: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-[#FEC44F] text-sm font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Caption</label>
                    <input
                      type="text"
                      value={item.caption || ''}
                      onChange={(e) => updateGallery(idx, { caption: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Gallery Image (URL or Upload Image)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={item.image_url}
                        onChange={(e) => updateGallery(idx, { image_url: e.target.value })}
                        className="flex-1 px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-xs font-mono"
                      />
                      <label className="px-4 py-2 rounded-xl bg-[#FEC44F] hover:bg-amber-400 text-black text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) readFileAsDataUrl(f, (url) => updateGallery(idx, { image_url: url }), setUploadWarning);
                          }}
                        />
                      </label>
                    </div>
                    {item.image_url && (
                      <div className="mt-3 aspect-[16/9] max-w-xs rounded-2xl bg-black border border-neutral-800 overflow-hidden">
                        <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* EDIT TRAINING PROGRAM (IMAGE + PDF UPLOAD) */}
            {editing.tab === 'training' && config.trainingPrograms[editing.index] && (() => {
              const idx = editing.index;
              const prog = config.trainingPrograms[idx];
              return (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Program Title</label>
                      <input
                        type="text"
                        value={prog.title}
                        onChange={(e) => updateTraining(idx, { title: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">URL Slug</label>
                      <input
                        type="text"
                        value={prog.slug}
                        onChange={(e) => updateTraining(idx, { slug: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-neutral-800 text-white text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Duration</label>
                      <input
                        type="text"
                        value={prog.duration}
                        onChange={(e) => updateTraining(idx, { duration: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-[#FEC44F] text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Eligibility</label>
                      <input
                        type="text"
                        value={prog.eligibility}
                        onChange={(e) => updateTraining(idx, { eligibility: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Subtitle</label>
                    <input
                      type="text"
                      value={prog.subtitle}
                      onChange={(e) => updateTraining(idx, { subtitle: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={prog.description}
                      onChange={(e) => updateTraining(idx, { description: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Key Bullet Points (comma-separated)</label>
                    <input
                      type="text"
                      value={(prog.specs || []).join(', ')}
                      onChange={(e) =>
                        updateTraining(idx, {
                          specs: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                    />
                  </div>

                  {/* IMAGE UPLOAD + URL */}
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Program Image (URL or Upload Image)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={prog.image_url}
                        onChange={(e) => updateTraining(idx, { image_url: e.target.value })}
                        className="flex-1 px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-xs font-mono"
                      />
                      <label className="px-4 py-2 rounded-xl bg-[#FEC44F] hover:bg-amber-400 text-black text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) readFileAsDataUrl(f, (url) => updateTraining(idx, { image_url: url }), setUploadWarning);
                          }}
                        />
                      </label>
                    </div>
                    {prog.image_url && (
                      <div className="mt-2.5 aspect-[16/9] max-w-[220px] rounded-xl bg-black border border-neutral-800 overflow-hidden">
                        <img src={prog.image_url} alt={prog.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>

                  {/* PDF BROCHURE UPLOAD + URL */}
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Syllabus PDF / Brochure (URL or Upload PDF)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={prog.brochure_url}
                        onChange={(e) => updateTraining(idx, { brochure_url: e.target.value })}
                        placeholder="/assets/brochures/..."
                        className="flex-1 px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-xs font-mono"
                      />
                      <label className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0">
                        <FileText className="w-3.5 h-3.5" />
                        <span>Upload PDF</span>
                        <input
                          type="file"
                          accept=".pdf,application/pdf"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) readFileAsDataUrl(f, (url) => updateTraining(idx, { brochure_url: url }), setUploadWarning);
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* EDIT TESTIMONIAL */}
            {editing.tab === 'testimonials' && config.testimonials[editing.index] && (() => {
              const idx = editing.index;
              const t = config.testimonials[idx];
              return (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Author Name</label>
                      <input
                        type="text"
                        value={t.author}
                        onChange={(e) => updateTestimonial(idx, { author: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Role / Organization</label>
                      <input
                        type="text"
                        value={t.role}
                        onChange={(e) => updateTestimonial(idx, { role: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Quote</label>
                    <textarea
                      rows={3}
                      value={t.quote}
                      onChange={(e) => updateTestimonial(idx, { quote: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Portrait Photo (URL or Upload Image)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={t.avatar_url}
                        onChange={(e) => updateTestimonial(idx, { avatar_url: e.target.value })}
                        className="flex-1 px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-xs font-mono"
                      />
                      <label className="px-4 py-2 rounded-xl bg-[#FEC44F] hover:bg-amber-400 text-black text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) readFileAsDataUrl(f, (url) => updateTestimonial(idx, { avatar_url: url }), setUploadWarning);
                          }}
                        />
                      </label>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Video Duration</label>
                      <input
                        type="text"
                        value={t.duration || ''}
                        onChange={(e) => updateTestimonial(idx, { duration: e.target.value })}
                        placeholder="0:42"
                        className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-[#FEC44F] text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Video MP4 (URL or Upload)</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={t.video_url || ''}
                          onChange={(e) => updateTestimonial(idx, { video_url: e.target.value })}
                          className="flex-1 px-3 py-2 rounded-xl bg-black border border-neutral-800 text-white text-xs font-mono"
                        />
                        <label className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0">
                          <Video className="w-3.5 h-3.5" />
                          <span>Upload Video</span>
                          <input
                            type="file"
                            accept="video/mp4,video/webm,video/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) readFileAsDataUrl(f, (url) => updateTestimonial(idx, { video_url: url }), setUploadWarning);
                            }}
                          />
                        </label>
                      </div>
                      {t.video_url && (
                        <div className="mt-2.5 aspect-[16/9] max-w-[240px] rounded-xl bg-black border border-neutral-800 overflow-hidden">
                          <video src={t.video_url} controls className="w-full h-full object-cover" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* EDIT TEAM MEMBER */}
            {editing.tab === 'team' && teamList[editing.index] && (() => {
              const idx = editing.index;
              const member = teamList[idx];
              return (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Full Name</label>
                      <input
                        type="text"
                        value={member.name}
                        onChange={(e) => updateTeam(idx, { name: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Role / Designation</label>
                      <input
                        type="text"
                        value={member.role}
                        onChange={(e) => updateTeam(idx, { role: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">LinkedIn URL</label>
                    <input
                      type="text"
                      value={member.linkedin_url || ''}
                      onChange={(e) => updateTeam(idx, { linkedin_url: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">Portrait Image (URL or Upload Image)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={member.avatar_url}
                        onChange={(e) => updateTeam(idx, { avatar_url: e.target.value })}
                        className="flex-1 px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-white text-xs font-mono"
                      />
                      <label className="px-4 py-2 rounded-xl bg-[#FEC44F] hover:bg-amber-400 text-black text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) readFileAsDataUrl(f, (url) => updateTeam(idx, { avatar_url: url }), setUploadWarning);
                          }}
                        />
                      </label>
                    </div>
                    {member.avatar_url && (
                      <div className="mt-3">
                        <img
                          src={member.avatar_url}
                          alt={member.name}
                          className="w-20 h-20 rounded-full object-cover border-2 border-[#FEC44F]"
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

            <div className="pt-4 border-t border-neutral-800 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-slate-300 text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={closeAndSave}
                className="px-6 py-2.5 rounded-xl bg-[#FEC44F] hover:bg-amber-400 text-black text-xs font-bold font-heading uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save &amp; Done</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
