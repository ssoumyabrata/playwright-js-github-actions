import { test, expect } from '@playwright/test';

const password = process.env.TEST_PASSWORD ?? 'T00lShop@*&^';
const existingEmail = process.env.TEST_EMAIL ?? 'automation1user@gmail.com';

test('register a new user', async ({ page }) => {
    // Unique email per run so the registration doesn't collide with an existing user
    const email = `automation${Date.now()}@example.com`;

    await page.goto('/');
    await page.locator('[data-test="nav-sign-in"]').click();
    await page.locator('[data-test="register-link"]').click();

    await page.locator('[data-test="first-name"]').fill('automation');
    await page.locator('[data-test="last-name"]').fill('user');
    await page.locator('[data-test="dob"]').fill('1990-12-25');
    await page.locator('[data-test="country"]').selectOption('IN');
    await page.locator('[data-test="postal_code"]').fill('700118');
    await page.locator('[data-test="house_number"]').fill('32/3/1');
    await page.locator('[data-test="phone"]').fill('9876543210');
    await page.locator('[data-test="email"]').fill(email);
    await page.locator('[data-test="password"]').fill(password);

    await page.locator('[data-test="register-submit"]').click();

    // Adjust to the app's real success behaviour (message, redirect, etc.)
    await expect(page).not.toHaveURL(/register/);
});

test('log in with an existing user', async ({ page }) => {
    await page.goto('/auth/login');

    await page.locator('[data-test="email"]').fill(existingEmail);
    await page.locator('[data-test="password"]').fill(password);
    await page.locator('[data-test="login-submit"]').click();

    await expect(page.locator('[data-test="nav-menu"]')).toContainText('automation user');
    await expect(page.locator('[data-test="page-title"]')).toBeVisible();
});
