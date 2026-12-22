'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Navbar } from '@/components/shared/Navbar';

function FailContent() {
  const searchParams = useSearchParams();
  const tranId = searchParams.get('tranId');
  const status = searchParams.get('status');

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="rounded-2xl border border-red-200 bg-white p-8 shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-xl font-bold text-red-700">
          !
        </div>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">
          Payment Failed
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          {status === 'refund_required'
            ? 'Your seat hold expired and the course filled up before payment completed. Our team has flagged this transaction for a refund.'
            : 'We could not complete your payment. Any temporary seat hold has been released.'}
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
            Browse Courses
          </Link>
          <Link
            href="/dashboard/student"
            className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentFailPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
        <FailContent />
      </Suspense>
    </div>
  );
}
