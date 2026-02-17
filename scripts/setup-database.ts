/**
 * Script d'installation automatique des politiques RLS et corrections DB
 * Exécute les commandes SQL étape par étape
 */

// Import using require for tsx compatibility
const { executeSQL } = require('./supabase-db');

const ADMIN_EMAIL = 'admin@olfato.com'; // À REMPLACER par votre email

async function setupDatabase() {
    console.log('🚀 Starting database setup...\n');

    const steps = [
        {
            name: 'Enable RLS on perfumes',
            sql: 'ALTER TABLE perfumes ENABLE ROW LEVEL SECURITY'
        },
        {
            name: 'Create admin_users table',
            sql: `
        CREATE TABLE IF NOT EXISTS admin_users (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          email TEXT UNIQUE NOT NULL,
          created_at TIMESTAMPTZ DEFAULT now()
        )
      `
        },
        {
            name: 'Enable RLS on admin_users',
            sql: 'ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY'
        },
        {
            name: 'Insert admin email',
            sql: `
        INSERT INTO admin_users (email) 
        VALUES ('${ADMIN_EMAIL}') 
        ON CONFLICT (email) DO NOTHING
      `
        },
        {
            name: 'Drop existing public read policy (if exists)',
            sql: `DROP POLICY IF EXISTS "Public read access to perfumes" ON perfumes`
        },
        {
            name: 'Create public read policy',
            sql: `
        CREATE POLICY "Public read access to perfumes"
        ON perfumes FOR SELECT
        TO public
        USING (true)
      `
        },
        {
            name: 'Drop existing admin modify policy (if exists)',
            sql: `DROP POLICY IF EXISTS "Admins can modify perfumes" ON perfumes`
        },
        {
            name: 'Create admin modify policy',
            sql: `
        CREATE POLICY "Admins can modify perfumes"
        ON perfumes FOR ALL
        TO authenticated
        USING (
          auth.jwt() ->> 'email' IN (SELECT email FROM admin_users)
        )
      `
        },
        {
            name: 'Create index on genre',
            sql: `CREATE INDEX IF NOT EXISTS idx_perfumes_genre ON perfumes("Genre")`
        },
        {
            name: 'Create unique index on SKU',
            sql: `CREATE UNIQUE INDEX IF NOT EXISTS idx_perfumes_sku ON perfumes("SKU")`
        },
        {
            name: 'Create index on featured',
            sql: `CREATE INDEX IF NOT EXISTS idx_perfumes_featured ON perfumes(is_featured) WHERE is_featured = true`
        },
        {
            name: 'Enable pg_trgm extension',
            sql: `CREATE EXTENSION IF NOT EXISTS pg_trgm`
        },
        {
            name: 'Create search index',
            sql: `CREATE INDEX IF NOT EXISTS idx_perfumes_name_trgm ON perfumes USING gin("Nom du Parfum" gin_trgm_ops)`
        }
    ];

    let successCount = 0;
    let failCount = 0;

    for (const step of steps) {
        try {
            console.log(`📌 ${step.name}...`);
            await executeSQL(step.sql.trim());
            console.log(`   ✅ Success\n`);
            successCount++;
        } catch (error: any) {
            console.log(`   ⚠️  Error: ${error.message}\n`);
            failCount++;
            // Continue même en cas d'erreur (certaines politiques existent peut-être déjà)
        }
    }

    console.log('\n' + '='.repeat(60));
    console.log(`✅ Setup complete!`);
    console.log(`   Successful: ${successCount}/${steps.length}`);
    console.log(`   Failed: ${failCount}/${steps.length}`);
    console.log('='.repeat(60) + '\n');

    // Vérification
    console.log('🔍 Verification:\n');

    try {
        const policies = await executeSQL(`
      SELECT policyname, cmd 
      FROM pg_policies 
      WHERE tablename = 'perfumes'
    `);
        console.log('📋 Active policies on perfumes table:');
        console.log(JSON.stringify(policies, null, 2));
    } catch (error) {
        console.log('⚠️  Could not verify policies');
    }
}

setupDatabase().catch(console.error);
