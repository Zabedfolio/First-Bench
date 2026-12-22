'use client';

import { useQuery } from '@tanstack/react-query';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { AuraCard } from 'motion-brew/aura-card';
import { BackspaceText } from 'motion-brew/backspace-text';
import { BlurText } from 'motion-brew/blur-text';
import { ContourFeatureCard } from 'motion-brew/contour-feature-card';
import { FlipWords } from 'motion-brew/flip-words';
import { GradientText } from 'motion-brew/gradient-text';
import { MagneticButton } from 'motion-brew/magnetic-button';
import { PrismCarousel, type PrismCard } from 'motion-brew/prism-carousel';
import { ShimmerText } from 'motion-brew/shimmer-text';
import { TiltCard } from 'motion-brew/tilt-card';
import { apiFetch } from '@/lib/api';

const PixelBlast = dynamic(
  () => import('motion-brew/pixel-blast').then((m) => m.PixelBlast),
  { ssr: false }
);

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
}

export default function HomePage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['featured-courses'],
    queryFn: () => apiFetch<CourseItem[]>('/courses?limit=6&sort=popular'),
  });

  const courses = data?.data ?? [];

  const categoryCounts = courses.reduce<Record<string, number>>((acc, c) => {
    acc[c.category] = (acc[c.category] || 0) + 1;
    return acc;
  }, {});

  const prismCards: PrismCard[] = Object.entries(categoryCounts).map(
    ([cat, count]) => ({
      label: cat,
      value: count,
      suffix: count === 1 ? ' course' : ' courses',
      caption: 'Live seats available',
      hues: ['#40E59D', '#14B8A6'],
    })
  );

  return (
    <div className="bg-white">
      {/* 1. Focused Hero */}
      <section className="relative overflow-hidden border-b border-gray-100">
        <div className="pointer-events-none absolute inset-0 opacity-15">
          <PixelBlast color="#14B8A6" shape="circle" density={0.5} />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="max-w-2xl">
            <div className="mb-3 text-sm font-medium text-emerald-800">
              <FlipWords
                before="Master"
                words={['practical', 'cohort-based', 'verified']}
                after="skills"
                wordClassName="text-emerald-700 font-bold"
              />
            </div>

            <GradientText
              as="h1"
              text="Reserve your front-row seat in live courses."
              colors={['#047857', '#0F766E', '#14B8A6', '#047857']}
              className="text-4xl font-bold tracking-tight sm:text-5xl"
            />

            <p className="mt-4 text-base text-gray-600 sm:text-lg">
              First Bench connects students with hands-on instructors. Hold a
              limited-capacity seat, pay securely via SSLCommerz, and learn
              together.
            </p>

            <div className="mt-3 text-xs text-gray-500">
              Try searching:{' '}
              <BackspaceText
                words={['Next.js', 'System Design', 'MongoDB', 'Tailwind v4']}
                className="font-mono font-semibold text-emerald-700"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="/courses"
                className="bg-[#40E59D] text-gray-950 hover:bg-[#34d38e]"
              >
                Browse Courses
              </MagneticButton>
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

      {/* 2. Featured Courses (Real API Data) */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <BlurText
              as="h2"
              text="Featured Courses"
              className="text-2xl font-bold text-brand-gradient"
            />
            <p className="mt-1 text-sm text-gray-500">
              Limited-capacity cohorts with live seat counts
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
          <div className="space-y-4">
            <ShimmerText text="Loading live cohorts..." className="text-sm" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-52 animate-pulse rounded-2xl border border-gray-200 bg-gray-100"
                />
              ))}
            </div>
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
                <TiltCard key={course._id} maxTilt={5} hoverScale={1.01}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-teal-400"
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
                </TiltCard>
              );
            })}
          </div>
        )}

        {prismCards.length > 0 && (
          <div className="mt-12">
            <PrismCarousel cards={prismCards} />
          </div>
        )}
      </section>

      {/* 3. How First Bench Works */}
      <section className="border-t border-gray-100 bg-gray-50/60 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Built for fair cohort enrollment
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Atomic seat holds, server-verified SSLCommerz checkout, and
              role-based dashboards.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <ContourFeatureCard color="#14B8A6">
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900">
                  Atomic 30-Minute Seat Holds
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Every reservation runs inside a MongoDB transaction checking{' '}
                  <code>seatsTaken &lt; capacity</code>, preventing overbooking
                  even when multiple students race for the last seat.
                </p>
              </div>
            </ContourFeatureCard>

            <AuraCard
              title="Quick Navigation"
              description="Jump straight to courses, your seat holds, or instructor approvals."
              colors={['#047857', '#0F766E', '#14B8A6', '#40E59D']}
              accent="#40E59D"
              scenes={[
                {
                  query: 'enroll in next.js cohort',
                  results: [
                    { label: 'Reserve 30m Seat Hold', icon: 'deploy', hint: 'Step 1' },
                    { label: 'Pay via SSLCommerz', icon: 'card', hint: 'Step 2' },
                    { label: 'Instructor Approval', icon: 'team', hint: 'Step 3' },
                  ],
                },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
