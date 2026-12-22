'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { ContactCard } from 'motion-brew/contact-card';
import { IntegrationHub } from 'motion-brew/integration-hub';
import { OrbitCard } from 'motion-brew/orbit-card';
import { ProjectIndex } from 'motion-brew/project-index';
import { TeamMemberCard } from 'motion-brew/team-member-card';
import { TeamMorph } from 'motion-brew/team-morph';

const GlobeCard = dynamic(
  () => import('motion-brew/globe-card').then((m) => m.GlobeCard),
  { ssr: false }
);
const InfiniteGallery = dynamic(
  () => import('motion-brew/infinite-gallery').then((m) => m.InfiniteGallery),
  { ssr: false }
);
const SpatialGallery = dynamic(
  () => import('motion-brew/spatial-gallery').then((m) => m.SpatialGallery),
  { ssr: false }
);

function AboutContent() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-14">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-brand-gradient">
          About First Bench
        </h1>
        <p className="mt-3 text-base leading-relaxed text-gray-600">
          First Bench is a cohort-based course enrollment platform built for
          transparent seat availability, fair concurrency-safe reservations, and
          seamless instructor-student workflows.
        </p>
      </div>

      <section className="grid gap-8 lg:grid-cols-2">
        <GlobeCard />
        <IntegrationHub />
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Instructors &amp; Team</h2>
        <div className="grid gap-8 lg:grid-cols-2">
          <TeamMorph />
          <TeamMemberCard
            name="Tariq Hasan"
            role="Lead Cohort Instructor"
            bio="Full-stack systems engineer teaching Next.js, Express, and distributed MongoDB patterns."
          />
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <OrbitCard />
        <ProjectIndex />
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Cohort Showcase</h2>
        <div className="grid gap-8 lg:grid-cols-2">
          <InfiniteGallery />
          <SpatialGallery />
        </div>
      </section>

      <section>
        <ContactCard />
      </section>
    </div>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-14" />}>
      <AboutContent />
    </Suspense>
  );
}
