'use client';

import { useQuery } from '@tanstack/react-query';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { AuraCard } from 'motion-brew/aura-card';
import { BackspaceText } from 'motion-brew/backspace-text';
import { BlurAccordion } from 'motion-brew/blur-accordion';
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
  startDate: string;
  instructorId?: { name: string };
}

const FAQ_ITEMS = [
  {
    id: 'hold',
    title: 'How long is my seat reserved before payment?',
    content: (
      <p className="text-sm text-gray-600">
        When you click Reserve Seat, your seat is locked atomically for 30
        minutes while you complete SSLCommerz checkout. If payment is not
        completed in time, the hold expires and the seat returns to the pool.
      </p>
    ),
  },
  {
    id: 'sslcommerz',
    title: 'How is my payment verified?',
    content: (
      <p className="text-sm text-gray-600">
        First Bench never collects card details. You pay on SSLCommerz, and our
        server verifies the transaction ID, amount, currency, and validation ID
        idempotently with SSLCommerz before marking your enrollment paid.
      </p>
    ),
  },
  {
    id: 'decline',
    title: 'What happens if an instructor declines a paid enrollment?',
    content: (
      <p className="text-sm text-gray-600">
        The seat is released immediately and your payment record is flagged as{' '}
        <code>refund_required</code> for processing.
      </p>
    ),
  },
  {
    id: 'cancel',
    title: 'Can I cancel a pending seat hold?',
    content: (
      <p className="text-sm text-gray-600">
        Yes. From your Student Dashboard, you can cancel any pending hold
        (with a short undo window) and the seat is released right away.
      </p>
    ),
  },
];

