'use client';

import { useQuery } from '@tanstack/react-query';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { AnnotationText } from 'motion-brew/annotation-text';
import { AuraCard } from 'motion-brew/aura-card';
import { BackspaceText } from 'motion-brew/backspace-text';
import { BinaryText } from 'motion-brew/binary-text';
import { BlurText } from 'motion-brew/blur-text';
import { ContourFeatureCard } from 'motion-brew/contour-feature-card';
import { DepthCarousel } from 'motion-brew/depth-carousel';
import { DuoFlip } from 'motion-brew/duo-flip';
import { FlipWords } from 'motion-brew/flip-words';
import { GradientCard } from 'motion-brew/gradient-card';
import { GradientText } from 'motion-brew/gradient-text';
import { HighlightText } from 'motion-brew/highlight-text';
import { MagneticButton } from 'motion-brew/magnetic-button';
import { PixelFeatureCard } from 'motion-brew/pixel-feature-card';
import { PrismCarousel, type PrismCard } from 'motion-brew/prism-carousel';
import { RotatingText } from 'motion-brew/rotating-text';
import { ShimmerText } from 'motion-brew/shimmer-text';
import { TiltCard } from 'motion-brew/tilt-card';
import { TiltCarousel } from 'motion-brew/tilt-carousel';
import { WaveText } from 'motion-brew/wave-text';
import { apiFetch } from '@/lib/api';

const PixelBlast = dynamic(
  () => import('motion-brew/pixel-blast').then((m) => m.PixelBlast),
  { ssr: false }
);
const ContourLines = dynamic(
  () => import('motion-brew/contour-lines').then((m) => m.ContourLines),
  { ssr: false }
);
const MagneticFlow = dynamic(
  () => import('motion-brew/magnetic-flow').then((m) => m.MagneticFlow),
  { ssr: false }
);
const PrismFlow = dynamic(
  () => import('motion-brew/prism-flow').then((m) => m.PrismFlow),
  { ssr: false }
);
const PixelScroll = dynamic(
  () => import('motion-brew/pixel-scroll').then((m) => m.PixelScroll),
  { ssr: false }
);
const TideReveal = dynamic(
  () => import('motion-brew/tide-reveal').then((m) => m.TideReveal),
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
  ratingAvg: number;
  coverUrl?: string;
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

  const prismCards: PrismCard[] =
    Object.entries(categoryCounts).length > 0
      ? Object.entries(categoryCounts).map(([cat, count]) => ({
          label: cat,
          value: count,
          suffix: count === 1 ? ' course' : ' courses',
          caption: 'Live seats available',
          hues: ['#40E59D', '#14B8A6'],
        }))
      : [
          {
            label: 'Web Development',
            value: 0,
            suffix: ' courses',
            caption: 'Publish courses to populate',
            hues: ['#40E59D', '#14B8A6'],
          },
        ];

  return (
    <div className="bg-white">
      {/* Hero with PixelBlast background */}
      <section className="relative overflow-hidden border-b border-gray-100">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <PixelBlast color="#14B8A6" shape="circle" density={0.6} />
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 px-4 py-16 md:flex-row md:items-center md:py-24">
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

          <div className="hidden shrink-0 md:block">
            <RotatingText
              text="FIRST BENCH • LIVE COHORTS • ATOMIC SEATS • "
              size={170}
              className="text-emerald-800"
            />
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <BlurText
              as="h2"
              text="Featured Courses"
              className="text-2xl font-bold text-brand-gradient"
            />
            <div className="mt-1 text-sm text-gray-500">
              <BinaryText text="Engineering, backend, and UI cohorts" />
            </div>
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
                <TiltCard key={course._id} maxTilt={6} hoverScale={1.01}>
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

        <div className="mt-12">
          <PrismCarousel cards={prismCards} />
        </div>
      </section>

      {/* Platform Features & Student vs Instructor */}
      <section className="relative overflow-hidden border-y border-gray-100 bg-gray-50/60 py-14">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <ContourLines />
        </div>
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="mb-8 flex flex-col gap-2">
            <WaveText
              as="h2"
              text="Built for fair enrollment"
              strength={16}
              className="text-2xl font-bold text-gray-900"
            />
            <p className="text-sm text-gray-600">
              <HighlightText text="Every seat hold is atomic" /> and{' '}
              <AnnotationText type="underline" color="#14B8A6">
                verified server-side
              </AnnotationText>
              .
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <ContourFeatureCard color="#14B8A6">
              <div className="p-5">
                <h3 className="font-bold text-gray-900">Atomic Seat Holds</h3>
                <p className="mt-1 text-sm text-gray-600">
                  30-minute reservations inside MongoDB transactions prevent overbooking.
                </p>
              </div>
            </ContourFeatureCard>
            <PixelFeatureCard color="#14B8A6" />
            <GradientCard
              label="Seat Fill Rate"
              value={85}
              reference={75}
              min={0}
              max={100}
            />
            <AuraCard
              title="First-Party Auth"
              description="Better Auth sessions proxied through /api/* stay first-party."
            />
          </div>

          <div className="mt-12 grid items-center gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Two Sides, One Bench
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Students reserve seats and track progress; instructors manage
                cohorts, approve payments, and publish announcements.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="h-24 overflow-hidden rounded-xl border border-gray-200 bg-white">
                  <MagneticFlow />
                </div>
                <div className="h-24 overflow-hidden rounded-xl border border-gray-200 bg-white">
                  <PrismFlow />
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <DuoFlip />
            </div>
          </div>
        </div>
      </section>

      {/* Visual Carousels & Scroll Transitions */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <TideReveal>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              Cohort Highlights
            </h2>
            <div className="w-40">
              <PixelScroll />
            </div>
          </div>
        </TideReveal>
        <div className="grid gap-8 lg:grid-cols-2">
          <DepthCarousel />
          <TiltCarousel />
        </div>
      </section>
    </div>
  );
}
