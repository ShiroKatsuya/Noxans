export const dynamic = 'force-dynamic'

import { prisma } from "../../lib/prisma"
import LoginButton from "../../components/LoginButton"

export default async function LoginPage() {
    const products = await prisma.product.findMany()

    return (
        <div className="relative min-h-screen overflow-hidden" style={{ background: '#0b1622' }}>
            {/* Background - Blurred Dashboard */}
            <div className="absolute inset-0 filter blur-md opacity-30 pointer-events-none">
                <div className="container mx-auto py-8 px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {products.map((product) => (
                            <div key={product.id} className="rounded-xl overflow-hidden aspect-square bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center text-center px-3">
                                <span className="text-white font-semibold text-sm leading-tight line-clamp-3">{product.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Foreground - Login Modal */}
            <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
                <div
                    className="backdrop-blur-xl p-8 rounded-2xl shadow-2xl max-w-md w-full text-center"
                    style={{
                        background: 'rgba(28, 40, 54, 0.95)',
                        border: '1px solid #374151'
                    }}
                >
                    {/* Logo */}
                    <div className="mb-6">
                        <span className="text-3xl font-bold">
                            <span style={{ color: '#ff9000' }}>Uni</span>
                            <span className="text-white">Pin</span>
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold text-white mb-2">
                        Selamat Datang!
                    </h1>
                    <p className="mb-8" style={{ color: '#94a3b8' }}>
                        Silakan masuk untuk melanjutkan ke dashboard.
                    </p>

                    <LoginButton />

                    <div className="mt-6 text-xs" style={{ color: '#64748b' }}>
                        Hanya akun Google yang terdaftar yang dapat mengakses.
                    </div>

                    <div className="mt-8 pt-6" style={{ borderTop: '1px solid #374151' }}>
                        <p className="text-xs" style={{ color: '#64748b' }}>
                            Dengan masuk, Anda menyetujui{' '}
                            <a href="#" className="underline" style={{ color: '#ff9000' }}>Syarat & Ketentuan</a>
                            {' '}dan{' '}
                            <a href="#" className="underline" style={{ color: '#ff9000' }}>Kebijakan Privasi</a>
                            {' '}kami.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
