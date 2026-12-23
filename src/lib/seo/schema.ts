import { Product } from '@/lib/types';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://bamboocopter.in').replace(/\/$/, '');

export const INDIA_SERVICE_CITIES = [
  'Ahmedabad',
  'Gandhinagar',
  'Vadodara',
  'Surat',
  'Rajkot',
  'New Delhi',
  'Gurugram',
  'Noida',
  'Mumbai',
  'Pune',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Jaipur',
  'Lucknow',
  'Chandigarh',
  'Indore',
  'Bhopal',
  'Nagpur',
  'Dehradun',
  'Kochi',
  'Bhubaneswar',
  'Guwahati',
];

export interface FaqEntry {
  question: string;
  answer: string;
  category: 'Drone Labs' | 'FPV & Pilot Training' | 'Drones & Kits' | 'GEO Coverage';
}

export const MASTER_AEO_FAQS: FaqEntry[] = [
  {
    category: 'Drone Labs',
    question: 'How does Bamboo Copter set up a turnkey drone lab in a school, ATL, college, or university in India?',
    answer:
      'Bamboo Copter delivers end-to-end turnkey drone lab setups tailored to Atal Tinkering Labs (ATL), K-12 schools under NEP 2020, ITI & Polytechnic institutes, and engineering universities. Every installation includes ESD soldering workbenches, multirotor and FPV DIY kits (such as the Devika STEM Kit), telemetry & flight simulator stations, indoor anti-impact safety net flight cages, faculty enablement workshops, and structured aerospace curricula.',
  },
  {
    category: 'Drone Labs',
    question: 'What is included in the Bamboo Copter drone lab equipment list?',
    answer:
      'A standard Bamboo Copter drone technology lab includes Toray 3K carbon airframe kits, brushless motors & ESC stacks, STM32 flight controllers, digital/analog FPV goggles and radio transmitters, ESD-safe soldering & multimeter stations, LiPo balance chargers and safety storage, PC flight simulator stations, aerodynamic tool pegboards, and a safety-netted indoor test cage with an H-pad landing marker.',
  },
  {
    category: 'Drone Labs',
    question: 'What determines drone lab setup cost and price in India?',
    answer:
      'Drone lab setup pricing in India depends on workstation capacity (typically 15 to 60+ students per batch), enclosure/safety-net dimensions, hardware mix (educational STEM kits vs. heavy-lift or AI ISR university R&D rigs like Pramaan 10 and Avika Pro), simulator workstations, and multi-year faculty training support. Institutions can request a customized turnkey Lab Setup Blueprint through our procurement desk.',
  },
  {
    category: 'Drone Labs',
    question: 'Does Bamboo Copter provide drone labs and FPV training for Army units, NCC, and defence personnel?',
    answer:
      'Yes. Bamboo Copter engineers ruggedized tactical FPV platforms (Vernik / Vernik Pro), high-altitude cargo rigs (Pramaan 10), and tactical drone training labs supporting high-speed FPV simulator drills, EW-resilient link fundamentals, field arm-swap maintenance, and perimeter reconnaissance exercises for defence units and NCC cadets.',
  },
  {
    category: 'FPV & Pilot Training',
    question: 'What FPV drone training and DGCA pilot courses does Bamboo Copter offer in India?',
    answer:
      'Through Wings of India Pilot Academy and Masterweek Tech Bootcamps, Bamboo Copter offers beginner-to-advanced FPV flying courses, hands-on FPV drone building courses, high-rate FPV simulator training, DGCA-compliant Remote Pilot Certificate (RPC) pathways, student aerospace workshops, and summer drone camps.',
  },
  {
    category: 'FPV & Pilot Training',
    question: 'Can students join a drone course after 12th and build a career in drone technology?',
    answer:
      'Yes. Students after 10th or 12th, ITI/Polytechnic trainees, and engineering undergraduates can enroll in our 7-day Masterweek build sprints, FPV simulator and flying tracks, or DGCA-aligned pilot training to build careers in tactical FPV operations, aerial surveying, agricultural/industrial payload integration, and UAV R&D.',
  },
  {
    category: 'Drones & Kits',
    question: 'Which Made in India drones and DIY drone kits does Bamboo Copter manufacture?',
    answer:
      'Bamboo Copter’s indigenous fleet spans Pramaan 10 (10 kg heavy-lift high-altitude drone), Avika Pro (autonomous AI thermal & 4K ISR platform), Vernik Pro (160 km/h high-G tactical FPV interceptor), Bamboo Breeze Pro (long-range agile FPV platform), Nano Bee (sub-250g ducted micro recon drone), and the Devika STEM Kit (plug-and-play & DIY student engineering kit).',
  },
  {
    category: 'GEO Coverage',
    question: 'Which cities in India can request Bamboo Copter drone lab setups and FPV training?',
    answer:
      'Headquartered in Gujarat with pan-India deployment teams, Bamboo Copter executes turnkey drone lab setups, university workshops, and training programs across Ahmedabad, Gandhinagar, Vadodara, Surat, Delhi NCR, Mumbai, Pune, Bengaluru, Hyderabad, Chennai, Jaipur, Lucknow, Chandigarh, Kolkata, Indore, Bhopal, Dehradun, Kochi, Bhubaneswar, and tier-2 educational hubs nationwide.',
  },
];

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Bamboo Copter',
        alternateName: ['Bamboo Copter Aerospace', 'Wings of India Pilot Academy'],
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/bamboo-logo.png`,
        },
        description:
          'Indigenous Indian drone manufacturer and drone education company specializing in Made-in-India tactical FPV drones, heavy-lift UAVs, turnkey Drone Lab setups for schools, ATLs, engineering colleges & defence, and DGCA-aligned FPV pilot training.',
        slogan: 'Educate. Innovate. Elevate.',
        foundingLocation: {
          '@type': 'Place',
          name: 'Gujarat, India',
        },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'Sales & Lab Infrastructure Procurement',
            email: 'info@bamboocopter.in',
            telephone: '+91-99090-12345',
            areaServed: 'IN',
            availableLanguage: ['English', 'Hindi'],
          },
        ],
        knowsAbout: [
          'Turnkey Drone Lab Setup India',
          'Atal Tinkering Lab (ATL) Drone Kits',
          'NEP 2020 STEM Robotics & UAV Curriculum',
          'FPV Drone Training & Simulator Courses',
          'DGCA Remote Pilot Certificate Preparation',
          'Tactical FPV Interceptors (Vernik Pro)',
          'Heavy-Lift Autonomous Cargo UAVs (Pramaan 10)',
          'AI Thermal Surveillance Drones (Avika Pro)',
          'Micro Ducted Reconnaissance Drones (Nano Bee)',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Bamboo Copter | Drone Lab Setup, FPV Training & Made in India UAVs',
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/products?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

export function buildFaqSchema(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildProductSchema(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: product.name,
        description: product.description || product.summary,
        image: product.primary_image_url.startsWith('http')
          ? product.primary_image_url
          : `${SITE_URL}${product.primary_image_url}`,
        brand: {
          '@type': 'Brand',
          name: 'Bamboo Copter',
        },
        manufacturer: {
          '@id': `${SITE_URL}/#organization`,
        },
        countryOfOrigin: {
          '@type': 'Country',
          name: 'India',
        },
        category: product.badge || 'Unmanned Aerial Vehicle',
        url: `${SITE_URL}/products/${product.slug}`,
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'Top Speed', value: product.speed },
          { '@type': 'PropertyValue', name: 'Operational Range', value: product.range },
          { '@type': 'PropertyValue', name: 'Flight Endurance', value: product.flight_time },
          { '@type': 'PropertyValue', name: 'Payload Capacity', value: product.payload },
          ...product.specifications.slice(0, 8).map((spec) => ({
            '@type': 'PropertyValue',
            name: spec.label,
            value: spec.unit ? `${spec.value} ${spec.unit}` : spec.value,
          })),
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Products',
            item: `${SITE_URL}/products`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.name,
            item: `${SITE_URL}/products/${product.slug}`,
          },
        ],
      },
    ],
  };
}

export function buildServiceBreadcrumbSchema(
  serviceName: string,
  serviceType: string,
  description: string,
  path: string
) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: serviceName,
        serviceType,
        description,
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
        url: `${SITE_URL}${path}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: serviceName,
            item: `${SITE_URL}${path}`,
          },
        ],
      },
    ],
  };
}
