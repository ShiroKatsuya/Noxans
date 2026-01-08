'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/lib/LanguageContext'

export default function HeroCarousel() {
    const [currentSlide, setCurrentSlide] = useState(0)
    const { t } = useLanguage()

    const banners = [
        {
            id: 1,
            title: t.hero.banner1.title,
            subtitle: t.hero.banner1.subtitle,
            description: t.hero.banner1.description,
            image: "/images/games/genshin_banner.jpg",
            link: "/id/genshin-impact",
            tags: [t.hero.banner1.tag1, t.hero.banner1.tag2]
        },
        {
            id: 2,
            title: t.hero.banner2.title,
            subtitle: t.hero.banner2.subtitle,
            description: t.hero.banner2.description,
            image: "/images/games/whuteringwaves_banner1.jpg",
            link: "/promo",
            tags: [t.hero.banner2.tag1, t.hero.banner2.tag2]
        },
        {
            id: 3,
            title: t.hero.banner3.title,
            subtitle: t.hero.banner3.subtitle,
            description: t.hero.banner3.description,
            image: "/images/games/zenless-zone-zero-banner4.png",
            link: "/id/zenless-zone-zero",
            tags: [t.hero.banner3.tag1, t.hero.banner3.tag2]
        }
    ]

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % banners.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [])

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % banners.length)
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)

    return (
        <section className="container mx-auto px-4 py-6">
            <div className="rounded-2xl overflow-hidden relative h-72 md:h-96 group">
                {/* Background Image with Transition */}
                {banners.map((banner, idx) => (
                    <div
                        key={banner.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === idx ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        <Image
                            src={banner.image}
                            alt={banner.title}
                            fill
                            className="object-cover"
                            priority={idx === 0}
                        />
                        {/* Dark Overlay for Readability */}
                        <div
                            className="absolute inset-0"
                            style={{
                                background: 'linear-gradient(90deg, rgba(11, 22, 34, 0.9) 0%, rgba(11, 22, 34, 0.6) 50%, rgba(11, 22, 34, 0.2) 100%)'
                            }}
                        />
                    </div>
                ))}

                {/* Promo Content */}
                <div className="absolute inset-0 flex items-center px-8 md:px-16 z-10">
                    <div className="max-w-xl animate-fade-in" key={currentSlide}>
                        {/* Brand Tags */}
                        <div className="flex items-center gap-3 mb-4">
                            {banners[currentSlide].tags.map((tag, idx) => (
                                <span
                                    key={idx}
                                    className={`px-3 py-1 rounded text-sm ${idx === 0 ? 'font-bold' : 'font-medium'}`}
                                    style={idx === 0
                                        ? { background: '#ff7f00', color: 'white' }
                                        : { background: 'rgba(255,255,255,0.2)', color: 'white' }
                                    }
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <h1 className="text-2xl md:text-4xl font-bold text-white mb-3 leading-tight">
                            {banners[currentSlide].title}<br />
                            <span className="text-yellow-400">{banners[currentSlide].subtitle}</span>
                        </h1>
                        <p className="text-white/90 mb-6 text-sm md:text-base leading-relaxed">
                            {banners[currentSlide].description}
                        </p>
                        <div className="flex items-center gap-3">
                            <Link
                                href={banners[currentSlide].link}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all duration-300 hover:scale-105 shadow-lg"
                                style={{
                                    background: 'linear-gradient(135deg, #ff7f00 0%, #ff9500 100%)',
                                    color: 'white',
                                    boxShadow: '0 4px 20px rgba(255, 127, 0, 0.4)'
                                }}
                            >
                                {t.hero.buyNow}
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Carousel Navigation Dots */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
                    {banners.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentSlide(idx)}
                            className={`h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? 'w-8' : 'w-2 hover:bg-white/60'}`}
                            style={{
                                background: currentSlide === idx ? '#ff7f00' : 'rgba(255,255,255,0.3)'
                            }}
                        ></button>
                    ))}
                </div>

                {/* Carousel Arrows */}
                <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition opacity-0 group-hover:opacity-100 hover:scale-110 hover:bg-black/50 z-20"
                    style={{ background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)' }}
                >
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition opacity-0 group-hover:opacity-100 hover:scale-110 hover:bg-black/50 z-20"
                    style={{ background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)' }}
                >
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </section>
    )
}
