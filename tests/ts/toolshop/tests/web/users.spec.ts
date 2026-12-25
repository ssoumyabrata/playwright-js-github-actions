import { test, expect } from '../../src/fixtures/test.fixture';
import { saveCreatedUser, getLatestUser } from '../../src/data/created-users.store';
import { buildUser } from '../../src/data/user.factory';

test('register a new user', async ({ registerPage, page, loginPage, homePage }) => {
    // Unique email per run so the registration doesn't collide with an existing user
    const newuser = buildUser();

    await registerPage.goto();
    await registerPage.register(newuser);
    await expect(registerPage.errors).toHaveCount(0);
    await expect(page).toHaveURL(/auth\/login/);

    await loginPage.login(newuser.email, newuser.password);
    await expect(loginPage.pageTitle).toBeVisible();
    await expect(homePage.logInUser).toContainText(`${newuser.firstName} ${newuser.lastName}`);

    saveCreatedUser({ ...newuser, createdAt: new Date().toISOString() });
});

test('login to application with existing user', async ({ loginPage, homePage }) => {
    const latestUser = getLatestUser();

    await loginPage.goto();
    await loginPage.login(latestUser.email, latestUser.password);
    await expect(loginPage.pageTitle).toBeVisible();
    await expect(homePage.logInUser).toContainText(
        `${latestUser.firstName} ${latestUser.lastName}`,
    );
});
