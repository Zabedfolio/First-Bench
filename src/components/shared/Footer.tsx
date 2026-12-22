import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-gray-200 bg-white pb-24 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src="/first-bench-icon.svg"
                alt="First Bench"
                width={28}
                height={28}
              />
              <span className="text-base font-bold text-gray-950">
                First Bench
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-gray-500">
              Live, limited-capacity cohort courses with atomic 30-minute seat
              reservations and SSLCommerz verified checkout.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              Platform
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-emerald-700">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-emerald-700">
                  Explore Courses
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-700">
                  About First Bench
                </Link>
              </li>
            </ul>
          </div>

          {/* Accounts */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              Account
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/login" className="hover:text-emerald-700">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-emerald-700">
                  Create Account
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/student"
                  className="hover:text-emerald-700"
                >
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/instructor"
                  className="hover:text-emerald-700"
                >
                  Instructor Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Guarantees */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              Enrollment Safety
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-gray-600">
              <li>• Atomic MongoDB Seat Locks</li>
              <li>• 30-Minute Hold Window</li>
              <li>• SSLCommerz Server Verification</li>
              <li>• First-Party httpOnly Sessions</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-gray-100 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center">
          <p>© 2026 First Bench. All rights reserved.</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-800">
            <span className="size-1.5 rounded-full bg-[#40E59D]" />
            Cohort Enrollment Platform
          </span>
        </div>
      </div>
    </footer>
  );
}
