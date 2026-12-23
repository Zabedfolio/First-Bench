'use client';

import { BookOpen, CheckCircle2, Clock, Wallet } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import {
  MOCK_PAYMENTS,
  MOCK_STUDENT_ENROLLMENTS,
  type MockEnrollment,
} from '@/lib/mockData';

export default function StudentDashboardPage() {
  const [enrollments, setEnrollments] = useState<MockEnrollment[]>(
    MOCK_STUDENT_ENROLLMENTS
  );
  const [reviewTarget, setReviewTarget] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeCount = enrollments.filter(
    (e) => e.status === 'approved' || e.status === 'paid' || e.status === 'completed'
  ).length;
  const completedCount = enrollments.filter((e) => e.status === 'completed').length;
  const pendingCount = enrollments.filter((e) => e.status === 'pending').length;
  const totalSpent = MOCK_PAYMENTS.filter((p) => p.status === 'valid').reduce(
    (sum, p) => sum + p.amount,
    0
  );

  function cancelPending(id: string) {
    setEnrollments((prev) =>
      prev.map((e) => (e._id === id ? { ...e, status: 'cancelled' } : e))
    );
    setFeedback('Pending seat hold cancelled and seat returned.');
  }

  function submitReview() {
    setReviewTarget(null);
    setComment('');
    setFeedback(`Review submitted (${rating} stars).`);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Student Overview
        </span>
        <h1 className="mt-1 text-2xl font-bold text-brand-gradient sm:text-3xl">
          Student Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Track your seat holds, approved cohorts, and payment receipts
        </p>
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {feedback}
        </div>
      )}

      {/* KPI Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Enrolled</span>
            <BookOpen className="size-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">{activeCount}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Completed</span>
            <CheckCircle2 className="size-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">{completedCount}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Pending Holds</span>
            <Clock className="size-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">{pendingCount}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Total Spent</span>
            <Wallet className="size-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">
            ৳{totalSpent.toLocaleString()}
          </p>
        </div>
      </section>

      {/* Enrollments */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">My Enrollments</h2>
          <Link
            href="/courses"
            className="text-xs font-semibold text-emerald-700 hover:underline"
          >
            Browse more →
          </Link>
        </div>

        <div className="mt-4 divide-y divide-gray-100">
          {enrollments.map((item) => (
            <div
              key={item._id}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <Link
                  href={`/courses/${item.courseSlug}`}
                  className="font-semibold text-gray-900 hover:text-emerald-700"
                >
                  {item.courseTitle}
                </Link>
                <p className="mt-0.5 text-xs text-gray-500">
                  Check-in Code:{' '}
                  <span className="font-mono font-semibold text-gray-800">
                    {item.code}
                  </span>{' '}
                  • ৳{item.amount.toLocaleString()} • Starts{' '}
                  {new Date(item.startDate).toLocaleDateString()}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                    item.status === 'approved'
                      ? 'bg-emerald-50 text-emerald-800'
                      : item.status === 'pending'
                        ? 'bg-amber-50 text-amber-800'
                        : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {item.status}
                </span>

                {item.status === 'pending' && (
                  <>
                    <Link
                      href={`/checkout/${item._id}`}
                      className="rounded-xl bg-[#40E59D] px-3.5 py-1.5 text-xs font-semibold text-gray-950 hover:bg-[#34d38e]"
                    >
                      Pay Now
                    </Link>
                    <button
                      type="button"
                      onClick={() => cancelPending(item._id)}
                      className="rounded-xl border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
                    >
                      Cancel Hold
                    </button>
                  </>
                )}

                {(item.status === 'approved' || item.status === 'completed') && (
                  <button
                    type="button"
                    onClick={() => setReviewTarget(item.courseTitle)}
                    className="rounded-xl border border-emerald-300 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                  >
                    Leave Review
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {reviewTarget && (
        <section className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-2xs">
          <h3 className="font-bold text-gray-900">
            Review: {reviewTarget}
          </h3>
          <div className="mt-3 space-y-3">
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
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
              placeholder="Share your feedback on this cohort..."
              className="w-full rounded-xl border border-gray-300 p-3 text-sm"
            />
            <div className="flex gap-2">
              <button
                type="button"
                disabled={comment.trim().length < 5}
                onClick={submitReview}
                className="rounded-xl bg-[#40E59D] px-4 py-2 text-xs font-semibold text-gray-950 disabled:opacity-50"
              >
                Submit Review
              </button>
              <button
                type="button"
                onClick={() => setReviewTarget(null)}
                className="rounded-xl border border-gray-300 px-4 py-2 text-xs font-medium text-gray-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Payment History */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
        <h2 className="text-lg font-bold text-gray-900">Payment History</h2>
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
              {MOCK_PAYMENTS.slice(0, 1).map((p) => (
                <tr key={p._id}>
                  <td className="py-3 font-mono text-xs">{p.tranId}</td>
                  <td className="py-3">{p.courseTitle}</td>
                  <td className="py-3 font-semibold">
                    ৳{p.amount.toLocaleString()}
                  </td>
                  <td className="py-3 capitalize text-emerald-700">
                    {p.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
