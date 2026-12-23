'use client';

import { ShieldCheck, UserCheck, Users, Wallet } from 'lucide-react';
import { useState } from 'react';
import { MOCK_PAYMENTS, MOCK_USERS, type MockUserRow } from '@/lib/mockData';

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<MockUserRow[]>(MOCK_USERS);

  const studentCount = users.filter((u) => u.role === 'student').length;
  const instructorCount = users.filter((u) => u.role === 'instructor').length;
  const totalRevenue = MOCK_PAYMENTS.filter((p) => p.status === 'valid').reduce(
    (sum, p) => sum + p.amount,
    0
  );

  function handleRoleChange(id: string, role: MockUserRow['role']) {
    setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, role } : u)));
  }

  function handleToggleBlock(id: string) {
    setUsers((prev) =>
      prev.map((u) => (u._id === id ? { ...u, isBlocked: !u.isBlocked } : u))
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Admin Overview
        </span>
        <h1 className="mt-1 text-2xl font-bold text-brand-gradient sm:text-3xl">
          Admin Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Manage user roles, block access, and audit all platform payments
        </p>
      </div>

      {/* KPIs */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Students</span>
            <Users className="size-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">{studentCount}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Instructors</span>
            <UserCheck className="size-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">
            {instructorCount}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Total Revenue</span>
            <Wallet className="size-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">
            ৳{totalRevenue.toLocaleString()}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-gray-500">
            <span>Verified Payments</span>
            <ShieldCheck className="size-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-950">
            {MOCK_PAYMENTS.length}
          </p>
        </div>
      </section>

      {/* Users Table */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
        <h2 className="text-lg font-bold text-gray-900">Users</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 text-xs text-gray-500">
              <tr>
                <th className="py-2">Name</th>
                <th className="py-2">Email</th>
                <th className="py-2">Role</th>
                <th className="py-2">Access</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((u) => (
                <tr key={u._id}>
                  <td className="py-3 font-medium text-gray-900">{u.name}</td>
                  <td className="py-3 text-gray-600">{u.email}</td>
                  <td className="py-3">
                    <select
                      value={u.role}
                      onChange={(e) =>
                        handleRoleChange(
                          u._id,
                          e.target.value as MockUserRow['role']
                        )
                      }
                      className="rounded-lg border border-gray-300 px-2.5 py-1 text-xs"
                    >
                      <option value="student">student</option>
                      <option value="instructor">instructor</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="py-3">
                    <button
                      type="button"
                      onClick={() => handleToggleBlock(u._id)}
                      className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                        u.isBlocked
                          ? 'bg-red-100 text-red-700'
                          : 'bg-emerald-50 text-emerald-800'
                      }`}
                    >
                      {u.isBlocked ? 'Blocked (Unblock)' : 'Active (Block)'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Payments Table */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs">
        <h2 className="text-lg font-bold text-gray-900">All Payments</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 text-xs text-gray-500">
              <tr>
                <th className="py-2">Transaction</th>
                <th className="py-2">Student</th>
                <th className="py-2">Course</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {MOCK_PAYMENTS.map((p) => (
                <tr key={p._id}>
                  <td className="py-3 font-mono text-xs">{p.tranId}</td>
                  <td className="py-3">{p.studentName}</td>
                  <td className="py-3">{p.courseTitle}</td>
                  <td className="py-3 font-semibold">
                    ৳{p.amount.toLocaleString()}
                  </td>
                  <td className="py-3 capitalize text-emerald-700">
                    {p.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
