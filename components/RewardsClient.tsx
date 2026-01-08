'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import RewardModal from './RewardModal'
import { useLanguage } from '../lib/LanguageContext'

interface Reward {
    id: string
    name: string
    description: string | null
    image: string | null
    category: string
    points: number
    price: number | null
    discount: string | null
    stock: number
    isActive: boolean
    creditAmount: string | null
}

interface RewardsClientProps {
    rewards: Reward[]
    initialUserPoints: number
    categories: string[]
    categoryMapping: Record<string, string>
    currentCategory: string
}

export default function RewardsClient({
    rewards,
    initialUserPoints,
    categories,
    categoryMapping,
    currentCategory
}: RewardsClientProps) {
    const { data: session } = useSession()
    const { t, formatCurrency, language } = useLanguage()
    const [selectedReward, setSelectedReward] = useState<Reward | null>(null)
    const [userPoints, setUserPoints] = useState(initialUserPoints)

    // Separate credits from other rewards
    const credits = rewards.filter(r => r.category === 'credits')
    const merchandise = rewards.filter(r => r.category !== 'credits')

    const handleRewardClick = (reward: Reward) => {
        setSelectedReward(reward)
    }

    const handleSuccess = (remainingPoints: number) => {
        setUserPoints(remainingPoints)
    }

    const formatCreditAmount = (amount: string | null) => {
        if (!amount) return ''
        const numericValue = parseInt(amount.replace(/\D/g, ''), 10)
        if (isNaN(numericValue)) return amount
        return formatCurrency(numericValue)
    }

    const getCategoryLabel = (category: string) => {
        const keyMap: Record<string, keyof typeof t.rewards.categories> = {
            'All': 'all',
            'UC Vouchers': 'ucVouchers',
            'Apparel': 'apparel',
            'Voucher': 'voucher',
            'Gear & Accessories': 'gear'
        }
        const key = keyMap[category]
        // @ts-ignore - Validated keys
        return key && t.rewards.categories[key] ? t.rewards.categories[key] : category
    }

    return (
        <div className="min-h-screen" style={{ background: '#0b111e' }}>
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                        <Link href="/" className="text-gray-400 hover:text-white transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </Link>
                        <h1 className="text-2xl font-bold text-white">{t.rewards.title}</h1>
                    </div>

                    {/* Points Display */}
                    <div
                        className="flex items-center gap-3 px-4 py-2 rounded-lg"
                        style={{ background: '#1c2836' }}
                    >
                        <span className="text-sm" style={{ color: '#94a3b8' }}>{t.rewards.totalPoints}</span>
                        <div className="flex items-center gap-2">
                            <span style={{ color: '#ff9000' }}>💎</span>
                            <span className="font-bold text-white">{userPoints.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* Category Tabs */}
                <div className="flex flex-wrap items-center gap-2 mb-8">
                    {categories.map((cat) => (
                        <Link
                            key={cat}
                            href={cat === 'All' ? '/rewards' : `/rewards?category=${encodeURIComponent(cat)}`}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition ${cat === currentCategory ? '' : 'border hover:bg-white/10'
                                }`}
                            style={cat === currentCategory
                                ? { background: '#ff9000', color: 'white' }
                                : { color: '#94a3b8', borderColor: '#374151' }
                            }
                        >
                            {getCategoryLabel(cat)}
                        </Link>
                    ))}
                </div>

                {/* Credits Section */}
                {(!currentCategory || currentCategory === 'All' || currentCategory === 'UC Vouchers') && credits.length > 0 && (
                    <>
                        <h2 className="text-xl font-bold text-white mb-6">{t.rewards.creditsTitle}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
                            {credits.map((credit) => (
                                <button
                                    key={credit.id}
                                    onClick={() => handleRewardClick(credit)}
                                    className="rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer group text-left"
                                    style={{ background: '#1c2836' }}
                                >
                                    <div
                                        className="p-6 text-center"
                                        style={{ background: 'linear-gradient(135deg, #1c2836 0%, #0b1622 100%)' }}
                                    >
                                        <div className="text-xs font-bold mb-2" style={{ color: '#ff9000' }}>UniPin</div>
                                        <div className="text-xs mb-4" style={{ color: '#94a3b8' }}>{t.rewards.creditsLabel}</div>
                                        <div
                                            className="text-2xl font-bold py-2 px-4 rounded group-hover:scale-105 transition"
                                            style={{ background: '#ff9000', color: 'white' }}
                                        >
                                            {formatCreditAmount(credit.creditAmount)}
                                        </div>
                                    </div>
                                    <div className="p-4 text-center">
                                        <div className="text-sm text-white font-medium">{credit.name}</div>
                                        <div className="text-xs mt-1" style={{ color: '#ff9000' }}>
                                            {credit.points.toLocaleString()} {t.rewards.points}
                                        </div>
                                        <div className="text-xs mt-2 opacity-0 group-hover:opacity-100 transition" style={{ color: '#22c55e' }}>
                                            {t.rewards.clickToRedeem}
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {/* Merchandise Section */}
                {merchandise.length > 0 && (
                    <>
                        <h2 className="text-xl font-bold text-white mb-6">{t.rewards.merchandiseTitle}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {merchandise.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => handleRewardClick(item)}
                                    className="rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer group text-left"
                                    style={{ background: '#1c2836' }}
                                >
                                    <div
                                        className="aspect-square flex items-center justify-center text-6xl relative"
                                        style={{ background: '#0b1622' }}
                                    >
                                        {item.discount && (
                                            <span
                                                className="absolute top-2 left-2 px-2 py-1 rounded text-xs font-bold"
                                                style={{ background: '#dc2626', color: 'white' }}
                                            >
                                                {item.discount}
                                            </span>
                                        )}
                                        {item.image || '🎁'}
                                    </div>
                                    <div className="p-3">
                                        <div className="text-xs text-white font-medium line-clamp-2 h-8">{item.name}</div>
                                        <div className="text-xs mt-2" style={{ color: '#ff9000' }}>
                                            {item.price ? formatCurrency(item.price) : `${item.points.toLocaleString()} ${t.rewards.points}`}
                                        </div>
                                        <div className="text-xs mt-1 opacity-0 group-hover:opacity-100 transition" style={{ color: '#22c55e' }}>
                                            {t.rewards.clickToRedeem}
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {/* Empty State */}
                {rewards.length === 0 && (
                    <div className="text-center py-16">
                        <div className="text-4xl mb-4">🎁</div>
                        <h3 className="text-xl font-bold text-white mb-2">{t.rewards.noRewards}</h3>
                        <p style={{ color: '#94a3b8' }}>{t.rewards.noRewardsCategory}</p>
                    </div>
                )}

                {/* Info Banner */}
                <div
                    className="mt-12 p-6 rounded-xl text-center"
                    style={{ background: 'linear-gradient(135deg, #ff9000 0%, #ff6b00 100%)' }}
                >
                    <h3 className="text-lg font-bold text-white mb-2">{t.rewards.noPointsTitle}</h3>
                    <p className="text-white/80 text-sm mb-4">{t.rewards.noPointsDesc}</p>
                    <Link
                        href="/"
                        className="inline-block px-6 py-2 rounded-lg font-semibold transition"
                        style={{ background: '#0b1622', color: 'white' }}
                    >
                        {t.rewards.topUpNow}
                    </Link>
                </div>
            </div>

            {/* Reward Modal */}
            <RewardModal
                reward={selectedReward}
                userPoints={userPoints}
                isOpen={selectedReward !== null}
                onClose={() => setSelectedReward(null)}
                onSuccess={handleSuccess}
            />
        </div>
    )
}
