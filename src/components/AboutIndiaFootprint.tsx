'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface HubPoint {
  id: string;
  city: string;
  state: string;
  category: 'office' | 'training' | 'trials';
  services: string;
  x: number; // SVG 0..420
  y: number; // SVG 0..460
}

const INDIA_HUBS: HubPoint[] = [
  {
    id: 'ladakh',
    city: 'Leh, Ladakh',
    state: '18,000 ft High-Altitude',
    category: 'trials',
    services: 'Extreme cold-weather sorties, payload drops & endurance field trials.',
    x: 162,
    y: 52,
  },
  {
    id: 'chandigarh',
    city: 'Chandigarh',
    state: 'Punjab / Chandigarh',
    category: 'training',
    services: 'University Drone Labs, STEM workshops & academic partnerships.',
    x: 146,
    y: 112,
  },
  {
    id: 'delhi-ncr',
    city: 'Delhi NCR & Noida',
    state: 'NCR / Uttar Pradesh',
    category: 'training',
    services: 'Amity, Jamia Millia Islamia, DPS, Indus Valley labs & FPV batches.',
    x: 164,
    y: 145,
  },
  {
    id: 'lucknow',
    city: 'Lucknow / UP',
    state: 'Uttar Pradesh',
    category: 'trials',
    services: 'Institutional & law-enforcement drone readiness & tactical FPV training.',
    x: 205,
    y: 170,
  },
  {
    id: 'jaipur',
    city: 'Jaipur',
    state: 'Rajasthan',
    category: 'training',
    services: 'Engineering college drone centres & DIY STEM bootcamps.',
    x: 132,
    y: 172,
  },
  {
    id: 'gujarat-hq',
    city: 'Gujarat HQ',
    state: 'Western Corridor',
    category: 'office',
    services: 'Primary UAV R&D, CAD fabrication, CNC carbon assembly & test range.',
    x: 92,
    y: 224,
  },
  {
    id: 'guwahati',
    city: 'Guwahati',
    state: 'Assam / Northeast',
    category: 'training',
    services: 'Regional drone workshops, campus labs & survey deployment training.',
    x: 330,
    y: 170,
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    category: 'training',
    services: 'Avionics engineering collaboration & enterprise drone pilot support.',
    x: 166,
    y: 356,
  },
];

// Clean stylized India boundary silhouette aligned to SVG 420x460 coordinates
const INDIA_SILHOUETTE_PATH =
  'M158,18 L186,28 L194,54 L182,76 L194,96 L186,120 L212,140 L246,154 L274,158 L294,148 L322,152 L352,144 L378,158 L368,184 L350,206 L332,202 L322,184 L298,186 L284,204 L270,224 L252,250 L232,268 L210,298 L186,336 L176,374 L162,418 L148,408 L138,372 L126,330 L114,284 L106,246 L72,238 L62,216 L84,198 L78,176 L104,148 L122,118 L136,84 L132,52 L144,30 Z';

