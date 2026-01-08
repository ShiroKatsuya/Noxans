import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Seeding database...')

    // Seed Categories
    const categories = [
        { slug: 'mobile-games', name: 'Mobile Games', icon: '📱' },
        { slug: 'pc-games', name: 'PC Games', icon: '💻' },
        { slug: 'console-games', name: 'Console Games', icon: '🎮' },
        { slug: 'voucher', name: 'Voucher', icon: '🎫' },
        { slug: 'streaming', name: 'Streaming', icon: '📺' },
    ]

    for (const cat of categories) {
        await prisma.category.upsert({
            where: { slug: cat.slug },
            update: {},
            create: cat,
        })
    }
    console.log('✅ Categories seeded')

    // Seed Products (25+ games like Noxans)
    const products = [
        // Mobile Legends
        {
            slug: 'mobile-legends',
            name: 'Mobile Legends: Bang Bang',
            developer: 'Moonton',
            categoryType: 'Games',
            image: '/images/games/mobile-legends.png',
            description: 'Top up Mobile Legends Diamond dengan harga termurah dan proses tercepat di Noxans!',
            isPopular: true,
            isFeatured: true,
            userInputType: 'game_id_zone_id',
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                // Diamonds
                { amount: "5 Diamonds + 0 Bonus", price: 1435, code: "MLBB_5", category: "Diamonds" },
                { amount: "11 Diamonds + 1 Bonus", price: 3225, code: "MLBB_12", category: "Diamonds" },
                { amount: "17 Diamonds + 2 Bonus", price: 5225, code: "MLBB_19", category: "Diamonds" },
                { amount: "25 Diamonds + 3 Bonus", price: 7400, code: "MLBB_28", category: "Diamonds" },
                { amount: "50 Diamonds + 6 Bonus", price: 15200, code: "MLBB_56", category: "Diamonds" },
                { amount: "100 Diamonds + 6 Bonus", price: 30300, code: "MLBB_106", category: "Diamonds" },
                { amount: "250 Diamonds + 25 Bonus", price: 75000, code: "MLBB_275", category: "Diamonds" },
                { amount: "500 Diamonds + 65 Bonus", price: 149000, code: "MLBB_565", category: "Diamonds" },
                // Membership
                { amount: "Weekly Diamond Pass", price: 29000, code: "MLBB_WDP", category: "Membership" },
                { amount: "Twilight Pass", price: 149000, code: "MLBB_TP", category: "Membership" },
            ])
        },
        // Free Fire
        {
            slug: 'free-fire',
            name: 'Free Fire',
            developer: 'Garena',
            categoryType: 'Games',
            image: '/images/games/free-fire.jpg',
            description: 'Top up Free Fire Diamond dengan mudah dan cepat hanya di Noxans!',
            isPopular: true,
            isFeatured: true,
            userInputType: 'game_id',
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "5 Diamonds", price: 1000, code: "FF_5", category: "Diamonds" },
                { amount: "12 Diamonds", price: 2200, code: "FF_12", category: "Diamonds" },
                { amount: "50 Diamonds", price: 8000, code: "FF_50", category: "Diamonds" },
                { amount: "70 Diamonds", price: 10000, code: "FF_70", category: "Diamonds" },
                { amount: "140 Diamonds", price: 20000, code: "FF_140", category: "Diamonds" },
                { amount: "355 Diamonds", price: 50000, code: "FF_355", category: "Diamonds" },
                { amount: "720 Diamonds", price: 100000, code: "FF_720", category: "Diamonds" },
                // Membership
                { amount: "Member Mingguan", price: 30000, code: "FF_WEEKLY", category: "Membership" },
                { amount: "Member Bulanan", price: 80000, code: "FF_MONTHLY", category: "Membership" },
            ])
        },
        // PUBG Mobile
        {
            slug: 'pubg-mobile',
            name: 'PUBG Mobile',
            developer: 'Tencent',
            categoryType: 'Games',
            image: '/images/games/pubg.jpg',
            description: 'Top up UC PUBG Mobile dengan harga terbaik!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'game_id',
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "60 UC", price: 14000, code: "PUBG_60" },
                { amount: "300 UC", price: 70000, code: "PUBG_300" },
                { amount: "600 UC", price: 140000, code: "PUBG_600" },
                { amount: "1500 UC", price: 350000, code: "PUBG_1500" },
            ])
        },
        // PUBG: BATTLEGROUNDS (PC)
        {
            slug: 'pubg-pc',
            name: 'PUBG: BATTLEGROUNDS',
            developer: 'KRAFTON',
            categoryType: 'Games',
            image: '/images/games/pubg-pc.png',
            description: 'Top up G-Coin PUBG PC dengan harga terbaik!',
            isPopular: true,
            isFeatured: true,
            userInputType: 'game_id',
            gamePlatform: 'Desktop_Console',
            denominations: JSON.stringify([
                { amount: "100 G-Coin", price: 15000, code: "PUBGPC_100" },
                { amount: "500 G-Coin", price: 75000, code: "PUBGPC_500" },
                { amount: "1000 G-Coin", price: 150000, code: "PUBGPC_1000" },
            ])
        },
        // Delta Force: Hawk Ops
        {
            slug: 'delta-force-hawk-ops',
            name: 'Delta Force: Hawk Ops',
            developer: 'TiMi Studio Group',
            categoryType: 'Games',
            image: '/images/games/deltaforcehawk.jpg',
            description: 'Top up Delta Force Hawk Ops credits!',
            isPopular: true,
            isFeatured: true,
            userInputType: 'game_id',
            gamePlatform: 'Desktop_Console',
            denominations: JSON.stringify([
                { amount: "60 Credits", price: 16000, code: "DFHO_60" },
                { amount: "300 Credits", price: 79000, code: "DFHO_300" },
                { amount: "980 Credits", price: 249000, code: "DFHO_980" },
            ])
        },
        // Genshin Impact
        {
            slug: 'genshin-impact',
            name: 'Genshin Impact',
            developer: 'miHoYo',
            categoryType: 'Games',
            image: '/images/games/genshin-impact.jpg',
            description: 'Top up Genesis Crystal, Blessing, dan Chronal Nexus resmi dan termurah!',
            isPopular: true,
            isFeatured: true,
            userInputType: 'game_id_zone_id',
            gamePlatform: 'Cross_Platform',
            denominations: JSON.stringify([
                // Genesis Crystal
                { amount: "60 Genesis Crystal", price: 16000, code: "GI_60", category: "Genesis Crystal" },
                { amount: "300 Genesis Crystal", price: 79000, code: "GI_300", category: "Genesis Crystal" },
                { amount: "980 Genesis Crystal", price: 249000, code: "GI_980", category: "Genesis Crystal" },
                { amount: "1980 Genesis Crystal", price: 479000, code: "GI_1980", category: "Genesis Crystal" },
                { amount: "3280 Genesis Crystal", price: 799000, code: "GI_3280", category: "Genesis Crystal" },
                { amount: "6480 Genesis Crystal", price: 1599000, code: "GI_6480", category: "Genesis Crystal" },
                // Blessing
                { amount: "Blessing of the Welkin Moon", price: 79000, code: "GI_WELKIN", category: "Blessing" },
                // Bundles
                { amount: "Gnostic Hymn", price: 159000, code: "GI_HYMN", category: "Bundles" },
                { amount: "Gnostic Chorus", price: 329000, code: "GI_CHORUS", category: "Bundles" },
                // Chronal Nexus
                { amount: "60 Chronal Nexus", price: 16000, code: "GI_CN_60", category: "Chronal Nexus" },
                { amount: "300 Chronal Nexus", price: 79000, code: "GI_CN_300", category: "Chronal Nexus" },
                { amount: "980 Chronal Nexus", price: 249000, code: "GI_CN_980", category: "Chronal Nexus" },
            ])
        },
        // Honkai: Star Rail
        {
            slug: 'honkai-star-rail',
            name: 'Honkai: Star Rail',
            developer: 'miHoYo',
            categoryType: 'Games',
            image: '/images/games/honkai-star-rail1.png',
            description: 'Top up Oneiric Shard Honkai: Star Rail dengan harga terbaik!',
            isPopular: true,
            isFeatured: true,
            gamePlatform: 'Cross_Platform',
            denominations: JSON.stringify([
                { amount: "60 Oneiric Shard", price: 16000, code: "HSR_60" },
                { amount: "300 Oneiric Shard", price: 79000, code: "HSR_300" },
                { amount: "980 Oneiric Shard", price: 249000, code: "HSR_980" },
            ])
        },
        // Honor of Kings
        {
            slug: 'honor-of-kings',
            name: 'Honor of Kings',
            developer: 'Level Infinite',
            categoryType: 'Games',
            image: '/images/games/honoroffking.jpg',
            description: 'Top up Tokens Honor of Kings dengan harga termurah!',
            isPopular: true,
            isFeatured: true,
            userInputType: 'game_id',
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "16 Tokens", price: 3500, code: "HOK_16" },
                { amount: "80 Tokens", price: 16000, code: "HOK_80" },
                { amount: "240 Tokens", price: 48000, code: "HOK_240" },
                { amount: "1200 Tokens", price: 240000, code: "HOK_1200" },
            ])
        },
        // EA Sports FC Mobile
        {
            slug: 'fc-mobile',
            name: 'EA Sports FC Mobile',
            developer: 'Electronic Arts',
            categoryType: 'Games',
            image: '/images/games/EASPORTMOBILE.png',
            description: 'Top up FC Points & Silver dengan mudah!',
            isPopular: true,
            isFeatured: true,
            userInputType: 'game_id',
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "40 FC Points", price: 7500, code: "FCM_40" },
                { amount: "100 FC Points", price: 16000, code: "FCM_100" },
                { amount: "520 FC Points", price: 79000, code: "FCM_520" },
                { amount: "1070 FC Points", price: 159000, code: "FCM_1070" },
            ])
        },
        // Solo Leveling: Arise
        {
            slug: 'solo-leveling-arise',
            name: 'Solo Leveling: Arise',
            developer: 'Netmarble',
            categoryType: 'Games',
            image: '/images/games/solo-leveling.png',
            description: 'Top up Diamonds & Essence Stones Solo Leveling: Arise!',
            isPopular: true,
            isFeatured: true,
            userInputType: 'game_id',
            gamePlatform: 'Cross_Platform',
            denominations: JSON.stringify([
                { amount: "320 Diamonds", price: 70000, code: "SLA_320" },
                { amount: "650 Diamonds", price: 140000, code: "SLA_650" },
                { amount: "1350 Diamonds", price: 280000, code: "SLA_1350" },
            ])
        },
        // Goddess of Victory: NIKKE
        {
            slug: 'nikke',
            name: 'Goddess of Victory: NIKKE',
            developer: 'Level Infinite',
            categoryType: 'Games',
            image: '/images/games/godnesnikke.png',
            description: 'Top up Gems NIKKE resmi dan legal!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'game_id_server',
            gamePlatform: 'Cross_Platform',
            denominations: JSON.stringify([
                { amount: "320 Gems", price: 79000, code: "NIKKE_320" },
                { amount: "1500 Gems", price: 350000, code: "NIKKE_1500" },
                { amount: "3000 Gems", price: 700000, code: "NIKKE_3000" },
            ])
        },
        // Growtopia
        {
            slug: 'growtopia',
            name: 'Growtopia',
            developer: 'Ubisoft',
            categoryType: 'Games',
            image: '/images/games/growtopia1.jpg',
            description: 'Top up Gems Growtopia dengan aman!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'game_id',
            gamePlatform: 'Cross_Platform',
            denominations: JSON.stringify([
                { amount: "400 Gems", price: 15000, code: "GT_400" },
                { amount: "1000 Gems", price: 35000, code: "GT_1000" },
                { amount: "2500 Gems", price: 75000, code: "GT_2500" },
            ])
        },
        // Valorant
        {
            slug: 'valorant',
            name: 'Valorant',
            developer: 'Riot Games',
            categoryType: 'Games',
            image: '/images/games/valorant.png',
            description: 'Top up Valorant Points resmi dengan harga terbaik!',
            isPopular: true,
            isFeatured: false,
            gamePlatform: 'Desktop_Console',
            denominations: JSON.stringify([
                { amount: "125 VP", price: 15000, code: "VAL_125" },
                { amount: "420 VP", price: 50000, code: "VAL_420" },
                { amount: "700 VP", price: 80000, code: "VAL_700" },
                { amount: "1375 VP", price: 150000, code: "VAL_1375" },
            ])
        },
        // League of Legends: Wild Rift
        {
            slug: 'wild-rift',
            name: 'League of Legends: Wild Rift',
            developer: 'Riot Games',
            categoryType: 'Games',
            image: '/images/games/lol.png',
            description: 'Top up Wild Cores Wild Rift dengan mudah!',
            isPopular: true,
            isFeatured: false,
            gamePlatform: 'Desktop_Console',
            denominations: JSON.stringify([
                { amount: "425 Wild Cores", price: 69000, code: "WR_425" },
                { amount: "1000 Wild Cores", price: 159000, code: "WR_1000" },
                { amount: "2000 Wild Cores", price: 309000, code: "WR_2000" },
            ])
        },
        // Arena of Valor
        {
            slug: 'arena-of-valor',
            name: 'Arena of Valor',
            developer: 'Tencent',
            categoryType: 'Games',
            image: '/images/games/arena-of-valor.png',
            description: 'Top up Voucher Arena of Valor dengan harga termurah!',
            isPopular: true,
            isFeatured: false,
            gamePlatform: 'Desktop_Console',
            denominations: JSON.stringify([
                { amount: "30 Voucher", price: 8000, code: "AOV_30" },
                { amount: "60 Voucher", price: 16000, code: "AOV_60" },
                { amount: "300 Voucher", price: 75000, code: "AOV_300" },
            ])
        },
        // Call of Duty Mobile
        {
            slug: 'call-of-duty-mobile',
            name: 'Call of Duty: Mobile',
            developer: 'Activision',
            categoryType: 'Games',
            image: '/images/games/call-of-duty-mobile.png',
            description: 'Top up CP Call of Duty Mobile dengan cepat!',
            isPopular: true,
            isFeatured: false,
            gamePlatform: 'Desktop_Console',
            denominations: JSON.stringify([
                { amount: "80 CP", price: 16000, code: "CODM_80" },
                { amount: "400 CP", price: 79000, code: "CODM_400" },
                { amount: "800 CP", price: 159000, code: "CODM_800" },
            ])
        },
        // Roblox
        {
            slug: 'roblox',
            name: 'Roblox',
            developer: 'Roblox Corporation',
            categoryType: 'Games',
            image: '/images/games/roblok21.png',
            description: 'Top up Robux Roblox dengan harga terbaik!',
            isPopular: true,
            isFeatured: true,
            gamePlatform: 'Cross_Platform',
            denominations: JSON.stringify([
                { amount: "80 Robux", price: 15000, code: "RBLX_80" },
                { amount: "200 Robux", price: 35000, code: "RBLX_200" },
                { amount: "400 Robux", price: 70000, code: "RBLX_400" },
                { amount: "800 Robux", price: 140000, code: "RBLX_800" },
            ])
        },
        // Fortnite (Global)
        {
            slug: 'fortnite',
            name: 'Fortnite (Global)',
            developer: 'Epic Games',
            categoryType: 'Games',
            image: '/images/games/fornite.png',
            description: 'Top up V-Bucks Fortnite Global Account!',
            isPopular: true,
            isFeatured: true,
            userInputType: 'email',
            gamePlatform: 'Cross_Platform',
            denominations: JSON.stringify([
                { amount: "1000 V-Bucks", price: 150000, code: "FN_1000" },
                { amount: "2800 V-Bucks", price: 380000, code: "FN_2800" },
                { amount: "5000 V-Bucks", price: 600000, code: "FN_5000" },
                { amount: "13500 V-Bucks", price: 1200000, code: "FN_13500" },
            ])
        },
        // Minecraft (Global)
        {
            slug: 'minecraft',
            name: 'Minecraft (Global)',
            developer: 'Mojang',
            categoryType: 'Games',
            image: '/images/games/minecraft.png',
            description: 'Top up Minecoins for Minecraft Marketplace!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'email',
            gamePlatform: 'Cross_Platform',
            denominations: JSON.stringify([
                { amount: "330 Minecoins", price: 50000, code: "MC_330" },
                { amount: "1720 Minecoins", price: 150000, code: "MC_1720" },
                { amount: "3500 Minecoins", price: 300000, code: "MC_3500" },
            ])
        },
        // Brawl Stars
        {
            slug: 'brawl-stars',
            name: 'Brawl Stars',
            developer: 'Supercell',
            categoryType: 'Games',
            image: '/images/games/brawlstars1.png',
            description: 'Top up Gems Brawl Stars dengan harga terbaik!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'game_id',
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "30 Gems", price: 29000, code: "BS_30" },
                { amount: "80 Gems", price: 79000, code: "BS_80" },
                { amount: "170 Gems", price: 149000, code: "BS_170" },
                { amount: "360 Gems", price: 299000, code: "BS_360" },
            ])
        },
        // Pokemon GO
        {
            slug: 'pokemon-go',
            name: 'Pokémon GO',
            developer: 'Niantic',
            categoryType: 'Games',
            image: '/images/games/pokemon-go.png',
            description: 'Top up PokéCoins untuk item in-game!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'email',
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "100 PokéCoins", price: 9000, code: "PGO_100" },
                { amount: "550 PokéCoins", price: 79000, code: "PGO_550" },
                { amount: "1200 PokéCoins", price: 159000, code: "PGO_1200" },
                { amount: "2500 PokéCoins", price: 329000, code: "PGO_2500" },
            ])
        },
        // Clash of Clans
        {
            slug: 'clash-of-clans',
            name: 'Clash of Clans',
            developer: 'Supercell',
            categoryType: 'Games',
            image: '/images/games/clash-of-clans.png',
            description: 'Top up Gems Clash of Clans resmi!',
            isPopular: false,
            isFeatured: false,
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "80 Gems", price: 15000, code: "COC_80" },
                { amount: "500 Gems", price: 75000, code: "COC_500" },
                { amount: "1200 Gems", price: 159000, code: "COC_1200" },
            ])
        },
        // Clash Royale
        {
            slug: 'clash-royale',
            name: 'Clash Royale',
            developer: 'Supercell',
            categoryType: 'Games',
            image: '/images/games/clash-royale.png',
            description: 'Top up Gems Clash Royale dengan harga terbaik!',
            isPopular: false,
            isFeatured: false,
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "80 Gems", price: 15000, code: "CR_80" },
                { amount: "500 Gems", price: 75000, code: "CR_500" },
            ])
        },
        // Point Blank
        {
            slug: 'point-blank',
            name: 'Point Blank',
            developer: 'Zepetto',
            categoryType: 'Games',
            image: '/images/games/generic-game.png',
            description: 'Top up PB Cash Point Blank Indonesia!',
            isPopular: false,
            isFeatured: false,
            gamePlatform: 'Desktop_Console',
            denominations: JSON.stringify([
                { amount: "1200 PB Cash", price: 12000, code: "PB_1200" },
                { amount: "6000 PB Cash", price: 60000, code: "PB_6000" },
                { amount: "12000 PB Cash", price: 120000, code: "PB_12000" },
            ])
        },
        // Steam Wallet
        {
            slug: 'steam-wallet',
            name: 'Steam Wallet',
            developer: 'Valve',
            categoryType: 'Voucher',
            image: '/images/vouchers/steam-wallet1.png',
            description: 'Top up Steam Wallet Code dengan mudah!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "IDR 12.000", price: 14000, code: "STEAM_12" },
                { amount: "IDR 45.000", price: 50000, code: "STEAM_45" },
                { amount: "IDR 60.000", price: 66000, code: "STEAM_60" },
                { amount: "IDR 90.000", price: 99000, code: "STEAM_90" },
            ])
        },
        // Google Play
        {
            slug: 'google-play',
            name: 'Google Play',
            developer: 'Google',
            categoryType: 'Voucher',
            image: '/images/vouchers/google-play2.png',
            description: 'Beli Google Play Gift Card dengan mudah!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "IDR 20.000", price: 22000, code: "GP_20" },
                { amount: "IDR 50.000", price: 54000, code: "GP_50" },
                { amount: "IDR 100.000", price: 107000, code: "GP_100" },
                { amount: "IDR 150.000", price: 159000, code: "GP_150" },
            ])
        },
        // PlayStation Network
        {
            slug: 'playstation-network',
            name: 'PlayStation Network Card',
            developer: 'Sony',
            categoryType: 'Voucher',
            image: '/images/vouchers/playstationnetwork.png',
            description: 'Top up Saldo PSN Wallet Indonesia!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "IDR 100.000", price: 110000, code: "PSN_100" },
                { amount: "IDR 200.000", price: 220000, code: "PSN_200" },
                { amount: "IDR 600.000", price: 650000, code: "PSN_600" },
                { amount: "IDR 1.000.000", price: 1050000, code: "PSN_1000" },
            ])
        },
        // Nintendo eShop
        {
            slug: 'nintendo-eshop',
            name: 'Nintendo eShop Card',
            developer: 'Nintendo',
            categoryType: 'Voucher',
            image: '/images/vouchers/nitendo.png',
            description: 'Beli Nintendo eShop Card (US) dengan mudah!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "USD 10", price: 165000, code: "NES_10" },
                { amount: "USD 20", price: 325000, code: "NES_20" },
                { amount: "USD 50", price: 800000, code: "NES_50" },
            ])
        },
        // Apple Gift Card (US)
        {
            slug: 'apple-gift-card-us',
            name: 'Apple Gift Card (US)',
            developer: 'Apple',
            categoryType: 'Voucher',
            image: '/images/vouchers/apple_giftcard1.jpg',
            description: 'Top up US Apple Account Balance (Region US)!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "USD 10", price: 165000, code: "AGC_US_10" },
                { amount: "USD 25", price: 410000, code: "AGC_US_25" },
                { amount: "USD 50", price: 820000, code: "AGC_US_50" },
                { amount: "USD 100", price: 1640000, code: "AGC_US_100" },
            ])
        },
        // Xbox Gift Card (US)
        {
            slug: 'xbox-gift-card-us',
            name: 'Xbox Gift Card (US)',
            developer: 'Microsoft',
            categoryType: 'Voucher',
            image: '/images/vouchers/xbox-gift-card1.png',
            description: 'Top up Xbox Balance US Region!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "USD 10", price: 165000, code: "XBOX_US_10" },
                { amount: "USD 25", price: 410000, code: "XBOX_US_25" },
                { amount: "USD 50", price: 820000, code: "XBOX_US_50" },
            ])
        },
        // Google Play (US)
        {
            slug: 'google-play-us',
            name: 'Google Play Gift Card (US)',
            developer: 'Google',
            categoryType: 'Voucher',
            image: '/images/vouchers/google-play-us.png',
            description: 'Top up Google Play Balance US Region only!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "USD 10", price: 165000, code: "GP_US_10" },
                { amount: "USD 25", price: 410000, code: "GP_US_25" },
                { amount: "USD 50", price: 820000, code: "GP_US_50" },
                { amount: "USD 100", price: 1640000, code: "GP_US_100" },
            ])
        },
        // Spotify
        {
            slug: 'spotify',
            name: 'Spotify Premium',
            developer: 'Spotify',
            categoryType: 'Streaming',
            image: '/images/vouchers/spotify1.png',
            description: 'Langganan Spotify Premium dengan harga terbaik!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "1 Bulan", price: 54990, code: "SPOT_IND_1M", category: "Premium Individual" },
                { amount: "3 Bulan", price: 165000, code: "SPOT_IND_3M", category: "Premium Individual" },
                { amount: "6 Bulan", price: 300000, code: "SPOT_IND_6M", category: "Premium Individual" },
                { amount: "12 Bulan", price: 550000, code: "SPOT_IND_12M", category: "Premium Individual" },
                { amount: "1 Bulan", price: 86900, code: "SPOT_FAM_1M", category: "Premium Family" },
                { amount: "1 Bulan", price: 27500, code: "SPOT_STU_1M", category: "Premium Student" },
            ])
        },
        // Netflix
        {
            slug: 'netflix',
            name: 'Netflix',
            developer: 'Netflix',
            categoryType: 'Streaming',
            image: '/images/vouchers/netflix1.png',
            description: 'Beli paket langganan Netflix resmi!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                // Mobile
                { amount: "1 Bulan", price: 54000, code: "NFLX_MOB_1M", category: "Paket Ponsel" },
                // Basic
                { amount: "1 Bulan", price: 65000, code: "NFLX_BAS_1M", category: "Paket Dasar" },
                // Standard
                { amount: "1 Bulan", price: 120000, code: "NFLX_STD_1M", category: "Paket Standar" },
                // Premium
                { amount: "1 Bulan", price: 186000, code: "NFLX_PRE_1M", category: "Paket Premium" },
            ])
        },
        // Disney+ Hotstar
        {
            slug: 'disney-hotstar',
            name: 'Disney+ Hotstar',
            developer: 'Disney',
            categoryType: 'Streaming',
            image: '/images/vouchers/disney.jpg',
            description: 'Top up Disney+ Hotstar subscription!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "1 Bulan", price: 39000, code: "DPLUS_1M", category: "Basic" },
                { amount: "1 Tahun", price: 199000, code: "DPLUS_1Y", category: "Basic" },
                { amount: "1 Bulan Premium", price: 119000, code: "DPLUS_PREM_1M", category: "Premium" },
                { amount: "1 Tahun Premium", price: 799000, code: "DPLUS_PREM_1Y", category: "Premium" },
            ])
        },
        // Vidio
        {
            slug: 'vidio',
            name: 'Vidio',
            developer: 'Emtek',
            categoryType: 'Streaming',
            image: '/images/vouchers/video_platform.png',
            description: 'Top up Vidio Platinum & Diamond!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "Platinum 30 Hari", price: 29000, code: "VID_PLAT_30" },
                { amount: "Platinum 1 Tahun", price: 199000, code: "VID_PLAT_365" },
                { amount: "Diamond 30 Hari", price: 79000, code: "VID_DIA_30" },
                { amount: "Diamond 1 Tahun", price: 569000, code: "VID_DIA_365" },
            ])
        },
        // Viu
        {
            slug: 'viu',
            name: 'Viu',
            developer: 'PCCW Media',
            categoryType: 'Streaming',
            image: '/images/vouchers/viu.jpg',
            description: 'Langganan Viu Premium dengan mudah!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "1 Bulan", price: 33000, code: "VIU_1M" },
                { amount: "3 Bulan", price: 99000, code: "VIU_3M" },
                { amount: "6 Bulan", price: 180000, code: "VIU_6M" },
                { amount: "12 Bulan", price: 300000, code: "VIU_12M" },
            ])
        },
        // Amazon Prime Video
        {
            slug: 'prime-video',
            name: 'Amazon Prime Video',
            developer: 'Amazon',
            categoryType: 'Streaming',
            image: '/images/vouchers/amazonprime.png',
            description: 'Top up Amazon Prime Video membership!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "1 Bulan", price: 59000, code: "AMZ_1M" },
                { amount: "3 Bulan", price: 165000, code: "AMZ_3M" },
            ])
        },
        // WeTV
        {
            slug: 'wetv',
            name: 'WeTV',
            developer: 'Tencent',
            categoryType: 'Streaming',
            image: '/images/vouchers/wetv.png',
            description: 'Top up VIP WeTV dengan harga terbaik!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'email',
            denominations: JSON.stringify([
                { amount: "1 Bulan VIP", price: 35000, code: "WETV_1M" },
                { amount: "3 Bulan VIP", price: 99000, code: "WETV_3M" },
                { amount: "12 Bulan VIP", price: 359000, code: "WETV_12M" },
            ])
        },
        // Pulsa & Data (New Section)
        // Telkomsel
        {
            slug: 'telkomsel',
            name: 'Telkomsel',
            developer: 'Telkomsel',
            categoryType: 'Pulsa',
            image: '/images/vouchers/telkomsel.jpg',
            description: 'Top up Pulsa & Data Telkomsel!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'phone',
            denominations: JSON.stringify([
                { amount: "Pulsa 10.000", price: 11000, code: "TSEL_10" },
                { amount: "Pulsa 25.000", price: 26000, code: "TSEL_25" },
                { amount: "Pulsa 50.000", price: 51000, code: "TSEL_50" },
                { amount: "Data OMG! 10GB", price: 105000, code: "TSEL_DATA_10" },
            ])
        },
        // Indosat Ooredoo
        {
            slug: 'indosat',
            name: 'Indosat Ooredoo',
            developer: 'Indosat',
            categoryType: 'Pulsa',
            image: '/images/vouchers/indosat.jpg',
            description: 'Isi Pulsa & Paket Data Indosat!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'phone',
            denominations: JSON.stringify([
                { amount: "Pulsa 10.000", price: 11000, code: "ISAT_10" },
                { amount: "Pulsa 50.000", price: 51000, code: "ISAT_50" },
                { amount: "Freedom Internet 20GB", price: 100000, code: "ISAT_DATA_20" },
            ])
        },
        // XL Axiata
        {
            slug: 'xl-axiata',
            name: 'XL Axiata',
            developer: 'XL Axiata',
            categoryType: 'Pulsa',
            image: '/images/vouchers/xl.png',
            description: 'Beli Pulsa & Paket Akrab XL!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'phone',
            denominations: JSON.stringify([
                { amount: "Pulsa 25.000", price: 26000, code: "XL_25" },
                { amount: "Pulsa 50.000", price: 51000, code: "XL_50" },
                { amount: "Xtra Combo 30GB", price: 89000, code: "XL_DATA_30" },
            ])
        },
        // Tri (3)
        {
            slug: 'tri',
            name: 'Tri (3)',
            developer: 'Indosat',
            categoryType: 'Pulsa',
            image: '/images/vouchers/tri.png',
            description: 'Isi Pulsa & Kuota Tri!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'phone',
            denominations: JSON.stringify([
                { amount: "Pulsa 20.000", price: 21000, code: "TRI_20" },
                { amount: "Happy 10GB", price: 50000, code: "TRI_DATA_10" },
            ])
        },
        // Smartfren
        {
            slug: 'smartfren',
            name: 'Smartfren',
            developer: 'Smartfren',
            categoryType: 'Pulsa',
            image: '/images/vouchers/smart1.png',
            description: 'Top up Pulsa Smartfren & eSIM!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'phone',
            denominations: JSON.stringify([
                { amount: "Pulsa 50.000", price: 51000, code: "SMART_50" },
                { amount: "Unlimited Nonstop", price: 70000, code: "SMART_UNL" },
            ])
        },
        // Overseas - Singtel (Singapore)
        {
            slug: 'singtel-topup',
            name: 'Singtel (Singapore)',
            developer: 'Singtel',
            categoryType: 'Pulsa',
            image: '/images/vouchers/singtel.jpg',
            description: 'Top up Singtel Prepaid (SG Only)!',
            isPopular: true,
            isFeatured: false,
            userInputType: 'phone',
            denominations: JSON.stringify([
                { amount: "SGD 10 Top-up", price: 120000, code: "SGT_10" },
                { amount: "SGD 20 Top-up", price: 240000, code: "SGT_20" },
                { amount: "Data 5GB", price: 150000, code: "SGT_DATA_5" },
            ])
        },
        // Overseas - Maxis (Malaysia)
        {
            slug: 'maxis-topup',
            name: 'Maxis (Malaysia)',
            developer: 'Maxis',
            categoryType: 'Pulsa',
            image: '/images/vouchers/maxis.png',
            description: 'Hotlink Maxis Top up Malaysia!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'phone',
            denominations: JSON.stringify([
                { amount: "MYR 10", price: 35000, code: "MAX_10" },
                { amount: "MYR 30", price: 105000, code: "MAX_30" },
            ])
        },
        // Overseas - Globe (Philippines)
        {
            slug: 'globe-ph',
            name: 'Globe (Philippines)',
            developer: 'Globe Telecom',
            categoryType: 'Pulsa',
            image: '/images/vouchers/globe.png',
            description: 'Load for Globe/TM Philippines!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'phone',
            denominations: JSON.stringify([
                { amount: "PHP 100", price: 28000, code: "GLB_100" },
                { amount: "PHP 300", price: 84000, code: "GLB_300" },
            ])
        },
        // Overseas - AT&T (US)
        {
            slug: 'att-prepaid',
            name: 'AT&T Prepaid (US)',
            developer: 'AT&T',
            categoryType: 'Pulsa',
            image: '/images/vouchers/att.png',
            description: 'AT&T Prepaid Refill (US Number)!',
            isPopular: false,
            isFeatured: false,
            userInputType: 'phone',
            denominations: JSON.stringify([
                { amount: "USD 25 Refill", price: 410000, code: "ATT_25" },
                { amount: "USD 50 Refill", price: 820000, code: "ATT_50" },
            ])
        },
        // Ragnarok M
        {
            slug: 'ragnarok-m-eternal-love',
            name: 'Ragnarok M: Eternal Love',
            developer: 'Gravity',
            categoryType: 'Games',
            image: '/images/games/ragnarok-m-eternal-love.png',
            description: 'Top up Big Cat Coin Ragnarok M dengan mudah!',
            isPopular: false,
            isFeatured: false,
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "60 Big Cat Coin", price: 15000, code: "ROM_60" },
                { amount: "300 Big Cat Coin", price: 70000, code: "ROM_300" },
            ])
        },
        // Higgs Domino
        {
            slug: 'higgs-domino',
            name: 'Higgs Domino Island',
            developer: 'Higgs Games',
            categoryType: 'Games',
            image: '/images/games/higgs-domino.png',
            description: 'Top up Chip Higgs Domino dengan harga termurah!',
            isPopular: true,
            isFeatured: false,
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "1B Chip", price: 16000, code: "HD_1B" },
                { amount: "3B Chip", price: 45000, code: "HD_3B" },
                { amount: "5B Chip", price: 70000, code: "HD_5B" },
            ])
        },
        // Magic Chess
        {
            slug: 'magic-chess-go-go',
            name: 'Magic Chess: Go Go',
            developer: 'Moonton',
            categoryType: 'Games',
            image: '/images/games/generic-game.png',
            description: 'Top up Magic Chess Diamond dengan mudah!',
            isPopular: false,
            isFeatured: false,
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "5 Diamonds", price: 1500, code: "MC_5" },
                { amount: "50 Diamonds", price: 15000, code: "MC_50" },
            ])
        },
        // Sausage Man
        {
            slug: 'sausage-man',
            name: 'Sausage Man',
            developer: 'XD Entertainment',
            categoryType: 'Games',
            image: '/images/games/sausage-man.png',
            description: 'Top up Candy Sausage Man dengan cepat!',
            isPopular: false,
            isFeatured: false,
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "60 Candy", price: 10000, code: "SM_60" },
                { amount: "300 Candy", price: 48000, code: "SM_300" },
            ])
        },
        // Top Eleven
        {
            slug: 'top-eleven',
            name: 'Top Eleven Be Football Manager',
            developer: 'Nordeus',
            categoryType: 'Games',
            image: '/images/games/top-eleven.png',
            description: 'Top up Token Top Eleven dengan mudah!',
            isPopular: false,
            isFeatured: false,
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "15 Tokens", price: 27550, code: "TE_15" },
                { amount: "75 Tokens", price: 71500, code: "TE_75" },
            ])
        },
        // Zenless Zone Zero
        {
            slug: 'zenless-zone-zero',
            name: 'Zenless Zone Zero',
            developer: 'miHoYo',
            categoryType: 'Games',
            image: '/images/games/zenless-zone-zero1.png',
            description: 'Top up Monochrome Zenless Zone Zero!',
            isPopular: true,
            isFeatured: true,
            gamePlatform: 'Cross_Platform',
            denominations: JSON.stringify([
                { amount: "60 Monochrome", price: 16000, code: "ZZZ_60" },
                { amount: "300 Monochrome", price: 79000, code: "ZZZ_300" },
                { amount: "980 Monochrome", price: 249000, code: "ZZZ_980" },
            ])
        },
        // Eggy Party
        {
            slug: 'eggy-party',
            name: 'Eggy Party',
            developer: 'NetEase',
            categoryType: 'Games',
            image: '/images/games/eggparty.png',
            description: 'Top up Eggy Coins dengan harga terbaik!',
            isPopular: false,
            isFeatured: false,
            gamePlatform: 'Mobile',
            denominations: JSON.stringify([
                { amount: "60 Eggy Coins", price: 16000, code: "EG_60" },
                { amount: "300 Eggy Coins", price: 79000, code: "EG_300" },
            ])
        },
        // Undawn
        {
            slug: 'undawn',
            name: 'Undawn',
            developer: 'Tencent',
            categoryType: 'Games',
            image: '/images/games/undawn.png',
            description: 'Top up RC Undawn dengan mudah!',
            isPopular: false,
            isFeatured: false,
            gamePlatform: 'Desktop_Console',
            denominations: JSON.stringify([
                { amount: "60 RC", price: 15000, code: "UD_60" },
                { amount: "300 RC", price: 70000, code: "UD_300" },
            ])
        },
        // Wuthering Waves
        {
            slug: 'wuthering-waves',
            name: 'Wuthering Waves',
            developer: 'Kuro Games',
            categoryType: 'Games',
            image: '/images/games/wuthering-waves2.png',
            description: 'Top up Lunite Wuthering Waves dengan harga termurah dan proses tercepat!',
            isPopular: true,
            isFeatured: true,
            userInputType: 'game_id_zone_id',
            denominations: JSON.stringify([
                // Lunite
                { amount: "60 Lunite", price: 16000, code: "WW_60", category: "Lunite" },
                { amount: "300+30 Lunite", price: 79000, code: "WW_300", category: "Lunite" },
                { amount: "980+110 Lunite", price: 249000, code: "WW_980", category: "Lunite" },
                { amount: "1980+260 Lunite", price: 479000, code: "WW_1980", category: "Lunite" },
                { amount: "3280+600 Lunite", price: 799000, code: "WW_3280", category: "Lunite" },
                { amount: "6480+1600 Lunite", price: 1599000, code: "WW_6480", category: "Lunite" },
                // Monthly
                { amount: "Lunite Subscription", price: 79000, code: "WW_MONTHLY", category: "Monthly Card" },
                // Battle Pass
                { amount: "Insider Channel", price: 159000, code: "WW_BP_INSIDER", category: "Battle Pass" },
                { amount: "Connoisseur Channel", price: 329000, code: "WW_BP_CONNOISSEUR", category: "Battle Pass" },
            ])
        },
    ]

    for (const p of products) {
        await prisma.product.upsert({
            where: { slug: p.slug },
            update: p,
            create: p,
        })
    }
    console.log(`✅ ${products.length} products seeded`)

    // Seed Promos - Now using YouTube Gaming Videos for both languages
    console.log('🎥 Fetching popular gaming videos from YouTube...')
    const { fetchPopularGamingVideos } = await import('../lib/youtube')

    // Fetch Indonesian videos (regionCode: ID)
    console.log('📺 Fetching Indonesian gaming videos...')
    const indonesianVideos = await fetchPopularGamingVideos(8, 'id')

    // Fetch English videos (regionCode: US for overseas content)
    console.log('🌍 Fetching English/Overseas gaming videos...')
    const englishVideos = await fetchPopularGamingVideos(8, 'en')

    // Clear existing promos first
    await prisma.promo.deleteMany({})

    // Map categories for gaming videos
    // Map channel titles to cleaner categories
    const getCategory = (channelTitle: string): string => {
        const title = channelTitle.toLowerCase()
        if (title.includes('genshin')) return 'GENSHIN IMPACT'
        if (title.includes('mobile legends')) return 'MOBILE LEGENDS'
        if (title.includes('free fire')) return 'FREE FIRE'
        if (title.includes('pubg')) return 'PUBG MOBILE'
        if (title.includes('valorant')) return 'VALORANT'
        if (title.includes('call of duty')) return 'CALL OF DUTY'
        if (title.includes('honkai')) return 'HONKAI: STAR RAIL'
        if (title.includes('wild rift')) return 'WILD RIFT'
        return 'GAMING'
    }

    // Combine both Indonesian and English videos
    const allVideos = [...indonesianVideos, ...englishVideos]

    const promos = allVideos.map((video) => ({
        title: video.title,
        description: `${video.channelTitle} • ${video.viewCount} • ${video.duration}`,
        image: video.thumbnail,
        category: getCategory(video.channelTitle),
        game: video.channelTitle,
        language: video.language || 'id',
        link: video.videoUrl,
        isActive: true,
    }))

    for (const promo of promos) {
        await prisma.promo.create({
            data: promo,
        })
    }
    console.log(`✅ ${promos.length} gaming videos seeded (${indonesianVideos.length} Indonesian + ${englishVideos.length} English)`)

    // Seed Rewards
    const rewards = [
        // Noxans Credits
        { name: 'UC 10,000', category: 'credits', points: 3000, creditAmount: '10.000', image: '💎' },
        { name: 'UC 20,000', category: 'credits', points: 6000, creditAmount: '20.000', image: '💎' },
        { name: 'UC 50,000', category: 'credits', points: 15000, creditAmount: '50.000', image: '💎' },
        { name: 'UC 100,000', category: 'credits', points: 30000, creditAmount: '100.000', image: '💎' },
        { name: 'UC 300,000', category: 'credits', points: 90000, creditAmount: '300.000', image: '💎' },
        { name: 'UC 500,000', category: 'credits', points: 150000, creditAmount: '500.000', image: '💎' },
        // Apparel
        { name: 'Jaket Varsity Bigerton x Noxans Ladies Series', category: 'apparel', points: 15000, discount: '10%', image: '🧥' },
        { name: 'Sweater Noxans x Loony Beat Game Cream', category: 'apparel', points: 12000, image: '👕' },
        { name: 'Sweater Noxans x Loony Unity in Diversity Maroon', category: 'apparel', points: 12000, image: '👕' },
        { name: 'Sweater Noxans x Loony We Are Equal', category: 'apparel', points: 12000, image: '👕' },
        { name: 'T-Shirt Noxans Esports Edition', category: 'apparel', points: 8000, image: '👕' },
        // Voucher
        { name: 'Voucher IBACKS', category: 'voucher', points: 5000, image: '🎫' },
        { name: 'Voucher GoPay 50K', category: 'voucher', points: 16000, image: '🎫' },
        { name: 'Voucher OVO 50K', category: 'voucher', points: 16000, image: '🎫' },
        { name: 'Voucher DANA 50K', category: 'voucher', points: 16000, image: '🎫' },
        // Gear
        { name: 'Gaming Mouse Pad Noxans Edition', category: 'gear', points: 5000, image: '🖱️' },
        { name: 'Gaming Headset Stand', category: 'gear', points: 10000, image: '🎧' },
        { name: 'Noxans Tumbler', category: 'gear', points: 3000, image: '🥤' },
    ]

    for (const reward of rewards) {
        await prisma.reward.create({
            data: reward,
        })
    }
    console.log(`✅ ${rewards.length} rewards seeded`)

    // Seed Membership Tiers
    const tiers = [
        {
            name: 'Casual',
            icon: '🎮',
            minPoints: 0,
            maxPoints: 4999,
            color: '#ff9000',
            benefits: JSON.stringify(['Akses ke semua game', 'Notifikasi promo']),
            sortOrder: 1,
        },
        {
            name: 'Legendary',
            icon: '⭐',
            minPoints: 5000,
            maxPoints: 24999,
            color: '#fbbf24',
            benefits: JSON.stringify(['Bonus 2% reward points', 'Akses early bird promo', 'Badge eksklusif']),
            sortOrder: 2,
        },
        {
            name: 'Challenger',
            icon: '🏆',
            minPoints: 25000,
            maxPoints: 99999,
            color: '#a855f7',
            benefits: JSON.stringify(['Bonus 5% reward points', 'Priority customer support', 'Exclusive merchandise discount']),
            sortOrder: 3,
        },
        {
            name: 'Immortal',
            icon: '👑',
            minPoints: 100000,
            maxPoints: null,
            color: '#ef4444',
            benefits: JSON.stringify(['Bonus 10% reward points', 'VIP support 24/7', 'Free exclusive merchandise', 'Early access to new features']),
            sortOrder: 4,
        },
    ]

    for (const tier of tiers) {
        await prisma.membershipTier.upsert({
            where: { name: tier.name },
            update: tier,
            create: tier,
        })
    }
    console.log(`✅ ${tiers.length} membership tiers seeded`)

    console.log('🎉 Database seeding completed!')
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
