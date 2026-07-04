import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { User, Globe, LogOut, Menu, X } from 'lucide-react';
import { useTranslation } from '@/i18n/client';
import { useLanguageStore } from '@/store/languageStore';
import { useAuthStore } from '@/store/useAuthStore';
import { usePathname } from 'next/navigation';

export const Navigation = () => {
    const { language, setLanguage } = useLanguageStore();
    const { t } = useTranslation();
    const { user, isAuthenticated, logout } = useAuthStore();
    const pathname = usePathname();

    const [isAwardDropdownOpen, setIsAwardDropdownOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const awardDropdownRef = useRef<HTMLDivElement | null>(null);
    const profileDropdownRef = useRef<HTMLDivElement | null>(null);

    const handleClickOutside = (event: MouseEvent) => {
        if (
            awardDropdownRef.current &&
            !awardDropdownRef.current.contains(event.target as Node)
        ) {
            setIsAwardDropdownOpen(false);
        }
        if (
            profileDropdownRef.current &&
            !profileDropdownRef.current.contains(event.target as Node)
        ) {
            setIsProfileDropdownOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    const handleLogout = () => {
        logout();
        setIsMobileMenuOpen(false);
    };

    const navLinks = [
        { href: '/community', label: t('navigation.community') },
        { href: '/punghyanggo', label: t('navigation.punghyanggo') },
        { href: '/pinggyego', label: t('navigation.pinggyego') },
        { href: '/monthly', label: t('navigation.monthly') },
        { href: '/message', label: 'Message' },
    ];

    return (
        <nav className="bg-white shadow-sm p-4 relative">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center space-x-6">
                    <Link href="/" className="text-2xl font-bold text-pink-500">
                        뜬뜬
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-gray-700 hover:text-pink-500"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="relative" ref={awardDropdownRef}>
                        <button
                            onClick={() =>
                                setIsAwardDropdownOpen(!isAwardDropdownOpen)
                            }
                            className="text-gray-700 hover:text-pink-500 font-medium"
                        >
                            {t('navigation.award')}
                        </button>
                        {isAwardDropdownOpen && (
                            <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 w-48 z-50">
                                <Link
                                    href="/award/2025"
                                    className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
                                >
                                    {t('navigation.award2025')}
                                </Link>
                                <Link
                                    href="/award/2024"
                                    className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
                                >
                                    {t('navigation.award2024')}
                                </Link>
                                <Link
                                    href="/award/2023"
                                    className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
                                >
                                    {t('navigation.award2023')}
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="메뉴 열기"
                >
                    {isMobileMenuOpen ? (
                        <X className="h-6 w-6 text-gray-700" />
                    ) : (
                        <Menu className="h-6 w-6 text-gray-700" />
                    )}
                </button>

                {/* Desktop Auth Section */}
                <div className="hidden md:flex items-center space-x-4">
                    {isAuthenticated ? (
                        <div className="relative" ref={profileDropdownRef}>
                            {/* 프로필 드롭다운 */}
                            <button
                                onClick={() =>
                                    setIsProfileDropdownOpen(!isProfileDropdownOpen)
                                }
                                className="flex items-center space-x-2"
                            >
                                <span className="text-gray-700 hover:text-pink-500">{user?.name || 'User'}</span>
                            </button>
                            {isProfileDropdownOpen && (
                                <div className="absolute top-full right-0 mt-2 bg-white shadow-lg rounded-lg py-2 w-48 z-50">
                                    <Link
                                        href="/profile"
                                        className="block px-4 py-2 hover:bg-gray-100 text-gray-700 flex items-center space-x-2"
                                    >
                                        <User className="h-5 w-5 text-gray-500" />
                                        <span>프로필</span>
                                    </Link>
                                    <button
                                        onClick={() =>
                                            setLanguage(language === 'ko' ? 'en' : 'ko')
                                        }
                                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700 flex items-center space-x-2"
                                    >
                                        <Globe className="h-5 w-5 text-gray-500" />
                                        <span>
                                            {language === 'ko' ? 'English' : '한국어'}
                                        </span>
                                    </button>
                                    <button
                                        onClick={handleLogout}
                                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700 flex items-center space-x-2"
                                    >
                                        <LogOut className="h-5 w-5 text-gray-500" />
                                        <span>로그아웃</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link href="/login">
                            <button className="px-4 py-2 bg-pink-500 text-white rounded-full hover:bg-pink-600">
                                {t('login')}
                            </button>
                        </Link>
                    )}
                </div>
            </div>

            {/* Mobile Menu Panel */}
            {isMobileMenuOpen && (
                <>
                    {/* Overlay */}
                    <div
                        className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />

                    {/* Menu Panel */}
                    <div className="absolute top-full left-0 right-0 bg-white shadow-lg z-50 md:hidden border-t">
                        <div className="flex flex-col p-4 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="block py-3 px-4 text-gray-700 hover:bg-pink-50 hover:text-pink-500 rounded-lg transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}

                            {/* Award submenu */}
                            <div className="border-t pt-2 mt-2">
                                <p className="px-4 py-2 text-sm text-gray-500 font-medium">{t('navigation.award')}</p>
                                <Link
                                    href="/award/2025"
                                    className="block py-3 px-6 text-gray-700 hover:bg-pink-50 hover:text-pink-500 rounded-lg transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {t('navigation.award2025')}
                                </Link>
                                <Link
                                    href="/award/2024"
                                    className="block py-3 px-6 text-gray-700 hover:bg-pink-50 hover:text-pink-500 rounded-lg transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {t('navigation.award2024')}
                                </Link>
                                <Link
                                    href="/award/2023"
                                    className="block py-3 px-6 text-gray-700 hover:bg-pink-50 hover:text-pink-500 rounded-lg transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {t('navigation.award2023')}
                                </Link>
                            </div>

                            {/* Language toggle */}
                            <div className="border-t pt-2 mt-2">
                                <button
                                    onClick={() => {
                                        setLanguage(language === 'ko' ? 'en' : 'ko');
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className="w-full flex items-center py-3 px-4 text-gray-700 hover:bg-pink-50 hover:text-pink-500 rounded-lg transition-colors"
                                >
                                    <Globe className="h-5 w-5 mr-3" />
                                    {language === 'ko' ? 'English' : '한국어'}
                                </button>
                            </div>

                            {/* Auth section */}
                            <div className="border-t pt-2 mt-2">
                                {isAuthenticated ? (
                                    <>
                                        <Link
                                            href="/profile"
                                            className="flex items-center py-3 px-4 text-gray-700 hover:bg-pink-50 hover:text-pink-500 rounded-lg transition-colors"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            <User className="h-5 w-5 mr-3" />
                                            프로필 ({user?.name || 'User'})
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center py-3 px-4 text-gray-700 hover:bg-pink-50 hover:text-pink-500 rounded-lg transition-colors"
                                        >
                                            <LogOut className="h-5 w-5 mr-3" />
                                            로그아웃
                                        </button>
                                    </>
                                ) : (
                                    <Link
                                        href="/login"
                                        className="block"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        <button className="w-full py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors">
                                            {t('login')}
                                        </button>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </nav>
    );
};
