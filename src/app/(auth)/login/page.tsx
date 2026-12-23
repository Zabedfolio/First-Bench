'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { AuthCard, type AuthDetails } from 'motion-brew/auth-card';
import { getDashboardPath, getSafeNextUrl } from '@/lib/auth';

function inferRoleFromEmail(email: string): 'student' | 'instructor' | 'admin' {
  const lower = email.toLowerCase();
  if (lower.includes('admin')) return 'admin';
  if (lower.includes('instructor')) return 'instructor';
  return 'student';
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get('next');

  async function handleAuthSubmit(details: AuthDetails) {
    const role =
      details.mode === 'signup' ? 'student' : inferRoleFromEmail(details.email);
    router.push(getSafeNextUrl(nextParam, role));
  }

  async function handleSocial(provider: 'google' | 'apple' | 'github') {
    if (provider !== 'google') {
      throw new Error('Only Google sign-in is enabled');
    }
    router.push(getSafeNextUrl(nextParam, 'student'));
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <AuthCard
        defaultMode="signin"
        className="[&_div.mt-4.flex.gap-2>button:nth-child(2)]:hidden"
        logo={
          <img
            src="/first-bench-icon.svg"
            alt="First Bench"
            width={36}
            height={36}
          />
        }
        onSubmit={handleAuthSubmit}
        onSocial={handleSocial}
      />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <LoginContent />
    </Suspense>
  );
}
