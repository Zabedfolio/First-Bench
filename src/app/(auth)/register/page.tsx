'use client';

import { useRouter } from 'next/navigation';
import { AuthCard, type AuthDetails } from 'motion-brew/auth-card';
import { getDashboardPath } from '@/lib/auth';

export default function RegisterPage() {
  const router = useRouter();

  async function handleAuthSubmit(_details: AuthDetails) {
    router.push(getDashboardPath('student'));
  }

  async function handleSocial(provider: 'google' | 'apple' | 'github') {
    if (provider !== 'google') {
      throw new Error('Only Google sign-in is enabled');
    }
    router.push(getDashboardPath('student'));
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
