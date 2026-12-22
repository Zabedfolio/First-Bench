'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Navbar } from '@/components/shared/Navbar';
import { apiFetch } from '@/lib/api';

const billingSchema = z.object({
  cusName: z.string().trim().min(2, 'Enter your full name').max(100),
  cusPhone: z.string().trim().min(6, 'Enter a valid phone number').max(30),
  cusAddress: z.string().trim().min(3, 'Enter your billing address').max(200),
});

type BillingInput = z.infer<typeof billingSchema>;

interface EnrollmentItem {
  _id: string;
  status: string;
  amount: number;
  expiresAt?: string;
  code: string;
  courseId?: {
    title: string;
    slug: string;
  };
}

function CheckoutContent() {
  const params = useParams<{ enrollmentId: string }>();
  const [serverError, setServerError] = useState<string | null>(null);

  const { data: enrollmentsRes, isLoading } = useQuery({
    queryKey: ['my-enrollments'],
    queryFn: () => apiFetch<EnrollmentItem[]>('/enrollments/mine'),
  });

  const enrollment = enrollmentsRes?.data.find(
    (e) => e._id === params.enrollmentId
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BillingInput>({
    resolver: zodResolver(billingSchema),
  });

  const payMutation = useMutation({
    mutationFn: (values: BillingInput) =>
      apiFetch<{ gatewayUrl: string; tranId: string }>('/payments/init', {
        method: 'POST',
        body: JSON.stringify({
          enrollmentId: params.enrollmentId,
          ...values,
        }),
      }),
    onSuccess: (res) => {
      window.location.href = res.data.gatewayUrl;
    },
    onError: (err) => {
      setServerError(
        err instanceof Error ? err.message : 'Payment initialization failed'
      );
    },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-xl px-4 py-12">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-brand-gradient">
            Complete Enrollment
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Enter your billing details to proceed to SSLCommerz. Card details
            are entered only on the SSLCommerz checkout page.
          </p>

          {isLoading && (
            <div className="mt-6 h-24 animate-pulse rounded-xl bg-gray-100" />
          )}

          {!isLoading && !enrollment && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              Pending enrollment not found or hold expired.{' '}
              <Link href="/courses" className="font-semibold underline">
                Browse courses
              </Link>
            </div>
          )}

          {enrollment && (
            <>
              <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm">
                <div className="flex justify-between font-semibold text-gray-900">
                  <span>{enrollment.courseId?.title || 'Course Seat'}</span>
                  <span>৳{enrollment.amount.toLocaleString()}</span>
                </div>
                <div className="mt-1 flex justify-between text-xs text-gray-500">
                  <span>Hold Code: {enrollment.code}</span>
                  <span>Status: {enrollment.status}</span>
                </div>
              </div>

              {serverError && (
                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {serverError}
                </div>
              )}

              <form
                onSubmit={handleSubmit((vals) => {
                  setServerError(null);
                  payMutation.mutate(vals);
                })}
                className="mt-6 space-y-4"
              >
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Billing Name
                  </label>
                  <input
                    type="text"
                    {...register('cusName')}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-teal-600 focus:outline-none"
                    placeholder="Amina Rahman"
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
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-teal-600 focus:outline-none"
                    placeholder="01700000000"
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
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-teal-600 focus:outline-none"
                    placeholder="Dhaka, Bangladesh"
                  />
                  {errors.cusAddress && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.cusAddress.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={
                    payMutation.isPending || enrollment.status !== 'pending'
                  }
                  className="w-full rounded-xl bg-[#40E59D] px-4 py-3 text-sm font-semibold text-gray-950 transition hover:bg-[#34d38e] disabled:opacity-50"
                >
                  {payMutation.isPending
                    ? 'Redirecting to SSLCommerz...'
                    : `Pay ৳${enrollment.amount.toLocaleString()} with SSLCommerz`}
                </button>
              </form>
            </>
          )}
        </div>
      </main>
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
