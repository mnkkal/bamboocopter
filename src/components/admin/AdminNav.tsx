'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logoutAction } from '@/app/actions/auth';
import {
  LayoutDashboard,
  Box,
  Layers,
  Inbox,
  LogOut,
  ExternalLink,
  Shield,
  PlusCircle,
  Sparkles,
} from 'lucide-react';

export function AdminNav() {
  const pathname = usePathname();

  // If on login page, don't show admin header
  if (pathname === '/admin/login') {
    return null;
  }

  const navLinks = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/products', label: 'Products', icon: Box },
    { href: '/admin/categories', label: 'Categories', icon: Layers },
    { href: '/admin/cms', label: 'Site CMS', icon: Sparkles },
    { href: '/admin/enquiries', label: 'Enquiries', icon: Inbox },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Brand & Admin Tag */}
          <div className="flex items-center gap-6">
            <Link href="/admin" className="flex items-center gap-3">
              <img
                src="/assets/bamboo-logo.png"
                alt="Bamboo Copter"
                className="h-7 w-auto brightness-110"
              />
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold">
                OPS CONSOLE
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive =
                  link.href === '/admin'
                    ? pathname === '/admin'
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold font-sub transition-colors ${
                      isActive
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Quick actions & Logout */}
          <div className="flex items-center gap-3">
            <Link
              href="/admin/products/new"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 text-black hover:bg-amber-400 text-xs font-bold font-heading uppercase tracking-wider transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>New Product</span>
            </Link>

            <Link
              href="/"
              target="_blank"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors text-xs flex items-center gap-1"
              title="View live website"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-xs">Live Site</span>
            </Link>

            <button
              type="button"
              onClick={async () => {
                await logoutAction();
              }}
              className="p-2 sm:px-3 sm:py-1.5 rounded-lg bg-red-950/40 border border-red-900/50 text-red-400 hover:bg-red-900/50 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Log out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile secondary navigation */}
        <div className="flex md:hidden items-center gap-2 py-2 border-t border-slate-800/60 overflow-x-auto scrollbar-none">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive =
              link.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                  isActive
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}