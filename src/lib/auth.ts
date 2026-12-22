import { createAuthClient } from 'better-auth/react';

export const authClient = createAuthClient({
  basePath: '/api/auth',
});

export type UserRole = 'student' | 'instructor' | 'admin';

export function getDashboardPath(role?: string): string {
  if (role === 'admin') return '/dashboard/admin';
  if (role === 'instructor') return '/dashboard/instructor';
  return '/dashboard/student';
}

export function getSafeNextUrl(nextParam: string | null | undefined, role?: string): string {
  if (nextParam && /^\/(?!\/)/.test(nextParam)) {
    return nextParam;
  }
  return getDashboardPath(role);
}
