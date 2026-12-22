'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { apiFetch } from '@/lib/api';

interface InstructorStats {
  coursesCount: number;
  seatsFilled: number;
  capacityTotal: number;
  avgRating: number;
  totalStudents: number;
  totalRevenue: number;
}

interface CourseItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  level: string;
  price: number;
  capacity: number;
  seatsTaken: number;
  status: string;
}

interface CourseStudentEnrollment {
  _id: string;
  status: string;
  code: string;
  amount: number;
  studentId?: { name: string; email: string };
}

export default function InstructorDashboardPage() {
  const queryClient = useQueryClient();
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Web Development');
  const [level, setLevel] = useState('Intermediate');
  const [price, setPrice] = useState('3500');
  const [capacity, setCapacity] = useState('25');
  const [startDate, setStartDate] = useState('');
  const [formMsg, setFormMsg] = useState<string | null>(null);

  const { data: stats } = useQuery({
    queryKey: ['instructor-stats'],
    queryFn: () => apiFetch<InstructorStats>('/stats/instructor').then((r) => r.data),
  });

  const { data: courses = [], isLoading: coursesLoading } = useQuery({
    queryKey: ['instructor-courses'],
    queryFn: () => apiFetch<CourseItem[]>('/instructor/courses').then((r) => r.data),
  });

  const { data: studentsData } = useQuery({
    queryKey: ['instructor-course-students', selectedCourseId],
    enabled: Boolean(selectedCourseId),
    queryFn: () =>
      apiFetch<{ course: CourseItem; enrollments: CourseStudentEnrollment[] }>(
        `/instructor/courses/${selectedCourseId}/students`
      ).then((r) => r.data),
  });

  const createCourseMutation = useMutation({
    mutationFn: () =>
      apiFetch('/courses', {
        method: 'POST',
        body: JSON.stringify({
          title,
          summary,
          description,
          category,
          level,
          price: Number(price),
          capacity: Number(capacity),
          startDate: startDate || new Date(Date.now() + 7 * 86400000).toISOString(),
          status: 'published',
        }),
      }),
    onSuccess: () => {
      setTitle('');
      setSummary('');
      setDescription('');
      setFormMsg('Course published.');
      queryClient.invalidateQueries({ queryKey: ['instructor-courses'] });
      queryClient.invalidateQueries({ queryKey: ['instructor-stats'] });
    },
    onError: (err) => {
      setFormMsg(err instanceof Error ? err.message : 'Failed to create course');
    },
  });

  const enrollmentActionMutation = useMutation({
    mutationFn: (payload: {
      id: string;
      action: 'approve' | 'complete' | 'decline';
    }) =>
      apiFetch(`/instructor/enrollments/${payload.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ action: payload.action }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['instructor-course-students', selectedCourseId],
      });
      queryClient.invalidateQueries({ queryKey: ['instructor-courses'] });
      queryClient.invalidateQueries({ queryKey: ['instructor-stats'] });
    },
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-brand-gradient">
          Instructor Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Manage your courses, approve paid students, and track seats
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-xs font-medium text-gray-500">Total Students</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            {stats?.totalStudents ?? 0}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-xs font-medium text-gray-500">Revenue</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            ৳{(stats?.totalRevenue ?? 0).toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-xs font-medium text-gray-500">Seats Filled</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            {stats?.seatsFilled ?? 0} / {stats?.capacityTotal ?? 0}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-xs font-medium text-gray-500">Avg Rating</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            {stats?.avgRating ?? 0}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">Create New Course</h2>
        {formMsg && (
          <p className="mt-2 text-sm font-medium text-emerald-700">{formMsg}</p>
        )}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Course title"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Short summary (min 10 chars)"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="Web Development">Web Development</option>
            <option value="Backend">Backend</option>
            <option value="Design & UI">Design &amp; UI</option>
            <option value="Data Science">Data Science</option>
          </select>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price (BDT)"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="number"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            placeholder="Capacity"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            placeholder="Full description (min 20 chars)"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm sm:col-span-2"
          />
        </div>
        <button
          type="button"
          disabled={createCourseMutation.isPending}
          onClick={() => createCourseMutation.mutate()}
          className="mt-4 rounded-xl bg-[#40E59D] px-5 py-2.5 text-sm font-semibold text-gray-950 hover:bg-[#34d38e]"
        >
          {createCourseMutation.isPending ? 'Creating...' : 'Publish Course'}
        </button>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">My Courses</h2>
        {coursesLoading ? (
          <div className="mt-4 h-20 animate-pulse rounded-xl bg-gray-100" />
        ) : courses.length === 0 ? (
          <p className="mt-4 text-sm text-gray-500">No courses created yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-gray-100">
            {courses.map((c) => (
              <div
                key={c._id}
                className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-semibold text-gray-900">{c.title}</p>
                  <p className="text-xs text-gray-500">
                    {c.seatsTaken}/{c.capacity} seats • ৳{c.price.toLocaleString()} •{' '}
                    <span className="capitalize">{c.status}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourseId(c._id)}
                  className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-800 hover:bg-gray-50"
                >
                  Manage Students
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {selectedCourseId && studentsData && (
        <section className="rounded-2xl border border-emerald-200 bg-white p-6">
          <h3 className="text-lg font-bold text-gray-900">
            Students — {studentsData.course.title}
          </h3>
          {studentsData.enrollments.length === 0 ? (
            <p className="mt-3 text-sm text-gray-500">No enrollments yet.</p>
          ) : (
            <div className="mt-4 divide-y divide-gray-100">
              {studentsData.enrollments.map((enr) => (
                <div
                  key={enr._id}
                  className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-medium text-gray-900">
                      {enr.studentId?.name || 'Student'} ({enr.studentId?.email})
                    </p>
                    <p className="text-xs text-gray-500">
                      Code: <span className="font-mono">{enr.code}</span> • Status:{' '}
                      <span className="font-semibold capitalize">{enr.status}</span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {enr.status === 'paid' && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            enrollmentActionMutation.mutate({
                              id: enr._id,
                              action: 'approve',
                            })
                          }
                          className="rounded-lg bg-[#40E59D] px-3 py-1.5 text-xs font-semibold text-gray-950"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            enrollmentActionMutation.mutate({
                              id: enr._id,
                              action: 'decline',
                            })
                          }
                          className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-medium text-red-700"
                        >
                          Decline
                        </button>
                      </>
                    )}
                    {enr.status === 'approved' && (
                      <button
                        type="button"
                        onClick={() =>
                          enrollmentActionMutation.mutate({
                            id: enr._id,
                            action: 'complete',
                          })
                        }
                        className="rounded-lg border border-emerald-300 px-3 py-1.5 text-xs font-medium text-emerald-800"
                      >
                        Mark Completed
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
