import { PrismaClient } from '@prisma/client'

async function main() {
    const prisma = new PrismaClient({
        datasources: {
            db: {
                url: "postgresql://postgres.daohttrlktuqnpvnybtd:fDyt8197kn0w6XT0@108.128.216.176:6543/postgres?pgbouncer=true"
            }
        }
    })

    try {
        console.log('--- Testing DB Connection ---')
        await prisma.$connect()
        console.log('SUCCESS: Connected to database!')

        const userCount = await prisma.user.count()
        console.log('User count:', userCount)

    } catch (error) {
        console.error('CONNECTION FAILED:')
        console.error(error)
    } finally {
        await prisma.$disconnect()
    }
}

main()
