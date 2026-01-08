'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useTransition } from 'react'

interface PromoFiltersProps {
    categories: string[]
    currentCategory: string
    currentSearch: string
}

export default function PromoFilters({ categories, currentCategory, currentSearch }: PromoFiltersProps) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [isPending, startTransition] = useTransition()
    const [search, setSearch] = useState(currentSearch)

    const handleCategoryChange = (category: string) => {
        const params = new URLSearchParams(searchParams.toString())
        if (category === 'SEMUA') {
            params.delete('category')
        } else {
            params.set('category', category)
        }
        startTransition(() => {
            router.push(`/promo?${params.toString()}`)
        })
    }

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        const params = new URLSearchParams(searchParams.toString())
        if (search) {
            params.set('search', search)
        } else {
            params.delete('search')
        }
        startTransition(() => {
            router.push(`/promo?${params.toString()}`)
        })
    }

    const clearSearch = () => {
        setSearch('')
        const params = new URLSearchParams(searchParams.toString())
        params.delete('search')
        startTransition(() => {
            router.push(`/promo?${params.toString()}`)
        })
    }

    return (
        <div className="flex flex-wrap items-center gap-4 mb-8">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex items-center gap-2">
                <span className="text-sm" style={{ color: '#94a3b8' }}>Filter Berdasarkan</span>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: '#1c2836' }}>
                    <svg className="w-4 h-4" fill="none" stroke="#94a3b8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Video Pilihan Kami"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="bg-transparent outline-none text-sm text-white placeholder-gray-500 w-40"
                    />
                    {search && (
                        <button type="button" onClick={clearSearch} className="text-gray-500 hover:text-white">×</button>
                    )}
                </div>
            </form>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 ml-auto">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => handleCategoryChange(cat)}
                        disabled={isPending}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition ${isPending ? 'opacity-50' : ''
                            } ${cat === currentCategory ? '' : 'hover:bg-white/10'}`}
                        style={cat === currentCategory
                            ? { background: '#ff9000', color: 'white' }
                            : { color: '#94a3b8' }
                        }
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
    )
}
