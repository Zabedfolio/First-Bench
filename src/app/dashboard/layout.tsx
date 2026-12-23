'use client';

import { BookOpen, LayoutDashboard, LogOut, Shield, UserCheck } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense, type ReactNode } from 'react';

function DashboardLayoutContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const currentRole = pathname.startsWith('/dashboard/admin')
    ? 'admin'
    : pathname.startsWith('/dashboard/instructor')
      ? 'instructor'
      : 'student';

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 md:flex-row">
      <aside className="w-full shrink-0 border-b border-gray-200 bg-white p-5 md:w-64 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between md:block">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/first-bench-icon.svg"
              alt="First Bench"
              width={28}
              height={28}
            />
            <span className="font-bold text-gray-950">First Bench</span>
          </Link>
          <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-emerald-800 md:mt-3">
            {currentRole} workspace
          </span>
        </div>

        <nav className="mt-6 flex flex-wrap gap-1.5 text-sm md:flex-col">
          <Link
            href="/dashboard/student"
            className={`flex items-center gap-2 rounded-xl px-3 py-2 font-medium transition ${
              currentRole === 'student'
                ? 'bg-[#40E59D]/20 font-semibold text-emerald-950'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <LayoutDashboard className="size-4" />
            Student View
          </Link>
          <Link
            href="/dashboard/instructor"
            className={`flex items-center gap-2 rounded-xl px-3 py-2 font-medium transition ${
              currentRole === 'instructor'
                ? 'bg-[#40E59D]/20 font-semibold text-emerald-950'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <UserCheck className="size-4" />
            Instructor View
          </Link>
          <Link
            href="/dashboard/admin"
            className={`flex items-center gap-2 rounded-xl px-3 py-2 font-medium transition ${
              currentRole === 'admin'
                ? 'bg-[#40E59D]/20 font-semibold text-emerald-950'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Shield className="size-4" />
            Admin View
          </Link>

          <div className="my-2 hidden border-t border-gray-100 md:block" />

          <Link
            href="/courses"
            className="flex items-center gap-2 rounded-xl px-3 py-2 font-medium text-gray-600 hover:bg-gray-100"
          >
            <BookOpen className="size-4" />
            Browse Courses
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 font-medium text-gray-600 hover:bg-gray-100"
          >
            <LogOut className="size-4" />
            Back to Home
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-5 sm:p-8">{children}</main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
}
