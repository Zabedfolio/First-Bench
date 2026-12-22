'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { BookOpen, FileText, MessageSquare } from 'lucide-react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Suspense, useState } from 'react';
import { AvatarTestimonial } from 'motion-brew/avatar-testimonial';
import { BlurAccordion } from 'motion-brew/blur-accordion';
import { BookingCard } from 'motion-brew/booking-card';
import { EventCard } from 'motion-brew/event-card';
import { LiquidTabs } from 'motion-brew/liquid-tabs';
import { MonthCalendar } from 'motion-brew/month-calendar';
import { PricingCard } from 'motion-brew/pricing-card';
import { ProfileCard } from 'motion-brew/profile-card';
import { ReactionCard } from 'motion-brew/reaction-card';
import { RoadmapCard } from 'motion-brew/roadmap-card';
import { TestimonialStack } from 'motion-brew/testimonial-stack';
import { useToast } from '@/components/motion/ToastProvider';
import { ApiError, apiFetch } from '@/lib/api';

const RibbonGallery = dynamic(
  () => import('motion-brew/ribbon-gallery').then((m) => m.RibbonGallery),
  { ssr: false }
);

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
  instructorId?: { name: string; avatarUrl?: string };
}

interface ReviewItem {
  _id: string;
  rating: number;
  comment: string;
  createdAt: string;
  studentId?: { name: string; avatarUrl?: string };
}

function CourseDetailContent() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { pushToast } = useToast();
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
      pushToast({
        kind: 'success',
        title: 'Seat reserved for 30 minutes',
        description: 'Complete payment on the next screen.',
      });
      router.push(`/checkout/${res.data._id}`);
    },
    onError: (err) => {
      if (err instanceof ApiError && err.status === 401) {
        router.push(`/login?next=/courses/${params.slug}`);
        return;
      }
      const msg = err instanceof Error ? err.message : 'Could not reserve seat';
      setEnrollError(msg);
      pushToast({ kind: 'error', title: 'Reservation failed', description: msg });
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
  const startDateObj = new Date(course.startDate);

  const curriculumItems = course.curriculum.map((sec, idx) => ({
    id: `sec-${idx}`,
    title: sec.title,
    content: (
      <ul className="list-disc space-y-1 pl-5 text-sm text-gray-600">
        {sec.lessons.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ul>
    ),
  }));

  const roadmapPhases = course.curriculum.map((sec) => ({
    title: sec.title,
    body: `${sec.lessons.length} lessons in this module`,
    focus: sec.lessons.slice(0, 3),
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-500">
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
          </div>

          <LiquidTabs
            tabs={[
              {
                id: 'overview',
                label: 'Overview',
                icon: FileText,
                content: (
                  <div className="space-y-6 pt-4">
                    <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">
                      {course.description}
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                      <EventCard
                        title={`${course.title} — Kickoff`}
                        start={startDateObj}
                        kind="Live Cohort"
                        cta="Reserve Seat"
                        onJoin={() => reserveMutation.mutate(course._id)}
                      />
                      <MonthCalendar
                        defaultValue={startDateObj}
                        events={[startDateObj]}
                      />
                    </div>
                  </div>
                ),
              },
              {
                id: 'curriculum',
                label: 'Curriculum',
                icon: BookOpen,
                content: (
                  <div className="space-y-6 pt-4">
                    {curriculumItems.length === 0 ? (
                      <p className="text-sm text-gray-500">
                        Curriculum details will be published soon.
                      </p>
                    ) : (
                      <>
                        <BlurAccordion items={curriculumItems} />
                        <RoadmapCard
                          label="Course Syllabus"
                          phases={roadmapPhases}
                          defaultPhase={0}
                        />
                      </>
                    )}
                  </div>
                ),
              },
              {
                id: 'reviews',
                label: `Reviews (${reviews.length})`,
                icon: MessageSquare,
                content: (
                  <div className="space-y-6 pt-4">
                    {reviews.length === 0 ? (
                      <p className="text-sm text-gray-500">
                        No verified student reviews yet.
                      </p>
                    ) : (
                      <>
                        <AvatarTestimonial
                          items={reviews.map((r) => ({
                            quote: r.comment,
                            name: r.studentId?.name || 'Verified Student',
                            role: 'Student',
                            avatar: r.studentId?.avatarUrl,
                            rating: r.rating,
                          }))}
                        />
                        <TestimonialStack
                          stars
                          testimonials={reviews.map((r) => ({
                            quote: r.comment,
                            name: r.studentId?.name || 'Verified Student',
                            role: 'Student',
                            avatar:
                              r.studentId?.avatarUrl || '/first-bench-icon.svg',
                            rating: r.rating,
                          }))}
                        />
                      </>
                    )}
                  </div>
                ),
              },
            ]}
          />

          <div className="grid gap-6 md:grid-cols-2">
            <ProfileCard
              name={course.instructorId?.name || 'First Bench Instructor'}
              role={`${course.category} Instructor`}
              location="Dhaka, Bangladesh"
              bio="Cohort instructor on First Bench."
              avatar={course.instructorId?.avatarUrl}
              skills={course.tags.length > 0 ? course.tags : [course.category]}
            />
            <ReactionCard
              author={course.instructorId?.name || 'First Bench'}
              text={course.summary}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-2xl font-bold text-gray-900">
              ৳{course.price.toLocaleString()}
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Starts {startDateObj.toLocaleDateString()} • {seatsLeft} of{' '}
              {course.capacity} seats left
            </p>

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

          <BookingCard
            onBook={() => reserveMutation.mutateAsync(course._id)}
            doneText="Seat held! Redirecting to checkout..."
          />

          <PricingCard
            plan={{
              name: course.title,
              label: course.level,
              blurb: course.summary,
              monthly: course.price,
              yearly: course.price,
              cta: 'Reserve Seat',
              features: [
                { title: `${course.capacity} max cohort capacity` },
                { title: '30-minute atomic seat hold' },
                { title: 'SSLCommerz verified payment' },
              ],
            }}
            onSelect={() => reserveMutation.mutate(course._id)}
          />
        </div>
      </div>

      <section className="pt-4">
        <h2 className="mb-4 text-lg font-bold text-gray-900">Cohort Gallery</h2>
        <RibbonGallery />
      </section>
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
