import {test, expect} from "../../src/fixtures/test.fixture";

test('Home Page loads', async ({page}) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Toolshop/i);
});

test('Home Page lists products', async ({home}) => {
    await home.goto();

    await expect(home.productNames.first()).toBeVisible();
    const names = await home.getProductNames();
    await expect(names.length).toBeGreaterThan(0);
});

