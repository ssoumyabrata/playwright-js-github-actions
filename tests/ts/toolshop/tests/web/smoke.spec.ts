import {test, expect} from "@playwright/test";

test('Home Page loads', async ({page}) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Toolshop/i);
});