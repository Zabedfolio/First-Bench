'use client';

import { ArrowLeft, Calendar, CheckCircle2, Clock, Users } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Suspense, useState } from 'react';
import { BlurAccordion } from 'motion-brew/blur-accordion';
import { MOCK_COURSES } from '@/lib/mockData';

function CourseDetailContent() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'reviews'>('overview');

  const course = MOCK_COURSES.find((c) => c.slug === params.slug);

  if (!course) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 text-center">
          <h1 className="text-xl font-bold text-gray-900">Course not found</h1>
          <Link
            href="/courses"
            className="mt-4 inline-block rounded-xl bg-[#40E59D] px-5 py-2.5 text-sm font-semibold text-gray-950"
          >
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const seatsLeft = Math.max(0, course.capacity - course.seatsTaken);
  const fillPct = Math.min(
    100,
    Math.round((course.seatsTaken / Math.max(1, course.capacity)) * 100)
  );

  const curriculumItems = course.curriculum.map((mod, i) => ({
    id: `mod-${i}`,
    title: mod.title,
    content: (
      <ul className="space-y-2 text-sm text-gray-600">
        {mod.lessons.map((lesson, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
            <span>{lesson}</span>
          </li>
        ))}
      </ul>
    ),
  }));

  return (
    <div className="w-full bg-white pb-20">
      <div className="border-b border-gray-100 bg-gray-50/70 py-4">
        <div className="mx-auto max-w-7xl px-4">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-emerald-700"
          >
            <ArrowLeft className="size-3.5" /> Back to all cohorts
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-10 lg:grid-cols-12">
        {/* Main Column */}
        <div className="space-y-8 lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
            <img
              src={course.coverUrl}
              alt={course.title}
              className="aspect-video w-full object-cover"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-500">
              <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800">
                {course.category}
              </span>
              <span>•</span>
              <span>{course.level}</span>
              <span>•</span>
              <span>
                ★ {course.ratingAvg.toFixed(1)} ({course.ratingCount} reviews)
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-brand-gradient sm:text-4xl">
              {course.title}
            </h1>
            <p className="mt-3 text-base text-gray-600">{course.summary}</p>
          </div>

          {/* Clean Tab Switcher */}
          <div className="flex gap-2 border-b border-gray-200 pb-3">
            {(['overview', 'curriculum', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold capitalize transition ${
                  activeTab === tab
                    ? 'bg-[#40E59D] text-gray-950'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab === 'reviews'
                  ? `Reviews (${course.reviews.length})`
                  : tab}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  About this cohort
                </h2>
                <p className="mt-2 leading-relaxed text-gray-600">
                  {course.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
                <span className="flex size-12 items-center justify-center rounded-full bg-[#40E59D]/30 text-sm font-bold text-emerald-950">
                  {course.instructorInitials}
                </span>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    {course.instructorName}
                  </p>
                  <p className="text-xs text-gray-500">{course.instructorRole}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'curriculum' && (
            <BlurAccordion
              items={curriculumItems}
              className="w-full border border-gray-200 bg-white shadow-xs"
            />
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {course.reviews.length === 0 ? (
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-sm text-gray-600">
                  No student reviews yet for this batch.
                </div>
              ) : (
                course.reviews.map((rev) => (
                  <div
                    key={rev._id}
                    className="rounded-2xl border border-gray-200 bg-white p-5"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-gray-900">
                        {rev.studentName}
                      </span>
                      <span className="text-amber-500">
                        {'★'.repeat(rev.rating)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-600">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Sticky Sidebar Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-bold text-gray-950">
                ৳{course.price.toLocaleString()}
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                30m Seat Hold
              </span>
            </div>

            <div className="mt-5 space-y-3 border-y border-gray-100 py-4 text-sm text-gray-600">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="size-4 text-emerald-700" />
                  Starts
                </span>
                <span className="font-semibold text-gray-900">
                  {new Date(course.startDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <Clock className="size-4 text-emerald-700" />
                  Schedule
                </span>
                <span className="text-right text-xs font-semibold text-gray-900">
                  {course.schedule.join(' • ')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <Users className="size-4 text-emerald-700" />
                  Seats Available
                </span>
                <span className="font-semibold text-emerald-700">
                  {seatsLeft} / {course.capacity}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full bg-brand-glow"
                  style={{ width: `${fillPct}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              disabled={seatsLeft === 0}
              onClick={() => router.push(`/checkout/${course._id}`)}
              className="mt-6 w-full rounded-xl bg-[#40E59D] px-4 py-3.5 text-sm font-semibold text-gray-950 shadow-xs transition hover:bg-[#34d38e] disabled:opacity-50"
            >
              {seatsLeft === 0 ? 'Cohort Full' : 'Reserve Seat (30m Hold)'}
            </button>
            <p className="mt-3 text-center text-xs text-gray-500">
              Card details are entered only on SSLCommerz.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CourseDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="h-64 animate-pulse rounded-2xl bg-gray-100" />
        </div>
      }
    >
      <CourseDetailContent />
    </Suspense>
  );
}
