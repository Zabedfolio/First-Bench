'use client';

import { useRouter } from 'next/navigation';
import { AuthCard, type AuthDetails } from 'motion-brew/auth-card';
import { authClient, getDashboardPath } from '@/lib/auth';

export default function RegisterPage() {
  const router = useRouter();

  async function handleAuthSubmit(details: AuthDetails) {
    if (details.mode === 'signin') {
      const { error } = await authClient.signIn.email({
        email: details.email,
        password: details.password,
      });
      if (error) {
        throw new Error(error.message || 'Sign in failed');
      }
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
      throw new Error(error.message || 'Registration failed');
    }

    router.push(getDashboardPath('student'));
    router.refresh();
  }

  async function handleSocial(provider: 'google' | 'apple' | 'github') {
    if (provider !== 'google') {
      throw new Error('Only Google sign-in is enabled');
    }
    const { error } = await authClient.signIn.social({
      provider: 'google',
      callbackURL: getDashboardPath('student'),
    });
    if (error) {
      throw new Error(error.message || 'Google sign-in failed');
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <AuthCard
        defaultMode="signup"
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
