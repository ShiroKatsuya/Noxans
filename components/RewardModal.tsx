'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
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

interface RewardModalProps {
    reward: Reward | null
    userPoints: number
    isOpen: boolean
    onClose: () => void
    onSuccess: (remainingPoints: number) => void
}

export default function RewardModal({ reward, userPoints, isOpen, onClose, onSuccess }: RewardModalProps) {
    const { data: session } = useSession()
    const { t, formatCurrency } = useLanguage()
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)

    if (!isOpen || !reward) return null

    const canRedeem = session && userPoints >= reward.points && reward.stock > 0

    // Format reward name with currency if applicable
    const displayName = (reward.category === 'credits' && reward.creditAmount)
        ? `Noxans Credits ${formatCurrency(parseInt(reward.creditAmount.replace(/\./g, '')))}`
        : reward.name

    const handleRedeem = async () => {
        if (!session) {
            setError(t.rewards.modal.loginFirst)
            return
        }

        if (userPoints < reward.points) {
            setError(t.rewards.modal.notEnoughPoints)
            return
        }

        setIsLoading(true)
        setError(null)

        try {
            const response = await fetch('/api/redeem', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ rewardId: reward.id })
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || t.rewards.modal.redeemFailed)
            }

            setSuccess(true)
            onSuccess(data.remainingPoints)

            // Auto close after 2 seconds
            setTimeout(() => {
                setSuccess(false)
                onClose()
            }, 2000)

        } catch (err) {
            setError(err instanceof Error ? err.message : t.rewards.modal.genericError)
        } finally {
            setIsLoading(false)
        }
    }

    const handleClose = () => {
        setError(null)
        setSuccess(false)
        onClose()
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70"
                onClick={handleClose}
            />

            {/* Modal */}
            <div
                className="relative w-full max-w-md rounded-2xl p-6 animate-in fade-in zoom-in duration-200"
                style={{ background: '#1c2836' }}
            >
                {/* Close Button */}
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {success ? (
                    /* Success State */
                    <div className="text-center py-8">
                        <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: 'rgba(34, 197, 94, 0.2)' }}>
                            <svg className="w-10 h-10" fill="none" stroke="#22c55e" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">{t.rewards.modal.successTitle}</h3>
                        <p style={{ color: '#94a3b8' }}>{t.rewards.modal.successDesc}</p>
                    </div>
                ) : (
                    <>
                        {/* Reward Image */}
                        <div
                            className="w-24 h-24 rounded-2xl mx-auto mb-4 flex items-center justify-center text-5xl"
                            style={{ background: '#0b1622' }}
                        >
                            {reward.image || (reward.category === 'credits' ? '💎' : '🎁')}
                        </div>

                        {/* Reward Info */}
                        <div className="text-center mb-6">
                            <h3 className="text-xl font-bold text-white mb-2">{displayName}</h3>
                            <p className="text-sm mb-4" style={{ color: '#94a3b8' }}>
                                {reward.description || t.rewards.modal.defaultDesc.replace('{name}', displayName)}
                            </p>

                            {/* Points Required */}
                            <div
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
                                style={{ background: 'rgba(255, 144, 0, 0.2)' }}
                            >
                                <span style={{ color: '#ff9000' }}>💎</span>
                                <span className="font-bold" style={{ color: '#ff9000' }}>
                                    {reward.points.toLocaleString()} {t.rewards.points}
                                </span>
                            </div>

                            {/* Stock Info */}
                            <p className="text-xs mt-2" style={{ color: '#64748b' }}>
                                {t.rewards.modal.stockAvailable}: {reward.stock}
                            </p>
                        </div>

                        {/* User Points */}
                        <div
                            className="flex items-center justify-between p-4 rounded-xl mb-6"
                            style={{ background: '#0b1622' }}
                        >
                            <span className="text-sm" style={{ color: '#94a3b8' }}>{t.rewards.modal.yourPoints}</span>
                            <div className="flex items-center gap-2">
                                <span style={{ color: '#ff9000' }}>💎</span>
                                <span className="font-bold text-white">{userPoints.toLocaleString()}</span>
                            </div>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div
                                className="p-3 rounded-lg mb-4 text-sm text-center"
                                style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}
                            >
                                {error}
                            </div>
                        )}

                        {/* Not Logged In Warning */}
                        {!session && (
                            <div
                                className="p-3 rounded-lg mb-4 text-sm text-center"
                                style={{ background: 'rgba(251, 191, 36, 0.2)', color: '#fbbf24' }}
                            >
                                {t.rewards.modal.loginToRedeem}
                            </div>
                        )}

                        {/* Insufficient Points Warning */}
                        {session && userPoints < reward.points && (
                            <div
                                className="p-3 rounded-lg mb-4 text-sm text-center"
                                style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}
                            >
                                {t.rewards.modal.pointsNeeded.replace('{needed}', (reward.points - userPoints).toLocaleString())}
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                            <button
                                onClick={handleClose}
                                className="flex-1 py-3 rounded-lg font-semibold transition hover:bg-white/10"
                                style={{ background: '#0b1622', color: '#94a3b8' }}
                            >
                                {t.rewards.modal.cancel}
                            </button>
                            <button
                                onClick={handleRedeem}
                                disabled={!canRedeem || isLoading}
                                className="flex-1 py-3 rounded-lg font-semibold transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                                style={{ background: '#ff9000', color: 'white' }}
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        {t.rewards.modal.processing}
                                    </span>
                                ) : (
                                    t.rewards.modal.redeemNow
                                )}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
