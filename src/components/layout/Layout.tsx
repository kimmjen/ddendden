'use client';

import { ReactNode, useEffect, useState } from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { useAuthStore } from '@/store/useAuthStore';
import { usePathname } from 'next/navigation';
import { useLivePolling } from '@/hooks/useLivePolling';
import { LiveNotificationBanner, LiveFloatingPlayer } from '@/components/live';

interface LayoutProps {
    children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
    const pathname = usePathname();
    // Zustand store 접근을 클라이언트에서만 하도록 처리
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    // 글로벌 라이브 폴링
    useLivePolling();

    // 로그인 페이지나 관리자 페이지에서는 기본 네비게이션/푸터 숨김
    const shouldHideNavFooter =
        pathname === '/login' ||
        pathname.startsWith('/admin') ||
        pathname.startsWith('/admin-super');

    return (
        <div className="min-h-screen flex flex-col bg-yellow-100" suppressHydrationWarning>
            {!shouldHideNavFooter && <Navigation />}
            {!shouldHideNavFooter && <LiveNotificationBanner />}
            <main className="flex-1">
                {children}
            </main>
            {!shouldHideNavFooter && <Footer />}
            {!shouldHideNavFooter && <LiveFloatingPlayer />}
        </div>
    );
};