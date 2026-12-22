import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    readonly email: Locator;
    readonly password: Locator;
    readonly submit: Locator;
    readonly navMenu: Locator;
    readonly pageTitle: Locator;
    readonly loggedInTitle: Locator;

    constructor(private readonly page: Page) {
        this.email = page.getByTestId('email');
        this.password = page.getByTestId('password');
        this.submit = page.getByTestId('login-submit');
        this.navMenu = page.getByTestId('nav-menu');
        this.pageTitle = page.getByTestId('page-title');
        this.loggedInTitle = page.getByTestId('page-title');
    }

    async goto() {
        await this.page.goto('/auth/login');
    }

    async login(email: string, password: string) {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.submit.click();
        await expect(this.loggedInTitle).toBeVisible();
    }
}
