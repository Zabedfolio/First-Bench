'use client';

import { ArrowRight, CheckCircle2, Lock, ShieldCheck, Users } from 'lucide-react';
import Link from 'next/link';
import { BlurText } from '@/components/blur-text';

const PILLARS = [
  {
    title: 'Atomic Seat Reservations',
    description:
      'Every enrollment reserves a seat inside an atomic transaction so limited-capacity cohorts never overbook.',
    icon: Lock,
  },
  {
    title: 'Verified Payments',
    description:
      'SSLCommerz transactions are verified server-side for status, amount, currency, and idempotency before confirmation.',
    icon: ShieldCheck,
  },
  {
    title: 'Role-Based Accountability',
    description:
      'Dedicated workspaces for students, instructors, and admins keep attendance codes, approvals, and schedules clear.',
    icon: Users,
  },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-white pb-20">
      <section className="border-b border-gray-100 bg-gradient-to-b from-emerald-50/40 to-white py-16">
        <div className="mx-auto max-w-5xl px-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            About First Bench
          </span>
          <BlurText
            as="h1"
            trigger="mount"
            text="Built for live cohorts that never overbook"
            className="mt-2 text-3xl font-bold tracking-tight text-brand-gradient sm:text-5xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            First Bench is a cohort-based course enrollment platform designed for
            transparent seat availability, fair 30-minute reservation holds,
            and structured student-instructor accountability.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-3">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs"
              >
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#40E59D]/20 text-emerald-800">
                  <Icon className="size-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-gray-900">
                  {p.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-8">
          <h2 className="text-xl font-bold text-gray-900">
            How we keep every seat fair
          </h2>
          <ul className="mt-4 grid gap-3 text-sm text-gray-700 sm:grid-cols-2">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" />
              <span>30-minute temporary hold before payment completes</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" />
              <span>Automatic seat return on cancellation or expiry</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" />
              <span>Unique 6-digit enrollment code for class check-in</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" />
              <span>Reviews restricted to approved or completed students</span>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#40E59D] px-5 py-2.5 text-sm font-semibold text-gray-950 transition hover:bg-[#34d38e]"
            >
              Explore Cohorts <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
