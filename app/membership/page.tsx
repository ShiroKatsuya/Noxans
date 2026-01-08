import { prisma } from "../../lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "../../lib/auth"
import MembershipClient from '../../components/MembershipClient'

export const dynamic = 'force-dynamic'

export default async function MembershipPage() {
    const session = await getServerSession(authOptions)

    // Fetch membership tiers from database
    const tiers = await prisma.membershipTier.findMany({
        orderBy: { sortOrder: 'asc' },
    })

    // Get user data if logged in
    let userPoints = 0
    let userTier = 'Casual'
    let userEmail = null

    if (session?.user?.email) {
        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
        })
        if (user) {
            userPoints = user.rewardPoints
            userTier = user.memberTier
            userEmail = user.email
        }
    }

    return (
        <MembershipClient
            tiers={tiers.map(t => ({
                ...t,
                maxPoints: t.maxPoints ?? null
            }))}
            userPoints={userPoints}
            userTier={userTier}
            userEmail={userEmail}
        />
    )
}
