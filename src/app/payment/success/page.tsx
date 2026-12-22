'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Navbar } from '@/components/shared/Navbar';

function SuccessContent() {
  const searchParams = useSearchParams();
  const tranId = searchParams.get('tranId');

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="rounded-2xl border border-emerald-200 bg-white p-8 shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#40E59D] text-xl font-bold text-gray-950">
          ✓
        </div>
        <h1 className="mt-4 text-2xl font-bold text-brand-gradient">
          Payment Verified
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Your payment has been verified with SSLCommerz and your enrollment is
          awaiting instructor approval.
        </p>
        {tranId && (
          <p className="mt-3 rounded-lg bg-gray-50 px-3 py-2 font-mono text-xs text-gray-700">
            Transaction ID: {tranId}
          </p>
        )}
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/dashboard/student"
            className="rounded-xl bg-[#40E59D] px-5 py-2.5 text-sm font-semibold text-gray-950 hover:bg-[#34d38e]"
          >
            Go to Dashboard
          </Link>
          <Link
            href="/courses"
            className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Browse Courses
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
