import { prisma } from "../../lib/prisma"
import Link from 'next/link'
import Image from 'next/image'
import GamesFilters from '../../components/GamesFilters'

export const dynamic = 'force-dynamic'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

export default async function GamesPage({
    searchParams
}: {
    searchParams: Promise<{ category?: string; search?: string; sort?: string }>
}) {
    const params = await searchParams
    const category = params.category
    const search = params.search
    const sort = params.sort || 'asc'

    // Build where clause based on filters
    const where: any = {}
    if (category && category !== 'Semua Produk') {
        if (category === 'Flash Top-Up') {
            where.isFeatured = true
        } else if (category === 'Voucher') {
            where.categoryType = 'Voucher'
        } else if (category === 'Game Lokal') {
            where.developer = { contains: 'Indonesia' }
        }
    }
    if (search) {
        where.OR = [
            { name: { contains: search } },
            { developer: { contains: search } },
        ]
    }

    // Build orderBy
    const orderBy = sort === 'popular'
        ? { isPopular: 'desc' as const }
        : sort === 'newest'
            ? { createdAt: 'desc' as const }
            : { name: 'asc' as const }

    const products = await prisma.product.findMany({
        where,
        orderBy,
    })

    // Group products by first letter
    const groupedProducts = products.reduce((acc: Record<string, typeof products>, product) => {
        const firstLetter = product.name.charAt(0).toUpperCase()
        if (!acc[firstLetter]) {
            acc[firstLetter] = []
        }
        acc[firstLetter].push(product)
        return acc
    }, {})

    const categories = ['Semua Produk', 'Flash Top-Up', 'Voucher', 'Game Lokal']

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
                    <h1 className="text-2xl font-bold text-white">Game</h1>
                </div>

                {/* Filters */}
                <GamesFilters
                    categories={categories}
                    currentCategory={category || 'Semua Produk'}
                    currentSearch={search || ''}
                    currentSort={sort}
                />

                <div className="grid lg:grid-cols-12 gap-8">
                    {/* Alphabet Sidebar */}
                    <div className="lg:col-span-1 hidden lg:block">
                        <div
                            className="sticky top-24 py-4 px-2 rounded-xl space-y-0.5"
                            style={{ background: '#1c2836' }}
                        >
                            {alphabet.map((letter) => (
                                <a
                                    key={letter}
                                    href={`#${letter}`}
                                    className={`block text-center py-1.5 text-sm font-medium rounded transition ${groupedProducts[letter]
                                        ? 'hover:bg-orange-500/20 hover:text-orange-400'
                                        : 'opacity-30 cursor-not-allowed'
                                        }`}
                                    style={{ color: groupedProducts[letter] ? '#ff7f00' : '#475569' }}
                                >
                                    {letter}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Games Grid */}
                    <div className="lg:col-span-11">
                        {sort === 'asc' ? (
                            // A-Z view
                            alphabet.map((letter) => {
                                const letterProducts = groupedProducts[letter]
                                if (!letterProducts) return null

                                return (
                                    <div key={letter} id={letter} className="mb-10 scroll-mt-24">
                                        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                            <span
                                                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                                                style={{ background: '#ff7f00' }}
                                            >
                                                {letter}
                                            </span>
                                        </h2>
                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                            {letterProducts.map((product) => (
                                                <Link
                                                    href={`/id/${product.slug}`}
                                                    key={product.id}
                                                    className="rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 group"
                                                    style={{ background: '#1c2836' }}
                                                >
                                                    <div className="aspect-square relative overflow-hidden">
                                                        <Image
                                                            src={product.image}
                                                            alt={product.name}
                                                            fill
                                                            className="object-cover"
                                                            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                                                        />
                                                        {product.isPopular && (
                                                            <span
                                                                className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase z-10"
                                                                style={{ background: '#ff7f00', color: 'white' }}
                                                            >
                                                                POPULAR
                                                            </span>
                                                        )}
                                                        {/* Hover Overlay */}
                                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                                                            <span
                                                                className="px-4 py-2 rounded-lg text-sm font-bold"
                                                                style={{ background: 'linear-gradient(135deg, #ff7f00 0%, #ff9500 100%)', color: 'white' }}
                                                            >
                                                                Top Up
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="p-4">
                                                        <p className="text-xs mb-1" style={{ color: '#64748b' }}>{product.developer}</p>
                                                        <h3 className="font-semibold text-white text-sm truncate group-hover:text-orange-400 transition">
                                                            {product.name}
                                                        </h3>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )
                            })
                        ) : (
                            // Grid view for other sorts
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                {products.map((product) => (
                                    <Link
                                        href={`/id/${product.slug}`}
                                        key={product.id}
                                        className="rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 group"
                                        style={{ background: '#1c2836' }}
                                    >
                                        <div className="aspect-square relative overflow-hidden">
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                                            />
                                            {product.isPopular && (
                                                <span
                                                    className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase z-10"
                                                    style={{ background: '#ff7f00', color: 'white' }}
                                                >
                                                    POPULAR
                                                </span>
                                            )}
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                                                <span
                                                    className="px-4 py-2 rounded-lg text-sm font-bold"
                                                    style={{ background: 'linear-gradient(135deg, #ff7f00 0%, #ff9500 100%)', color: 'white' }}
                                                >
                                                    Top Up
                                                </span>
                                            </div>
                                        </div>
                                        <div className="p-4">
                                            <p className="text-xs mb-1" style={{ color: '#64748b' }}>{product.developer}</p>
                                            <h3 className="font-semibold text-white text-sm truncate group-hover:text-orange-400 transition">
                                                {product.name}
                                            </h3>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}

                        {/* Empty State */}
                        {products.length === 0 && (
                            <div className="text-center py-20">
                                <div
                                    className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
                                    style={{ background: '#1c2836' }}
                                >
                                    <span className="text-4xl">🎮</span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Tidak ada game ditemukan</h3>
                                <p style={{ color: '#64748b' }}>Coba ubah filter atau kata kunci pencarian</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
