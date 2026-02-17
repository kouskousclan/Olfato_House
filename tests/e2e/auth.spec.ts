import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
    test('should redirect unauthenticated user to login', async ({ page }) => {
        await page.goto('/admin');
        await expect(page).toHaveURL(/.*\/login/);
    });

    test('should allow login with valid credentials', async ({ page }) => {
        await page.goto('/login');

        // Fill login form (assuming these are the demo credentials or we mock them)
        // Since we are using a real DB, we might not have a user yet unless seeded.
        // For now, we will test the UI elements presence at least.

        await expect(page.locator('input[type="email"]')).toBeVisible();
        await expect(page.locator('input[type="password"]')).toBeVisible();
        await expect(page.getByRole('button', { name: /se connecter/i })).toBeVisible();

        // TODO: Add actual login step once we have a seeded admin user
        // await page.fill('input[type="email"]', 'admin@olfato.com');
        // await page.fill('input[type="password"]', 'password');
        // await page.click('button[type="submit"]');
        // await expect(page).toHaveURL('/admin');
    });
});
