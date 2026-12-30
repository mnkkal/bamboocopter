import {
  SiteCmsConfig,
  HeroSlideConfig,
  PartnerLogoItem,
  GalleryPhotoItem,
  TrainingProgramItem,
  TestimonialEntry,
  TeamMemberEntry,
  TeamGroupEntry,
  QuotationSettings,
} from '../types';

export const CMS_STORAGE_KEY = 'bc_cms_site_v2';
export const CMS_UPDATED_EVENT = 'bc-cms-updated';

export const DEFAULT_HERO_SLIDES: HeroSlideConfig[] = [
  {
    id: 'pramaan-10',
    heading: 'EDUCATE. INNOVATE. ELEVATE.',
    text: 'Flagship Pramaan 10 autonomous heavy-lift drone engineered in India for 10 kg payload drops, extreme high-altitude sorties, and defense logistics.',
    buttonLabel: 'Explore Pramaan 10',
    buttonHref: '/products/pramaan-10',
    image: '/assets/pramaan-10.png',
    imageAlt: 'Bamboo Copter Pramaan 10 Heavy-Lift Autonomous Drone',
    isCutout: true,
  },
  {
    id: 'vernik-pro',
    heading: 'SPEED. PRECISION. CONTROL.',
    text: 'Vernik Pro high-G tactical FPV platform built with Toray 3K carbon trusses, 2500KV brushless stators, and sub-18ms digital HD video.',
    buttonLabel: 'Explore Vernik Pro',
    buttonHref: '/products/vernik-pro',
    image: '/assets/vernik-pro.png',
    imageAlt: 'Bamboo Copter Vernik Pro Tactical FPV Drone',
    isCutout: true,
  },
  {
    id: 'drone-lab',
    heading: 'TURNKEY DRONE LAB ECOSYSTEM.',
    text: 'End-to-end Drone Technology Labs for ATLs, NEP 2020 schools, engineering universities, ITIs, and defence training centres across India.',
    buttonLabel: 'Explore Drone Labs',
    buttonHref: '/drone-lab-setup',
    image: '/assets/drone-lab-clean.jpg',
    imageAlt: 'Bamboo Copter Turnkey Drone Lab Setup',
    isCutout: false,
  },
  {
    id: 'pilot-academy',
    heading: 'TRAIN. BUILD. FLY SOLO.',
    text: 'Structured FPV pilot courses, simulator throttle drills, hands-on Masterweek airframe fabrication sprints, and DGCA certification pathways.',
    buttonLabel: 'Explore Training',
    buttonHref: '/fpv-training',
    image: '/assets/pilot-training-clean.jpg',
    imageAlt: 'Bamboo Copter FPV Pilot Training Session',
    isCutout: false,
  },
];

export const DEFAULT_PARTNERS: PartnerLogoItem[] = [
  {
    id: 'partner-startup-india',
    name: 'Startup India',
    subtitle: 'Recognized Startup',
    logo_url: '/assets/partners/startup-india.jpg',
  },
  {
    id: 'partner-amity',
    name: 'Amity University',
    subtitle: 'Academic Partner',
    logo_url: '/assets/partners/amity-university.jpg',
  },
  {
    id: 'partner-cu',
    name: 'Chandigarh University',
    subtitle: 'University CoE',
    logo_url: '/assets/partners/chandigarh-university.jpg',
  },
  {
    id: 'partner-jmi',
    name: 'Jamia Millia Islamia',
    subtitle: 'Research & Labs',
    logo_url: '/assets/partners/jamia-millia-islamia.jpg',
  },
  {
    id: 'partner-up-police',
    name: 'Uttar Pradesh Police',
    subtitle: 'Institutional Training',
    logo_url: '/assets/partners/up-police.jpg',
  },
  {
    id: 'partner-vymanika',
    name: 'Vymanika Aerospace',
    subtitle: 'Aerospace Partner',
    logo_url: '/assets/partners/vymanika-aerospace.jpg',
  },
  {
    id: 'partner-amidrone',
    name: 'Amidrone',
    subtitle: 'Industry Partner',
    logo_url: '/assets/partners/amidrone.jpg',
  },
  {
    id: 'partner-advect',
    name: 'Advect Skills Pvt. Ltd.',
    subtitle: 'Skill Partner',
    logo_url: '/assets/partners/advect-skills.jpg',
  },
  {
    id: 'partner-dps',
    name: 'Delhi Public School',
    subtitle: 'School Drone Lab',
    logo_url: '/assets/partners/dps.jpg',
  },
  {
    id: 'partner-indus-valley',
    name: 'Indus Valley Public School',
    subtitle: 'STEM Drone Lab',
    logo_url: '/assets/partners/indus-valley-school.jpg',
  },
];

