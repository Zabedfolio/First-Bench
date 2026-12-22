'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AccountMenu } from 'motion-brew/account-menu';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { apiFetch } from '@/lib/api';
import { authClient, getDashboardPath } from '@/lib/auth';

interface MeUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
  avatarUrl?: string;
}

export function Navbar() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [menuOpen, setMenuOpen] = useState(false);

  const { data: me } = useQuery({
    queryKey: ['auth-me'],
    queryFn: () => apiFetch<MeUser>('/auth/me').then((r) => r.data),
    retry: false,
  });

  async function handleSignOut() {
    await authClient.signOut();
    queryClient.removeQueries({ queryKey: ['auth-me'] });
    router.push('/');
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/first-bench-icon.svg"
            alt="First Bench"
            width={30}
            height={30}
          />
          <span className="text-lg font-bold tracking-tight text-gray-900">
            First Bench
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-gray-700 md:flex">
          <Link href="/courses" className="hover:text-emerald-700">
            Courses
          </Link>
          <Link href="/about" className="hover:text-emerald-700">
            About
          </Link>
          <Link href="/showcase" className="hover:text-emerald-700">
            Showcase
          </Link>
          {me ? (
            <AccountMenu
              name={me.name}
              handle={me.email}
              avatar={me.avatarUrl}
              storage={null}
              workspaces={[
                {
                  id: me.role,
                  name: 'First Bench',
                  plan: me.role,
                  color: '#40E59D',
                },
              ]}
              defaultWorkspace={me.role}
              onProfile={() => router.push(getDashboardPath(me.role))}
              onSettings={() => router.push(getDashboardPath(me.role))}
              onSignOut={handleSignOut}
            />
          ) : (
            <>
              <Link href="/login" className="hover:text-emerald-700">
                Sign in
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-[#40E59D] px-3.5 py-1.5 font-semibold text-gray-950 transition hover:bg-[#34d38e]"
              >
                Get started
              </Link>
            </>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-sm font-medium text-gray-700 md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-gray-700">
            <Link href="/courses" onClick={() => setMenuOpen(false)}>
              Courses
            </Link>
            <Link href="/about" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <Link href="/showcase" onClick={() => setMenuOpen(false)}>
              Showcase
            </Link>
            {me ? (
              <>
                <Link
                  href={getDashboardPath(me.role)}
                  onClick={() => setMenuOpen(false)}
                  className="font-semibold text-emerald-700"
                >
                  Dashboard ({me.role})
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="text-left text-gray-600"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMenuOpen(false)}>
                  Sign in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="font-semibold text-emerald-700"
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
