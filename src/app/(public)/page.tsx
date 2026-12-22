'use client';

import { CalendarCheck, Lock, ShieldCheck, Users } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRef } from 'react';
import { BlurText } from 'motion-brew/blur-text';
import { TiltCard } from 'motion-brew/tilt-card';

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
  startDate: string;
  instructorName: string;
  coverUrl: string;
}

const FEATURED_COHORTS: CourseItem[] = [
  {
    _id: 'cohort-1',
    title: 'Full-Stack Next.js & Express Bootcamp',
    slug: 'fullstack-nextjs-express-bootcamp',
    summary:
      'Build production web apps with TypeScript, MongoDB, and atomic transactions.',
    category: 'Web Development',
    level: 'Intermediate',
    price: 4500,
    capacity: 25,
    seatsTaken: 18,
    startDate: '2027-01-10',
    instructorName: 'Tariq Hasan',
    coverUrl: '/courses/nextjs-express.jpg',
  },
  {
    _id: 'cohort-2',
    title: 'System Design for Backend Engineers',
    slug: 'system-design-backend-engineers',
    summary:
      'Master caching, queues, transactions, and fault-tolerant APIs.',
    category: 'Backend',
    level: 'Advanced',
    price: 5500,
    capacity: 20,
    seatsTaken: 15,
    startDate: '2027-01-17',
    instructorName: 'Tariq Hasan',
    coverUrl: '/courses/system-design.jpg',
  },
  {
    _id: 'cohort-3',
    title: 'UI Engineering with Tailwind CSS & Motion',
    slug: 'ui-engineering-tailwind-motion',
    summary:
      'Craft responsive, accessible interfaces with modern CSS and spring physics.',
    category: 'Design & UI',
    level: 'Beginner',
    price: 3000,
    capacity: 30,
    seatsTaken: 19,
    startDate: '2027-01-20',
    instructorName: 'Tariq Hasan',
    coverUrl: '/courses/ui-motion.jpg',
  },
];

const STUDENT_BENEFITS = [
  {
    title: 'Capped Cohorts, Real Accountability',
    description:
      'Every batch has a strict seat limit so instructors know your name, answer questions live, and keep you on track.',
    icon: Users,
  },
  {
    title: 'Guaranteed Seat Locks (30-Min Hold)',
    description:
      'Your seat is reserved atomically the moment you click Enroll—no overbooking or losing your spot mid-checkout.',
    icon: Lock,
  },
  {
    title: 'Structured Schedule & Milestones',
    description:
      'Know the exact start date, class days, and module-by-module curriculum upfront, tracked in your Student Dashboard.',
    icon: CalendarCheck,
  },
  {
    title: 'Verified Payments & Fast Check-In',
    description:
      'Pay safely on SSLCommerz (zero card fields on our site) and get a 6-digit enrollment code for instant class verification.',
    icon: ShieldCheck,
  },
];

function BenchIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="inline-block size-9 shrink-0 sm:size-12 md:size-14"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="benchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#40E59D" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      <rect x="4" y="8" width="28" height="5" rx="2" fill="url(#benchGrad)" />
      <rect x="7" y="13" width="3.5" height="6.5" rx="1" fill="#047857" />
      <rect x="25.5" y="13" width="3.5" height="6.5" rx="1" fill="#047857" />
      <rect x="2" y="19.5" width="32" height="5.5" rx="2" fill="#40E59D" />
      <rect x="5.5" y="25" width="4" height="7" rx="1" fill="#0F766E" />
      <rect x="26.5" y="25" width="4" height="7" rx="1" fill="#0F766E" />
    </svg>
  );
}

function AccountabilitySparkIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="inline-block size-9 shrink-0 drop-shadow-[0_0_12px_rgba(64,229,157,0.55)] sm:size-12 md:size-14"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sparkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#40E59D" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <path
        d="M18 3L21.8 14.2L33 18L21.8 21.8L18 33L14.2 21.8L3 18L14.2 14.2L18 3Z"
        fill="url(#sparkGrad)"
      />
      <path
        d="M13.8 18.2L16.7 21.1L22.5 15.1"
        fill="none"
        stroke="#030712"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomePage() {
  const benefitsRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: benefitsRef,
    offset: ['start end', 'end start'],
  });

  const benefitsBg = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    ['#ffffff', '#ecfdf5', '#f0fdfa']
  );

  return (
    <div className="w-full bg-white">
      {/* Section 1: Editorial Hero */}
      <section className="relative flex min-h-[calc(100vh-130px)] w-full flex-col items-center justify-center overflow-hidden bg-white px-4 py-20 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(64,229,157,0.18) 0%, rgba(20,184,166,0.08) 45%, transparent 72%)',
          }}
        />

        <div className="relative mx-auto max-w-5xl">
          <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-gray-400 sm:text-6xl md:text-7xl">
            <span className="block">The future</span>
            <span className="block">of online learning</span>
            <span className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4">
              <span>is</span>
              <span className="inline-flex items-center gap-2 sm:gap-3">
                <BenchIcon />
                <span className="font-semibold text-gray-950">small cohorts</span>
              </span>
              <span>+</span>
              <span className="inline-flex items-center gap-2 sm:gap-3">
                <AccountabilitySparkIcon />
                <span className="font-semibold text-gray-950">
                  real accountability
                </span>
              </span>
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-gray-500 sm:text-lg">
            Reserve your front-row seat, learn live with industry instructors,
            and track every milestone in one place.
          </p>

          <div className="mt-10 flex justify-center">
            <Link
              href="/courses"
              className="inline-flex items-center justify-center rounded-xl border border-emerald-500/40 bg-white px-7 py-3.5 text-sm font-semibold text-gray-950 shadow-[0_0_28px_rgba(64,229,157,0.45)] transition duration-200 hover:bg-[#40E59D] hover:shadow-[0_0_36px_rgba(64,229,157,0.65)]"
            >
              Find Your Cohort
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2A: Guarantees Strip */}
      <section className="w-full border-y border-gray-100 bg-gray-50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-7 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
              Atomic Seat Locks
            </p>
            <p className="mt-1 text-xs text-gray-600">
              MongoDB transactions prevent overbooking
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
              30-Minute Hold Window
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Safe checkout window before seat release
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
              SSLCommerz Verified
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Server-side val_id &amp; amount validation
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
              First-Party Sessions
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Secure httpOnly cookie authentication
            </p>
          </div>
        </div>
      </section>

      {/* Section 2B: Featured Live Cohorts */}
      <section className="w-full bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <BlurText
                as="h2"
                text="Featured Live Cohorts"
                className="text-2xl font-bold text-brand-gradient sm:text-3xl"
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

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_COHORTS.map((course) => {
              const seatsLeft = Math.max(0, course.capacity - course.seatsTaken);
              const fillPct = Math.min(
                100,
                Math.round(
                  (course.seatsTaken / Math.max(1, course.capacity)) * 100
                )
              );

              return (
                <TiltCard
                  key={course._id}
                  maxTilt={3}
                  hoverScale={1.01}
                  className="h-full"
                >
                  <Link
                    href={`/courses/${course.slug}`}
                    className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:border-teal-400"
                  >
                    <div>
                      <div className="aspect-video w-full overflow-hidden bg-gray-100">
                        <img
                          src={course.coverUrl}
                          alt={course.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-6 pb-0">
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
                          {course.instructorName} • Starts{' '}
                          {new Date(course.startDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2 border-t border-gray-100 px-6 pb-6 pt-4">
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
        </div>
      </section>

      {/* Section 3: Student Benefits with Scroll-Driven Color & Reveal */}
      <motion.section
        ref={benefitsRef}
        style={{
          backgroundColor: prefersReducedMotion ? '#ecfdf5' : benefitsBg,
        }}
        className="w-full border-t border-emerald-100 py-20"
      >
        <div className="mx-auto max-w-7xl px-4">
          <TideReveal>
            <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Why First Bench
                </span>
                <h2 className="mt-2 text-2xl font-bold text-brand-gradient sm:text-3xl">
                  Built for students who finish what they start
                </h2>
                <p className="mt-2 text-sm text-gray-600 sm:text-base">
                  Skip lonely video playlists. Every cohort pairs small-group
                  accountability with reliable seat reservations and verified
                  checkout.
                </p>
              </div>
              <div className="w-40 shrink-0">
                <PixelScroll />
              </div>
            </div>
          </TideReveal>

          <div className="grid gap-6 md:grid-cols-2">
            {STUDENT_BENEFITS.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 24 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl border border-emerald-200/70 bg-white/95 p-6 shadow-xs backdrop-blur"
                >
                  <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#40E59D]/20 text-emerald-800">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-gray-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>
    </div>
  );
}
