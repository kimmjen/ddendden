'use client'

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { HeroBanner } from '@/components/award/HeroBanner';
import { AwardCard } from '@/components/award/AwardCard';
import { Loader2, MessageCircle } from "lucide-react";
// 재사용 가능한 라이브 컴포넌트 import
import {
    LiveBadge,
    LiveViewerCount,
    YouTubeLiveEmbed,
    YouTubeLiveChat,
    LiveBanner
} from '@/components/live';


const videoData = [
    {
        "video_id": "mWibz_ZFo3E",
        "title": "[LIVE] 제3회 핑계고 시상식 ㅣ EP.95",
        "description": "제3회 핑계고 시상식에 오신 것을 환영합니다!",
        "published_at": "2025-12-21T09:00:00Z",
        "duration": "PT0H0M0S",
        "duration_seconds": 0,
        "thumbnail_urls": {
            "default": "https://i.ytimg.com/vi/mWibz_ZFo3E/default.jpg",
            "medium": "https://i.ytimg.com/vi/mWibz_ZFo3E/mqdefault.jpg",
            "high": "https://i.ytimg.com/vi/mWibz_ZFo3E/hqdefault.jpg",
            "standard": "https://i.ytimg.com/vi/mWibz_ZFo3E/sddefault.jpg",
            "maxres": "https://i.ytimg.com/vi/mWibz_ZFo3E/maxresdefault.jpg"
        },
        "tags": ["뜬뜬", "핑계고", "시상식", "제3회", "라이브"],
        "statistics": {
            "viewCount": 0,
            "likeCount": 0,
            "commentCount": 0
        },
        "video_type": "awards_ceremony",
        "url": "https://www.youtube.com/watch?v=mWibz_ZFo3E",
        "live_broadcast_content": "none",
        "isLive": false,
        "banner": "/images/award3.webp",
        "MainTitle": "제3회 핑계고 시상식",
        "MainDuration": "2025.12 - 2025.12",
        "year": "2025"
    },
    {
        "video_id": "yrdlOEbXqp0",
        "title": "[EN] 제1회 핑계고 시상식 ㅣ EP.33",
        "description": "‘제1회 핑계고 시상식’에 참석해 주신\n계원 여러분들을 진심으로 환영합니다.\n\n그동안 함께 해준 우리 계원들 초대해서\n시상도 하고 축하 무대, 럭키드로우까지 풍성하게 준비해 봤는데\n사실 시상식은 핑계고~🐓\n첫돌 축하 겸 송년회 겸 그저 또 떠들어제껴보겠습니다.\n\n1년 내내 풍성한 토크의 장을 펼친 핑계고를 아껴주시는 마음으로\n‘제1회 핑계고 시상식’도 즐겨주시면 감사하겠습니다.\n\n[식순]\n\n00:00 오프닝\n10:17 근황 보고는 핑계고\n40:31 신인상\n52:06 이삭토스트 리얼 인기스타상\n55:47 축하 무대는 핑계고\n1:06:59 럭키드로우\n1:18:43 작품상\n1:23:40 우수상\n1:32:37 축하 무대 ✨초대 가수 있음✨\n1:42:13 최우수상\n1:53:44 대상\n1:57:28 엔딩\nㅡㅡㅡ\n유선배 복지 콘텐츠 🐓핑계고🐓\n우리도 언제 올릴지 몰라요 ⚠불시 업로드⚠\n☁구독 & 좋아요 & 알림설정 필수☁\n\nㅡㅡㅡ\n\n[채널 '뜬뜬' of 안테나플러스]\n연출 | 조은진 조수빈 김다윤 이은솔 추형록 오민주\n작가 | 김송화 최수정 김이진 정채휴 전우성\n\nㅡㅡㅡ\n\n👇’뜬뜬’ 소식 보러가기\n[https://instagram.com/ddeun._.ddeun]\n#뜬뜬 #핑계고 #시상식 #유재석 #지석진 #오나라 #홍진경 #송지효 #이동욱 #남창희 #조세호 #양세형 #이동휘 #샤이니 #키 #이미주 #권진아 #다비치\n\n- 본 콘텐츠와 무관한 내용의 댓글과 출연자에 대한 무분별한 욕설, 비난 및 조롱 등 악의적인 댓글은 무통보 삭제될 수 있습니다.\n- 이 영상은 TJ미디어의 반주곡 사용 허가를 받고 제작되었습니다.",
        "published_at": "2023-12-17T00:00:09Z",
        "duration": "PT2H5M38S",
        "duration_seconds": 7538,
        "thumbnail_urls": {
            "default": "https://i.ytimg.com/vi/yrdlOEbXqp0/default.jpg",
            "medium": "https://i.ytimg.com/vi/yrdlOEbXqp0/mqdefault.jpg",
            "high": "https://i.ytimg.com/vi/yrdlOEbXqp0/hqdefault.jpg",
            "standard": "https://i.ytimg.com/vi/yrdlOEbXqp0/sddefault.jpg",
            "maxres": "https://i.ytimg.com/vi/yrdlOEbXqp0/maxresdefault.jpg"
        },
        "tags": [
            "뜬뜬",
            "핑계고",
            "시상식",
            "핑계고시상식",
            "제1회",
            "드라마추천",
            "유재석",
            "지석진",
            "홍진경",
            "송지효",
            "오나라",
            "미주",
            "권진아",
            "나는운이좋았지",
            "새해노래추천",
            "연말플레이리스트",
            "이동욱",
            "양세형",
            "중고거래",
            "별의길",
            "시집",
            "시집추천",
            "남창희",
            "실비집",
            "조남지대",
            "조세호",
            "키",
            "링딩동",
            "샤이니",
            "기범이",
            "키범이",
            "이동휘",
            "크리스마스",
            "다비치",
            "매일크리스마스",
            "크리스마스플리",
            "캐롤추천",
            "8282",
            "김미김미",
            "노래방반주",
            "TJ미디어",
            "이삭토스트",
            "깁미깁미",
            "12월"
        ],
        "statistics": {
            "viewCount": 11050588,
            "likeCount": 165729,
            "commentCount": 16534
        },
        "video_type": "pinggyego",
        "url": "https://www.youtube.com/watch?v=yrdlOEbXqp0",
        "live_broadcast_content": "none",
        "banner": "/images/award1.webp",
        "MainTitle": "제1회 핑계고 시상식",
        "MainDuration": "2022.11 - 2023.11",
        "year": "2023"
    },
    {
        "video_id": "ltmMq8_5wAs",
        "title": "[EN] 제2회 핑계고 시상식ㅣEP.63",
        "description": "2024년의 마무리를 앞두고 ‘제2회 핑계고 시상식’을 찾아주신\n계원 여러분들을 모두 환영합니다.\n\n올 한 해 핑계고를 빛내준 계원들을 모시고 축하와 함께 따뜻한 정을 나누는 자리를 마련했습니다. 시상뿐 아니라 럭키드로우, 축하 무대까지 다양한 이벤트들 역시 준비되어 있는데요. \n\n사실 시상식은 핑계고~🐓\n연말 모임 겸해서 근황, 연말연초 계획 등 이 얘기 저 얘기 다 같이 떠들어제껴보려구요.\n\n1년 동안 좋은 웃음 만들어준 핑계고를 사랑하는 마음을 담아\n‘제2회 핑계고 시상식’을 함께해 주시면 감사하겠습니다.\n\n[식순]\n00:00 오프닝\n06:10 근황 보고는 핑계고\n39:38 신인상\n44:42 써브웨이 콰트로 인기스타상\n53:15 럭키드로우\n1:14:07 우수상\n1:22:32 작품상\n1:32:08 최우수상\n1:38:18 축하 무대\n1:55:44 대상\n2:04:28 엔딩\n\nㅡㅡㅡ\n유선배 복지 콘텐츠 🐓핑계고🐓\n우리도 언제 올릴지 몰라요 ⚠불시 업로드⚠\n☁구독 & 좋아요 & 알림설정 필수☁\n\nㅡㅡㅡ\n[채널 '뜬뜬' of 안테나플러스]\n연출 | 조은진 조수빈 김다윤 이은솔 추형록 오민주 서윤지\n작가 | 김송화 최수정 김이진 정채휴 전우성\n\nㅡㅡㅡ\n👇’뜬뜬’ 소식 보러가기\n[https://instagram.com/ddeun._.ddeun]\n#뜬뜬 #핑계고 #제2회 #시상식 #유재석 #지석진 #차승원 #조혜련 #홍진경 #임수정 #장윤주 #페퍼톤스 #신재평 #이장원 #송지효 #이동욱 #김동현 #남창희 #조세호 #별 #다비치 #이해리 #강민경 #이광수 #이동휘 #양세찬 #유병재 #권유리 #박신혜 #샤이니 #키 #이상이 #이정하\n\n- 본 콘텐츠와 무관한 내용의 댓글과 출연자에 대한 무분별한 욕설, 비난 및 조롱 등 악의적인 댓글은 무통보 삭제될 수 있습니다.\n- 이 영상은 TJ미디어의 반주곡 사용 허가를 받고 제작되었습니다.",
        "published_at": "2024-12-22T00:00:06Z",
        "duration": "PT2H17M2S",
        "duration_seconds": 8222,
        "thumbnail_urls": {
            "default": "https://i.ytimg.com/vi/ltmMq8_5wAs/default.jpg",
            "medium": "https://i.ytimg.com/vi/ltmMq8_5wAs/mqdefault.jpg",
            "high": "https://i.ytimg.com/vi/ltmMq8_5wAs/hqdefault.jpg",
            "standard": "https://i.ytimg.com/vi/ltmMq8_5wAs/sddefault.jpg",
            "maxres": "https://i.ytimg.com/vi/ltmMq8_5wAs/maxresdefault.jpg"
        },
        "tags": [
            "뜬뜬"
        ],
        "statistics": {
            "viewCount": 2002775,
            "likeCount": 57505,
            "commentCount": 6043
        },
        "video_type": "awards_ceremony",
        "url": "https://www.youtube.com/watch?v=ltmMq8_5wAs",
        "live_broadcast_content": "none",
        "banner": "/images/award2.webp",
        "MainTitle": "제2회 핑계고 시상식",
        "MainDuration": "2023.11 - 2024.11",
        "year": "2024"
    }
];

