'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface HubPoint {
  id: string;
  city: string;
  stateName: string;
  stateCode: string;
  category: 'office' | 'training' | 'trials';
  services: string;
  x: number; // SVG 0..500
  y: number; // SVG 0..560
}

const INDIA_HUBS: HubPoint[] = [
  {
    id: 'ladakh',
    city: 'Leh, Ladakh',
    stateName: 'Ladakh UT (18,000 ft)',
    stateCode: 'LA',
    category: 'trials',
    services: 'Extreme cold-weather high-altitude sorties, payload drops & endurance field trials.',
    x: 196,
    y: 66,
  },
  {
    id: 'chandigarh',
    city: 'Chandigarh / Punjab',
    stateName: 'Punjab & Chandigarh',
    stateCode: 'PB',
    category: 'training',
    services: 'Chandigarh University Drone Centre of Excellence, STEM workshops & pilot bootcamps.',
    x: 162,
    y: 130,
  },
  {
    id: 'delhi-ncr',
    city: 'Delhi NCR & Noida',
    stateName: 'Delhi NCR / Haryana / UP West',
    stateCode: 'DL',
    category: 'training',
    services: 'Amity University, Jamia Millia Islamia, DPS & Indus Valley labs + FPV pilot batches.',
    x: 184,
    y: 170,
  },
  {
    id: 'lucknow',
    city: 'Lucknow / UP',
    stateName: 'Uttar Pradesh',
    stateCode: 'UP',
    category: 'trials',
    services: 'Institutional & Uttar Pradesh Police drone readiness & tactical FPV training.',
    x: 236,
    y: 204,
  },
  {
    id: 'jaipur',
    city: 'Jaipur',
    stateName: 'Rajasthan',
    stateCode: 'RJ',
    category: 'training',
    services: 'Engineering college drone centres, ATL labs & student DIY build sprints.',
    x: 146,
    y: 204,
  },
  {
    id: 'gujarat-hq',
    city: 'Gujarat HQ',
    stateName: 'Gujarat (Primary OEM)',
    stateCode: 'GJ',
    category: 'office',
    services: 'Primary UAV R&D, CAD fabrication, CNC carbon assembly & flight test arena.',
    x: 96,
    y: 266,
  },
  {
    id: 'mumbai-pune',
    city: 'Mumbai & Pune',
    stateName: 'Maharashtra',
    stateCode: 'MH',
    category: 'training',
    services: 'Industrial UAV enterprise deployments, college labs & survey flight demos.',
    x: 144,
    y: 344,
  },
  {
    id: 'guwahati',
    city: 'Guwahati',
    stateName: 'Assam & Northeast',
    stateCode: 'AS',
    category: 'training',
    services: 'Regional drone workshops, campus labs & mountain logistics deployment training.',
    x: 392,
    y: 202,
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    stateName: 'Karnataka',
    stateCode: 'KA',
    category: 'training',
    services: 'Avionics engineering partnerships, AI ISR R&D & commercial RPAS pilot support.',
    x: 184,
    y: 432,
  },
];

