import { test, expect } from '../../src/fixtures/test.fixture';

test('User is able to search all the pliers', async ({ home }) => {
    await home.goto();
    await home.search('pliers');
    await expect(home.searchCaption).toBeVisible();
    await expect(home.results).toBeVisible();

    await expect(home.resultProductNames.first()).toBeVisible();
    await expect(home.resultProductNames.filter({ hasNotText: /plier/i })).toHaveCount(0);
});
