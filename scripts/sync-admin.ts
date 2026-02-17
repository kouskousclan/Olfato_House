import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config()
dotenv.config({ path: '.env' }) // Ensure .env is loaded

const supabaseUrl = 'https://daohttrlktuqnpvnybtd.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhb2h0dHJsa3R1cW5wdm55YnRkIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDkyMjcxMywiZXhwIjoyMDg2NDk4NzEzfQ.qgf9yhw5wEmZ7OfHq5Zy_QQthUNFHTZG66P2wEmfmiQ';

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function main() {
    console.log('--- Checking Database via Supabase REST Client (Service Role) ---')

    // 1. Check entries in 'users' (mapped to Prisma User model)
    console.log('\nChecking "users" table...')
    const { data: users, error: userError } = await supabase
        .from('users')
        .select('*')

    if (userError) {
        console.error('Error fetching users:', userError)
    } else {
        console.log('Users found:', users?.length)
        console.table(users?.map(u => ({ id: u.id, email: u.email, role: u.role })))
    }

    // 2. Check entries in 'admin_users' (used for RLS)
    console.log('\nChecking "admin_users" table...')
    const { data: admins, error: adminError } = await supabase
        .from('admin_users')
        .select('*')

    if (adminError) {
        console.error('Error fetching admin_users:', adminError)
    } else {
        console.log('Admin records found:', admins?.length)
        console.table(admins?.map(a => ({ id: a.id, email: a.email })))
    }

    // 3. Sync me0308923@gmail.com if missing but exists in Auth
    const targetEmail = 'me0308923@gmail.com'

    const isAdminInTable = admins?.some(a => a.email === targetEmail)
    const isUserWithAdminRole = users?.some(u => u.email === targetEmail && u.role === 'admin')

    console.log('\nStatus for', targetEmail, ':')
    console.log('- In admin_users table:', isAdminInTable ? 'Yes' : 'No')
    console.log('- In users table with role "admin":', isUserWithAdminRole ? 'Yes' : 'No')

    if (!isAdminInTable) {
        console.log('\nAction: Adding to admin_users table...')
        const { error: insertAdminErr } = await supabase
            .from('admin_users')
            .insert([{ email: targetEmail }])
        if (insertAdminErr) console.error('Failed to add to admin_users:', insertAdminErr)
        else console.log('Successfully added to admin_users!')
    }
}

main()
