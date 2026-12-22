'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { authClient, getDashboardPath } from '@/lib/auth';

interface MeUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
}

export function Navbar() {
  const router = useRouter();
  const queryClient = useQueryClient();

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
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/first-bench-icon.svg"
            alt="First Bench"
            width={28}
            height={28}
          />
          <span className="font-bold text-gray-900">First Bench</span>
        </Link>

        <nav className="flex items-center gap-5 text-sm text-gray-700">
          <Link href="/courses" className="hover:text-gray-900">
            Courses
          </Link>
          <Link href="/about" className="hover:text-gray-900">
            About
          </Link>
          {me ? (
            <>
              <Link
                href={getDashboardPath(me.role)}
                className="font-semibold text-emerald-700"
              >
                Dashboard
              </Link>
              <button type="button" onClick={handleSignOut}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/login">Sign in</Link>
              <Link href="/register" className="font-semibold text-emerald-700">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
