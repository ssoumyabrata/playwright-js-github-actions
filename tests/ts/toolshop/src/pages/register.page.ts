import { Page, Locator, expect } from '@playwright/test';
import { NewUser } from '../data/user.factory';

export class RegisterPage {
    readonly email: Locator;
    readonly password: Locator;
    readonly submit: Locator;
    readonly errors: Locator;

    constructor(private readonly page: Page) {
        this.email = page.getByTestId('email');
        this.password = page.getByTestId('password');
        this.submit = page.getByTestId('register-submit');
        this.errors = page.locator('[role="alert"][data-test$="-error"]');
    }

    async goto() {
        await this.page.goto('/auth/register');
    }

    async register(user: NewUser) {
        await this.page.getByTestId('first-name').fill(user.firstName);
        await this.page.getByTestId('last-name').fill(user.lastName);
        await this.page.getByTestId('dob').fill(user.dob);
        await this.page.getByTestId('country').selectOption('IN');
        await this.page.getByTestId('postal_code').fill('700118');
        await this.page.getByTestId('house_number').fill('32/3/1');
        await this.page.getByTestId('phone').fill(user.phone);
        await this.email.fill(user.email);
        await this.password.fill(user.password);
        await this.password.press('Tab');

        await this.pwdRequirementValidated();
        await this.waitForAddress();

        await this.submit.click();
    }

    async pwdRequirementValidated() {
        await expect(this.page.locator('#passwordHelp li.text-success')).toHaveCount(4, {
            timeout: 10_000,
        });
    }

    private async waitForAddress() {
        for (const field of ['street', 'city', 'state']) {
            await expect(this.page.getByTestId(field)).not.toHaveValue('', { timeout: 15_000 });
        }
    }
}
