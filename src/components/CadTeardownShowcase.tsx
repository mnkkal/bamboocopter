import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Cpu,
  Layers,
  Activity,
  Zap,
  Sparkles,
  Camera,
  Rotate3d,
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import { ScrollReveal } from './common/ScrollReveal';
import { DroneCanvas3D } from './DroneCanvas3D';

interface CadComponent {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
  specs: string[];
}

const CAD_COMPONENTS: CadComponent[] = [
  {
    id: 'monocoque',
    number: '01',
    name: 'Reinforced 3K Carbon Unibody',
    tagline: 'High-G Maneuver Geometry',
    description:
      'Engineered in Fusion 360 with variable-thickness carbon layups, minimizing dead weight while tolerating up to 9.2G instantaneous aerodynamic deflection.',
    icon: Layers,
    specs: ['Toray 3K Carbon Weave', '340g Dry Monocoque', '0.28 Cd Aerodynamic Drag'],
  },
  {
    id: 'modular-arms',
    number: '02',
    name: 'Modular Quick-Swap Arms',
    tagline: 'Field-Serviceable Arm Trusses',
    description:
      'Isolated arm geometries allowing single-bolt arm swaps in sub-3 minutes under field conditions, reducing depot turnaround times to zero.',
    icon: Activity,
    specs: ['Single-Bolt Quick Release', 'Interlocking Bamboo-Carbon Core', 'Vibration Decoupled'],
  },
  {
    id: 'cg-battery',
    number: '03',
    name: 'Optimized Center of Gravity',
    tagline: 'Low-Polar-Inertia Battery Saddle',
    description:
      'Symmetrically slung ventral battery bay that aligns the vehicle center of gravity precisely with the propeller thrust plane for razor-sharp roll authority.',
    icon: Zap,
    specs: ['CoG Aligned on Thrust Plane', '6S Graphene High-Discharge', 'Quick-Eject Dual Straps'],
  },
  {
    id: 'avionics-airflow',
    number: '04',
    name: 'Isolated Electronics & Airflow',
    tagline: 'NACA Venturi Cooling Stack',
    description:
      'Multi-layer FR4 flight stack floating on silicone dampeners, coupled with dual NACA cooling scoops that channel ram-air across the STM32 H7 CPU and 60A ESCs.',
    icon: Cpu,
    specs: ['STM32 H743 480MHz', 'Dual Gyro Active Filtering', '<18ms Glass-to-Glass'],
  },
  {
    id: 'propulsion',
    number: '05',
    name: '2500KV Brushless Stators',
    tagline: 'Curved N52SH Neodymium Cores',
    description:
      'Hand-wound OFC copper stators with 0.15mm silicon steel laminations delivering 3.8kg peak thrust per motor, paired with high-efficiency tri-blade props.',
    icon: Sparkles,
    specs: ['3.8kg Peak Thrust / Motor', 'Active Regenerative Braking', '160 km/h Intercept Speed'],
  },
  {
    id: 'optics-payload',
    number: '06',
    name: '4K Micro-Gimbal & LiDAR',
    tagline: 'Sub-Millimeter Optical Precision',
    description:
      'Shielded camera housing incorporating a 3-axis brushless micro-gimbal with solid-state Time-of-Flight LiDAR for GPS-denied obstacle sensing.',
    icon: Camera,
    specs: ['4K 60FPS D-Log', '±0.005° Stabilized Jitter', 'Solid-State ToF LiDAR'],
  },
];

export const CadTeardownShowcase: React.FC<{ onOpenConfigurator?: () => void }> = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeComponentIdx, setActiveComponentIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'video' | 'interactive3d'>('video');

  // Ensure continuous playback & cycle highlighted component cleanly with video time
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.play().catch(() => {});

    const handleTimeUpdate = () => {
      const progress = video.currentTime / (video.duration || 28);
      const targetIdx = Math.min(
        Math.floor(progress * CAD_COMPONENTS.length),
        CAD_COMPONENTS.length - 1
      );
      setActiveComponentIdx(targetIdx);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => video.removeEventListener('timeupdate', handleTimeUpdate);
  }, []);

  const activeComp = CAD_COMPONENTS[activeComponentIdx];
  const CompIcon = activeComp.icon;

  return (
    <section
      id="cad-teardown"
      className="py-14 sm:py-16 relative bg-slate-50 dark:bg-[#000000] border-y border-slate-200 dark:border-slate-800 overflow-hidden transition-colors"
    >
      {/* Background Tactical Grid */}
      <div className="absolute inset-0 bg-tactical-grid opacity-50 pointer-events-none" />

      {/* Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[400px] bg-gradient-to-tr from-amber-500/10 dark:from-amber-400/10 via-cyan-500/5 to-transparent blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <ScrollReveal variant="fade-up" duration={0.65}>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight leading-tight">
                DESIGNED IN CAD.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FEC44F] to-amber-500">
                  PROVEN ON MODERN BATTLEFIELDS.
                </span>
              </h2>

              <p className="mt-2 text-slate-600 dark:text-slate-300 font-sub max-w-xl text-xs sm:text-sm leading-relaxed">
                Watch the exploded teardown of our custom 5&quot; tactical FPV interceptor with reinforced Toray 3K carbon trusses and modular avionics.
              </p>
            </div>
          </ScrollReveal>

          {/* Compact View Mode Switcher Pill */}
          <ScrollReveal variant="fade-left" delay={0.1} duration={0.65}>
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm shrink-0">
              <button
                onClick={() => {
                  sounds.playBlip(750, 0.04);
                  setViewMode('video');
                }}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'video'
                    ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-black shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Play className="w-3 h-3" />
                <span>Fusion 360 Video</span>
              </button>

              <button
                onClick={() => {
                  sounds.playBlip(750, 0.04);
                  setViewMode('interactive3d');
                }}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'interactive3d'
                    ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-black shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Rotate3d className="w-3 h-3" />
                <span>3D WebGL</span>
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* Compact Cinema CAD Video / Interactive 3D Viewport */}
        <ScrollReveal variant="scale-up" duration={0.7}>
          <div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-2xl group">
            {viewMode === 'video' ? (
              <>
                <div className="relative aspect-video max-h-[460px] w-full overflow-hidden bg-black flex items-center justify-center">
                  <video
                    ref={videoRef}
                    src="/assets/drone-cad-animation.mp4"
                    poster="/assets/drone-cad-poster.jpg"
                    loop
                    autoPlay
                    muted
                    playsInline
                    className="w-full h-full object-cover filter contrast-105"
                  />
                </div>
              </>
            ) : (
              <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-b from-neutral-900 to-black p-4 flex items-center justify-center">
                <DroneCanvas3D />
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
