'use client';

import {
  ArrowRight,
  CalendarCheck,
  Clock,
  KeyRound,
  Lock,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import Link from 'next/link';
import { useRef } from 'react';
import { BlurText } from '@/components/blur-text';
import { BlurAccordion } from 'motion-brew/blur-accordion';
import { TiltCard } from 'motion-brew/tilt-card';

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
  instructorInitials: string;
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
    instructorInitials: 'TH',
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
    instructorInitials: 'TH',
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
    instructorInitials: 'TH',
    coverUrl: '/courses/ui-motion.jpg',
  },
];

const GUARANTEES = [
  {
    title: 'Atomic Seat Locks',
    subtitle: 'MongoDB transactions prevent overbooking',
    icon: Lock,
  },
  {
    title: '30-Minute Hold Window',
    subtitle: 'Safe checkout window before seat release',
    icon: Clock,
  },
  {
    title: 'SSLCommerz Verified',
    subtitle: 'Server-side val_id & amount validation',
    icon: ShieldCheck,
  },
  {
    title: 'First-Party Sessions',
    subtitle: 'Secure httpOnly cookie authentication',
    icon: KeyRound,
  },
];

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
            <BlurText
              as="span"
              text="The future"
              trigger="mount"
              className="block"
            />
            <BlurText
              as="span"
              text="of online learning"
              trigger="mount"
              delay={0.12}
              className="block"
            />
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

          <BlurText
            as="p"
            trigger="mount"
            delay={0.25}
            text="Reserve your front-row seat, learn live with industry instructors, and track every milestone in one place."
            className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-gray-500 sm:text-lg"
          />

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

      {/* Section 2: Guarantees Bar */}
      <section className="w-full border-y border-gray-200/80 bg-gray-50/80">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {GUARANTEES.map((g) => {
            const Icon = g.icon;
            return (
              <div
                key={g.title}
                className="flex items-start gap-3.5 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-2xs"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon className="size-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-gray-900">
                    {g.title}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">{g.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Featured Live Cohorts */}
      <section className="w-full bg-white py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Open Batches
              </span>
              <BlurText
                as="h2"
                text="Featured Live Cohorts"
                className="mt-1 text-3xl font-bold tracking-tight text-brand-gradient sm:text-4xl"
              />
              <p className="mt-1.5 text-sm text-gray-500">
                Live seats updated atomically on every reservation
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-800 transition hover:border-emerald-300 hover:text-emerald-800"
            >
              View all courses <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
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
                    className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs transition hover:border-teal-400 hover:shadow-md"
                  >
                    <div>
                      <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                        <img
                          src={course.coverUrl}
                          alt={course.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 shadow-xs backdrop-blur">
                          <span className="size-1.5 rounded-full bg-[#40E59D]" />
                          {seatsLeft} seats left
                        </span>
                      </div>

                      <div className="p-6 pb-0">
                        <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                          <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">
                            {course.category}
                          </span>
                          <span>{course.level}</span>
                        </div>
                        <h3 className="mt-3 text-lg font-bold text-gray-900 group-hover:text-emerald-800">
                          {course.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                          {course.summary}
                        </p>

                        <div className="mt-4 flex items-center gap-2.5">
                          <span className="flex size-7 items-center justify-center rounded-full bg-[#40E59D]/25 text-xs font-bold text-emerald-900">
                            {course.instructorInitials}
                          </span>
                          <span className="text-xs text-gray-600">
                            {course.instructorName} • Starts{' '}
                            {new Date(course.startDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5 border-t border-gray-100 px-6 pb-6 pt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-950">
                          ৳{course.price.toLocaleString()}
                        </span>
                        <span className="text-xs font-semibold text-emerald-700">
                          {fillPct}% filled ({seatsLeft}/{course.capacity} open)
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

      {/* Section 4: Bento Student Benefits with Scroll-Driven Color Transition */}
      <motion.section
        ref={benefitsRef}
        style={{
          backgroundColor: prefersReducedMotion ? '#ecfdf5' : benefitsBg,
        }}
        className="w-full border-y border-emerald-100 py-20"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Why First Bench
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-gradient sm:text-4xl">
                Built for students who finish what they start
              </h2>
              <p className="mt-2 text-sm text-gray-600 sm:text-base">
                Skip lonely video playlists. Every cohort pairs small-group
                accountability with atomic seat reservations and verified
                checkout.
              </p>
            </div>
            <Link
              href="/register"
              className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-[#40E59D] px-5 py-2.5 text-sm font-semibold text-gray-950 transition hover:bg-[#34d38e]"
            >
              Join as Student <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Benefit 01 */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-emerald-200/80 bg-white/95 p-7 shadow-xs backdrop-blur"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#40E59D]/20 text-emerald-800">
                    <Users className="size-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-700">
                    01
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  Capped Cohorts, Real Accountability
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Every batch has a strict seat limit so instructors know your
                  name, review your progress, and answer questions live.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 rounded-xl border border-gray-100 bg-gray-50 p-3">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2.5 flex-1 rounded-full ${
                      i < 9 ? 'bg-[#40E59D]' : 'bg-gray-200'
                    }`}
                  />
                ))}
                <span className="ml-2 font-mono text-[11px] font-semibold text-gray-600">
                  Capped
                </span>
              </div>
            </motion.div>

            {/* Benefit 02 */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-emerald-200/80 bg-white/95 p-7 shadow-xs backdrop-blur"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#40E59D]/20 text-emerald-800">
                    <Lock className="size-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-700">
                    02
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  Guaranteed Seat Locks (30-Min Hold)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Your seat is locked inside a MongoDB transaction the moment
                  you click Enroll—no overbooking or lost spots mid-checkout.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50/70 px-4 py-2.5 text-xs">
                <span className="font-medium text-emerald-900">
                  Atomic seat hold active
                </span>
                <span className="rounded-md bg-white px-2 py-0.5 font-mono font-bold text-emerald-700 shadow-2xs">
                  30:00
                </span>
              </div>
            </motion.div>

            {/* Benefit 03 */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-emerald-200/80 bg-white/95 p-7 shadow-xs backdrop-blur"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#40E59D]/20 text-emerald-800">
                    <CalendarCheck className="size-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-700">
                    03
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  Structured Schedule &amp; Milestones
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Know the exact start date, class days, and syllabus upfront,
                  and track every status change from pending to completed.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                  1. Reserve
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">
                  2. Pay
                </span>
                <span className="rounded-full bg-[#40E59D] px-3 py-1 text-gray-950">
                  3. Approved
                </span>
              </div>
            </motion.div>

            {/* Benefit 04 */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-emerald-200/80 bg-white/95 p-7 shadow-xs backdrop-blur"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#40E59D]/20 text-emerald-800">
                    <ShieldCheck className="size-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-700">
                    04
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  Verified Payments &amp; Fast Check-In
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Pay safely on SSLCommerz (zero card fields on our site) and
                  receive a 6-digit enrollment code for instant verification.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 px-4 py-2.5">
                <span className="text-xs font-medium text-gray-600">
                  Check-in code
                </span>
                <span className="font-mono text-sm font-bold tracking-[0.25em] text-gray-900">
                  482915
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Section 5: Built for Students & Instructors */}
      <section className="w-full border-b border-gray-100 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Two Sides, One Platform
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-gradient sm:text-4xl">
              Designed for learners and instructors
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50/70 p-8">
              <div>
                <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
                  For Students
                </span>
                <h3 className="mt-4 text-xl font-bold text-gray-900">
                  Claim your seat without guesswork
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-gray-600">
                  <li>• Browse cohorts by category, level, and BDT budget</li>
                  <li>• Lock your seat for 30 minutes with one click</li>
                  <li>• Pay safely via SSLCommerz and track status live</li>
                  <li>• Leave verified reviews after approval or completion</li>
                </ul>
              </div>
              <Link
                href="/courses"
                className="mt-7 inline-flex w-fit items-center gap-1.5 rounded-xl bg-[#40E59D] px-5 py-2.5 text-sm font-semibold text-gray-950 transition hover:bg-[#34d38e]"
              >
                Browse Cohorts <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50/70 p-8">
              <div>
                <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-900">
                  For Instructors
                </span>
                <h3 className="mt-4 text-xl font-bold text-gray-900">
                  Run focused batches with full control
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-gray-600">
                  <li>• Publish cohorts with strict capacity and schedules</li>
                  <li>• Approve, complete, or decline paid enrollments</li>
                  <li>• Verify student 6-digit check-in codes in seconds</li>
                  <li>• Track real seats filled, ratings, and revenue</li>
                </ul>
              </div>
              <Link
                href="/register"
                className="mt-7 inline-flex w-fit items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
              >
                Get Started <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Enrollment FAQs */}
      <section className="w-full bg-gray-50/50 py-20">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              FAQs
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-gradient">
              Frequently Asked Questions
            </h2>
          </div>
          <BlurAccordion
            items={FAQ_ITEMS}
            className="w-full border border-gray-200 bg-white shadow-xs"
          />
        </div>
      </section>

      {/* Section 7: Final Conversion Banner */}
      <section className="w-full bg-gradient-to-r from-[#047857] to-[#0F766E] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to claim your bench?
            </h2>
            <p className="mt-1.5 text-sm text-emerald-100">
              Explore live cohorts or create a student account in seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/courses"
              className="rounded-xl bg-[#40E59D] px-6 py-3 text-sm font-semibold text-gray-950 transition hover:bg-[#34d38e]"
            >
              Browse Courses
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
