import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
    test('should load and display OlfatO branding', async ({ page }) => {
        await page.goto('/')

        // Check navbar logo
        await expect(page.getByRole('link', { name: /olfato/i })).toBeVisible()

        // Check hero section is present
        await expect(page.getByRole('main')).toBeVisible()
    })

    test('should display perfume catalog', async ({ page }) => {
        await page.goto('/')

        // Wait for catalog to load (skeleton should disappear)
        await page.waitForSelector('[id="product-grid"]', { timeout: 10000 })

        // Check that at least one product card exists
        const productCards = page.locator('[data-testid="product-card"]').or(page.locator('a[href*="/product/"]'))
        await expect(productCards.first()).toBeVisible()
    })

    test('should filter perfumes by category', async ({ page }) => {
        await page.goto('/')

        // Wait for catalog to load
        await page.waitForSelector('[id="product-grid"]')

        // Click on "Femme" filter
        await page.getByRole('tab', { name: 'Femme' }).click()

        // Wait for filter to apply
        await page.waitForTimeout(500)

        // Verify URL or filter state (optional)
        await expect(page.getByRole('tab', { name: 'Femme' })).toHaveClass(/bg-luxury-gold/)
    })

    test('should search for perfumes', async ({ page }) => {
        await page.goto('/')

        // Type in search bar
        const searchInput = page.getByRole('searchbox')
        await searchInput.fill('rose')

        // Wait for search to filter results
        await page.waitForTimeout(500)

        // Verify search worked (results should update)
        await expect(page.locator('[id="product-grid"]')).toBeVisible()
    })
})

test.describe('Mobile Navigation', () => {
    test.use({ viewport: { width: 375, height: 667 } })

    test('should open and close mobile menu', async ({ page }) => {
        await page.goto('/')

        // Click hamburger menu
        await page.getByRole('button', { name: /ouvrir le menu/i }).click()

        // Verify menu is visible
        await expect(page.getByRole('dialog')).toBeVisible()

        // Close menu
        await page.getByRole('button', { name: /fermer le menu/i }).click()

        // Verify menu is closed
        await expect(page.getByRole('dialog')).not.toBeVisible()
    })
})

test.describe('Product Page', () => {
    test('should navigate to product detail page', async ({ page }) => {
        await page.goto('/')

        // Wait for catalog
        await page.waitForSelector('[id="product-grid"]')

        // Click first product link
        const firstProduct = page.locator('a[href*="/product/"]').first()
        await firstProduct.click()

        // Verify we're on product page
        await expect(page).toHaveURL(/\/product\//)

        // Check product details are visible
        await expect(page.locator('h1')).toBeVisible()
    })

    test('should display WhatsApp CTA button', async ({ page }) => {
        await page.goto('/')
        await page.waitForSelector('[id="product-grid"]')

        // Navigate to first product
        await page.locator('a[href*="/product/"]').first().click()

        // Check WhatsApp button exists
        await expect(page.getByRole('link', { name: /commander/i })).toBeVisible()
    })
})

test.describe('Accessibility', () => {
    test('should have proper ARIA labels on navigation', async ({ page }) => {
        await page.goto('/')

        // Check navigation has proper role
        await expect(page.getByRole('navigation')).toBeVisible()

        // Check search has proper label
        await expect(page.getByRole('searchbox')).toHaveAttribute('aria-label')
    })

    test('should support keyboard navigation on filters', async ({ page }) => {
        await page.goto('/')

        // Tab to filter tabs
        await page.keyboard.press('Tab')
        await page.keyboard.press('Tab')
        await page.keyboard.press('Tab')

        // Press Enter on a filter
        await page.keyboard.press('Enter')

        // Verify filter is active
        await expect(page.getByRole('tab', { selected: true })).toBeVisible()
    })
})
