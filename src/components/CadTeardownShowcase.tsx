import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Cpu,
  Layers,
  Activity,
  Zap,
  Sliders,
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

export const CadTeardownShowcase: React.FC<{ onOpenConfigurator?: () => void }> = ({
  onOpenConfigurator,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [activeComponentIdx, setActiveComponentIdx] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(28);
  const [viewMode, setViewMode] = useState<'video' | 'interactive3d'>('video');

  // Handle Video Time Updates
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      if (video.duration) setDuration(video.duration);

      // Auto cycle highlighted component based on video progress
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

  const togglePlay = () => {
    sounds.playBlip(700, 0.04);
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    sounds.playBlip(600, 0.04);
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSpeedChange = (rate: number) => {
    sounds.playBlip(750, 0.04);
    if (!videoRef.current) return;
    videoRef.current.playbackRate = rate;
    setPlaybackRate(rate);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const seekTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = seekTime;
      setCurrentTime(seekTime);
    }
  };

  const handleSelectComponent = (idx: number) => {
    sounds.playLock();
    setActiveComponentIdx(idx);
    if (videoRef.current && videoRef.current.duration) {
      const targetTime = (idx / CAD_COMPONENTS.length) * videoRef.current.duration;
      videoRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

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
                <div className="relative aspect-video max-h-[420px] w-full overflow-hidden bg-black flex items-center justify-center">
                  <video
                    ref={videoRef}
                    src="/assets/drone-cad-animation.mp4"
                    poster="/assets/drone-cad-poster.jpg"
                    loop
                    autoPlay
                    muted={isMuted}
                    playsInline
                    className="w-full h-full object-cover filter contrast-105"
                  />

                  {/* Central Pause Overlay on hover */}
                  <button
                    onClick={togglePlay}
                    className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  >
                    <div className="w-16 h-16 rounded-full bg-slate-900/90 text-white border border-amber-500/80 flex items-center justify-center shadow-xl backdrop-blur-md hover:scale-110 transition-transform">
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1 text-amber-400" />}
                    </div>
                  </button>
                </div>

                {/* Integrated Player Control Deck */}
                <div className="p-4 sm:p-5 bg-[#0a0a0a] border-t border-neutral-800 flex flex-col gap-3 font-mono text-xs select-none">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-slate-400 min-w-8">
                      {Math.floor(currentTime)}s
                    </span>
                    <input
                      type="range"
                      min="0"
                      max={duration || 28}
                      step="0.1"
                      value={currentTime}
                      onChange={handleSeek}
                      className="flex-1 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                    <span className="text-[10px] text-slate-400 min-w-8 text-right">
                      {Math.floor(duration)}s
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={togglePlay}
                        className="p-2 rounded-xl bg-slate-800 text-white hover:bg-amber-500 hover:text-black transition-colors cursor-pointer"
                        title={isPlaying ? 'Pause' : 'Play'}
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>

                      <button
                        onClick={() => {
                          if (videoRef.current) {
                            videoRef.current.currentTime = 0;
                            setCurrentTime(0);
                          }
                        }}
                        className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors cursor-pointer"
                        title="Rewind"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>

                      <button
                        onClick={toggleMute}
                        className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors cursor-pointer"
                        title={isMuted ? 'Unmute' : 'Mute'}
                      >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
                      </button>
                    </div>

                    <div className="flex items-center gap-1 bg-black p-1 rounded-xl border border-neutral-800">
                      {[0.5, 1.0, 1.5].map((rate) => (
                        <button
                          key={rate}
                          onClick={() => handleSpeedChange(rate)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-colors ${
                            playbackRate === rate
                              ? 'bg-amber-500 text-black shadow-xs'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </div>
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
