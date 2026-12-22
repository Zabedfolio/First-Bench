import Link from 'next/link';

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
  return (
    <section className="relative flex min-h-[calc(100vh-130px)] w-full flex-col items-center justify-center overflow-hidden bg-white px-4 py-20 text-center">
      {/* Subtle light-mode mint aura */}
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
            <BenchIcon />
            <span className="font-semibold text-gray-950">small cohorts</span>
            <span>+</span>
            <AccountabilitySparkIcon />
            <span className="font-semibold text-gray-950">
              real accountability
            </span>
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-gray-500 sm:text-lg">
          Reserve your front-row seat, learn live with industry instructors, and
          track every milestone in one place.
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
  );
}
