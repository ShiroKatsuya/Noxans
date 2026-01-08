'use client'

import Link from 'next/link'
import { useLanguage } from '../lib/LanguageContext'

interface HistoryClientProps {
    userPoints: number
    memberTier: string
    history: Array<{
        id: string
        date: Date
        description: string
        points: number
        type: 'earned' | 'redeemed' // Adjusted based on logic, 'earned' was used in page
    }>
}

export default function HistoryClient({ userPoints, memberTier, history }: HistoryClientProps) {
    const { t, language } = useLanguage()

    return (
        <div className="min-h-screen" style={{ background: '#0b1622' }}>
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center gap-2 mb-8">
                    <Link href="/membership" className="text-gray-400 hover:text-white transition">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <h1 className="text-2xl font-bold text-white">{t.membership.history.title}</h1>
                </div>

                {/* Points Summary Card */}
                <div
                    className="rounded-xl p-6 mb-8"
                    style={{ background: 'linear-gradient(135deg, #ff9000 0%, #ff6b00 100%)' }}
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-white/80 text-sm mb-1">{t.membership.history.totalPoints}</p>
                            <p className="text-4xl font-bold text-white">{userPoints.toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-white/80 text-sm mb-1">{t.membership.history.currentTier}</p>
                            <p className="text-xl font-bold text-white">{memberTier}</p>
                        </div>
                    </div>
                </div>

                {/* History List */}
                <div className="rounded-xl overflow-hidden" style={{ background: '#1c2836' }}>
                    <div className="p-4 border-b" style={{ borderColor: '#0b1622' }}>
                        <h2 className="font-bold text-white">{t.membership.history.historyTitle}</h2>
                    </div>

                    {history.length > 0 ? (
                        <div className="divide-y" style={{ borderColor: '#0b1622' }}>
                            {history.map((item) => (
                                <div key={item.id} className="p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="w-10 h-10 rounded-full flex items-center justify-center"
                                            style={{
                                                background: item.type === 'earned'
                                                    ? 'rgba(34, 197, 94, 0.2)'
                                                    : 'rgba(239, 68, 68, 0.2)'
                                            }}
                                        >
                                            {item.type === 'earned' ? (
                                                <svg className="w-5 h-5" fill="none" stroke="#22c55e" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                                </svg>
                                            ) : (
                                                <svg className="w-5 h-5" fill="none" stroke="#ef4444" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                </svg>
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-white font-medium text-sm">{item.description}</p>
                                            <p className="text-xs" style={{ color: '#64748b' }}>
                                                {new Date(item.date).toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', {
                                                    day: '2-digit',
                                                    month: 'long',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p
                                            className="font-bold"
                                            style={{ color: item.type === 'earned' ? '#22c55e' : '#ef4444' }}
                                        >
                                            {item.type === 'earned' ? '+' : '-'}{item.points.toLocaleString()}
                                        </p>
                                        <p className="text-xs" style={{ color: '#64748b' }}>{t.membership.history.points}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-12 text-center">
                            <div className="text-4xl mb-4">📋</div>
                            <h3 className="text-lg font-bold text-white mb-2">{t.membership.history.emptyTitle}</h3>
                            <p className="text-sm mb-6" style={{ color: '#94a3b8' }}>
                                {t.membership.history.emptyDesc}
                            </p>
                            <Link
                                href="/"
                                className="inline-block px-6 py-2 rounded-lg font-semibold transition"
                                style={{ background: '#ff9000', color: 'white' }}
                            >
                                {t.membership.history.topUpNow}
                            </Link>
                        </div>
                    )}
                </div>

                {/* Info Card */}
                <div className="mt-8 p-6 rounded-xl" style={{ background: '#1c2836' }}>
                    <h3 className="font-bold text-white mb-4">{t.membership.history.earnTitle}</h3>
                    <div className="space-y-3">
                        <div className="flex items-start gap-3">
                            <span style={{ color: '#ff9000' }}>💎</span>
                            <div>
                                <p className="text-sm text-white">{t.membership.history.earn1Title}</p>
                                <p className="text-xs" style={{ color: '#64748b' }}>{t.membership.history.earn1Desc}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span style={{ color: '#ff9000' }}>👥</span>
                            <div>
                                <p className="text-sm text-white">{t.membership.history.earn2Title}</p>
                                <p className="text-xs" style={{ color: '#64748b' }}>{t.membership.history.earn2Desc}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span style={{ color: '#ff9000' }}>🎉</span>
                            <div>
                                <p className="text-sm text-white">{t.membership.history.earn3Title}</p>
                                <p className="text-xs" style={{ color: '#64748b' }}>{t.membership.history.earn3Desc}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
