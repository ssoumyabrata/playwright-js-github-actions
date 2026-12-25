// tests/web/auth-discovery.spec.ts  (run once, then delete)
import { test, expect } from '../../src/fixtures/test.fixture';
import { getLatestUser } from '../../src/data/created-users.store';
import { detectAuthStorage } from '../../src/utils/detect-auth';

//this test is skipped in config file. Only need to run one time for a new website - to get to know how the app stores the login info.
test('discover how the app stores the login', async ({ page, loginPage }) => {
    const user = getLatestUser();
    await loginPage.goto();

    let body: Record<string, unknown> = {};

    // register the route BEFORE the click that sends the request
    await page.route('**/users/login', async (route) => {
        const response = await route.fetch(); // Playwright sends the real request
        body = (await response.json()) as Record<string, unknown>; // read it first
        await route.fulfill({ response }); // then hand it to the page unchanged
    });

    await loginPage.login(user.email, user.password);
    await expect(loginPage.pageTitle).toBeVisible(); // token is stored by now

    const matches = await detectAuthStorage(page, body);
    console.log(matches);
    expect(matches.length).toBeGreaterThan(0);
});
