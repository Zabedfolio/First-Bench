import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-gray-50">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <img
            src="/first-bench-icon.svg"
            alt="First Bench"
            width={24}
            height={24}
          />
          <span className="text-sm font-semibold text-gray-900">
            First Bench
          </span>
          <span className="text-xs text-gray-500">
            — Cohort &amp; Course Enrollment Platform
          </span>
        </div>
        <div className="flex gap-5 text-sm text-gray-600">
          <Link href="/courses" className="hover:text-emerald-700">
            Courses
          </Link>
          <Link href="/about" className="hover:text-emerald-700">
            About
          </Link>
          <Link href="/login" className="hover:text-emerald-700">
            Sign in
          </Link>
        </div>
      </div>
    </footer>
  );
}
