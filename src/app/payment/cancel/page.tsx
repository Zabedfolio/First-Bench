'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Navbar } from '@/components/shared/Navbar';

function CancelContent() {
  const searchParams = useSearchParams();
  const tranId = searchParams.get('tranId');

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Payment Cancelled</h1>
        <p className="mt-2 text-sm text-gray-600">
          You cancelled the payment at SSLCommerz. Your pending seat hold has
          been released.
        </p>
        {tranId && (
          <p className="mt-3 rounded-lg bg-gray-50 px-3 py-2 font-mono text-xs text-gray-700">
            Transaction ID: {tranId}
          </p>
        )}
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/courses"
            className="rounded-xl bg-[#40E59D] px-5 py-2.5 text-sm font-semibold text-gray-950 hover:bg-[#34d38e]"
          >
            Back to Courses
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentCancelPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
        <CancelContent />
      </Suspense>
    </div>
  );
}
