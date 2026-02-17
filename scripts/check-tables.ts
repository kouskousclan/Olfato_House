import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

const supabaseUrl = 'https://daohttrlktuqnpvnybtd.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhb2h0dHJsa3R1cW5wdm55YnRkIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDkyMjcxMywiZXhwIjoyMDg2NDk4NzEzfQ.qgf9yhw5wEmZ7OfHq5Zy_QQthUNFHTZG66P2wEmfmiQ';

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function main() {
    console.log('--- Checking for tables in public schema ---')
    const { data: users, error } = await supabase.from('users').select('*')
    if (error) {
        console.error('Error fetching users:', error)
    } else {
        console.log('Users in database:', users?.length)
        console.table(users?.map(u => ({ id: u.id, email: u.email, role: u.role })))
    }
}

main()
