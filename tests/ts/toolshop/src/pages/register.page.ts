import { Page, Locator, expect } from '@playwright/test';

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

    async register(email: string, password: string) {
        await this.page.getByTestId('first-name').fill('automation');
        await this.page.getByTestId('last-name').fill('user');
        await this.page.getByTestId('dob').fill('1990-12-25');
        await this.page.getByTestId('country').selectOption('IN');
        await this.page.getByTestId('postal_code').fill('700118');
        await this.page.getByTestId('house_number').fill('32/3/1');
        await this.page.getByTestId('phone').fill('9876543210');
        await this.email.fill(email);
        await this.password.fill(password);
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
