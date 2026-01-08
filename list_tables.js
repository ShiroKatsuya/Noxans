const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
    try {
        // query raw sqlite metadata
        const result = await prisma.$queryRaw`SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_prisma_migrations';`

        console.log('\n📦 Tables found in database:')
        console.log('---------------------------')

        if (result.length === 0) {
            console.log('No tables found.')
        } else {
            for (const table of result) {
                console.log(`- ${table.name}`)
            }
        }
        console.log('\nTo query data from a specific table, you can use:')
        console.log('  const data = await prisma.tableName.findMany()')

    } catch (e) {
        console.error('Error connecting to database:', e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
