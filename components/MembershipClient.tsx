'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useLanguage } from '../lib/LanguageContext'

interface MembershipClientProps {
    tiers: Array<{
        id: string
        name: string
        icon: string
        minPoints: number
        maxPoints: number | null
        color: string
        benefits: string
        sortOrder: number
    }>
    userPoints: number
    userTier: string
    userEmail: string | null
}

export default function MembershipClient({ tiers, userPoints, userTier, userEmail }: MembershipClientProps) {
    const { data: session } = useSession()
    const { t, language } = useLanguage()

    const currentTier = tiers.find(t => t.name === userTier) || tiers[0]
    const currentTierIndex = tiers.findIndex(t => t.name === userTier)
    const nextTier = currentTierIndex < tiers.length - 1 ? tiers[currentTierIndex + 1] : null

    const nextTierDate = new Date()
    nextTierDate.setDate(nextTierDate.getDate() + 30)
    const nextTierDateStr = nextTierDate.toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', { day: '2-digit', month: 'short', year: 'numeric' })

    const progressPercent = nextTier
        ? Math.min(100, (userPoints / nextTier.minPoints) * 100)
        : 100

    const actionLinks = [
        { label: t.membership.actions.rewards, href: '/rewards', icon: '🎁' },
        { label: t.membership.actions.referral, href: '/membership/referral', icon: '👥' },
        { label: t.membership.actions.history, href: '/membership/history', icon: '📋' },
    ]

    const supportLinks = [
        { label: t.footer.messenger, icon: '💬', href: '#' },
        { label: 'Whatsapp', icon: '📱', href: 'https://wa.me/6281234567890' },
        { label: t.footer.email, icon: '✉️', href: 'mailto:support@Noxans.com' },
        { label: t.footer.faq, icon: '❓', href: '#faq' },
        { label: t.footer.feedback, icon: '📝', href: '#feedback' },
    ]

    return (
        <div className="min-h-screen" style={{ background: '#0b1622' }}>
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center gap-2 mb-8">
                    <Link href="/" className="text-gray-400 hover:text-white transition">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <h1 className="text-2xl font-bold text-white">{t.membership.title}</h1>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column - Member Card */}
                    <div className="lg:col-span-2">
                        {/* Member Card */}
                        <div
                            className="rounded-2xl p-6 relative overflow-hidden mb-8"
                            style={{
                                background: `linear-gradient(135deg, ${currentTier.color} 0%, ${currentTier.color}cc 50%, ${currentTier.color}99 100%)`,
                            }}
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20" style={{ background: 'white', transform: 'translate(30%, -30%)' }}></div>
                            <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-20" style={{ background: 'white', transform: 'translate(-30%, 30%)' }}></div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-xl font-bold text-white">Noxans</span>
                                </div>

                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="text-5xl font-bold text-white">{userPoints}</span>
                                    <span className="text-white/80">{t.membership.rewardPoints}</span>
                                </div>

                                <p className="text-sm text-white/70 mb-6">
                                    {t.membership.pointsExpires.replace('{points}', '0').replace('{date}', nextTierDateStr)}
                                </p>

                                <div className="flex items-center justify-between">
                                    <div className="text-sm text-white/80">
                                        {session?.user?.email || userEmail || 'guest@Noxans.com'}
                                    </div>
                                    <div
                                        className="flex items-center gap-2 px-4 py-2 rounded-lg"
                                        style={{ background: 'rgba(255,255,255,0.2)' }}
                                    >
                                        <span className="text-2xl">{currentTier.icon}</span>
                                        <span className="font-bold text-white">{currentTier.name.toUpperCase()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tier Progression */}
                        <div className="rounded-xl p-6" style={{ background: '#1c2836' }}>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-white">{t.membership.tierBenefits}</h3>
                                <Link href="#" className="text-sm" style={{ color: '#ff9000' }}>{t.membership.more}</Link>
                            </div>

                            {/* Tier Icons */}
                            <div className="flex items-center justify-between mb-6">
                                {tiers.map((tier, idx) => (
                                    <div key={tier.id} className="flex flex-col items-center">
                                        <div
                                            className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-2 ${tier.name === currentTier.name ? 'ring-2 ring-offset-2 ring-offset-[#1c2836]' : 'opacity-50'
                                                }`}
                                            style={{
                                                background: tier.name === currentTier.name ? tier.color : '#0b1622',
                                                borderColor: tier.color
                                            }}
                                        >
                                            {tier.icon}
                                        </div>
                                        <span className={`text-xs ${tier.name === currentTier.name ? 'text-white' : ''}`} style={{ color: tier.name === currentTier.name ? 'white' : '#64748b' }}>
                                            {tier.name}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Progress */}
                            <div className="mb-4">
                                <div className="flex items-center justify-between text-sm mb-2">
                                    <span style={{ color: '#94a3b8' }}>{t.membership.currentTier}</span>
                                    <span className="font-bold" style={{ color: currentTier.color }}>{currentTier.name}</span>
                                </div>
                                <div className="h-2 rounded-full" style={{ background: '#0b1622' }}>
                                    <div
                                        className="h-full rounded-full transition-all duration-500"
                                        style={{ background: currentTier.color, width: `${progressPercent}%` }}
                                    ></div>
                                </div>
                                {nextTier && (
                                    <p className="text-xs mt-2" style={{ color: '#64748b' }}>
                                        {t.membership.nextTierInfo
                                            .replace('{points}', (nextTier.minPoints - userPoints).toLocaleString())
                                            .replace('{date}', nextTierDateStr)
                                            .replace('{tier}', nextTier.name)}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Actions */}
                    <div className="space-y-4">
                        {actionLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="flex items-center justify-between p-4 rounded-xl transition hover:bg-white/5"
                                style={{ background: '#1c2836' }}
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-xl">{link.icon}</span>
                                    <span className="text-white font-medium">{link.label}</span>
                                </div>
                                <svg className="w-5 h-5" fill="none" stroke="#94a3b8" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* CTA Banner */}
                <div
                    className="mt-8 p-6 rounded-xl flex items-center justify-between flex-wrap gap-4"
                    style={{ background: 'linear-gradient(135deg, #ff9000 0%, #ff6b00 100%)' }}
                >
                    <div>
                        <h3 className="text-lg font-bold text-white">
                            {t.membership.ctaTitle}
                        </h3>
                    </div>
                    <Link
                        href="/"
                        className="px-6 py-2 rounded-lg font-semibold transition whitespace-nowrap"
                        style={{ background: '#0b1622', color: 'white' }}
                    >
                        {t.membership.ctaButton}
                    </Link>
                </div>

                {/* Customer Support */}
                <div className="mt-12">
                    <h2 className="text-xl font-bold text-white mb-2">{t.footer.customerSupport}</h2>
                    <p className="text-sm mb-6" style={{ color: '#94a3b8' }}>{t.footer.description}</p>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {supportLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="flex flex-col items-center gap-3 p-6 rounded-xl transition hover:bg-white/5"
                                style={{ background: '#1c2836', border: '1px solid #3b82f6' }}
                            >
                                <div
                                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                                    style={{ background: 'rgba(59, 130, 246, 0.15)', border: '2px solid #3b82f6' }}
                                >
                                    {link.icon}
                                </div>
                                <span className="text-sm text-white">{link.label}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
