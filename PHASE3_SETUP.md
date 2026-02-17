# Phase 3 Setup Guide: Testing & Infrastructure

## 📦 Installation Commands

### 1. Install Playwright
```bash
npm install -D @playwright/test
npx playwright install --with-deps
```

### 2. Install Sentry (Error Tracking)
```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

### 3. Install Vercel Analytics (Optional but Recommended)
```bash
npm install @vercel/analytics @vercel/speed-insights
```

## 🔧 Configuration Steps

### A. Playwright Setup (Already Done ✅)
- `playwright.config.ts` created
- `tests/e2e/homepage.spec.ts` created with comprehensive tests
- Run tests: `npx playwright test`
- View report: `npx playwright show-report`

### B. GitHub Actions CI/CD (Already Done ✅)
- `.github/workflows/ci.yml` created
- **Required GitHub Secrets:**
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `VERCEL_TOKEN` (optional, for auto-deploy)
  - `VERCEL_ORG_ID` (optional)
  - `VERCEL_PROJECT_ID` (optional)

**To add secrets:**
1. Go to GitHub repo → Settings → Secrets and variables → Actions
2. Click "New repository secret"
3. Add each secret with the value from your `.env.local`

### C. Sentry Error Tracking Setup

After running `npx @sentry/wizard@latest -i nextjs`, you'll need to:

1. **Create `sentry.client.config.ts`:**
```typescript
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  
  // Performance monitoring
  tracesSampleRate: 1.0,
  
  // Session replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  
  integrations: [
    new Sentry.Replay({
      maskAllText: true,
      blockAllMedia: true,
    }),
  ],
});
```

2. **Create `sentry.server.config.ts`:**
```typescript
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

3. **Update `.env.local`:**
```env
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn_here
SENTRY_AUTH_TOKEN=your_auth_token_here
```

### D. Vercel Analytics Integration

Update `src/app/layout.tsx` to include analytics:

```tsx
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
```

### E. Environment Variables

Add to `.env.local`:
```env
# Supabase (already exists)
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key

# Site URL (for sitemap)
NEXT_PUBLIC_SITE_URL=https://olfato.com

# Sentry (if using)
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn
SENTRY_AUTH_TOKEN=your_auth_token
```

## 🧪 Running Tests

### Local Development
```bash
# Run all E2E tests
npx playwright test

# Run in headed mode (see browser)
npx playwright test --headed

# Run specific test file
npx playwright test tests/e2e/homepage.spec.ts

# Run and open report
npx playwright test --reporter=html
npx playwright show-report

# Debug mode
npx playwright test --debug
```

### CI/CD Pipeline
- Push to `main` or `develop` branch
- GitHub Actions will automatically:
  1. Lint code
  2. Type check
  3. Build application
  4. Run E2E tests
  5. Deploy to Vercel (if on `main`)

## 📊 Monitoring & Analytics

### Sentry Dashboard
- View errors: https://sentry.io
- Monitor performance
- Track user sessions
- Set up alerts for critical errors

### Vercel Analytics
- View in Vercel dashboard
- Real-time visitor data
- Web Vitals scores
- Page performance metrics

## ✅ Verification Checklist

- [ ] Playwright tests pass locally (`npx playwright test`)
- [ ] GitHub Actions workflow runs successfully
- [ ] Sitemap accessible at `/sitemap.xml`
- [ ] Robots.txt accessible at `/robots.txt`
- [ ] Sentry captures errors (test with intentional error)
- [ ] Vercel Analytics shows data
- [ ] All GitHub secrets configured

## 🚀 Next Steps

1. **Run initial tests**: `npx playwright test`
2. **Configure GitHub secrets** for CI/CD
3. **Optional**: Set up Sentry for error tracking
4. **Optional**: Enable Vercel Analytics
5. **Execute RLS SQL script** in Supabase (from Phase 1)

## 📖 Additional Resources

- [Playwright Docs](https://playwright.dev)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Sentry Next.js Integration](https://docs.sentry.io/platforms/javascript/guides/nextjs/)
- [Vercel Analytics](https://vercel.com/docs/analytics)
