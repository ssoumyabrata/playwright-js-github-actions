import { test, expect } from '../../src/fixtures/test.fixture';
import { getLatestUser } from '../../src/data/created-users.store';

test('saved session opens the account page', async ({ page, homePage }) => {
    const user = getLatestUser();
    await page.goto('/account');
    await expect(homePage.logInUser).toContainText(`${user.firstName} ${user.lastName}`);
});
