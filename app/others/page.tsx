'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '../../lib/LanguageContext'
import RegistrationModal from '../../components/RegistrationModal'

type ModalType = 'kemitraan' | 'reseller' | null

export default function OthersPage() {
    const { t, language } = useLanguage()
    const [modalType, setModalType] = useState<ModalType>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    // Handle anchor scrolling on load
    useEffect(() => {
        const hash = window.location.hash
        if (hash) {
            const element = document.querySelector(hash)
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }, 100)
            }
        }
    }, [])

    const openModal = (type: ModalType) => {
        setModalType(type)
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setModalType(null)
    }

    const othersTranslations = {
        id: {
            pageTitle: 'Lainnya',
            pageDescription: 'Jelajahi program dan layanan eksklusif dari Noxans',
            kemitraan: {
                title: 'Program Kemitraan',
                subtitle: 'Jadilah Partner Resmi Noxans',
                description: 'Bergabunglah menjadi partner resmi Noxans dan dapatkan berbagai keuntungan eksklusif. Kami membuka peluang kerjasama untuk perusahaan, komunitas gaming, dan kreator konten.',
                benefits: [
                    'Akses ke API pembayaran eksklusif',
                    'Komisi menarik untuk setiap transaksi',
                    'Dukungan teknis prioritas 24/7',
                    'Materi marketing dan branding co-brand',
                    'Dashboard analitik real-time',
                    'Program reward khusus partner'
                ],
                cta: 'Daftar Sekarang'
            },
            reseller: {
                title: 'Program Reseller',
                subtitle: 'Mulai Bisnis Top-Up Game Anda',
                description: 'Jadilah reseller Noxans dan mulai bisnis top-up game dengan modal kecil. Dapatkan harga khusus reseller dan margin keuntungan yang kompetitif.',
                benefits: [
                    'Harga khusus reseller (lebih murah)',
                    'Margin keuntungan hingga 15%',
                    'Tanpa biaya pendaftaran',
                    'Sistem deposit fleksibel',
                    'Dukungan customer service',
                    'Training dan panduan bisnis'
                ],
                cta: 'Daftar Sekarang'
            },
            seaca: {
                title: 'SEACA eSports & Community',
                subtitle: 'South East Asia Cyber Arena',
                description: 'SEACA adalah platform kompetisi esports terbesar di Asia Tenggara yang didukung oleh Noxans. Bergabunglah dengan turnamen kami dan tunjukkan skill gaming Anda!',
                features: [
                    'Turnamen reguler dengan hadiah total jutaan rupiah',
                    'Berbagai game: Mobile Legends, PUBG Mobile, Free Fire, Valorant',
                    'Komunitas gaming yang aktif dan suportif',
                    'Kesempatan menjadi pro player',
                    'Live streaming setiap pertandingan',
                    'Mentoring dari pro players'
                ],
                cta: 'Lihat Turnamen',
                comingSoon: 'Segera Hadir'
            },
            lokal: {
                title: '#BanggaMainLokal',
                subtitle: 'Dukung Game Developer Indonesia',
                description: 'Inisiatif Noxans untuk mendukung pengembang game lokal Indonesia. Kami berkomitmen untuk mempromosikan dan memasarkan game-game buatan anak bangsa.',
                features: [
                    'Showcase game indie Indonesia',
                    'Program pendanaan developer lokal',
                    'Mentorship dari developer senior',
                    'Promosi gratis di platform Noxans',
                    'Event game jam berkala',
                    'Kolaborasi dengan publisher internasional'
                ],
                cta: 'Pelajari Lebih Lanjut',
                comingSoon: 'Segera Hadir'
            }
        },
        en: {
            pageTitle: 'Others',
            pageDescription: 'Explore exclusive programs and services from Noxans',
            kemitraan: {
                title: 'Partnership Program',
                subtitle: 'Become an Official Noxans Partner',
                description: 'Join as an official Noxans partner and get exclusive benefits. We are open to partnerships with companies, gaming communities, and content creators.',
                benefits: [
                    'Access to exclusive payment API',
                    'Attractive commission for every transaction',
                    'Priority 24/7 technical support',
                    'Co-branded marketing materials',
                    'Real-time analytics dashboard',
                    'Special partner reward program'
                ],
                cta: 'Register Now'
            },
            reseller: {
                title: 'Reseller Program',
                subtitle: 'Start Your Game Top-Up Business',
                description: 'Become a Noxans reseller and start a game top-up business with low capital. Get special reseller prices and competitive profit margins.',
                benefits: [
                    'Special reseller prices (cheaper)',
                    'Profit margin up to 15%',
                    'No registration fee',
                    'Flexible deposit system',
                    'Customer service support',
                    'Business training and guides'
                ],
                cta: 'Register Now'
            },
            seaca: {
                title: 'SEACA eSports & Community',
                subtitle: 'South East Asia Cyber Arena',
                description: 'SEACA is the largest esports competition platform in Southeast Asia supported by Noxans. Join our tournaments and showcase your gaming skills!',
                features: [
                    'Regular tournaments with prize pools worth millions',
                    'Various games: Mobile Legends, PUBG Mobile, Free Fire, Valorant',
                    'Active and supportive gaming community',
                    'Opportunity to become a pro player',
                    'Live streaming of every match',
                    'Mentoring from pro players'
                ],
                cta: 'View Tournaments',
                comingSoon: 'Coming Soon'
            },
            lokal: {
                title: '#ProudlyLocalGaming',
                subtitle: 'Support Indonesian Game Developers',
                description: "Noxans' initiative to support local Indonesian game developers. We are committed to promoting and marketing games made by Indonesian talents.",
                features: [
                    'Indonesian indie game showcase',
                    'Local developer funding program',
                    'Mentorship from senior developers',
                    'Free promotion on Noxans platform',
                    'Regular game jam events',
                    'Collaboration with international publishers'
                ],
                cta: 'Learn More',
                comingSoon: 'Coming Soon'
            }
        }
    }

    const content = language === 'id' ? othersTranslations.id : othersTranslations.en

    return (
        <>
            {/* Hero Section */}
            <section
                className="relative py-20 overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, #0b111e 0%, #1c2836 50%, #0b111e 100%)'
                }}
            >
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 30% 50%, #ff7f00 0%, transparent 50%), radial-gradient(circle at 70% 50%, #ff9500 0%, transparent 50%)'
                    }}
                />
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {content.pageTitle}
                    </h1>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto" style={{ color: '#94a3b8' }}>
                        {content.pageDescription}
                    </p>
                </div>
            </section>

            {/* Program Kemitraan Section */}
            <section id="kemitraan" className="py-16 scroll-mt-24">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span
                                className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4"
                                style={{ background: 'rgba(255, 127, 0, 0.2)', color: '#ff9500' }}
                            >
                                Partnership
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                                {content.kemitraan.title}
                            </h2>
                            <p className="text-xl mb-4" style={{ color: '#ff9500' }}>
                                {content.kemitraan.subtitle}
                            </p>
                            <p className="text-base mb-8" style={{ color: '#94a3b8' }}>
                                {content.kemitraan.description}
                            </p>

                            <ul className="space-y-3 mb-8">
                                {content.kemitraan.benefits.map((benefit, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <svg className="w-6 h-6 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24">
                                            <circle cx="12" cy="12" r="10" fill="#ff7f00" fillOpacity="0.2" />
                                            <path stroke="#ff9500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                                        </svg>
                                        <span style={{ color: '#e2e8f0' }}>{benefit}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => openModal('kemitraan')}
                                className="px-8 py-4 rounded-xl font-bold text-white transition-all duration-300 hover:opacity-90 hover:scale-105 shadow-lg shadow-orange-500/30"
                                style={{ background: 'linear-gradient(135deg, #ff7f00 0%, #ff9500 100%)' }}
                            >
                                {content.kemitraan.cta}
                            </button>
                        </div>

                        <div
                            className="relative rounded-2xl p-8 overflow-hidden"
                            style={{ background: 'linear-gradient(135deg, #1c2836 0%, #2d3a4a 100%)' }}
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl" style={{ background: '#ff7f00', opacity: 0.1 }} />
                            <div className="relative z-10">
                                <div className="text-6xl mb-6">🤝</div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 rounded-xl" style={{ background: 'rgba(255, 127, 0, 0.1)' }}>
                                        <div className="text-3xl font-bold text-white">500+</div>
                                        <div className="text-sm" style={{ color: '#94a3b8' }}>Partner Aktif</div>
                                    </div>
                                    <div className="p-4 rounded-xl" style={{ background: 'rgba(255, 127, 0, 0.1)' }}>
                                        <div className="text-3xl font-bold text-white">50M+</div>
                                        <div className="text-sm" style={{ color: '#94a3b8' }}>Transaksi/Bulan</div>
                                    </div>
                                    <div className="p-4 rounded-xl" style={{ background: 'rgba(255, 127, 0, 0.1)' }}>
                                        <div className="text-3xl font-bold text-white">24/7</div>
                                        <div className="text-sm" style={{ color: '#94a3b8' }}>Support</div>
                                    </div>
                                    <div className="p-4 rounded-xl" style={{ background: 'rgba(255, 127, 0, 0.1)' }}>
                                        <div className="text-3xl font-bold text-white">99.9%</div>
                                        <div className="text-sm" style={{ color: '#94a3b8' }}>Uptime</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Divider */}
            <div className="container mx-auto px-4">
                <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, #2d3a4a, transparent)' }} />
            </div>

            {/* Program Reseller Section */}
            <section id="reseller" className="py-16 scroll-mt-24">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div
                            className="relative rounded-2xl p-8 overflow-hidden order-2 lg:order-1"
                            style={{ background: 'linear-gradient(135deg, #1c2836 0%, #2d3a4a 100%)' }}
                        >
                            <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full blur-3xl" style={{ background: '#22c55e', opacity: 0.1 }} />
                            <div className="relative z-10">
                                <div className="text-6xl mb-6">💼</div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 rounded-xl" style={{ background: 'rgba(34, 197, 94, 0.1)' }}>
                                        <div className="text-3xl font-bold text-white">10K+</div>
                                        <div className="text-sm" style={{ color: '#94a3b8' }}>Reseller Aktif</div>
                                    </div>
                                    <div className="p-4 rounded-xl" style={{ background: 'rgba(34, 197, 94, 0.1)' }}>
                                        <div className="text-3xl font-bold text-white">15%</div>
                                        <div className="text-sm" style={{ color: '#94a3b8' }}>Max Profit</div>
                                    </div>
                                    <div className="p-4 rounded-xl" style={{ background: 'rgba(34, 197, 94, 0.1)' }}>
                                        <div className="text-3xl font-bold text-white">Rp 0</div>
                                        <div className="text-sm" style={{ color: '#94a3b8' }}>Biaya Daftar</div>
                                    </div>
                                    <div className="p-4 rounded-xl" style={{ background: 'rgba(34, 197, 94, 0.1)' }}>
                                        <div className="text-3xl font-bold text-white">Instant</div>
                                        <div className="text-sm" style={{ color: '#94a3b8' }}>Aktivasi</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="order-1 lg:order-2">
                            <span
                                className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4"
                                style={{ background: 'rgba(34, 197, 94, 0.2)', color: '#22c55e' }}
                            >
                                Reseller
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                                {content.reseller.title}
                            </h2>
                            <p className="text-xl mb-4" style={{ color: '#22c55e' }}>
                                {content.reseller.subtitle}
                            </p>
                            <p className="text-base mb-8" style={{ color: '#94a3b8' }}>
                                {content.reseller.description}
                            </p>

                            <ul className="space-y-3 mb-8">
                                {content.reseller.benefits.map((benefit, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <svg className="w-6 h-6 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24">
                                            <circle cx="12" cy="12" r="10" fill="#22c55e" fillOpacity="0.2" />
                                            <path stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                                        </svg>
                                        <span style={{ color: '#e2e8f0' }}>{benefit}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => openModal('reseller')}
                                className="px-8 py-4 rounded-xl font-bold text-white transition-all duration-300 hover:opacity-90 hover:scale-105 shadow-lg shadow-green-500/30"
                                style={{ background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' }}
                            >
                                {content.reseller.cta}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Divider */}
            <div className="container mx-auto px-4">
                <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, #2d3a4a, transparent)' }} />
            </div>

            {/* SEACA eSports Section */}
            <section id="seaca" className="py-16 scroll-mt-24">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span
                                className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4"
                                style={{ background: 'rgba(168, 85, 247, 0.2)', color: '#a855f7' }}
                            >
                                eSports
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                                {content.seaca.title}
                            </h2>
                            <p className="text-xl mb-4" style={{ color: '#a855f7' }}>
                                {content.seaca.subtitle}
                            </p>
                            <p className="text-base mb-8" style={{ color: '#94a3b8' }}>
                                {content.seaca.description}
                            </p>

                            <ul className="space-y-3 mb-8">
                                {content.seaca.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <svg className="w-6 h-6 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24">
                                            <circle cx="12" cy="12" r="10" fill="#a855f7" fillOpacity="0.2" />
                                            <path stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                                        </svg>
                                        <span style={{ color: '#e2e8f0' }}>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                disabled
                                className="px-8 py-4 rounded-xl font-bold text-white transition-all duration-300 opacity-60 cursor-not-allowed flex items-center gap-2"
                                style={{ background: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)' }}
                            >
                                {content.seaca.cta}
                                <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(255, 255, 255, 0.2)' }}>
                                    {content.seaca.comingSoon}
                                </span>
                            </button>
                        </div>

                        <div
                            className="relative rounded-2xl p-8 overflow-hidden"
                            style={{ background: 'linear-gradient(135deg, #1c2836 0%, #2d3a4a 100%)' }}
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl" style={{ background: '#a855f7', opacity: 0.1 }} />
                            <div className="relative z-10">
                                <div className="text-6xl mb-6">🎮</div>
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="p-4 rounded-xl text-center" style={{ background: 'rgba(168, 85, 247, 0.1)' }}>
                                        <div className="text-3xl mb-2">🎯</div>
                                        <div className="text-sm font-medium text-white">Mobile Legends</div>
                                    </div>
                                    <div className="p-4 rounded-xl text-center" style={{ background: 'rgba(168, 85, 247, 0.1)' }}>
                                        <div className="text-3xl mb-2">🔫</div>
                                        <div className="text-sm font-medium text-white">PUBG Mobile</div>
                                    </div>
                                    <div className="p-4 rounded-xl text-center" style={{ background: 'rgba(168, 85, 247, 0.1)' }}>
                                        <div className="text-3xl mb-2">🔥</div>
                                        <div className="text-sm font-medium text-white">Free Fire</div>
                                    </div>
                                    <div className="p-4 rounded-xl text-center" style={{ background: 'rgba(168, 85, 247, 0.1)' }}>
                                        <div className="text-3xl mb-2">⚔️</div>
                                        <div className="text-sm font-medium text-white">Valorant</div>
                                    </div>
                                </div>
                                <div
                                    className="text-center py-3 rounded-xl text-sm font-medium"
                                    style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#a855f7' }}
                                >
                                    🏆 Total Prize Pool: Rp 1.000.000.000+
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Divider */}
            <div className="container mx-auto px-4">
                <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, #2d3a4a, transparent)' }} />
            </div>

            {/* #BanggaMainLokal Section */}
            <section id="lokal" className="py-16 scroll-mt-24">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div
                            className="relative rounded-2xl p-8 overflow-hidden order-2 lg:order-1"
                            style={{ background: 'linear-gradient(135deg, #1c2836 0%, #2d3a4a 100%)' }}
                        >
                            <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full blur-3xl" style={{ background: '#ef4444', opacity: 0.1 }} />
                            <div className="relative z-10">
                                <div className="text-6xl mb-6">🇮🇩</div>
                                <div className="space-y-4">
                                    <div
                                        className="p-4 rounded-xl flex items-center gap-4"
                                        style={{ background: 'rgba(239, 68, 68, 0.1)' }}
                                    >
                                        <div className="text-3xl">🎮</div>
                                        <div>
                                            <div className="font-medium text-white">Indie Game Showcase</div>
                                            <div className="text-sm" style={{ color: '#94a3b8' }}>Platform untuk game indie Indonesia</div>
                                        </div>
                                    </div>
                                    <div
                                        className="p-4 rounded-xl flex items-center gap-4"
                                        style={{ background: 'rgba(239, 68, 68, 0.1)' }}
                                    >
                                        <div className="text-3xl">💰</div>
                                        <div>
                                            <div className="font-medium text-white">Developer Funding</div>
                                            <div className="text-sm" style={{ color: '#94a3b8' }}>Dana bantuan untuk developer lokal</div>
                                        </div>
                                    </div>
                                    <div
                                        className="p-4 rounded-xl flex items-center gap-4"
                                        style={{ background: 'rgba(239, 68, 68, 0.1)' }}
                                    >
                                        <div className="text-3xl">🌏</div>
                                        <div>
                                            <div className="font-medium text-white">Go Global</div>
                                            <div className="text-sm" style={{ color: '#94a3b8' }}>Ekspansi ke pasar internasional</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="order-1 lg:order-2">
                            <span
                                className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4"
                                style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}
                            >
                                Local Games
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                                {content.lokal.title}
                            </h2>
                            <p className="text-xl mb-4" style={{ color: '#ef4444' }}>
                                {content.lokal.subtitle}
                            </p>
                            <p className="text-base mb-8" style={{ color: '#94a3b8' }}>
                                {content.lokal.description}
                            </p>

                            <ul className="space-y-3 mb-8">
                                {content.lokal.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <svg className="w-6 h-6 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24">
                                            <circle cx="12" cy="12" r="10" fill="#ef4444" fillOpacity="0.2" />
                                            <path stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                                        </svg>
                                        <span style={{ color: '#e2e8f0' }}>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                disabled
                                className="px-8 py-4 rounded-xl font-bold text-white transition-all duration-300 opacity-60 cursor-not-allowed flex items-center gap-2"
                                style={{ background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' }}
                            >
                                {content.lokal.cta}
                                <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(255, 255, 255, 0.2)' }}>
                                    {content.lokal.comingSoon}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div
                        className="rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
                        style={{
                            background: 'linear-gradient(135deg, #ff7f00 0%, #ff9500 50%, #ffc107 100%)'
                        }}
                    >
                        <div
                            className="absolute inset-0 opacity-10"
                            style={{
                                backgroundImage: 'radial-gradient(circle at 20% 20%, white 0%, transparent 30%), radial-gradient(circle at 80% 80%, white 0%, transparent 30%)'
                            }}
                        />
                        <div className="relative z-10">
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                                {language === 'id' ? 'Punya Pertanyaan?' : 'Have Questions?'}
                            </h3>
                            <p className="text-white/90 mb-6 max-w-lg mx-auto">
                                {language === 'id'
                                    ? 'Tim kami siap membantu Anda. Hubungi kami melalui email atau media sosial.'
                                    : 'Our team is ready to help you. Contact us via email or social media.'}
                            </p>
                            <a
                                href="mailto:support@noxans.com"
                                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105"
                                style={{ background: 'white', color: '#ff7f00' }}
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                {language === 'id' ? 'Hubungi Kami' : 'Contact Us'}
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Registration Modal */}
            <RegistrationModal
                type={modalType}
                isOpen={isModalOpen}
                onClose={closeModal}
            />
        </>
    )
}
