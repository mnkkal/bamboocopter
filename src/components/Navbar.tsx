'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sliders, Sun, Moon, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sounds } from '../utils/soundEffects';
import { useTheme } from '../context/ThemeContext';
import { ConfiguratorModal } from './ConfiguratorModal';

interface NavbarProps {
  onOpenConfigurator?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConfigurator }) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localConfigOpen, setLocalConfigOpen] = useState(false);
  const pathname = usePathname();

  // Hide public navbar inside administrative portal
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const handleConfigClick = () => {
    sounds.playLock();
    if (onOpenConfigurator) {
      onOpenConfigurator();
    } else {
      setLocalConfigOpen(true);
    }
  };

  const handleNavClick = (href: string) => {
    sounds.playBlip(700, 0.04);
    setMobileMenuOpen(false);

    if (href.startsWith('#')) {
      if (pathname === '/') {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      } else {
        window.location.href = `/${href}`;
        return;
      }
    }
  };

  const navLinks: { label: string; href: string; isRoute?: boolean; isSpecial?: boolean }[] = [
    { label: 'Drones', href: '#solutions' },
    { label: 'Training', href: '/fpv-training', isRoute: true },
    { label: 'Drone Labs', href: '/drone-lab-setup', isRoute: true },
    { label: 'Lab Tour', href: '#transitions-3d', isSpecial: true },
    { label: 'About Us', href: '/about', isRoute: true },
    { label: 'Contact', href: '/contact', isRoute: true },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/90 dark:bg-[#000000]/90 border-b border-slate-200/90 dark:border-slate-800/90 transition-colors shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between">
          {/* Brand Logo Only (Official Bamboo Copter Logo) */}
          <Link
            href="/"
            onClick={() => sounds.playBlip(900, 0.04)}
            className="flex items-center group cursor-pointer shrink-0"
            aria-label="Bamboo Copter Home"
          >
            <div className="flex items-center bg-black px-3 py-1.5 rounded-xl border border-slate-900 shadow-sm group-hover:border-amber-500/70 transition-all duration-200">
              <img
                src="/assets/bamboo-logo.png"
                alt="Bamboo Copter"
                height={40}
                style={{ maxHeight: '40px', width: 'auto', display: 'block' }}
                className="h-8 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </div>
          </Link>

          {/* Clean Single-Line Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-sub font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
            {navLinks.map((link) => {
              if (link.isRoute) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => sounds.playBlip(700, 0.04)}
                    className={`transition-colors py-1 ${
                      pathname === link.href
                        ? 'text-amber-600 dark:text-amber-400 font-bold'
                        : 'hover:text-amber-600 dark:hover:text-amber-400'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className={`transition-colors py-1 cursor-pointer flex items-center gap-1.5 ${
                    link.isSpecial
                      ? 'text-amber-600 dark:text-amber-400 font-bold hover:text-amber-700 dark:hover:text-amber-300'
                      : 'hover:text-amber-600 dark:hover:text-amber-400'
                  }`}
                >
                  {link.isSpecial && <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />}
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Tools: Theme Switcher, Configurator, Admin */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* Quick Theme Switcher */}
            <button
              onClick={() => {
                sounds.playBlip(750, 0.04);
                toggleTheme();
              }}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-amber-400 transition-colors cursor-pointer"
              title={`Toggle ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4 text-slate-700" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            {/* Customize CTA Button */}
            <button
              onClick={handleConfigClick}
              className="flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-amber-400 hover:text-amber-600 transition-all cursor-pointer shadow-xs"
            >
              <Sliders className="w-3.5 h-3.5 text-amber-500" />
              <span>Customize</span>
            </button>

            <Link
              href="/contact"
              onClick={() => sounds.playLock()}
              className="px-4 py-2 rounded-xl font-heading text-xs font-bold tracking-wide uppercase bg-slate-900 dark:bg-amber-500 text-white dark:text-black hover:bg-amber-500 hover:text-black dark:hover:bg-amber-400 transition-all cursor-pointer shadow-xs"
            >
              Quotation
            </Link>

            <Link
              href="/admin"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-amber-500 hover:border-amber-400 transition-colors"
              title="Secure Admin Portal"
              aria-label="Admin Portal"
            >
              <Shield className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => {
                sounds.playBlip(750, 0.04);
                toggleTheme();
              }}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            <button
              onClick={() => {
                sounds.playBlip(600, 0.04);
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white/98 dark:bg-[#000000]/98 backdrop-blur-2xl border-b border-slate-200 dark:border-slate-800 px-6 py-5 font-sub"
            >
              <div className="flex flex-col gap-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {navLinks.map((link) => {
                  if (link.isRoute) {
                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-left py-2 border-b border-slate-100 dark:border-slate-800 hover:text-amber-500"
                      >
                        {link.label}
                      </Link>
                    );
                  }

                  return (
                    <button
                      key={link.label}
                      onClick={() => handleNavClick(link.href)}
                      className={`text-left py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between cursor-pointer ${
                        link.isSpecial ? 'text-amber-600 dark:text-amber-400 font-bold' : ''
                      }`}
                    >
                      <span>{link.label}</span>
                      {link.isSpecial && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                          3D
                        </span>
                      )}
                    </button>
                  );
                })}

                <div className="pt-3 flex flex-col gap-2.5">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleConfigClick();
                    }}
                    className="w-full py-2.5 rounded-xl font-mono text-xs font-semibold text-center border border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 cursor-pointer"
                  >
                    Customize Aircraft
                  </button>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 rounded-xl font-heading text-xs font-bold text-center bg-slate-900 dark:bg-amber-500 text-white dark:text-black cursor-pointer"
                  >
                    Request Quotation
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Standalone Configurator Modal when opened from Navbar */}
      <ConfiguratorModal isOpen={localConfigOpen} onClose={() => setLocalConfigOpen(false)} />
    </>
  );
};
