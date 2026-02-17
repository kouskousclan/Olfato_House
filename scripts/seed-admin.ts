import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    console.log('--- Starting Admin Seeding ---')

    const email = 'me0308923@gmail.com'
    const password = 'Root@@1988'
    const hashedPassword = await bcrypt.hash(password, 10)

    console.log('Checking available models on prisma instance...')
    // @ts-ignore
    const models = Object.keys(prisma).filter(k => !k.startsWith('_'))
    console.log('Models found:', models)

    try {
        console.log(`Upserting admin user: ${email}`)
        const user = await prisma.user.upsert({
            where: { email },
            update: {
                password: hashedPassword,
                role: 'admin',
            },
            create: {
                email,
                name: 'Admin',
                password: hashedPassword,
                role: 'admin',
            },
        })

        console.log('Success!')
        console.log('User ID:', user.id)
        console.log('Role:', user.role)
        console.log('Password set to:', password)

    } catch (error) {
        console.error('FAILED to upsert admin user:')
        console.error(error)
        process.exit(1)
    } finally {
        await prisma.$disconnect()
    }
}

main().catch(err => {
    console.error('Fatal execution error:', err)
    process.exit(1)
})