export default function HomePage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['featured-courses'],
    queryFn: () => apiFetch<CourseItem[]>('/courses?limit=6&sort=popular'),
  });

  const courses = data?.data ?? [];
  const topCourse = courses[0];

  const categoryCounts = courses.reduce<Record<string, number>>((acc, c) => {
    acc[c.category] = (acc[c.category] || 0) + 1;
    return acc;
  }, {});

  const prismCards: PrismCard[] = Object.entries(categoryCounts).map(
    ([cat, count]) => ({
      label: cat,
      value: count,
      suffix: count === 1 ? ' course' : ' courses',
      caption: 'Open cohorts',
      hues: ['#40E59D', '#14B8A6'],
    })
  );

  return (
    <div className="bg-white">
      {/* Section 1: Above-the-Fold Hero */}
      <section className="relative overflow-hidden border-b border-gray-100">
        <div className="pointer-events-none absolute inset-0 opacity-15">
          <PixelBlast color="#14B8A6" shape="circle" density={0.5} />
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <div className="mb-3 text-sm font-medium text-emerald-800">
              <FlipWords
                before="Learn"
                words={['practical', 'cohort-based', 'live']}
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

            <p className="mt-4 max-w-xl text-base text-gray-600 sm:text-lg">
              First Bench connects students with hands-on instructors. Hold a
              limited-capacity seat for 30 minutes, pay securely via SSLCommerz,
              and track your cohort from one dashboard.
            </p>

            <div className="mt-3 text-xs text-gray-500">
              Popular topics:{' '}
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
                Explore Cohorts
              </MagneticButton>
              <Link
                href="/register"
                className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
              >
                Join as Student
              </Link>
            </div>
          </div>

          {/* Right Column: Live Next Starting Cohort Card */}
          <div className="md:col-span-5">
            {topCourse ? (
              <div className="rounded-2xl border border-gray-200 bg-white/95 p-6 shadow-sm backdrop-blur">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800">
                    Next Starting Cohort
                  </span>
                  <span className="text-gray-500">{topCourse.level}</span>
                </div>
                <h2 className="mt-3 text-lg font-bold text-gray-900">
                  {topCourse.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                  {topCourse.summary}
                </p>

                <div className="mt-4 space-y-2 border-y border-gray-100 py-3 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Instructor</span>
                    <span className="font-medium text-gray-900">
                      {topCourse.instructorId?.name || 'First Bench Instructor'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Starts</span>
                    <span className="font-medium text-gray-900">
                      {new Date(topCourse.startDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Seats available</span>
                    <span className="font-semibold text-emerald-700">
                      {Math.max(0, topCourse.capacity - topCourse.seatsTaken)} of{' '}
                      {topCourse.capacity}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full bg-brand-glow"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.round(
                            (topCourse.seatsTaken / Math.max(1, topCourse.capacity)) *
                              100
                          )
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">
                    ৳{topCourse.price.toLocaleString()}
                  </span>
                  <Link
                    href={`/courses/${topCourse.slug}`}
                    className="rounded-lg bg-[#40E59D] px-4 py-2 text-xs font-semibold text-gray-950 transition hover:bg-[#34d38e]"
                  >
                    View Cohort →
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-gray-200 bg-white/95 p-6 shadow-sm">
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  Live Cohort Platform
                </span>
                <h2 className="mt-3 text-lg font-bold text-gray-900">
                  Fair, Atomic Seat Reservations
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Browse open courses, hold a seat for 30 minutes, and complete
                  verified payment via SSLCommerz.
                </p>
                <Link
                  href="/courses"
                  className="mt-4 inline-block rounded-lg bg-[#40E59D] px-4 py-2 text-xs font-semibold text-gray-950"
                >
                  Browse Courses →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 2: Platform Guarantees Strip */}
      <section className="border-b border-gray-100 bg-gray-50/70">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
              Atomic Seat Locks
            </p>
            <p className="mt-0.5 text-xs text-gray-600">
              MongoDB transactions prevent overbooking
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
              30-Minute Hold Window
            </p>
            <p className="mt-0.5 text-xs text-gray-600">
              Safe checkout window before seat release
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
              SSLCommerz Verified
            </p>
            <p className="mt-0.5 text-xs text-gray-600">
              Server-side val_id &amp; amount validation
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
              First-Party Sessions
            </p>
            <p className="mt-0.5 text-xs text-gray-600">
              Secure httpOnly cookie authentication
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Featured Cohorts (Real API Data) */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <BlurText
              as="h2"
              text="Featured Cohorts"
              className="text-2xl font-bold text-brand-gradient"
            />
            <p className="mt-1 text-sm text-gray-500">
              Live seats updated atomically on every reservation
            </p>
          </div>
          <Link
            href="/courses"
            className="text-sm font-semibold text-emerald-700 hover:underline"
          >
            View all courses →
          </Link>
        </div>

        {isLoading && (
          <div className="space-y-4">
            <ShimmerText text="Loading live cohorts..." className="text-sm" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-56 animate-pulse rounded-2xl border border-gray-200 bg-gray-100"
                />
              ))}
            </div>
          </div>
        )}

        {isError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
            Could not load courses right now.{' '}
            <button
              type="button"
              onClick={() => refetch()}
              className="font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && courses.length === 0 && (
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center text-sm text-gray-600">
            No published courses yet. Run the seed script or publish one from
            the Instructor Dashboard.
          </div>
        )}

        {!isLoading && !isError && courses.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const seatsLeft = Math.max(0, course.capacity - course.seatsTaken);
              const fillPct = Math.min(
                100,
                Math.round(
                  (course.seatsTaken / Math.max(1, course.capacity)) * 100
                )
              );

              return (
                <TiltCard key={course._id} maxTilt={4} hoverScale={1.01}>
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
                      <p className="mt-3 text-xs text-gray-500">
                        {course.instructorId?.name || 'First Bench Instructor'} •
                        Starts {new Date(course.startDate).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="mt-5 space-y-2 border-t border-gray-100 pt-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-bold text-gray-900">
                          ৳{course.price.toLocaleString()}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            seatsLeft > 0 ? 'text-emerald-700' : 'text-red-600'
                          }`}
                        >
                          {seatsLeft > 0
                            ? `${seatsLeft} of ${course.capacity} seats left`
                            : 'Cohort Full'}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full bg-brand-glow"
                          style={{ width: `${fillPct}%` }}
                        />
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              );
            })}
          </div>
        )}

        {/* Section 4: Categories (Real Counts Only) */}
        {prismCards.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-gray-500">
              Browse by Category
            </h3>
            <PrismCarousel cards={prismCards} />
          </div>
        )}
      </section>

      {/* Section 5: How Enrollment Works & Feature Spotlight */}
      <section className="border-y border-gray-100 bg-gray-50/60 py-14">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-brand-gradient">
              How Enrollment Works
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Simple, transparent steps from picking a cohort to joining class.
            </p>

            <ol className="mt-6 space-y-4">
              <li className="rounded-xl border border-gray-200 bg-white p-4">
                <span className="text-xs font-bold text-emerald-700">
                  STEP 1
                </span>
                <h3 className="font-semibold text-gray-900">
                  Reserve a Seat (30-Minute Hold)
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Click Reserve Seat on any open cohort to lock your spot
                  atomically while you check out.
                </p>
              </li>
              <li className="rounded-xl border border-gray-200 bg-white p-4">
                <span className="text-xs font-bold text-emerald-700">
                  STEP 2
                </span>
                <h3 className="font-semibold text-gray-900">
                  Pay Securely via SSLCommerz
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Complete payment on SSLCommerz. Our backend validates the
                  transaction before confirming.
                </p>
              </li>
              <li className="rounded-xl border border-gray-200 bg-white p-4">
                <span className="text-xs font-bold text-emerald-700">
                  STEP 3
                </span>
                <h3 className="font-semibold text-gray-900">
                  Instructor Approval &amp; Check-In
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Your instructor approves your enrollment and verifies your
                  6-digit enrollment code in class.
                </p>
              </li>
            </ol>
          </div>

          <div className="space-y-6">
            <ContourFeatureCard color="#14B8A6">
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900">
                  Zero Overbooking Guarantee
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  If two students click Reserve on the last seat at the exact
                  same millisecond, MongoDB&apos;s atomic transaction ensures
                  exactly one succeeds and the second receives a clean 409
                  response.
                </p>
              </div>
            </ContourFeatureCard>

            <AuraCard
              title="First Bench Workflow"
              description="Everything you need from discovery to verified enrollment."
              colors={['#047857', '#0F766E', '#14B8A6', '#40E59D']}
              accent="#40E59D"
              scenes={[
                {
                  query: 'reserve cohort seat',
                  results: [
                    { label: 'Reserve 30m Seat Hold', icon: 'deploy', hint: 'Step 1' },
                    { label: 'Verify via SSLCommerz', icon: 'card', hint: 'Step 2' },
                    { label: 'Approve & Start Learning', icon: 'team', hint: 'Step 3' },
                  ],
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Section 6: Enrollment FAQs & Final CTA */}
      <section className="mx-auto max-w-4xl space-y-12 px-4 py-14">
        <div>
          <h2 className="mb-6 text-2xl font-bold text-brand-gradient">
            Frequently Asked Questions
          </h2>
          <BlurAccordion
            items={FAQ_ITEMS}
            className="w-full border border-gray-200 shadow-sm"
          />
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Ready to claim your bench?
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Browse open cohorts or create an account to reserve your seat.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/courses"
              className="rounded-xl bg-[#40E59D] px-6 py-3 text-sm font-semibold text-gray-950 transition hover:bg-[#34d38e]"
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
      </section>
    </div>
  );
}