export const DEFAULT_GALLERY: GalleryPhotoItem[] = [
  {
    id: 'gal-1',
    title: 'University Drone Lab Station',
    category: 'Drone Labs',
    image_url: '/assets/drone-lab-clean.jpg',
    caption: 'ESD soldering benches, flight calibration bays & enclosed testing arena.',
  },
  {
    id: 'gal-2',
    title: 'Tactical FPV Field Sortie',
    category: 'Flight Operations',
    image_url: '/assets/pilot-training-clean.jpg',
    caption: 'Live goggle telemetry drills and high-speed gate interception training.',
  },
  {
    id: 'gal-3',
    title: 'Masterweek Hardware Build',
    category: 'Workshops',
    image_url: '/assets/bootcamp-clean.jpg',
    caption: '7-day hands-on airframe fabrication, avionics soldering & tuning sprint.',
  },
  {
    id: 'gal-4',
    title: 'SkyMentor Avionics Review',
    category: 'Mentorship',
    image_url: '/assets/skymentor-clean.jpg',
    caption: 'One-on-one aerospace CAD, ArduPilot tuning & payload engineering.',
  },
  {
    id: 'gal-5',
    title: 'Youth Drone Camp & STEM Arena',
    category: 'STEM Outreach',
    image_url: '/assets/camp.jpg',
    caption: 'Safe indoor prop-guarded drone flying and aero fundamentals.',
  },
  {
    id: 'gal-6',
    title: 'Outdoor Field Readiness Trial',
    category: 'Defense & R&D',
    image_url: '/assets/pilot-training.jpg',
    caption: 'Autonomous endurance validation and encrypted radio link stress testing.',
  },
];

