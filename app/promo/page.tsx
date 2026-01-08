import { prisma } from "../../lib/prisma"
import Link from 'next/link'
import PromoFilters from '../../components/PromoFilters'
import PromoClient from '../../components/PromoClient'

export const dynamic = 'force-dynamic'

export default async function PromoPage({
    searchParams
}: {
    searchParams: Promise<{ category?: string; search?: string }>
}) {
    const params = await searchParams
    const category = params.category
    const search = params.search

    // Fetch all active promos (no language filtering at server level)
    const promos = await prisma.promo.findMany({
        where: { isActive: true },
        orderBy: { createdAt: 'desc' },
    })

    // Get unique categories from active promos
    const distinctCategories = await prisma.promo.findMany({
        where: { isActive: true },
        select: { category: true },
        distinct: ['category'],
    })

    const categories = ['SEMUA', ...distinctCategories.map(c => c.category).sort()]

    return (
        <div className="min-h-screen" style={{ background: '#0b111e' }}>
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center gap-3 mb-8">
                    <Link
                        href="/"
                        className="w-10 h-10 rounded-lg flex items-center justify-center transition hover:bg-white/10"
                        style={{ background: '#1c2836' }}
                    >
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <h1 className="text-2xl font-bold text-white">Video Pilihan Kami</h1>
                </div>

                {/* Filter Section */}
                <PromoFilters
                    categories={categories}
                    currentCategory={category || 'SEMUA'}
                    currentSearch={search || ''}
                />

                {/* Promo Client - handles language filtering */}
                <PromoClient
                    allPromos={promos}
                    category={category}
                    search={search}
                />
            </div>
        </div>
    )
}
