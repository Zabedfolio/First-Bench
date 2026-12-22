'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { AuthCard, type AuthDetails } from 'motion-brew/auth-card';
import { BrandBridge } from 'motion-brew/brand-bridge';
import { VerifyFlow, type VerifyStage } from 'motion-brew/verify-flow';
import { apiFetch } from '@/lib/api';
import { authClient, getSafeNextUrl } from '@/lib/auth';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get('next');
  const [verifyStage, setVerifyStage] = useState<VerifyStage>('waiting');

  async function handleAuthSubmit(details: AuthDetails) {
    setVerifyStage('checking');
    if (details.mode === 'signup') {
      const { error } = await authClient.signUp.email({
        name: details.name || 'Student',
        email: details.email,
        password: details.password,
      });
      if (error) {
        setVerifyStage('waiting');
        throw new Error(error.message || 'Registration failed');
      }
      setVerifyStage('done');
      router.push(getSafeNextUrl(nextParam, 'student'));
      router.refresh();
      return;
    }

    const { error } = await authClient.signIn.email({
      email: details.email,
      password: details.password,
    });
    if (error) {
      setVerifyStage('waiting');
      throw new Error(error.message || 'Invalid email or password');
    }

    setVerifyStage('done');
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
    setVerifyStage('checking');
    const callbackURL = getSafeNextUrl(nextParam);
    const { error } = await authClient.signIn.social({
      provider: 'google',
      callbackURL,
    });
    if (error) {
      setVerifyStage('waiting');
      throw new Error(error.message || 'Google sign-in failed');
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-2">
        <div className="flex justify-center">
          <AuthCard
            defaultMode="signin"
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

        <div className="space-y-6">
          <BrandBridge
            title="Connected Sign-In"
            description="First-party Better Auth sessions with Google OAuth support."
            hub={
              <img
                src="/first-bench-icon.svg"
                alt="First Bench"
                width={26}
                height={26}
              />
            }
          />
          <VerifyFlow
            title="Session Verification"
            provider="Google / Email"
            stage={verifyStage}
            destination="First Bench"
            checks={[
              'Validating credentials',
              'Checking account status',
              'Issuing first-party cookie',
            ]}
          />
        </div>
      </div>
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
