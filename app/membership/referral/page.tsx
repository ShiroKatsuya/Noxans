'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { useLanguage } from '../../../lib/LanguageContext'

export default function ReferralPage() {
    const { data: session, status } = useSession()
    const { t } = useLanguage()
    const [copied, setCopied] = useState(false)

    if (status === 'loading') {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: '#0b1622' }}>
                <div className="animate-spin w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full"></div>
            </div>
        )
    }

    if (!session) {
        redirect('/login')
    }

    // Generate referral code from first part of email
    const referralCode = session.user?.email
        ? `Noxans${session.user.email.split('@')[0].toUpperCase().slice(0, 6)}`
        : 'Noxans000'

    const referralLink = `https://Noxans.com/join?ref=${referralCode}`

    const copyToClipboard = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch {
            // Fallback
            const textArea = document.createElement('textarea')
            textArea.value = text
            document.body.appendChild(textArea)
            textArea.select()
            document.execCommand('copy')
            document.body.removeChild(textArea)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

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
                    <h1 className="text-2xl font-bold text-white">{t.membership.referral.title}</h1>
                </div>

                {/* Hero Banner */}
                <div
                    className="rounded-2xl p-8 mb-8 relative overflow-hidden"
                    style={{ background: 'linear-gradient(135deg, #ff9000 0%, #ff6b00 100%)' }}
                >
                    <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-20" style={{ background: 'white', transform: 'translate(30%, -30%)' }}></div>
                    <div className="relative z-10 max-w-xl">
                        <h2 className="text-3xl font-bold text-white mb-4">{t.membership.referral.heroTitle}</h2>
                        <p className="text-white/80 mb-2">
                            {t.membership.referral.heroDesc}
                        </p>
                    </div>
                </div>

                {/* Referral Code Section */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {/* Referral Code */}
                    <div className="rounded-xl p-6" style={{ background: '#1c2836' }}>
                        <h3 className="font-bold text-white mb-4">{t.membership.referral.yourCode}</h3>
                        <div
                            className="flex items-center justify-between p-4 rounded-lg mb-4"
                            style={{ background: '#0b1622' }}
                        >
                            <span className="text-2xl font-bold font-mono" style={{ color: '#ff9000' }}>
                                {referralCode}
                            </span>
                            <button
                                onClick={() => copyToClipboard(referralCode)}
                                className="px-4 py-2 rounded-lg font-semibold transition hover:opacity-90"
                                style={{ background: '#ff9000', color: 'white' }}
                            >
                                {copied ? t.membership.referral.copied : t.membership.referral.copy}
                            </button>
                        </div>
                        <p className="text-sm" style={{ color: '#64748b' }}>
                            {t.membership.referral.shareCode}
                        </p>
                    </div>

                    {/* Referral Link */}
                    <div className="rounded-xl p-6" style={{ background: '#1c2836' }}>
                        <h3 className="font-bold text-white mb-4">{t.membership.referral.shareLink}</h3>
                        <div
                            className="flex items-center gap-2 p-4 rounded-lg mb-4"
                            style={{ background: '#0b1622' }}
                        >
                            <input
                                type="text"
                                value={referralLink}
                                readOnly
                                className="flex-1 bg-transparent text-sm text-white truncate outline-none"
                            />
                            <button
                                onClick={() => copyToClipboard(referralLink)}
                                className="px-4 py-2 rounded-lg font-semibold transition hover:opacity-90 whitespace-nowrap"
                                style={{ background: '#ff9000', color: 'white' }}
                            >
                                {copied ? t.membership.referral.copied : t.membership.referral.copy}
                            </button>
                        </div>
                        <p className="text-sm" style={{ color: '#64748b' }}>
                            {t.membership.referral.shareLinkDesc}
                        </p>
                    </div>
                </div>

                {/* Share Buttons */}
                <div className="rounded-xl p-6 mb-8" style={{ background: '#1c2836' }}>
                    <h3 className="font-bold text-white mb-4">{t.membership.referral.shareVia}</h3>
                    <div className="flex flex-wrap gap-3">
                        <a
                            href={`https://wa.me/?text=Yuk%20top%20up%20game%20di%20Noxans!%20Gunakan%20kode%20referral%20${referralCode}%20untuk%20dapat%20bonus!%20${referralLink}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg transition hover:opacity-80"
                            style={{ background: '#25d366', color: 'white' }}
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            WhatsApp
                        </a>
                        <a
                            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg transition hover:opacity-80"
                            style={{ background: '#1877f2', color: 'white' }}
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                            </svg>
                            Facebook
                        </a>
                        <a
                            href={`https://twitter.com/intent/tweet?text=Yuk%20top%20up%20game%20di%20Noxans!%20Gunakan%20kode%20referral%20${referralCode}%20untuk%20dapat%20bonus!&url=${encodeURIComponent(referralLink)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg transition hover:opacity-80"
                            style={{ background: '#1da1f2', color: 'white' }}
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                            </svg>
                            Twitter
                        </a>
                        <a
                            href={`mailto:?subject=Yuk%20top%20up%20di%20Noxans!&body=Gunakan%20kode%20referral%20${referralCode}%20untuk%20dapat%20bonus!%20${referralLink}`}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg transition hover:opacity-80"
                            style={{ background: '#64748b', color: 'white' }}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Email
                        </a>
                    </div>
                </div>

                {/* How It Works */}
                <div className="rounded-xl p-6 mb-8" style={{ background: '#1c2836' }}>
                    <h3 className="font-bold text-white mb-6">{t.membership.referral.howItWorks}</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                            <div
                                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
                                style={{ background: 'rgba(255, 144, 0, 0.2)' }}
                            >
                                📤
                            </div>
                            <h4 className="font-bold text-white mb-2">{t.membership.referral.step1Title}</h4>
                            <p className="text-sm" style={{ color: '#94a3b8' }}>
                                {t.membership.referral.step1Desc}
                            </p>
                        </div>
                        <div className="text-center">
                            <div
                                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
                                style={{ background: 'rgba(255, 144, 0, 0.2)' }}
                            >
                                👥
                            </div>
                            <h4 className="font-bold text-white mb-2">{t.membership.referral.step2Title}</h4>
                            <p className="text-sm" style={{ color: '#94a3b8' }}>
                                {t.membership.referral.step2Desc}
                            </p>
                        </div>
                        <div className="text-center">
                            <div
                                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
                                style={{ background: 'rgba(255, 144, 0, 0.2)' }}
                            >
                                🎁
                            </div>
                            <h4 className="font-bold text-white mb-2">{t.membership.referral.step3Title}</h4>
                            <p className="text-sm" style={{ color: '#94a3b8' }}>
                                {t.membership.referral.step3Desc}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid md:grid-cols-3 gap-4">
                    <div className="rounded-xl p-6 text-center" style={{ background: '#1c2836' }}>
                        <p className="text-3xl font-bold" style={{ color: '#ff9000' }}>0</p>
                        <p className="text-sm" style={{ color: '#94a3b8' }}>{t.membership.referral.stats.invited}</p>
                    </div>
                    <div className="rounded-xl p-6 text-center" style={{ background: '#1c2836' }}>
                        <p className="text-3xl font-bold" style={{ color: '#22c55e' }}>0</p>
                        <p className="text-sm" style={{ color: '#94a3b8' }}>{t.membership.referral.stats.transactions}</p>
                    </div>
                    <div className="rounded-xl p-6 text-center" style={{ background: '#1c2836' }}>
                        <p className="text-3xl font-bold text-white">0</p>
                        <p className="text-sm" style={{ color: '#94a3b8' }}>{t.membership.referral.stats.bonus}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
