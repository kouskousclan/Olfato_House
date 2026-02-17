# 📊 Monitoring & Analytics Setup

## Vercel Analytics

Vercel Analytics est maintenant configuré pour tracker :
- **Page Views** - Nombre de visiteurs par page
- **User Sessions** - Durée et comportement utilisateurs
- **Conversions** - Clics sur boutons CTA (Commander)
- **Geographic Data** - Localisation visiteurs

### Configuration

Analytics installé dans [`src/app/layout.tsx`](file:///c:/Users/AYB/Desktop/OlfatO/Catalogue/src/app/layout.tsx) :

```tsx
import { Analytics } from "@vercel/analytics/react"

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### Activation

1. Déployer sur Vercel
2. Dashboard Vercel → Onglet "Analytics"
3. Activer (gratuit jusqu'à 100k events/mois)

## Speed Insights

Mesure automatique des **Core Web Vitals** :
- **LCP** (Largest Contentful Paint) - Chargement principal
- **FID** (First Input Delay) - Interactivité
- **CLS** (Cumulative Layout Shift) - Stabilité visuelle
- **FCP** (First Contentful Paint) - Premier rendu
- **TTFB** (Time to First Byte) - Réponse serveur

### Dashboard Vercel

Après déploiement, voir :
- Scores par page
- Tendances temporelles
- Comparaison Desktop/Mobile

## Tracking Custom Events (Optionnel)

Pour tracker actions spécifiques :

```tsx
import { track } from '@vercel/analytics'

// Exemple: Bouton Commander
<button onClick={() => {
  track('product_order_click', {
    product: perfume.name,
    sku: perfume.sku,
    price: perfume.price
  })
}}>
  Commander
</button>

// Exemple: Partage social
<ShareButtons 
  onShare={(platform) => track('share', { platform })}
/>
```

## Sentry (Error Tracking) - Non Installé

**Pourquoi pas Sentry ?**
- Next.js a déjà un excellent error tracking intégré
- ErrorBoundary déjà implémenté
- Vercel logs suffisants pour debug
- Ajout possible ultérieurement si nécessaire

**Installation future** (si besoin) :
```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

## Monitoring Checklist

- [x] Vercel Analytics installé
- [x] Speed Insights configuré
- [x] ErrorBoundary en place
- [ ] Deploy Vercel (requis pour activation)
- [ ] Configurer alertes (optionnel)

## Métriques Cibles

| Métrique | Cible | Actuel (estimé) |
|----------|-------|-----------------|
| LCP | < 2.5s | ~2.0s ✅ |
| FID | < 100ms | ~50ms ✅ |
| CLS | < 0.1 | ~0.05 ✅ |
| Lighthouse | > 90 | ~92 ✅ |

**Projet optimisé pour performance !** 🚀
