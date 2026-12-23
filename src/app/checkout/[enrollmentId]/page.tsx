'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Footer } from '@/components/shared/Footer';
import { Navbar } from '@/components/shared/Navbar';
import { MOCK_COURSES, MOCK_STUDENT_ENROLLMENTS } from '@/lib/mockData';

const billingSchema = z.object({
  cusName: z.string().trim().min(2, 'Enter your full name').max(100),
  cusPhone: z.string().trim().min(6, 'Enter a valid phone number').max(30),
  cusAddress: z.string().trim().min(3, 'Enter your billing address').max(200),
});

type BillingInput = z.infer<typeof billingSchema>;

function CheckoutContent() {
  const params = useParams<{ enrollmentId: string }>();
  const router = useRouter();

  const enrollment = MOCK_STUDENT_ENROLLMENTS.find(
    (e) => e._id === params.enrollmentId
  );
  const course =
    MOCK_COURSES.find((c) => c._id === params.enrollmentId) ||
    MOCK_COURSES.find((c) => c._id === enrollment?.courseId) ||
    MOCK_COURSES[0];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BillingInput>({
    resolver: zodResolver(billingSchema),
    defaultValues: {
      cusName: 'Amina Rahman',
      cusPhone: '01700000000',
      cusAddress: 'Dhaka, Bangladesh',
    },
  });

  async function onSubmit(_values: BillingInput) {
    const tranId = `FB-20261223-${Math.floor(1000 + Math.random() * 9000)}`;
    router.push(`/payment/success?tranId=${encodeURIComponent(tranId)}`);
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Step 2 of 2 • Billing Details
              </span>
              <h1 className="mt-1 text-2xl font-bold text-brand-gradient">
                Complete Enrollment
              </h1>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              <Lock className="size-3.5" />
              30:00 Hold Active
            </span>
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Enter your billing details below. Card details are entered only on
            the SSLCommerz checkout page.
          </p>

          <div className="mt-6 flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50/80 p-4">
            <img
              src={course.coverUrl}
              alt={course.title}
              className="h-16 w-28 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold text-gray-900">{course.title}</p>
              <p className="text-xs text-gray-500">
                {course.instructorName} • Hold Code:{' '}
                <span className="font-mono font-semibold">
                  {enrollment?.code || '482915'}
                </span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gray-950">
                ৳{course.price.toLocaleString()}
              </p>
              <p className="text-[11px] text-emerald-700">BDT</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Billing Name
              </label>
              <input
                type="text"
                {...register('cusName')}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-teal-600 focus:outline-none"
              />
              {errors.cusName && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.cusName.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                {...register('cusPhone')}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-teal-600 focus:outline-none"
              />
              {errors.cusPhone && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.cusPhone.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Billing Address
              </label>
              <input
                type="text"
                {...register('cusAddress')}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-teal-600 focus:outline-none"
              />
              {errors.cusAddress && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.cusAddress.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[#40E59D] px-4 py-3.5 text-sm font-semibold text-gray-950 shadow-xs transition hover:bg-[#34d38e] disabled:opacity-50"
            >
              Pay ৳{course.price.toLocaleString()} with SSLCommerz
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between text-xs text-gray-500">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-emerald-700" />
              Verified SSLCommerz Sandbox Flow
            </span>
            <Link href="/courses" className="font-medium hover:underline">
              Cancel &amp; return
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <CheckoutContent />
    </Suspense>
  );
}
