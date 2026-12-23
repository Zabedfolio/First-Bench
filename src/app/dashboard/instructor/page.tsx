'use client';

import { BookOpen, Plus, Star, Users, Wallet } from 'lucide-react';
import { useState } from 'react';
import { MOCK_COURSES, type MockCourse } from '@/lib/mockData';

interface CohortStudent {
  _id: string;
  name: string;
  email: string;
  code: string;
  status: 'paid' | 'approved' | 'completed' | 'cancelled';
}

const INITIAL_STUDENTS: CohortStudent[] = [
  {
    _id: 'stu-1',
    name: 'Amina Rahman',
    email: 'student@firstbench.dev',
    code: '482915',
    status: 'paid',
  },
  {
    _id: 'stu-2',
    name: 'Rafiq Ahmed',
    email: 'rafiq@example.com',
    code: '193847',
    status: 'approved',
  },
];

export default function InstructorDashboardPage() {
  const [courses, setCourses] = useState<MockCourse[]>(MOCK_COURSES.slice(0, 3));
  const [students, setStudents] = useState<CohortStudent[]>(INITIAL_STUDENTS);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    MOCK_COURSES[0]._id
  );
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [price, setPrice] = useState('4000');
  const [capacity, setCapacity] = useState('25');

  const totalSeatsFilled = courses.reduce((s, c) => s + c.seatsTaken, 0);
  const totalCapacity = courses.reduce((s, c) => s + c.capacity, 0);
  const totalRevenue = courses.reduce(
    (s, c) => s + c.seatsTaken * c.price,
    0
  );

  function handleCreateCourse() {
    if (title.trim().length < 3) return;
    const newCourse: MockCourse = {
      ...MOCK_COURSES[0],
      _id: `cohort-${Date.now()}`,
      title: title.trim(),
      slug: title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      summary: summary.trim() || 'Live cohort course on First Bench.',
      price: Number(price) || 4000,
      capacity: Number(capacity) || 25,
      seatsTaken: 0,
    };
    setCourses((prev) => [newCourse, ...prev]);
    setTitle('');
    setSummary('');
    setShowForm(false);
  }

  function updateStudentStatus(
    id: string,
    status: 'approved' | 'completed' | 'cancelled'
  ) {
    setStudents((prev) =>
      prev.map((s) => (s._id === id ? { ...s, status } : s))
    );
  }

  const selectedCourse =
    courses.find((c) => c._id === selectedCourseId) || courses[0];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Instructor Overview
          </span>
          <h1 className="mt-1 text-2xl font-bold text-brand-gradient sm:text-3xl">
            Instructor Dashboard
          </h1>
          <p className="text-sm text-gray-500">
            Publish cohorts, approve paid enrollments, and track seat fill
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#40E59D] px-4 py-2.5 text-sm font-semibold text-gray-950 shadow-xs transition hover:bg-[#34d38e]"
        >
          <Plus className="size-4" />
          New Cohort
        </button>
      </div>

      {/* KPIs */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Active Cohorts</span>
            <BookOpen className="size-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">
            {courses.length}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Seats Filled</span>
            <Users className="size-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">
            {totalSeatsFilled} / {totalCapacity}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Gross Revenue</span>
            <Wallet className="size-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">
            ৳{totalRevenue.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Avg Rating</span>
            <Star className="size-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">4.9</p>
        </div>
      </section>

      {showForm && (
        <section className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-2xs">
          <h2 className="text-lg font-bold text-gray-900">Publish New Cohort</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Course title"
              className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Short summary"
              className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price (BDT)"
              className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="number"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              placeholder="Seat capacity"
              className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={handleCreateCourse}
              className="rounded-xl bg-[#40E59D] px-5 py-2 text-sm font-semibold text-gray-950"
            >
              Publish
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700"
            >
              Cancel
            </button>
          </div>
        </section>
      )}

      {/* Courses List */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
        <h2 className="text-lg font-bold text-gray-900">My Cohorts</h2>
        <div className="mt-4 divide-y divide-gray-100">
          {courses.map((c) => (
            <div
              key={c._id}
              className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-semibold text-gray-900">{c.title}</p>
                <p className="text-xs text-gray-500">
                  {c.seatsTaken}/{c.capacity} seats • ৳{c.price.toLocaleString()} •{' '}
                  {c.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourseId(c._id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedCourse?._id === c._id
                    ? 'bg-[#40E59D] text-gray-950'
                    : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Manage Students
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Students Table */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
        <h2 className="text-lg font-bold text-gray-900">
          Enrollments — {selectedCourse?.title}
        </h2>
        <div className="mt-4 divide-y divide-gray-100">
          {students.map((st) => (
            <div
              key={st._id}
              className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-medium text-gray-900">
                  {st.name}{' '}
                  <span className="text-xs text-gray-500">({st.email})</span>
                </p>
                <p className="text-xs text-gray-500">
                  Code:{' '}
                  <span className="font-mono font-semibold text-gray-800">
                    {st.code}
                  </span>{' '}
                  • Status:{' '}
                  <span className="font-semibold capitalize">{st.status}</span>
                </p>
              </div>

              <div className="flex gap-2">
                {st.status === 'paid' && (
                  <>
                    <button
                      type="button"
                      onClick={() => updateStudentStatus(st._id, 'approved')}
                      className="rounded-xl bg-[#40E59D] px-3.5 py-1.5 text-xs font-semibold text-gray-950"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStudentStatus(st._id, 'cancelled')}
                      className="rounded-xl border border-red-300 px-3 py-1.5 text-xs font-medium text-red-700"
                    >
                      Decline
                    </button>
                  </>
                )}
                {st.status === 'approved' && (
                  <button
                    type="button"
                    onClick={() => updateStudentStatus(st._id, 'completed')}
                    className="rounded-xl border border-emerald-300 px-3 py-1.5 text-xs font-semibold text-emerald-800"
                  >
                    Mark Completed
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
