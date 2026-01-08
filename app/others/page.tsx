'use client'

import { useState } from 'react'
import Link from 'next/link'
import RegistrationModal from '../../components/RegistrationModal'
import { useLanguage } from '../../lib/LanguageContext'

type ModalType = 'kemitraan' | 'reseller' | null

const partnershipBenefits = [
    { icon: '💰', title: 'Komisi Menarik', description: 'Dapatkan komisi hingga 10% dari setiap transaksi' },
    { icon: '🚀', title: 'Akses Eksklusif', description: 'Akses ke produk dan promo eksklusif partner' },
    { icon: '📊', title: 'Dashboard Lengkap', description: 'Pantau performa dan pendapatan secara real-time' },
    { icon: '🎯', title: 'Support Dedikasi', description: 'Tim support khusus untuk partner' },
]

const programs = [
    {
        id: 1,
        title: 'Program Kemitraan',
        description: 'Bergabung menjadi partner resmi UniPin dan dapatkan berbagai keuntungan menarik.',
        icon: '🤝',
        action: 'kemitraan' as const,
    },
    {
        id: 2,
        title: 'Program Reseller',
        description: 'Jual produk UniPin dan dapatkan keuntungan dari setiap transaksi.',
        icon: '💼',
        action: 'reseller' as const,
    },
    {
        id: 3,
        title: 'SEACA eSports & Community',
        description: 'Komunitas esports terbesar di Asia Tenggara.',
        icon: '🎮',
        href: '#seaca',
    },
    {
        id: 4,
        title: '#BanggaMainLokal',
        description: 'Dukung game developer lokal Indonesia.',
        icon: '🇮🇩',
        href: '/games?category=Game%20Lokal',
    },
]