export const DEFAULT_TRAINING_PROGRAMS: TrainingProgramItem[] = [
  {
    id: 'tp-wings-of-india',
    slug: 'wings-of-india-pilot-academy',
    title: 'Wings of India Pilot Academy',
    subtitle: 'DGCA Certified UAV Pilot Training & License',
    description:
      'Comprehensive simulator hours, night-flight safety drills, emergency fail-safe protocols, and official DGCA Remote Pilot Certificate (RPC) readiness.',
    duration: '14 Days / 100+ Sim & Flight Hrs',
    eligibility: '10th Pass+, Valid Govt ID, Min Age 18',
    image_url: '/assets/pilot-training-clean.jpg',
    brochure_url: '/assets/brochures/wings-of-india-syllabus.pdf',
    specs: ['DGCA Compliant RPC Curriculum', 'Simulator + Live Field Sorties', 'Commercial Aerial Survey Readiness'],
  },
  {
    id: 'tp-fpv-tactical',
    slug: 'fpv-drone-pilot-course',
    title: 'Tactical FPV & Acro Flight Course',
    subtitle: 'Sub-18ms HD Goggle Flying & High-G Maneuvers',
    description:
      'Master manual Acro throttle control, gate precision, high-speed target pursuit, and combat field-repair skills on 5-inch carbon interceptors.',
    duration: '10 Days Intensive',
    eligibility: 'Open to Beginners, Cadets & Hobbyists',
    image_url: '/assets/vernik-pro.png',
    brochure_url: '/assets/brochures/fpv-pilot-syllabus.pdf',
    specs: ['Acro Simulator Throttle Mastery', 'Sub-18ms Digital HD Goggle Flights', 'Defence & Perimeter Patrol Drills'],
  },
  {
    id: 'tp-masterweek',
    slug: 'masterweek-hardware-bootcamp',
    title: 'Masterweek Hardware Build Bootcamp',
    subtitle: 'Build, Solder, Flash & Fly Your Own Drone',
    description:
      'Assemble your own modular UAV from bare 3K Toray carbon plates, solder ESC/FC electronics, configure Betaflight/ArduPilot firmware, and take home the rig.',
    duration: '7-Day Practical Sprint',
    eligibility: 'Students (After 12th), Engineering & ITI',
    image_url: '/assets/bootcamp-clean.jpg',
    brochure_url: '/assets/brochures/masterweek-bootcamp-syllabus.pdf',
    specs: ['Keep The Airframe You Assemble', 'Betaflight & ArduPilot Tuning', 'Maiden Flight Safety Certification'],
  },
  {
    id: 'tp-lab-faculty',
    slug: 'drone-lab-faculty-enablement',
    title: 'Institutional Lab & Faculty Enablement',
    subtitle: 'Turnkey ATL, University & Defence Training Track',
    description:
      'Equip faculty and defence instructors to operate turnkey Drone Technology Labs, CAD simulation stations, and indoor safety-net flight arenas.',
    duration: '5-Day Train-the-Trainer',
    eligibility: 'University Faculty, ATL Coordinators, Defence Units',
    image_url: '/assets/drone-lab-clean.jpg',
    brochure_url: '/assets/brochures/drone-lab-syllabus.pdf',
    specs: ['Complete NEP 2020 & ATL Syllabus', 'ESD Bench & Flight Cage Safety', 'Full Annual Curriculum Toolkit'],
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialEntry[] = [
  {
    id: 'test-1',
    quote:
      'Bamboo Copter’s Drone Lab Setup at our engineering institute transformed how students learn aerospace systems. From carbon assembly to PID telemetry, every module is completely hands-on.',
    author: 'Dr. R. Sharma',
    role: 'HOD Aerospace Engineering, Institute of Technology',
    avatar_url: '/assets/testimonials/sharma.jpg',
    duration: '0:42',
    video_url: '/assets/office-visit.mp4',
  },
  {
    id: 'test-2',
    quote:
      'The drone lab has brought real-world innovation into our classrooms. Our students are now building, testing, and competing at national aerospace events.',
    author: 'Prof. Neha Verma',
    role: 'Dean, Innovation & Research',
    avatar_url: '/assets/testimonials/neha.jpg',
    duration: '0:56',
    video_url: '/assets/drone-cad-animation.mp4',
  },
  {
    id: 'test-3',
    quote:
      'Their training and custom drone solutions are highly practical and aligned with real operational requirements. A reliable and capable engineering team.',
    author: 'Mr. Arvind Rao',
    role: 'Senior Operations Advisor',
    avatar_url: '/assets/testimonials/arvind.jpg',
    duration: '0:38',
    video_url: '/assets/office-visit.mp4',
  },
];

export const DEFAULT_TEAM: TeamMemberEntry[] = [
  {
    id: 'team-1',
    name: 'Founder & Chief Architect',
    role: 'Founder & Managing Director',
    avatar_url: '/assets/team/founder-1.jpg',
    linkedin_url: 'https://www.linkedin.com',
  },
  {
    id: 'team-2',
    name: 'Co-Founder & Flight Systems',
    role: 'Head of Avionics & FPV Engineering',
    avatar_url: '/assets/team/founder-2.jpg',
    linkedin_url: 'https://www.linkedin.com',
  },
  {
    id: 'team-3',
    name: 'Academy & Lab Operations Lead',
    role: 'Director — Drone Labs & Training',
    avatar_url: '/assets/testimonials/neha.jpg',
    linkedin_url: 'https://www.linkedin.com',
  },
  {
    id: 'team-4',
    name: 'Aerospace Curriculum Lead',
    role: 'Lead RPAS & Defence Flight Instructor',
    avatar_url: '/assets/testimonials/sharma.jpg',
    linkedin_url: 'https://www.linkedin.com',
  },
];

export const DEFAULT_TEAM_GROUPS: TeamGroupEntry[] = [
  {
    id: 'tg-avionics',
    name: 'Avionics & CAD Engineering',
    department: 'R&D / Airframes',
    headcount: '8 Engineers',
    description:
      'Fusion 360 structural optimization, STM32 H7 flight stacks, ArduPilot/Betaflight PID tuning, and RF link resilience.',
    highlights: ['Toray 3K Carbon Structures', 'Sub-18ms HD Telemetry', 'Custom Payload Mounts'],
  },
  {
    id: 'tg-flight',
    name: 'Flight Ops & RPAS Instructors',
    department: 'Academy / Defense',
    headcount: '6 Instructors',
    description:
      'DGCA-certified Remote Pilot Instructors conducting Acro FPV drills, simulator training, and operational field sorties.',
    highlights: ['DGCA RPC Pathways', 'High-G FPV Mastery', 'Himalayan Field Trials'],
  },
  {
    id: 'tg-labs',
    name: 'Drone Lab & STEM Team',
    department: 'Institutional Labs',
    headcount: '7 Specialists',
    description:
      'Turnkey lab commissioning for schools, ATLs, engineering universities, faculty enablement, and NEP 2020 curriculum kits.',
    highlights: ['50+ Labs Installed', 'ESD Build Workstations', 'Annual STEM Kits'],
  },
  {
    id: 'tg-mfg',
    name: 'Composites & QA Fabrication',
    department: 'Make in India OEM',
    headcount: '9 Technicians',
    description:
      'CNC carbon milling, precision soldiering, automated thrust-stand burn-in testing, and environmental IP validation.',
    highlights: ['100% QC Thrust Tested', 'Modular Quick-Swap Arms', 'Gujarat Assembly Line'],
  },
];

export const DEFAULT_QUOTATION_SETTINGS: QuotationSettings = {
  whatsapp_enabled: true,
  whatsapp_number: '919909012345',
  whatsapp_api_url: '',
  whatsapp_api_token: '',
  whatsapp_greeting: '*BAMBOO COPTER - BASIC QUOTATION REQUEST*',
  email_enabled: true,
  admin_email: 'info@bamboocopter.in',
  from_email: 'noreply@bamboocopter.in',
  email_subject_prefix: 'Bamboo Copter Quotation',
  faqs: [],
};

export const DEFAULT_CMS_CONFIG: SiteCmsConfig = {
  heroSlides: DEFAULT_HERO_SLIDES,
  partners: DEFAULT_PARTNERS,
  gallery: DEFAULT_GALLERY,
  trainingPrograms: DEFAULT_TRAINING_PROGRAMS,
  testimonials: DEFAULT_TESTIMONIALS,
  team: DEFAULT_TEAM,
  teamGroups: DEFAULT_TEAM_GROUPS,
  quotationSettings: DEFAULT_QUOTATION_SETTINGS,
};

export function getClientCmsConfig(): SiteCmsConfig {
  if (typeof window === 'undefined') {
    return DEFAULT_CMS_CONFIG;
  }
  try {
    const raw = window.localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw) return DEFAULT_CMS_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteCmsConfig>;
    return {
      heroSlides:
        Array.isArray(parsed.heroSlides) && parsed.heroSlides.length > 0
          ? parsed.heroSlides
          : DEFAULT_HERO_SLIDES,
      partners:
        Array.isArray(parsed.partners) && parsed.partners.length > 0
          ? parsed.partners
          : DEFAULT_PARTNERS,
      gallery:
        Array.isArray(parsed.gallery) && parsed.gallery.length > 0
          ? parsed.gallery
          : DEFAULT_GALLERY,
      trainingPrograms:
        Array.isArray(parsed.trainingPrograms) && parsed.trainingPrograms.length > 0
          ? parsed.trainingPrograms
          : DEFAULT_TRAINING_PROGRAMS,
      testimonials:
        Array.isArray(parsed.testimonials) && parsed.testimonials.length > 0
          ? parsed.testimonials
          : DEFAULT_TESTIMONIALS,
      team:
        Array.isArray(parsed.team) && parsed.team.length > 0
          ? parsed.team
          : DEFAULT_TEAM,
      teamGroups:
        Array.isArray(parsed.teamGroups) && parsed.teamGroups.length > 0
          ? parsed.teamGroups
          : DEFAULT_TEAM_GROUPS,
      quotationSettings: parsed.quotationSettings
        ? { ...DEFAULT_QUOTATION_SETTINGS, ...parsed.quotationSettings }
        : DEFAULT_QUOTATION_SETTINGS,
    };
  } catch {
    return DEFAULT_CMS_CONFIG;
  }
}

export async function hydrateCmsFromPhpApi(): Promise<SiteCmsConfig | null> {
  if (typeof window === 'undefined') return null;
  try {
    const resp = await fetch('/api/cms.php', {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    });
    if (!resp.ok) return null;
    const contentType = resp.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;
    const json = (await resp.json()) as { success?: boolean; data?: Partial<SiteCmsConfig> };
    if (!json.success || !json.data) return null;

    const merged: SiteCmsConfig = {
      heroSlides:
        Array.isArray(json.data.heroSlides) && json.data.heroSlides.length > 0
          ? json.data.heroSlides
          : DEFAULT_HERO_SLIDES,
      partners:
        Array.isArray(json.data.partners) && json.data.partners.length > 0
          ? json.data.partners
          : DEFAULT_PARTNERS,
      gallery:
        Array.isArray(json.data.gallery) && json.data.gallery.length > 0
          ? json.data.gallery
          : DEFAULT_GALLERY,
      trainingPrograms:
        Array.isArray(json.data.trainingPrograms) && json.data.trainingPrograms.length > 0
          ? json.data.trainingPrograms
          : DEFAULT_TRAINING_PROGRAMS,
      testimonials:
        Array.isArray(json.data.testimonials) && json.data.testimonials.length > 0
          ? json.data.testimonials
          : DEFAULT_TESTIMONIALS,
      team:
        Array.isArray(json.data.team) && json.data.team.length > 0
          ? json.data.team
          : DEFAULT_TEAM,
      teamGroups:
        Array.isArray(json.data.teamGroups) && json.data.teamGroups.length > 0
          ? json.data.teamGroups
          : DEFAULT_TEAM_GROUPS,
      quotationSettings: json.data.quotationSettings
        ? { ...DEFAULT_QUOTATION_SETTINGS, ...json.data.quotationSettings }
        : DEFAULT_QUOTATION_SETTINGS,
    };

    window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(merged));
    window.dispatchEvent(new CustomEvent(CMS_UPDATED_EVENT));
    return merged;
  } catch {
    return null;
  }
}

export function saveClientCmsConfig(nextConfig: SiteCmsConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(nextConfig));
    window.dispatchEvent(new CustomEvent(CMS_UPDATED_EVENT));
  } catch (err) {
    console.error('Failed saving CMS configuration:', err);
  }
}
