import { NextResponse } from 'next/server'
import { getServerSession } from "next-auth"
import { authOptions } from "../../../lib/auth"
import { prisma } from "../../../lib/prisma"

export async function POST(request: Request) {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.email) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { rewardId } = body

    if (!rewardId) {
        return NextResponse.json({ error: 'Reward ID is required' }, { status: 400 })
    }

    try {
        const result = await prisma.$transaction(async (tx) => {
            // 1. Get Reward details
            const reward = await tx.reward.findUnique({
                where: { id: rewardId }
            })

            if (!reward) {
                throw new Error("Reward not found")
            }

            // 2. Get User details
            const user = await tx.user.findUnique({
                where: { email: session.user.email! }
            })

            if (!user) {
                throw new Error("User not found")
            }

            // 3. Check Points
            if (user.rewardPoints < reward.points) {
                throw new Error("Poin tidak mencukupi")
            }

            // 4. Update User Points
            await tx.user.update({
                where: { id: user.id },
                data: {
                    rewardPoints: { decrement: reward.points },
                    pointHistory: {
                        create: {
                            amount: reward.points,
                            type: 'REDEEM',
                            description: `Redeemed ${reward.name}`
                        }
                    }
                }
            })

            // 5. Create Claim Record (Optional, if you have a UserReward model, otherwise just track in history)
            // For now, we assume tracking in pointHistory is enough or we could add a Redemption model later.

            return { success: true, remainingPoints: user.rewardPoints - reward.points }
        })

        return NextResponse.json(result)

    } catch (e: any) {
        return NextResponse.json({ error: e.message || "Redemption failed" }, { status: 400 })
    }
}
