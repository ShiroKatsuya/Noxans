export const dynamic = 'force-dynamic'

import { prisma } from "../lib/prisma"
import HomeClient from "../components/HomeClient"

export default async function Home() {
  // Fetch popular games (limited to 7 for main display)
  const popularProducts = await prisma.product.findMany({
    where: { isPopular: true },
    take: 7,
    orderBy: { name: 'asc' },
  })



  // Fetch mobile games (strictly mobile)
  const mobileGames = await prisma.product.findMany({
    where: {
      categoryType: 'Games',
      gamePlatform: 'Mobile'
    },
    take: 6,
    orderBy: { isPopular: 'desc' },
  })

  // Fetch desktop/console games
  const desktopGames = await prisma.product.findMany({
    where: {
      categoryType: 'Games',
      gamePlatform: 'Desktop_Console'
    },
    take: 6,
    orderBy: { isPopular: 'desc' },
  })

  // Fetch cross platform games (Mobile & Desktop)
  const crossGames = await prisma.product.findMany({
    where: {
      categoryType: 'Games',
      gamePlatform: 'Cross_Platform'
    },
    take: 6,
    orderBy: { isPopular: 'desc' },
  })

  // Fetch voucher products
  const vouchers = await prisma.product.findMany({
    where: { categoryType: 'Voucher' },
    take: 6,
  })

  // Fetch streaming products (new section)
  const streamingProducts = await prisma.product.findMany({
    where: { categoryType: 'Streaming' },
    take: 6,
  })

  // Fetch pulsa products (new section)
  const pulsaProducts = await prisma.product.findMany({
    where: { categoryType: 'Pulsa' },
    take: 6,
  })

  // Fetch latest Promos

  // Fetch latest promos
  const latestPromos = await prisma.promo.findMany({
    where: { isActive: true },
    take: 20,
    orderBy: { createdAt: 'desc' },
  })

  return (
    <HomeClient
      popularProducts={popularProducts}
      mobileGames={mobileGames}
      desktopGames={desktopGames}
      crossGames={crossGames}
      vouchers={vouchers}
      streamingProducts={streamingProducts}
      pulsaProducts={pulsaProducts}
      latestPromos={latestPromos}
    />
  )
}