export default function AwardPage() {
    const params = useParams(); // Next.js 동적 라우팅 파라미터
    const year = params.year;

    const [awards, setAwards] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [awardData, setAwardData] = useState<any | null>(null);

    useEffect(() => {

        const fetchAwards = async () => {
            if (!year) return; // year가 없는 경우 요청하지 않음

            setLoading(true);
            try {
                const apiResponse = await fetch(`/api/awards/${year}`);
                if (!apiResponse.ok) throw new Error('Failed to fetch awards');

                const apiAwards = await apiResponse.json();
                setAwards(apiAwards);

                // 로컬 데이터에서 매칭된 데이터 가져오기
                const matchedData = videoData.find((video) => video.year === year);
                setAwardData(matchedData || null);
            } catch (error) {
                setAwards([]);
                setAwardData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchAwards();
    }, [year]); // year가 변경될 때만 실행


    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <Loader2 className="animate-spin h-8 w-8 text-pink-500" />
            </div>
        );
    }
    if (!awardData) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>No data found for {year}</p>
            </div>
        );
    }

    const isLive = awardData?.isLive === true;

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] to-[#2d2d2d]">
            {/* 라이브 배너 */}
            {isLive && (
                <div className="bg-gradient-to-r from-red-600 to-pink-600 py-3">
                    <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-center gap-4">
                        <LiveBadge />
                        <span className="text-white font-medium">
                            🎉 제3회 핑계고 시상식이 지금 진행 중입니다!
                        </span>
                    </div>
                </div>
            )}

            {/* 라이브일 경우 YouTube 임베드 + 채팅, 아닐 경우 기존 HeroBanner */}
            {isLive ? (
                <div className="w-full bg-black py-8">
                    <div className="max-w-[1600px] mx-auto px-4">
                        {/* 헤더: 제목 + 시청자 수 */}
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <LiveBadge />
                                <h1 className="text-3xl font-bold text-white">
                                    {awardData.MainTitle}
                                </h1>
                                <span className="text-white/60 text-lg">
                                    {awardData.MainDuration}
                                </span>
                            </div>
                            <LiveViewerCount videoId={awardData.video_id} />
                        </div>

                        {/* 2컬럼 레이아웃: 영상 + 채팅 */}
                        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
                            {/* 왼쪽: YouTube 영상 */}
                            <YouTubeLiveEmbed videoId={awardData.video_id} />

                            {/* 오른쪽: 실시간 채팅 */}
                            <div className="hidden lg:block">
                                <YouTubeLiveChat videoId={awardData.video_id} />
                            </div>
                        </div>

                        {/* 모바일에서 채팅 보기 버튼 */}
                        <div className="lg:hidden mt-4">
                            <details className="bg-white/5 rounded-xl">
                                <summary className="p-4 text-white font-medium cursor-pointer flex items-center gap-2">
                                    <MessageCircle className="w-5 h-5 text-pink-500" />
                                    실시간 채팅 보기
                                </summary>
                                <YouTubeLiveChat videoId={awardData.video_id} />
                            </details>
                        </div>
                    </div>
                </div>
            ) : (
                <HeroBanner video={awardData} />
            )}

            <div className="max-w-[1400px] mx-auto px-8 py-20 space-y-20">
                {/* 라이브 진행 중일 때 안내 메시지 */}
                {isLive && (
                    <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-xl p-6 text-center">
                        <h2 className="text-2xl font-bold text-white mb-2">
                            🏆 수상자 실시간 업데이트 중
                        </h2>
                        <p className="text-white/70">
                            시상식이 진행됨에 따라 수상자가 발표되면 아래에 업데이트됩니다.
                        </p>
                    </div>
                )}

                {awards.length > 0 ? (
                    <>
                        <div className="w-full">
                            <AwardCard award={awards[0]} className="w-full" />
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {awards.slice(1).map((award) => (
                                <AwardCard key={award.id} award={award} />
                            ))}
                        </div>
                    </>
                ) : isLive ? (
                    <div className="text-center py-20">
                        <div className="animate-pulse">
                            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                                <span className="text-4xl">🏆</span>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">
                                시상 대기 중...
                            </h3>
                            <p className="text-white/60">
                                첫 번째 시상이 발표되면 여기에 표시됩니다.
                            </p>
                        </div>
                    </div>
                ) : null}
            </div>
        </div>
    );
}
