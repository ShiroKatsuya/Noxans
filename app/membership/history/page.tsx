import { prisma } from "../../../lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "../../../lib/auth"
import { redirect } from 'next/navigation'
import HistoryClient from "../../../components/HistoryClient"

export const dynamic = 'force-dynamic'

export default async function PointHistoryPage() {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
        redirect('/login')
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
    })

    // Get user's orders as point earning history
    const orders = await prisma.order.findMany({
        where: { userEmail: session.user.email },
        orderBy: { createdAt: 'desc' },
        take: 20,
    })

    // Calculate points earned per order (1% of price as points)
    const history = orders.map(order => ({
        id: order.id,
        date: order.createdAt,
        description: `Top up ${order.productName} - ${order.nominal}`,
        points: Math.floor(order.price * 0.01),
        type: 'earned' as const,
    }))

    const userPoints = user?.rewardPoints || 0
    const memberTier = user?.memberTier || 'Casual'

    return (
        <HistoryClient
            userPoints={userPoints}
            memberTier={memberTier}
            history={history}
        />
    )
}
