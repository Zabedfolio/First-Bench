'use client';

import { PrivacyBanner } from 'motion-brew/privacy-banner';
import { TabBar, type TabItem } from 'motion-brew/tab-bar';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const MOBILE_TABS: TabItem[] = [
  { id: '/', label: 'Home', icon: 'home' },
  { id: '/courses', label: 'Courses', icon: 'search' },
  { id: '/about', label: 'About', icon: 'explore' },
  { id: '/dashboard/student', label: 'Dashboard', icon: 'profile' },
];

export function GlobalShell() {
  const pathname = usePathname();
  const router = useRouter();
  const [showPrivacy, setShowPrivacy] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('fb_cookie_consent');
    if (!saved) {
      setShowPrivacy(true);
    }
  }, []);

  function dismissPrivacy(choice: Record<string, boolean>) {
    window.localStorage.setItem('fb_cookie_consent', JSON.stringify(choice));
    setTimeout(() => setShowPrivacy(false), 1200);
  }

  const activeTab =
    MOBILE_TABS.find((t) =>
      t.id === '/' ? pathname === '/' : pathname.startsWith(t.id)
    )?.id ?? '/';

  return (
    <>
      {showPrivacy && (
        <div className="fixed bottom-20 right-4 z-40 max-w-sm md:bottom-4">
          <PrivacyBanner
            title="Cookie preferences"
            description="First Bench uses essential session cookies to keep your sign-in and seat holds secure."
            onAccept={dismissPrivacy}
            onReject={dismissPrivacy}
            onSave={dismissPrivacy}
          />
        </div>
      )}

      <div className="fixed inset-x-0 bottom-2 z-40 flex justify-center px-3 md:hidden">
        <TabBar
          variant="pill"
          tabs={MOBILE_TABS}
          value={activeTab}
          onChange={(id) => router.push(id)}
        />
      </div>
    </>
  );
}
