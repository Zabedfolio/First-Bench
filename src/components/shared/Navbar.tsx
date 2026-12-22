'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import { TabBar, type TabItem } from '@/components/tab-bar';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/courses', label: 'Courses' },
  { href: '/about', label: 'About' },
];

const MOBILE_TABS: TabItem[] = [
  { id: '', label: 'Home', icon: 'home' },
  { id: 'courses', label: 'Courses', icon: 'search' },
  { id: 'about', label: 'About', icon: 'explore' },
  { id: 'login', label: 'Account', icon: 'profile' },
];

function NavbarContent() {
  const pathname = usePathname();
  const router = useRouter();

  const activeTab =
    pathname === '/'
      ? ''
      : pathname.startsWith('/courses')
        ? 'courses'
        : pathname.startsWith('/about')
          ? 'about'
          : pathname.startsWith('/login') || pathname.startsWith('/register')
            ? 'login'
            : '';

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gray-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/first-bench-icon.svg"
              alt="First Bench"
              width={30}
              height={30}
            />
            <span className="text-base font-bold tracking-tight text-gray-950">
              First Bench
            </span>
            <span className="hidden rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 sm:inline-block">
              Live Cohorts
            </span>
          </Link>

          {/* Center Nav (Desktop) */}
          <nav className="hidden items-center gap-1 rounded-full border border-gray-200/80 bg-gray-50/80 p-1 md:flex">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-white text-gray-950 shadow-xs'
                      : 'text-gray-600 hover:text-gray-950'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="rounded-xl px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-gray-950"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-xl bg-[#40E59D] px-3.5 py-2 text-sm font-semibold text-gray-950 shadow-xs transition hover:bg-[#34d38e] sm:px-4"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Bottom TabBar */}
      <div className="fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 md:hidden">
        <TabBar
          tabs={MOBILE_TABS}
          value={activeTab}
          onChange={(id) => router.push(`/${id}`)}
        />
      </div>
    </>
  );
}

export function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="h-16 w-full border-b border-gray-200/80 bg-white/85" />
      }
    >
      <NavbarContent />
    </Suspense>
  );
}
