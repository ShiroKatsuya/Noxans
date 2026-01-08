'use client'

import Link from 'next/link'
import { useSession, signIn, signOut } from "next-auth/react"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useLanguage } from '../lib/LanguageContext'

export default function Navbar() {
    const { data: session } = useSession()
    const router = useRouter()
    const { t, language, setLanguage } = useLanguage()
    const [searchQuery, setSearchQuery] = useState('')
    const [showDropdown, setShowDropdown] = useState(false)
    const [showMobileMenu, setShowMobileMenu] = useState(false)

    const handleSearch = (e: React.KeyboardEvent<HTMLInputElement> | React.FormEvent) => {
        if ((e as React.KeyboardEvent).key === 'Enter' || e.type === 'click') {
            e.preventDefault()
            if (searchQuery.trim()) {
                router.push(`/games?q=${encodeURIComponent(searchQuery)}`)
                setShowMobileMenu(false)
            }
        }
    }

    const navLinks = [
        { label: t.nav.games, href: '/games' },
        { label: t.nav.promo, href: '/promo' },
        { label: t.nav.rewards, href: '/rewards' },
        { label: t.nav.membership, href: '/membership' },
        { label: t.nav.others, href: '/others', hasDropdown: true },
    ]

    const dropdownItems = [
        { label: t.nav.kemitraan, href: '/others#kemitraan' },
        { label: t.nav.reseller, href: '/others#reseller' },
        { label: t.nav.seaca, href: '/others#seaca' },
        { label: t.nav.lokal, href: '/others#lokal' },
    ]

    return (
        <nav className="sticky top-0 z-50" style={{ background: '#0b111e' }}>
            {/* Top Banner - UniPin Style */}
            <div
                className="text-center py-2 text-xs font-medium tracking-wide"
                style={{ background: '#0d1520', color: '#94a3b8', borderBottom: '1px solid #1c2836' }}
            >
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <span className="hidden md:inline">{t.nav.instantTopUp}</span>
                    <span className="md:hidden text-[10px]">{t.nav.instantTopUp}</span>

                    {/* Language Selector */}
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 text-xs cursor-pointer hover:text-white transition">
                            <span className="w-5 h-3.5 rounded-sm overflow-hidden flex items-center justify-center text-[10px]">
                                {language === 'id' ? '🇮🇩' : '🇺🇸'}
                            </span>
                            <span className="hidden sm:inline">
                                {language === 'id' ? 'Indonesia' : 'English'}
                            </span>
                            <span className="hidden sm:inline text-gray-500">-</span>
                            <span
                                className={`hidden sm:inline hover:text-orange-300 ${language === 'id' ? 'text-orange-400 font-bold' : 'text-gray-400'}`}
                                onClick={() => setLanguage('id')}
                            >
                                ID
                            </span>
                            <span className="hidden sm:inline text-gray-500">/</span>
                            <span
                                className={`hidden sm:inline hover:text-white ${language === 'en' ? 'text-orange-400 font-bold' : 'text-gray-400'}`}
                                onClick={() => setLanguage('en')}
                            >
                                EN
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <div className="container mx-auto px-4 py-3" style={{ borderBottom: '1px solid #1c2836' }}>
                <div className="flex items-center justify-between gap-4">
                    {/* Logo - UniPin Style */}
                    <Link href="/" className="flex items-center gap-0.5 text-2xl font-bold shrink-0">
                        <span style={{ color: '#ff7f00' }}>Uni</span>
                        <span className="text-white">Pin</span>
                        <span style={{ color: '#ff7f00' }}>̇</span>
                    </Link>

                    {/* Navigation Links - Desktop */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link, idx) => (
                            <div key={idx} className="relative">
                                {link.hasDropdown ? (
                                    <div
                                        className="relative"
                                        onMouseEnter={() => setShowDropdown(true)}
                                        onMouseLeave={() => setShowDropdown(false)}
                                    >
                                        <Link
                                            href={link.href}
                                            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:text-white"
                                            style={{ color: '#a0aec0' }}
                                        >
                                            {link.label}
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </Link>

                                        {/* Dropdown Menu */}
                                        {showDropdown && (
                                            <div className="absolute top-full left-0 pt-2 z-50">
                                                <div
                                                    className="py-2 rounded-xl shadow-2xl min-w-56"
                                                    style={{ background: '#1c2836', border: '1px solid #2d3a4a' }}
                                                >
                                                    {dropdownItems.map((item, itemIdx) => (
                                                        <Link
                                                            key={itemIdx}
                                                            href={item.href}
                                                            className="block px-4 py-2.5 text-sm transition-all duration-200 hover:bg-white/5"
                                                            style={{ color: '#a0aec0' }}
                                                            onClick={() => setShowDropdown(false)}
                                                        >
                                                            <span className="hover:text-orange-400">{item.label}</span>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <Link
                                        href={link.href}
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${idx === 0
                                            ? 'text-white'
                                            : 'hover:text-white'
                                            }`}
                                        style={idx === 0
                                            ? { background: '#ff7f00', color: 'white' }
                                            : { color: '#a0aec0' }
                                        }
                                    >
                                        {link.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Search Bar - UniPin Style */}
                    <div className="hidden md:flex flex-1 max-w-md items-center">
                        <div
                            className="flex items-center w-full rounded-lg px-4 py-2.5 transition-all duration-200 focus-within:ring-2 focus-within:ring-orange-500/30"
                            style={{ background: '#1c2836', border: '1px solid #2d3a4a' }}
                        >
                            <svg className="w-4 h-4 mr-3 shrink-0" fill="none" stroke="#64748b" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                placeholder={t.nav.searchPlaceholder}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleSearch}
                                className="bg-transparent text-sm outline-none w-full text-white placeholder-gray-500"
                            />
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center gap-3">
                        {/* Mobile Search Icon */}
                        <button className="md:hidden p-2 rounded-lg" style={{ background: '#1c2836' }}>
                            <svg className="w-5 h-5" fill="none" stroke="#94a3b8" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>

                        {/* Auth Section */}
                        {session ? (
                            <div className="flex items-center gap-3">
                                {/* UC Balance Badge */}
                                <div
                                    className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm"
                                    style={{ background: '#1c2836', border: '1px solid #2d3a4a' }}
                                >
                                    <span style={{ color: '#ff7f00' }}>
                                        {/* @ts-ignore */}
                                        {(session.user as any).rewardPoints?.toLocaleString() || 0} UC Points
                                    </span>
                                </div>

                                {/* User Profile */}
                                <Link
                                    href="/membership"
                                    className="flex items-center gap-2 text-sm hover:text-orange-400 transition"
                                    style={{ color: '#a0aec0' }}
                                >
                                    <div
                                        className="w-8 h-8 rounded-full flex items-center justify-center text-white font-medium"
                                        style={{ background: 'linear-gradient(135deg, #ff7f00 0%, #ff9500 100%)' }}
                                    >
                                        {session.user?.email?.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="hidden md:block max-w-24 truncate">
                                        {session.user?.email?.split('@')[0]}
                                    </span>
                                </Link>
                                <button
                                    onClick={() => signOut()}
                                    className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-red-600"
                                    style={{ background: '#dc2626', color: 'white' }}
                                >
                                    {t.nav.signOut}
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => router.push('/login')}
                                    className="px-5 py-2 rounded-lg text-sm font-bold transition-all duration-200 hover:opacity-90 shadow-lg shadow-orange-500/20"
                                    style={{
                                        background: 'linear-gradient(135deg, #ff7f00 0%, #ff9500 100%)',
                                        color: 'white'
                                    }}
                                >
                                    {t.nav.signIn}
                                </button>
                            </div>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2 rounded-lg"
                            style={{ background: '#1c2836' }}
                            onClick={() => setShowMobileMenu(!showMobileMenu)}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="#94a3b8" viewBox="0 0 24 24">
                                {showMobileMenu ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div
                className={`lg:hidden overflow-hidden transition-all duration-300 ${showMobileMenu ? 'max-h-96' : 'max-h-0'}`}
                style={{ background: '#0d1520' }}
            >
                <div className="container mx-auto px-4 py-4 space-y-2">
                    {/* Mobile Search */}
                    <div
                        className="flex items-center w-full rounded-lg px-4 py-3 mb-4"
                        style={{ background: '#1c2836', border: '1px solid #2d3a4a' }}
                    >
                        <svg className="w-4 h-4 mr-3" fill="none" stroke="#64748b" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder={t.nav.searchPlaceholder}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={handleSearch}
                            className="bg-transparent text-sm outline-none w-full text-white placeholder-gray-500"
                        />
                    </div>

                    {navLinks.map((link, idx) => (
                        <Link
                            key={idx}
                            href={link.href}
                            className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${idx === 0 ? '' : 'hover:bg-white/5'
                                }`}
                            style={idx === 0
                                ? { background: '#ff7f00', color: 'white' }
                                : { color: '#a0aec0' }
                            }
                            onClick={() => setShowMobileMenu(false)}
                        >
                            {link.label}
                        </Link>
                    ))}

                    {/* Dropdown items for mobile */}
                    <div className="border-t pt-2 mt-2" style={{ borderColor: '#2d3a4a' }}>
                        {dropdownItems.map((item, idx) => (
                            <Link
                                key={idx}
                                href={item.href}
                                className="block px-4 py-2.5 text-sm transition-all duration-200 hover:bg-white/5"
                                style={{ color: '#64748b' }}
                                onClick={() => setShowMobileMenu(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    )
}
