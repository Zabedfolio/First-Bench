'use client';

import Link from 'next/link';

export function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/first-bench-icon.svg"
            alt="First Bench"
            width={28}
            height={28}
          />
          <span className="font-bold text-gray-900">First Bench</span>
        </Link>

        <nav className="flex items-center gap-5 text-sm text-gray-700">
          <Link href="/courses" className="hover:text-gray-900">
            Courses
          </Link>
          <Link href="/about" className="hover:text-gray-900">
            About
          </Link>
          <Link href="/login" className="hover:text-gray-900">
            Sign in
          </Link>
          <Link href="/register" className="font-semibold text-emerald-700">
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}
