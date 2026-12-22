'use client';

import dynamic from 'next/dynamic';
import { Suspense, useState } from 'react';
import { ActivityGrid } from 'motion-brew/activity-grid';
import { AnnotationText } from 'motion-brew/annotation-text';
import { BinaryText } from 'motion-brew/binary-text';
import { BookingCard } from 'motion-brew/booking-card';
import { BrandBridge } from 'motion-brew/brand-bridge';
import { CalendarAgenda } from 'motion-brew/calendar-agenda';
import { ChannelMix } from 'motion-brew/channel-mix';
import { ColumnCard } from 'motion-brew/column-card';
import { DecayCard } from 'motion-brew/decay-card';
import { DeployStreak } from 'motion-brew/deploy-streak';
import { DepthCarousel } from 'motion-brew/depth-carousel';
import { DeviceTraffic } from 'motion-brew/device-traffic';
import { DuoFlip } from 'motion-brew/duo-flip';
import { EventCard } from 'motion-brew/event-card';
import { FileDrop } from 'motion-brew/file-drop';
import { FluxCard } from 'motion-brew/flux-card';
import { GradientCard } from 'motion-brew/gradient-card';
import { GravityTagPile } from 'motion-brew/gravity-tag-pile';
import { GrowthStream } from 'motion-brew/growth-stream';
import { HighlightText } from 'motion-brew/highlight-text';
import { LiquidCard } from 'motion-brew/liquid-card';
import { MessageComposer } from 'motion-brew/message-composer';
import { MetalCardStack } from 'motion-brew/metal-card-stack';
import { MixChart } from 'motion-brew/mix-chart';
import { MonthCalendar } from 'motion-brew/month-calendar';
import { OrbitCard } from 'motion-brew/orbit-card';
import { PaymentForm } from 'motion-brew/payment-form';
import { PillTabs } from 'motion-brew/pill-tabs';
import { PixelFeatureCard } from 'motion-brew/pixel-feature-card';
import { PricingCard } from 'motion-brew/pricing-card';
import { ProjectIndex } from 'motion-brew/project-index';
import { PromptInput } from 'motion-brew/prompt-input';
import { ReactionCard } from 'motion-brew/reaction-card';
import { RecapCard } from 'motion-brew/recap-card';
import { RoadmapCard } from 'motion-brew/roadmap-card';
import { RollingCardStack } from 'motion-brew/rolling-card-stack';
import { RotatingText } from 'motion-brew/rotating-text';
import { ScoreCard } from 'motion-brew/score-card';
import { TeamMemberCard } from 'motion-brew/team-member-card';
import { TeamMorph } from 'motion-brew/team-morph';
import { TestimonialStack } from 'motion-brew/testimonial-stack';
import { TiltCarousel } from 'motion-brew/tilt-carousel';
import { VerifyFlow } from 'motion-brew/verify-flow';
import { VoicePrompt } from 'motion-brew/voice-prompt';
import { WalletCard } from 'motion-brew/wallet-card';
import { WaveText } from 'motion-brew/wave-text';

const ContourLines = dynamic(
  () => import('motion-brew/contour-lines').then((m) => m.ContourLines),
  { ssr: false }
);
const GlobeCard = dynamic(
  () => import('motion-brew/globe-card').then((m) => m.GlobeCard),
  { ssr: false }
);
const InfiniteGallery = dynamic(
  () => import('motion-brew/infinite-gallery').then((m) => m.InfiniteGallery),
  { ssr: false }
);
const LiquidMetalCard = dynamic(
  () => import('motion-brew/liquid-metal-card').then((m) => m.LiquidMetalCard),
  { ssr: false }
);
const MagneticFlow = dynamic(
  () => import('motion-brew/magnetic-flow').then((m) => m.MagneticFlow),
  { ssr: false }
);
const ParticleCard = dynamic(
  () => import('motion-brew/particle-card').then((m) => m.ParticleCard),
  { ssr: false }
);
const PixelScroll = dynamic(
  () => import('motion-brew/pixel-scroll').then((m) => m.PixelScroll),
  { ssr: false }
);
const PrismFlow = dynamic(
  () => import('motion-brew/prism-flow').then((m) => m.PrismFlow),
  { ssr: false }
);
const RibbonGallery = dynamic(
  () => import('motion-brew/ribbon-gallery').then((m) => m.RibbonGallery),
  { ssr: false }
);
const SpatialGallery = dynamic(
  () => import('motion-brew/spatial-gallery').then((m) => m.SpatialGallery),
  { ssr: false }
);
const TideReveal = dynamic(
  () => import('motion-brew/tide-reveal').then((m) => m.TideReveal),
  { ssr: false }
);

