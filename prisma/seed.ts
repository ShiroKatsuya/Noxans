import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const products = [
        {
            slug: 'mobile-legends',
            name: 'Mobile Legends',
            developer: 'Moonton',
            category: 'Games',
            image: 'https://cdn1.codashop.com/S/content/mobile/images/product-tiles/mobile-legends_vn.jpg', // Placeholder or external
            denominations: JSON.stringify([
                { amount: "5 Diamonds", price: 1500, code: "MLBB_5" },
                { amount: "10 Diamonds", price: 3000, code: "MLBB_10" },
                { amount: "50 Diamonds", price: 15000, code: "MLBB_50" },
                { amount: "100 Diamonds", price: 30000, code: "MLBB_100" },
            ])
        },
        {
            slug: 'free-fire',
            name: 'Free Fire',
            developer: 'Garena',
            category: 'Games',
            image: 'https://cdn1.codashop.com/S/content/common/images/mno/freefire_640x640.jpg',
            denominations: JSON.stringify([
                { amount: "5 Diamonds", price: 1000, code: "FF_5" },
                { amount: "70 Diamonds", price: 10000, code: "FF_70" },
                { amount: "140 Diamonds", price: 20000, code: "FF_140" },
            ])
        },
        {
            slug: 'pubg-mobile',
            name: 'PUBG Mobile',
            developer: 'Tencent',
            category: 'Games',
            image: 'https://cdn1.codashop.com/S/content/mobile/images/product-tiles/pubgm_vn.jpg',
            denominations: JSON.stringify([
                { amount: "60 UC", price: 14000, code: "PUBG_60" },
                { amount: "300 UC", price: 70000, code: "PUBG_300" },
            ])
        }
    ]

    for (const p of products) {
        await prisma.product.upsert({
            where: { slug: p.slug },
            update: {},
            create: p,
        })
    }
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
