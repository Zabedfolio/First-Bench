'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { DownloadButton } from 'motion-brew/download-button';
import { ReceiptButton } from 'motion-brew/receipt-button';
import { Navbar } from '@/components/shared/Navbar';

const ParticleCard = dynamic(
  () => import('motion-brew/particle-card').then((m) => m.ParticleCard),
  { ssr: false }
);

function SuccessContent() {
  const searchParams = useSearchParams();
  const tranId = searchParams.get('tranId') || 'FB-VERIFIED';

  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 py-14">
      <ParticleCard
        color="#14B8A6"
        title="Enrollment Payment Verified"
        description={`Transaction ${tranId} confirmed with SSLCommerz.`}
        cta="Go to Dashboard"
        href="/dashboard/student"
      />

      <div className="flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-gray-200 bg-white p-6">
        <ReceiptButton
          merchant="FIRST BENCH"
          tagline="Course Enrollment Receipt"
          orderId={tranId}
          currency="৳"
          paidLabel="Verified"
          items={[{ qty: 1, name: 'Cohort Seat Reservation', price: 1 }]}
        />
        <DownloadButton
          label="Download Receipt"
          size="120 KB"
          onDownload={async () => {
            const blob = new Blob(
              [`First Bench Receipt\nTransaction ID: ${tranId}\nStatus: Verified\n`],
              { type: 'text/plain' }
            );
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `first-bench-receipt-${tranId}.txt`;
            a.click();
            URL.revokeObjectURL(url);
          }}
        />
        <Link
          href="/courses"
          className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          Browse Courses
        </Link>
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