export default function OthersPage() {
    const [modalType, setModalType] = useState<ModalType>(null)
    const { formatCurrency } = useLanguage()

    const tournaments = [
        {
            id: 1,
            title: 'SEACA MLBB Championship 2026',
            game: 'Mobile Legends',
            prize: 500000000,
            date: '15-20 Februari 2026',
            status: 'Pendaftaran Dibuka',
        },
        {
            id: 2,
            title: 'UniPin Free Fire Masters',
            game: 'Free Fire',
            prize: 200000000,
            date: '1-5 Maret 2026',
            status: 'Segera Hadir',
        },
        {
            id: 3,
            title: 'PUBG Mobile Pro League SEA',
            game: 'PUBG Mobile',
            prize: 300000000,
            date: '10-15 Maret 2026',
            status: 'Segera Hadir',
        },
    ]

    return (
        <div className="min-h-screen" style={{ background: '#0b111e' }}>
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center gap-2 mb-8">
                    <Link href="/" className="text-gray-400 hover:text-white transition">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <h1 className="text-2xl font-bold text-white">Lainnya</h1>
                </div>

                {/* Programs Grid */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {programs.map((program) => (
                        program.href ? (
                            <Link
                                key={program.id}
                                href={program.href}
                                className="rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 group block"
                                style={{ background: '#1c2836' }}
                            >
                                <div className="flex items-start gap-4">
                                    <div
                                        className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                                        style={{ background: 'rgba(255, 144, 0, 0.15)' }}
                                    >
                                        {program.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-lg mb-2 group-hover:text-orange-400 transition">
                                            {program.title}
                                        </h3>
                                        <p className="text-sm" style={{ color: '#94a3b8' }}>
                                            {program.description}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ) : (
                            <button
                                key={program.id}
                                onClick={() => program.action && setModalType(program.action)}
                                className="rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 group text-left w-full"
                                style={{ background: '#1c2836' }}
                            >
                                <div className="flex items-start gap-4">
                                    <div
                                        className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                                        style={{ background: 'rgba(255, 144, 0, 0.15)' }}
                                    >
                                        {program.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-lg mb-2 group-hover:text-orange-400 transition">
                                            {program.title}
                                        </h3>
                                        <p className="text-sm" style={{ color: '#94a3b8' }}>
                                            {program.description}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        )
                    ))}
                </div>

                {/* Partnership Section */}
                <section id="kemitraan" className="mb-12">
                    <div
                        className="rounded-2xl p-8"
                        style={{ background: 'linear-gradient(135deg, #ff9000 0%, #ff6b00 100%)' }}
                    >
                        <div className="max-w-2xl">
                            <h2 className="text-3xl font-bold text-white mb-4">Program Kemitraan UniPin</h2>
                            <p className="text-white/80 mb-6">
                                Bergabung menjadi partner resmi UniPin dan nikmati berbagai keuntungan eksklusif.
                                Dapatkan komisi menarik, akses ke produk khusus, dan dukungan penuh dari tim kami.
                            </p>
                            <button
                                onClick={() => setModalType('kemitraan')}
                                className="px-8 py-3 rounded-lg font-bold transition hover:opacity-90"
                                style={{ background: '#0b1622', color: 'white' }}
                            >
                                Daftar Sekarang
                            </button>
                        </div>
                    </div>
                </section>

                {/* Benefits */}
                <h2 className="text-xl font-bold text-white mb-6">Keuntungan Partner</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                    {partnershipBenefits.map((benefit, idx) => (
                        <div
                            key={idx}
                            className="rounded-xl p-6 text-center"
                            style={{ background: '#1c2836' }}
                        >
                            <div
                                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
                                style={{ background: 'rgba(255, 144, 0, 0.15)' }}
                            >
                                {benefit.icon}
                            </div>
                            <h3 className="font-bold text-white mb-2">{benefit.title}</h3>
                            <p className="text-sm" style={{ color: '#94a3b8' }}>{benefit.description}</p>
                        </div>
                    ))}
                </div>

                {/* Reseller Section */}
                <section id="reseller" className="rounded-xl p-8 mb-12" style={{ background: '#1c2836' }}>
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-4">Program Reseller</h2>
                            <p className="mb-4" style={{ color: '#94a3b8' }}>
                                Mulai bisnis top-up game dengan modal minimal. Jual produk UniPin dan dapatkan margin keuntungan yang menarik.
                            </p>
                            <ul className="space-y-2 mb-6">
                                <li className="flex items-center gap-2 text-sm" style={{ color: '#94a3b8' }}>
                                    <span style={{ color: '#22c55e' }}>✓</span> Modal mulai dari {formatCurrency(100000)}
                                </li>
                                <li className="flex items-center gap-2 text-sm" style={{ color: '#94a3b8' }}>
                                    <span style={{ color: '#22c55e' }}>✓</span> Margin hingga 15%
                                </li>
                                <li className="flex items-center gap-2 text-sm" style={{ color: '#94a3b8' }}>
                                    <span style={{ color: '#22c55e' }}>✓</span> Tanpa biaya pendaftaran
                                </li>
                                <li className="flex items-center gap-2 text-sm" style={{ color: '#94a3b8' }}>
                                    <span style={{ color: '#22c55e' }}>✓</span> Training dan support gratis
                                </li>
                            </ul>
                            <button
                                onClick={() => setModalType('reseller')}
                                className="px-6 py-2 rounded-lg font-semibold transition hover:opacity-90"
                                style={{ background: '#ff9000', color: 'white' }}
                            >
                                Daftar Reseller
                            </button>
                        </div>
                        <div className="flex justify-center">
                            <div
                                className="w-48 h-48 rounded-2xl flex items-center justify-center text-6xl"
                                style={{ background: 'rgba(255, 144, 0, 0.1)' }}
                            >
                                💼
                            </div>
                        </div>
                    </div>
                </section>

                {/* SEACA Section */}
                <section id="seaca" className="rounded-xl p-8 mb-12" style={{ background: '#1c2836' }}>
                    <h2 className="text-2xl font-bold text-white mb-4">SEACA eSports & Community</h2>
                    <p className="mb-6" style={{ color: '#94a3b8' }}>
                        Southeast Asia Cyber Arena - Turnamen esports terbesar di Asia Tenggara yang diselenggarakan oleh UniPin.
                        Bergabunglah dengan komunitas gamer terbesar dan ikuti berbagai turnamen menarik!
                    </p>

                    {/* Tournament List */}
                    <h3 className="font-bold text-white mb-4">Turnamen Mendatang</h3>
                    <div className="grid md:grid-cols-3 gap-4 mb-6">
                        {tournaments.map((tournament) => (
                            <div
                                key={tournament.id}
                                className="rounded-xl p-4 transition hover:-translate-y-1"
                                style={{ background: '#0b1622' }}
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <span
                                        className="px-2 py-1 rounded text-xs font-bold"
                                        style={{
                                            background: tournament.status === 'Pendaftaran Dibuka'
                                                ? 'rgba(34, 197, 94, 0.2)'
                                                : 'rgba(251, 191, 36, 0.2)',
                                            color: tournament.status === 'Pendaftaran Dibuka'
                                                ? '#22c55e'
                                                : '#fbbf24'
                                        }}
                                    >
                                        {tournament.status}
                                    </span>
                                </div>
                                <h4 className="font-bold text-white text-sm mb-2">{tournament.title}</h4>
                                <p className="text-xs mb-2" style={{ color: '#64748b' }}>{tournament.game}</p>
                                <div className="flex items-center justify-between text-xs">
                                    <span style={{ color: '#ff9000' }}>{formatCurrency(tournament.prize)}</span>
                                    <span style={{ color: '#64748b' }}>{tournament.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-4">
                        <button
                            className="px-6 py-2 rounded-lg font-semibold transition hover:opacity-90"
                            style={{ background: '#ff9000', color: 'white' }}
                        >
                            Lihat Semua Turnamen
                        </button>
                        <button
                            className="px-6 py-2 rounded-lg font-semibold transition border hover:bg-white/10"
                            style={{ color: '#ff9000', borderColor: '#ff9000' }}
                        >
                            Gabung Komunitas
                        </button>
                    </div>
                </section>

                {/* Lokal Section */}
                <section id="lokal" className="rounded-xl p-8" style={{ background: '#1c2836' }}>
                    <h2 className="text-2xl font-bold text-white mb-4">#BanggaMainLokal</h2>
                    <p className="mb-6" style={{ color: '#94a3b8' }}>
                        Dukung industri game lokal Indonesia! Temukan dan mainkan game-game buatan developer Indonesia.
                        UniPin berkomitmen mendukung pertumbuhan industri game tanah air.
                    </p>
                    <Link
                        href="/games?category=Game%20Lokal"
                        className="inline-block px-6 py-2 rounded-lg font-semibold transition hover:opacity-90"
                        style={{ background: '#ff9000', color: 'white' }}
                    >
                        Jelajahi Game Lokal
                    </Link>
                </section>
            </div>

            {/* Registration Modal */}
            <RegistrationModal
                type={modalType}
                isOpen={modalType !== null}
                onClose={() => setModalType(null)}
            />
        </div>
    )
}
