export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="text-3xl font-bold text-brand-gradient">
        About First Bench
      </h1>
      <p className="mt-4 text-base leading-relaxed text-gray-600">
        First Bench is a cohort-based course enrollment platform built for
        transparent seat availability, fair concurrency-safe reservations, and
        seamless instructor-student workflows.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
          <h2 className="font-bold text-gray-900">Atomic Seat Holds</h2>
          <p className="mt-2 text-sm text-gray-600">
            Every seat reservation runs inside a MongoDB transaction so
            limited-capacity courses never overbook.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
          <h2 className="font-bold text-gray-900">Verified Payments</h2>
          <p className="mt-2 text-sm text-gray-600">
            SSLCommerz transactions are validated server-side and idempotently
            before confirming any enrollment.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
          <h2 className="font-bold text-gray-900">Role Dashboards</h2>
          <p className="mt-2 text-sm text-gray-600">
            Dedicated views for students, instructors, and admins backed by real
            database aggregations.
          </p>
        </div>
      </div>
    </div>
  );
}
