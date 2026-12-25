import { test as setup, expect } from '@playwright/test';
import { AuthApi } from '../../src/api/auth.api';
import { userStateFile } from '../../src/data/auth.state';
import { getLatestUser } from '../../src/data/created-users.store';

setup('login through the api and save the session', async ({ page, request }) => {
    const user = getLatestUser();
    const token = await new AuthApi(request).login(user.email, user.password);
    await page.goto('/');
    await page.evaluate((value) => localStorage.setItem('auth-token', value), token);

    await page.goto('/account');
    await expect(page).toHaveURL(/\/account/);

    await page.context().storageState({ path: userStateFile });
});
