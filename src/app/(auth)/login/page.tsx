'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { AuthCard, type AuthDetails } from 'motion-brew/auth-card';
import { apiFetch } from '@/lib/api';
import { authClient, getSafeNextUrl } from '@/lib/auth';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get('next');

  async function handleAuthSubmit(details: AuthDetails) {
    if (details.mode === 'signup') {
      const { error } = await authClient.signUp.email({
        name: details.name || 'Student',
        email: details.email,
        password: details.password,
      });
      if (error) {
        throw new Error(error.message || 'Registration failed');
      }
      router.push(getSafeNextUrl(nextParam, 'student'));
      router.refresh();
      return;
    }

    const { error } = await authClient.signIn.email({
      email: details.email,
      password: details.password,
    });
    if (error) {
      throw new Error(error.message || 'Invalid email or password');
    }

    try {
      const me = await apiFetch<{ role: string }>('/auth/me');
      router.push(getSafeNextUrl(nextParam, me.data.role));
      router.refresh();
    } catch {
      router.push(getSafeNextUrl(nextParam));
      router.refresh();
    }
  }

  async function handleSocial(provider: 'google' | 'apple' | 'github') {
    if (provider !== 'google') {
      throw new Error('Only Google sign-in is enabled');
    }
    const callbackURL = getSafeNextUrl(nextParam);
    const { error } = await authClient.signIn.social({
      provider: 'google',
      callbackURL,
    });
    if (error) {
      throw new Error(error.message || 'Google sign-in failed');
    }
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
