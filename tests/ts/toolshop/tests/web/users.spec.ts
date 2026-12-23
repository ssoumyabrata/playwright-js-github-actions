import { test, expect } from '../../src/fixtures/test.fixture';
import { loadCreatedUsers, saveCreatedUser } from '../../src/data/created-users.store';
import { env } from '../../config/env';

const password = env.testPassword;

test('register a new user', async ({ registerPage, page, loginPage, home }) => {
    // Unique email per run so the registration doesn't collide with an existing user
    const email = `automation${Date.now()}@example.com`;

    await registerPage.goto();
    await registerPage.register(email, password);
    await expect(registerPage.errors).toHaveCount(0);
    await expect(page).toHaveURL(/auth\/login/);

    saveCreatedUser({ email, password, createdAt: new Date().toISOString() });

    const saved = loadCreatedUsers().at(-1); // last item, or undefined if empty

    await loginPage.login(saved.email, saved.password);
    await expect(loginPage.pageTitle).toBeVisible();
    await home.verifyUserLoggedIn();
});
