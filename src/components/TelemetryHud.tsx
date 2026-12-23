'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Volume2, VolumeX, Sun, Moon, Signal } from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import { useTheme } from '../context/ThemeContext';

export const TelemetryHud: React.FC = () => {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const { theme, toggleTheme } = useTheme();
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toISOString().substring(11, 19) + ' UTC');
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleToggleSound = () => {
    const state = sounds.toggle();
    setAudioEnabled(state);
  };

  const handleToggleTheme = () => {
    sounds.playBlip(750, 0.04);
    toggleTheme();
  };

  return (
    <div className="w-full bg-slate-50 dark:bg-[#000000] border-b border-slate-200 dark:border-slate-800/80 px-4 py-1 text-[11px] font-mono text-slate-600 dark:text-slate-400 select-none overflow-hidden z-50 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Minimal Certified Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
            </span>
            <span>DGCA CERTIFIED</span>
          </div>

          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>

          <div className="hidden sm:flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
            <Signal className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
            <span>SAT 26 GNSS</span>
          </div>
        </div>

        {/* Center: Live UTC Clock */}
        <div className="hidden md:flex items-center gap-2">
          <span className="text-slate-400 dark:text-slate-500">SYS_CLK:</span>
          <span className="text-slate-900 dark:text-slate-200 font-bold">{time || '12:00:00 UTC'}</span>
        </div>

        {/* Right: Theme Toggle & Sound Toggle */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle Button */}
          <button
            onClick={handleToggleTheme}
            className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-400 transition-colors cursor-pointer"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3 h-3 text-slate-700" />
                <span className="text-[10px] font-bold">DARK</span>
              </>
            ) : (
              <>
                <Sun className="w-3 h-3 text-amber-400" />
                <span className="text-[10px] font-bold">LIGHT</span>
              </>
            )}
          </button>

          {/* Sound Toggle */}
          <button
            onClick={handleToggleSound}
            className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase transition-colors cursor-pointer border ${
              audioEnabled
                ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-400'
                : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-slate-800'
            }`}
            title="Toggle Audio Feedback"
          >
            {audioEnabled ? <Volume2 className="w-3 h-3 text-amber-600" /> : <VolumeX className="w-3 h-3" />}
            <span>{audioEnabled ? 'SFX' : 'MUTE'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
