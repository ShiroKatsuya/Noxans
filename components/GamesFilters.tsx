'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useTransition } from 'react'

interface GamesFiltersProps {
    categories: string[]
    currentCategory: string
    currentSearch: string
    currentSort: string
}

export default function GamesFilters({ categories, currentCategory, currentSearch, currentSort }: GamesFiltersProps) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [isPending, startTransition] = useTransition()
    const [search, setSearch] = useState(currentSearch)

    const handleCategoryChange = (category: string) => {
        const params = new URLSearchParams(searchParams.toString())
        if (category === 'Semua Produk') {
            params.delete('category')
        } else {
            params.set('category', category)
        }
        startTransition(() => {
            router.push(`/games?${params.toString()}`)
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
            router.push(`/games?${params.toString()}`)
        })
    }

    const handleSortChange = (sort: string) => {
        const params = new URLSearchParams(searchParams.toString())
        if (sort === 'asc') {
            params.delete('sort')
        } else {
            params.set('sort', sort)
        }
        startTransition(() => {
            router.push(`/games?${params.toString()}`)
        })
    }

    const clearSearch = () => {
        setSearch('')
        const params = new URLSearchParams(searchParams.toString())
        params.delete('search')
        startTransition(() => {
            router.push(`/games?${params.toString()}`)
        })
    }

    return (
        <>
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => handleCategoryChange(cat)}
                        disabled={isPending}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition ${isPending ? 'opacity-50' : ''
                            } ${cat === currentCategory ? '' : 'border hover:bg-white/10'}`}
                        style={cat === currentCategory
                            ? { background: '#ff9000', color: 'white' }
                            : { color: '#94a3b8', borderColor: '#374151' }
                        }
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Filter & Sort Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                {/* Search */}
                <form onSubmit={handleSearch} className="flex items-center gap-2">
                    <span className="text-sm" style={{ color: '#94a3b8' }}>Filter Berdasarkan</span>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: '#1c2836' }}>
                        <svg className="w-4 h-4" fill="none" stroke="#94a3b8" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Cari di UniPin"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="bg-transparent outline-none text-sm text-white placeholder-gray-500 w-40"
                        />
                        {search && (
                            <button type="button" onClick={clearSearch} className="text-gray-500 hover:text-white">×</button>
                        )}
                    </div>
                </form>

                {/* Sort */}
                <div className="flex items-center gap-2">
                    <span className="text-sm" style={{ color: '#94a3b8' }}>Urutan Berdasarkan</span>
                    <select
                        value={currentSort}
                        onChange={(e) => handleSortChange(e.target.value)}
                        disabled={isPending}
                        className="px-4 py-2 rounded-lg text-sm outline-none cursor-pointer"
                        style={{ background: '#1c2836', color: 'white' }}
                    >
                        <option value="asc">Urutan Abjad (A-sampai Z)</option>
                        <option value="popular">Terpopuler</option>
                        <option value="newest">Terbaru</option>
                    </select>
                </div>
            </div>
        </>
    )
}
