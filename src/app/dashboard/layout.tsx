'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { BellToggle } from 'motion-brew/bell-toggle';
import { ProfileMenu } from 'motion-brew/profile-menu';
import { SidebarNav } from 'motion-brew/sidebar-nav';
import { useToast } from '@/components/motion/ToastProvider';
import { apiFetch } from '@/lib/api';
import { authClient, getDashboardPath, type UserRole } from '@/lib/auth';

interface MeUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  notificationsOn: boolean;
  avatarUrl?: string;
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { pushToast } = useToast();

  const { data: me, isLoading, isError } = useQuery({
    queryKey: ['auth-me'],
    queryFn: () => apiFetch<MeUser>('/auth/me').then((r) => r.data),
    retry: false,
  });

  const bellMutation = useMutation({
    mutationFn: (notificationsOn: boolean) =>
      apiFetch<MeUser>('/auth/me', {
        method: 'PATCH',
        body: JSON.stringify({ notificationsOn }),
      }),
    onSuccess: (res) => {
      queryClient.setQueryData(['auth-me'], res.data);
      pushToast({
        kind: 'info',
        title: res.data.notificationsOn
          ? 'Notifications enabled'
          : 'Notifications muted',
      });
    },
  });

  useEffect(() => {
    if (isError) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }
    if (!me) return;

    const expectedPrefix = getDashboardPath(me.role);
    if (!pathname.startsWith(expectedPrefix)) {
      router.replace(expectedPrefix);
    }
  }, [isError, me, pathname, router]);

  async function handleSignOut() {
    await authClient.signOut();
    queryClient.removeQueries({ queryKey: ['auth-me'] });
    router.push('/login');
  }

  if (isLoading || !me) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 text-sm text-gray-500">
        Loading your dashboard...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 md:flex-row">
      <div className="shrink-0">
        <SidebarNav
          brand="First Bench"
          logo={
            <img
              src="/first-bench-icon.svg"
              alt="First Bench"
              width={26}
              height={26}
            />
          }
          value={pathname}
          onNavigate={(id) => router.push(id)}
          user={{
            name: me.name,
            email: me.email,
            avatar: me.avatarUrl,
          }}
          sections={[
            {
              label: `${me.role.toUpperCase()} MENU`,
              items: [
                {
                  id: getDashboardPath(me.role),
                  label: 'Overview',
                  icon: 'home',
                },
                {
                  id: '/courses',
                  label: 'Browse Courses',
                  icon: 'search',
                },
                {
                  id: '/about',
                  label: 'About',
                  icon: 'explore',
                },
              ],
            },
          ]}
        />
      </div>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 sm:px-8">
          <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            {me.role} workspace
          </div>
          <div className="flex items-center gap-3">
            <BellToggle
              on={me.notificationsOn}
              onChange={(next) => bellMutation.mutate(next)}
              label="Notify me"
              onLabel="Notifications on"
            />
            <ProfileMenu
              name={me.name}
              email={me.email}
              avatar={me.avatarUrl}
              onSignOut={handleSignOut}
              groups={[
                [
                  {
                    label: 'Overview',
                    icon: 'users',
                    onSelect: () => router.push(getDashboardPath(me.role)),
                  },
                  {
                    label: 'Courses',
                    icon: 'folder',
                    onSelect: () => router.push('/courses'),
                  },
                ],
              ]}
            />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
