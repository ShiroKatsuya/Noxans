import { prisma } from "../../../lib/prisma"
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import ShareButtons from '../../../components/ShareButtons'

export const dynamic = 'force-dynamic'

interface Promo {
    id: string
    title: string
    description: string | null
    image: string
    category: string
    game: string | null
    startDate: Date
    endDate: Date | null
    isActive: boolean
    link: string | null
    createdAt: Date
}

export default async function PromoDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params

    const promo = await prisma.promo.findUnique({
        where: { id }
    }) as Promo | null

    if (!promo) {
        notFound()
    }

    // Get related promos (same category, exclude current)
    const relatedPromos = await prisma.promo.findMany({
        where: {
            isActive: true,
            category: promo.category,
            id: { not: promo.id }
        },
        take: 4,
        orderBy: { createdAt: 'desc' }
    }) as Promo[]

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        })
    }

    return (
        <div className="min-h-screen" style={{ background: '#0b1622' }}>
            <div className="container mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 mb-6 text-sm" style={{ color: '#94a3b8' }}>
                    <Link href="/" className="hover:text-white transition">Beranda</Link>
                    <span>›</span>
                    <Link href="/promo" className="hover:text-white transition">Video Pilihan Kami</Link>
                    <span>›</span>
                    <span className="text-white truncate max-w-xs">{promo.title}</span>
                </div>

                {/* Back Button */}
                <Link
                    href="/promo"
                    className="inline-flex items-center gap-2 mb-6 text-gray-400 hover:text-white transition"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Kembali ke Promo
                </Link>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Hero Image */}
                        <div className="rounded-2xl overflow-hidden mb-6 relative aspect-video">
                            <Image
                                src={promo.image}
                                alt={promo.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 66vw"
                                priority
                            />
                            {/* Gradient overlay for text readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        </div>

                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            <span
                                className="px-3 py-1 rounded-full text-sm font-bold"
                                style={{ background: '#ff9000', color: 'white' }}
                            >
                                UniPin
                            </span>
                            {promo.game && (
                                <span
                                    className="px-3 py-1 rounded-full text-sm font-medium"
                                    style={{ background: '#1c2836', color: 'white' }}
                                >
                                    {promo.game}
                                </span>
                            )}
                            <span
                                className="px-3 py-1 rounded-full text-sm font-semibold"
                                style={{
                                    background: promo.category === 'PROMO' ? 'rgba(255, 144, 0, 0.2)'
                                        : promo.category === 'ESPORTS' ? 'rgba(34, 197, 94, 0.2)'
                                            : 'rgba(59, 130, 246, 0.2)',
                                    color: promo.category === 'PROMO' ? '#ff9000'
                                        : promo.category === 'ESPORTS' ? '#22c55e'
                                            : '#3b82f6'
                                }}
                            >
                                {promo.category}
                            </span>
                            <span className="text-sm" style={{ color: '#64748b' }}>
                                {formatDate(promo.createdAt)}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl font-bold text-white mb-6">
                            {promo.title}
                        </h1>

                        {/* Description */}
                        <div
                            className="prose prose-invert max-w-none mb-8"
                            style={{ color: '#cbd5e1' }}
                        >
                            <p className="text-lg leading-relaxed whitespace-pre-line">
                                {promo.description || `Dapatkan promo spesial dari UniPin! Nikmati berbagai keuntungan menarik untuk game favorit kamu. Promo ini berlaku untuk waktu terbatas, jadi pastikan kamu tidak ketinggalan kesempatan ini.

Segera top up game favorit kamu di UniPin dan dapatkan bonus eksklusif!

Syarat dan Ketentuan:
• Promo berlaku selama periode yang ditentukan
• Tidak dapat digabungkan dengan promo lainnya
• Keputusan UniPin bersifat final`}
                            </p>
                        </div>

                        {/* CTA Button */}
                        <div className="flex flex-wrap gap-4 mb-8">
                            <Link
                                href="/"
                                className="px-8 py-3 rounded-lg font-bold transition hover:opacity-90"
                                style={{ background: '#ff9000', color: 'white' }}
                            >
                                Top Up Sekarang
                            </Link>
                            {promo.link && (
                                <a
                                    href={promo.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-3 rounded-lg font-bold border transition hover:bg-white/10"
                                    style={{ borderColor: '#ff9000', color: '#ff9000' }}
                                >
                                    Info Selengkapnya
                                </a>
                            )}
                        </div>

                        {/* Share Section */}
                        <ShareButtons title={promo.title} />
                    </div>

                    {/* Sidebar */}
                    <div>
                        {/* Promo Info Card */}
                        <div className="rounded-xl p-6 mb-6" style={{ background: '#1c2836' }}>
                            <h3 className="font-bold text-white mb-4">Detail Promo</h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span style={{ color: '#94a3b8' }}>Kategori</span>
                                    <span className="font-medium text-white">{promo.category}</span>
                                </div>
                                {promo.game && (
                                    <div className="flex justify-between">
                                        <span style={{ color: '#94a3b8' }}>Game</span>
                                        <span className="font-medium text-white">{promo.game}</span>
                                    </div>
                                )}
                                <div className="flex justify-between">
                                    <span style={{ color: '#94a3b8' }}>Mulai</span>
                                    <span className="font-medium text-white">{formatDate(promo.startDate)}</span>
                                </div>
                                {promo.endDate && (
                                    <div className="flex justify-between">
                                        <span style={{ color: '#94a3b8' }}>Berakhir</span>
                                        <span className="font-medium text-white">{formatDate(promo.endDate)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between">
                                    <span style={{ color: '#94a3b8' }}>Status</span>
                                    <span
                                        className="font-medium"
                                        style={{ color: promo.isActive ? '#22c55e' : '#ef4444' }}
                                    >
                                        {promo.isActive ? 'Aktif' : 'Berakhir'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Related Promos */}
                        {relatedPromos.length > 0 && (
                            <div>
                                <h3 className="font-bold text-white mb-4">Promo Terkait</h3>
                                <div className="space-y-4">
                                    {relatedPromos.map((related) => (
                                        <Link
                                            key={related.id}
                                            href={`/promo/${related.id}`}
                                            className="block rounded-xl overflow-hidden transition hover:-translate-y-1 group"
                                            style={{ background: '#1c2836' }}
                                        >
                                            <div className="aspect-video relative overflow-hidden">
                                                <Image
                                                    src={related.image}
                                                    alt={related.title}
                                                    fill
                                                    className="object-cover"
                                                    sizes="(max-width: 1024px) 50vw, 25vw"
                                                />
                                            </div>
                                            <div className="p-4">
                                                <p className="text-sm text-white font-medium line-clamp-2 group-hover:text-orange-400 transition">
                                                    {related.title}
                                                </p>
                                                <p className="text-xs mt-2" style={{ color: '#64748b' }}>
                                                    {formatDate(related.createdAt)}
                                                </p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
