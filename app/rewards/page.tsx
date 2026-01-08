import { prisma } from "../../lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "../../lib/auth"
import RewardsClient from '../../components/RewardsClient'

export const dynamic = 'force-dynamic'

export default async function RewardsPage({
    searchParams
}: {
    searchParams: Promise<{ category?: string }>
}) {
    const params = await searchParams
    const category = params.category
    const session = await getServerSession(authOptions)

    // Fetch rewards from database
    const where: { isActive: boolean; category?: string } = { isActive: true }
    if (category && category !== 'All') {
        const categoryMapping: Record<string, string> = {
            'UC Vouchers': 'credits',
            'Apparel': 'apparel',
            'Voucher': 'voucher',
            'Gear & Accessories': 'gear',
        }
        if (categoryMapping[category]) {
            where.category = categoryMapping[category]
        }
    }

    const rewards = await prisma.reward.findMany({
        where,
        orderBy: { points: 'asc' },
    })

    // Get user points if logged in
    let userPoints = 0
    if (session?.user?.email) {
        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
        })
        if (user) {
            userPoints = user.rewardPoints
        }
    }

    const categories = ['All', 'UC Vouchers', 'Apparel', 'Voucher', 'Gear & Accessories']
    const categoryMapping: Record<string, string> = {
        'All': '',
        'UC Vouchers': 'credits',
        'Apparel': 'apparel',
        'Voucher': 'voucher',
        'Gear & Accessories': 'gear',
    }

    return (
        <RewardsClient
            rewards={rewards.map(r => ({
                ...r,
                price: r.price ?? null,
                discount: r.discount ?? null,
                creditAmount: r.creditAmount ?? null,
                description: r.description ?? null,
                image: r.image ?? null,
            }))}
            initialUserPoints={userPoints}
            categories={categories}
            categoryMapping={categoryMapping}
            currentCategory={category || 'All'}
        />
    )
}
