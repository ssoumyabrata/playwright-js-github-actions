import { test, expect } from '../../src/fixtures/test.fixture';

test('Home Page loads', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Toolshop/i);
});

test('Home Page lists products', async ({ homePage }) => {
    await homePage.goto();

    await expect(homePage.productNames.first()).toBeVisible();
    const names = await homePage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
});