export const AboutIndiaFootprint: React.FC = () => {
  const [selectedHub, setSelectedHub] = useState<HubPoint>(INDIA_HUBS[5]); // Gujarat HQ

  const hq = INDIA_HUBS[5];

  return (
    <section
      id="pan-india-services"
      className="py-20 sm:py-28 bg-[#000000] text-white border-b border-neutral-800 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Editorial Title, Categories & Active City Card (Droneverse Footprint Style) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#FEC44F] block mb-3">
                OUR FOOTPRINT // PAN-INDIA SERVICES
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight leading-[1.08]">
                Across India, <br />
                from HQ to 18,000 ft.
              </h2>
              <p className="mt-3 text-sm text-neutral-400 font-sub leading-relaxed">
                Click any hub on the map to explore Bamboo Copter&apos;s drone labs, pilot training deployments, and field testing reach.
              </p>
            </div>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-[#FEC44F] mt-1 shrink-0 shadow-[0_0_10px_#FEC44F]" />
                <div>
                  <div className="font-heading font-bold text-white">HQ &amp; R&amp;D Fabrication</div>
                  <p className="text-xs text-neutral-400 font-sub mt-0.5">
                    Gujarat HQ • Carbon CAD Manufacturing • Flight Test Arena
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-white mt-1 shrink-0" />
                <div>
                  <div className="font-heading font-bold text-white">Drone Labs &amp; Training Institutes</div>
                  <p className="text-xs text-neutral-400 font-sub mt-0.5">
                    Delhi NCR &bull; Noida &bull; Chandigarh &bull; Jaipur &bull; Guwahati &bull; Bengaluru
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full border-2 border-[#FEC44F] bg-black mt-1 shrink-0" />
                <div>
                  <div className="font-heading font-bold text-white">Field Trials &amp; Tactical Readiness</div>
                  <p className="text-xs text-neutral-400 font-sub mt-0.5">
                    Leh, Ladakh (18,000 ft) &bull; Uttar Pradesh Institutional Deployments
                  </p>
                </div>
              </div>
            </div>

            {/* Active Hub Details Card */}
            <motion.div
              key={selectedHub.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="p-5 rounded-2xl bg-[#0e0e0e] border border-[#FEC44F]/40 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-heading font-bold text-white">{selectedHub.city}</span>
                <span className="text-[10px] font-mono uppercase text-[#FEC44F] font-semibold">
                  {selectedHub.state}
                </span>
              </div>
              <p className="text-xs text-neutral-300 font-sub leading-relaxed">
                {selectedHub.services}
              </p>
            </motion.div>
          </div>

          {/* Right Side: Dark Tactical Grid + Interactive India Map */}
          <div className="lg:col-span-7">
            <div
              className="relative rounded-3xl bg-[#090909] border border-neutral-800 p-4 sm:p-8 overflow-hidden"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
              }}
            >
              <svg viewBox="0 0 420 440" className="w-full max-w-[540px] mx-auto h-auto">
                {/* India Map Silhouette */}
                <path
                  d={INDIA_SILHOUETTE_PATH}
                  fill="rgba(254, 196, 79, 0.05)"
                  stroke="rgba(254, 196, 79, 0.28)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />

                {/* Connecting Vector Lines from HQ to Pan-India Hubs */}
                {INDIA_HUBS.filter((h) => h.id !== hq.id).map((hub) => {
                  const isActive = selectedHub.id === hub.id;
                  return (
                    <line
                      key={`line-${hub.id}`}
                      x1={hq.x}
                      y1={hq.y}
                      x2={hub.x}
                      y2={hub.y}
                      stroke={isActive ? '#FEC44F' : 'rgba(254, 196, 79, 0.28)'}
                      strokeWidth={isActive ? '1.8' : '1'}
                      strokeDasharray={isActive ? undefined : '3 3'}
                    />
                  );
                })}

                {/* Clickable Hub Pins */}
                {INDIA_HUBS.map((hub) => {
                  const isSelected = selectedHub.id === hub.id;
                  const fill =
                    hub.category === 'office'
                      ? '#FEC44F'
                      : hub.category === 'trials'
                      ? '#000000'
                      : '#FFFFFF';
                  const stroke = hub.category === 'trials' ? '#FEC44F' : '#FEC44F';

                  return (
                    <g
                      key={hub.id}
                      onClick={() => setSelectedHub(hub)}
                      onMouseEnter={() => setSelectedHub(hub)}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <circle
                          cx={hub.x}
                          cy={hub.y}
                          r="13"
                          fill="#FEC44F"
                          fillOpacity="0.22"
                        />
                      )}
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r={isSelected ? '6' : '4.5'}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth="2"
                      />
                      <text
                        x={hub.x + (hub.id === 'gujarat-hq' || hub.id === 'jaipur' ? -8 : 8)}
                        y={hub.y + 3}
                        textAnchor={hub.id === 'gujarat-hq' || hub.id === 'jaipur' ? 'end' : 'start'}
                        fill={isSelected ? '#FEC44F' : '#D4D4D8'}
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight={isSelected ? 'bold' : 'normal'}
                      >
                        {hub.city}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
