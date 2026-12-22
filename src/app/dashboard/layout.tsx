'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { apiFetch } from '@/lib/api';
import { authClient, getDashboardPath, type UserRole } from '@/lib/auth';

interface MeUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  notificationsOn: boolean;
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: me, isLoading, isError } = useQuery({
    queryKey: ['auth-me'],
    queryFn: () => apiFetch<MeUser>('/auth/me').then((r) => r.data),
    retry: false,
  });

  useEffect(() => {
    if (isError) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }
    if (!me) return;

    const expectedPrefix = getDashboardPath(me.role);
    if (!pathname.startsWith(expectedPrefix)) {
      router.replace(expectedPrefix);
    }
  }, [isError, me, pathname, router]);

  async function handleSignOut() {
    await authClient.signOut();
    queryClient.removeQueries({ queryKey: ['auth-me'] });
    router.push('/login');
  }

  if (isLoading || !me) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 text-sm text-gray-500">
        Loading your dashboard...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 md:flex-row">
      <aside className="w-full border-b border-gray-200 bg-white p-4 md:w-64 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between md:block">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/first-bench-icon.svg"
              alt="First Bench"
              width={28}
              height={28}
            />
            <span className="font-bold text-gray-900">First Bench</span>
          </Link>
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold capitalize text-emerald-800 md:mt-2 md:inline-block">
            {me.role}
          </span>
        </div>

        <div className="mt-4 border-t border-gray-100 pt-4 text-xs text-gray-500">
          <p className="font-semibold text-gray-900">{me.name}</p>
          <p className="truncate">{me.email}</p>
        </div>

        <nav className="mt-4 flex flex-wrap gap-2 text-sm md:flex-col">
          <Link
            href={getDashboardPath(me.role)}
            className="rounded-lg bg-emerald-50 px-3 py-2 font-medium text-emerald-900"
          >
            Overview
          </Link>
          <Link
            href="/courses"
            className="rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100"
          >
            Browse Courses
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="rounded-lg px-3 py-2 text-left font-medium text-red-600 hover:bg-red-50"
          >
            Sign out
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-4 sm:p-8">{children}</main>
    </div>
  );
}