// Detailed Multi-State Vector Map of India (SVG viewBox 0 0 500 560)
const INDIA_STATES: Array<{
  code: string;
  name: string;
  d: string;
}> = [
  {
    code: 'JK',
    name: 'Jammu & Kashmir',
    d: 'M140,48 L166,34 L182,56 L174,84 L152,92 L134,76 Z',
  },
  {
    code: 'LA',
    name: 'Ladakh',
    d: 'M166,34 L204,22 L226,46 L216,84 L194,96 L174,84 L182,56 Z',
  },
  {
    code: 'HP',
    name: 'Himachal Pradesh',
    d: 'M152,92 L174,84 L194,96 L186,126 L166,122 Z',
  },
  {
    code: 'PB',
    name: 'Punjab',
    d: 'M134,98 L152,92 L166,122 L152,140 L132,126 Z',
  },
  {
    code: 'UK',
    name: 'Uttarakhand',
    d: 'M186,126 L210,122 L224,146 L202,158 L184,146 Z',
  },
  {
    code: 'HR',
    name: 'Haryana & Delhi NCR',
    d: 'M152,140 L166,122 L186,126 L184,146 L186,174 L164,178 L150,162 Z',
  },
  {
    code: 'RJ',
    name: 'Rajasthan',
    d: 'M132,126 L152,140 L150,162 L164,178 L180,210 L166,240 L122,238 L92,206 L104,162 Z',
  },
  {
    code: 'UP',
    name: 'Uttar Pradesh',
    d: 'M184,146 L202,158 L224,146 L262,166 L284,190 L276,226 L236,232 L204,224 L180,210 L186,174 Z',
  },
  {
    code: 'BR',
    name: 'Bihar',
    d: 'M284,190 L330,192 L334,226 L290,232 L276,226 Z',
  },
  {
    code: 'SK',
    name: 'Sikkim',
    d: 'M336,174 L348,174 L348,192 L336,192 Z',
  },
  {
    code: 'WB',
    name: 'West Bengal',
    d: 'M330,192 L352,190 L356,232 L346,274 L320,264 L328,226 Z',
  },
  {
    code: 'JH',
    name: 'Jharkhand',
    d: 'M282,230 L328,226 L320,264 L276,262 L270,240 Z',
  },
  {
    code: 'AR',
    name: 'Arunachal Pradesh',
    d: 'M374,176 L418,154 L452,168 L442,192 L404,192 L374,194 Z',
  },
  {
    code: 'AS',
    name: 'Assam',
    d: 'M360,196 L404,192 L434,196 L422,222 L384,218 L360,212 Z',
  },
  {
    code: 'ML',
    name: 'Meghalaya',
    d: 'M368,214 L394,216 L392,228 L368,226 Z',
  },
  {
    code: 'NL',
    name: 'Nagaland',
    d: 'M424,200 L446,200 L440,222 L422,220 Z',
  },
  {
    code: 'MN',
    name: 'Manipur',
    d: 'M422,220 L440,222 L434,244 L418,242 Z',
  },
  {
    code: 'MZ',
    name: 'Mizoram',
    d: 'M412,242 L426,244 L420,270 L408,266 Z',
  },
  {
    code: 'TR',
    name: 'Tripura',
    d: 'M394,240 L408,242 L406,262 L392,258 Z',
  },
  {
    code: 'GJ',
    name: 'Gujarat',
    d: 'M62,238 L92,228 L122,238 L126,274 L112,298 L94,296 L74,282 L58,262 Z',
  },
  {
    code: 'MP',
    name: 'Madhya Pradesh',
    d: 'M166,240 L204,224 L236,232 L268,244 L254,288 L194,294 L144,288 L126,274 L122,238 Z',
  },
  {
    code: 'CG',
    name: 'Chhattisgarh',
    d: 'M254,244 L276,246 L282,286 L266,322 L242,312 L244,286 Z',
  },
  {
    code: 'OD',
    name: 'Odisha',
    d: 'M282,262 L320,264 L318,296 L284,328 L266,322 L282,286 Z',
  },
  {
    code: 'MH',
    name: 'Maharashtra',
    d: 'M112,298 L144,288 L194,294 L242,302 L236,340 L186,356 L142,380 L118,354 Z',
  },
  {
    code: 'GA',
    name: 'Goa',
    d: 'M132,378 L144,380 L142,394 L132,392 Z',
  },
  {
    code: 'TG',
    name: 'Telangana',
    d: 'M198,348 L244,334 L258,368 L224,394 L196,384 Z',
  },
  {
    code: 'AP',
    name: 'Andhra Pradesh',
    d: 'M224,394 L258,368 L286,346 L278,386 L246,436 L216,428 Z',
  },
  {
    code: 'KA',
    name: 'Karnataka',
    d: 'M142,380 L186,356 L198,384 L216,428 L192,462 L158,450 L144,412 Z',
  },
  {
    code: 'KL',
    name: 'Kerala',
    d: 'M158,450 L178,456 L186,512 L172,520 L156,482 Z',
  },
  {
    code: 'TN',
    name: 'Tamil Nadu',
    d: 'M178,456 L216,428 L244,442 L228,494 L196,522 L186,512 Z',
  },
];

