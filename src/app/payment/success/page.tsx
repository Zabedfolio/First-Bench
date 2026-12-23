'use client';

import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Footer } from '@/components/shared/Footer';
import { Navbar } from '@/components/shared/Navbar';

function SuccessContent() {
  const searchParams = useSearchParams();
  const tranId = searchParams.get('tranId') || 'FB-20261223-VERIFIED';

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="rounded-2xl border border-emerald-200 bg-white p-8 shadow-sm">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#40E59D]/25 text-emerald-800">
          <CheckCircle2 className="size-7" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-brand-gradient">
          Payment Verified
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Your payment has been confirmed and your cohort seat is reserved
          pending instructor approval.
        </p>
        <p className="mt-4 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 font-mono text-xs text-gray-700">
          Transaction ID: {tranId}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard/student"
            className="rounded-xl bg-[#40E59D] px-5 py-2.5 text-sm font-semibold text-gray-950 transition hover:bg-[#34d38e]"
          >
            Go to Student Dashboard
          </Link>
          <Link
            href="/courses"
            className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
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
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
          <SuccessContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
