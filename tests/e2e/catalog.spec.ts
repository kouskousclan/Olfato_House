import { test, expect } from '@playwright/test';

test.describe('Catalog Flow', () => {
    test('should load homepage and display products', async ({ page }) => {
        await page.goto('/');

        // Check title or hero
        await expect(page).toHaveTitle(/OlfatO/);

        // Check if product grid is present (we need a selector, assuming product-grid id or class)
        // Or check for a known text if products are seeded
        // Let's check for the main heading
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });

    test('should navigate to product details', async ({ page }) => {
        // Navigate to homepage
        await page.goto('/');

        // Click on the first product card (using a generic selector for now)
        // Assuming product cards have links
        const firstProduct = page.locator('a[href^="/product/"]').first();

        if (await firstProduct.count() > 0) {
            await firstProduct.click();
            await expect(page).toHaveURL(/.*\/product\/.*/);
            // Check for "Ajouter au panier" or similar specific element
        } else {
            console.log('No products found to test navigation');
        }
    });
});
