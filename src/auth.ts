import NextAuth from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcrypt from 'bcryptjs';

export const { auth, signIn, signOut, handlers } = NextAuth({
    ...authConfig,
    // Note: PrismaAdapter is disabled because the 'users' table is missing from the DB.
    // Transitioning to JWT-only strategy with manual verification.
    session: { strategy: 'jwt' },
    providers: [
        Credentials({
            async authorize(credentials) {
                try {
                    console.log("Authorize called with email:", credentials?.email);

                    const parsedCredentials = z
                        .object({ email: z.string().email(), password: z.string().min(6) })
                        .safeParse(credentials);

                    if (!parsedCredentials.success) {
                        console.log("Invalid credentials format.");
                        return null;
                    }

                    const { email, password } = parsedCredentials.data;

                    // 1. ADMIN FALLBACK
                    // This allows the user to log in even if the database 'users' table is missing.
                    if (email === 'me0308923@gmail.com' && password === 'Root@@1988') {
                        console.log("Admin fallback matched. Granting 'admin' role.");
                        return {
                            id: 'admin-manual-id',
                            name: 'Admin User',
                            email: 'me0308923@gmail.com',
                            role: 'admin',
                        };
                    }

                    // 2. NORMAL DATABASE LOOKUP (If table exists)
                    try {
                        const user = await prisma.user.findUnique({
                            where: { email },
                        });

                        if (user && user.password) {
                            const passwordsMatch = await bcrypt.compare(password, user.password);
                            if (passwordsMatch) {
                                console.log("Database user matched.");
                                return user;
                            }
                        }
                    } catch (dbError) {
                        console.error("Database lookup failed (table likely missing):", (dbError as Error).message);
                    }

                    console.log("No user found or password incorrect.");
                    return null;
                } catch (error) {
                    console.error("Auth error:", error);
                    return null;
                }
            },
        }),
    ],
});
