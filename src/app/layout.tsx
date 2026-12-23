import type { Metadata } from 'next';
import '../index.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { TelemetryHud } from '@/components/TelemetryHud';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ScrollFlightDrone } from '@/components/ScrollFlightDrone';
import { DronePreloader } from '@/components/DronePreloader';
import { SITE_URL, buildOrganizationSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: {
    default: 'Bamboo Copter | Drone Lab Setup, FPV Training & Made in India UAVs',
    template: '%s | Bamboo Copter India',
  },
  description:
    'Bamboo Copter is an indigenous Indian drone company offering turnkey Drone Lab setups for schools, ATLs, engineering colleges & defence, FPV & DGCA drone pilot training courses, and Made in India UAVs (Pramaan 10, Avika Pro, Vernik Pro, Bamboo Breeze, Nano Bee).',
  keywords: [
    'Bamboo Copter',
    'drone lab setup',
    'drone lab setup in India',
    'turnkey drone lab',
    'drone lab setup company in India',
    'drone lab for schools',
    'Atal Tinkering Lab drone kit',
    'ATL drone lab',
    'STEM drone lab',
    'drone lab under NEP 2020',
    'drone lab for engineering colleges',
    'drone centre of excellence',
    'drone lab for defence training',
    'FPV training in India',
    'FPV drone pilot course',
    'FPV simulator training',
    'DGCA drone pilot training',
    'made in India drone',
    'indigenous drone manufacturer India',
    'DIY drone kit India',
    'Pramaan 10',
    'Avika Pro',
    'Vernik Pro',
    'Bamboo Breeze',
    'Nano Bee',
  ],
  authors: [{ name: 'Bamboo Copter' }],
  creator: 'Bamboo Copter',
  publisher: 'Bamboo Copter',
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: '/assets/favicon.png', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/assets/favicon.png',
    apple: '/assets/favicon.png',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Bamboo Copter | Drone Lab Setup, FPV Training & Made in India UAVs',
    description:
      'Turnkey Drone Lab setups for schools, ATLs, universities & defence units, FPV & DGCA pilot courses, and indigenous tactical & STEM drones across India.',
    url: '/',
    siteName: 'Bamboo Copter',
    images: [
      {
        url: '/assets/drone-cad-poster.jpg',
        width: 1200,
        height: 630,
        alt: 'Bamboo Copter Made in India Drone & CAD Engineering',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bamboo Copter | Drone Lab Setup & FPV Drone Training India',
    description:
      'Turnkey Drone Labs for schools, ATLs, engineering colleges & defence, FPV pilot courses, and Made in India UAV fleet.',
    images: ['/assets/drone-cad-poster.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Anti-flash inline theme loader script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('bamboo_theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark)) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Sora:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildOrganizationSchema()),
          }}
        />
      </head>
      <body className="min-h-screen bg-white dark:bg-[#000000] text-slate-900 dark:text-slate-100 selection:bg-amber-400 selection:text-black transition-colors duration-250">
        <ThemeProvider>
          {/* Drone-Only Aerospace Pre-Flight Preloader */}
          <DronePreloader />

          {/* Tactical Telemetry Ribbon */}
          <TelemetryHud />

          {/* Global Header Navigation */}
          <Navbar />

          {/* Main Route Content */}
          <main className="flex-1">{children}</main>

          {/* Footer & Mission Dispatch */}
          <Footer />

          {/* Scroll Navigation Companion */}
          <ScrollFlightDrone />
        </ThemeProvider>
      </body>
    </html>
  );
}
