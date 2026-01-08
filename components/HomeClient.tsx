'use client'

import Link from "next/link"
import Image from "next/image"
import HeroCarousel from "./HeroCarousel"
import { useLanguage } from "../lib/LanguageContext"

interface Product {
    id: string
    name: string
    slug: string
    image: string
    developer?: string | null
}

interface Promo {
    id: string
    title: string
    image: string
    category: string
    language: string
    link?: string | null
}

interface HomeClientProps {
    popularProducts: Product[]
    mobileGames: Product[]
    desktopGames: Product[]
    crossGames: Product[]
    vouchers: Product[]
    streamingProducts: Product[]
    pulsaProducts: Product[]
    latestPromos: Promo[]
}

export default function HomeClient({
    popularProducts,
    mobileGames,
    desktopGames,
    crossGames,
    vouchers,
    streamingProducts,
    pulsaProducts,
    latestPromos
}: HomeClientProps) {
    const { t, formatCurrency, language } = useLanguage()

    const quickLinks = [
        { label: 'Promo', href: '/promo', icon: '🎉', description: 'Promo & diskon menarik' },
        { label: 'Rewards', href: '/rewards', icon: '🎁', description: 'Tukar poin jadi hadiah' },
        { label: 'Membership', href: '/membership', icon: '👑', description: 'Keuntungan member' },
        { label: 'Kemitraan', href: '/others', icon: '🤝', description: 'Jadi partner Noxans' },
    ]

    const filteredPromos = latestPromos
        .filter(promo => promo.language === language)
        .slice(0, 3)

    return (
        <div style={{ background: '#0b111e' }}>
            {/* Hero Banner Carousel - Noxans Style */}
            <HeroCarousel />

            {/* Game Populer Section - Noxans Style Large Cards */}
            <section id="games" className="container mx-auto px-4 py-8">
                <h2 className="text-xl md:text-2xl font-bold text-white mb-6">{t.home.popularGames}</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                    {popularProducts.map((product) => (
                        <Link
                            href={`/id/${product.slug}`}
                            key={product.id}
                            className="group block rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 relative"
                            style={{ background: '#1c2836' }}
                        >
                            <div className="aspect-[3/4] relative overflow-hidden">
                                {/* Product Image */}
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 14vw"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                {/* Game Name at Bottom */}
                                <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
                                    <h3 className="font-semibold text-white text-sm leading-tight">
                                        {product.name}
                                    </h3>
                                </div>

                                {/* Top Up Button on Hover */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40 z-10">
                                    <span
                                        className="px-5 py-2 rounded-lg text-sm font-bold shadow-lg"
                                        style={{
                                            background: 'linear-gradient(135deg, #ff7f00 0%, #ff9500 100%)',
                                            color: 'white'
                                        }}
                                    >
                                        {t.home.topUp}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Game Seluler Section */}
            {mobileGames.length > 0 && (
                <section className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl md:text-2xl font-bold text-white">{t.home.mobileGames}</h2>
                        <Link
                            href="/games?platform=Mobile"
                            className="text-sm font-medium px-4 py-2 rounded-lg transition hover:opacity-90"
                            style={{ color: '#3b82f6' }}
                        >
                            {t.home.viewMore}
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {mobileGames.map((product) => (
                            <Link
                                href={`/id/${product.slug}`}
                                key={product.id}
                                className="group block rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                                style={{ background: '#1c2836' }}
                            >
                                <div className="aspect-square relative overflow-hidden">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                                    />
                                    {/* New Badge if recent */}
                                    <span
                                        className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase z-10"
                                        style={{ background: '#22c55e', color: 'white' }}
                                    >
                                        {t.home.new}
                                    </span>
                                </div>
                                <div className="p-3">
                                    <h3 className="font-medium text-white text-sm truncate group-hover:text-orange-400 transition">
                                        {product.name}
                                    </h3>
                                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>{product.developer}</p>
                                    <p className="text-xs mt-2 font-medium" style={{ color: '#ff7f00' }}>
                                        {formatCurrency(Math.floor(Math.random() * 50000 + 5000))}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Mobile & Desktop Games Section */}
            {crossGames && crossGames.length > 0 && (
                <section className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl md:text-2xl font-bold text-white">{t.home.crossGames}</h2>
                        <Link
                            href="/games?platform=Cross"
                            className="text-sm font-medium px-4 py-2 rounded-lg transition hover:opacity-90"
                            style={{ color: '#3b82f6' }}
                        >
                            {t.home.viewMore}
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {crossGames.map((product) => (
                            <Link
                                href={`/id/${product.slug}`}
                                key={product.id}
                                className="group block rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                                style={{ background: '#1c2836' }}
                            >
                                <div className="aspect-square relative overflow-hidden">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                                    />
                                    {/* New Badge if recent */}
                                    <span
                                        className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase z-10"
                                        style={{ background: '#22c55e', color: 'white' }}
                                    >
                                        {t.home.new}
                                    </span>
                                </div>
                                <div className="p-3">
                                    <h3 className="font-medium text-white text-sm truncate group-hover:text-orange-400 transition">
                                        {product.name}
                                    </h3>
                                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>{product.developer}</p>
                                    <p className="text-xs mt-2 font-medium" style={{ color: '#ff7f00' }}>
                                        {formatCurrency(Math.floor(Math.random() * 50000 + 5000))}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Desktop & Console Games Section */}
            {desktopGames && desktopGames.length > 0 && (
                <section className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl md:text-2xl font-bold text-white">{t.home.desktopGames}</h2>
                        <Link
                            href="/games?platform=Desktop"
                            className="text-sm font-medium px-4 py-2 rounded-lg transition hover:opacity-90"
                            style={{ color: '#3b82f6' }}
                        >
                            {t.home.viewMore}
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {desktopGames.map((product) => (
                            <Link
                                href={`/id/${product.slug}`}
                                key={product.id}
                                className="group block rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                                style={{ background: '#1c2836' }}
                            >
                                <div className="aspect-square relative overflow-hidden">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                                    />
                                    {/* New Badge if recent */}
                                    <span
                                        className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase z-10"
                                        style={{ background: '#22c55e', color: 'white' }}
                                    >
                                        {t.home.new}
                                    </span>
                                </div>
                                <div className="p-3">
                                    <h3 className="font-medium text-white text-sm truncate group-hover:text-orange-400 transition">
                                        {product.name}
                                    </h3>
                                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>{product.developer}</p>
                                    <p className="text-xs mt-2 font-medium" style={{ color: '#ff7f00' }}>
                                        {formatCurrency(Math.floor(Math.random() * 50000 + 5000))}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Voucher Game Section */}
            {vouchers.length > 0 && (
                <section className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl md:text-2xl font-bold text-white">{t.home.voucherGames}</h2>
                        <Link
                            href="/games?category=Voucher"
                            className="text-sm font-medium transition"
                            style={{ color: '#3b82f6' }}
                        >
                            {t.home.viewMore}
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {vouchers.map((product) => (
                            <Link
                                href={`/id/${product.slug}`}
                                key={product.id}
                                className="group block rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                                style={{ background: '#1c2836' }}
                            >
                                <div className="aspect-square relative overflow-hidden">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                                    />
                                </div>
                                <div className="p-3">
                                    <h3 className="font-medium text-white text-sm truncate group-hover:text-orange-400 transition">
                                        {product.name}
                                    </h3>
                                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>{product.developer}</p>
                                    <p className="text-xs mt-2 font-medium" style={{ color: '#ff7f00' }}>
                                        {formatCurrency(Math.floor(Math.random() * 100000 + 5000))}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Streaming Platform Section (New) */}
            {streamingProducts && streamingProducts.length > 0 && (
                <section className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl md:text-2xl font-bold text-white">{t.home.streamingTitle}</h2>
                        <Link
                            href="/games?category=Streaming"
                            className="text-sm font-medium transition"
                            style={{ color: '#3b82f6' }}
                        >
                            {t.home.viewMore}
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {streamingProducts.map((product) => (
                            <Link
                                href={`/id/${product.slug}`}
                                key={product.id}
                                className="group block rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                                style={{ background: '#1c2836' }}
                            >
                                <div className="aspect-square relative overflow-hidden">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                                    />
                                </div>
                                <div className="p-3">
                                    <h3 className="font-medium text-white text-sm truncate group-hover:text-orange-400 transition">
                                        {product.name}
                                    </h3>
                                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>{product.developer}</p>
                                    <p className="text-xs mt-2 font-medium" style={{ color: '#ff7f00' }}>
                                        {formatCurrency(Math.floor(Math.random() * 50000 + 10000))}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Pulsa & Data Section (New) */}
            {pulsaProducts && pulsaProducts.length > 0 && (
                <section className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl md:text-2xl font-bold text-white">{t.home.pulsaTitle}</h2>
                        <Link
                            href="/games?category=Pulsa"
                            className="text-sm font-medium transition"
                            style={{ color: '#3b82f6' }}
                        >
                            {t.home.viewMore}
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {pulsaProducts.map((product) => (
                            <Link
                                href={`/id/${product.slug}`}
                                key={product.id}
                                className="group block rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                                style={{ background: '#1c2836' }}
                            >
                                <div className="aspect-square relative overflow-hidden">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                                    />
                                </div>
                                <div className="p-3">
                                    <h3 className="font-medium text-white text-sm truncate group-hover:text-orange-400 transition">
                                        {product.name}
                                    </h3>
                                    <p className="text-xs mt-1" style={{ color: '#64748b' }}>{product.developer}</p>
                                    <p className="text-xs mt-2 font-medium" style={{ color: '#ff7f00' }}>
                                        {formatCurrency(Math.floor(Math.random() * 50000 + 10000))}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Video Pilihan Kami Section */}
            {filteredPromos.length > 0 && (
                <section className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl md:text-2xl font-bold text-white">{t.home.promoTitle}</h2>
                        <Link
                            href="/promo"
                            className="text-sm font-medium transition"
                            style={{ color: '#3b82f6' }}
                        >
                            {t.home.viewMore}
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {filteredPromos.map((promo) => (
                            <Link
                                key={promo.id}
                                href={promo.link || `/promo/${promo.id}`}
                                target={promo.link ? "_blank" : undefined}
                                rel={promo.link ? "noopener noreferrer" : undefined}
                                className="rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 group block"
                                style={{ background: '#1c2836' }}
                            >
                                <div className="aspect-[16/9] relative overflow-hidden bg-gray-800">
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
                                            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-sm group-hover:bg-red-600 transition-colors">
                                                <svg className="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                            </div>
                                        </div>
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-4">
                                        <span
                                            className="px-2 py-1 rounded text-xs font-bold mb-2 inline-block"
                                            style={{
                                                background: promo.category === 'PROMO' ? '#ff7f00'
                                                    : promo.category === 'ESPORTS' ? '#22c55e'
                                                        : '#3b82f6',
                                                color: 'white'
                                            }}
                                        >
                                            {promo.category}
                                        </span>
                                        <h3 className="font-semibold text-white text-sm line-clamp-2 group-hover:text-orange-400 transition">
                                            {promo.title}
                                        </h3>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Noxans Gaming Channel Section */}
            <section className="container mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl md:text-2xl font-bold text-white">{t.home.channelTitle}</h2>
                    <Link
                        href="https://www.youtube.com/@SeputarTutorialx86"
                        target="_blank"
                        className="text-sm font-medium transition"
                        style={{ color: '#3b82f6' }}
                    >
                        {t.home.viewMore}
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                    {[
                        {
                            id: 'LEfwZGMrW_0',
                            title: 'Konfigurasi CUDA & PyTorch untuk LLM: Cara Maksimalkan Performa NVIDIA GPU',
                            views: '85 views',
                            duration: '07:12'
                        },
                        {
                            id: 'Xr2vyMa376w',
                            title: 'Tutorial Menjalankan LLM Large Language Model di Komputer Pribadi',
                            views: '25 views',
                            duration: '09:08'
                        },
                        {
                            id: 'ZJ0vSe2Kt9A',
                            title: 'Free Aplikasi Kasir dengan Laravel & ReactJS | Tutorial Instalasi + Demo Lengkap',
                            views: '72 views',
                            duration: '11:22'
                        }
                    ].map((video) => (
                        <Link
                            key={video.id}
                            href={`https://www.youtube.com/watch?v=${video.id}`}
                            target="_blank"
                            className="rounded-xl overflow-hidden group cursor-pointer block"
                            style={{ background: '#1c2836' }}
                        >
                            <div className="aspect-video relative bg-gray-800">
                                <Image
                                    src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                                    alt={video.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition duration-500"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition">
                                    <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-sm group-hover:bg-red-600 transition-colors">
                                        <svg className="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="absolute bottom-2 right-2 px-2 py-1 rounded text-[10px] font-bold text-white" style={{ background: 'rgba(0,0,0,0.8)' }}>
                                    {video.duration}
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="font-medium text-white text-sm line-clamp-2 group-hover:text-blue-400 transition">
                                    {video.title}
                                </h3>
                                <div className="flex items-center gap-2 mt-2">
                                    <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center overflow-hidden">
                                        <div className="text-[8px] font-bold text-white">S</div>
                                    </div>
                                    <p className="text-[10px]" style={{ color: '#94a3b8' }}>
                                        SeputarTutorialx86 • {video.views}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* FAQ Section */}
            <section className="container mx-auto px-4 py-8">
                <h2 className="text-xl md:text-2xl font-bold text-white mb-6">{t.home.faqTitle}</h2>

                <div className="grid md:grid-cols-2 gap-4">
                    {[
                        t.faq.q1,
                        t.faq.q2,
                        t.faq.q3,
                        t.faq.q4,
                    ].map((question, idx) => (
                        <div
                            key={idx}
                            className="p-4 rounded-xl transition hover:bg-opacity-80 cursor-pointer"
                            style={{ background: '#1c2836' }}
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="font-medium text-white text-sm">{question}</h3>
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
