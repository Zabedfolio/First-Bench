'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useState } from 'react';
import { BillList } from 'motion-brew/bill-list';
import { CalendarAgenda } from 'motion-brew/calendar-agenda';
import { ColumnCard } from 'motion-brew/column-card';
import { DecayCard } from 'motion-brew/decay-card';
import { FuseButton } from 'motion-brew/fuse-button';
import { GoalGauge } from 'motion-brew/goal-gauge';
import { LiquidCard } from 'motion-brew/liquid-card';
import { MetalCardStack } from 'motion-brew/metal-card-stack';
import { RecapCard } from 'motion-brew/recap-card';
import { RollingCardStack } from 'motion-brew/rolling-card-stack';
import { ScoreCard } from 'motion-brew/score-card';
import { UsageRing } from 'motion-brew/usage-ring';
import { WalletCard } from 'motion-brew/wallet-card';
import { useToast } from '@/components/motion/ToastProvider';
import { apiFetch } from '@/lib/api';

interface StudentStats {
  enrolledCount: number;
  completedCount: number;
  pendingCount: number;
  totalSpent: number;
  upcomingClasses: {
    _id: string;
    code: string;
    status: string;
    courseId?: { title: string; slug: string; startDate: string; schedule: string[] };
  }[];
}

interface EnrollmentItem {
  _id: string;
  status: string;
  amount: number;
  code: string;
  expiresAt?: string;
  courseId?: { _id: string; title: string; slug: string; startDate: string };
}

interface PaymentItem {
  _id: string;
  tranId: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
  enrollmentId?: { courseId?: { title: string } };
}

