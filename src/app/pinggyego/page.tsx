'use client';

import { IntroTab, VideoTab, CastTab, CommentTab, GuestTabs } from '@/components/pinggyego/tabs';
import { useTranslation } from '@/i18n/client';
import { Tabs } from '@/components/common';

type TabId = 'intro' | 'videos' | 'cast' | 'comments' | 'guest';

const TAB_COMPONENTS: Record<TabId, React.ComponentType> = {
    'intro': IntroTab,
    'videos': VideoTab,
    'cast': CastTab,
    'comments': CommentTab,
    'guest': GuestTabs
};

export default function PinggoPage() {
    const { t } = useTranslation();

    const tabs: Array<{ id: TabId; label: string }> = [
        { id: 'intro', label: t('tabs.intro') },
        { id: 'videos', label: t('tabs.videos') },
        { id: 'cast', label: t('tabs.cast') },
        { id: 'comments', label: t('tabs.comments') },
        { id: 'guest', label: t('tabs.guest') }
    ];

    return (
        <div className="min-h-screen">
            {/* 헤더 섹션 */}
            <div className="w-full bg-white border-b">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="py-8">
                        <h1 className="text-3xl font-bold mb-2">
                            {t('pinggyego.title')}
                        </h1>
                        <p className="text-gray-600">
                            {t('pinggyego.description')}
                        </p>
                    </div>

                    {/* 탭 네비게이션 - 공통 컴포넌트 사용 */}
                    <Tabs
                        tabs={tabs}
                        components={TAB_COMPONENTS}
                        defaultTab="intro"
                    />
                </div>
            </div>
        </div>
    );
}