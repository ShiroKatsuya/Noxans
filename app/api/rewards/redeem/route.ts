import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../../lib/auth'
import { prisma } from '../../../../lib/prisma'

export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions)

        if (!session?.user?.email) {
            return NextResponse.json(
                { error: 'Anda harus login untuk menukar reward' },
                { status: 401 }
            )
        }

        const { rewardId } = await request.json()

        if (!rewardId) {
            return NextResponse.json(
                { error: 'Reward ID diperlukan' },
                { status: 400 }
            )
        }

        // Get the reward
        const reward = await prisma.reward.findUnique({
            where: { id: rewardId }
        })

        if (!reward) {
            return NextResponse.json(
                { error: 'Reward tidak ditemukan' },
                { status: 404 }
            )
        }

        if (!reward.isActive) {
            return NextResponse.json(
                { error: 'Reward ini sudah tidak tersedia' },
                { status: 400 }
            )
        }

        if (reward.stock <= 0) {
            return NextResponse.json(
                { error: 'Stok reward habis' },
                { status: 400 }
            )
        }

        // Get the user
        const user = await prisma.user.findUnique({
            where: { email: session.user.email }
        })

        if (!user) {
            return NextResponse.json(
                { error: 'User tidak ditemukan' },
                { status: 404 }
            )
        }

        // Check if user has enough points
        if (user.rewardPoints < reward.points) {
            return NextResponse.json(
                {
                    error: 'Poin tidak cukup',
                    required: reward.points,
                    current: user.rewardPoints
                },
                { status: 400 }
            )
        }

        // Deduct points and reduce stock in a transaction
        const [updatedUser, updatedReward] = await prisma.$transaction([
            prisma.user.update({
                where: { id: user.id },
                data: { rewardPoints: user.rewardPoints - reward.points }
            }),
            prisma.reward.update({
                where: { id: reward.id },
                data: { stock: reward.stock - 1 }
            })
        ])

        return NextResponse.json({
            success: true,
            message: `Berhasil menukar ${reward.name}!`,
            reward: {
                name: reward.name,
                category: reward.category,
                creditAmount: reward.creditAmount
            },
            remainingPoints: updatedUser.rewardPoints
        })

    } catch (error) {
        console.error('Redeem error:', error)
        return NextResponse.json(
            { error: 'Terjadi kesalahan saat menukar reward' },
            { status: 500 }
        )
    }
}
