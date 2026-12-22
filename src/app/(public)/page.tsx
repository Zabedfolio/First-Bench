import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900">First Bench</h1>
      <p className="mt-2 text-sm text-gray-600">
        Project setup ready. Design and components cleared.
      </p>
      <div className="mt-6 flex gap-4 text-sm font-medium">
        <Link href="/courses" className="text-emerald-700 underline">
          Courses
        </Link>
        <Link href="/login" className="text-gray-700 underline">
          Sign in
        </Link>
      </div>
    </div>
  );
}
