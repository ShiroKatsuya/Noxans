'use client'

import { useState } from 'react'

type ModalType = 'kemitraan' | 'reseller' | null

interface RegistrationModalProps {
    type: ModalType
    isOpen: boolean
    onClose: () => void
}

export default function RegistrationModal({ type, isOpen, onClose }: RegistrationModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    if (!isOpen || !type) return null

    const titles = {
        kemitraan: 'Daftar Program Kemitraan',
        reseller: 'Daftar Program Reseller'
    }

    const descriptions = {
        kemitraan: 'Bergabunglah menjadi partner resmi Noxans dan dapatkan berbagai keuntungan eksklusif.',
        reseller: 'Mulai bisnis top-up game dengan menjadi reseller Noxans. Modal kecil, untung besar!'
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        setIsSubmitting(false)
        setSubmitted(true)

        // Reset form and close after 2 seconds
        setTimeout(() => {
            setSubmitted(false)
            setFormData({ name: '', email: '', phone: '', company: '', message: '' })
            onClose()
        }, 2000)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleClose = () => {
        setFormData({ name: '', email: '', phone: '', company: '', message: '' })
        setSubmitted(false)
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
                className="relative w-full max-w-lg rounded-2xl p-6 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200"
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

                {submitted ? (
                    /* Success State */
                    <div className="text-center py-8">
                        <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: 'rgba(34, 197, 94, 0.2)' }}>
                            <svg className="w-10 h-10" fill="none" stroke="#22c55e" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Pendaftaran Berhasil!</h3>
                        <p style={{ color: '#94a3b8' }}>Tim kami akan menghubungi Anda dalam 1-2 hari kerja.</p>
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-white mb-2">{titles[type]}</h2>
                            <p className="text-sm" style={{ color: '#94a3b8' }}>{descriptions[type]}</p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-white mb-2">
                                    Nama Lengkap *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500 transition"
                                    style={{ background: '#0b1622', color: 'white' }}
                                    placeholder="Masukkan nama lengkap"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-white mb-2">
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500 transition"
                                    style={{ background: '#0b1622', color: 'white' }}
                                    placeholder="email@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-white mb-2">
                                    Nomor Telepon *
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500 transition"
                                    style={{ background: '#0b1622', color: 'white' }}
                                    placeholder="08xxxxxxxxxx"
                                />
                            </div>

                            {type === 'kemitraan' && (
                                <div>
                                    <label className="block text-sm font-medium text-white mb-2">
                                        Nama Perusahaan
                                    </label>
                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500 transition"
                                        style={{ background: '#0b1622', color: 'white' }}
                                        placeholder="Nama perusahaan (opsional)"
                                    />
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-white mb-2">
                                    Pesan
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={3}
                                    className="w-full px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500 transition resize-none"
                                    style={{ background: '#0b1622', color: 'white' }}
                                    placeholder="Ceritakan tentang bisnis atau rencana Anda"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3 rounded-lg font-bold transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                                style={{ background: '#ff9000', color: 'white' }}
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Mengirim...
                                    </span>
                                ) : (
                                    'Daftar Sekarang'
                                )}
                            </button>

                            <p className="text-xs text-center" style={{ color: '#64748b' }}>
                                Dengan mendaftar, Anda menyetujui syarat dan ketentuan yang berlaku.
                            </p>
                        </form>
                    </>
                )}
            </div>
        </div>
    )
}
