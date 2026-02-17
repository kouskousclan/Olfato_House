/**
 * Supabase Database Manager
 * Permet d'exécuter des requêtes SQL directement sur Supabase depuis Node.js
 */

import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs/promises';
import * as path from 'path';

// Charger les credentials depuis .env.mcp
async function loadCredentials() {
    const envPath = path.join(process.cwd(), '.env.mcp');
    const content = await fs.readFile(envPath, 'utf-8');

    const credentials: { [key: string]: string } = {};
    content.split('\n').forEach(line => {
        if (line.startsWith('#') || !line.trim()) return;
        const [key, ...valueParts] = line.split('=');
        credentials[key.trim()] = valueParts.join('=').trim();
    });

    return credentials;
}

// Créer un client Supabase avec le service role
async function createAdminClient() {
    const creds = await loadCredentials();
    const projectId = creds.SUPABASE_PROJECT_ID;
    const token = creds.SUPABASE_ACCESS_TOKEN;

    const supabaseUrl = `https://${projectId}.supabase.co`;

    // Pour exécuter SQL, on doit utiliser l'API REST de Supabase
    return {
        url: supabaseUrl,
        token: token,
        projectId: projectId
    };
}

// Exécuter une requête SQL via l'API Management de Supabase
async function executeSQL(sql: string) {
    const client = await createAdminClient();

    // L'API Supabase Management pour exécuter du SQL
    const response = await fetch(
        `https://api.supabase.com/v1/projects/${client.projectId}/database/query`,
        {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${client.token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ query: sql })
        }
    );

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`SQL Execution failed: ${error}`);
    }

    return await response.json();
}

// Exécuter un fichier SQL
async function executeSQLFile(filePath: string) {
    const sql = await fs.readFile(filePath, 'utf-8');
    console.log(`📝 Executing SQL from: ${filePath}`);
    console.log(`📊 SQL Length: ${sql.length} characters\n`);

    try {
        const result = await executeSQL(sql);
        console.log('✅ SQL executed successfully!');
        console.log('Result:', JSON.stringify(result, null, 2));
        return result;
    } catch (error) {
        console.error('❌ Error executing SQL:', error);
        throw error;
    }
}

// CLI Usage
const args = process.argv.slice(2);

if (args.length === 0) {
    console.log(`
Supabase Database Manager

Usage:
  tsx scripts/supabase-db.ts <sql-file>
  tsx scripts/supabase-db.ts --query "SELECT * FROM perfumes LIMIT 5"

Examples:
  tsx scripts/supabase-db.ts supabase_rls_policies.sql
  tsx scripts/supabase-db.ts --query "SELECT COUNT(*) FROM perfumes"
  `);
    process.exit(0);
}

// Main execution
(async () => {
    try {
        if (args[0] === '--query') {
            const sql = args.slice(1).join(' ');
            console.log('🔍 Executing query:', sql);
            const result = await executeSQL(sql);
            console.log('✅ Result:', JSON.stringify(result, null, 2));
        } else {
            await executeSQLFile(args[0]);
        }
    } catch (error) {
        console.error('💥 Fatal error:', error);
        process.exit(1);
    }
})();

// Exports for use in other scripts
module.exports = { executeSQL, executeSQLFile, createAdminClient };
