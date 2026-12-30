'use client';

import React, { useEffect, useState } from 'react';
import { hydrateCmsFromPhpApi } from '@/lib/data/cms';
import { hydrateProductsFromPhpApi } from '@/lib/data/products';
import { HeroExperience } from '@/components/HeroExperience';
import { OurSolutionsSection } from '@/components/OurSolutionsSection';
import { StrategicPartnersSection } from '@/components/StrategicPartnersSection';
import { GallerySection } from '@/components/GallerySection';
import { CadTeardownShowcase } from '@/components/CadTeardownShowcase';
import { ExploreProductsSection } from '@/components/ExploreProductsSection';
import { ReliabilitySection } from '@/components/ReliabilitySection';
import { DroneScrollShowcase } from '@/components/DroneScrollShowcase';
import { CockpitSimulator } from '@/components/CockpitSimulator';
import { EngineeringRoadmap } from '@/components/EngineeringRoadmap';
import { StatsMarquee } from '@/components/StatsMarquee';
import { SeoAeoFaqSection } from '@/components/SeoAeoFaqSection';
import { ConfiguratorModal } from '@/components/ConfiguratorModal';
import { MASTER_AEO_FAQS, buildFaqSchema } from '@/lib/seo/schema';

export default function HomePage() {
  const [configuratorOpen, setConfiguratorOpen] = useState(false);
  const [selectedDrone, setSelectedDrone] = useState('Pramaan 10');

  useEffect(() => {
    hydrateCmsFromPhpApi();
    hydrateProductsFromPhpApi();
  }, []);

  const handleOpenConfigurator = (droneName?: string) => {
    if (droneName) setSelectedDrone(droneName);
    setConfiguratorOpen(true);
  };

  return (
    <>
      {/* 1. Primary Opening Synchronized Photo & Copy Showcase */}
      <HeroExperience
        onOpenConfigurator={handleOpenConfigurator}
        onExploreFleet={() => {
          const el = document.querySelector('#fleet');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onWatchCadTeardown={() => {
          const el = document.querySelector('#cad-teardown');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 2. Our Solutions (insideFPV Spotlight & Gliding Cards Carousel) */}
      <OurSolutionsSection onOpenConfigurator={handleOpenConfigurator} />

      {/* 2b. Strategic Partnerships (Partner Logos Managed in Admin Panel) */}
      <StrategicPartnersSection />

      {/* 2c. Managed Mission & Lab Gallery */}
      <GallerySection />

      {/* 3. CAD Teardown Showcase (Full-Width Cinema Video / 3D WebGL) */}
      <CadTeardownShowcase onOpenConfigurator={() => handleOpenConfigurator()} />

      {/* 4. Plug & Play Drones (3 Products + View More -> Category Catalogue) & Military Use Matrix */}
      <ExploreProductsSection onSelectProduct={handleOpenConfigurator} />

      {/* 5. Configurable Training Programs with Details & Download */}
      <ReliabilitySection onOpenConfigurator={() => handleOpenConfigurator()} />

      {/* 6. Apple-Style Scroll-Scrubbed Drone Lab Walkthrough */}
      <DroneScrollShowcase onOpenConfigurator={handleOpenConfigurator} />

      {/* 7. How We Train Our Trainees Interactive Cockpit */}
      <CockpitSimulator />

      {/* 8. Simple Roadmap to Become a Drone Engineer */}
      <EngineeringRoadmap />

      {/* 10. Endorsements & Continuous Trust Marquee */}
      <StatsMarquee />

      {/* 11. AEO FAQ Knowledge Base & Pan-India GEO Deployment Coverage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqSchema(MASTER_AEO_FAQS)),
        }}
      />
      <SeoAeoFaqSection />

      {/* Interactive Drone Configurator Modal */}
      <ConfiguratorModal
        isOpen={configuratorOpen}
        onClose={() => setConfiguratorOpen(false)}
        initialDrone={selectedDrone}
      />
    </>
  );
}
