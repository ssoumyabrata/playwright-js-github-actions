import { test, expect } from '../../src/fixtures/test.fixture';

test('User is able to search all the pliers', async ({ homePage }) => {
    await homePage.goto();
    await homePage.search('pliers');
    await expect(homePage.searchCaption).toBeVisible();
    await expect(homePage.results).toBeVisible();

    await expect(homePage.resultProductNames.first()).toBeVisible();
    await expect(homePage.resultProductNames.filter({ hasNotText: /plier/i })).toHaveCount(0);
});
