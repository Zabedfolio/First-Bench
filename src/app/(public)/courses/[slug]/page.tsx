'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Suspense, useState } from 'react';
import { ApiError, apiFetch } from '@/lib/api';

interface CourseDetail {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  category: string;
  level: string;
  price: number;
  capacity: number;
  seatsTaken: number;
  startDate: string;
  schedule: string[];
  curriculum: { title: string; lessons: string[] }[];
  tags: string[];
  ratingAvg: number;
  ratingCount: number;
  instructorId?: { name: string };
}

interface ReviewItem {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  studentId?: { name: string };
}

function CourseDetailContent() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const [enrollError, setEnrollError] = useState<string | null>(null);

  const { data: courseRes, isLoading, isError } = useQuery({
    queryKey: ['course', params.slug],
    queryFn: () => apiFetch<CourseDetail>(`/courses/${params.slug}`),
  });

  const course = courseRes?.data;

  const { data: reviewsRes } = useQuery({
    queryKey: ['course-reviews', course?._id],
    enabled: Boolean(course?._id),
    queryFn: () => apiFetch<ReviewItem[]>(`/courses/${course!._id}/reviews`),
  });

  const reserveMutation = useMutation({
    mutationFn: (courseId: string) =>
      apiFetch<{ _id: string }>('/enrollments', {
        method: 'POST',
        body: JSON.stringify({ courseId }),
      }),
    onSuccess: (res) => {
      router.push(`/checkout/${res.data._id}`);
    },
    onError: (err) => {
      if (err instanceof ApiError && err.status === 401) {
        router.push(`/login?next=/courses/${params.slug}`);
        return;
      }
      setEnrollError(
        err instanceof Error ? err.message : 'Could not reserve seat'
      );
    },
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="h-64 animate-pulse rounded-2xl bg-gray-100" />
      </div>
    );
  }

  if (isError || !course) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Course not found.{' '}
          <Link href="/courses" className="font-semibold underline">
            Back to courses
          </Link>
        </div>
      </div>
    );
  }

  const seatsLeft = Math.max(0, course.capacity - course.seatsTaken);
  const reviews = reviewsRes?.data ?? [];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <span className="rounded-md bg-gray-100 px-2.5 py-1 text-gray-700">
                {course.category}
              </span>
              <span>•</span>
              <span>{course.level}</span>
              <span>•</span>
              <span>
                ★ {course.ratingAvg.toFixed(1)} ({course.ratingCount} reviews)
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-bold text-brand-gradient">
              {course.title}
            </h1>
            <p className="mt-3 text-base text-gray-600">{course.summary}</p>
            <p className="mt-2 text-sm text-gray-500">
              Instructor:{' '}
              <span className="font-medium text-gray-900">
                {course.instructorId?.name || 'First Bench Instructor'}
              </span>
            </p>
          </div>

          <section>
            <h2 className="text-lg font-bold text-gray-900">About this course</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-600">
              {course.description}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900">Curriculum</h2>
            {course.curriculum.length === 0 ? (
              <p className="mt-2 text-sm text-gray-500">
                Curriculum details will be published soon.
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                {course.curriculum.map((section, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-gray-200 bg-gray-50 p-4"
                  >
                    <h3 className="font-semibold text-gray-900">
                      {section.title}
                    </h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-600">
                      {section.lessons.map((lesson, lIdx) => (
                        <li key={lIdx}>{lesson}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900">Student Reviews</h2>
            {reviews.length === 0 ? (
              <p className="mt-2 text-sm text-gray-500">No reviews yet.</p>
            ) : (
              <div className="mt-3 space-y-3">
                {reviews.map((review) => (
                  <div
                    key={review._id}
                    className="rounded-xl border border-gray-200 bg-white p-4"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-gray-900">
                        {review.studentId?.name || 'Student'}
                      </span>
                      <span className="text-amber-600">
                        {'★'.repeat(review.rating)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-600">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div>
          <div className="sticky top-20 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-2xl font-bold text-gray-900">
              ৳{course.price.toLocaleString()}
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Starts {new Date(course.startDate).toLocaleDateString()}
            </p>

            <div className="mt-4 space-y-2 border-y border-gray-100 py-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Capacity</span>
                <span className="font-medium text-gray-900">
                  {course.capacity} seats
                </span>
              </div>
              <div className="flex justify-between">
                <span>Available</span>
                <span
                  className={`font-semibold ${
                    seatsLeft > 0 ? 'text-emerald-700' : 'text-red-600'
                  }`}
                >
                  {seatsLeft} left
                </span>
              </div>
              {course.schedule.length > 0 && (
                <div className="pt-1">
                  <span className="text-xs text-gray-500">Schedule:</span>
                  <p className="text-xs font-medium text-gray-800">
                    {course.schedule.join(' • ')}
                  </p>
                </div>
              )}
            </div>

            {enrollError && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {enrollError}
              </div>
            )}

            <button
              type="button"
              disabled={seatsLeft === 0 || reserveMutation.isPending}
              onClick={() => {
                setEnrollError(null);
                reserveMutation.mutate(course._id);
              }}
              className="mt-5 w-full rounded-xl bg-[#40E59D] px-4 py-3 text-sm font-semibold text-gray-950 transition hover:bg-[#34d38e] disabled:opacity-50"
            >
              {seatsLeft === 0
                ? 'Course Full'
                : reserveMutation.isPending
                  ? 'Reserving seat...'
                  : 'Reserve Seat (30m Hold)'}
            </button>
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
        <div className="mx-auto max-w-5xl px-4 py-12">
          <div className="h-64 animate-pulse rounded-2xl bg-gray-100" />
        </div>
      }
    >
      <CourseDetailContent />
    </Suspense>
  );
}
