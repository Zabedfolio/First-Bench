'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AmountSlider } from 'motion-brew/amount-slider';
import { FluxCard } from 'motion-brew/flux-card';
import { GravityTagPile } from 'motion-brew/gravity-tag-pile';
import { MorphSearch } from 'motion-brew/morph-search';
import { PillTabs } from 'motion-brew/pill-tabs';
import { SearchModal } from 'motion-brew/search-modal';
import { VoicePrompt } from 'motion-brew/voice-prompt';
import { apiFetch } from '@/lib/api';

interface CourseItem {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  category: string;
  level: string;
  price: number;
  capacity: number;
  seatsTaken: number;
  tags?: string[];
  ratingAvg: number;
  ratingCount: number;
}

const CATEGORY_TABS = [
  { id: '', label: 'All' },
  { id: 'Web Development', label: 'Web Dev' },
  { id: 'Backend', label: 'Backend' },
  { id: 'Design & UI', label: 'Design & UI' },
  { id: 'Data Science', label: 'Data Science' },
];

export default function CoursesPage() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(15000);
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  const params = new URLSearchParams();
  if (q.trim()) params.set('q', q.trim());
  if (category) params.set('category', category);
  if (level) params.set('level', level);
  if (maxPrice < 15000) params.set('maxPrice', String(maxPrice));
  params.set('sort', sort);
  params.set('page', String(page));
  params.set('limit', '9');

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['courses', params.toString()],
    queryFn: () => apiFetch<CourseItem[]>(`/courses?${params.toString()}`),
  });

  const courses = data?.data ?? [];
  const meta = (data?.meta ?? { page: 1, totalPages: 1, total: 0 }) as {
    page: number;
    totalPages: number;
    total: number;
  };

  const allTags = Array.from(
    new Set(courses.flatMap((c) => c.tags ?? [c.category]))
  ).slice(0, 10);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      {/* Global Ctrl+K SearchModal */}
      <SearchModal
        modal
        placeholder="Search courses (Ctrl+K)..."
        groups={['Courses']}
        items={courses.map((c) => ({
          id: c.slug,
          title: c.title,
          group: 'Courses',
          meta: `৳${c.price.toLocaleString()}`,
        }))}
        onSelect={(item) => {
          if ('group' in item) {
            router.push(`/courses/${item.id}`);
          }
        }}
      />

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold text-brand-gradient">
            Explore Courses
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Press <kbd className="rounded border px-1.5 py-0.5 text-xs">Ctrl+K</kbd> or use voice/text search to find your next cohort
          </p>
        </div>

        <MorphSearch
          placeholder="Quick jump to a course..."
          items={courses.map((c) => ({
            title: c.title,
            subtitle: `${c.category} • ৳${c.price.toLocaleString()}`,
          }))}
          onSelect={(item) => {
            const match = courses.find((c) => c.title === item.title);
            if (match) router.push(`/courses/${match.slug}`);
          }}
        />
      </div>

      {/* Category PillTabs + Level/Sort + VoicePrompt + AmountSlider */}
      <div className="grid gap-6 rounded-2xl border border-gray-200 bg-gray-50 p-5 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <PillTabs
            tabs={CATEGORY_TABS}
            value={category}
            onValueChange={(val) => {
              setCategory(val);
              setPage(1);
            }}
          />

          <div className="flex flex-wrap gap-3">
            <input
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
              placeholder="Keyword search..."
              className="min-w-[200px] flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-teal-600 focus:outline-none"
            />
            <select
              value={level}
              onChange={(e) => {
                setLevel(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
            >
              <option value="">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
            >
              <option value="newest">Newest</option>
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>

          <VoicePrompt
            placeholder="Speak or type a topic to filter..."
            microphone={false}
            onSubmit={({ text }) => {
              setQ(text);
              setPage(1);
            }}
          />
        </div>

        <div>
          <AmountSlider
            label="Max Course Fee (BDT)"
            min={500}
            max={15000}
            step={500}
            defaultValue={maxPrice}
            currency="BDT"
            cta="Apply Budget"
            onSubmit={(val) => {
              setMaxPrice(val);
              setPage(1);
            }}
          />
        </div>
      </div>

      {isLoading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-56 animate-pulse rounded-2xl border border-gray-200 bg-gray-100"
            />
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Failed to load courses.{' '}
          <button
            type="button"
            onClick={() => refetch()}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {!isLoading && !isError && courses.length === 0 && (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-10 text-center text-sm text-gray-600">
          No courses matched your filters.
        </div>
      )}

      {!isLoading && !isError && courses.length > 0 && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const seatsLeft = Math.max(0, course.capacity - course.seatsTaken);
              return (
                <Link
                  key={course._id}
                  href={`/courses/${course.slug}`}
                  className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-teal-400 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                      <span className="rounded-md bg-gray-100 px-2 py-0.5 text-gray-700">
                        {course.category}
                      </span>
                      <span>{course.level}</span>
                    </div>
                    <h2 className="mt-3 text-lg font-bold text-gray-900">
                      {course.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                      {course.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-sm">
                    <span className="font-bold text-gray-900">
                      ৳{course.price.toLocaleString()}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        seatsLeft > 0 ? 'text-emerald-700' : 'text-red-600'
                      }`}
                    >
                      {seatsLeft > 0 ? `${seatsLeft} seats left` : 'Full'}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between text-sm">
            <span className="text-gray-500">
              Page {meta.page} of {meta.totalPages} ({meta.total} courses)
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-gray-300 px-3 py-1.5 disabled:opacity-50"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= meta.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg border border-gray-300 px-3 py-1.5 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}

      {/* Popular Tags & Focus Card */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <h3 className="mb-3 text-sm font-bold text-gray-900">Popular Topics</h3>
          <div className="h-56 overflow-hidden">
            <GravityTagPile
              tags={allTags.length > 0 ? allTags : ['nextjs', 'express', 'mongodb', 'typescript']}
              onTagClick={(tag) => {
                setQ(tag.label);
                setPage(1);
              }}
            />
          </div>
        </div>

        <FluxCard
          title="Cohort Seat Protection"
          description="Live 30-minute hold window keeps your seat safe while you complete payment."
          label="Seat Hold"
          minutes={30}
          colors={['#047857', '#0F766E', '#14B8A6', '#40E59D']}
          accent="#14B8A6"
        />
      </div>
    </div>
  );
}
