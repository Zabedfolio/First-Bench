'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { useForm } from 'react-hook-form';
import { RollingStepper } from 'motion-brew/rolling-stepper';
import { SlideCommit } from 'motion-brew/slide-commit';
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
  const [step, setStep] = useState(2);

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
    getValues,
    trigger,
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
      setStep(3);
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
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-brand-gradient">
                Complete Enrollment
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                Billing details only — card details are entered on SSLCommerz.
              </p>
            </div>
            <RollingStepper
              value={step}
              min={1}
              max={3}
              label="Checkout Step"
              onValueChange={setStep}
            />
          </div>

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

                <div className="pt-2">
                  <SlideCommit
                    label={`Slide to pay ৳${enrollment.amount.toLocaleString()}`}
                    pendingLabel="Connecting to SSLCommerz..."
                    doneLabel="Redirecting..."
                    onCommit={async () => {
                      const valid = await trigger();
                      if (!valid) {
                        throw new Error('Please complete billing fields');
                      }
                      await payMutation.mutateAsync(getValues());
                    }}
                  />
                </div>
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
