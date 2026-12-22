'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import dynamic from 'next/dynamic';
import { ActivityGrid } from 'motion-brew/activity-grid';
import { ChannelMix } from 'motion-brew/channel-mix';
import { DeviceTraffic } from 'motion-brew/device-traffic';
import { HoldToConfirm } from 'motion-brew/hold-to-confirm';
import { MetricSplit } from 'motion-brew/metric-split';
import { MixChart } from 'motion-brew/mix-chart';
import { RangeChart } from 'motion-brew/range-chart';
import { useToast } from '@/components/motion/ToastProvider';
import { apiFetch } from '@/lib/api';

const LiquidMetalCard = dynamic(
  () => import('motion-brew/liquid-metal-card').then((m) => m.LiquidMetalCard),
  { ssr: false }
);

interface AdminStats {
  usersByRole: Record<string, number>;
  enrollmentsByStatus: Record<string, number>;
  revenueOverTime: { date: string; amount: number; count: number }[];
  totalRevenue: number;
}

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
  isBlocked: boolean;
}

interface AdminPayment {
  _id: string;
  tranId: string;
  amount: number;
  status: string;
  studentId?: { name: string; email: string };
  enrollmentId?: { courseId?: { title: string } };
}

export default function AdminDashboardPage() {
  const queryClient = useQueryClient();
  const { pushToast } = useToast();

  const { data: stats } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: () => apiFetch<AdminStats>('/stats/admin').then((r) => r.data),
  });

  const { data: users = [], isLoading: usersLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: () => apiFetch<AdminUser[]>('/admin/users').then((r) => r.data),
  });

  const { data: payments = [], isLoading: paymentsLoading } = useQuery({
    queryKey: ['admin-payments'],
    queryFn: () => apiFetch<AdminPayment[]>('/admin/payments').then((r) => r.data),
  });

  const roleMutation = useMutation({
    mutationFn: (payload: { id: string; role: string }) =>
      apiFetch(`/admin/users/${payload.id}/role`, {
        method: 'PATCH',
        body: JSON.stringify({ role: payload.role }),
      }),
    onSuccess: () => {
      pushToast({ kind: 'success', title: 'User role updated' });
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
    },
    onError: (err) => {
      pushToast({
        kind: 'error',
        title: 'Role update failed',
        description: err instanceof Error ? err.message : undefined,
      });
    },
  });

  const blockMutation = useMutation({
    mutationFn: (payload: { id: string; isBlocked: boolean }) =>
      apiFetch(`/admin/users/${payload.id}/block`, {
        method: 'PATCH',
        body: JSON.stringify({ isBlocked: payload.isBlocked }),
      }),
    onSuccess: () => {
      pushToast({ kind: 'info', title: 'User access updated' });
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
    },
    onError: (err) => {
      pushToast({
        kind: 'error',
        title: 'Block update failed',
        description: err instanceof Error ? err.message : undefined,
      });
    },
  });

  const studentCount = stats?.usersByRole?.student ?? 0;
  const instructorCount = stats?.usersByRole?.instructor ?? 0;
  const adminCount = stats?.usersByRole?.admin ?? 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-brand-gradient">
          Admin Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Manage user roles, block access, and audit all platform payments
        </p>
      </div>

      <section className="grid gap-6 lg:grid-cols-2">
        <MetricSplit
          title="Users by Role"
          subtitle="Live distribution across First Bench"
          color="#14B8A6"
          metrics={['Students', 'Instructors', 'Admins']}
          periods={[
            {
              label: 'All Time',
              values: [studentCount, instructorCount, adminCount],
            },
          ]}
        />
        <LiquidMetalCard
          title={`৳${(stats?.totalRevenue ?? 0).toLocaleString()}`}
          revealTitle="Verified Revenue"
          subtitle="Total SSLCommerz confirmed payments"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <MixChart title="Enrollments by Category" unit="seats" decimals={0} />
        <RangeChart
          title="Revenue by Date"
          unit="BDT"
          color="#14B8A6"
          data={
            stats?.revenueOverTime?.length
              ? stats.revenueOverTime.map((r) => ({
                  date: new Date(r.date),
                  ranges: [[0, r.amount]],
                }))
              : undefined
          }
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <ChannelMix />
        <DeviceTraffic />
        <ActivityGrid />
      </section>

      {/* Users Table with HoldToConfirm for blocking */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">Users</h2>
        {usersLoading ? (
          <div className="mt-4 h-24 animate-pulse rounded-xl bg-gray-100" />
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gray-200 text-xs text-gray-500">
                <tr>
                  <th className="py-2">Name</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Role</th>
                  <th className="py-2">Access Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((u) => (
                  <tr key={u._id}>
                    <td className="py-2.5 font-medium text-gray-900">{u.name}</td>
                    <td className="py-2.5 text-gray-600">{u.email}</td>
                    <td className="py-2.5">
                      <select
                        value={u.role}
                        onChange={(e) =>
                          roleMutation.mutate({ id: u._id, role: e.target.value })
                        }
                        className="rounded border border-gray-300 px-2 py-1 text-xs"
                      >
                        <option value="student">student</option>
                        <option value="instructor">instructor</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td className="py-2.5">
                      <HoldToConfirm
                        onConfirm={() =>
                          blockMutation.mutate({
                            id: u._id,
                            isBlocked: !u.isBlocked,
                          })
                        }
                      >
                        {u.isBlocked ? 'Hold to Unblock' : 'Hold to Block'}
                      </HoldToConfirm>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">All Payments</h2>
        {paymentsLoading ? (
          <div className="mt-4 h-20 animate-pulse rounded-xl bg-gray-100" />
        ) : payments.length === 0 ? (
          <p className="mt-4 text-sm text-gray-500">No payments recorded yet.</p>
        ) : (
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
                {payments.map((p) => (
                  <tr key={p._id}>
                    <td className="py-2.5 font-mono text-xs">{p.tranId}</td>
                    <td className="py-2.5">{p.studentId?.name || '—'}</td>
                    <td className="py-2.5">
                      {p.enrollmentId?.courseId?.title || '—'}
                    </td>
                    <td className="py-2.5">৳{p.amount.toLocaleString()}</td>
                    <td className="py-2.5 capitalize">{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
