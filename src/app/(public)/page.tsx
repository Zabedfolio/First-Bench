'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

interface CourseItem {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  category: string;
  level: string;
  price: number;
  capacity: number;
  seatsTaken: number;
  ratingAvg: number;
  instructorId?: { name: string };
}

export default function HomePage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['featured-courses'],
    queryFn: () => apiFetch<CourseItem[]>('/courses?limit=6&sort=popular'),
  });

  const courses = data?.data ?? [];

  return (
    <div>
      <section className="border-b border-gray-100 bg-gradient-to-b from-emerald-50/40 to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              Limited-capacity cohorts
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-brand-gradient sm:text-5xl">
              Reserve your front-row seat in live, practical courses.
            </h1>
            <p className="mt-4 text-base text-gray-600 sm:text-lg">
              First Bench connects students with hands-on instructors. Hold a
              seat, pay securely via SSLCommerz, and track your learning in one
              place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/courses"
                className="rounded-xl bg-[#40E59D] px-6 py-3 text-sm font-semibold text-gray-950 shadow-sm transition hover:bg-[#34d38e]"
              >
                Browse Courses
              </Link>
              <Link
                href="/register"
                className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-brand-gradient">
              Featured Courses
            </h2>
            <p className="text-sm text-gray-500">
              Live seats updated atomically on every reservation
            </p>
          </div>
          <Link
            href="/courses"
            className="text-sm font-semibold text-emerald-700 hover:underline"
          >
            View all →
          </Link>
        </div>

        {isLoading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-56 animate-pulse rounded-2xl border border-gray-200 bg-gray-100"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
            Could not load courses right now. Make sure the backend server is
            running.
          </div>
        )}

        {!isLoading && !isError && courses.length === 0 && (
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center text-sm text-gray-600">
            No published courses yet. Run the seed script or create one as an
            instructor.
          </div>
        )}

        {!isLoading && !isError && courses.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const seatsLeft = Math.max(0, course.capacity - course.seatsTaken);
              return (
                <Link
                  key={course._id}
                  href={`/courses/${course.slug}`}
                  className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-teal-400 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                      <span className="rounded-md bg-gray-100 px-2 py-0.5 text-gray-700">
                        {course.category}
                      </span>
                      <span>{course.level}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-gray-900">
                      {course.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                      {course.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-sm">
                    <span className="font-bold text-gray-900">
                      ৳{course.price.toLocaleString()}
                    </span>
                    <span className="text-xs font-medium text-emerald-700">
                      {seatsLeft} seats left
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
