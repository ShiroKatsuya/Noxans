import { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import { prisma } from "./prisma"

export const authOptions: NextAuthOptions = {
    adapter: PrismaAdapter(prisma),
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
    ],
    session: {
        strategy: "jwt",
    },
    callbacks: {
        jwt: async ({ token, user, trigger, session }) => {
            if (user) {
                token.id = user.id
            }
            // Update points if trigger is update
            if (trigger === "update" && session?.rewardPoints) {
                token.rewardPoints = session.rewardPoints
            }

            // Always try to fetch fresh points from DB to ensure sync
            if (token.sub) {
                try {
                    const freshUser = await prisma.user.findUnique({
                        where: { id: token.sub },
                        select: { rewardPoints: true }
                    })
                    if (freshUser) {
                        token.rewardPoints = freshUser.rewardPoints
                    }
                } catch (error) {
                    console.error("Error fetching fresh points:", error)
                }
            }
            return token
        },
        session: async ({ session, token }) => {
            if (session?.user) {
                // @ts-ignore
                session.user.id = token.sub
                // @ts-ignore
                session.user.rewardPoints = token.rewardPoints
            }
            return session
        },
    },
}