export default function StudentDashboardPage() {
  const queryClient = useQueryClient();
  const { pushToast } = useToast();
  const [reviewCourseId, setReviewCourseId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const { data: statsRes } = useQuery({
    queryKey: ['student-stats'],
    queryFn: () => apiFetch<StudentStats>('/stats/student').then((r) => r.data),
  });

  const { data: enrollments = [], isLoading: enrollmentsLoading } = useQuery({
    queryKey: ['my-enrollments'],
    queryFn: () => apiFetch<EnrollmentItem[]>('/enrollments/mine').then((r) => r.data),
  });

  const { data: payments = [], isLoading: paymentsLoading } = useQuery({
    queryKey: ['my-payments'],
    queryFn: () => apiFetch<PaymentItem[]>('/payments/mine').then((r) => r.data),
  });

  const cancelMutation = useMutation({
    mutationFn: (id: string) =>
      apiFetch(`/enrollments/${id}/cancel`, { method: 'PATCH' }),
    onSuccess: () => {
      pushToast({ kind: 'success', title: 'Pending seat hold cancelled' });
      queryClient.invalidateQueries({ queryKey: ['my-enrollments'] });
      queryClient.invalidateQueries({ queryKey: ['student-stats'] });
    },
    onError: (err) => {
      pushToast({
        kind: 'error',
        title: 'Cancel failed',
        description: err instanceof Error ? err.message : undefined,
      });
    },
  });

  const reviewMutation = useMutation({
    mutationFn: (payload: { courseId: string; rating: number; comment: string }) =>
      apiFetch(`/courses/${payload.courseId}/reviews`, {
        method: 'POST',
        body: JSON.stringify({ rating: payload.rating, comment: payload.comment }),
      }),
    onSuccess: () => {
      setReviewCourseId(null);
      setComment('');
      pushToast({ kind: 'success', title: 'Review submitted' });
    },
    onError: (err) => {
      pushToast({
        kind: 'error',
        title: 'Could not submit review',
        description: err instanceof Error ? err.message : undefined,
      });
    },
  });

  const enrolled = statsRes?.enrolledCount ?? 0;
  const completed = statsRes?.completedCount ?? 0;
  const totalSpent = statsRes?.totalSpent ?? 0;
  const completionPct = enrolled > 0 ? Math.round((completed / enrolled) * 100) : 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-brand-gradient">
          Student Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Track your seat holds, approved courses, and payments
        </p>
      </div>

      {/* Motion Brew Student Metrics */}
      <section className="grid gap-6 lg:grid-cols-3">
        <RecapCard period="Your Learning Recap" />
        <UsageRing
          title="Cohort Progress"
          metrics={[
            {
              label: 'Courses',
              value: completed,
              goal: Math.max(1, enrolled),
              unit: 'done',
            },
          ]}
        />
        <GoalGauge
          title="Completion Goal"
          value={completionPct}
          goal={100}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <ScoreCard
          title="Completed Courses"
          bars={[
            { label: 'Enrolled', value: enrolled, max: Math.max(1, enrolled) },
            { label: 'Completed', value: completed, max: Math.max(1, enrolled) },
          ]}
        />
        <WalletCard balance={totalSpent} />
        <LiquidCard
          label="Next Live Class"
          value={Math.min(100, enrolled * 25)}
          caption={statsRes?.upcomingClasses?.[0]?.courseId?.title || 'Upcoming'}
          message={[
            statsRes?.upcomingClasses?.[0]?.courseId?.schedule?.[0] || 'Check schedule',
            'Cohort live session',
          ]}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <CalendarAgenda />
        <ColumnCard
          title="Courses by Status"
          columns={[
            { label: 'Pending', value: statsRes?.pendingCount ?? 0 },
            { label: 'Active', value: enrolled },
            { label: 'Done', value: completed },
          ]}
        />
        <DecayCard
          tag="30m Hold"
          title="Seat Hold Window"
          subtitle="Pending holds expire automatically after 30 minutes and return the seat."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <MetalCardStack />
        <RollingCardStack />
      </section>

      {/* Real Enrollments List with FuseButton (undo window before request sent) */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">My Enrollments</h2>
        {enrollmentsLoading ? (
          <div className="mt-4 h-24 animate-pulse rounded-xl bg-gray-100" />
        ) : enrollments.length === 0 ? (
          <p className="mt-4 text-sm text-gray-500">
            No enrollments yet.{' '}
            <Link href="/courses" className="font-semibold text-emerald-700 underline">
              Browse courses
            </Link>
          </p>
        ) : (
          <div className="mt-4 divide-y divide-gray-100">
            {enrollments.map((item) => (
              <div
                key={item._id}
                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-semibold text-gray-900">
                    {item.courseId?.title || 'Course'}
                  </p>
                  <p className="text-xs text-gray-500">
                    Code: <span className="font-mono">{item.code}</span> • ৳
                    {item.amount.toLocaleString()} • Status:{' '}
                    <span className="font-semibold capitalize">{item.status}</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {item.status === 'pending' && (
                    <>
                      <Link
                        href={`/checkout/${item._id}`}
                        className="rounded-lg bg-[#40E59D] px-3 py-1.5 text-xs font-semibold text-gray-950"
                      >
                        Pay Now
                      </Link>
                      <FuseButton
                        size="sm"
                        commitOn="fuse"
                        duration={3500}
                        doneLabel="Cancelled"
                        onCommit={() => cancelMutation.mutate(item._id)}
                        onUndo={() =>
                          pushToast({ kind: 'info', title: 'Cancellation undone' })
                        }
                      >
                        Cancel Hold
                      </FuseButton>
                    </>
                  )}
                  {(item.status === 'approved' || item.status === 'completed') &&
                    item.courseId?._id && (
                      <button
                        type="button"
                        onClick={() => setReviewCourseId(item.courseId!._id)}
                        className="rounded-lg border border-emerald-300 px-3 py-1.5 text-xs font-medium text-emerald-800 hover:bg-emerald-50"
                      >
                        Leave Review
                      </button>
                    )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {reviewCourseId && (
        <section className="rounded-2xl border border-emerald-200 bg-white p-6">
          <h3 className="font-bold text-gray-900">Write a Review</h3>
          <div className="mt-3 space-y-3">
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Stars
                </option>
              ))}
            </select>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              placeholder="Share your feedback on this course..."
              className="w-full rounded-lg border border-gray-300 p-3 text-sm"
            />
            <div className="flex gap-2">
              <button
                type="button"
                disabled={reviewMutation.isPending || comment.trim().length < 5}
                onClick={() =>
                  reviewMutation.mutate({
                    courseId: reviewCourseId,
                    rating,
                    comment: comment.trim(),
                  })
                }
                className="rounded-lg bg-[#40E59D] px-4 py-2 text-xs font-semibold text-gray-950 disabled:opacity-50"
              >
                Submit Review
              </button>
              <button
                type="button"
                onClick={() => setReviewCourseId(null)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-xs font-medium text-gray-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Payment History with BillList */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-bold text-gray-900">Payment History</h2>
        {paymentsLoading ? (
          <div className="h-20 animate-pulse rounded-xl bg-gray-100" />
        ) : payments.length === 0 ? (
          <p className="text-sm text-gray-500">No payments yet.</p>
        ) : (
          <BillList
            currency="BDT"
            bills={payments.map((p) => ({
              id: p._id,
              name: p.enrollmentId?.courseId?.title || p.tranId,
              amount: p.amount,
              due: new Date(p.createdAt),
              paid: p.status === 'valid',
              icon: 'cloud',
              kind: 'Tuition',
            }))}
          />
        )}
      </section>
    </div>
  );
}
