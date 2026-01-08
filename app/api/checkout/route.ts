import { NextResponse } from 'next/server'
import { getServerSession } from "next-auth"
import { authOptions } from "../../../lib/auth"
import { prisma } from "../../../lib/prisma"
import nodemailer from 'nodemailer'

export async function POST(request: Request) {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await request.json()
    const { gameId, userName, productName, nominal, price, paymentMethod, userEmail } = body

    // 2. Calculate Points (10% of transaction)
    const pointsEarned = Math.floor(Number(price) * 0.1)

    // 1. Transaction: Save Order + Update User Points
    const order = await prisma.$transaction(async (tx) => {
        // Create order
        const newOrder = await tx.order.create({
            data: {
                gameId,
                userName,
                productName,
                nominal: String(nominal),
                price: Number(price),
                paymentMethod,
                userEmail: userEmail || session.user?.email || "unknown",
                status: "completed",
                userId: session.user?.email ? (await tx.user.findUnique({ where: { email: session.user.email } }))?.id : undefined
            }
        })

        // If user is authenticated, add points
        if (session.user?.email) {
            await tx.user.update({
                where: { email: session.user.email },
                data: {
                    rewardPoints: { increment: pointsEarned },
                    pointHistory: {
                        create: {
                            amount: pointsEarned,
                            type: 'EARN',
                            description: `Top Up ${productName} - ${nominal}`
                        }
                    }
                }
            })
        }

        return newOrder
    })

    // 2. Send Email
    const transporter = nodemailer.createTransport({
        host: process.env.MAIL_HOST,
        port: Number(process.env.MAIL_PORT),
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS
        }
    })

    const mailOptions = {
        from: '"TopUp Game" <no-reply@topupgame.com>',
        to: 'riskisuleman76@gmail.com',
        subject: `Order Confirmation #${order.id}`,
        text: `
      Order ID: ${order.id}
      Game ID: ${gameId}
      Product: ${productName}
      Nominal: ${nominal}
      Price: ${price}
      Email: ${userEmail}
      Date: ${new Date().toISOString()}
      Status: Completed
    `,
        html: `
      <h1>Order Confirmation #${order.id}</h1>
      <p><strong>Order ID:</strong> ${order.id}</p>
      <p><strong>Game ID:</strong> ${gameId}</p>
      <p><strong>Product:</strong> ${productName}</p>
      <p><strong>Nominal:</strong> ${nominal}</p>
      <p><strong>Price:</strong> Rp ${price.toLocaleString()}</p>
      <p><strong>User Email:</strong> ${userEmail}</p>
      <p><strong>Status:</strong> Completed</p>
    `
    }

    try {
        await transporter.sendMail(mailOptions)
        console.log("Email sent to riskisuleman76@gmail.com")
    } catch (e) {
        console.error("Email failed", e)
    }

    return NextResponse.json({ success: true, orderId: order.id })
}
