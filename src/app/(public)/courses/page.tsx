'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useState } from 'react';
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
  ratingAvg: number;
  ratingCount: number;
  instructorId?: { name: string };
}

export default function CoursesPage() {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  const params = new URLSearchParams();
  if (q.trim()) params.set('q', q.trim());
  if (category) params.set('category', category);
  if (level) params.set('level', level);
  if (minPrice) params.set('minPrice', minPrice);
  if (maxPrice) params.set('maxPrice', maxPrice);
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

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-brand-gradient">
          Explore Courses
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Filter by category, level, or budget and reserve your seat
        </p>
      </div>

      <div className="mb-8 grid gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4 sm:grid-cols-2 lg:grid-cols-6">
        <input
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          placeholder="Search courses..."
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-teal-600 focus:outline-none lg:col-span-2"
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
        >
          <option value="">All Categories</option>
          <option value="Web Development">Web Development</option>
          <option value="Backend">Backend</option>
          <option value="Design & UI">Design &amp; UI</option>
          <option value="Data Science">Data Science</option>
        </select>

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

        <div className="flex gap-2">
          <input
            type="number"
            min={0}
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Min ৳"
            className="w-1/2 rounded-lg border border-gray-300 bg-white px-2.5 py-2 text-sm text-gray-900"
          />
          <input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Max ৳"
            className="w-1/2 rounded-lg border border-gray-300 bg-white px-2.5 py-2 text-sm text-gray-900"
          />
        </div>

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

      {isLoading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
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

          <div className="mt-8 flex items-center justify-between text-sm">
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
    </div>
  );
}
