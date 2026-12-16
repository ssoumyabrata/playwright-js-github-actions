import {test, expect} from "@playwright/test";
import {HomePage} from "../../src/pages/home.page";


test('Home Page loads', async ({page}) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Toolshop/i);
});

test('Home Page lists products', async ({page}) => {
    const home = new HomePage(page);
    await home.goto();

    await expect(home.productNames.first()).toBeVisible();
    const names = await home.getProductNames();
    await expect(names.length).toBeGreaterThan(0);
});

