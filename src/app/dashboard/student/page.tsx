'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useState } from 'react';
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
  const [reviewCourseId, setReviewCourseId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const { data: statsRes, isLoading: statsLoading } = useQuery({
    queryKey: ['student-stats'],
    queryFn: () => apiFetch<StudentStats>('/stats/student').then((r) => r.data),
  });

  const { data: enrollmentsRes, isLoading: enrollmentsLoading } = useQuery({
    queryKey: ['my-enrollments'],
    queryFn: () => apiFetch<EnrollmentItem[]>('/enrollments/mine').then((r) => r.data),
  });

  const { data: paymentsRes, isLoading: paymentsLoading } = useQuery({
    queryKey: ['my-payments'],
    queryFn: () => apiFetch<PaymentItem[]>('/payments/mine').then((r) => r.data),
  });

  const cancelMutation = useMutation({
    mutationFn: (id: string) =>
      apiFetch(`/enrollments/${id}/cancel`, { method: 'PATCH' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-enrollments'] });
      queryClient.invalidateQueries({ queryKey: ['student-stats'] });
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
      setFeedback('Review submitted.');
    },
    onError: (err) => {
      setFeedback(err instanceof Error ? err.message : 'Could not submit review');
    },
  });

  const enrollments = enrollmentsRes ?? [];
  const payments = paymentsRes ?? [];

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

      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800">
          {feedback}
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsLoading ? (
          [1, 2, 3, 4].map((n) => (
            <div key={n} className="h-24 animate-pulse rounded-xl bg-gray-200" />
          ))
        ) : (
          <>
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="text-xs font-medium text-gray-500">Enrolled</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {statsRes?.enrolledCount ?? 0}
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="text-xs font-medium text-gray-500">Completed</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {statsRes?.completedCount ?? 0}
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="text-xs font-medium text-gray-500">Pending Holds</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {statsRes?.pendingCount ?? 0}
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="text-xs font-medium text-gray-500">Total Spent</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                ৳{(statsRes?.totalSpent ?? 0).toLocaleString()}
              </p>
            </div>
          </>
        )}
      </section>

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
                <div className="flex flex-wrap gap-2">
                  {item.status === 'pending' && (
                    <>
                      <Link
                        href={`/checkout/${item._id}`}
                        className="rounded-lg bg-[#40E59D] px-3 py-1.5 text-xs font-semibold text-gray-950"
                      >
                        Pay Now
                      </Link>
                      <button
                        type="button"
                        onClick={() => cancelMutation.mutate(item._id)}
                        className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Cancel Hold
                      </button>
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

      <section className="rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">Payment History</h2>
        {paymentsLoading ? (
          <div className="mt-4 h-20 animate-pulse rounded-xl bg-gray-100" />
        ) : payments.length === 0 ? (
          <p className="mt-4 text-sm text-gray-500">No payments yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gray-200 text-xs text-gray-500">
                <tr>
                  <th className="py-2">Transaction</th>
                  <th className="py-2">Course</th>
                  <th className="py-2">Amount</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {payments.map((p) => (
                  <tr key={p._id}>
                    <td className="py-2.5 font-mono text-xs">{p.tranId}</td>
                    <td className="py-2.5">
                      {p.enrollmentId?.courseId?.title || '—'}
                    </td>
                    <td className="py-2.5">৳{p.amount.toLocaleString()}</td>
                    <td className="py-2.5 capitalize">{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