export const AboutIndiaFootprint: React.FC = () => {
  const [selectedHub, setSelectedHub] = useState<HubPoint>(INDIA_HUBS[5]); // Gujarat HQ
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  const hq = INDIA_HUBS[5];

  return (
    <section
      id="pan-india-services"
      className="py-20 sm:py-28 bg-[#000000] text-white border-b border-neutral-800 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Editorial Title, Legend & Active State/City Card */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#FEC44F] block mb-3">
                OUR FOOTPRINT // STATE-BY-STATE PAN-INDIA SERVICES
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold font-heading tracking-[-0.02em] leading-[1.08]">
                Across India, <br />
                from HQ to 18,000 ft.
              </h2>
              <p className="mt-3 text-sm text-neutral-400 font-sub leading-relaxed">
                Explore any state or strategic hub on the interactive India map to inspect Bamboo Copter&apos;s drone labs, pilot training deployments, and high-altitude test coverage.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-[#FEC44F] mt-1 shrink-0 shadow-[0_0_10px_#FEC44F]" />
                <div>
                  <div className="font-heading font-semibold text-white">HQ &amp; R&amp;D Fabrication</div>
                  <p className="text-xs text-neutral-400 font-sub mt-0.5">
                    Gujarat HQ &bull; Carbon CAD Manufacturing &bull; Flight Test Arena
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-white mt-1 shrink-0" />
                <div>
                  <div className="font-heading font-semibold text-white">Drone Labs &amp; Training Institutes</div>
                  <p className="text-xs text-neutral-400 font-sub mt-0.5">
                    Delhi NCR &bull; Noida &bull; Chandigarh &bull; Jaipur &bull; Mumbai/Pune &bull; Guwahati &bull; Bengaluru
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full border-2 border-[#FEC44F] bg-black mt-1 shrink-0" />
                <div>
                  <div className="font-heading font-semibold text-white">Field Trials &amp; Tactical Readiness</div>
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
              className="p-5 rounded-2xl bg-[#0e0e0e] border border-[#FEC44F]/45 space-y-2 shadow-[0_0_24px_rgba(254,196,79,0.08)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-heading font-bold text-white">{selectedHub.city}</span>
                <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#FEC44F]/15 border border-[#FEC44F]/40 text-[#FEC44F] font-semibold">
                  {selectedHub.stateName}
                </span>
              </div>
              <p className="text-xs text-neutral-300 font-sub leading-relaxed">
                {selectedHub.services}
              </p>
            </motion.div>
          </div>

          {/* Right Side: Detailed Interactive Multi-State Map of India */}
          <div className="lg:col-span-7">
            <div
              className="relative rounded-3xl bg-[#090909] border border-neutral-800 p-4 sm:p-7 overflow-hidden"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            >
              {/* Top-Right Hover State Readout Badge */}
              <div className="flex items-center justify-between mb-2 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                <span className="text-[#FEC44F] font-semibold">
                  REGION: {hoveredState || selectedHub.stateName}
                </span>
                <span>28 STATES &amp; 8 UTs NETWORK</span>
              </div>

              <svg viewBox="0 0 500 545" className="w-full max-w-[540px] mx-auto h-auto">
                {/* Individual State Polygons */}
                <g>
                  {INDIA_STATES.map((st) => {
                    const matchedHub = INDIA_HUBS.find((h) => h.stateCode === st.code);
                    const isSelectedState = selectedHub.stateCode === st.code;
                    const isHovered = hoveredState === st.name;

                    return (
                      <path
                        key={st.code}
                        d={st.d}
                        fill={
                          isSelectedState
                            ? 'rgba(254, 196, 79, 0.24)'
                            : isHovered
                            ? 'rgba(254, 196, 79, 0.14)'
                            : matchedHub
                            ? 'rgba(254, 196, 79, 0.08)'
                            : 'rgba(255, 255, 255, 0.025)'
                        }
                        stroke={
                          isSelectedState
                            ? '#FEC44F'
                            : isHovered
                            ? 'rgba(254, 196, 79, 0.7)'
                            : 'rgba(254, 196, 79, 0.24)'
                        }
                        strokeWidth={isSelectedState ? '1.6' : '0.95'}
                        strokeLinejoin="round"
                        className="transition-colors duration-200 cursor-pointer"
                        onMouseEnter={() => {
                          setHoveredState(st.name);
                          if (matchedHub) setSelectedHub(matchedHub);
                        }}
                        onMouseLeave={() => setHoveredState(null)}
                        onClick={() => {
                          if (matchedHub) setSelectedHub(matchedHub);
                        }}
                      >
                        <title>{st.name}</title>
                      </path>
                    );
                  })}
                </g>

                {/* Island Territories (Lakshadweep & Andaman/Nicobar) */}
                <g fill="rgba(254, 196, 79, 0.16)" stroke="rgba(254, 196, 79, 0.35)" strokeWidth="0.8">
                  <circle cx="116" cy="462" r="2.2" />
                  <circle cx="112" cy="474" r="1.8" />
                  <circle cx="118" cy="486" r="2.0" />
                  <ellipse cx="422" cy="434" rx="3" ry="12" />
                  <ellipse cx="425" cy="462" rx="2.8" ry="10" />
                  <ellipse cx="429" cy="490" rx="2.5" ry="9" />
                </g>

                {/* Curved Signal Arcs from Gujarat HQ to Pan-India Hubs */}
                {INDIA_HUBS.filter((h) => h.id !== hq.id).map((hub) => {
                  const isActive = selectedHub.id === hub.id;
                  const midX = (hq.x + hub.x) / 2;
                  const midY = Math.min(hq.y, hub.y) - 22;
                  return (
                    <path
                      key={`arc-${hub.id}`}
                      d={`M${hq.x},${hq.y} Q${midX},${midY} ${hub.x},${hub.y}`}
                      fill="none"
                      stroke={isActive ? '#FEC44F' : 'rgba(254, 196, 79, 0.25)'}
                      strokeWidth={isActive ? '1.8' : '0.9'}
                      strokeDasharray={isActive ? '5 3' : '3 4'}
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
                  const alignLeft = hub.id === 'gujarat-hq' || hub.id === 'jaipur' || hub.id === 'mumbai-pune';

                  return (
                    <g
                      key={hub.id}
                      onClick={() => setSelectedHub(hub)}
                      onMouseEnter={() => {
                        setSelectedHub(hub);
                        setHoveredState(hub.stateName);
                      }}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <circle cx={hub.x} cy={hub.y} r="14" fill="#FEC44F" fillOpacity="0.22">
                          <animate
                            attributeName="r"
                            values="9;16;9"
                            dur="2.2s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="fill-opacity"
                            values="0.32;0.08;0.32"
                            dur="2.2s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r={isSelected ? '6' : '4.5'}
                        fill={fill}
                        stroke="#FEC44F"
                        strokeWidth="2"
                      />
                      <text
                        x={hub.x + (alignLeft ? -9 : 9)}
                        y={hub.y + 3.5}
                        textAnchor={alignLeft ? 'end' : 'start'}
                        fill={isSelected ? '#FEC44F' : '#E5E5E5'}
                        fontSize="10"
                        fontFamily="Inter, sans-serif"
                        fontWeight={isSelected ? '700' : '500'}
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
