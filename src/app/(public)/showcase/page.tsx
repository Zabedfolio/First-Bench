'use client';

import { PaymentForm } from 'motion-brew/payment-form';

export default function ShowcasePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-14">
      <div>
        <h1 className="text-3xl font-bold text-brand-gradient">
          Motion Brew Showcase
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Interactive showcase of Motion Brew UI components. Note: Real
          checkouts redirect to SSLCommerz and never collect card details inside
          First Bench.
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
        <PaymentForm
          title="Demo Card Form (Showcase Only)"
          subtitle="Real payments are processed exclusively on SSLCommerz."
          cta="Preview Only"
          onSubmit={async () => {}}
        />
      </div>
    </div>
  );
}
