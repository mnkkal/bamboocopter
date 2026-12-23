import React from 'react';
import { Metadata } from 'next';
import { AdminNav } from '@/components/admin/AdminNav';
import { AdminAuthGuard } from '@/components/admin/AdminAuthGuard';

export const metadata: Metadata = {
  title: 'Operations Console | Bamboo Copter Administration',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminAuthGuard>
      <div className="min-h-screen bg-[#000000] text-slate-100 flex flex-col font-sans">
        <AdminNav />
        <main className="flex-1">{children}</main>
      </div>
    </AdminAuthGuard>
  );
}