'use client';

import { Search, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { BlurText } from '@/components/blur-text';
import { MOCK_COURSES } from '@/lib/mockData';
import { TiltCard } from 'motion-brew/tilt-card';

const CATEGORIES = ['All', 'Web Development', 'Backend', 'Design & UI'];
const LEVELS = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

export default function CoursesPage() {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All Levels');
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [sort, setSort] = useState<'popular' | 'price_asc' | 'price_desc' | 'rating'>('popular');

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    const list = MOCK_COURSES.filter((c) => {
      if (category !== 'All' && c.category !== category) return false;
      if (level !== 'All Levels' && c.level !== level) return false;
      if (c.price > maxPrice) return false;
      if (
        query &&
        !c.title.toLowerCase().includes(query) &&
        !c.summary.toLowerCase().includes(query) &&
        !c.tags.some((t) => t.toLowerCase().includes(query))
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === 'price_asc') return a.price - b.price;
      if (sort === 'price_desc') return b.price - a.price;
      if (sort === 'rating') return b.ratingAvg - a.ratingAvg;
      return b.seatsTaken - a.seatsTaken;
    });
  }, [q, category, level, maxPrice, sort]);

  return (
    <div className="w-full bg-white pb-20">
      {/* Header Band */}
      <section className="w-full border-b border-gray-100 bg-gradient-to-b from-emerald-50/40 to-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Cohort Catalog
          </span>
          <BlurText
            as="h1"
            trigger="mount"
            text="Explore Live Cohorts"
            className="mt-2 text-3xl font-bold tracking-tight text-brand-gradient sm:text-4xl"
          />
          <p className="mt-2 max-w-2xl text-sm text-gray-600 sm:text-base">
            Filter by category, skill level, or budget and reserve a capped seat
            before the batch fills.
          </p>

          {/* Category Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    active
                      ? 'bg-[#40E59D] font-semibold text-gray-950 shadow-2xs'
                      : 'border border-gray-200 bg-white text-gray-700 hover:border-emerald-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter Bar & Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-8">
        <div className="mb-8 grid gap-4 rounded-2xl border border-gray-200 bg-gray-50/70 p-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search cohorts, topics, or tags..."
              className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-900 focus:border-teal-600 focus:outline-none"
            />
          </div>

          <div className="lg:col-span-2">
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900"
            >
              {LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-2 lg:col-span-3">
            <SlidersHorizontal className="size-4 shrink-0 text-emerald-700" />
            <div className="flex-1">
              <div className="flex justify-between text-[11px] font-medium text-gray-600">
                <span>Max Fee</span>
                <span className="font-bold text-gray-900">
                  ৳{maxPrice.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={2000}
                max={6000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#14B8A6]"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <select
              value={sort}
              onChange={(e) =>
                setSort(
                  e.target.value as
                    | 'popular'
                    | 'price_asc'
                    | 'price_desc'
                    | 'rating'
                )
              }
              className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-12 text-center">
            <p className="text-sm font-medium text-gray-700">
              No cohorts matched your current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQ('');
                setCategory('All');
                setLevel('All Levels');
                setMaxPrice(6000);
              }}
              className="mt-4 rounded-xl bg-[#40E59D] px-4 py-2 text-xs font-semibold text-gray-950"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => {
              const seatsLeft = Math.max(0, course.capacity - course.seatsTaken);
              const fillPct = Math.min(
                100,
                Math.round(
                  (course.seatsTaken / Math.max(1, course.capacity)) * 100
                )
              );

              return (
                <TiltCard
                  key={course._id}
                  maxTilt={3}
                  hoverScale={1.01}
                  className="h-full"
                >
                  <Link
                    href={`/courses/${course.slug}`}
                    className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs transition hover:border-teal-400 hover:shadow-md"
                  >
                    <div>
                      <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                        <img
                          src={course.coverUrl}
                          alt={course.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 shadow-xs backdrop-blur">
                          <span className="size-1.5 rounded-full bg-[#40E59D]" />
                          {seatsLeft} seats left
                        </span>
                      </div>

                      <div className="p-6 pb-0">
                        <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                          <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">
                            {course.category}
                          </span>
                          <span>
                            {course.level} • ★ {course.ratingAvg.toFixed(1)}
                          </span>
                        </div>
                        <h2 className="mt-3 text-lg font-bold text-gray-900 group-hover:text-emerald-800">
                          {course.title}
                        </h2>
                        <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                          {course.summary}
                        </p>

                        <div className="mt-4 flex items-center gap-2.5">
                          <span className="flex size-7 items-center justify-center rounded-full bg-[#40E59D]/25 text-xs font-bold text-emerald-900">
                            {course.instructorInitials}
                          </span>
                          <span className="text-xs text-gray-600">
                            {course.instructorName} • Starts{' '}
                            {new Date(course.startDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5 border-t border-gray-100 px-6 pb-6 pt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-950">
                          ৳{course.price.toLocaleString()}
                        </span>
                        <span className="text-xs font-semibold text-emerald-700">
                          {fillPct}% filled ({seatsLeft}/{course.capacity} open)
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full bg-brand-glow"
                          style={{ width: `${fillPct}%` }}
                        />
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
