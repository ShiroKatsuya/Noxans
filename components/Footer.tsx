'use client'

import Link from 'next/link'
import { useLanguage } from '../lib/LanguageContext'

export default function Footer() {
    const { t } = useLanguage()

    const productLinks = [
        { label: t.footer.game, href: '/games' },
        { label: t.footer.voucher, href: '/games?category=Voucher' },
        { label: t.nav.seaca, href: '/others#seaca', external: true },
        { label: t.footer.paymentChannels, href: '#payment-channels' },
        { label: 'UP Station Media', href: '#upstation', external: true },
    ]

    const infoLinks = [
        { label: t.footer.promo, href: '/promo' },
        { label: t.footer.faq, href: '#faq', external: true },
        { label: t.footer.customerSupport, href: '#support' },
        { label: t.footer.about, href: '#about', external: true },
    ]

    const corporateLinks = [
        { label: t.footer.partnership, href: '/others#kemitraan' },
        { label: t.footer.affiliates, href: '#affiliates', external: true },
        { label: t.footer.careers, href: '#careers', external: true },
    ]

    const socialLinks = [
        { icon: 'facebook', href: 'https://facebook.com/uniloginpin', label: 'Facebook' },
        { icon: 'twitter', href: 'https://twitter.com/uniloginpin', label: 'Twitter' },
        { icon: 'instagram', href: 'https://instagram.com/unipin_id', label: 'Instagram' },
        { icon: 'youtube', href: 'https://youtube.com/unipinvideo', label: 'YouTube' },
        { icon: 'tiktok', href: 'https://tiktok.com/@unipin_id', label: 'TikTok' },
    ]

    const paymentMethods = [
        'GoPay', 'OVO', 'DANA', 'ShopeePay', 'LinkAja',
        'BCA', 'Mandiri', 'BNI', 'BRI', 'CIMB',
        'Alfamart', 'Indomaret', 'QRIS'
    ]

    return (
        <footer style={{ background: '#0a0f18', borderTop: '1px solid #1c2836' }}>
            {/* Customer Support Section - UniPin Style */}
            <div className="container mx-auto px-4 py-10">
                <h3 className="text-lg font-bold text-white mb-6 text-center">{t.footer.customerSupport}</h3>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-4xl mx-auto mb-12">
                    {/* Messenger */}
                    <a
                        href="https://m.me/UniPin"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 hover:scale-105"
                        style={{ background: '#0084ff', color: 'white' }}
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.13.26.35.27.57l.05 1.78c.04.57.61.94 1.13.71l1.98-.87c.17-.08.36-.1.53-.06.91.25 1.87.38 2.9.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2zm1.03 12.08l-2.54-2.73-4.96 2.73 5.45-5.82 2.6 2.73 4.9-2.73-5.45 5.82z" />
                        </svg>
                        <span className="text-sm font-medium">{t.footer.messenger}</span>
                    </a>

                    {/* WhatsApp */}
                    <a
                        href="https://wa.me/6285959593535"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 hover:scale-105"
                        style={{ background: '#25d366', color: 'white' }}
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        <span className="text-sm font-medium">Whatsapp</span>
                    </a>

                    {/* Email */}
                    <a
                        href="mailto:support@unipin.com"
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 hover:scale-105"
                        style={{ background: '#1c2836', color: 'white', border: '1px solid #2d3a4a' }}
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                        </svg>
                        <span className="text-sm font-medium">{t.footer.email}</span>
                    </a>

                    {/* FAQ */}
                    <a
                        href="https://support.unipin.com/hc/en-us/categories/360001650912-Indonesia"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 hover:scale-105"
                        style={{ background: '#1c2836', color: 'white', border: '1px solid #2d3a4a' }}
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z" />
                        </svg>
                        <span className="text-sm font-medium">{t.footer.faq}</span>
                    </a>

                    {/* Feedback */}
                    <a
                        href="#feedback"
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 hover:scale-105"
                        style={{ background: '#1c2836', color: 'white', border: '1px solid #2d3a4a' }}
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 12h-2v-2h2v2zm0-4h-2V6h2v4z" />
                        </svg>
                        <span className="text-sm font-medium">{t.footer.feedback}</span>
                    </a>
                </div>
            </div>

            {/* Main Footer Content */}
            <div className="container mx-auto px-4 py-10" style={{ borderTop: '1px solid #1c2836' }}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
                    {/* Logo & Description */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-0.5 text-2xl font-bold mb-4">
                            <span style={{ color: '#ff7f00' }}>Uni</span>
                            <span className="text-white">Pin</span>
                        </Link>
                        <p className="text-sm mb-6 leading-relaxed" style={{ color: '#64748b' }}>
                            {t.footer.description}
                        </p>

                        {/* Social Media */}
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                                    style={{ background: '#1c2836', border: '1px solid #2d3a4a' }}
                                    title={social.label}
                                >
                                    <svg className="w-5 h-5" fill="#94a3b8" viewBox="0 0 24 24">
                                        {social.icon === 'facebook' && (
                                            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                                        )}
                                        {social.icon === 'twitter' && (
                                            <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                                        )}
                                        {social.icon === 'instagram' && (
                                            <path d="M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm2 12a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2h8a2 2 0 012 2v8zm-6-7a3 3 0 100 6 3 3 0 000-6zm4.5-1a1 1 0 100-2 1 1 0 000 2z" />
                                        )}
                                        {social.icon === 'youtube' && (
                                            <path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
                                        )}
                                        {social.icon === 'tiktok' && (
                                            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                                        )}
                                    </svg>
                                </a>
                            ))}
                        </div>

                        {/* Contact Numbers */}
                        <div className="mt-6 space-y-2">
                            <a
                                href="https://wa.me/6285311111010"
                                className="flex items-center gap-2 text-sm hover:text-white transition"
                                style={{ color: '#64748b' }}
                            >
                                <svg className="w-4 h-4" fill="#25d366" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                                </svg>
                                0853-1111-1010
                            </a>
                            <a
                                href="https://wa.me/628111889588"
                                className="flex items-center gap-2 text-sm hover:text-white transition"
                                style={{ color: '#64748b' }}
                            >
                                <svg className="w-4 h-4" fill="#25d366" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                                </svg>
                                +62 811-1889-588
                            </a>
                        </div>
                    </div>

                    {/* Product & Services */}
                    <div>
                        <h4 className="font-bold text-white mb-4 text-sm">{t.footer.productsServices}</h4>
                        <ul className="space-y-2.5">
                            {productLinks.map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        href={link.href}
                                        className="text-sm transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                                        style={{ color: '#64748b' }}
                                        target={link.external ? '_blank' : undefined}
                                        rel={link.external ? 'noopener noreferrer' : undefined}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Information & Support */}
                    <div>
                        <h4 className="font-bold text-white mb-4 text-sm">{t.footer.infoSupport}</h4>
                        <ul className="space-y-2.5">
                            {infoLinks.map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        href={link.href}
                                        className="text-sm transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                                        style={{ color: '#64748b' }}
                                        target={link.external ? '_blank' : undefined}
                                        rel={link.external ? 'noopener noreferrer' : undefined}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Corporate */}
                    <div>
                        <h4 className="font-bold text-white mb-4 text-sm">{t.footer.corporate}</h4>
                        <ul className="space-y-2.5">
                            {corporateLinks.map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        href={link.href}
                                        className="text-sm transition-all duration-200 hover:text-white hover:translate-x-1 inline-block"
                                        style={{ color: '#64748b' }}
                                        target={link.external ? '_blank' : undefined}
                                        rel={link.external ? 'noopener noreferrer' : undefined}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Payment Methods */}
                <div className="py-6" style={{ borderTop: '1px solid #1c2836', borderBottom: '1px solid #1c2836' }}>
                    <h4 className="text-xs font-semibold text-white mb-4 uppercase tracking-wide">{t.footer.paymentMethods}</h4>
                    <div className="flex flex-wrap gap-2">
                        {paymentMethods.map((method, idx) => (
                            <div
                                key={idx}
                                className="px-3 py-1.5 rounded text-xs font-medium"
                                style={{ background: '#1c2836', color: '#94a3b8', border: '1px solid #2d3a4a' }}
                            >
                                {method}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs" style={{ color: '#475569' }}>
                    <p>{t.footer.copyright}</p>
                    <div className="flex items-center gap-4">
                        <Link href="#terms" className="hover:text-white transition">{t.footer.terms}</Link>
                        <span>•</span>
                        <Link href="#user-terms" className="hover:text-white transition">{t.footer.userTerms}</Link>
                        <span>•</span>
                        <Link href="#privacy" className="hover:text-white transition">{t.footer.privacy}</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
