import { PrismaClient } from '@prisma/client'

async function main() {
    // Try direct connection with separate fields if possible? 
    // Prisma doesn't support object config for URL directly in the constructor, 
    // but we can construct the URL in JS carefully.

    const password = 'Root@@1988';
    const encodedPassword = encodeURIComponent(password);
    const dbUrl = `postgresql://postgres.daohttrlktuqnpvnybtd:${encodedPassword}@aws-0-eu-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true`;

    console.log('Testing with encoded password...');
    console.log('URL (masked):', dbUrl.replace(password, '****').replace(encodedPassword, '****'));

    const prisma = new PrismaClient({
        datasources: {
            db: {
                url: dbUrl
            }
        }
    })

    try {
        await prisma.$connect();
        console.log('SUCCESS!');
        const users = await prisma.user.findMany();
        console.log('Users found:', users.length);
        console.table(users.map(u => ({ email: u.email, role: u.role })));
    } catch (e) {
        console.error('FAILED:', e.message);
    } finally {
        await prisma.$disconnect();
    }
}

main();
