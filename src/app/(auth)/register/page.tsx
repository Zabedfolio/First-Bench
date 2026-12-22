'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AuthCard, type AuthDetails } from 'motion-brew/auth-card';
import { BrandBridge } from 'motion-brew/brand-bridge';
import { VerifyFlow, type VerifyStage } from 'motion-brew/verify-flow';
import { authClient, getDashboardPath } from '@/lib/auth';

export default function RegisterPage() {
  const router = useRouter();
  const [verifyStage, setVerifyStage] = useState<VerifyStage>('waiting');

  async function handleAuthSubmit(details: AuthDetails) {
    setVerifyStage('checking');
    if (details.mode === 'signin') {
      const { error } = await authClient.signIn.email({
        email: details.email,
        password: details.password,
      });
      if (error) {
        setVerifyStage('waiting');
        throw new Error(error.message || 'Sign in failed');
      }
      setVerifyStage('done');
      router.push(getDashboardPath('student'));
      router.refresh();
      return;
    }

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
    router.push(getDashboardPath('student'));
    router.refresh();
  }

  async function handleSocial(provider: 'google' | 'apple' | 'github') {
    if (provider !== 'google') {
      throw new Error('Only Google sign-in is enabled');
    }
    setVerifyStage('checking');
    const { error } = await authClient.signIn.social({
      provider: 'google',
      callbackURL: getDashboardPath('student'),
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
            defaultMode="signup"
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
            title="Student Onboarding"
            description="Create a student account with email or Google."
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
            title="Account Setup"
            provider="Google / Email"
            stage={verifyStage}
            destination="Student Dashboard"
            checks={[
              'Creating student profile',
              'Assigning default role',
              'Preparing seat reservations',
            ]}
          />
        </div>
      </div>
    </div>
  );
}
