'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export function AdminAuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authorized, setAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    // Login page does not require auth
    if (pathname === '/admin/login') {
      setAuthorized(true);
      return;
    }

    // Check for active admin session token or cookie
    const hasLocalSession =
      typeof window !== 'undefined' &&
      (localStorage.getItem('bc_admin_session')?.startsWith('authenticated') ||
        document.cookie.includes('bc_admin_session=authenticated'));

    if (hasLocalSession) {
      setAuthorized(true);
      return;
    }

    // Not authenticated -> redirect to login
    setAuthorized(false);
    router.replace('/admin/login');
  }, [pathname, router]);

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (authorized === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#000000] text-slate-400 font-mono text-xs">
        <span className="w-4 h-4 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mr-2.5" />
        Verifying Security Credentials...
      </div>
    );
  }

  if (!authorized) {
    return null;
  }

  return <>{children}</>;
}