const TABS = [
  { id: 'text', label: 'Text & Motion' },
  { id: 'cards', label: 'Cards & Carousels' },
  { id: 'charts', label: 'Charts & Analytics' },
  { id: 'galleries', label: 'Galleries & 3D' },
  { id: 'interactive', label: 'Forms & Interactive' },
];

function ShowcaseContent() {
  const [tab, setTab] = useState('text');

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <div>
        <h1 className="text-3xl font-bold text-brand-gradient">
          Motion Brew Showcase
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Interactive gallery of showcase-only Motion Brew components kept
          separate from production product flows.
        </p>
      </div>

      <PillTabs tabs={TABS} value={tab} onValueChange={setTab} />

      {tab === 'text' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6">
            <WaveText text="Motion Typography" strength={14} />
            <HighlightText text="Highlighted statement" />
            <AnnotationText type="underline" color="#14B8A6">
              Annotated callout
            </AnnotationText>
            <BinaryText text="Binary decode reveal" />
          </div>
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-gray-200 bg-white p-6">
            <RotatingText text="FIRST BENCH • SHOWCASE • " size={160} />
            <PixelScroll />
          </div>
          <div className="h-40 overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <ContourLines />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-40 overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <MagneticFlow />
            </div>
            <div className="h-40 overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <PrismFlow />
            </div>
          </div>
          <div className="md:col-span-2">
            <TideReveal>
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center text-sm text-gray-700">
                TideReveal scroll-triggered container
              </div>
            </TideReveal>
          </div>
        </div>
      )}

      {tab === 'cards' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <PixelFeatureCard color="#14B8A6" />
          <GradientCard />
          <DuoFlip />
          <FluxCard />
          <DecayCard />
          <LiquidCard />
          <EventCard />
          <PricingCard />
          <RoadmapCard />
          <ReactionCard />
          <TeamMemberCard />
          <TeamMorph />
          <OrbitCard />
          <ProjectIndex />
          <MetalCardStack />
          <RollingCardStack />
          <TestimonialStack />
          <DepthCarousel />
          <TiltCarousel />
        </div>
      )}

      {tab === 'charts' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <RecapCard />
          <ScoreCard />
          <WalletCard />
          <ColumnCard />
          <CalendarAgenda />
          <DeployStreak />
          <GrowthStream />
          <MixChart />
          <ChannelMix />
          <DeviceTraffic />
          <ActivityGrid />
          <LiquidMetalCard />
        </div>
      )}

      {tab === 'galleries' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <GlobeCard />
          <ParticleCard />
          <RibbonGallery />
          <InfiniteGallery />
          <SpatialGallery />
        </div>
      )}

      {tab === 'interactive' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <PaymentForm
            title="Demo Card Form (Showcase Only)"
            subtitle="Real First Bench checkouts never collect card details."
            cta="Preview Only"
            onSubmit={async () => {}}
          />
          <BookingCard />
          <MonthCalendar />
          <BrandBridge />
          <VerifyFlow />
          <VoicePrompt microphone={false} />
          <div className="h-64 overflow-hidden rounded-2xl border border-gray-200 bg-white p-4">
            <GravityTagPile />
          </div>
          <FileDrop />
          <MessageComposer />
          <PromptInput />
        </div>
      )}
    </div>
  );
}

export default function ShowcasePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-12" />}>
      <ShowcaseContent />
    </Suspense>
  );
}
