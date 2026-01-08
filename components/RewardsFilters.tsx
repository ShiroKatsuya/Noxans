'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useTransition } from 'react'

interface RewardsFiltersProps {
    categories: string[]
    categoryMapping: Record<string, string>
    currentCategory: string
}

export default function RewardsFilters({ categories, categoryMapping, currentCategory }: RewardsFiltersProps) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [isPending, startTransition] = useTransition()

    const handleCategoryChange = (category: string) => {
        const params = new URLSearchParams(searchParams.toString())
        if (category === 'All') {
            params.delete('category')
        } else {
            params.set('category', category)
        }
        startTransition(() => {
            router.push(`/rewards?${params.toString()}`)
        })
    }

    return (
        <div className="flex flex-wrap items-center gap-2 mb-8">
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
    )
}
