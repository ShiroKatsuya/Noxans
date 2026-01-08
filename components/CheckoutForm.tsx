'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useLanguage } from '../lib/LanguageContext'

type Product = {
    id: string
    slug: string
    name: string
    image: string
    developer: string
    category: string
    categoryId: string | null
    categoryType: string
    description: string | null
    denominations: string
    isPopular: boolean
    isFeatured: boolean
    createdAt: Date
}

export default function CheckoutForm({ product }: { product: Product }) {
    const { data: session } = useSession()
    const router = useRouter()
    const { t, formatCurrency } = useLanguage()

    const denoms = JSON.parse(product.denominations) as any[]

    const [selectedDenom, setSelectedDenom] = useState<any>(null)
    const [gameId, setGameId] = useState('')
    const [serverId, setServerId] = useState('')
    const [paymentMethod, setPaymentMethod] = useState('')
    const [email, setEmail] = useState(session?.user?.email || '')
    const [loading, setLoading] = useState(false)
    const [showTooltip, setShowTooltip] = useState(false)

    const paymentMethods = [
        { name: 'PayPal', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg', available: true },
        { name: 'Credit Card', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg', available: true },
        { name: 'Google Play', icon: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg', available: true },
    ]

    // Default to 'game_id_zone_id' if not provided
    const userInputType = (product as any).userInputType || 'game_id_zone_id';

    // Helper to determine labels
    const getLabels = () => {
        switch (userInputType) {
            case 'email':
                return {
                    stepTitle: t.checkout.step1 || 'Masukkan Tujuan',
                    label1: t.checkout.emailLabel || 'Email Address',
                    placeholder1: 'Enter Email Address (e.g. user@example.com)',
                    label2: undefined,
                    placeholder2: undefined
                }
            case 'game_id':
                return {
                    stepTitle: t.checkout.step1,
                    label1: t.checkout.userId,
                    placeholder1: t.checkout.enterUserId,
                    label2: undefined,
                    placeholder2: undefined
                }
            case 'phone':
                return {
                    stepTitle: t.checkout.step1,
                    label1: 'Phone Number',
                    placeholder1: 'Enter Phone Number (e.g. 0812...)',
                    label2: undefined,
                    placeholder2: undefined
                }
            default: // game_id_zone_id
                return {
                    stepTitle: t.checkout.step1,
                    label1: t.checkout.userId,
                    placeholder1: t.checkout.enterUserId,
                    label2: `${t.checkout.zoneId} (${t.checkout.emailLabel.includes('Optional') ? 'Opsional' : 'Optional'})`,
                    placeholder2: t.checkout.enterZoneId
                }
        }
    }

    const inputLabels = getLabels();

    const handleBuy = async () => {
        // Validation based on type
        if (!selectedDenom || !paymentMethod) {
            alert(t.checkout.alertMissingFields)
            return
        }

        if (userInputType === 'email' || userInputType === 'phone') {
            if (!gameId) { // We reuse gameId state for the single input
                alert(`Please enter your ${userInputType === 'email' ? 'email address' : 'phone number'}`)
                return
            }
        } else if (userInputType === 'game_id') {
            if (!gameId) {
                alert(t.checkout.alertMissingFields)
                return
            }
        } else {
            // game_id_zone_id
            // Check if Zone ID is strictly required? Usually yes for MLBB.
            // But the original code didn't check serverId strictly in the specific logic but checked `!gameId` globally.
            // And `serverId` state was used.
            if (!gameId || !serverId) {
                alert(t.checkout.alertMissingFields)
                return
            }
        }

        setLoading(true)
        try {
            const res = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    gameId,
                    userName: serverId, // API expects userName for Zone/Server
                    productName: product.name,
                    nominal: selectedDenom.amount,
                    price: selectedDenom.price,
                    paymentMethod,
                    userEmail: email || session?.user?.email
                })
            })

            if (res.ok) {
                alert(t.checkout.alertSuccess)
                router.push('/')
            } else {
                alert(t.checkout.alertFailed)
            }
        } catch (e) {
            alert(t.checkout.alertError)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen" style={{ background: '#0b1622' }}>
            <div className="container mx-auto py-8 px-4">
                {/* Product Header */}
                <div className="rounded-xl p-6 mb-6 flex items-start gap-6" style={{ background: '#1c2836' }}>
                    <div className="w-24 h-24 rounded-lg shadow-lg overflow-hidden relative flex-shrink-0">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="96px"
                        />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-1 rounded text-xs font-medium" style={{ background: '#ff9000', color: 'white' }}>
                                {t.checkout.recommended}
                            </span>
                            <span className="px-2 py-1 rounded text-xs font-medium" style={{ background: '#22c55e', color: 'white' }}>
                                {t.checkout.official}
                            </span>
                        </div>
                        <h1 className="text-2xl font-bold text-white">{product.name}</h1>
                        <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>{product.developer}</p>
                        <p className="text-sm mt-3" style={{ color: '#94a3b8' }}>
                            {t.checkout.description.replace('{name}', product.name)}
                        </p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Form */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Step 1: User ID / Input */}
                        <section className="rounded-xl p-6 relative" style={{ background: '#1c2836' }}>
                            {showTooltip && (
                                <div className="absolute top-16 right-6 z-10 w-64 p-4 rounded-lg shadow-xl animate-fade-in" style={{ background: '#2d3a4a', border: '1px solid #ff7f00' }}>
                                    <h4 className="text-white font-bold text-sm mb-2">{t.checkout.howToFind}</h4>
                                    <p className="text-xs text-gray-300">
                                        {t.checkout.howToFindDesc}
                                    </p>
                                    <button
                                        onClick={() => setShowTooltip(false)}
                                        className="mt-2 text-xs text-orange-400 hover:text-white"
                                    >
                                        {t.checkout.close}
                                    </button>
                                </div>
                            )}
                            <div className="flex items-center gap-4 mb-6">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white"
                                    style={{ background: '#ff9000' }}
                                >
                                    1
                                </div>
                                <h2 className="text-lg font-semibold text-white">{inputLabels.stepTitle}</h2>
                                {userInputType === 'game_id_zone_id' && (
                                    <button
                                        onClick={() => setShowTooltip(!showTooltip)}
                                        className="ml-auto text-sm font-medium hover:underline transition"
                                        style={{ color: '#ff9000' }}
                                    >
                                        {t.checkout.whereToFind}
                                    </button>
                                )}
                            </div>

                            {/* Only show "User ID" tabs if it's the standard game input */}
                            {userInputType === 'game_id_zone_id' && (
                                <div className="flex items-center gap-2 mb-4">
                                    {[t.checkout.userId, t.checkout.userId, t.checkout.zoneId].map((tab, idx) => (
                                        <button
                                            key={idx}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium ${idx === 0 ? '' : ''}`}
                                            style={idx === 0 ? { background: '#ff9000', color: 'white' } : { background: '#0b1622', color: '#94a3b8' }}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className={`grid ${userInputType === 'game_id_zone_id' ? 'grid-cols-2' : 'grid-cols-1'} gap-4`}>
                                <div>
                                    <label className="block text-sm mb-2 text-white">{inputLabels.label1}</label>
                                    <input
                                        type={userInputType === 'email' ? 'email' : 'text'}
                                        value={gameId}
                                        onChange={(e) => setGameId(e.target.value)}
                                        className="w-full rounded-lg p-3 outline-none transition"
                                        style={{
                                            background: '#0b1622',
                                            border: '1px solid #374151',
                                            color: 'white'
                                        }}
                                        placeholder={inputLabels.placeholder1}
                                    />
                                </div>
                                {userInputType === 'game_id_zone_id' && (
                                    <div>
                                        <label className="block text-sm mb-2 text-white">{inputLabels.label2}</label>
                                        <input
                                            type="text"
                                            value={serverId}
                                            onChange={(e) => setServerId(e.target.value)}
                                            className="w-full rounded-lg p-3 outline-none transition"
                                            style={{
                                                background: '#0b1622',
                                                border: '1px solid #374151',
                                                color: 'white'
                                            }}
                                            placeholder={inputLabels.placeholder2}
                                        />
                                    </div>
                                )}
                            </div>
                            <p className="text-xs mt-4" style={{ color: '#94a3b8' }}>
                                {userInputType === 'email' ? 'Ensure this email is correct as the voucher will be sent here.' : t.checkout.idHelper}
                            </p>
                        </section>

                        {/* Step 2: Select Amount */}
                        <section className="rounded-xl p-6" style={{ background: '#1c2836' }}>
                            <div className="flex items-center gap-4 mb-6">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white"
                                    style={{ background: '#ff9000' }}
                                >
                                    2
                                </div>
                                <h2 className="text-lg font-semibold text-white">{t.checkout.step2}</h2>
                            </div>

                            <div
                                className="inline-block px-4 py-2 rounded-lg text-sm font-medium mb-4"
                                style={{ background: '#ff9000', color: 'white' }}
                            >
                                {product.name} diamonds
                            </div>

                            {(() => {
                                const denoms = JSON.parse(product.denominations) as any[];
                                const groupedDenoms = denoms.reduce((acc, curr) => {
                                    const cat = curr.category || t.checkout.topUp || 'Top Up';
                                    if (!acc[cat]) acc[cat] = [];
                                    acc[cat].push(curr);
                                    return acc;
                                }, {} as Record<string, any[]>);

                                const hasMultipleCategories = Object.keys(groupedDenoms).length > 1;

                                return Object.entries(groupedDenoms).map(([category, items]) => (
                                    <div key={category} className="mb-6 last:mb-0">
                                        {hasMultipleCategories && (
                                            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider" style={{ color: '#94a3b8' }}>
                                                {category}
                                            </h3>
                                        )}
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                            {items.map((d: any, idx: number) => {
                                                const isSelected = selectedDenom === d; // Compare by reference or content
                                                // Actually better to compare by reference since we are getting d from the same list
                                                // But if d is a new object from JSON.parse every render (not the case here, but careful), reference equality might fail if we parsed twice.
                                                // Here `denoms` is local var, but `selectedDenom` is state.
                                                // `selectedDenom` was set from a previous render's `d`.
                                                // JSON.parse happens on every render.
                                                // So `selectedDenom` will refer to an object created in a PREVIOUS render.
                                                // The current `d` is a NEW object.
                                                // Reference equality `selectedDenom === d` will FAIL.
                                                // We need a better equality check. 'code' is unique? 'amount' + 'price'?
                                                // Let's use deep comparison or code/id if available.
                                                // The seed data has 'code'. Let's use that.
                                                const isSelectedFixed = selectedDenom && d && selectedDenom.code === d.code;

                                                return (
                                                    <button
                                                        key={`${category}-${idx}`}
                                                        onClick={() => setSelectedDenom(d)}
                                                        className={`p-4 rounded-lg text-left transition-all duration-200 relative overflow-hidden group`}
                                                        style={{
                                                            background: isSelectedFixed ? 'rgba(255, 144, 0, 0.15)' : '#0b1622',
                                                            border: isSelectedFixed ? '2px solid #ff9000' : '1px solid #374151',
                                                        }}
                                                    >
                                                        <div className="font-semibold text-white text-sm group-hover:text-orange-400 transition-colors">{d.amount}</div>
                                                        <div className="text-sm mt-1 font-medium" style={{ color: isSelectedFixed ? '#ff7f00' : '#ff9000' }}>
                                                            {formatCurrency(d.price)}
                                                        </div>
                                                        {isSelectedFixed && (
                                                            <div className="absolute top-0 right-0 w-0 h-0 border-t-[16px] border-r-[16px] border-t-orange-500 border-r-transparent rounded-bl-sm transform rotate-90"></div>
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ));
                            })()}
                        </section>

                        {/* Step 3: Payment */}
                        <section className="rounded-xl p-6" style={{ background: '#1c2836' }}>
                            <div className="flex items-center gap-4 mb-6">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white"
                                    style={{ background: '#ff9000' }}
                                >
                                    3
                                </div>
                                <h2 className="text-lg font-semibold text-white">{t.checkout.step3}</h2>
                            </div>

                            <div className="space-y-3">
                                {paymentMethods.map((pm) => (
                                    <button
                                        key={pm.name}
                                        onClick={() => pm.available && setPaymentMethod(pm.name)}
                                        disabled={!pm.available}
                                        className={`w-full p-4 rounded-lg flex justify-between items-center transition-all duration-200 ${!pm.available ? 'opacity-50 cursor-not-allowed grayscale' : 'hover:scale-[1.01]'}`}
                                        style={{
                                            background: paymentMethod === pm.name ? 'rgba(255, 144, 0, 0.15)' : '#0b1622',
                                            border: paymentMethod === pm.name ? '2px solid #ff9000' : '1px solid #374151',
                                        }}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 relative flex-shrink-0">
                                                <Image
                                                    src={pm.icon}
                                                    alt={pm.name}
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>
                                            <span className="font-medium text-white">
                                                {pm.name}
                                                {!pm.available && <span className="ml-2 text-xs text-red-400">({t.checkout.unavailable})</span>}
                                            </span>
                                        </div>
                                        {selectedDenom && pm.available && (
                                            <span className="font-bold" style={{ color: '#ff9000' }}>
                                                {formatCurrency(selectedDenom.price)}
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Checkout Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="rounded-xl p-6 sticky top-24" style={{ background: '#1c2836' }}>
                            <h3 className="text-lg font-bold text-white mb-6">{t.checkout.summary}</h3>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span style={{ color: '#94a3b8' }}>{t.checkout.item}</span>
                                    <span className="text-white font-medium">
                                        {selectedDenom ? selectedDenom.amount : '-'}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span style={{ color: '#94a3b8' }}>{t.checkout.payment}</span>
                                    <span className="text-white font-medium">
                                        {paymentMethod || '-'}
                                    </span>
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm mb-2" style={{ color: '#94a3b8' }}>
                                    {t.checkout.emailLabel}
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full rounded-lg p-3 outline-none text-sm"
                                    style={{
                                        background: '#0b1622',
                                        border: '1px solid #374151',
                                        color: 'white'
                                    }}
                                    placeholder="email@example.com"
                                />
                                <p className="text-xs mt-2" style={{ color: '#64748b' }}>
                                    {t.checkout.emailHelper}
                                </p>
                            </div>

                            <div className="border-t pt-4 mb-6" style={{ borderColor: '#374151' }}>
                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-white">{t.checkout.total}</span>
                                    <span className="text-xl font-bold" style={{ color: '#ff9000' }}>
                                        {selectedDenom ? formatCurrency(selectedDenom.price) : formatCurrency(0)}
                                    </span>
                                </div>
                            </div>

                            {/* Points to be earned */}
                            {selectedDenom && (
                                <div className="border-t pt-4 mb-6 border-dashed" style={{ borderColor: '#374151' }}>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium text-green-400">{t.checkout.pointsEarned}</span>
                                        <div className="flex items-center gap-1">
                                            <span className="text-sm">💎</span>
                                            <span className="text-sm font-bold text-green-400">
                                                +{Math.floor(selectedDenom.price * 0.1).toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="text-[10px] mt-1 text-right" style={{ color: '#64748b' }}>
                                        (10% {t.checkout.cashback})
                                    </p>
                                </div>
                            )}

                            <button
                                onClick={handleBuy}
                                disabled={loading || !selectedDenom || !gameId || !paymentMethod}
                                className="w-full py-4 rounded-lg font-bold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                style={{
                                    background: '#ff9000',
                                }}
                            >
                                {loading ? t.checkout.processing : t.checkout.buyNow}
                            </button>

                            <div className="mt-4 flex items-start gap-2">
                                <input type="checkbox" id="saveInfo" className="mt-1" />
                                <label htmlFor="saveInfo" className="text-xs" style={{ color: '#94a3b8' }}>
                                    {t.checkout.saveInfo}
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
