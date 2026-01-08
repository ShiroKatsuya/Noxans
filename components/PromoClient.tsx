'use client'

import Link from 'next/link'
import { useLanguage } from '../lib/LanguageContext'
import { useMemo } from 'react'

interface Promo {
    id: string
    title: string
    image: string
    category: string
    game: string | null
    link: string | null
    language: string
    createdAt: Date
}

interface PromoClientProps {
    allPromos: Promo[]
    category?: string
    search?: string
}

export default function PromoClient({ allPromos, category, search }: PromoClientProps) {
    const { language } = useLanguage()

    // Filter promos based on current language
    const filteredPromos = useMemo(() => {
        return allPromos.filter(promo => {
            // Filter by language
            if (promo.language !== language) {
                return false
            }

            // Filter by category
            if (category && category !== 'SEMUA' && promo.category !== category) {
                return false
            }

            // Filter by search
            if (search) {
                const searchLower = search.toLowerCase()
                return (
                    promo.title.toLowerCase().includes(searchLower) ||
                    promo.game?.toLowerCase().includes(searchLower)
                )
            }

            return true
        })
    }, [allPromos, language, category, search])

    return (
        <>
            {/* Promo Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPromos.map((promo) => (
                    <Link
                        href={promo.link || `/promo/${promo.id}`}
                        key={promo.id}
                        target={promo.link ? "_blank" : undefined}
                        rel={promo.link ? "noopener noreferrer" : undefined}
                        className="rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 group block"
                        style={{ background: '#1c2836' }}
                    >
                        {/* Image */}
                        <div className="aspect-[16/10] relative overflow-hidden bg-gray-800">
                            {promo.image && (
                                <img
                                    src={promo.image}
                                    alt={promo.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                />
                            )}

                            {/* YouTube Play Icon Overlay */}
                            {promo.link && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition">
                                    <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-sm group-hover:bg-red-600 transition-colors">
                                        <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                </div>
                            )}

                            {/* Game Badge */}
                            <div className="absolute top-3 left-3 flex items-center gap-2">
                                <span
                                    className="px-3 py-1 rounded text-xs font-bold shadow-lg"
                                    style={{ background: 'linear-gradient(135deg, #ff7f00 0%, #ff9500 100%)', color: 'white' }}
                                >
                                    Gaming
                                </span>
                                {promo.game && (
                                    <span
                                        className="px-2 py-1 rounded text-xs font-medium backdrop-blur-sm"
                                        style={{ background: 'rgba(0,0,0,0.6)', color: 'white' }}
                                    >
                                        {promo.game}
                                    </span>
                                )}
                            </div>
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                            {/* Title at bottom of image */}
                            <div className="absolute bottom-0 left-0 right-0 p-4">
                                <h3 className="font-semibold text-white text-base leading-snug line-clamp-2 group-hover:text-orange-400 transition">
                                    {promo.title}
                                </h3>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs" style={{ color: '#64748b' }}>
                                        {new Date(promo.createdAt).toLocaleDateString('id-ID', {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric'
                                        }).toUpperCase()}
                                    </span>
                                    <span className="text-xs" style={{ color: '#475569' }}>•</span>
                                    <span
                                        className="text-xs font-semibold"
                                        style={{
                                            color: promo.category === 'GAMING' ? '#ff7f00'
                                                : promo.category === 'ESPORTS' ? '#22c55e'
                                                    : '#3b82f6'
                                        }}
                                    >
                                        {promo.category}
                                    </span>
                                </div>

                                {/* Share Button */}
                                <button
                                    className="w-8 h-8 rounded-full flex items-center justify-center transition hover:bg-white/10"
                                    style={{ background: 'rgba(255,255,255,0.05)' }}
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="#64748b" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Empty State */}
            {filteredPromos.length === 0 && (
                <div className="text-center py-20">
                    <div
                        className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
                        style={{ background: '#1c2836' }}
                    >
                        <span className="text-4xl">📭</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Tidak ada promo</h3>
                    <p style={{ color: '#64748b' }}>Belum ada promo untuk kategori ini</p>
                </div>
            )}

            {/* Load More */}
            {filteredPromos.length > 0 && (
                <div className="flex justify-center mt-12">
                    <button
                        className="px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:bg-orange-500/10"
                        style={{ background: '#1c2836', color: '#ff7f00', border: '1px solid #ff7f00' }}
                    >
                        Muat Lebih Banyak
                    </button>
                </div>
            )}
        </>
    )
}
