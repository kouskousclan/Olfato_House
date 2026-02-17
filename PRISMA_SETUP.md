# 🔧 Configuration Prisma avec Supabase Existant

## Configuration de la Base de Données

1. **Récupérer vos credentials Supabase** :
   - Dashboard Supabase → Settings → Database
   - Section "Connection String"
   - Sélectionnez "Transaction Pooling" (pour Prisma)

2. **Créer un fichier `.env`** (s'il n'existe pas) :
   ```bash
   cp .env.template .env
   ```

3. **Renseigner les variables** :
   ```env
   # Database URL for Prisma (Transaction Pooling - Port 6543)
   DATABASE_URL="postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"
   
   # Direct URL for migrations (Direct Connection - Port 5432)
   DIRECT_URL="postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"
   ```

## Synchroniser avec la DB Existante

Le schema Prisma (`prisma/schema.prisma`) est déjà configuré pour match votre DB Supabase existante.

### Générer le Client Prisma

```bash
npm run prisma:generate
```

Cela crée le client TypeScript avec autocomplete pour vos tables.

### Inspecter la DB avec Prisma Studio

```bash
npm run prisma:studio
```

Ouvre une interface graphique sur `http://localhost:5555` pour explorer vos données.

## Utilisation dans le Code

```typescript
import { prisma } from '@/lib/prisma'

// Query perfumes with type safety
const perfumes = await prisma.perfume.findMany({
  where: {
    genre: 'Homme',
    is_featured: true
  },
  orderBy: {
    created_at: 'desc'
  }
})
```

## Notes Importantes

- **Pas de migrations** : Nous utilisons la DB Supabase existante
- **Read-only schema** : Le schema Prisma reflète la structure existante
- **Pooling** : Utilisez DATABASE_URL (port 6543) pour les queries
- **Direct** : Utilisez DIRECT_URL (port 5432) uniquement pour les migrations (non utilisées ici)

## Troubleshooting

### Erreur "Can't reach database server"
- Vérifiez que les credentials Supabase sont corrects
- Assurez-vous d'utiliser le bon port (6543 pour pooling)

### Type errors avec @prisma/client
- Lancez `npm run prisma:generate` pour régénérer le client
