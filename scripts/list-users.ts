import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config()
dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function main() {
    console.log('--- Checking Users table via Supabase JS Client ---')
    console.log('URL:', supabaseUrl)

    const { data, error } = await supabase
        .from('users')
        .select('*')

    if (error) {
        console.error('Error fetching users:', error)
        return
    }

    console.log('Users found:', data?.length)
    console.table(data?.map(u => ({ id: u.id, email: u.email, role: u.role })))
}

main()
